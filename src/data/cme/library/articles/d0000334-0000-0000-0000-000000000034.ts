import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Spleen and Lymphatic System Surgery: Splenectomy, Splenic Trauma, OPSI Prevention and Lymphadenopathy`,

  overview: `A 24-year-old commercial motorcyclist is brought to the emergency department two hours after his motorcycle collided with a stationary truck on the Enugu–Onitsha expressway. He complains of left upper abdominal pain that radiates to the tip of the left shoulder. His pulse is 118 per minute, blood pressure 96/60 mmHg, and he is pale. There is tenderness and guarding in the left hypochondrium and the lower left ribs are tender. A bedside ultrasound shows free fluid in the splenorenal recess and the pelvis. Two litres of crystalloid and one unit of blood later, his pulse is 96 per minute and his blood pressure 112/70 mmHg. The registrar on call must decide, within the next hour, whether this man needs a laparotomy, a CT scan, an angiographic intervention or careful observation, and if the spleen is removed, what must be done so that he does not die years later of overwhelming infection.

In the same week, the surgical outpatient clinic sees a 9-year-old girl with sickle cell anaemia and a spleen palpable to the umbilicus after her third sequestration crisis, a 35-year-old woman with chronic immune thrombocytopenia who has failed steroids, and a 40-year-old man with matted cervical lymph nodes, night sweats and weight loss who needs a tissue diagnosis. Each of these patients needs a surgeon who understands the spleen and the lymphatic system as organs of immunity, not only as structures to be removed.

**The spleen** is the largest secondary lymphoid organ in the body. It filters the blood, removing aged and abnormal red cells and blood-borne bacteria, and it mounts the first antibody response to encapsulated organisms. **The lymphatic system** comprises the lymphatic vessels, the lymph nodes, the thymus, the bone marrow, the spleen and the mucosa-associated lymphoid tissue; it returns interstitial fluid and protein to the circulation, absorbs dietary fat and presents antigen to lymphocytes. Surgery on these organs therefore has consequences far beyond the operating field: loss of the spleen leaves a lifelong susceptibility to overwhelming post-splenectomy infection (OPSI) and to severe malaria, while injudicious lymph node surgery can leave a patient with lymphoedema, chylous leaks or a paralysed trapezius.

Practice has changed profoundly over the past four decades. Splenectomy, once the reflex response to any splenic injury, has given way to non-operative management, angioembolisation and splenic preservation. Elective splenectomy has moved from open to laparoscopic surgery, and its haematological indications have narrowed as thrombopoietin receptor agonists and rituximab have entered the treatment of immune thrombocytopenia. For lymph nodes, the sentinel node concept has replaced routine radical lymphadenectomy for many early cancers, and core needle biopsy and molecular tests have joined excision biopsy in the diagnostic pathway. In Nigeria and much of West Africa, however, the surgeon still meets massive tropical splenomegaly, sickle cell disease, tuberculous lymphadenitis, lymphatic filariasis and late-presenting lymphoma, often with limited access to CT, interventional radiology, vaccines and intensive care. This lecture covers the anatomy and physiology that underpin surgical decisions, splenomegaly and hypersplenism, the indications for and technique of splenectomy, splenic trauma, OPSI and its prevention, focal splenic disease, the surgical approach to lymphadenopathy and lymph node biopsy, the principles of sentinel node biopsy and lymphadenectomy, and the surgical management of lymphoedema and lymphatic leaks.`,

  learningObjectives: [
    `Describe the embryology, surgical anatomy and blood supply of the spleen, including its peritoneal attachments, accessory spleens and their operative relevance.`,
    `Explain the filtering and immunological functions of the spleen and lymph nodes, and the clinical and laboratory consequences of hyposplenism.`,
    `Classify splenomegaly and hypersplenism, with emphasis on tropical causes seen in Nigeria, and list the haematological and non-haematological indications for elective splenectomy.`,
    `Assess and grade splenic injury using the AAST 2018 scale and the WSES classification, and select patients for non-operative management, angioembolisation, splenic preservation or splenectomy.`,
    `Outline the preoperative preparation, the steps of open and laparoscopic splenectomy, and the recognition and management of postoperative complications.`,
    `Explain the pathogenesis, microbiology and prevention of overwhelming post-splenectomy infection, including vaccination timing, antibiotic prophylaxis and patient education.`,
    `Construct a systematic approach to localised and generalised lymphadenopathy and choose correctly between fine-needle aspiration, core biopsy and excision biopsy.`,
    `Describe safe techniques of lymph node biopsy, the principles of sentinel node biopsy and lymphadenectomy, and the classification and surgical options for lymphoedema.`,
  ],

  sections: [
    {
      title: `Embryology and Surgical Anatomy of the Spleen`,
      content: `Sound splenic surgery rests on a three-dimensional understanding of where the spleen lies, what holds it there and how blood reaches it. Almost every serious intraoperative complication of splenectomy, whether haemorrhage, injury to the tail of the pancreas, a gastric fistula or a missed accessory spleen, is an anatomical error.`,
      subsections: [
        {
          title: `Development and congenital anomalies`,
          content: `The spleen develops in the fifth week of intrauterine life from mesenchymal condensations in the dorsal mesogastrium. These condensations fuse to form a single organ; the notches on its superior border are a remnant of this lobulated origin. As the stomach rotates, the dorsal mesogastrium is carried to the left, and the part between the spleen and the stomach becomes the gastrosplenic ligament while the part between the spleen and the posterior abdominal wall becomes the splenorenal (lienorenal) ligament.

Failure of fusion produces **accessory spleens (splenunculi)**, found in about 10–30% of people. In decreasing order of frequency they lie at the splenic hilum, in the gastrosplenic ligament, along the splenic vessels and tail of the pancreas, in the greater omentum and, rarely, in the mesentery or the left gonad (splenogonadal fusion). Their importance is practical: an accessory spleen left behind after splenectomy for immune thrombocytopenia or hereditary spherocytosis can hypertrophy and cause relapse.

Other anomalies include **asplenia and polysplenia**, which occur within the heterotaxy syndromes and are associated with complex congenital heart disease; the **wandering spleen**, in which the suspensory ligaments are absent or lax so that the spleen lies on a long pedicle and may undergo torsion; and **splenosis**, which is not congenital but the autotransplantation of splenic tissue onto peritoneal surfaces after splenic rupture.`,
        },
        {
          title: `Position, relations and size`,
          content: `The spleen lies in the left hypochondrium, deep to the ninth, tenth and eleventh ribs, with its long axis along the tenth rib. Its diaphragmatic surface is convex and faces the diaphragm, which separates it from the left pleura and the lower lobe of the left lung. Its visceral surface bears impressions for the stomach, the left kidney, the splenic flexure of the colon and the tail of the pancreas, which reaches the hilum in about a third of people.

The adult spleen weighs about 150 g (range roughly 80–300 g) and measures about 12 cm in length, 7 cm in breadth and 3–4 cm in thickness. A normal spleen is not palpable; it must enlarge to about two to three times its normal size before its edge can be felt below the left costal margin. It enlarges downwards and medially towards the right iliac fossa, which explains the classic examination finding of a mass that moves with respiration, has a notch, cannot be got above and is dull to percussion.

| Feature | Enlarged spleen | Enlarged left kidney |
| --- | --- | --- |
| Direction of enlargement | Downwards and medially towards the right iliac fossa | Vertically downwards in the flank |
| Notch | Palpable notch on the anterior border | No notch |
| Upper border | Cannot get above it | Can usually get above it |
| Percussion | Dull, continuous with splenic dullness | Resonant band of colon in front |
| Ballotability | Not ballotable | Ballotable (bimanually palpable) |
| Movement with respiration | Moves early and freely | Moves less |

Ultrasound settles the question at once and should be used whenever the clinical findings are uncertain.`,
        },
        {
          title: `Peritoneal attachments`,
          content: `The spleen is intraperitoneal and is held by peritoneal folds that the surgeon divides during mobilisation.

| Ligament | Connects | Contents | Operative point |
| --- | --- | --- | --- |
| Gastrosplenic | Greater curvature of stomach to hilum | Short gastric and left gastroepiploic vessels | Short gastrics are short; tie away from the gastric wall to avoid necrosis and fistula |
| Splenorenal (lienorenal) | Hilum to anterior surface of left kidney | Splenic vessels and tail of pancreas | Divide the posterior leaf to mobilise the spleen and pancreatic tail medially |
| Splenocolic | Lower pole to splenic flexure | Small vessels | Divide early to free the lower pole |
| Phrenicosplenic | Upper pole to diaphragm | Usually avascular | Divided last in laparoscopic surgery |
| Phrenicocolic | Splenic flexure to diaphragm | Avascular | Forms a shelf beneath the lower pole |

Excessive traction on these ligaments, particularly the splenocolic ligament during left colectomy and the gastrosplenic ligament during gastric surgery, is a common cause of iatrogenic capsular tears.`,
        },
        {
          title: `Blood supply and segmental anatomy`,
          content: `The **splenic artery** arises from the coeliac trunk and runs a tortuous course to the left along the superior border of the pancreas, giving pancreatic branches, the short gastric arteries and the left gastroepiploic artery. Near the hilum it usually divides into two or three lobar branches, which further divide into segmental branches. Two patterns are described: a **distributed type** (about 70%), in which many branches enter over most of the medial surface, and a **magistral type** (about 30%), in which a short main trunk divides close to the hilum into a few long branches. The magistral pattern makes hilar dissection easier.

The segmental arteries are end arteries with relatively avascular planes between segments. This is the anatomical basis of **partial splenectomy**: ligation of a segmental branch demarcates a segment that can be resected with modest blood loss. The **splenic vein** runs behind the pancreas, receives the inferior mesenteric vein in many people and joins the superior mesenteric vein behind the neck of the pancreas to form the portal vein. Splenic vein thrombosis, usually from pancreatitis or pancreatic cancer, produces sinistral (left-sided) portal hypertension with isolated gastric varices, which is cured by splenectomy.

The spleen receives about 5% of the cardiac output, roughly 150–250 mL per minute. This high flow explains how quickly a patient can exsanguinate from a hilar injury and why early control of the splenic artery is a central principle of both trauma and elective splenectomy.`,
        },
      ],
    },
    {
      title: `Physiology of the Spleen and the Lymphatic System`,
      content: `The spleen has two functional compartments. The **red pulp**, about three quarters of the volume, consists of splenic cords (of Billroth) and venous sinuses; it filters blood. The **white pulp** consists of periarteriolar lymphoid sheaths (T cells) and lymphoid follicles (B cells), separated from the red pulp by the marginal zone; it is the immune compartment. Much of the blood entering the spleen passes through an "open" circulation in which red cells must squeeze through narrow slits in the sinus walls to re-enter the circulation.`,
      subsections: [
        {
          title: `Filtration and culling`,
          content: `Red cells that are old, rigid or abnormal cannot deform enough to pass the interendothelial slits and are destroyed by macrophages in the cords. This is called **culling**. The spleen also removes inclusions from otherwise healthy red cells without destroying them, a process called **pitting**: Howell–Jolly bodies (nuclear remnants), Heinz bodies (denatured haemoglobin) and Pappenheimer bodies (iron granules) are removed in this way. When the spleen is absent or non-functional these inclusions persist, which is why the blood film is the simplest test of splenic function.

In hereditary spherocytosis the spherical, rigid red cells are trapped and destroyed in the cords, so splenectomy cures the haemolysis even though it does not correct the membrane defect. In sickle cell disease, repeated sickling and infarction within the spleen destroy it progressively, causing functional hyposplenism.`,
        },
        {
          title: `Immune function`,
          content: `The spleen is the main site for clearance of blood-borne bacteria that are not opsonised, particularly those with polysaccharide capsules. Marginal zone B cells mount rapid, T-cell-independent IgM responses to polysaccharide antigens, and splenic macrophages remove bacteria coated with these antibodies and with complement. The spleen also produces opsonins such as tuftsin and properdin.

The liver can clear well-opsonised bacteria, but it cannot efficiently clear poorly opsonised, encapsulated organisms in the non-immune host. This explains the characteristic susceptibility of the asplenic patient to **Streptococcus pneumoniae**, **Haemophilus influenzae type b** and **Neisseria meningitidis**, and also to intraerythrocytic parasites such as **Plasmodium** and **Babesia**, which the spleen would normally remove by pitting and culling.`,
        },
        {
          title: `Reservoir and haematopoietic roles`,
          content: `In humans the spleen holds about a third of the platelet mass at any time, which is why platelet counts rise after splenectomy and fall when the spleen enlarges. It also stores some monocytes. Unlike in some animals, the human spleen is not a significant red cell reservoir, although in acute splenic sequestration crisis of sickle cell disease a large fraction of the blood volume can be trapped within hours. In fetal life the spleen is haematopoietic, and **extramedullary haematopoiesis** can resume in adult life in myelofibrosis and thalassaemia, contributing to massive splenomegaly.`,
        },
        {
          title: `The lymphatic circulation and lymph nodes`,
          content: `About 2–4 litres of lymph return to the circulation each day. Initial lymphatic capillaries, which have overlapping endothelial cells and anchoring filaments, collect interstitial fluid and protein; collecting lymphatics with valves and smooth muscle propel lymph through chains of lymph nodes. Lymph from the lower body and the left upper body drains into the **thoracic duct**, which begins at the cisterna chyli at about the level of the first and second lumbar vertebrae, enters the thorax through the aortic hiatus, crosses from right to left at about the level of the fifth thoracic vertebra and ends at the junction of the left internal jugular and subclavian veins. The right lymphatic duct drains the right upper body.

