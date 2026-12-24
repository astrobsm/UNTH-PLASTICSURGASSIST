import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Spleen: Trauma, Splenectomy and Post-splenectomy Care`,

  overview: `The spleen is the largest lymphoid organ in the body and the abdominal organ most frequently injured in blunt trauma in most published series. For most of the twentieth century the standard answer to an injured spleen was splenectomy, on the assumption that the organ was expendable and that a ruptured spleen could not be trusted to stop bleeding. Two observations overturned that view. The first was the recognition, beginning with King and Shumacker's description in 1952 of fulminant sepsis in infants after splenectomy, that the asplenic patient carries a lifelong risk of overwhelming infection by encapsulated bacteria. The second was the experience of paediatric surgeons, who showed that most children with splenic injuries could be observed safely without operation. Adult trauma surgeons followed, and splenic preservation, first by non-operative management and later with the help of angioembolisation, has become the standard of care for the haemodynamically stable patient.

Splenectomy has not disappeared. It remains a life-saving operation for the haemodynamically unstable patient with a bleeding spleen, and an important elective operation for a number of haematological disorders (immune thrombocytopenia, hereditary spherocytosis, some haemoglobinopathies and haemolytic anaemias), for hypersplenism, for splenic abscess, cysts and tumours, and for selected patients with massive splenomegaly. Every surgeon who removes a spleen takes responsibility for preventing the infections that follow, through vaccination, antibiotic prophylaxis and patient education.

In Nigeria and across West Africa the spleen deserves particular attention. Road traffic crashes, including motorcycle crashes, falls from trees and buildings, assaults and farm injuries produce a steady stream of splenic injuries. Endemic malaria, sickle cell disease and hyperreactive malarial splenomegaly enlarge the spleen and make it both easier to injure and occasionally liable to rupture with trivial or no trauma. Access to computed tomography, interventional radiology and intensive care is uneven, and this changes how non-operative management can be practised safely. Asplenic patients also live in a malaria-endemic environment, which adds a risk that guidelines written in temperate countries mention only briefly.

This lecture covers the surgical anatomy and physiology of the spleen, the epidemiology and mechanisms of splenic injury, the AAST and WSES classifications, clinical assessment and imaging, non-operative management and angioembolisation, operative management from splenorrhaphy to splenectomy, the indications for and techniques of elective splenectomy (open and laparoscopic), the complications of splenectomy, and the prevention and management of overwhelming post-splenectomy infection. It closes with special groups (children, pregnant women, older people, patients with sickle cell disease) and practical guidance for resource-limited settings.`,

  learningObjectives: [
    `Describe the surgical anatomy of the spleen, its ligaments and blood supply, and relate these to the safe conduct of splenectomy and splenic preservation.`,
    `Explain the immunological and haematological functions of the spleen and the consequences of asplenia, including the blood film changes and the basis of overwhelming post-splenectomy infection.`,
    `Grade splenic injuries using the 2018 AAST Organ Injury Scale and the WSES classification, and use the grade together with haemodynamic status to choose management.`,
    `Select patients for non-operative management, describe the monitoring protocol, the role of angioembolisation and the signs of failure, and advise on return to activity.`,
    `Describe the operative options for splenic injury, including splenorrhaphy, partial splenectomy and total splenectomy, and the steps of a safe trauma splenectomy.`,
    `List the elective indications for splenectomy, prepare a patient for elective open or laparoscopic splenectomy, and anticipate the specific problems of massive splenomegaly and immune thrombocytopenia.`,
    `Recognise and manage the early and late complications of splenectomy, including haemorrhage, pancreatic injury, subphrenic abscess, thrombocytosis and portal vein thrombosis.`,
    `Plan vaccination, antibiotic prophylaxis and education for an asplenic patient, and manage suspected overwhelming post-splenectomy infection as a medical emergency.`,
    `Adapt the management of splenic injury and splenectomy to children, pregnant women, older people and patients with sickle cell disease, and to practice in resource-limited settings.`,
  ],

  sections: [
    {
      title: `Surgical Anatomy of the Spleen`,
      content: `The spleen develops in the fifth week of embryonic life from mesenchymal condensations in the dorsal mesogastrium. Several of these condensations normally fuse; failure of fusion explains splenic lobulation, the notches on the superior border and accessory spleens. Rotation of the stomach carries the dorsal mesogastrium to the left, and its folds become the peritoneal ligaments that attach the spleen to its neighbours.

The adult spleen lies in the left hypochondrium beneath the 9th to 11th ribs, its long axis along the 10th rib. A useful mnemonic is "1, 3, 5, 7, 9, 11": about 1 inch thick, 3 inches broad, 5 inches long, weighing about 7 ounces (about 200 g; the usual adult weight is nearer 150 g, with a wide normal range), lying between the 9th and 11th ribs. A normal spleen is not palpable; it usually has to enlarge to about two or three times its normal size before its notched anterior border can be felt below the left costal margin, moving downwards and medially towards the right iliac fossa on inspiration.

- **Diaphragmatic surface**: smooth and convex, separated by the diaphragm from the left pleura and the lower left lung. This explains left lower lobe atelectasis and pleural effusion after splenectomy, and the referral of pain to the left shoulder tip.
- **Visceral surface**: gastric impression (anterior), renal impression (posterior), colic impression (inferior, the splenic flexure) and the pancreatic tail at the hilum.
- **Hilum**: the splenic vessels enter and leave here; the tail of the pancreas lies close to or touching the hilum in a substantial proportion of people, which is why it is injured during hasty hilar clamping.`,
      subsections: [
        {
          title: `Ligaments and peritoneal relations`,
          content: `The spleen is invested by peritoneum except at the hilum and is held by folds that a surgeon must divide to mobilise it.

| Ligament | Connects | Contents and surgical importance |
|---|---|---|
| Gastrosplenic | Greater curvature of stomach to hilum | Short gastric and left gastroepiploic vessels; divided carefully to avoid gastric wall injury |
| Splenorenal (lienorenal) | Hilum to front of left kidney | Splenic vessels and tail of pancreas; divided laterally to mobilise the spleen medially |
| Splenocolic | Lower pole to splenic flexure | Often vascular; traction on the colon or omentum tears the capsule (iatrogenic injury) |
| Phrenicosplenic | Upper pole to diaphragm | Usually avascular; may contain vessels in portal hypertension |

In portal hypertension and myeloproliferative disease these normally avascular ligaments carry large collateral veins, and mobilisation becomes much more hazardous. Inadvertent capsular tears from traction during colonic or gastric surgery remain a common cause of "incidental" splenectomy, and careful retraction prevents most of them.`,
        },
        {
          title: `Blood supply and segmental anatomy`,
          content: `The splenic artery arises from the coeliac trunk and runs a tortuous course to the left along the upper border of the pancreas, giving pancreatic branches (including the arteria pancreatica magna), the short gastric arteries and the left gastroepiploic artery before dividing into two or three lobar branches near the hilum. These divide again into segmental arteries that behave largely as end arteries. The spleen is therefore organised into segments separated by relatively avascular planes, which is the anatomical basis of partial splenectomy.

The splenic vein runs behind the pancreas, commonly receives the inferior mesenteric vein (in others it drains into the superior mesenteric vein or the confluence) and joins the superior mesenteric vein behind the neck of the pancreas to form the portal vein. Thrombosis of the splenic vein (for example after pancreatitis) causes left-sided or "sinistral" portal hypertension with gastric varices, which is cured by splenectomy.

Two patterns of hilar anatomy are described: a distributed pattern, in which many branches enter over a wide area of the hilum, and a magistral (bundled) pattern, in which a short trunk divides close to the hilum. The magistral pattern makes hilar control and stapling easier.`,
        },
        {
          title: `Accessory spleens and splenosis`,
          content: `Accessory spleens (splenunculi) are found in roughly 10–20% of people at autopsy and more often in patients with haematological disease. In order of frequency they lie at the splenic hilum, along the splenic vessels, in the gastrosplenic ligament, in the greater omentum, near the tail of the pancreas, and rarely in the mesentery or pelvis. They matter in two situations:

- In **immune thrombocytopenia (ITP) and hereditary spherocytosis**, a missed accessory spleen can hypertrophy and cause relapse. A deliberate search is part of elective splenectomy for haematological disease.
- In **trauma**, they are of no importance at operation, and leaving them may provide a little residual splenic function.

Splenosis is the autotransplantation of splenic fragments onto peritoneal surfaces after traumatic rupture. Splenotic nodules can produce some splenic function (Howell–Jolly bodies may disappear), but the degree of protection against infection is uncertain and splenosis must never be relied upon to replace vaccination and prophylaxis.`,
        },
      ],
    },
    {
      title: `Physiology and Functions of the Spleen`,
      content: `The spleen receives about 5% of the cardiac output. Its parenchyma has two components with different jobs.

- **Red pulp** (about three quarters of the volume): splenic cords and venous sinuses. Blood percolates slowly through the cords, and red cells must squeeze through narrow slits in the sinus walls to return to the circulation. Old, rigid or abnormal cells cannot and are removed.
- **White pulp**: lymphoid tissue arranged around central arterioles. T cells form the periarteriolar lymphoid sheaths; B cells form follicles and germinal centres.
- **Marginal zone**: the interface between red and white pulp, rich in specialised macrophages and marginal zone B cells. This is where blood-borne antigens, particularly bacterial capsular polysaccharides, are captured and where rapid IgM responses to them begin.

The main functions are summarised below.

| Function | Mechanism | Consequence of asplenia |
|---|---|---|
| Filtration (culling) | Removal of senescent or abnormal red cells | Target cells, acanthocytes, irregular red cells in the film |
| Pitting | Removal of inclusions from red cells without destroying them | Howell–Jolly bodies, Pappenheimer bodies, Heinz bodies |
| Clearance of unopsonised bacteria | Marginal zone macrophages clear poorly opsonised encapsulated organisms | Overwhelming infection by pneumococcus, Haemophilus, meningococcus |
| Antibody production | IgM response to polysaccharide antigens; memory B cells | Poor response to polysaccharide vaccines, especially in young children |
| Opsonin production | Tuftsin, properdin, complement activation | Impaired phagocytosis |
| Reservoir | Holds about one third of the platelet mass | Thrombocytosis after splenectomy |
| Haematopoiesis | Fetal life; extramedullary in myelofibrosis and severe haemolysis | Loss of a compensatory source in myelofibrosis |
| Parasite clearance | Removal of parasitised red cells | More severe malaria and babesiosis |`,
      subsections: [
        {
          title: `Hypersplenism`,
          content: `Hypersplenism is a clinical syndrome rather than a disease. It is defined by four features:

1. Splenomegaly.
2. Reduction of one or more cell lines in the peripheral blood (anaemia, leucopenia, thrombocytopenia).
3. A normal or hypercellular bone marrow, showing that the cytopenia is peripheral.
4. Correction of the cytopenia after splenectomy (often stated as part of the definition, but in practice it is a prediction).

An enlarged spleen pools a larger fraction of the circulating cells, especially platelets, and destroys more of them. Common causes in our setting include portal hypertension (cirrhosis, schistosomiasis in endemic areas), hyperreactive malarial splenomegaly, haemoglobinopathies such as thalassaemia, lymphoproliferative disease and chronic infections. Hypersplenism alone is rarely an indication for splenectomy; treatment of the cause is preferred, and splenectomy is considered when cytopenia causes symptoms or transfusion dependence that cannot be relieved otherwise.`,
        },
        {
          title: `Hyposplenism and functional asplenia`,
          content: `Absence of the spleen is not the only cause of poor splenic function. Functional hyposplenism occurs in sickle cell anaemia (from repeated infarction, usually established in early childhood and often called autosplenectomy), coeliac disease, inflammatory bowel disease, chronic graft-versus-host disease, systemic lupus erythematosus, advanced HIV infection and after splenic irradiation. These patients share the infection risks of surgically asplenic patients and should receive the same vaccinations and advice. Howell–Jolly bodies on a routine blood film are a simple bedside marker; pitted red cell counts and splenic scintigraphy are more precise but rarely available.`,
        },
        {
          title: `Causes of splenomegaly in West African practice`,
          content: `A surgeon is often asked to see a patient with a large spleen, and the cause determines whether splenectomy has any place. The traditional grading by size is a useful framework for examinations, although many conditions span more than one group.

| Size | Common causes in Nigeria and West Africa | Other causes |
|---|---|---|
| Massive (crossing the midline or reaching the right iliac fossa) | Hyperreactive malarial splenomegaly; chronic myeloid leukaemia; myelofibrosis | Visceral leishmaniasis (East Africa, Sudan); splenic lymphoma; thalassaemia major; Gaucher disease |
| Moderate | Portal hypertension (cirrhosis, schistosomiasis); lymphoma and chronic lymphocytic leukaemia; haemoglobin SC disease and sickle beta-thalassaemia | Hereditary spherocytosis; autoimmune haemolytic anaemia; infiltrative disease |
| Mild | Acute malaria; typhoid; infectious mononucleosis; HIV and tuberculosis; infective endocarditis; young children with sickle cell anaemia | Brucellosis; systemic lupus erythematosus; viral hepatitis |

Work-up includes a full blood count and film (including thick and thin films for malaria), sickle solubility test and haemoglobin electrophoresis, liver function and viral markers, serum IgM and malarial antibodies where hyperreactive malarial splenomegaly is suspected, abdominal ultrasound with Doppler of the portal system, and bone marrow examination or lymph node biopsy when a haematological malignancy is suspected. Splenic biopsy is rarely needed and carries a bleeding risk; tissue is usually obtained from more accessible sites.`,
        },
      ],
    },
    {
      title: `Epidemiology and Mechanisms of Splenic Injury`,
      content: `The spleen is injured in a large fraction of patients with significant blunt abdominal trauma and is the solid organ most commonly injured in many series; in others, especially those relying heavily on CT, the liver is injured as often or more often. Penetrating trauma injures the spleen less often, usually through left thoracoabdominal stab or gunshot wounds.

Nigerian and other West African hospital series consistently identify road traffic crashes as the leading cause of blunt abdominal trauma, with motorcycle crashes, pedestrian injuries, falls (including falls from palm and other trees), assaults and farm accidents also important. In these series the spleen is usually the most frequently injured solid organ, and many patients present late, after transfer from other facilities, with established haemoperitoneum. Rates of splenectomy have historically been high, reflecting late presentation, limited CT and interventional radiology, and concern about the safety of observation where blood and theatre access cannot be guaranteed. Precise local figures vary widely between centres and should be taken from the reader's own institutional audit rather than generalised.

Mechanisms of injury include:

- **Direct blow** to the left upper quadrant or left lower chest (fractured left lower ribs are a marker; up to a fifth or more of patients with left lower rib fractures in some series have a splenic injury).
- **Deceleration**, which tears the capsule at the attachment of the ligaments or avulses hilar vessels.
- **Compression** between the ribs and the spine.
- **Penetrating injury**, including thoracoabdominal wounds that also breach the diaphragm.
- **Iatrogenic injury** during colonic, gastric or left renal surgery, from retraction on the splenocolic ligament or omentum, and rarely during colonoscopy.`,
      subsections: [
        {
          title: `The enlarged and diseased spleen`,
          content: `A spleen enlarged by malaria, hyperreactive malarial splenomegaly, infectious mononucleosis, typhoid, haematological malignancy or sickle cell disease (in early childhood, before autoinfarction, or in haemoglobin SC disease and sickle beta-thalassaemia where splenomegaly persists into adult life) is less protected by the rib cage, its capsule is stretched, and its parenchyma is friable. It may be injured by minor trauma that would not harm a normal spleen.

Atraumatic (spontaneous) rupture of a diseased spleen is uncommon but important in endemic areas. Recognised causes include acute malaria (both falciparum and vivax), infectious mononucleosis, haematological malignancy, splenic abscess, amyloidosis, pregnancy and anticoagulation. A patient with malaria who develops sudden left upper quadrant or generalised abdominal pain, falling haemoglobin and shock should be assessed for splenic rupture rather than assumed to have severe malaria alone.`,
        },
        {
          title: `Associated injuries`,
          content: `Isolated splenic injury is the exception in high-energy trauma. Look specifically for:

- Left lower rib fractures, haemothorax and pneumothorax.
- Left diaphragmatic rupture, especially in lateral impact and penetrating trauma.
- Left renal injury and adrenal haemorrhage.
- Pancreatic tail injury and hollow viscus injury (stomach, splenic flexure, small bowel mesentery).
- Head, spinal and pelvic injuries, which change both the haemodynamic picture and the safety of observation.

Associated injuries, particularly a significant head injury or a hollow viscus injury, are among the most important reasons why a splenic injury that could be observed in isolation is instead managed operatively.`,
        },
      ],
    },
    {
      title: `Classification of Splenic Injury`,
      content: `Two classifications are used together. The **American Association for the Surgery of Trauma (AAST) Organ Injury Scale** describes the anatomy of the injury, and its 2018 revision incorporates the vascular findings on CT that predict failure of non-operative management. The **World Society of Emergency Surgery (WSES) classification** combines the AAST grade with the patient's physiology, because physiology, not anatomy, decides whether operation is needed.

| AAST grade (2018) | Imaging criteria |
|---|---|
| I | Subcapsular haematoma under 10% of surface area; parenchymal laceration under 1 cm deep; capsular tear |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma over 50% of surface area; ruptured subcapsular or intraparenchymal haematoma 5 cm or more; laceration over 3 cm deep |
| IV | Any vascular injury (pseudoaneurysm or arteriovenous fistula) or active bleeding confined within the capsule; laceration involving segmental or hilar vessels producing over 25% devascularisation |
| V | Shattered spleen; any vascular injury with active bleeding extending beyond the spleen into the peritoneum |

Where more than one grade of injury is present, the injury is classified by the highest grade (the older 1994 rule of advancing one grade for multiple injuries no longer applies). Vascular injury is defined on imaging: a pseudoaneurysm or arteriovenous fistula appears as a focal collection of vascular contrast that fades on delayed images, whereas active bleeding appears as contrast that increases in size or attenuation on the delayed phase.`,
      subsections: [
        {
          title: `The WSES classification`,
          content: `The WSES classification (2017) groups injuries by severity and haemodynamic status, and links each group to a management recommendation.

| WSES class | AAST grade | Haemodynamic status | Usual first management |
|---|---|---|---|
| I (minor) | I–II | Stable | Non-operative management |
| II (moderate) | III | Stable | Non-operative management; angiography if vascular blush |
| III (moderate) | IV–V | Stable | Non-operative management with angiography/angioembolisation where available, in a centre with immediate theatre access |
| IV (severe) | I–V | Unstable | Operative management |

The key message for examinations and for practice is that an unstable patient goes to theatre whatever the grade, and a stable patient can be considered for non-operative management whatever the grade, provided the setting can support it. The AAST grade predicts the likelihood that observation will fail; it does not by itself mandate operation.`,
        },
        {
          title: `Defining haemodynamic stability`,
          content: `"Stable" must be defined, not felt. Most guidelines regard a patient as unstable if the systolic blood pressure is below 90 mmHg with signs of shock (cold peripheries, altered consciousness, reduced urine output), or if the patient is a transient responder or non-responder to an initial fluid or blood challenge, or requires ongoing transfusion to maintain blood pressure. The ATLS classification of haemorrhage and the response to initial resuscitation (rapid responder, transient responder, non-responder) remain the most practical bedside tools. A rising lactate or worsening base deficit despite resuscitation is a warning sign even when the blood pressure is maintained, especially in young adults and children, who compensate well until late.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of Suspected Splenic Injury`,
      content: `Assessment follows the ATLS primary survey: airway with cervical spine protection, breathing, circulation with haemorrhage control, disability and exposure. Splenic injury is a "C" problem. Resuscitation and assessment proceed together.

Symptoms and signs depend on the volume and rate of bleeding:

- Left upper quadrant pain, tenderness and guarding; generalised peritonism once blood spreads.
- **Kehr's sign**: pain referred to the left shoulder tip from diaphragmatic irritation, sometimes elicited by lying the patient flat or raising the foot of the bed.
- **Ballance's sign**: fixed dullness to percussion in the left flank (clotted blood around the spleen) with shifting dullness on the right.
- Abdominal distension, which is a late and unreliable sign of haemoperitoneum.
- Signs of hypovolaemic shock: tachycardia, narrowed pulse pressure, cold clammy peripheries, delayed capillary refill, agitation then confusion, oliguria.
- Associated left lower rib fractures, left chest signs and a seat-belt or tyre-mark bruise.

The examination is unreliable in patients with head injury, intoxication, spinal cord injury or distracting injuries, and in children. A normal initial examination does not exclude a significant splenic injury.`,
      subsections: [
        {
          title: `Delayed splenic rupture`,
          content: `A small proportion of patients present, or deteriorate, days after injury. Classically a subcapsular haematoma enlarges until the capsule tears, or a pseudoaneurysm ruptures. The interval between injury and haemorrhage (sometimes called the latent period of Baudet) is usually within the first week or two, but can be longer. With modern CT, many apparently "delayed" ruptures are recognised as injuries that were present but missed or underestimated on first assessment. Patients and families must be told about this risk on discharge after any splenic injury, and told to return immediately with abdominal or left shoulder pain, faintness or collapse.`,
        },
        {
          title: `Initial resuscitation`,
          content: `- Two large-bore cannulae; blood for full blood count, crossmatch (at least 4 units for a suspected significant injury), urea and electrolytes, clotting where available, pregnancy test in women of childbearing age, and lactate or blood gas.
- Permissive (hypotensive) resuscitation in the bleeding patient without head injury: limit crystalloid and aim for a palpable radial pulse or systolic pressure about 80–90 mmHg until haemorrhage is controlled.
- Early blood, with plasma and platelets in a balanced ratio when massive transfusion is needed; activate the massive transfusion protocol where one exists.
- Tranexamic acid 1 g intravenously over 10 minutes then 1 g over 8 hours, if within 3 hours of injury, following the CRASH-2 evidence.
- Urinary catheter to monitor output, after excluding urethral injury.
- Keep the patient warm, and correct hypocalcaemia during massive transfusion.