A lymph node has a capsule, afferent lymphatics that open into the subcapsular sinus, an outer cortex containing B-cell follicles with germinal centres, a paracortex rich in T cells and high endothelial venules, and a medulla. Efferent lymphatics and blood vessels leave at the hilum. The preservation of this architecture is the reason excision biopsy remains the gold standard for diagnosing lymphoma. Lymphatic dysfunction produces lymphoedema; disruption of major channels produces lymphocele, chylous ascites or chylothorax.`,
        },
      ],
    },
    {
      title: `Hyposplenism and Asplenia`,
      content: `Hyposplenism means reduced splenic function, whether the spleen is absent, small or enlarged. It is frequently unrecognised, and the patient is then exposed to the same risks as one who has had a splenectomy without receiving any of the protection.

| Category | Examples |
| --- | --- |
| Surgical asplenia | Splenectomy for trauma, haematological disease, en-bloc cancer resection |
| Congenital | Isolated congenital asplenia, heterotaxy syndromes |
| Haematological | Sickle cell anaemia (autosplenectomy), haemoglobin SC disease, thalassaemia, after splenic irradiation |
| Gastrointestinal | Coeliac disease, inflammatory bowel disease, chronic liver disease with portal hypertension |
| Infiltrative and vascular | Amyloidosis, sarcoidosis, splenic artery or vein thrombosis, splenic infarction |
| Immune | Systemic lupus erythematosus, graft-versus-host disease, advanced HIV infection |

The **blood film** after splenectomy or in functional asplenia shows Howell–Jolly bodies, target cells, acanthocytes, Pappenheimer bodies and occasional nucleated red cells. In the early weeks after splenectomy there is a neutrophil leucocytosis and a thrombocytosis, which may exceed 1,000 × 10^9/L, peaks at about one to three weeks and settles over months. Howell–Jolly bodies are a useful but insensitive marker; counting pitted red cells on interference microscopy or a radionuclide scan with heat-damaged red cells is more sensitive and is used to look for residual splenic tissue when immune thrombocytopenia relapses after splenectomy.

The surgeon should treat every patient with functional hyposplenism, including most adults and older children with sickle cell anaemia, as if the spleen had been removed, with vaccination, education and, where indicated, antibiotic prophylaxis.`,
    },
    {
      title: `Splenomegaly and Hypersplenism`,
      content: `**Splenomegaly** is enlargement of the spleen. **Hypersplenism** is a clinical syndrome of splenomegaly with a reduction in one or more cell lines in the peripheral blood (anaemia, leucopenia or thrombocytopenia), a normal or hypercellular marrow, and correction of the cytopenias after splenectomy. Not every enlarged spleen causes hypersplenism, and hypersplenism alone is rarely an indication for operation; the treatment is usually directed at the underlying cause.`,
      subsections: [
        {
          title: `Causes of splenomegaly`,
          content: `| Group | Common causes in West African practice | Typical size |
| --- | --- | --- |
| Infective | Malaria, hyperreactive malarial splenomegaly, typhoid, infectious mononucleosis, HIV, tuberculosis, visceral leishmaniasis, brucellosis, infective endocarditis | Mild to massive |
| Congestive | Portal hypertension from cirrhosis or schistosomiasis, portal or splenic vein thrombosis, Budd–Chiari syndrome, congestive cardiac failure | Moderate to massive |
| Haematological | Sickle cell disease in childhood, haemoglobin SC disease, thalassaemia, hereditary spherocytosis, autoimmune haemolytic anaemia | Moderate to massive |
| Neoplastic | Chronic myeloid leukaemia, myelofibrosis, chronic lymphocytic leukaemia, lymphomas including Burkitt lymphoma | Moderate to massive |
| Infiltrative | Gaucher disease, amyloidosis, sarcoidosis | Moderate to massive |
| Focal lesions | Cysts, abscess, haematoma, primary or secondary tumours | Variable |

The causes of **massive splenomegaly** (spleen extending beyond the umbilicus or into the pelvis) worth remembering for examinations in our environment are hyperreactive malarial splenomegaly, chronic myeloid leukaemia, myelofibrosis, visceral leishmaniasis, schistosomal portal hypertension, thalassaemia major and lymphoma.`,
        },
        {
          title: `Grading spleen size: the Hackett scale`,
          content: `In malaria epidemiology and in many African clinics, spleen size is graded by the Hackett classification, which is simple to teach and reproducible.

| Hackett class | Finding |
| --- | --- |
| 0 | Not palpable, even on deep inspiration |
| 1 | Palpable only on deep inspiration |
| 2 | Palpable on quiet breathing, not beyond a horizontal line halfway between the costal margin and the umbilicus |
| 3 | Extends below that line but not below a horizontal line through the umbilicus |
| 4 | Extends below the umbilicus but not beyond a line halfway between the umbilicus and the pubic symphysis |
| 5 | Extends beyond that line |

In ward practice, the distance of the splenic tip below the costal margin, measured along the line of enlargement towards the right iliac fossa, is also recorded, and ultrasound gives an objective length that is useful for follow-up. A splenic length above about 13 cm on ultrasound in an adult is generally taken as enlarged.`,
        },
        {
          title: `Hyperreactive malarial splenomegaly`,
          content: `Hyperreactive malarial splenomegaly (HMS), formerly called tropical splenomegaly syndrome, is an abnormal immune response to repeated malaria infection in residents of endemic areas, and Nigerian investigators contributed much of its early description. Proposed major criteria include massive splenomegaly, raised serum IgM well above the local mean, high titres of antimalarial antibodies, and a clinical and immunological response to long-term antimalarial therapy; hepatic sinusoidal lymphocytosis on liver biopsy supports the diagnosis. Peripheral parasitaemia is often scanty.

The importance for the surgeon is that **HMS is a medical disease**. Long-term antimalarial therapy shrinks the spleen and corrects the hypersplenism in most patients over months. Splenectomy in HMS carries a significant risk of fulminant malaria and OPSI and should be avoided except for complications such as rupture, infarction with abscess, or failure of a properly conducted medical trial. Patients who do not respond should be investigated for splenic lymphoma with villous lymphocytes and chronic lymphocytic leukaemia, which can mimic HMS.`,
        },
        {
          title: `Portal hypertension and the spleen`,
          content: `Splenomegaly with hypersplenism is common in cirrhosis and in hepatosplenic schistosomiasis. The thrombocytopenia is rarely severe enough to bleed, and splenectomy alone in generalised portal hypertension removes an important outflow route, risks portal vein thrombosis and does not reduce variceal pressure. Splenectomy has a defined role in two situations: **sinistral portal hypertension** from isolated splenic vein thrombosis, where it is curative for bleeding gastric varices, and as part of devascularisation procedures (such as the Sugiura or Hassab operations) used for variceal bleeding where shunt surgery and transplantation are not available. These procedures belong to portal hypertension practice and are covered in the corresponding library article.`,
        },
      ],
    },
    {
      title: `Indications for Splenectomy`,
      content: `Splenectomy should be undertaken only when the benefit clearly outweighs the lifelong risk of OPSI. Indications fall into four groups: trauma, haematological disease, focal splenic disease and en-bloc resection during other operations. Trauma remains the commonest reason for removing the spleen in emergency practice, while immune thrombocytopenia has traditionally been the commonest elective haematological indication.`,
      subsections: [
        {
          title: `Haematological indications`,
          content: `| Condition | Role of splenectomy | Key points |
| --- | --- | --- |
| Immune thrombocytopenia (ITP) | Second-line therapy for adults with persistent or chronic ITP that fails or relapses after corticosteroids | Durable response in about two thirds; guidelines now suggest delaying it until at least 12 months from diagnosis and offering TPO receptor agonists or rituximab as alternatives |
| Hereditary spherocytosis | Curative for haemolysis in moderate to severe disease | Defer until about 6 years of age where possible; consider partial or subtotal splenectomy in young children; remove the gallbladder if stones are present |
| Thalassaemia | For hypersplenism with rising transfusion requirement | A requirement above about 200–250 mL/kg per year of packed cells suggests hypersplenism; high thrombosis and infection risk after splenectomy |
| Sickle cell disease | After recurrent or life-threatening acute splenic sequestration, or for hypersplenism | Usually in young children with HbSS or older patients with HbSC; partial splenectomy is an option |
| Autoimmune haemolytic anaemia (warm type) | Second or third line after steroids and rituximab | Less predictable response than in ITP |
| Myelofibrosis and other myeloproliferative disease | For painful massive splenomegaly, transfusion dependence or portal hypertension | High operative morbidity, bleeding and portal vein thrombosis; JAK inhibitors have reduced the need |
| Lymphoma and leukaemia | Diagnostic splenectomy for isolated splenic lymphoma; symptomatic relief | Staging laparotomy for Hodgkin lymphoma is now obsolete |
| Thrombotic thrombocytopenic purpura | Rarely, for refractory relapsing disease | Plasma exchange is the mainstay |`,
        },
        {
          title: `Non-haematological indications`,
          content: `- **Trauma:** haemodynamically unstable patients with splenic injury, failed non-operative management, or high-grade injuries where preservation is unsafe.
- **Focal disease:** symptomatic or large cysts, splenic abscess not responding to drainage, solid tumours, splenic infarction with abscess, wandering spleen with torsion and infarction.
- **Vascular disease:** splenic artery aneurysm or pseudoaneurysm close to the hilum, splenic vein thrombosis with bleeding gastric varices.
- **En-bloc resection:** distal pancreatectomy for malignancy, radical gastrectomy for tumours of the proximal stomach involving the hilar nodes, left nephrectomy or colectomy with direct invasion, and retroperitoneal sarcoma.
- **Iatrogenic injury:** capsular tears during left colectomy, gastrectomy or nephrectomy that cannot be controlled by haemostatic agents or suture.

The trend in all of these is towards **splenic preservation** where it is oncologically and technically safe, for example spleen-preserving distal pancreatectomy for benign and low-grade lesions.`,
        },
        {
          title: `Splenectomy in immune thrombocytopenia`,
          content: `ITP is an autoimmune disorder in which antiplatelet antibodies cause platelet destruction, mainly in the spleen, and impair platelet production. First-line therapy for adults who need treatment is a corticosteroid (prednisolone about 1 mg/kg daily or pulsed dexamethasone 40 mg daily for 4 days), with intravenous immunoglobulin (IVIG) when a rapid rise is required. Most children have self-limiting disease and almost never need splenectomy.

For adults with persistent or chronic ITP, the American Society of Hematology 2019 guideline suggests either splenectomy or a thrombopoietin receptor agonist (such as eltrombopag or romiplostim) for steroid-dependent or unresponsive disease, expresses a preference for a TPO receptor agonist over rituximab and for rituximab over splenectomy, and suggests delaying splenectomy for at least a year from diagnosis because spontaneous remission can occur. Splenectomy still offers the highest rate of durable cure of any second-line option, about two thirds of patients, and in settings where long-term drug therapy is unaffordable, as is often the case in Nigeria, it remains a cost-effective and reasonable choice. No preoperative test reliably predicts response, although a good response to steroids or IVIG and younger age are associated with success. Relapse after splenectomy should prompt a search for an accessory spleen.`,
        },
      ],
    },
    {
      title: `Splenic Trauma: Assessment, Grading and Management`,
      content: `The spleen is the most commonly injured solid organ in blunt abdominal trauma in most series. In Nigeria, motorcycle crashes, other road traffic collisions, falls from height (including from palm and mango trees), assaults and sports injuries account for most cases; penetrating injury from gunshots and stab wounds is increasingly seen. An enlarged spleen, as in malaria or infectious mononucleosis, is more vulnerable and can rupture after trivial trauma or spontaneously.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `Assessment follows the ATLS primary survey. Clues to splenic injury include left upper quadrant pain and tenderness, fractures of the left lower ribs (ninth to eleventh), referred pain to the left shoulder tip from diaphragmatic irritation (**Kehr sign**), fixed dullness in the left flank that does not shift (**Ballance sign**), abdominal distension and signs of hypovolaemic shock. A substantial minority of patients with significant splenic injury have few abdominal signs on first examination, particularly when there are distracting injuries or reduced consciousness. In children, the compliant chest wall allows major splenic injury without rib fractures.

The key early question is not the grade of the injury but whether the patient is **haemodynamically stable, a transient responder or a non-responder** to initial resuscitation. A non-responder with a positive FAST, or with no imaging available but clear evidence of intra-abdominal bleeding, needs a laparotomy, not a CT scan.`,
        },
        {
          title: `Imaging`,
          content: `**Focused assessment with sonography for trauma (FAST)** detects free fluid in the hepatorenal pouch (Morison), the splenorenal recess, the pelvis and the pericardium. It is quick and repeatable at the bedside but does not grade the injury and can miss small amounts of blood and retroperitoneal or hollow-viscus injury.

**Contrast-enhanced CT** with arterial and portal venous phases is the investigation of choice in the stable patient. It grades the injury, quantifies haemoperitoneum, identifies associated injuries and shows **vascular injury**: an active contrast blush (extravasation), pseudoaneurysm or arteriovenous fistula. These vascular findings predict failure of non-operative management and are central to the 2018 AAST grading. In many Nigerian centres CT is available but may be delayed by cost or by power and staffing constraints; the patient must never be sent to the scanner unless stable and accompanied.`,
        },
        {
          title: `AAST splenic injury scale (2018)`,
          content: `The American Association for the Surgery of Trauma organ injury scale was revised in 2018 to incorporate vascular injury seen on CT.

| Grade | Imaging findings |
| --- | --- |
| I | Subcapsular haematoma under 10% of surface area; laceration under 1 cm deep; capsular tear |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma over 50% of surface area; ruptured subcapsular or intraparenchymal haematoma 5 cm or more; laceration over 3 cm deep |
| IV | Any splenic vascular injury (pseudoaneurysm or AV fistula) or active bleeding confined within the splenic capsule; laceration involving segmental or hilar vessels producing more than 25% devascularisation |
| V | Shattered spleen; any vascular injury with active bleeding extending beyond the spleen into the peritoneum |

Multiple injuries advance the grade by one, up to grade III.`,
        },
        {
          title: `WSES classification`,
          content: `The World Society of Emergency Surgery (WSES) classification combines the anatomical grade with the physiological state, because physiology, not anatomy, decides the first step.

| WSES class | Severity | AAST grade | Haemodynamic state | Usual first management |
| --- | --- | --- | --- | --- |
| I | Minor | I–II | Stable | Non-operative management |
| II | Moderate | III | Stable | Non-operative management, angiography if blush |
| III | Moderate | IV–V | Stable | Non-operative management with angiography and embolisation, in a centre able to operate at once |
| IV | Severe | I–V | Unstable | Operative management |

In children, WSES uses age-appropriate haemodynamic criteria and emphasises that most injuries, including many high-grade ones, can be managed without operation.`,
        },
        {
          title: `Goals of management`,
          content: `The modern goal is to stop bleeding and save life first, and to preserve splenic tissue when this can be done safely. Non-operative management (NOM) is now the standard of care for haemodynamically stable patients, with success rates generally reported above 80–90% in adults and higher in children.`,
        },
        {
          title: `Selecting patients for non-operative management`,
          content: `NOM is appropriate when all of the following are true:

1. The patient is haemodynamically stable, or responds promptly and sustainably to initial resuscitation.
2. There is no peritonitis or other injury requiring laparotomy, such as a hollow viscus or diaphragmatic injury.
3. The hospital can provide close monitoring, serial clinical examination and haemoglobin checks.
4. Blood is available and a theatre and surgeon are available at all times to operate immediately if NOM fails.

High grade, a large haemoperitoneum, older age, a contrast blush and associated head injury are not absolute contraindications in the stable patient but do increase the risk of failure, and they should lower the threshold for angiography. Most failures occur within the first 24–72 hours, but delayed rupture can occur days to weeks later.`,
        },
        {
          title: `Conduct of non-operative management`,
          content: `- Admit to a high-dependency area for higher-grade injuries; strict bed rest is not required beyond the first day or so, and early mobilisation is safe once stable.
- Monitor pulse, blood pressure, urine output and abdominal findings frequently, with haemoglobin every 6–8 hours for the first day.
- Keep the patient nil by mouth or on clear fluids initially in case operation is needed.
- Start pharmacological thromboprophylaxis once bleeding has stabilised, usually within 24–48 hours in the absence of contraindications, as guidelines now support.
- Proceed to laparotomy for haemodynamic deterioration, ongoing transfusion requirement, or development of peritonitis.
- There is no agreement on routine follow-up imaging; repeat CT is indicated for new symptoms or a falling haemoglobin.
- Advise avoidance of contact sport and heavy exertion for a period that guidelines vary on, commonly about 2–3 months for higher-grade injuries.
- If the spleen is eventually removed, give post-splenectomy vaccination and education. Patients managed successfully without operation or embolisation keep a functioning spleen and need no special vaccination. After angioembolisation, studies suggest that splenic immune function is largely preserved, but practice varies: many centres vaccinate after proximal or extensive embolisation, and this is a reasonable choice where follow-up is uncertain.`,
        },
        {
          title: `Angioembolisation`,
          content: `Splenic angioembolisation increases the success of NOM in stable patients with a contrast blush, pseudoaneurysm, AV fistula or high-grade injury. **Proximal embolisation**, with coils in the main splenic artery beyond the dorsal pancreatic artery, lowers perfusion pressure while collaterals through the short gastric vessels maintain viability. **Distal (selective) embolisation** targets the bleeding branch but causes more infarction. Complications include rebleeding, splenic infarction, splenic abscess, contrast nephropathy and access site problems. Embolisation is not a substitute for laparotomy in the unstable patient, and in many Nigerian hospitals the absence of round-the-clock interventional radiology means the decision to attempt NOM for high-grade injuries must be more conservative.`,
        },
        {
          title: `Operative management`,
          content: `At laparotomy through a long midline incision, the four quadrants are packed and the spleen is mobilised into the wound by dividing the splenorenal ligament, so that the hilum can be compressed between finger and thumb. The decision then depends on the injury and the patient's physiology:

| Situation | Preferred procedure |
| --- | --- |
| Unstable patient, coagulopathy, multiple injuries, or shattered or hilar injury | Rapid splenectomy |
| Superficial capsular tears or minor lacerations in a stable patient | Topical haemostatic agents, argon beam or diathermy coagulation |
| Moderate lacerations | Splenorrhaphy with mattress sutures over pledgets or omentum |
| Injury confined to one pole | Partial splenectomy after ligation of the segmental vessels |
| Multiple lacerations without hilar injury | Wrapping in absorbable mesh to tamponade |

The principle of **damage control** applies: a cold, acidotic, coagulopathic patient should have a splenectomy rather than a time-consuming repair. Splenic preservation is a luxury of the stable patient. **Splenic autotransplantation**, the implantation of thin slices of splenic tissue into an omental pouch after splenectomy, has been used to restore some splenic function, but evidence that it protects against OPSI is weak and it does not replace vaccination.

In resource-limited settings where banked blood is scarce, autotransfusion of uncontaminated haemoperitoneum, collected and filtered, has been used in isolated splenic injury without hollow-viscus contamination. It should be used only according to local protocols.`,
        },
      ],
    },
    {
      title: `Elective Splenectomy: Preparation and Technique`,
      content: `Laparoscopic splenectomy is the standard approach for elective removal of normal-sized or moderately enlarged spleens, with less pain, shorter hospital stay and fewer wound and pulmonary complications than open surgery. Open splenectomy remains essential for trauma, for massive spleens in many units, and wherever laparoscopic equipment and expertise are unavailable, which still describes many Nigerian hospitals.`,
      subsections: [
        {
          title: `Preoperative preparation checklist`,
          content: `Careful preparation turns a potentially bloody and infection-prone operation into a safe one. The checklist below should be completed for every elective splenectomy.

| Area | Action |
| --- | --- |
| Diagnosis and indication | Haematology review confirming the indication; imaging of spleen size and accessory spleens (ultrasound or CT) |
| Vaccination | Pneumococcal, Hib, meningococcal ACWY and B vaccines at least 2 weeks before surgery; annual influenza vaccine |
| Platelets in ITP | Raise the count with steroids or IVIG before surgery; aim for at least about 50 × 10^9/L; platelet transfusion reserved for bleeding and given after the splenic artery is controlled |
| Steroid cover | Perioperative hydrocortisone for patients on long-term corticosteroids |
| Blood | Group and crossmatch; more units for massive spleens and myelofibrosis |
| Gallbladder | Ultrasound for pigment stones in haemolytic anaemias; concomitant cholecystectomy if stones are present |
| Sickle cell disease | Haematology input; preoperative transfusion to correct anaemia where indicated, good hydration, oxygenation and warmth |
| Malaria | Treat any current infection; plan antimalarial prophylaxis advice for life in endemic areas |
| Thromboprophylaxis | Plan mechanical and pharmacological prophylaxis, especially in myeloproliferative disease and massive splenomegaly |
| Consent | Bleeding, conversion, injury to pancreas, stomach and colon, OPSI, lifelong precautions |

For very large spleens, some centres perform **preoperative splenic artery embolisation** a few hours before surgery to reduce size and blood loss; this is painful and is not routine. Nasogastric decompression of the stomach is useful during surgery to improve access to the short gastric vessels.`,
        },
        {
          title: `Open splenectomy: incision and exposure`,
          content: `A **long upper midline incision** is used for trauma and for massive spleens; a **left subcostal incision** gives excellent access for elective splenectomy of a normal or moderately enlarged spleen. A sandbag or rolled sheet under the left lower chest helps bring the spleen forward. The assistant retracts the left costal margin upwards and the surgeon passes the left hand over the diaphragmatic surface of the spleen to draw it gently medially and forwards.`,
        },
        {
          title: `Open splenectomy: the steps`,
          content: `1. Divide the posterior peritoneum of the splenorenal ligament with scissors, a few centimetres lateral to the spleen, and develop the avascular plane behind the spleen and the tail of the pancreas by blunt finger dissection.
2. Deliver the spleen and pancreatic tail into the wound and pack the splenic bed with large swabs to hold it forward and tamponade minor bleeding.
3. Divide the splenocolic ligament to free the lower pole, keeping clear of the colon.
4. Divide the gastrosplenic ligament between ligatures, taking the short gastric vessels close to the spleen rather than the stomach so that the gastric wall is not included in a tie, which risks necrosis and fistula. The highest short gastric vessels are very short and are the commonest source of troublesome bleeding.
5. Identify the tail of the pancreas at the hilum and dissect it away from the hilar vessels.
6. Ligate and divide the hilar vessels individually, the artery before the vein where possible, so that the spleen can autotransfuse and decompress; transfix the major vessels.
7. Remove the spleen, pack the bed, and then inspect it systematically for bleeding from the short gastric ties, the hilum, the diaphragm and the pancreatic tail.
8. Search for and remove accessory spleens, in the hilum, gastrosplenic ligament, omentum, along the pancreas and in the mesocolon, when the operation is for a haematological indication.
9. Drain the left subphrenic space only if the pancreatic tail has been injured or haemostasis is uncertain; routine drainage increases the risk of subphrenic infection.

For **massive spleens**, early ligation of the splenic artery along the superior border of the pancreas through the lesser sac (via the gastrocolic ligament) reduces blood loss and allows the spleen to shrink and autotransfuse before mobilisation.`,
        },
        {
          title: `Laparoscopic splenectomy`,
          content: `The patient is placed in the **right lateral decubitus position** (the "hanging spleen" or lateral approach), which lets gravity retract the spleen and the stomach and exposes the hilum. Three or four ports are placed below the left costal margin. The steps are:

1. Inspect the abdomen and search for accessory spleens before the field is stained with blood.
2. Divide the splenocolic attachments and mobilise the splenic flexure downwards.
3. Divide the short gastric vessels with an energy device, entering the lesser sac.
4. Control the hilar vessels, either by individual dissection and clipping or, more commonly, with an endoscopic linear stapler with a vascular load across the hilum, taking care to stay clear of the pancreatic tail.
5. Divide the phrenicosplenic and remaining lateral attachments last, so that the spleen hangs from them until the hilum is controlled.
6. Place the spleen in a strong retrieval bag, morcellate it inside the bag and remove it through a port site, taking care not to rupture the bag and cause splenosis. An intact specimen, removed through a small incision, is needed if histology of architecture matters, as in suspected lymphoma.

Very large spleens (often taken as over 20–25 cm in length or weighing over about 1 kg) increase conversion and complication rates; **hand-assisted laparoscopic splenectomy** is a useful bridge. Conversion to open surgery should be regarded as sound judgement, not failure, when bleeding cannot be controlled or the anatomy is unclear.`,
        },
        {
          title: `Partial splenectomy`,
          content: `Partial or subtotal splenectomy aims to remove enough splenic tissue to control the disease while retaining enough for immune function, and the right amount depends on the indication. For trauma and benign focal lesions, most authorities aim to keep at least about a quarter of the organ; for hereditary spherocytosis in young children, near-total splenectomy leaving a well-vascularised remnant of roughly 10–20% is used to control haemolysis while retaining some phagocytic function. Whether these remnants give full protection against OPSI is not proven, so vaccination is still given. It is used for localised cysts or benign tumours, for polar injuries, and in young children with hereditary spherocytosis or sickle cell disease where it reduces haemolysis or sequestration while reducing OPSI risk. The technique involves ligation of the segmental branches supplying the part to be removed, waiting for demarcation, and transection along the line of devascularisation with energy devices, staplers or mattress sutures, then sealing the raw surface. Regrowth of the remnant may lead to recurrent disease and a later completion splenectomy.`,
        },
      ],
    },
    {
      title: `Complications of Splenectomy`,
      content: `Complications can be classified as intraoperative, early postoperative and late. Many are avoidable with careful technique and preparation.

| Timing | Complication | Mechanism and prevention | Management |
| --- | --- | --- | --- |
| Intraoperative | Haemorrhage | Short gastric and hilar vessels, capsular tears from traction; early arterial control, gentle handling | Pressure, packing, hilar control, conversion |
| Intraoperative | Pancreatic tail injury | Mass ligation at the hilum, stapler across tail; identify tail before hilar division | Repair, drain; recognise early |
| Intraoperative | Gastric or colonic injury | Ties including gastric wall, diathermy injury; tie short gastrics close to spleen | Repair; oversew the greater curvature |
| Early | Left lower lobe atelectasis and pleural effusion | Upper abdominal incision, diaphragmatic irritation; the commonest complication | Physiotherapy, analgesia, early mobilisation |
| Early | Subphrenic haematoma or abscess | Residual blood in the splenic bed, drains, pancreatic leak | Ultrasound or CT guided drainage, antibiotics |
| Early | Pancreatic fistula or pancreatitis | Tail injury | Drain, octreotide in selected cases, nutrition |
| Early | Gastric fistula | Necrosis of greater curvature | Drainage, nutrition, occasionally repair |
| Early | Thrombocytosis | Loss of platelet pool | Observe; aspirin for very high counts or thrombotic risk, practice varies |
| Early or late | Portal or splenic vein thrombosis | Stasis in the long splenic vein stump, thrombocytosis; higher risk with massive spleens and myeloproliferative disease | Doppler ultrasound or CT; anticoagulation |
| Late | OPSI | Loss of filtration and early antibody response | Prevention and early treatment (see next section) |
| Late | Recurrence of ITP or haemolysis | Accessory spleen or splenosis | Radionuclide scan, laparoscopic removal |
| Late | Severe malaria | Loss of parasite clearance | Lifelong antimalarial precautions in endemic areas |

Portal vein thrombosis deserves emphasis because it presents with non-specific features, fever, abdominal pain, ileus and anorexia in the first weeks, and is easily missed. A low threshold for Doppler ultrasound is important in patients splenectomised for myeloproliferative disease or massive splenomegaly. There is also good evidence of a lifelong increase in venous thromboembolism and, in some haemolytic disorders such as thalassaemia, pulmonary hypertension after splenectomy.`,
    },
    {
      title: `Overwhelming Post-Splenectomy Infection`,
      content: `**Overwhelming post-splenectomy infection (OPSI)** is fulminant sepsis, often with meningitis or pneumonia, in a patient without a functioning spleen. It begins with a short prodrome of fever, rigors, myalgia, vomiting or diarrhoea and progresses within hours to septic shock, disseminated intravascular coagulation, purpura fulminans and multi-organ failure. Bilateral adrenal haemorrhage (Waterhouse–Friderichsen syndrome) may occur. Mortality of established OPSI is high, often quoted at around 50% or more, even with intensive care.`,
      subsections: [
        {
          title: `Risk and microbiology`,
          content: `The lifetime risk of serious infection after splenectomy is several times that of the general population. The risk is highest in the first two years after operation, but cases occur decades later, so it is lifelong. It is greater in young children, especially under 5 years, in those splenectomised for haematological disease (thalassaemia, haemolytic anaemias, lymphoma) than for trauma, in the immunosuppressed and in those with sickle cell disease.

| Organism | Importance |
| --- | --- |
| Streptococcus pneumoniae | The commonest cause, responsible for the majority of cases |
| Haemophilus influenzae type b | Important in unvaccinated children |
| Neisseria meningitidis | Important in the meningitis belt of West Africa |
| Capnocytophaga canimorsus | Fulminant sepsis after dog bites |
| Salmonella species | Important in sickle cell disease |
| Plasmodium falciparum | Severe malaria with high parasitaemia in endemic areas |
| Babesia species | Severe haemolytic illness after tick bites in endemic regions |`,
        },
        {
          title: `Vaccination`,
          content: `Vaccination is the cornerstone of prevention. Schedules differ between countries and are revised as new conjugate vaccines appear, so the surgeon should follow the current national schedule and involve the haematologist or physician. The principles are:

- **Pneumococcal:** a conjugate vaccine (PCV13, PCV15 or PCV20 depending on availability), followed, where PCV13 or PCV15 is used, by the 23-valent polysaccharide vaccine (PPSV23) at least 8 weeks later, with revaccination according to national guidance.
- **Haemophilus influenzae type b:** one dose if not previously vaccinated.
- **Meningococcal:** quadrivalent conjugate ACWY vaccine and meningococcal B vaccine, with boosters for ACWY according to national guidance.
- **Influenza:** annually, because influenza predisposes to secondary pneumococcal infection.

**Timing:** for elective splenectomy, vaccinate at least 2 weeks before operation so that the spleen is present for the primary response. After emergency splenectomy, vaccinate about 14 days after operation, when the immune response has been shown to be better than in the first few days; if follow-up is uncertain, as often in our setting, give the vaccines before discharge rather than miss them. Patients who have received chemotherapy or rituximab respond poorly and should be vaccinated before treatment or several months after it.

In Nigeria, pneumococcal conjugate vaccine and Hib-containing pentavalent vaccine are in the national childhood immunisation schedule, but adult vaccines often have to be bought privately. The surgeon should not discharge an asplenic patient without a written plan for obtaining them.`,
        },
        {
          title: `Antibiotic prophylaxis and standby antibiotics`,
          content: `Guidelines differ on who should receive long-term antibiotic prophylaxis. The British haematology guidance recommends lifelong prophylaxis for patients at high risk of pneumococcal infection and offering it to all asplenic patients, and at least for the first two years after splenectomy, while others reserve it for children and the highest-risk adults. A common regimen is:

- **Adults:** oral phenoxymethylpenicillin (penicillin V) 250 mg twice daily; erythromycin is used in penicillin allergy.
- **Children with sickle cell disease and asplenia:** oral penicillin V 125 mg twice daily up to about 3 years of age and 250 mg twice daily thereafter. The landmark PROPS trial, which used 125 mg twice daily in children under 3 years, showed a reduction of about 84% in pneumococcal infection in children with sickle cell anaemia; national schedules differ on when to stop.

Adherence is often poor, and penicillin-resistant pneumococci limit effectiveness. All asplenic patients should therefore also hold a **standby course** of an antibiotic such as amoxicillin, to start at the first sign of fever while seeking medical help.`,
        },
        {
          title: `Education, malaria and early treatment`,
          content: `Patient education is as important as vaccination. The patient and family should be told, verbally and in writing, that fever after splenectomy is an emergency; they should carry an alert card or bracelet; they should seek treatment early for animal bites; and they should inform any doctor or dentist of their asplenia.

In malaria-endemic Nigeria, asplenic patients are at risk of severe and rapidly progressive falciparum malaria. Insecticide-treated nets, prompt testing of every fever, and chemoprophylaxis according to national guidance are important, and travellers from non-endemic areas must take strict precautions.

When an asplenic patient presents with fever, treat it as OPSI until proven otherwise: take blood cultures and a malaria test, and give a broad-spectrum parenteral antibiotic such as ceftriaxone (2 g intravenously in adults; higher, meningitic doses if meningitis is suspected) without delay, with vancomycin added where penicillin-resistant pneumococci are common, together with full sepsis resuscitation and antimalarial treatment if the test is positive. Delay to the first antibiotic dose is the main modifiable determinant of death.`,
        },
      ],
    },
    {
      title: `Focal Splenic Disease and Splenic Emergencies`,
      content: `Focal lesions of the spleen are less common than diffuse enlargement but are frequently found on ultrasound and CT and may present as emergencies.

| Lesion | Typical features | Management |
| --- | --- | --- |
| Splenic abscess | Fever, left upper quadrant pain, left pleural effusion; associated with sickle cell disease (Salmonella), endocarditis, typhoid, immunosuppression | Antibiotics plus percutaneous drainage for unilocular abscess; splenectomy for multilocular abscess or failed drainage |
| Hydatid cyst | Rare in Nigeria, commoner in pastoral areas of East Africa; calcified wall, daughter cysts | Albendazole cover; splenectomy or spleen-preserving cystectomy without spillage |
| True (epithelial) cyst | Young patients, often large, smooth | Partial splenectomy or deroofing if symptomatic or over about 5 cm |
| Pseudocyst | Previous trauma, infarction or pancreatitis | Observe small ones; drain or deroof large symptomatic ones |
| Haemangioma | Commonest benign tumour, usually incidental | Observe; resect if large or symptomatic |
| Lymphoma | Commonest malignant tumour; may be primary or secondary | Haematology; splenectomy for diagnosis or symptoms in selected cases |
| Angiosarcoma | Rare, aggressive; spontaneous rupture | Splenectomy; poor prognosis |
| Metastases | Melanoma, lung, breast, ovary | Usually part of disseminated disease |
| Infarction | Sickle cell disease, emboli, myeloproliferative disease, torsion | Analgesia, treat cause; splenectomy for abscess or rupture |`,
      subsections: [
        {
          title: `Splenic artery aneurysm`,
          content: `Splenic artery aneurysm is the commonest visceral artery aneurysm, accounting for about 60% of them. It is about four times commoner in women and is associated with multiparity, portal hypertension, fibromuscular dysplasia, atherosclerosis and, for **pseudoaneurysms**, pancreatitis and trauma. Most are found incidentally, sometimes as a curvilinear calcification on a plain film. The most feared complication is **rupture in pregnancy**, usually in the third trimester, which carries very high maternal and fetal mortality and may be mistaken for placental abruption or uterine rupture. A "double rupture" pattern is classically described, with initial bleeding into the lesser sac followed by free intraperitoneal rupture.

Treatment is indicated for symptomatic aneurysms, true aneurysms of about 2 cm or more, any aneurysm in a woman who is pregnant or of child-bearing age who may become pregnant, patients undergoing liver transplantation, and all pseudoaneurysms, because these have a much higher risk of rupture. Endovascular coil embolisation or stent grafting is first-line where available; surgical ligation or excision, with splenectomy for aneurysms close to the hilum, is used when endovascular treatment is not possible or after rupture.`,
        },
        {
          title: `Atraumatic splenic rupture`,
          content: `Rupture of a diseased spleen after trivial or no trauma is classically associated with acute malaria, infectious mononucleosis, haematological malignancies, pregnancy and anticoagulation. In malaria-endemic areas, an acutely enlarged soft spleen during an acute febrile illness is at real risk, and vigorous palpation should be avoided. In infectious mononucleosis, contact sports should be avoided for at least 3–4 weeks from onset, and longer if the spleen remains enlarged. Management follows trauma principles: resuscitate, image if stable and operate if unstable. Because the spleen is pathological, splenic preservation is less often feasible.`,
        },
        {
          title: `Wandering spleen and torsion`,
          content: `A wandering spleen results from absent or lax suspensory ligaments, congenital or acquired through multiparity and splenomegaly. It presents as a mobile abdominal or pelvic mass, as intermittent pain from partial torsion, or as an acute abdomen when torsion produces infarction. Doppler ultrasound or contrast CT shows the abnormal position, a whorled pedicle and absent enhancement. A viable spleen should be untwisted and fixed by **splenopexy** (for example in a retroperitoneal pouch or with absorbable mesh), particularly in children; an infarcted spleen requires splenectomy.`,
        },
      ],
    },
    {
      title: `Approach to Lymphadenopathy`,
      content: `**Lymphadenopathy** is enlargement or abnormal consistency of lymph nodes. In adults a node is generally regarded as enlarged when it exceeds about 1 cm in diameter, but site matters: epitrochlear nodes over about 0.5 cm and inguinal nodes over about 1.5–2 cm are abnormal, small shotty inguinal and cervical nodes are common in healthy people, and **any palpable supraclavicular node** is abnormal until proven otherwise. Lymphadenopathy is **localised** when it involves one region and **generalised** when two or more non-contiguous regions are affected.`,
      subsections: [
        {
          title: `Causes in West African practice`,
          content: `In Nigerian surgical pathology series, tuberculous lymphadenitis, reactive hyperplasia, lymphomas and metastatic carcinoma account for most lymph node biopsies, with HIV infection modifying the pattern of all of them. The mnemonic MIAMI (malignancy, infection, autoimmune, miscellaneous, iatrogenic) gives a useful framework.

| Category | Localised lymphadenopathy | Generalised lymphadenopathy |
| --- | --- | --- |
| Infective | Pyogenic adenitis, tuberculosis, cat-scratch disease, sexually transmitted infections (inguinal), filariasis (inguinal) | HIV, tuberculosis, infectious mononucleosis, secondary syphilis, toxoplasmosis, African trypanosomiasis (posterior cervical, Winterbottom sign) |
| Malignant | Metastatic carcinoma (head and neck, breast, melanoma, gastric), early lymphoma | Lymphomas, chronic lymphocytic leukaemia, acute leukaemia |
| Paediatric malignancy | Burkitt lymphoma (jaw and abdomen in the endemic form), Hodgkin lymphoma | Leukaemia, disseminated lymphoma |
| Immune and other | Kikuchi disease, Rosai–Dorfman disease | Systemic lupus erythematosus, sarcoidosis, drug reactions (phenytoin) |
| Vascular tumour | Kaposi sarcoma involving nodes, particularly with HIV | Kaposi sarcoma |`,
        },
        {
          title: `Clinical assessment`,
          content: `The history should establish duration, rate of growth, pain, fever, night sweats and weight loss (the **B symptoms** of lymphoma), pruritus, cough and contact with tuberculosis, HIV risk factors, local infection or skin lesions, and pain in nodes after alcohol, a rare but characteristic feature of Hodgkin lymphoma.

Examine every node-bearing area: the cervical chains, supraclavicular, axillary, epitrochlear and inguinal regions, together with the liver, spleen, tonsils and the whole skin, including the scalp, perineum and the soles of the feet for melanoma. For each node, record site, size, number, consistency, tenderness, mobility, matting and the state of the overlying skin.

| Feature | Suggests |
| --- | --- |
| Tender, warm, rapid onset | Acute infection |
| Matted, with caseation, sinuses or a cold abscess | Tuberculosis |
| Rubbery, discrete, painless | Lymphoma |
| Stony hard, fixed | Metastatic carcinoma |
| Left supraclavicular (Virchow) node | Abdominal or thoracic malignancy (Troisier sign) |
| Right supraclavicular node | Mediastinal, lung or oesophageal disease |
| Posterior cervical nodes | Scalp infection, infectious mononucleosis, trypanosomiasis, lymphoma |

Localised nodes should prompt examination of their drainage area: the scalp, face, oral cavity, pharynx, larynx and thyroid for cervical nodes; the breast, arm and chest wall for axillary nodes; and the leg, perineum, anal canal and external genitalia for inguinal nodes.`,
        },
        {
          title: `Investigations`,
          content: `- **Full blood count and film:** lymphocytosis in viral infection and leukaemia; blasts; eosinophilia in parasitic disease.
- **ESR or CRP:** non-specific.
- **HIV test:** with counselling, in all patients with unexplained lymphadenopathy.
- **Chest radiograph:** pulmonary tuberculosis, hilar and mediastinal nodes.
- **Ultrasound of nodes:** loss of the fatty hilum, a rounded shape, necrosis and abnormal vascularity suggest malignancy or tuberculosis; guides needle sampling.
- **Tuberculosis tests:** Xpert MTB/RIF on aspirate or tissue, culture, and histology.
- **Serology as indicated:** Epstein–Barr virus, toxoplasma, syphilis.
- **Staging imaging:** CT of neck, chest, abdomen and pelvis, and PET-CT where available, once lymphoma or metastatic cancer is diagnosed.
- **Endoscopy:** panendoscopy of the upper aerodigestive tract for suspected metastatic squamous carcinoma in a neck node.

A reasonable rule is that an unexplained node that persists beyond about 4–6 weeks, or that is enlarging, hard, fixed or supraclavicular, or is accompanied by B symptoms, needs tissue sampling without further delay. Courses of antibiotics or empirical anti-tuberculous therapy without a tissue diagnosis are a common cause of delayed diagnosis of lymphoma in our patients.`,
        },
      ],
    },
    {
      title: `Lymph Node Biopsy, Sentinel Node and Lymphadenectomy`,
      content: `The method of sampling should be chosen to answer the clinical question with the least morbidity.

| Method | Best for | Limitations |
| --- | --- | --- |
| Fine-needle aspiration cytology (FNAC) | Metastatic carcinoma, tuberculosis (with Xpert and culture), reactive nodes, recurrence of known lymphoma | Cannot assess architecture; unreliable for primary diagnosis and subtyping of lymphoma |
| Ultrasound-guided core needle biopsy | Deep or difficult nodes, metastatic disease, and lymphoma when excision is risky or slow | Small samples may not allow full lymphoma classification |
| Excision biopsy | Primary diagnosis of lymphoma, when FNAC or core is non-diagnostic, Hodgkin lymphoma | Requires theatre and anaesthesia; nerve and lymphatic injury |
| Incisional biopsy | Large matted masses that cannot be removed safely | Risk of sinus formation in tuberculosis; sampling error |

A crucial exception is the **neck node suspected to be metastatic squamous cell carcinoma**. Open biopsy of such a node before the primary is found and treated violates the tissue planes, may seed tumour and can compromise subsequent neck dissection. FNAC or core biopsy, followed by panendoscopy, is the correct pathway.`,
      subsections: [
        {
          title: `Principles of excision biopsy`,
          content: `- Choose the **largest, most abnormal and most accessible** node; prefer cervical, supraclavicular or axillary nodes to inguinal ones, which are often reactive and give misleading histology.
- Remove the **whole node with its capsule intact**, handling it by the surrounding tissue rather than crushing it with forceps.
- Plan the specimen with the pathologist: send a fresh portion in saline for flow cytometry, cytogenetics and microbiology (Xpert MTB/RIF and culture), and fix the rest in formalin. Putting the entire node in formalin prevents microbiological diagnosis and limits lymphoma work-up.
- Perform deep and difficult biopsies under general anaesthesia; local anaesthesia is appropriate only for small superficial nodes away from important nerves.
- Place incisions in skin creases and in lines that can be incorporated into any later definitive operation.`,
        },
        {
          title: `Anatomical hazards by region`,
          content: `| Region | Structure at risk | Consequence | Prevention |
| --- | --- | --- | --- |
| Posterior triangle of neck | Spinal accessory nerve, lying superficially on levator scapulae, crossing the triangle from about the junction of the upper and middle thirds of the posterior border of sternocleidomastoid | Trapezius palsy: shoulder drooping, pain, weakness of abduction above 90 degrees | General anaesthesia, avoid paralysing agents if nerve monitoring is planned, identify the nerve, avoid diathermy near it |
| Left supraclavicular fossa | Thoracic duct | Chyle leak | Ligate lymphatic tissue at the medial end; recognise milky fluid |
| Supraclavicular fossa | Phrenic nerve on scalenus anterior, brachial plexus, subclavian vessels | Diaphragmatic palsy, plexus injury, haemorrhage | Stay superficial to the prevertebral fascia |
| Submandibular region | Marginal mandibular branch of the facial nerve | Asymmetry of the lower lip | Incise two fingerbreadths below the mandible, raise the fascia |
| Axilla | Intercostobrachial, long thoracic and thoracodorsal nerves, axillary vein | Numbness, winged scapula, latissimus weakness | Careful dissection, keep below the axillary vein |
| Groin | Femoral vessels, lymphatics | Seroma, lymphocele, lymphoedema | Selective dissection, ligate lymphatics |

Injury to the spinal accessory nerve during an apparently minor posterior triangle node biopsy remains one of the commonest causes of medicolegal claims after lymph node surgery. If injury is recognised, early exploration and repair or grafting gives the best chance of recovery.`,
        },
        {
          title: `Tuberculous lymphadenitis`,
          content: `Tuberculous cervical lymphadenitis (historically called scrofula) is common in Nigeria and is often associated with HIV. Nodes are typically matted and may progress through stages of caseation to a cold abscess and a discharging sinus (the **collar-stud abscess** when caseous material breaks through the deep fascia). Diagnosis is by FNAC with Xpert MTB/RIF and culture, or excision biopsy. Treatment is the standard six-month national anti-tuberculous regimen; surgery is reserved for diagnosis, aspiration or drainage of abscesses and excision of persistent nodes. Nodes may enlarge or new ones appear during treatment (**paradoxical reaction**), especially after starting antiretroviral therapy, and this does not by itself indicate treatment failure or drug resistance.`,
        },
        {
          title: `Why nodal staging matters`,
          content: `Regional lymph node status is one of the most powerful prognostic factors in solid cancers. The surgeon's task is to stage the nodes accurately while avoiding the morbidity of unnecessary radical lymphadenectomy.`,
        },
        {
          title: `The sentinel node concept`,
          content: `The **sentinel lymph node** is the first node (or nodes) to receive lymph from a primary tumour. If it is free of tumour, the remaining nodes in that basin are very likely to be free as well, and a complete lymphadenectomy can be avoided. Morton and colleagues described intraoperative lymphatic mapping for melanoma in 1992, and Giuliano and colleagues applied the technique to breast cancer in 1994. It is now standard care for staging clinically node-negative breast cancer and intermediate-thickness cutaneous melanoma, and is used in vulval cancer, penile cancer and selected head and neck cancers.

The technique uses a **radioisotope** (technetium-99m labelled colloid) with preoperative lymphoscintigraphy and an intraoperative gamma probe, a **blue dye** (patent blue or isosulfan blue), or both, which gives the highest identification rate. Indocyanine green fluorescence and superparamagnetic iron oxide are newer alternatives that avoid radioactivity. All hot, blue or palpably suspicious nodes are removed. False-negative rates of roughly 5–10% are reported, depending on the tumour and the experience of the team. Blue dye can cause anaphylaxis, so the anaesthetist must be warned, and it stains the skin and urine.

In centres without radioisotope facilities, as in many Nigerian hospitals, blue dye alone is used; it has a lower identification rate, and surgeons should audit their identification and false-negative rates during a learning phase.`,
        },
        {
          title: `When to proceed to lymphadenectomy`,
          content: `The indications for completion lymphadenectomy after a positive sentinel node have narrowed. In breast cancer, trials such as ACOSOG Z0011 showed that selected women with one or two positive sentinel nodes treated with breast-conserving surgery and whole-breast radiotherapy did not benefit from axillary dissection. In melanoma, trials such as MSLT-II showed that immediate completion dissection for sentinel node micrometastasis did not improve melanoma-specific survival compared with ultrasound surveillance. Therapeutic lymphadenectomy remains indicated for clinically or radiologically involved nodes. Detailed indications belong to the breast and skin cancer articles in this library, but the general surgeon must understand the principle that node surgery is now selective.`,
        },
        {
          title: `Morbidity of lymphadenectomy`,
          content: `| Basin | Common morbidity |
| --- | --- |
| Axillary | Seroma, arm lymphoedema, numbness of the inner arm from intercostobrachial nerve division, shoulder stiffness, winged scapula from long thoracic nerve injury |
| Inguinal and ilioinguinal | Wound breakdown and infection (very common), seroma, lymphocele, leg lymphoedema, femoral vessel exposure |
| Cervical | Shoulder dysfunction from accessory nerve injury, chyle leak, marginal mandibular nerve palsy |
| Pelvic and para-aortic | Lymphocele, chylous ascites, ureteric and vascular injury |

Measures that reduce morbidity include careful ligation or sealing of lymphatics, closed suction drainage until output is low, sartorius transposition to cover the femoral vessels after groin dissection, early arm and shoulder exercises, and education about limb care to reduce the risk of lymphoedema and cellulitis.`,
        },
      ],
    },
    {
      title: `Lymphoedema and Lymphatic Leaks`,
      content: `**Lymphoedema** is chronic swelling caused by accumulation of protein-rich interstitial fluid due to impaired lymphatic drainage. Over time the protein and inflammation stimulate fibrosis and fat deposition, so that the limb changes from soft pitting oedema to firm, non-pitting, hypertrophied tissue with skin changes. Recurrent cellulitis (often called acute dermatolymphangioadenitis in filarial disease) accelerates the damage in a vicious cycle.`,
      subsections: [
        {
          title: `Classification`,
          content: `| Type | Subtype | Features |
| --- | --- | --- |
| Primary | Congenital (including Milroy disease) | Present at birth or before about 2 years |
| Primary | Praecox (including Meige disease) | Onset around puberty to about 35 years; commonest primary form, female predominance |
| Primary | Tarda | Onset after about 35 years |
| Secondary | Filarial | Wuchereria bancrofti transmitted by mosquitoes; leg, scrotal and breast involvement; hydrocoele |
| Secondary | Podoconiosis | Non-filarial elephantiasis in barefoot farmers on irritant volcanic clay soils in tropical highland areas |
| Secondary | Cancer treatment | Axillary, inguinal or pelvic node dissection, radiotherapy |
| Secondary | Others | Recurrent cellulitis, trauma, venous disease, obesity, tumour obstruction, Kaposi sarcoma |

Nigeria carries one of the largest burdens of lymphatic filariasis in Africa, and filarial lymphoedema and hydrocoele are therefore common reasons for surgical consultation.

The **International Society of Lymphology** staging is widely used:

| ISL stage | Description |
| --- | --- |
| 0 | Latent or subclinical: impaired transport without visible swelling |
| I | Early accumulation of protein-rich fluid that subsides with elevation; pitting may occur |
| II | Elevation alone rarely reduces swelling; pitting manifest early, later less so as fibrosis develops |
| III | Lymphostatic elephantiasis: no pitting, acanthosis, fat deposits, warty overgrowth |`,
        },
        {
          title: `Assessment`,
          content: `Diagnosis is mainly clinical. **Stemmer sign**, the inability to pinch a fold of skin at the base of the second toe, is a useful positive sign. Swelling is quantified by serial circumference measurements or limb volume. Lymphoscintigraphy shows abnormal or absent lymphatic transport and dermal backflow, and indocyanine green lymphography maps superficial channels before microsurgery. Investigations should also exclude other causes of a swollen limb: deep vein thrombosis, venous insufficiency, cardiac, renal and hepatic disease, hypoproteinaemia, lipoedema and tumour obstruction. In filarial areas, antigen tests and night blood films may be used, although established lymphoedema often occurs after the parasites are no longer detectable.`,
        },
        {
          title: `Conservative management`,
          content: `Conservative treatment is the foundation for all patients and the only treatment most will need.

- **Complete decongestive therapy:** manual lymphatic drainage, multilayer compression bandaging in an intensive phase, then fitted compression garments, remedial exercise and skin care.
- **Hygiene and skin care:** the WHO morbidity management and disability prevention package for filarial lymphoedema (daily washing with soap and water, drying between toes, treatment of entry lesions and fungal infection, elevation, exercise and appropriate footwear) markedly reduces acute attacks, and is achievable at very low cost.
- **Cellulitis:** prompt antibiotics; long-term penicillin prophylaxis for patients with frequent attacks.
- **Mass drug administration:** community programmes with ivermectin and albendazole interrupt filarial transmission but do not reverse established lymphoedema.`,
        },
        {
          title: `Surgical options`,
          content: `Surgery is considered for patients who fail good conservative therapy, and it supplements, rather than replaces, compression.

| Category | Procedure | Best suited to |
| --- | --- | --- |
| Physiological | Lymphaticovenular anastomosis (supermicrosurgical bypass of lymphatics to venules) | Early stage disease with functioning lymphatics |
| Physiological | Vascularised lymph node transfer (for example from the groin, neck or omentum) | Moderate disease, often after cancer treatment |
| Excisional | Liposuction (suction-assisted protein lipectomy) | Non-pitting, fat-dominant swelling; lifelong compression needed afterwards |
| Excisional | Staged subcutaneous excision (Homans, Sistrunk and related procedures) | Moderate to severe fibrotic disease |
| Excisional | Radical excision with skin grafting (Charles procedure) | Severe elephantiasis with skin changes, warty overgrowth and recurrent infection |
| Genital | Excision of scrotal or penile lymphoedema with reconstruction; hydrocoelectomy | Filarial genital disease |

Excisional operations remove tissue but leave scars, graft instability and a risk of recurrence, and the Charles procedure in particular gives a poor cosmetic result. Microsurgical procedures require expertise and equipment that are growing but still limited in our region.`,
        },
        {
          title: `Lymphocele, chylous ascites and chylothorax`,
          content: `**Lymphocele** is a collection of lymph in a surgical bed, commonest after pelvic, inguinal and axillary dissection and renal transplantation. Small asymptomatic ones are observed; symptomatic ones are aspirated or drained, with sclerotherapy for recurrence, and pelvic lymphoceles that recur are marsupialised into the peritoneal cavity (laparoscopic fenestration).

**Chyle leaks** produce milky fluid with a triglyceride concentration above about 110 mg/dL (about 1.2 mmol/L) and chylomicrons on lipoprotein electrophoresis. After neck dissection a chyle leak presents as milky drain fluid once feeding starts. Management is stepwise: drainage, a low-fat diet supplemented with medium-chain triglycerides (which are absorbed directly into the portal venous system and bypass the lacteals), nil by mouth with parenteral nutrition for high outputs, somatostatin analogues in some protocols, and surgical ligation of the leaking duct or thoracic duct embolisation for persistent high-output leaks. Prolonged leaks cause malnutrition, lymphopenia and immunosuppression, so the threshold for intervention should be lower when output stays high.`,
        },
      ],
    },
    {
      title: `Special Groups, Resource-Limited Practice and Prognosis`,
      content: `The general principles above must be adapted for particular patients and for the realities of practice in Nigeria and similar settings.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have the highest risk of OPSI and the greatest capacity for splenic healing. Non-operative management of blunt splenic injury succeeds in over 90% of children in many series, and should be the default in the stable child, ideally under paediatric surgical care. Elective splenectomy should be deferred until at least about 5–6 years of age where possible, and partial splenectomy considered in younger children. All children without a functioning spleen, including those with sickle cell anaemia, need complete conjugate vaccination, penicillin prophylaxis and malaria prevention.

**Acute splenic sequestration crisis** in sickle cell disease presents with sudden enlargement of the spleen, a fall in haemoglobin of at least 2 g/dL below baseline, reticulocytosis and hypovolaemia; it is a cause of death in young children with HbSS. Treatment is careful transfusion, as sequestered blood returns to the circulation as the spleen shrinks. Parents should be taught to palpate the spleen. Splenectomy (total or partial) is considered after a severe or recurrent episode, timed after recovery.`,
        },
        {
          title: `Pregnancy and the elderly`,
          content: `In **pregnancy**, splenic trauma is managed using the same principles with the mother's resuscitation as the priority and early obstetric involvement; left lateral tilt or manual uterine displacement prevents aortocaval compression. Splenic artery aneurysm rupture should be in the differential diagnosis of collapse in late pregnancy. If splenectomy is needed for ITP in pregnancy, it is best performed in the second trimester, although it is rarely required.

**Older patients** have a higher rate of failure of non-operative management for splenic injury, less physiological reserve and more comorbidity, including anticoagulant use. Age alone is not a contraindication to NOM, but monitoring must be closer and the threshold for intervention lower. Older patients also respond less well to vaccines.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `- **NOM without CT or interventional radiology:** possible for stable patients if clinical examination, ultrasound and serial haemoglobin are available, there is a surgeon in house, blood is in the bank and theatre is ready. If these conditions are not met, splenectomy (or preservation at laparotomy) may be the safer choice.
- **Splenic preservation** is more valuable where vaccines are hard to obtain, follow-up is uncertain and malaria is endemic.
- **Vaccines:** give them before discharge after emergency splenectomy when follow-up is unlikely, and write the plan and the source of adult vaccines in the discharge summary.
- **Malaria:** counsel every asplenic patient about prompt testing and treatment of fever, bed nets and chemoprophylaxis as advised nationally.
- **Tissue diagnosis:** advocate for excision biopsy with fresh tissue for Xpert and culture, and for referral of tissue for immunohistochemistry when lymphoma is suspected; avoid empirical anti-tuberculous therapy without a tissue diagnosis.
- **Lymphoedema:** simple hygiene, skin care and compression bandaging using locally available materials prevent most acute attacks and can be taught to families.`,
        },
        {
          title: `Prognosis`,
          content: `The outcome after splenic surgery depends mainly on the underlying disease. Mortality after elective laparoscopic splenectomy for ITP or spherocytosis is very low, whereas splenectomy for myelofibrosis and massive splenomegaly carries substantial morbidity and mortality. After trauma, death is usually determined by associated injuries and the speed of haemorrhage control. The long-term risk for every asplenic patient is OPSI, which is largely preventable through vaccination, prophylaxis, education and early treatment of fever. For lymphadenopathy, the prognosis is that of the cause, and the surgeon's main contribution is a timely, adequate tissue diagnosis. Lymphoedema is chronic and incurable in most patients, but good conservative care controls it, and appropriate surgery helps selected patients.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The spleen filters blood by culling and pitting and mounts rapid IgM responses to polysaccharide antigens; its loss predisposes to infection with encapsulated bacteria and to severe malaria.`,
    `Accessory spleens occur in about 10–30% of people, most often at the hilum; they must be sought and removed at splenectomy for haematological disease.`,
    `Howell–Jolly bodies, target cells and thrombocytosis on the blood film indicate absent splenic function, which is also common in sickle cell anaemia.`,
    `Hyperreactive malarial splenomegaly is treated with long-term antimalarials, not splenectomy.`,
    `Splenic trauma management is decided first by physiology: unstable patients need laparotomy; stable patients are usually managed non-operatively, with angioembolisation for vascular injury where available.`,
    `The AAST 2018 splenic scale includes CT vascular findings: contrast confined within the capsule is grade IV, and active bleeding into the peritoneum is grade V.`,
    `Splenic preservation (splenorrhaphy, partial splenectomy, mesh wrap) is appropriate only in a physiologically stable patient; a coagulopathic patient needs a rapid splenectomy.`,
    `Laparoscopic splenectomy in the lateral position is the standard elective approach; early control of the splenic artery reduces bleeding in massive spleens.`,
    `Left basal atelectasis is the commonest complication of splenectomy, while pancreatic tail injury, gastric fistula, subphrenic abscess and portal vein thrombosis are the most important specific ones.`,
    `Vaccinate at least 2 weeks before elective splenectomy, or about 14 days after emergency splenectomy (before discharge if follow-up is uncertain).`,
    `Fever in an asplenic patient is an emergency: blood cultures, malaria test and immediate parenteral antibiotics.`,
    `Excision biopsy of a whole node, with fresh tissue sent for flow cytometry and tuberculosis tests, remains the gold standard for diagnosing lymphoma; FNAC is preferred for suspected metastatic squamous carcinoma in the neck.`,
    `The spinal accessory nerve is superficial in the posterior triangle and is the classic structure injured during cervical node biopsy.`,
    `Lymphoedema is staged by the ISL system and treated primarily by complete decongestive therapy and skin care; surgery is for selected patients.`,
  ],

  examTips: [
    `When asked for the management of splenic trauma, begin with ATLS and haemodynamic status, then use the WSES classification; examiners penalise candidates who send an unstable patient for CT.`,
    `Know the AAST 2018 grades in detail, including the vascular criteria that distinguish grade IV from grade V.`,
    `For OPSI, state the organisms, timing of vaccination for elective versus emergency splenectomy, antibiotic prophylaxis, the standby course, alert cards and malaria precautions; a complete answer covers all of these.`,
    `List the causes of massive splenomegaly relevant to the tropics (HMS, CML, myelofibrosis, visceral leishmaniasis, schistosomiasis, thalassaemia, lymphoma), and describe the clinical features that distinguish a spleen from an enlarged left kidney.`,
    `In the clinical examination, describe a lymph node systematically (site, size, number, consistency, tenderness, mobility, matting, skin) and always examine the drainage area, liver and spleen.`,
    `Be ready to describe the steps of open splenectomy and the structures at risk at each step: short gastric vessels, pancreatic tail, splenic flexure and accessory spleens.`,
    `For lymph node biopsy questions, explain why excision is preferred for lymphoma and why open biopsy is avoided for suspected metastatic squamous carcinoma in the neck.`,
  ],

  clinicalPearls: [
    `A splenic injury in a patient who stabilises after resuscitation can still bleed again; the patient should be under the care of a surgeon who is in the hospital and ready to operate.`,
    `In the left lower rib fracture with left shoulder tip pain, think of the spleen even if the abdomen is soft.`,
    `Tie the short gastric vessels close to the spleen, not on the stomach; including the gastric wall in a ligature is the classic cause of a postoperative gastric fistula.`,
    `In ITP, give platelet transfusion, if needed, only after the splenic artery has been ligated, otherwise the transfused platelets are destroyed in the spleen.`,
    `Unexplained fever, ileus and abdominal pain a week or two after splenectomy for a massive spleen should prompt a Doppler ultrasound for portal vein thrombosis.`,
    `Relapse of ITP after splenectomy with no Howell–Jolly bodies on the film suggests a residual accessory spleen.`,
    `Do not put the whole lymph node in formalin: tuberculosis and lymphoma are both common in our patients, and fresh tissue is needed for Xpert, culture and flow cytometry.`,
    `Before a posterior triangle node biopsy, mark the course of the spinal accessory nerve and warn the patient; shoulder drop after a "minor" biopsy is a devastating complication.`,
  ],

  commonMistakes: [
    `Sending a haemodynamically unstable trauma patient for CT instead of to theatre.`,
    `Failing to vaccinate after emergency splenectomy because the patient was discharged before the 14-day mark and never returned.`,
    `Removing the spleen in hyperreactive malarial splenomegaly or portal hypertension without a clear indication, exposing the patient to fulminant malaria, OPSI and portal vein thrombosis.`,
    `Missing accessory spleens at splenectomy for ITP or hereditary spherocytosis, leading to relapse.`,
    `Choosing an inguinal node for biopsy when a cervical or axillary node is available, and obtaining non-diagnostic reactive histology.`,
    `Performing open biopsy of a neck node that is metastatic squamous carcinoma before searching for the primary tumour.`,
    `Treating persistent lymphadenopathy with repeated antibiotics or empirical anti-tuberculous therapy without obtaining tissue, delaying the diagnosis of lymphoma.`,
    `Treating fever in an asplenic patient as a minor viral illness and delaying parenteral antibiotics.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the spleen and on the lymphatic system.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the spleen.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on the spleen.`,
    `Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Stassen NA, Bhullar I, Cheng JD, et al. Selective nonoperative management of blunt splenic injury: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S294–S300.`,
    `Davies JM, Lewis MPN, Wimperis J, et al. Review of guidelines for the prevention and treatment of infection in patients with an absent or dysfunctional spleen. Br J Haematol. 2011;155(3):308–317.`,
    `Gaston MH, Verter JI, Woods G, et al. Prophylaxis with oral penicillin in children with sickle cell anemia: a randomized trial. N Engl J Med. 1986;314(25):1593–1599.`,
    `Shatz DV, Schinsky MF, Pais LB, et al. Immune responses of splenectomized trauma patients to the 23-valent pneumococcal polysaccharide vaccine at 1 versus 7 versus 14 days after splenectomy. J Trauma. 1998;44(5):760–765.`,
    `Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829–3866.`,
    `Morton DL, Wen DR, Wong JH, et al. Technical details of intraoperative lymphatic mapping for early stage melanoma. Arch Surg. 1992;127(4):392–399.`,
    `Giuliano AE, Kirgan DM, Guenther JM, Morton DL. Lymphatic mapping and sentinel lymphadenectomy for breast cancer. Ann Surg. 1994;220(3):391–401.`,
    `International Society of Lymphology. The diagnosis and treatment of peripheral lymphedema: 2020 consensus document of the International Society of Lymphology. Lymphology. 2020;53(1):3–19.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, editors. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011. Chapters on the spleen and on abdominal trauma.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old motorcyclist has left upper quadrant pain and left lower rib tenderness after a crash. His pulse is 130 per minute and blood pressure 78/50 mmHg. FAST shows free fluid in the splenorenal recess and pelvis. After 2 litres of crystalloid and 2 units of blood his blood pressure remains 80/50 mmHg. What is the most appropriate next step?`,
      options: [
        `Contrast-enhanced CT of the abdomen to grade the splenic injury`,
        `Splenic angiography and embolisation`,
        `Immediate laparotomy`,
        `Diagnostic peritoneal lavage to confirm haemoperitoneum`,
        `Admission to the ward for serial haemoglobin measurement`,
      ],
      correctAnswer: 2,
      explanation: `This patient is a non-responder to resuscitation with a positive FAST, which places him in WSES class IV regardless of the anatomical grade. He needs immediate laparotomy for haemorrhage control. Sending an unstable patient for CT or angiography risks death outside theatre; angioembolisation is for stable patients with vascular injury. Diagnostic peritoneal lavage adds nothing when FAST already shows blood, and ward observation is non-operative management, which is contraindicated in persistent instability.`,
    },
    {
      id: 'q2',
      question: `A 19-year-old student is stable after a fall. CT shows a splenic laceration 4 cm deep with a contained pseudoaneurysm within the splenic parenchyma and no extravasation into the peritoneum. Using the AAST 2018 scale, what grade is this injury?`,
      options: [
        `Grade IV`,
        `Grade II`,
        `Grade III`,
        `Grade V`,
        `Grade I`,
      ],
      correctAnswer: 0,
      explanation: `In the 2018 AAST revision, any splenic vascular injury such as a pseudoaneurysm or arteriovenous fistula, or active bleeding confined within the capsule, makes the injury grade IV. Without the vascular finding, a laceration over 3 cm deep would be grade III, which is why grade III is the strongest distractor. Grade V requires a shattered spleen or vascular injury with active bleeding beyond the spleen into the peritoneum. Grades I and II describe shallower lacerations and smaller haematomas.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old woman with chronic immune thrombocytopenia is scheduled for elective laparoscopic splenectomy in three weeks. She has never been vaccinated against encapsulated bacteria. When should the pneumococcal, Hib and meningococcal vaccines be given?`,
      options: [
        `On the day of surgery, at induction of anaesthesia`,
        `Within 24 hours after surgery`,
        `Six months after surgery, when immune function has recovered`,
        `Only if she develops a serious infection after surgery`,
        `At least 2 weeks before surgery`,
      ],
      correctAnswer: 4,
      explanation: `For elective splenectomy, vaccines should be given at least 2 weeks before surgery so that the spleen is present during the primary antibody response, which gives the best protection. Vaccines given at induction or within a day of surgery produce a weaker response; after emergency splenectomy, about 14 days postoperatively is preferred. Waiting six months leaves her unprotected during the period of highest OPSI risk, and vaccinating only after infection defeats the purpose of prevention.`,
    },
    {
      id: 'q4',
      question: `A 22-year-old man underwent emergency splenectomy for a shattered spleen. Three years later he presents with a 10-hour history of fever, rigors and vomiting, and now has hypotension and a purpuric rash. Which organism is most likely responsible?`,
      options: [
        `Staphylococcus aureus`,
        `Streptococcus pneumoniae`,
        `Escherichia coli`,
        `Pseudomonas aeruginosa`,
        `Plasmodium malariae`,
      ],
      correctAnswer: 1,
      explanation: `This is overwhelming post-splenectomy infection: a short prodrome followed by rapid septic shock and purpura fulminans. Streptococcus pneumoniae causes the majority of cases because its polysaccharide capsule requires splenic clearance and early IgM responses. Neisseria meningitidis and Haemophilus influenzae are the other classic encapsulated organisms. Staphylococcus aureus, E. coli and Pseudomonas are not characteristic of OPSI. Falciparum malaria, not P. malariae, is the dangerous parasite in asplenic patients in endemic areas.`,
    },
    {
      id: 'q5',
      question: `During open splenectomy for massive splenomegaly due to myelofibrosis, which manoeuvre best reduces blood loss before the spleen is mobilised?`,
      options: [
        `Division of the splenocolic ligament first`,
        `Preoperative platelet transfusion`,
        `Division of the phrenicosplenic ligament first`,
        `Ligation of the splenic artery along the superior border of the pancreas through the lesser sac`,
        `Ligation of the splenic vein before the splenic artery`,
      ],
      correctAnswer: 3,
      explanation: `Early ligation of the splenic artery along the upper border of the pancreas, approached through the gastrocolic ligament into the lesser sac, reduces inflow, allows the spleen to shrink and autotransfuse, and reduces bleeding from capsular tears during mobilisation of a massive spleen. Ligating the vein first traps blood in the spleen and increases congestion. Dividing ligaments first does not control inflow. Routine platelet transfusion is not the answer and is wasted before arterial control in conditions with splenic sequestration.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old Nigerian farmer has massive splenomegaly (Hackett class 5), anaemia and thrombocytopenia. Serum IgM is markedly raised, malarial antibody titres are high and the peripheral blood shows scanty parasites. Bone marrow is normal. What is the most appropriate initial management?`,
      options: [
        `Long-term antimalarial therapy with follow-up of spleen size`,
        `Elective splenectomy after vaccination`,
        `Splenic artery embolisation`,
        `Combination chemotherapy for presumed lymphoma`,
        `Partial splenectomy to preserve immune function`,
      ],
      correctAnswer: 0,
      explanation: `The features are those of hyperreactive malarial splenomegaly: massive splenomegaly, very high IgM and malarial antibodies in a resident of an endemic area. HMS responds to long-term antimalarial therapy, which shrinks the spleen and corrects hypersplenism over months. Splenectomy, partial or total, risks fulminant malaria and OPSI and is reserved for complications or failure of medical therapy. Embolisation is not indicated. Lymphoma should be considered if there is no response, but chemotherapy without a tissue diagnosis is wrong.`,
    },
    {
      id: 'q7',
      question: `Five days after open splenectomy for trauma, a 40-year-old man has a temperature of 38.2 °C, reduced breath sounds and dullness at the left lung base. His wound is clean and the abdomen is soft. What is the most likely cause of the fever?`,
      options: [
        `Overwhelming post-splenectomy infection`,
        `Portal vein thrombosis`,
        `Left lower lobe atelectasis with pleural effusion`,
        `Pancreatic fistula`,
        `Gastric fistula from the short gastric ligatures`,
      ],
      correctAnswer: 2,
      explanation: `Left basal atelectasis and pleural effusion are the commonest complications after splenectomy, from upper abdominal pain, diaphragmatic irritation and splinting. The findings of dullness and reduced breath sounds at the left base with a soft abdomen fit best. A subphrenic collection should be excluded if fever persists. OPSI is a fulminant illness, not a localised chest finding. Portal vein thrombosis presents with abdominal pain and ileus. Pancreatic and gastric fistulae present with abnormal drain fluid or peritonitis.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old man has a 3 cm hard, fixed node in the upper deep cervical chain. He smokes and drinks heavily. Examination of the oral cavity is unremarkable. What is the most appropriate first step to obtain a diagnosis?`,
      options: [
        `Excision biopsy of the node under local anaesthesia`,
        `Incisional biopsy of the node under general anaesthesia`,
        `A course of antibiotics for 2 weeks and review`,
        `Empirical anti-tuberculous therapy`,
        `Ultrasound-guided fine-needle aspiration cytology followed by panendoscopy`,
      ],
      correctAnswer: 4,
      explanation: `A hard, fixed upper cervical node in a smoker who drinks is metastatic squamous carcinoma until proven otherwise. FNAC, ideally ultrasound-guided, confirms the diagnosis without breaching tissue planes, and panendoscopy searches for the primary. Open excision or incisional biopsy risks tumour seeding and compromises later neck dissection, so it is the classic error. Antibiotic trials and empirical anti-tuberculous treatment without tissue delay diagnosis and are inappropriate in this high-risk scenario.`,
    },
    {
      id: 'q9',
      question: `A 28-year-old woman has painless rubbery cervical and axillary nodes, night sweats and 8 kg weight loss. FNAC shows "atypical lymphoid cells, lymphoma not excluded". What is the most appropriate next step?`,
      options: [
        `Repeat fine-needle aspiration of the same node`,
        `Start CHOP chemotherapy`,
        `PET-CT staging before any further tissue sampling`,
        `Excision biopsy of the largest, most accessible abnormal node, with fresh tissue sent for flow cytometry and microbiology`,
        `Excision biopsy of an inguinal node`,
      ],
      correctAnswer: 3,
      explanation: `Suspected lymphoma requires architecture for diagnosis and subtyping, so the largest, most accessible abnormal node should be excised intact, with fresh tissue for flow cytometry and tuberculosis tests as well as formalin-fixed tissue. Repeat FNAC cannot provide architecture. Chemotherapy without a precise histological diagnosis is unsafe. Inguinal nodes are often reactive and less informative. PET-CT stages disease once the diagnosis is made but cannot replace histology.`,
    },
    {
      id: 'q10',
      question: `Two weeks after excision biopsy of a node in the left posterior triangle of the neck, a 32-year-old man complains of shoulder pain and cannot abduct his arm fully above the horizontal. The shoulder droops. Which nerve has most likely been injured?`,
      options: [
        `Long thoracic nerve`,
        `Spinal accessory nerve`,
        `Suprascapular nerve`,
        `Phrenic nerve`,
        `Great auricular nerve`,
      ],
      correctAnswer: 1,
      explanation: `The spinal accessory nerve lies superficially in the posterior triangle and is the classic nerve injured during node biopsy there. Trapezius palsy causes shoulder drooping, pain and weakness of abduction above 90 degrees. Long thoracic nerve injury causes winging of the scapula and is a risk in axillary surgery. Suprascapular nerve injury weakens supraspinatus and infraspinatus without shoulder drop. Phrenic nerve injury paralyses the hemidiaphragm. Great auricular nerve injury causes numbness over the ear lobe.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old woman, 34 weeks pregnant, collapses at home with sudden severe left upper abdominal pain and shock. Ultrasound shows a viable fetus, normal placental position and a large haemoperitoneum. Which diagnosis must be considered as a priority?`,
      options: [
        `Ruptured ectopic pregnancy`,
        `Ruptured splenic artery aneurysm`,
        `Acute pancreatitis`,
        `Perforated peptic ulcer`,
        `Acute pyelonephritis`,
      ],
      correctAnswer: 1,
      explanation: `Splenic artery aneurysm is commoner in women and multiparous patients, and its rupture classically occurs in the third trimester, causing sudden left upper quadrant pain and shock with high maternal and fetal mortality. It is often mistaken for abruption or uterine rupture. Ectopic pregnancy does not occur with a viable 34-week intrauterine fetus. Pancreatitis and perforated ulcer rarely cause massive haemoperitoneum. Pyelonephritis causes fever and loin pain, not hypovolaemic shock with intraperitoneal blood.`,
    },
    {
      id: 'q12',
      question: `A 32-year-old woman with ITP had a laparoscopic splenectomy 3 years ago with an initial platelet rise to 350 × 10^9/L. Her count has now fallen to 15 × 10^9/L. Her blood film shows no Howell–Jolly bodies. What is the most likely explanation?`,
      options: [
        `Development of chronic lymphocytic leukaemia`,
        `Drug-induced thrombocytopenia`,
        `Hypersplenism from portal hypertension`,
        `Laboratory error from platelet clumping`,
        `A residual accessory spleen`,
      ],
      correctAnswer: 4,
      explanation: `After splenectomy, Howell–Jolly bodies should be present. Their absence in a patient with relapsed ITP strongly suggests functioning residual splenic tissue, usually an accessory spleen that was missed and has hypertrophied, or splenosis. A radionuclide scan with heat-damaged red cells localises it, and laparoscopic removal may restore remission. Pseudothrombocytopenia from clumping would not explain the film finding. Hypersplenism cannot occur without a spleen. Drug causes and leukaemia are possible but do not explain absent Howell–Jolly bodies.`,
    },
    {
      id: 'q13',
      question: `A 6-year-old boy with HbSS presents with pallor, lethargy and a spleen that has enlarged from 2 cm to 10 cm below the costal margin over 12 hours. Haemoglobin has fallen from 8 g/dL to 4 g/dL with a high reticulocyte count. What is the most appropriate immediate management?`,
      options: [
        `Careful blood transfusion and fluid resuscitation`,
        `Emergency splenectomy`,
        `Splenic artery embolisation`,
        `Exchange transfusion and hydroxyurea`,
        `Oral penicillin and folic acid with outpatient review`,
      ],
      correctAnswer: 0,
      explanation: `This is acute splenic sequestration crisis, a life-threatening event in young children with sickle cell disease. Immediate treatment is resuscitation and careful transfusion; as the spleen releases sequestered blood, haemoglobin may rise further, so over-transfusion should be avoided. Emergency splenectomy is not first-line; splenectomy is considered electively after recovery from a severe or recurrent episode. Embolisation is not indicated. Hydroxyurea is long-term therapy, and outpatient management would be fatal.`,
    },
    {
      id: 'q14',
      question: `A haemodynamically stable 20-year-old man has a grade III splenic injury on CT with no contrast blush and no other injuries. The hospital has a surgeon on site at all times, blood available and a functioning theatre, but no interventional radiology. What is the most appropriate management?`,
      options: [
        `Immediate laparotomy and splenectomy`,
        `Laparoscopic splenectomy`,
        `Non-operative management with close monitoring and serial haemoglobin`,
        `Transfer to another centre for prophylactic embolisation`,
        `Discharge with advice to avoid exertion`,
      ],
      correctAnswer: 2,
      explanation: `A stable patient with an isolated grade III injury and no vascular injury on CT fits WSES class II and is a good candidate for non-operative management, which succeeds in most such patients. The essential conditions, monitoring, blood and an immediately available surgeon and theatre, are met. Operation is not required in stable patients without peritonitis. Prophylactic embolisation without a blush is not indicated, and transfer of a stable patient carries its own risk. Discharge is unsafe because most failures occur in the first days.`,
    },
    {
      id: 'q15',
      question: `Ten days after laparoscopic splenectomy for a 2.5 kg spleen due to myelofibrosis, a 58-year-old man has fever, vague abdominal pain, anorexia and ileus. Platelets are 1,100 × 10^9/L. Which investigation is most appropriate next?`,
      options: [
        `Chest radiograph`,
        `Upper gastrointestinal endoscopy`,
        `Serum amylase only`,
        `Doppler ultrasound or contrast CT of the portal venous system`,
        `Blood film for Howell–Jolly bodies`,
      ],
      correctAnswer: 3,
      explanation: `Portal and splenic vein thrombosis is a recognised complication after splenectomy, particularly with massive spleens and myeloproliferative disease, and thrombocytosis adds to the risk. Its presentation with fever, non-specific abdominal pain and ileus is easily missed. Doppler ultrasound or contrast CT confirms it and anticoagulation is started. A chest film may show atelectasis but does not explain ileus. Amylase alone may miss the diagnosis. Endoscopy and the blood film add nothing here, as Howell–Jolly bodies are expected.`,
    },
    {
      id: 'q16',
      question: `A 26-year-old man had an emergency splenectomy for trauma and is ready for discharge on the fifth postoperative day. He lives far away and says he is unlikely to return for follow-up. What is the best approach to his vaccinations?`,
      options: [
        `Defer all vaccines to the 6-week clinic appointment`,
        `Give vaccines only if he develops a febrile illness`,
        `Give pneumococcal vaccine only, as other organisms are rare in adults`,
        `Advise him that vaccines are unnecessary after trauma splenectomy`,
        `Give the vaccines before discharge, with written advice on boosters, prophylaxis and fever`,
      ],
      correctAnswer: 4,
      explanation: `After emergency splenectomy the antibody response is better at about 14 days, but when follow-up is uncertain, giving the vaccines before discharge is preferred to missing them entirely. All recommended vaccines, pneumococcal, Hib and meningococcal, should be given, with influenza annually. Deferring to a clinic he will not attend leaves him unprotected. Trauma splenectomy carries a lower OPSI risk than haematological splenectomy but not a negligible one. Vaccination after fever is too late to protect him.`,
    },
    {
      id: 'q17',
      question: `During open splenectomy, the surgeon ligates the short gastric vessels by including a generous bite of the greater curvature of the stomach to secure haemostasis. Which complication is this most likely to cause?`,
      options: [
        `Pancreatic fistula`,
        `Gastric fistula from necrosis of the greater curvature`,
        `Splenocolic fistula`,
        `Chylous ascites`,
        `Portal vein thrombosis`,
      ],
      correctAnswer: 1,
      explanation: `Including gastric wall in the short gastric ligatures can cause ischaemic necrosis of the greater curvature and a gastric fistula, which is why these vessels are tied close to the spleen. Pancreatic fistula results from injury to the pancreatic tail at the hilum. Portal vein thrombosis relates to stasis in the splenic vein stump and thrombocytosis. Chylous ascites follows retroperitoneal lymphatic injury, not short gastric ligation. A splenocolic fistula is not a recognised consequence of this technical error.`,
    },
    {
      id: 'q18',
      question: `A 48-year-old woman with a 3 cm invasive breast cancer and a clinically and ultrasonographically normal axilla is planned for wide local excision. What is the most appropriate way to stage the axilla?`,
      options: [
        `Axillary node clearance of levels I–III`,
        `No axillary surgery`,
        `Fine-needle aspiration of a normal axillary node`,
        `Sentinel lymph node biopsy using radioisotope and blue dye where available`,
        `PET-CT alone`,
      ],
      correctAnswer: 3,
      explanation: `For clinically node-negative early breast cancer, sentinel lymph node biopsy is the standard method of axillary staging; using both radioisotope and blue dye gives the highest identification rate, although blue dye alone is used where isotope is unavailable. Routine axillary clearance causes avoidable lymphoedema and nerve morbidity. Omitting axillary surgery has been tested only in selected patients with small (under 2 cm) tumours and is not standard for this T2 cancer. FNA of a normal node is not useful, and PET-CT lacks sensitivity for small nodal metastases.`,
    },
    {
      id: 'q19',
      question: `A 40-year-old woman from a filarial-endemic area has had swelling of her right leg for 6 years. The swelling no longer pits, the skin is thickened with warty projections, and she has had four episodes of painful red leg in the past year. Which ISL stage best describes her lymphoedema?`,
      options: [
        `Stage III`,
        `Stage 0`,
        `Stage I`,
        `Stage II, early`,
        `Lipoedema rather than lymphoedema`,
      ],
      correctAnswer: 0,
      explanation: `ISL stage III is lymphostatic elephantiasis: non-pitting swelling with skin thickening, acanthosis, fat deposition and warty overgrowth, as in this woman. Stage I subsides with elevation, and stage II shows swelling not relieved by elevation with pitting that later lessens as fibrosis develops. Stage 0 is subclinical. Lipoedema is bilateral, symmetrical, spares the feet and does not cause warty skin changes or recurrent cellulitis. Her management begins with hygiene, skin care, compression and treatment of acute attacks.`,
    },
    {
      id: 'q20',
      question: `On the fourth day after a left radical neck dissection, the drain output increases to 600 mL per day of milky fluid after the patient starts eating. What is the most appropriate initial management?`,
      options: [
        `Immediate re-exploration and ligation of the thoracic duct`,
        `Removal of the drain`,
        `Continued drainage, local pressure and a low-fat diet supplemented with medium-chain triglycerides`,
        `Intravenous antibiotics for infected seroma`,
        `Sclerotherapy through the drain`,
      ],
      correctAnswer: 2,
      explanation: `Milky drain fluid after feeding begins on the left side of the neck indicates a chyle leak from the thoracic duct or its tributaries. Initial management is conservative: continued drainage, pressure, and a low-fat diet with medium-chain triglycerides, which bypass the lacteals; nil by mouth with parenteral nutrition and somatostatin analogues are added for high outputs. Re-exploration is reserved for persistent high-output leaks. Removing the drain causes a chylous collection. This is not infection, and sclerotherapy is not first-line.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old man with HIV has matted, painless right cervical nodes for 3 months, one of which has a fluctuant overlying swelling. FNAC is planned. Which additional test on the aspirate gives the most rapid and specific diagnosis of the likely cause?`,
      options: [
        `Gram stain`,
        `Flow cytometry`,
        `Epstein–Barr virus serology`,
        `Xpert MTB/RIF`,
        `Serum lactate dehydrogenase`,
      ],
      correctAnswer: 3,
      explanation: `Matted nodes with a cold abscess in a person with HIV strongly suggest tuberculous lymphadenitis. Xpert MTB/RIF on the aspirate gives a rapid, specific diagnosis and also detects rifampicin resistance, complementing cytology and culture. Flow cytometry is used for lymphoma. A Gram stain is for pyogenic infection, which is usually tender and acute. Epstein–Barr serology tests for infectious mononucleosis. Lactate dehydrogenase is a non-specific marker of tumour burden, not a diagnostic test.`,
    },
    {
      id: 'q22',
      question: `Which red cell finding on a peripheral blood film provides the most useful evidence of absent splenic function in an adult with sickle cell anaemia?`,
      options: [
        `Howell–Jolly bodies`,
        `Spherocytes`,
        `Schistocytes`,
        `Hypochromic microcytes`,
        `Rouleaux formation`,
      ],
      correctAnswer: 0,
      explanation: `Howell–Jolly bodies are nuclear remnants normally removed from red cells by splenic pitting, so their presence indicates absent or severely reduced splenic function, as occurs with autosplenectomy in sickle cell anaemia. Spherocytes suggest hereditary spherocytosis or immune haemolysis. Schistocytes indicate microangiopathic haemolysis. Hypochromic microcytes suggest iron deficiency or thalassaemia trait. Rouleaux reflect raised plasma proteins such as in myeloma. These findings do not assess splenic function.`,
    },
    {
      id: 'q23',
      question: `A 7-year-old girl falls from a mango tree. She is stable with a pulse of 100 per minute. CT shows a grade IV splenic laceration without extravasation into the peritoneum. She has no other injuries. What is the most appropriate management?`,
      options: [
        `Immediate splenectomy because of the high grade`,
        `Laparotomy and partial splenectomy`,
        `Laparoscopic splenorrhaphy`,
        `Splenectomy with omental autotransplantation`,
        `Non-operative management in a unit able to operate immediately if needed`,
      ],
      correctAnswer: 4,
      explanation: `Children have a very high success rate with non-operative management of blunt splenic injury, including many high-grade injuries, and they carry the greatest risk of OPSI after splenectomy. WSES and paediatric guidance support NOM in the stable child regardless of grade, provided monitoring and immediate operative capability are available. Grade alone is not an indication for operation. Partial splenectomy, splenorrhaphy and autotransplantation are reserved for patients who need laparotomy, and autotransplantation offers uncertain protection.`,
    },
    {
      id: 'q24',
      question: `A 28-year-old woman is to undergo laparoscopic splenectomy for ITP. Her platelet count is 12 × 10^9/L despite prednisolone. Which preoperative measure is most appropriate to raise the count safely before surgery?`,
      options: [
        `Platelet transfusion the evening before surgery`,
        `Fresh frozen plasma at induction`,
        `Intravenous immunoglobulin before surgery`,
        `Tranexamic acid alone`,
        `Postponing surgery until the platelet count rises spontaneously`,
      ],
      correctAnswer: 2,
      explanation: `Intravenous immunoglobulin, usually 1 g/kg for one or two days, produces a rapid temporary rise in platelet count in most patients with ITP and is used to prepare them for splenectomy. Platelets transfused before the splenic artery is ligated are rapidly destroyed in the spleen, so transfusion is reserved for bleeding and given after arterial control. Fresh frozen plasma corrects clotting factors, not platelets. Tranexamic acid may help but does not raise the count. Waiting for spontaneous recovery is unrealistic after failed steroids.`,
    },
    {
      id: 'q25',
      question: `A 23-year-old man with infectious mononucleosis and a palpable spleen asks when he can return to playing competitive football. What is the most appropriate advice?`,
      options: [
        `He may return immediately if he feels well`,
        `He should avoid contact sport for at least 3–4 weeks from onset, and longer if the spleen remains enlarged`,
        `He should never play contact sport again`,
        `He may return once the sore throat settles`,
        `He should have an elective splenectomy before returning`,
      ],
      correctAnswer: 1,
      explanation: `Splenic rupture in infectious mononucleosis can occur after trivial trauma, mostly within the first few weeks, while the spleen is enlarged and soft. Avoidance of contact sport for at least 3–4 weeks from onset, extended if the spleen remains enlarged on examination or ultrasound, is the usual advice. Feeling well or resolution of the sore throat does not indicate splenic recovery. Lifelong restriction is unnecessary, and prophylactic splenectomy would expose him to lifelong OPSI risk without justification.`,
    },
  ],
};

export default article;