The response to resuscitation, not the anatomy, then sorts the patient into the operative or non-operative pathway.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `The choice of investigation depends on haemodynamic status. An unstable patient with a positive FAST, or with obvious peritonitis, goes to theatre and does not go to the CT scanner. A stable patient should have a contrast-enhanced CT if it is available, because CT grades the injury, shows vascular injury and identifies associated injuries.

| Investigation | Role | Key points in interpretation |
|---|---|---|
| FAST (focused assessment with sonography for trauma) | Rapid bedside detection of free fluid in the unstable patient | Positive left upper quadrant view (splenorenal recess) suggests haemoperitoneum; a negative scan does not exclude splenic injury; poor at grading |
| eFAST | Adds views for pneumothorax and haemothorax | Useful with left lower rib fractures |
| Contrast-enhanced CT (arterial and portal venous phases, ideally with delayed images) | Investigation of choice in the stable patient | Grades the injury; contrast blush, pseudoaneurysm and arteriovenous fistula predict NOM failure; quantifies haemoperitoneum; identifies associated injuries |
| Diagnostic peritoneal lavage (DPL) | Where ultrasound and CT are unavailable, or in the unstable patient with equivocal findings | Gross blood on aspiration (about 10 mL) or a lavage red cell count over 100,000 per cubic millimetre in blunt trauma is positive; very sensitive but not organ-specific and leads to non-therapeutic laparotomies |
| Diagnostic laparoscopy | Selected stable patients, especially penetrating left thoracoabdominal wounds | Excludes diaphragmatic injury; not a substitute for CT in blunt trauma |
| Chest radiograph | Part of the primary survey | Left lower rib fractures, raised left hemidiaphragm, haemothorax, diaphragmatic hernia |
| Haemoglobin, haematocrit | Baseline and serial measurement | The initial value may be normal in acute bleeding; the trend matters |
| Lactate, base deficit | Markers of hypoperfusion | Persistent elevation despite resuscitation suggests ongoing bleeding |`,
      subsections: [
        {
          title: `CT features that change management`,
          content: `- **Contrast blush (extravasation)**: a focus of contrast with attenuation similar to the aorta. Active extravasation outside the spleen into the peritoneum in a stable patient is an indication for urgent angiography (where available) or operation.
- **Pseudoaneurysm or arteriovenous fistula**: contained vascular injury, now graded as AAST IV. These carry a significant risk of delayed rupture and are usually embolised.
- **Volume of haemoperitoneum**: blood extending into the pelvis suggests a larger bleed and a higher risk of failure.
- **Hilar injury or devascularised segments**: segmental infarction is usually tolerated; hilar disruption suggests a high grade.
- **Associated injuries**: free gas or unexplained free fluid without a solid organ injury suggests hollow viscus injury, which may itself require laparotomy.

Most surgeons do not routinely repeat CT in a patient who remains well, but repeat imaging is reasonable for high-grade injuries, before return to contact activity, and whenever the clinical picture changes.`,
        },
        {
          title: `When CT is not available`,
          content: `In many Nigerian hospitals CT is unavailable at night, is far from the emergency department, or must be paid for before it is done. In these circumstances a stable patient with a clinically suspected splenic injury can still be managed thoughtfully:

- Serial FAST or formal ultrasound by an experienced operator can show the spleen, perisplenic haematoma and the volume of free fluid, and can be repeated at the bedside.
- Serial clinical examination by the same senior clinician, with regular measurement of vital signs and packed cell volume, is the cornerstone.
- A low threshold for laparotomy is appropriate when the patient cannot be monitored closely, when blood is not available, or when an associated hollow viscus injury cannot be excluded.

Imaging that is not available must not be allowed to delay operation in a patient who needs it.`,
        },
      ],
    },
    {
      title: `Non-operative Management of Splenic Injury`,
      content: `Non-operative management (NOM) means deliberate observation of a patient with a known or strongly suspected splenic injury, with or without angioembolisation, ready to operate if observation fails. It is the standard of care for haemodynamically stable patients without another indication for laparotomy. In adults, most stable patients managed this way avoid operation; in children the success rate is higher still. NOM avoids a non-therapeutic or unnecessary laparotomy, preserves splenic function and reduces transfusion in many patients.

NOM is not "doing nothing". It requires:

- A haemodynamically stable patient, or one who responds rapidly and durably to initial resuscitation.
- No peritonitis and no other injury needing laparotomy (for example hollow viscus injury).
- An environment that allows close monitoring: a high-dependency or monitored bed, serial examination by a consistent senior team, repeated haemoglobin or packed cell volume, blood available, and a theatre and surgeon available at short notice at any hour.
- Ideally, CT grading and access to angiography and embolisation.

Neither the AAST grade, the volume of haemoperitoneum, age, nor a head injury are by themselves absolute contraindications in a stable patient, but each increases the risk of failure and must be weighed against the resources available.`,
      subsections: [
        {
          title: `A practical observation protocol`,
          content: `1. Admit under a named consultant surgeon to a monitored bed for at least the first 24–48 hours, longer for high grades.
2. Record pulse, blood pressure, respiratory rate and urine output frequently (for example hourly at first), and perform serial abdominal examination by the same clinician where possible.
3. Measure haemoglobin or packed cell volume at intervals of about 6 hours for the first 24 hours, then daily while stable.
4. Keep the patient nil by mouth or on clear fluids initially, so that theatre is possible; resume diet when stable.
5. Bed rest is commonly advised for the first day; prolonged strict bed rest has not been shown to improve outcomes, and early mobilisation is reasonable once the haemoglobin is stable.
6. Start pharmacological thromboprophylaxis once the haemoglobin has been stable, commonly within 24–48 hours in stable patients; current evidence suggests early prophylaxis does not increase failure, although practice varies.
7. Define the triggers for intervention in advance and record them in the notes.

Most failures occur within the first 24–72 hours, which is why early monitoring is most intense.`,
        },
        {
          title: `Failure of non-operative management`,
          content: `NOM has failed and the patient needs laparotomy (or, in selected stable patients with a vascular lesion, angioembolisation) if there is:

- Haemodynamic instability that does not respond durably to resuscitation.
- A continuing fall in haemoglobin, or transfusion requirement beyond an agreed threshold (many units set this at about 2–4 units, adjusted for associated injuries).
- Development of peritonitis or evidence of a hollow viscus injury.
- A new or enlarging contrast blush on repeat imaging where embolisation is not available.

Risk factors for failure include higher AAST grade, contrast blush or pseudoaneurysm, large haemoperitoneum, older age, and pre-existing splenic disease. Failure is not a disgrace; delayed recognition of failure is. A splenectomy done promptly for failed observation has a good outcome; one done after hours of unrecognised bleeding in a cold, coagulopathic patient may not.`,
        },
        {
          title: `Angioembolisation`,
          content: `Splenic artery embolisation (SAE) increases the success of NOM, particularly for AAST grade III–V injuries and for injuries with a contrast blush, pseudoaneurysm or arteriovenous fistula. It is used in haemodynamically stable patients and, in some trauma centres with a hybrid theatre, in transient responders.

- **Proximal embolisation** places coils in the main splenic artery beyond the dorsal pancreatic branch. It reduces splenic perfusion pressure while collaterals (short gastric and gastroepiploic vessels) keep the spleen alive.
- **Distal (selective) embolisation** occludes the bleeding branch directly; it is more precise but causes segmental infarction.
- **Combined** techniques are used for multiple bleeding points.

Complications include rebleeding, splenic infarction, splenic abscess, post-embolisation fever and pain, contrast nephropathy and access-site complications. Most embolised spleens retain enough function to make routine vaccination debatable; guidance differs, and many surgeons vaccinate after proximal or extensive embolisation. Where interventional radiology is unavailable, which is true of most Nigerian hospitals, the threshold for operation in a patient with a contrast blush must be lower.`,
        },
        {
          title: `Discharge and return to activity`,
          content: `There is no high-quality evidence to define the period of activity restriction. A common practical rule, derived from paediatric guidance, is restriction from strenuous activity for about the injury grade plus two weeks, with longer restriction (often 2–3 months) from contact sports, heavy manual labour and motorcycle riding after high-grade injuries. Healing on imaging generally takes weeks to a few months, longer for higher grades.

Before discharge, give the patient and family written advice about the warning symptoms of delayed rupture, how to reach the hospital urgently, and avoidance of anticoagulants and contact activity. Women of childbearing age should be advised that pregnancy itself is not contraindicated after recovery, but that abdominal trauma during pregnancy needs urgent assessment.`,
        },
      ],
    },
    {
      title: `Operative Management of Splenic Injury`,
      content: `Operation is indicated when the patient is haemodynamically unstable, has peritonitis, has another injury requiring laparotomy, or fails non-operative management. In a patient who is shocked from a splenic injury, splenectomy is usually the right operation: it is quick and definitive. Splenic preservation is attractive, but it should be attempted only when the patient is stable on the table, the injury is suitable, and the surgeon is experienced.

**Trauma laparotomy.** The patient is prepared from chin to knees. A long midline incision is used. On entering the abdomen, evacuate blood and clot and pack all four quadrants, then remove the packs systematically, beginning away from the suspected source of bleeding. The left upper quadrant is often the source; manual compression of the spleen or the hilum controls bleeding while anaesthetic resuscitation catches up.`,
      subsections: [
        {
          title: `Choosing between preservation and removal`,
          content: `| Factor | Favours splenic preservation | Favours splenectomy |
|---|---|---|
| Physiology | Stable, normothermic, not coagulopathic | Shocked, cold, acidotic or coagulopathic ("lethal triad") |
| Injury | Capsular tears, superficial or polar lacerations, grade I–III | Hilar injury, shattered spleen, grade IV–V |
| Associated injuries | Isolated splenic injury | Multiple severe injuries, major head injury, need for damage control |
| Age | Children and young adults | Older adults |
| Spleen | Normal | Pathological spleen (malarial, lymphomatous, sickle) |
| Setting | Experienced surgeon, blood available | Limited blood, inexperienced team, limited postoperative monitoring |

Damage control principles always outrank organ preservation. A spleen that keeps bleeding after an attempt at repair should be removed without hesitation.`,
        },
        {
          title: `Techniques of splenic preservation`,
          content: `- **Topical haemostasis**: pressure, diathermy or argon beam coagulation, oxidised cellulose, gelatin sponge or fibrin sealants for capsular tears and superficial lacerations.
- **Splenorrhaphy**: absorbable sutures (for example 2/0 or 3/0 chromic catgut or polyglactin) on a large blunt needle, tied over pledgets of omentum or absorbable haemostatic material so that the sutures do not cut through the soft parenchyma.
- **Omental buttress**: a pedicle of omentum packed into a laceration and held with sutures.
- **Mesh wrap**: the mobilised spleen is enclosed in absorbable mesh, which is tightened around the hilum to tamponade a fractured but perfused spleen.
- **Partial splenectomy**: ligation of the segmental vessels supplying the injured pole, which then demarcates; the devitalised parenchyma is divided along the line of demarcation and the raw surface is sutured or sealed. At least about one third of the spleen, with a good blood supply, is thought to be needed to preserve meaningful immune function.

Complete mobilisation of the spleen into the wound is needed for all but the simplest repairs. After any preservation procedure, the patient is managed as in NOM, with serial haemoglobin monitoring.`,
        },
        {
          title: `Steps of a trauma splenectomy`,
          content: `1. Stand on the patient's right. With the left hand, draw the spleen gently medially and downwards to show the splenorenal (lienorenal) ligament.
2. Divide the lateral peritoneal attachments (splenorenal and phrenicosplenic ligaments) with scissors, then sweep a hand behind the spleen and the tail of the pancreas in the avascular retroperitoneal plane, delivering both medially and up into the wound.
3. Place packs in the left upper quadrant behind the delivered spleen to hold it forward and tamponade the bed.
4. Divide the splenocolic attachments and the left gastroepiploic vessels at the lower pole.
5. Ligate and divide the short gastric vessels in the gastrosplenic ligament close to the spleen, taking care not to include the gastric wall; a gastric wall bite can cause a delayed gastric fistula.
6. Identify the hilar vessels and the tail of the pancreas. Ligate the splenic artery and then the vein, ideally separately, close to the spleen, using transfixion ligatures. Mass ligation of the hilum is acceptable in extremis but increases the risk of arteriovenous fistula and pancreatic injury.
7. Remove the spleen. Inspect the bed, the tail of the pancreas, the stomach and the splenic flexure; achieve haemostasis on the diaphragm and retroperitoneum.
8. A drain is not routinely needed, but is placed if the pancreatic tail may have been injured.

In damage control surgery, rapid splenectomy is combined with packing and temporary abdominal closure, with return to theatre after physiological correction.`,
        },
        {
          title: `Splenic autotransplantation`,
          content: `After splenectomy for trauma, some surgeons implant thin slices of splenic tissue into a pouch of greater omentum. Regenerating fragments can restore some filtering function and Howell–Jolly bodies may disappear, but there is no reliable evidence that autotransplantation protects against overwhelming infection. It is not a substitute for vaccination and prophylaxis, and it is contraindicated in contaminated fields and in haematological disease, where it could cause relapse.`,
        },
      ],
    },
    {
      title: `Indications for Elective Splenectomy`,
      content: `Outside trauma, splenectomy is done because the spleen is destroying the patient's blood cells, because the spleen itself is diseased, or because the spleen is too large to live with. The table summarises the main indications; many are now uncommon because medical therapies have improved.

| Group | Condition | Notes on splenectomy |
|---|---|---|
| Immune cytopenias | Immune thrombocytopenia (ITP) | Considered for chronic ITP failing or dependent on medical treatment; thrombopoietin receptor agonists and rituximab now often tried first; durable response in about two thirds |
| | Autoimmune haemolytic anaemia (warm antibody) | Second-line after steroids and rituximab; less durable than in ITP |
| Red cell membrane disorders | Hereditary spherocytosis | Severe disease (transfusion dependence, growth failure); moderate disease selectively; delay until after about 6 years of age; cholecystectomy at the same operation if gallstones |
| Haemoglobinopathies | Thalassaemia major and intermedia | Rising transfusion requirement or hypersplenism; high risk of infection and thrombosis afterwards |
| | Sickle cell disease | Recurrent acute splenic sequestration crisis in children; chronic hypersplenism; splenic abscess |
| Myeloproliferative and lymphoid disease | Myelofibrosis, some lymphomas and leukaemias (for example splenic marginal zone lymphoma, hairy cell leukaemia) | For symptomatic massive splenomegaly, cytopenias or diagnosis; high complication rate in myelofibrosis |
| Infection | Splenic abscess | Percutaneous drainage first for unilocular abscess; splenectomy for multilocular, failed drainage or fungal abscess |
| | Hydatid cyst | Splenectomy or spleen-preserving surgery; rare in Nigeria, commoner in East and North Africa |
| Cysts and tumours | Large or symptomatic non-parasitic cysts; primary tumours (haemangioma, lymphangioma, angiosarcoma); solitary metastases | Partial splenectomy or cyst deroofing where possible for benign cysts |
| Vascular | Splenic artery aneurysm (some), splenic vein thrombosis with bleeding gastric varices | Splenectomy cures sinistral portal hypertension |
| Anatomical | Wandering spleen with torsion | Splenopexy if viable, splenectomy if infarcted |
| Incidental | En bloc resection with stomach, pancreas tail, left colon or kidney | For oncological clearance or because of direct invasion |`,
      subsections: [
        {
          title: `Hyperreactive malarial splenomegaly`,
          content: `Hyperreactive malarial splenomegaly (HMS), previously called tropical splenomegaly syndrome, is an abnormal immune response to repeated malaria infection seen in endemic areas, including Nigeria. Typical features are massive splenomegaly, very high serum IgM, high titres of malarial antibodies, hepatic sinusoidal lymphocytosis, and a clinical response to long-term antimalarial prophylaxis.

The treatment is medical: long-term antimalarial chemoprophylaxis, guided by local resistance patterns, usually for many months, with gradual regression of the spleen. Splenectomy is generally avoided because the operation on a massive spleen is hazardous and asplenia in a malaria-endemic area carries a high risk of death from malaria and bacterial sepsis. It is reserved for patients who fail medical treatment and have disabling symptoms, recurrent splenic infarction or hypersplenism, and only after the differential diagnosis (especially splenic lymphoma, which can mimic HMS) has been addressed.`,
        },
        {
          title: `Sickle cell disease and splenic sequestration`,
          content: `In children with sickle cell anaemia the spleen enlarges in infancy and then progressively infarcts, usually becoming non-functional in early childhood. Before autoinfarction, children are at risk of **acute splenic sequestration crisis**: sudden pooling of red cells in the spleen, with rapid enlargement, a fall in haemoglobin of 2 g/dL or more from baseline, reticulocytosis and hypovolaemic shock. It can kill within hours.

Treatment is resuscitation and careful transfusion (in small aliquots, because sequestered cells are released back into the circulation and may cause hyperviscosity). Recurrence is common, and splenectomy (or, in some centres, partial splenectomy or a chronic transfusion programme) is offered after recurrent or life-threatening episodes. Patients with haemoglobin SC disease or sickle beta-thalassaemia may keep a large spleen into adult life, remain at risk of sequestration and splenic infarction, and present with splenic abscess or rupture.`,
        },
        {
          title: `Splenic artery aneurysm and wandering spleen`,
          content: `**Splenic artery aneurysm** is the commonest visceral artery aneurysm. It is more frequent in women, in multiparous women, and in portal hypertension; pseudoaneurysms follow pancreatitis and trauma. Most are found incidentally on imaging. Rupture may occur into the lesser sac first (the "double rupture" phenomenon, a brief period of stability before free intraperitoneal bleeding) and carries a high mortality, especially in pregnancy. Treatment is generally advised for symptomatic aneurysms, true aneurysms of about 2 cm or more, any aneurysm in a woman who is pregnant or may become pregnant, and all pseudoaneurysms, which are more likely to rupture. Endovascular coil embolisation or stent-graft exclusion is now usually first choice; open ligation, with or without splenectomy, is used when endovascular treatment is unavailable or has failed, or for rupture in an unstable patient.

**Wandering spleen** results from absent or lax suspensory ligaments, so the spleen lies on a long vascular pedicle anywhere in the abdomen or pelvis. It presents in children and young women as a mobile abdominal mass, intermittent pain from partial torsion, or an acute abdomen from complete torsion and infarction. Doppler ultrasound or contrast CT shows the abnormal position and the twisted pedicle (the "whirl" sign). A viable spleen is untwisted and fixed (splenopexy, for example in an extraperitoneal pocket or with absorbable mesh); an infarcted spleen is removed.`,
        },
      ],
    },
    {
      title: `Elective Splenectomy: Preparation and Technique`,
      content: `Elective splenectomy is a planned operation, and the most important parts of it happen before the patient reaches theatre.

**Preoperative preparation**

- **Vaccination** at least 2 weeks before operation (pneumococcal, Haemophilus influenzae type b, meningococcal ACWY and B, and seasonal influenza), so that an antibody response develops while the spleen is still present.
- **Imaging**: ultrasound or CT to measure splenic size, identify accessory spleens and plan the approach; spleens over about 20 cm long or about 1 kg are generally regarded as massive.
- **Haematological optimisation** with the haematologist: correction of anaemia; in ITP, a short course of corticosteroid or intravenous immunoglobulin to raise the platelet count for surgery when it is very low; platelet transfusion withheld until the splenic artery is ligated, because transfused platelets are otherwise consumed by the spleen.
- **Crossmatch** blood, more for massive spleens and myelofibrosis.
- **Thromboprophylaxis plan**, because the risk of portal and splenic vein thrombosis is significant, especially with large spleens and myeloproliferative disease.
- **Consent** that includes conversion to open operation, bleeding and transfusion, pancreatic injury, infection and lifelong infection risk, thrombosis, and the possibility of relapse of the haematological disease.
- **Preoperative splenic artery embolisation** is used by some centres for massive spleens to reduce blood loss; it causes pain and fever and is not universal practice.`,
      subsections: [
        {
          title: `Laparoscopic splenectomy`,
          content: `Laparoscopic splenectomy is the standard approach for normal-sized and moderately enlarged spleens, particularly in ITP and hereditary spherocytosis. Compared with open operation it gives less pain, shorter hospital stay and fewer wound and pulmonary complications.

1. Position the patient in the right lateral decubitus position (left side up) with the table flexed, so that the spleen "hangs" from its ligaments and gravity retracts the stomach and colon. Some surgeons use a semi-lateral (anterior) approach.
2. Place three or four ports along the left costal margin.
3. Search for accessory spleens before the dissection disturbs the planes.
4. Divide the splenocolic attachments and mobilise the lower pole.
5. Divide the short gastric vessels with an energy device.
6. Approach the hilum from below or from the front; staple the hilar vessels with a vascular stapler, staying close to the spleen and away from the pancreatic tail.
7. Divide the remaining superior and lateral attachments last, so that the spleen remains suspended until the end.
8. Place the spleen in a strong retrieval bag, morcellate it within the bag and remove it through a port site, taking care not to spill fragments (splenosis). If histology needs an intact specimen, as in suspected lymphoma, extend an incision instead.

For massive spleens a hand-assisted laparoscopic technique allows the surgeon's hand to retract and control the hilum.`,
        },
        {
          title: `Open elective splenectomy`,
          content: `Open splenectomy is used for massive splenomegaly, when laparoscopic expertise or equipment is not available, and in many myelofibrosis and portal hypertension cases. A left subcostal incision gives good access for a normal or moderately enlarged spleen; a midline or long left subcostal incision extended across the midline may be needed for a massive spleen.

In massive splenomegaly, the spleen cannot be delivered safely before its blood supply is controlled. A common approach is to open the lesser sac through the gastrocolic ligament, identify the splenic artery along the upper border of the pancreas and ligate it in continuity first. The spleen then shrinks a little and autotransfuses, platelets can be given in ITP, and the subsequent mobilisation bleeds less. The hilar vessels are then divided close to the spleen, the short gastric vessels divided, and the lateral attachments divided last. Adhesions to the diaphragm in perisplenitis or after infarction can be vascular and are best divided under direct vision.`,
        },
        {
          title: `Partial splenectomy and alternatives`,
          content: `Partial splenectomy is used for some benign cysts and tumours, for selected children with hereditary spherocytosis or sickle cell sequestration (to keep some immune function while reducing haemolysis or sequestration), and in trauma. Recurrent splenic growth may lead to later completion splenectomy.

Non-surgical alternatives include partial splenic embolisation for hypersplenism, splenic irradiation for symptomatic splenomegaly in patients unfit for surgery, percutaneous drainage of abscesses and cysts, and drugs that remove the need for splenectomy, such as thrombopoietin receptor agonists in ITP and JAK inhibitors in myelofibrosis.`,
        },
      ],
    },
    {
      title: `Complications of Splenectomy`,
      content: `Splenectomy for trauma and splenectomy for disease share most complications, but the risks are higher with massive spleens, myelofibrosis, portal hypertension and emergency operations.

| Complication | Timing | Features | Prevention and management |
|---|---|---|---|
| Haemorrhage | First 24–48 hours | Shock, drain output, falling haemoglobin; often from short gastric vessels, the hilum or the diaphragm | Careful ligation; correction of coagulopathy; early return to theatre |
| Left lower lobe atelectasis, effusion, pneumonia | First few days | Fever, reduced air entry at the left base | Analgesia, physiotherapy, early mobilisation |
| Subphrenic abscess or collection | Days to weeks | Swinging fever, left shoulder tip pain, raised hemidiaphragm, pleural effusion | Ultrasound or CT; percutaneous drainage; antibiotics |
| Pancreatic injury and fistula | Days | High-amylase drain fluid, collection, pancreatitis | Ligate hilar vessels close to the spleen; drain if tail injured; most fistulas close with drainage |
| Gastric wall injury | Days | Gastric fistula, subphrenic collection | Avoid including stomach wall in short gastric ligatures |
| Wound infection and dehiscence | Days to weeks | As with any laparotomy | Standard measures |
| Thrombocytosis | Peaks about 1–3 weeks | Platelet count may exceed 1,000 × 10⁹/L | Usually transient; aspirin often given for very high counts, practice varies |
| Portal and splenic vein thrombosis | First weeks | Abdominal pain, fever, ileus, rising liver enzymes; may be silent | Have a low threshold for Doppler or CT; anticoagulate; highest risk with large spleens and myeloproliferative disease |
| Overwhelming post-splenectomy infection | Lifelong, greatest early | Fulminant sepsis | Vaccination, prophylaxis, education, standby antibiotics |
| Long-term vascular risk | Years | Increased venous thromboembolism and, in haemolytic disease, pulmonary hypertension | Awareness; thromboprophylaxis in later surgery or immobility |

The blood film after splenectomy shows Howell–Jolly bodies, target cells, Pappenheimer bodies and acanthocytes, with a neutrophil leucocytosis and thrombocytosis that may persist. These are expected and do not by themselves indicate infection, which can make the diagnosis of postoperative sepsis harder: a persistent leucocytosis beyond the first week, especially with a falling platelet count, should prompt a search for a collection.`,
      subsections: [
        {
          title: `Failure of splenectomy in haematological disease`,
          content: `In ITP and hereditary spherocytosis, relapse after initial response may be due to a missed or regenerated accessory spleen or to splenosis. Suspect this if Howell–Jolly bodies disappear from the blood film. Nuclear medicine imaging (heat-damaged labelled red cell scintigraphy) can localise residual splenic tissue, and laparoscopic excision of an accessory spleen can restore remission. In ITP, relapse is more often due to continued immune destruction elsewhere and needs medical treatment.`,
        },
      ],
    },
    {
      title: `Overwhelming Post-splenectomy Infection`,
      content: `Overwhelming post-splenectomy infection (OPSI) is fulminant sepsis in an asplenic or hyposplenic patient. It may progress from a non-specific prodrome (fever, malaise, myalgia, headache, vomiting) to septic shock, disseminated intravascular coagulation, purpura fulminans and multi-organ failure within hours. Reported mortality of established OPSI is high, up to about half of patients in older series, and survivors may lose digits or limbs to symmetrical peripheral gangrene.

**Organisms**

- **Streptococcus pneumoniae** is responsible for most cases.
- **Haemophilus influenzae type b** and **Neisseria meningitidis**.
- **Capnocytophaga canimorsus**, after dog bites or scratches.
- Gram-negative organisms including Escherichia coli, Klebsiella, Salmonella (relevant in sickle cell disease) and Pseudomonas.
- Intra-erythrocytic parasites: **Plasmodium** (more severe malaria, higher parasitaemia) and **Babesia**.

**Who is at highest risk**

- Young children, particularly under about 5 years.
- The first 2 years after splenectomy, although cases occur decades later; the risk is lifelong.
- Splenectomy for haematological malignancy, thalassaemia or other underlying disease (higher risk) compared with splenectomy for trauma (lower risk, perhaps because of splenosis and an otherwise normal immune system).
- Additional immunosuppression: chemotherapy, HIV infection, chronic liver disease.

Precise lifetime incidence estimates vary widely between studies; the consistent messages are that the risk is real, lifelong and much greater than in the general population, and that most of it is preventable.`,
      subsections: [
        {
          title: `Recognising and treating OPSI`,
          content: `Any asplenic patient with fever is treated as having OPSI until proved otherwise.

1. Resuscitate immediately along sepsis pathways: oxygen, intravenous access, fluids, blood cultures and lactate.
2. Give broad-spectrum intravenous antibiotics without delay, ideally within the first hour and before investigations are complete. A third-generation cephalosporin (for example ceftriaxone 2 g intravenously) is a common first choice, with vancomycin added where penicillin-resistant pneumococcus is prevalent or meningitis is suspected; follow local guidelines.
3. Test for malaria in every febrile asplenic patient in an endemic area, and treat severe malaria with intravenous artesunate.
4. Escalate early to high-dependency or intensive care; treat DIC and organ failure.
5. Ask about dog bites (Capnocytophaga) and travel.

Patients who are at home and cannot reach care quickly should take their standby (emergency) antibiotic course at the first sign of fever and then seek medical attention immediately.`,
        },
        {
          title: `Vaccination of the asplenic patient`,
          content: `Vaccination is the cornerstone of prevention. Schedules change and differ between countries; the principles are stable.

| Vaccine | Purpose | Practical notes |
|---|---|---|
| Pneumococcal conjugate vaccine (PCV13, PCV15 or PCV20 depending on availability and national schedule) | Better immune response including in children, with immune memory | Followed by the 23-valent polysaccharide vaccine (PPSV23) at least 8 weeks later when a lower-valency conjugate is used; revaccination intervals differ between guidelines |
| Haemophilus influenzae type b | Hib protection | One dose if not previously vaccinated, per national guidance |
| Meningococcal ACWY conjugate | Meningococcal protection | Boosters at intervals per national guidance |
| Meningococcal B | Meningococcal B protection | Two doses in most schedules |
| Seasonal influenza | Reduces secondary bacterial pneumonia | Annually |

**Timing**

- **Elective splenectomy**: at least 2 weeks before operation.
- **Emergency splenectomy**: about 2 weeks after operation, when the antibody response is better than in the immediate postoperative period. If the patient may not return, vaccinate before discharge rather than miss the opportunity.
- **Chemotherapy or immunosuppression**: vaccinate before treatment where possible, or at least 3 months after chemotherapy ends (often longer, about 6 months, after rituximab), following haematology advice.

Live vaccines are not contraindicated by asplenia alone. Vaccinations must be recorded in the patient's held record and communicated to the primary care or follow-up clinician.`,
        },
        {
          title: `Antibiotic prophylaxis and education`,
          content: `**Daily prophylaxis.** British guidance (Davies and colleagues for the British Committee for Standards in Haematology, 2011, and the UK Green Book) advises offering lifelong prophylactic antibiotics to asplenic patients at increased risk (for example those under 16 or over 50 years of age, those with a poor response to pneumococcal vaccine, a previous episode of invasive pneumococcal disease, or splenectomy for haematological malignancy), and strongly advises prophylaxis for everyone for at least the first 1–2 years after splenectomy, when the risk is greatest. Lower-risk adults who have been counselled may choose to stop after that period, provided they carry a standby course. Oral phenoxymethylpenicillin (adults commonly 250–500 mg twice daily) or amoxicillin is used, with a macrolide such as erythromycin in penicillin allergy. Other guidelines are less prescriptive; adherence falls with time, so the reason for prophylaxis must be explained.

**Standby antibiotics.** Every asplenic patient should hold an emergency course of an appropriate antibiotic (for example amoxicillin, or a macrolide or fluoroquinolone in penicillin allergy) to start immediately with fever if medical care is not quickly available.

**Education and alert systems.** Give a written information leaflet and an alert card or bracelet stating that the patient has no spleen. Teach the patient that fever, rigors or unexplained illness need same-day medical review; that dog and animal bites need antibiotics; and, in a malaria-endemic country, that malaria is more dangerous for them, so insecticide-treated nets and prompt testing and treatment of fever are essential. Travellers to other malarious areas should take chemoprophylaxis appropriate to their destination.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `**Children.** Children are more likely than adults to be managed successfully without operation, and NOM is the standard of care for the stable injured child whatever the grade. Their spleens have a thicker capsule and the segmental vessels run transversely, so lacerations tend to run parallel to vessels rather than across them. Children compensate for blood loss with tachycardia and vasoconstriction until late, so hypotension is a pre-arrest sign. Splenectomy carries the greatest risk of OPSI in young children, which is why elective splenectomy for haematological disease is deferred, where possible, until after about 6 years of age. The American Pediatric Surgical Association guidelines (Stylianos, 2000, and later revisions) reduced intensive care use, imaging and bed rest for stable children; later protocols use physiological criteria to shorten stay further.

**Pregnancy.** Trauma in pregnancy is assessed with both patients in mind, but resuscitating the mother is the best treatment for the fetus. From about 20 weeks, place the patient with left lateral tilt or manually displace the uterus to relieve aortocaval compression. Physiological tachycardia and haemodilution mask blood loss. CT should not be withheld when needed. Spontaneous splenic rupture and splenic artery aneurysm rupture are rare but recognised in pregnancy, typically in the third trimester, and carry high maternal and fetal mortality; they can mimic placental abruption or uterine rupture. NOM is possible in the stable pregnant patient, but the threshold for operation is lower, and the obstetric team must be involved from the start.

**Older people.** Older patients have less physiological reserve, are more likely to be on anticoagulants or antiplatelet drugs, and fail NOM more often in some series. Age alone is not a contraindication to NOM, but anticoagulation must be reversed promptly, monitoring should be closer and the decision to operate earlier.`,
      subsections: [
        {
          title: `Sickle cell disease and the spleen`,
          content: `- **Children before autoinfarction**: risk of acute splenic sequestration and of splenic injury in a large spleen; penicillin prophylaxis from infancy and pneumococcal vaccination are standard because functional hyposplenism develops early.
- **Adults with sickle cell anaemia**: the spleen is usually small and fibrotic; splenic injury is uncommon, but functional asplenia means the same infection risks as after splenectomy.
- **Haemoglobin SC and sickle beta-thalassaemia**: the spleen may stay large into adult life, with risks of sequestration, infarction, abscess (Salmonella and Staphylococcus are prominent) and rupture.
- **Perioperative care**: transfusion to an appropriate target haemoglobin (as advised by the haematologist), hydration, oxygenation, warmth and analgesia to prevent crises.`,
        },
        {
          title: `HIV infection and other immunosuppression`,
          content: `People living with HIV have impaired antibody responses and are at higher risk of invasive pneumococcal disease. Splenectomy adds to this, and vaccine responses are better when the CD4 count has recovered on antiretroviral therapy. Splenic preservation is especially valuable in these patients. Splenomegaly in HIV may be due to opportunistic infection (tuberculosis, histoplasmosis), lymphoma or Kaposi sarcoma; splenectomy is occasionally needed for diagnosis or for refractory cytopenia, but tissue diagnosis by less invasive means is preferred where possible.`,
        },
      ],
    },
    {
      title: `Practice in Resource-limited Settings`,
      content: `Many of the principles above were developed in trauma centres with 24-hour CT, interventional radiology, blood banks and intensive care. The principles apply everywhere, but how they are applied must fit the setting.

- **NOM is a system, not a decision.** It is safe only where a surgeon can examine the patient repeatedly, blood is available, the haemoglobin can be checked promptly and a theatre can be opened at night. Where these cannot be guaranteed, laparotomy for a significant splenic injury is a reasonable choice, not a failure.
- **Ultrasound is the essential imaging tool.** Surgeons and emergency physicians should be trained in FAST and serial bedside ultrasound.
- **Blood.** Walking blood donor programmes and family donors are often the reality; plan before blood is needed. Autotransfusion of uncontaminated haemoperitoneum (filtered through gauze into citrate-containing bags) has a long history in African practice for isolated splenic injuries and ruptured ectopic pregnancy, when blood is not available; it should not be used when the bowel is injured.
- **Splenic preservation** by splenorrhaphy or partial splenectomy needs no technology beyond sutures, omentum and skill, and is especially valuable where vaccines are hard to obtain.
- **Vaccines and antibiotics.** Pneumococcal conjugate and meningococcal vaccines may not be stocked routinely for adults and may need to be prescribed and purchased. Make the plan, document it, and confirm completion at follow-up. Daily penicillin prophylaxis is cheap and widely available.
- **Malaria.** Asplenic patients should sleep under insecticide-treated nets, seek testing for every fever, and receive prompt artemisinin-based treatment; some clinicians recommend continuous chemoprophylaxis, but this is not settled practice and drug choice depends on local resistance.
- **Late presentation.** Patients transferred hours or days after injury, already transfused elsewhere, are common. Ask what has been given, reassess physiology from first principles, and do not let a long-standing haemoperitoneum be mistaken for stability.`,
      subsections: [
        {
          title: `Prognosis`,
          content: `For isolated splenic injury managed promptly, mortality is low; deaths are usually due to associated injuries, delayed presentation, or delayed recognition of ongoing haemorrhage. NOM success rates are highest in children and in low-grade injuries, and angioembolisation has extended success to many higher-grade injuries where it is available. Elective laparoscopic splenectomy for normal-sized spleens is a safe operation with low mortality; splenectomy for massive splenomegaly, myelofibrosis or portal hypertension carries much higher morbidity and mortality, largely from bleeding, thrombosis and infection. Long-term outcome after splenectomy is good when vaccination, prophylaxis and education are complete, and poor when they are neglected.`,
        },
        {
          title: `A summary algorithm for blunt splenic injury`,
          content: `1. Primary survey and resuscitation; FAST in the resuscitation room.
2. Unstable (non-responder or transient responder) with a positive FAST or peritonitis: proceed to laparotomy; splenectomy is usually the right operation.
3. Stable or rapid responder: contrast-enhanced CT where available to grade the injury and identify vascular lesions and associated injuries.
4. Stable, no other indication for laparotomy: NOM in a monitored bed with serial examination and haemoglobin.
5. Contrast blush, pseudoaneurysm or high-grade injury in a stable patient: angioembolisation where available; otherwise very close observation with a low threshold for operation.
6. Deterioration at any stage: operate.
7. After splenectomy or extensive embolisation: vaccination, prophylaxis, education and an alert card before the patient leaves follow-up.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The spleen is one of the most frequently injured abdominal organs in blunt trauma, and enlarged spleens from malaria, sickle cell disease or HMS are injured by trivial force and can rupture spontaneously.`,
    `Physiology, not the injury grade, decides whether a patient needs laparotomy: an unstable patient goes to theatre whatever the grade.`,
    `The 2018 AAST scale grades injuries I–V, and vascular injury (pseudoaneurysm, arteriovenous fistula or active bleeding) automatically makes an injury grade IV or V.`,
    `Non-operative management is the standard for stable patients without another indication for laparotomy, but only where close monitoring, blood and a theatre are available at any hour.`,
    `Angioembolisation increases the success of NOM for high-grade injuries and those with a contrast blush; where it is unavailable, the threshold for operation should be lower.`,
    `Splenic preservation by splenorrhaphy, mesh wrap or partial splenectomy is appropriate only in stable patients; damage control outranks organ preservation.`,
    `At splenectomy, ligate the hilar vessels close to the spleen to protect the tail of the pancreas, and avoid including gastric wall in short gastric ligatures.`,
    `In ITP, give platelets only after the splenic artery is ligated, and search for accessory spleens to prevent relapse.`,
    `Hyperreactive malarial splenomegaly is treated with long-term antimalarial prophylaxis; splenectomy is a last resort.`,
    `Overwhelming post-splenectomy infection is mainly pneumococcal, is greatest in young children and in the first 2 years, is lifelong, and has a high mortality once established.`,
    `Vaccinate at least 2 weeks before elective splenectomy, and about 2 weeks after emergency splenectomy (or before discharge if follow-up is uncertain).`,
    `Asplenic patients need antibiotic prophylaxis, a standby antibiotic course, an alert card, and education that any fever is an emergency; in Nigeria, malaria prevention and prompt treatment are part of this.`,
  ],

  examTips: [
    `When asked how to manage a splenic injury, state the patient's haemodynamic status first; examiners penalise candidates who jump to a grade-based plan.`,
    `Know the 2018 AAST grades, particularly that a pseudoaneurysm or contained active bleeding makes an injury grade IV, and active bleeding into the peritoneum makes it grade V.`,
    `List the prerequisites for non-operative management as a set: stable patient, no peritonitis or other laparotomy indication, monitored bed, serial examination by a consistent team, blood available, and immediate theatre access.`,
    `For the steps of splenectomy, describe mobilisation by dividing the splenorenal ligament and delivering the spleen medially, then short gastrics, then the hilum close to the spleen; mention the pancreatic tail.`,
    `Be precise about vaccine timing (2 weeks before elective, about 2 weeks after emergency) and name the three classic organisms plus Capnocytophaga and malaria.`,
    `In the clinical examination of a patient with splenomegaly, describe the features that distinguish the spleen from an enlarged left kidney: notch, moving towards the right iliac fossa, cannot get above it, dull to percussion, not ballotable.`,
    `For fellowship candidates, be ready to discuss the WSES classification and to defend NOM decisions in a hospital without interventional radiology.`,
  ],

  clinicalPearls: [
    `Left lower rib fractures should make you look for a splenic injury, and a splenic injury should make you look for a left diaphragmatic injury.`,
    `Left shoulder tip pain in a patient with abdominal trauma (Kehr's sign) is splenic blood under the diaphragm until proved otherwise.`,
    `In a febrile patient with malaria who becomes suddenly pale and shocked with abdominal pain, think of splenic rupture, not only of severe malaria.`,
    `A stable blood pressure in a young adult or child does not mean stable physiology; watch the pulse, the capillary refill, the lactate and the trend in haemoglobin.`,
    `If you start a splenorrhaphy and the spleen keeps bleeding, take it out; a living patient without a spleen is better than a dead patient with one.`,
    `In ITP, hold the platelets until the splenic artery is tied; platelets given earlier are swallowed by the spleen.`,
    `A persistent leucocytosis with a falling platelet count after the first postoperative week suggests a subphrenic collection rather than the expected post-splenectomy blood picture.`,
    `Disappearance of Howell–Jolly bodies after splenectomy for ITP or spherocytosis points to residual splenic tissue.`,
  ],

  commonMistakes: [
    `Sending an unstable patient to the CT scanner instead of to theatre.`,
    `Embarking on non-operative management in a hospital where the patient cannot be examined regularly, blood is not available or theatre cannot be opened at night.`,
    `Relying on a single normal haemoglobin in an acutely bleeding patient, before haemodilution has occurred.`,
    `Mass ligation of the splenic hilum with a bite of the pancreatic tail, leading to pancreatic fistula and subphrenic collection.`,
    `Forgetting to vaccinate after emergency splenectomy, or failing to record and hand over the vaccination plan, so the patient is never vaccinated.`,
    `Treating fever in an asplenic patient as a minor illness and delaying antibiotics while waiting for results.`,
    `Recommending splenectomy for hyperreactive malarial splenomegaly before an adequate trial of antimalarial prophylaxis and exclusion of splenic lymphoma.`,
    `Transfusing large volumes rapidly in acute splenic sequestration, ignoring the release of sequestered cells and the risk of hyperviscosity.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.`,
    `Stassen NA, Bhullar I, Cheng JD, et al. Selective nonoperative management of blunt splenic injury: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S294–S300.`,
    `Peitzman AB, Heil B, Rivera L, et al. Blunt splenic injury in adults: multi-institutional study of the Eastern Association for the Surgery of Trauma. J Trauma. 2000;49(2):177–189.`,
    `Stylianos S. Evidence-based guidelines for resource utilization in children with isolated spleen or liver injury. J Pediatr Surg. 2000;35(2):164–169.`,
    `Davies JM, Lewis MP, Wimperis J, et al. Review of guidelines for the prevention and treatment of infection in patients with an absent or dysfunctional spleen: prepared on behalf of the British Committee for Standards in Haematology. Br J Haematol. 2011;155(3):308–317.`,
    `Rubin LG, Schaffner W. Care of the asplenic patient. N Engl J Med. 2014;371(4):349–356.`,
    `King H, Shumacker HB Jr. Splenic studies. I. Susceptibility to infection after splenectomy performed in infancy. Ann Surg. 1952;136(2):239–242.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist is brought in 40 minutes after a crash. Pulse is 128/min and blood pressure 78/50 mmHg. He has left lower rib tenderness and left upper quadrant guarding. After 1 L of crystalloid and 2 units of blood his blood pressure rises briefly to 100/60 mmHg and then falls again. FAST shows free fluid in the splenorenal recess. What is the most appropriate next step?`,
      options: [`Contrast-enhanced CT of the abdomen to grade the splenic injury`, `Immediate laparotomy`, `Angioembolisation of the splenic artery`, `Admission to high-dependency care for non-operative management`, `Diagnostic peritoneal lavage to confirm haemoperitoneum`],
      correctAnswer: 1,
      explanation: `He is a transient responder with a positive FAST: physiology mandates laparotomy whatever the anatomical grade. Taking an unstable patient to CT delays haemorrhage control and is a classic error. Angioembolisation is reserved for stable patients or transient responders in centres with a hybrid theatre, which is not the usual setting. Non-operative management requires stability. DPL adds nothing once FAST has shown haemoperitoneum in a shocked patient and would only delay definitive control.`,
    },
    {
      id: 'q2',
      question: `A stable 35-year-old woman has a contrast-enhanced CT after a fall. It shows a splenic laceration 2 cm deep and a focal collection of vascular contrast within the splenic parenchyma that fades on delayed images. There is a small volume of perisplenic blood. Using the 2018 AAST Organ Injury Scale, what is the grade of this injury?`,
      options: [`Grade I`, `Grade II`, `Grade III`, `Grade IV`, `Grade V`],
      correctAnswer: 3,
      explanation: `A collection of vascular contrast that fades on delayed images is a pseudoaneurysm, a contained splenic vascular injury. In the 2018 AAST revision any vascular injury confined within the capsule makes the injury grade IV, whatever the laceration depth. A 1–3 cm laceration alone would be grade II, and a laceration over 3 cm grade III. Grade V requires a shattered spleen or active bleeding extending beyond the spleen into the peritoneum. Grade I describes only small subcapsular haematomas and superficial lacerations.`,
    },
    {
      id: 'q3',
      question: `A 22-year-old man with a grade III splenic injury on CT has been managed non-operatively for 18 hours. His pulse has risen from 88 to 118/min, his blood pressure is 102/70 mmHg, and his haemoglobin has fallen from 11.8 to 8.6 g/dL despite 2 units of blood. He is increasingly tender across the upper abdomen. Interventional radiology is not available. What is the most appropriate management?`,
      options: [`Laparotomy`, `Transfuse 2 further units and repeat the haemoglobin in 6 hours`, `Repeat contrast-enhanced CT`, `Start tranexamic acid and continue observation`, `Transfer to another state for angioembolisation`],
      correctAnswer: 0,
      explanation: `Rising pulse, a falling haemoglobin despite transfusion and spreading tenderness define failure of non-operative management. Without interventional radiology, the answer is laparotomy. Further transfusion and observation delay haemorrhage control and risk the lethal triad. Repeat CT would not change management and wastes time. Tranexamic acid is most useful within 3 hours of injury and does not replace operation. Transfer of a deteriorating patient over long distances is dangerous when laparotomy can be done on site.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old man is having an elective open splenectomy for chronic immune thrombocytopenia. His platelet count this morning is 18 × 10⁹/L despite a course of intravenous immunoglobulin. Six units of platelets are available. When should the platelets ideally be transfused?`,
      options: [`The evening before surgery`, `At induction of anaesthesia`, `At skin incision`, `Only if bleeding occurs after the spleen has been removed`, `After the splenic artery has been ligated`],
      correctAnswer: 4,
      explanation: `In ITP the spleen is the main site of platelet destruction, so platelets given while the splenic circulation is intact are rapidly consumed. Transfusing after the splenic artery is ligated allows the platelets to circulate and support haemostasis during the rest of the operation. Giving them the evening before, at induction or at incision wastes them. Withholding them until bleeding occurs after removal is too late in a patient with a very low count and risks avoidable haemorrhage.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old woman is listed for elective laparoscopic splenectomy for hereditary spherocytosis in 6 weeks. She has had no vaccines since childhood. What is the best plan for her vaccinations?`,
      options: [`Give all vaccines on the morning of surgery`, `Give all vaccines 2 weeks after surgery`, `Give the vaccines at least 2 weeks before surgery`, `Give only pneumococcal polysaccharide vaccine 1 day before surgery`, `Vaccination is unnecessary because she will receive penicillin prophylaxis`],
      correctAnswer: 2,
      explanation: `Before elective splenectomy, vaccines should be given at least 2 weeks before operation so that an antibody response develops while the spleen is still present. Vaccinating on the morning of surgery or the day before gives inadequate time, and polysaccharide vaccine alone is suboptimal; conjugate pneumococcal, Hib and meningococcal vaccines are also needed. Postoperative vaccination at 2 weeks is the plan for emergency, not elective, splenectomy. Antibiotic prophylaxis complements vaccination and never replaces it.`,
    },
    {
      id: 'q6',
      question: `A 26-year-old man had an emergency splenectomy for a shattered spleen after a road crash 12 days ago. He is ready for discharge and lives in a rural area 200 km away; he says he is unlikely to return for follow-up. What is the best approach to his vaccinations?`,
      options: [`Give the vaccines before discharge`, `Defer vaccination until 6 months after surgery`, `Arrange vaccination at his next clinic visit in 2 weeks`, `Give only influenza vaccine now`, `Vaccinate only if he develops a febrile illness`],
      correctAnswer: 0,
      explanation: `After emergency splenectomy, vaccination at about 2 weeks gives a better antibody response, but if the patient may not return, vaccinating before discharge is preferred to missing the opportunity altogether. He is at day 12, close to the ideal time. Deferring to 6 months or to a clinic visit he will probably miss leaves him unprotected in the highest-risk period. Influenza vaccine alone does not cover the encapsulated bacteria, and vaccination after infection begins is useless.`,
    },
    {
      id: 'q7',
      question: `A 19-year-old asplenic student (splenectomy for trauma 3 years ago) presents with a 6-hour history of fever, rigors, vomiting and myalgia. Pulse is 124/min, blood pressure 92/58 mmHg, and there is a faint petechial rash on the legs. What is the most important immediate action?`,
      options: [`Take a malaria film and treat if positive`, `Arrange abdominal ultrasound for a subphrenic collection`, `Admit for observation and give paracetamol`, `Give intravenous broad-spectrum antibiotics immediately after blood cultures`, `Wait for the full blood count and C-reactive protein before deciding`],
      correctAnswer: 3,
      explanation: `Fever with shock and petechiae in an asplenic patient is overwhelming post-splenectomy infection until proved otherwise; mortality rises with every hour of delay, so intravenous antibiotics such as ceftriaxone must be given immediately after blood cultures. A malaria test is also essential in an endemic area, but treatment of bacterial sepsis must not wait for it. A subphrenic collection is unlikely 3 years after surgery. Observation with antipyretics or waiting for blood results dangerously delays treatment.`,
    },
    {
      id: 'q8',
      question: `A 4-year-old girl with sickle cell anaemia presents with sudden pallor, lethargy and a rapidly enlarging spleen now palpable 8 cm below the costal margin. Her haemoglobin is 4.1 g/dL (baseline 7.8 g/dL) and the reticulocyte count is high. Pulse is 170/min. What is the most likely diagnosis?`,
      options: [`Aplastic crisis due to parvovirus B19`, `Acute splenic sequestration crisis`, `Hyperhaemolytic crisis`, `Splenic abscess`, `Traumatic splenic rupture`],
      correctAnswer: 1,
      explanation: `A sudden fall in haemoglobin of more than 2 g/dL from baseline, rapid splenic enlargement, reticulocytosis and shock in a young child with sickle cell anaemia define acute splenic sequestration crisis. Aplastic crisis causes anaemia with a low reticulocyte count and no splenic enlargement. Hyperhaemolysis occurs after transfusion without splenic pooling. A splenic abscess presents with fever and tenderness rather than an acute fall in haemoglobin. There is no history of trauma, and rupture would cause peritonism and free fluid.`,
    },
    {
      id: 'q9',
      question: `During an emergency splenectomy for trauma, the surgeon uses a single mass ligature across the splenic hilum to save time. On the fourth postoperative day the drain output rises to 400 mL/day of clear fluid. Which investigation of the drain fluid is most likely to confirm the cause?`,
      options: [`Bilirubin`, `Creatinine`, `Triglycerides`, `Glucose`, `Amylase`],
      correctAnswer: 4,
      explanation: `The tail of the pancreas lies close to the splenic hilum, often within the splenorenal ligament, and is easily caught in a mass hilar ligature. Clear, high-volume drain fluid days later suggests a pancreatic fistula, confirmed by drain amylase several times higher than the serum level. Bilirubin would indicate a bile leak, unlikely from the left upper quadrant. Creatinine identifies urine leaks. Triglycerides point to chyle. Glucose measurement does not identify a pancreatic leak.`,
    },
    {
      id: 'q10',
      question: `A 25-year-old farmer from a malaria-endemic area of Nigeria has had a massive spleen for 3 years. Investigations show a very high serum IgM, high malarial antibody titres and hepatic sinusoidal lymphocytosis on liver biopsy. Peripheral blood film shows no atypical lymphocytes. What is the most appropriate first-line treatment?`,
      options: [`Elective open splenectomy`, `Splenic irradiation`, `Long-term antimalarial prophylaxis`, `Partial splenic embolisation`, `Corticosteroids`],
      correctAnswer: 2,
      explanation: `This is hyperreactive malarial splenomegaly: massive splenomegaly, very high IgM, high malarial antibodies and sinusoidal lymphocytosis. First-line treatment is long-term antimalarial prophylaxis, with gradual regression of the spleen. Splenectomy on a massive spleen is hazardous and leaves an asplenic patient in a malaria-endemic area at high risk of death; it is a last resort. Irradiation and embolisation are not first-line. Corticosteroids do not treat the underlying malarial stimulus.`,
    },
    {
      id: 'q11',
      question: `Ten days after elective splenectomy for hereditary spherocytosis, a 32-year-old woman is well, afebrile and mobile. Routine blood tests show a platelet count of 820 × 10⁹/L and a white cell count of 13 × 10⁹/L, and the film shows Howell–Jolly bodies and target cells. What is the most appropriate interpretation?`,
      options: [`Subphrenic abscess requiring CT`, `Essential thrombocythaemia requiring hydroxycarbamide`, `Portal vein thrombosis requiring anticoagulation`, `Expected changes after splenectomy`, `Overwhelming post-splenectomy infection requiring intravenous antibiotics`],
      correctAnswer: 3,
      explanation: `Thrombocytosis peaking in the first 1–3 weeks, a mild neutrophil leucocytosis, Howell–Jolly bodies and target cells are expected after splenectomy. In a well, afebrile patient no further investigation is needed. A subphrenic abscess would cause fever, pain or a rising white count. Essential thrombocythaemia is not diagnosed in the setting of reactive post-splenectomy thrombocytosis. Portal vein thrombosis causes pain, fever or ileus. OPSI presents with fever and systemic illness, not a normal patient with expected blood changes.`,
    },
    {
      id: 'q12',
      question: `A 9-year-old boy fell from a mango tree 6 hours ago. He is alert, pulse 96/min, blood pressure normal for age, and he has left upper quadrant tenderness without peritonism. CT shows an isolated splenic laceration involving segmental vessels, devascularising about 30% of the spleen (AAST grade IV), with moderate haemoperitoneum and no contrast blush. Haemoglobin is stable on repeat testing. What is the most appropriate management?`,
      options: [`Non-operative management in a monitored bed`, `Laparotomy and splenectomy`, `Laparotomy and splenorrhaphy`, `Prophylactic angioembolisation`, `Diagnostic laparoscopy`],
      correctAnswer: 0,
      explanation: `In children, non-operative management is the standard for the stable patient regardless of AAST grade, with success rates higher than in adults. This boy is stable with an isolated injury, no peritonism and a stable haemoglobin. Laparotomy, either for splenectomy or repair, is not indicated in a stable child and splenectomy carries the highest lifetime OPSI risk in young patients. Angioembolisation is used for contrast blush or deterioration, not routinely. Laparoscopy adds nothing in blunt isolated splenic injury.`,
    },
    {
      id: 'q13',
      question: `At laparotomy for blunt trauma in a 33-year-old man, the abdomen contains 1.5 L of blood. The spleen has a 3 cm laceration at the lower pole that is oozing; the hilum is intact. He has been stable throughout with normal temperature and no coagulopathy, and there are no other injuries. Which procedure is most appropriate?`,
      options: [`Total splenectomy`, `Splenectomy with splenic autotransplantation`, `Splenorrhaphy or partial (lower pole) splenectomy`, `Packing and temporary abdominal closure`, `Mass ligation of the splenic hilum`],
      correctAnswer: 2,
      explanation: `A stable, warm patient without coagulopathy and an isolated polar laceration with an intact hilum is ideal for splenic preservation by splenorrhaphy or partial splenectomy, preserving immune function. Total splenectomy, with or without autotransplantation, sacrifices function unnecessarily in this situation. Packing and temporary closure are damage control measures for a physiologically deranged patient. Mass hilar ligation would remove the spleen's blood supply, risks pancreatic injury and is never a preservation technique.`,
    },
    {
      id: 'q14',
      question: `A 38-year-old man fell from a ladder and has left lower rib fractures. He is stable. CT shows a grade III splenic laceration with active contrast extravasation that increases on delayed images but is confined within the splenic capsule. The hospital has a 24-hour interventional radiology service. What is the most appropriate next step?`,
      options: [`Immediate splenectomy`, `Observation alone in the ward`, `Discharge with activity restriction`, `Repeat CT in 24 hours`, `Splenic angioembolisation`],
      correctAnswer: 4,
      explanation: `Active contrast extravasation confined within the capsule upgrades this to an AAST grade IV injury, which carries a high risk of non-operative failure. In a stable patient with interventional radiology available, angioembolisation increases the success of non-operative management. Immediate splenectomy is unnecessary in a stable patient. Observation alone, discharge or repeat imaging ignore a lesion likely to bleed. If he became unstable, laparotomy would replace embolisation as the next step.`,
    },
    {
      id: 'q15',
      question: `A 27-year-old man who had a splenectomy for trauma 4 years ago and never completed his vaccinations develops fever and headache and, within 12 hours, septic shock with purpura fulminans. He has had no animal contact. Blood cultures are taken. Which organism is most likely to be isolated?`,
      options: [`Haemophilus influenzae type b`, `Streptococcus pneumoniae`, `Neisseria meningitidis`, `Capnocytophaga canimorsus`, `Staphylococcus aureus`],
      correctAnswer: 1,
      explanation: `Streptococcus pneumoniae causes most cases of OPSI. Its polysaccharide capsule resists phagocytosis without opsonisation, and the spleen's marginal zone is central to clearing poorly opsonised encapsulated organisms and to IgM responses against capsular polysaccharides. Haemophilus influenzae type b and Neisseria meningitidis are the other classic encapsulated causes but are less frequent. Capnocytophaga causes fulminant sepsis after dog bites in asplenic patients, but it is rare and he has had no animal contact. Staphylococcus aureus is not a characteristic OPSI organism.`,
    },
    {
      id: 'q16',
      question: `A 41-year-old woman with a stable grade II splenic injury has been managed non-operatively and is ready for discharge on the fourth day. She works as a market trader and rides a motorcycle to work. What is the most important advice to give her?`,
      options: [`She needs lifelong penicillin prophylaxis`, `She needs pneumococcal and meningococcal vaccination before discharge`, `She should return immediately if she develops abdominal or left shoulder pain or faintness`, `She can resume all activities including motorcycle riding immediately`, `She needs weekly CT scans for 6 weeks`],
      correctAnswer: 2,
      explanation: `Delayed splenic rupture can occur days or weeks after injury, so patients managed non-operatively must be told to return immediately with abdominal or shoulder tip pain, faintness or collapse. Her spleen is preserved, so routine vaccination and antibiotic prophylaxis are not required. Strenuous activity and motorcycle riding should be restricted for several weeks after a splenic injury. Routine repeated CT is not needed in a patient who remains well and would add cost and radiation.`,
    },
    {
      id: 'q17',
      question: `A 52-year-old man with myelofibrosis underwent splenectomy for a massive spleen 9 days ago. He now has worsening upper abdominal pain, low-grade fever, anorexia and abdominal distension. His platelet count is 1,100 × 10⁹/L and liver enzymes are mildly raised. What is the most likely diagnosis?`,
      options: [`Pancreatic fistula`, `Reactive thrombocytosis alone`, `Left lower lobe pneumonia`, `Overwhelming post-splenectomy infection`, `Portal or splenic vein thrombosis`],
      correctAnswer: 4,
      explanation: `Portal and splenic vein thrombosis is particularly common after splenectomy for massive spleens and myeloproliferative disease, and presents with abdominal pain, fever, ileus and mildly raised liver enzymes; Doppler ultrasound or CT confirms it and anticoagulation is required. Thrombocytosis alone does not cause pain and distension. A pancreatic fistula is suggested by high-amylase drain fluid or a collection. Pneumonia causes chest signs. OPSI is a fulminant sepsis rather than a subacute illness with raised liver enzymes.`,
    },
    {
      id: 'q18',
      question: `A 7-year-old girl with hereditary spherocytosis needs a splenectomy because of transfusion dependence. Ultrasound shows several small gallstones. What is the most appropriate operative plan?`,
      options: [`Splenectomy and cholecystectomy at the same operation`, `Splenectomy now and cholecystectomy only if symptoms develop`, `Cholecystectomy now and splenectomy deferred until adulthood`, `Splenectomy now and ursodeoxycholic acid for the gallstones`, `Cholecystectomy alone, as gallstones are the cause of her anaemia`],
      correctAnswer: 0,
      explanation: `Pigment gallstones are common in hereditary spherocytosis, and when splenectomy is indicated in a child with gallstones, concurrent cholecystectomy avoids a second operation and the risk of future biliary complications. Leaving stones increases the risk of cholecystitis and choledocholithiasis. Deferring splenectomy until adulthood ignores her transfusion dependence, and splenectomy after 6 years of age is acceptable. Ursodeoxycholic acid does not dissolve pigment stones. Gallstones do not cause her anaemia; haemolysis causes the stones.`,
    },
    {
      id: 'q19',
      question: `A 29-year-old woman at 32 weeks of gestation is a passenger in a car crash. She is pale, pulse 130/min, blood pressure 80/50 mmHg, with left upper quadrant tenderness. FAST shows free fluid in the left upper quadrant. What is the most appropriate immediate step while resuscitation begins?`,
      options: [`Immediate caesarean section in the emergency department`, `CT of the abdomen with fetal shielding`, `Non-operative management with fetal monitoring`, `Left lateral tilt or manual displacement of the uterus`, `Diagnostic peritoneal lavage above the umbilicus`],
      correctAnswer: 3,
      explanation: `After about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, worsening hypotension. Left lateral tilt or manual uterine displacement is an immediate step during resuscitation, followed by laparotomy for her haemorrhage with obstetric involvement. Resuscitative caesarean section is for maternal cardiac arrest. CT is inappropriate in an unstable patient. Non-operative management is not possible when the mother is shocked. DPL adds nothing once FAST is positive in a shocked patient.`,
    },
    {
      id: 'q20',
      question: `A 36-year-old woman underwent splenectomy for ITP 2 years ago and had a durable response. Her platelet count has now fallen to 25 × 10⁹/L. A blood film no longer shows Howell–Jolly bodies, which were present after surgery. What is the most likely explanation?`,
      options: [`Development of hypersplenism in the liver`, `Hypertrophy of an accessory spleen`, `Aplastic anaemia`, `Folate deficiency`, `Laboratory error`],
      correctAnswer: 1,
      explanation: `Disappearance of Howell–Jolly bodies after splenectomy indicates that functioning splenic tissue is again removing red cell inclusions. In ITP, relapse with this finding suggests an accessory spleen or splenosis, which can be localised by scintigraphy and excised. The liver does not acquire a hypersplenic function that removes Howell–Jolly bodies. Aplastic anaemia and folate deficiency would cause other cytopenias and would not restore splenic pitting function. Laboratory error does not explain both changes together.`,
    },
    {
      id: 'q21',
      question: `A 24-year-old man with a fractured femur and a grade II splenic injury on CT is managed non-operatively and remains haemodynamically stable with a stable haemoglobin for 48 hours. The orthopaedic team asks about venous thromboembolism prophylaxis. What is the most appropriate advice?`,
      options: [`Avoid all pharmacological prophylaxis until the spleen has healed on CT`, `Give therapeutic-dose anticoagulation`, `Use only aspirin until discharge`, `Start prophylaxis only after splenectomy`, `Start pharmacological prophylaxis now with mechanical measures`],
      correctAnswer: 4,
      explanation: `He has a high thromboembolic risk from trauma and a femoral fracture, and his splenic injury has been stable for 48 hours. Current evidence suggests that early pharmacological prophylaxis, once the haemoglobin is stable, does not increase non-operative failure, so prophylactic-dose low molecular weight heparin with mechanical measures is appropriate. Withholding prophylaxis until radiological healing leaves him unprotected for weeks. Therapeutic anticoagulation is unnecessary and risky. Aspirin alone is inadequate. Splenectomy is not planned.`,
    },
    {
      id: 'q22',
      question: `A surgeon performs an open elective splenectomy for a massive spleen measuring 28 cm in a patient with myelofibrosis. Which step best reduces intraoperative blood loss before the spleen is mobilised?`,
      options: [`Dividing the splenorenal ligament first and delivering the spleen into the wound`, `Dividing the phrenicosplenic attachments first`, `Ligating the splenic artery in continuity along the upper border of the pancreas through the lesser sac`, `Clamping the hilum en masse at the start`, `Giving platelet transfusion at induction`],
      correctAnswer: 2,
      explanation: `In massive splenomegaly, early ligation of the splenic artery in continuity through the lesser sac reduces inflow, allows the spleen to shrink and autotransfuse, and makes subsequent mobilisation safer. Delivering a massive spleen by dividing the lateral ligaments first risks tearing the capsule and collateral vessels. Mass hilar clamping at the start risks pancreatic injury and uncontrolled bleeding. Platelet transfusion before arterial ligation is wasted on splenic sequestration and does not control bleeding from vessels.`,
    },
    {
      id: 'q23',
      question: `A 34-year-old asplenic man, who had a splenectomy for trauma 5 years ago, is bitten on the hand by a dog. The wound is small and clean. Which organism is of particular concern because of his asplenia?`,
      options: [`Capnocytophaga canimorsus`, `Pasteurella multocida`, `Clostridium tetani`, `Rabies virus`, `Bartonella henselae`],
      correctAnswer: 0,
      explanation: `Capnocytophaga canimorsus, part of normal canine oral flora, can cause fulminant sepsis, DIC and purpura fulminans in asplenic patients, so prophylactic antibiotics such as co-amoxiclav are advised after any dog bite. Pasteurella is a common cause of bite wound infection but is not especially linked to asplenia. Tetanus and rabies risks must also be addressed after any dog bite, but they are not increased by asplenia. Bartonella henselae is associated with cat scratches.`,
    },
    {
      id: 'q24',
      question: `A 20-year-old man with a stable, isolated grade III splenic injury is admitted to a district hospital at night. There is no CT scanner, no interventional radiology, no blood in the blood bank, and the only surgeon on call is also covering another hospital 40 km away. What is the most appropriate management?`,
      options: [`Non-operative management on the general ward with 12-hourly observations`, `Laparotomy, or transfer to a centre able to provide safe non-operative management`, `Discharge with advice to return if pain worsens`, `Observation with oral tranexamic acid only`, `Diagnostic peritoneal lavage and observation`],
      correctAnswer: 1,
      explanation: `Non-operative management is only safe when the patient can be monitored closely, blood is available and a surgeon and theatre are immediately accessible. None of these is true here, so either early laparotomy or prompt transfer of the stable patient to a centre equipped for NOM is appropriate. Ward observation with infrequent checks risks missing deterioration. Discharge is unsafe. Tranexamic acid does not replace monitoring or haemorrhage control. DPL adds no useful information once the injury is known.`,
    },
    {
      id: 'q25',
      question: `A 23-year-old woman is being counselled about long-term care after an emergency splenectomy for trauma. She asks how long she must take daily oral penicillin. She has no additional risk factors. Following British (BCSH) guidance, for what minimum period is daily prophylaxis most strongly advised?`,
      options: [`1 week`, `1 month`, `6 months`, `At least 1–2 years after splenectomy`, `Only during episodes of fever`],
      correctAnswer: 3,
      explanation: `British guidance strongly advises daily prophylaxis for all asplenic patients for at least the first 1–2 years after splenectomy, when OPSI risk is highest; lifelong prophylaxis is offered to higher-risk groups, and counselled lower-risk adults may then stop. Courses of 1 week, 1 month or 6 months stop during the highest-risk period. Taking antibiotics only during fever describes the separate standby (emergency) course that all asplenic patients should also carry, and is not a substitute for daily prophylaxis during the high-risk early period.`,
    },
  ],
};

export default article;
