import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Splenectomy: Indications, Technique and Post-Splenectomy Care',

  overview: `Splenectomy is one of the operations every general surgeon must be able to perform safely, quickly and, when the situation demands, in the middle of the night on a patient in haemorrhagic shock. It is also an operation whose consequences outlast the hospital admission by decades. The patient who leaves the ward without a spleen carries a lifelong risk of **overwhelming post-splenectomy infection (OPSI)**, a fulminant sepsis that can kill a previously well adult within 24–48 hours of the first symptom. The surgeon who removes a spleen therefore takes on two responsibilities: the operation itself, and the long-term protection of the asplenic patient through vaccination, antibiotic prophylaxis and education.

Over the last four decades the practice of splenic surgery has changed profoundly. The recognition of the spleen's immunological role, first highlighted by King and Shumacker's 1952 report of fulminant sepsis in infants after splenectomy, drove the move towards **splenic conservation**. Today most haemodynamically stable patients with blunt splenic injury are managed without operation, with or without angioembolisation, and children in particular rarely need splenectomy for trauma. Elective splenectomy has moved largely to the **laparoscopic approach**, and medical therapies such as thrombopoietin receptor agonists and rituximab have reduced the number of patients with immune thrombocytopenia who come to surgery. Staging laparotomy with splenectomy for Hodgkin lymphoma, once a routine operation, has disappeared.

In Nigeria and much of West Africa the picture has its own character. Road traffic crashes, motorcycle injuries, falls from heights and assaults make trauma the commonest reason for splenectomy in most teaching hospitals. Massive splenomegaly from **hyperreactive malarial splenomegaly**, haemoglobinopathies, chronic myeloid leukaemia, myelofibrosis, lymphoma and schistosomal portal hypertension is common in clinic, and the surgeon must know which of these patients benefit from splenectomy and which are harmed by it. Asplenic patients in a malaria-endemic country face an additional threat, severe falciparum malaria, and access to the full range of recommended vaccines is not guaranteed. Computed tomography, interventional radiology and round-the-clock blood banking are concentrated in tertiary centres.

This lecture covers the surgical anatomy and physiology of the spleen, the consequences of asplenia, the indications for splenectomy (trauma, haematological disease, hypersplenism, focal splenic lesions and others), the assessment and preparation of the patient, the techniques of open, laparoscopic and partial splenectomy and splenorrhaphy, postoperative care and complications, and the prevention and treatment of OPSI. It closes with special groups and with practical guidance for practice in resource-limited settings.`,

  learningObjectives: [
    'Describe the surgical anatomy of the spleen, its ligaments, blood supply and relations, and explain how these determine the steps of splenectomy and its complications.',
    'Explain the haematological and immunological functions of the spleen and the clinical and laboratory consequences of asplenia and hyposplenism.',
    'List and justify the indications for emergency and elective splenectomy, including the timing of surgery in immune thrombocytopenia, hereditary spherocytosis and sickle cell disease.',
    'Apply the 2018 AAST splenic injury scale and the WSES approach to select non-operative management, angioembolisation or operation for a patient with splenic trauma.',
    'Outline the preoperative preparation of a patient for elective splenectomy, including vaccination, correction of cytopenias and thromboprophylaxis.',
    'Describe the operative steps of open and laparoscopic splenectomy, partial splenectomy and splenorrhaphy, and the methods of locating accessory spleens.',
    'Recognise and manage the early and late complications of splenectomy, including haemorrhage, pancreatic fistula, subphrenic abscess, portal vein thrombosis and thrombocytosis.',
    'Prescribe a complete post-splenectomy prevention plan (vaccines, antibiotic prophylaxis, standby antibiotics, malaria protection, alert card) and manage suspected OPSI as an emergency.',
  ],

  sections: [
    {
      title: 'Definitions and Historical Perspective',
      content: `**Splenectomy** is the surgical removal of the spleen. It may be **total** or **partial** (removal of one or more segments with preservation of the remainder), and it may be performed through a laparotomy (**open splenectomy**), laparoscopically, or by a hand-assisted laparoscopic technique. **Splenorrhaphy** is repair of the injured spleen by suture, haemostatic agents or mesh wrapping, with preservation of the whole organ.

Several related terms are used in this lecture:

- **Asplenia**: absence of the spleen, whether surgical, congenital (as in heterotaxy syndromes) or functional.
- **Hyposplenism (functional asplenia)**: reduced splenic function with a spleen still present. The classic example in our setting is **sickle cell anaemia**, in which repeated infarction leaves a small fibrotic spleen (autosplenectomy) usually by late childhood; other causes include coeliac disease, severe graft-versus-host disease and splenic irradiation.
- **Splenomegaly**: enlargement of the spleen. On ultrasound a length above about 13 cm in an adult is usually taken as enlarged. **Massive splenomegaly** has no universal definition; definitions use a length over 20 cm, a weight over 1,000–1,500 g, or extension into the pelvis or across the midline.
- **Hypersplenism**: a syndrome of splenomegaly with one or more cytopenias, a compensatory hyperplastic marrow, and correction of the cytopenias by splenectomy. It is a functional diagnosis, not a disease.
- **Accessory spleen (splenunculus)**: ectopic normal splenic tissue, congenital in origin.
- **Splenosis**: autotransplantation of splenic tissue onto peritoneal or other surfaces after splenic rupture or fragmentation at surgery.
- **OPSI**: overwhelming post-splenectomy infection, a fulminant bacteraemic sepsis in an asplenic or hyposplenic person.`,
      subsections: [
        {
          title: 'From routine removal to splenic conservation',
          content: `For much of the twentieth century the spleen was regarded as expendable, and splenectomy was the standard response to any splenic injury, including iatrogenic capsular tears during gastric or colonic surgery. King and Shumacker's 1952 description of severe infection in infants after splenectomy for spherocytosis began a change in thinking that accelerated through the 1970s and 1980s, when paediatric surgeons demonstrated that most children with splenic injury could be safely observed.

The modern principles follow from this history:

- Preserve the spleen whenever this is safe, especially in children.
- Never preserve the spleen at the cost of the patient's life: a shocked patient with a bleeding spleen needs splenectomy, not a heroic repair.
- When splenectomy is unavoidable, protect the patient against OPSI for life.
- When splenectomy is elective, choose the least invasive safe approach and prepare the patient (vaccination, correction of cytopenias) in advance.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Spleen',
      content: `The spleen lies in the left hypochondrium beneath the ninth, tenth and eleventh ribs, its long axis along the tenth rib. In the adult it measures roughly 12 cm by 7 cm by 3 cm and weighs about 150 g, though normal weight varies widely. It is not normally palpable; it must enlarge about two to three times before its notched anterior border can be felt below the left costal margin, and it enlarges towards the right iliac fossa because the phrenicocolic ligament blocks its descent vertically.

**Relations**: the diaphragmatic surface lies against the diaphragm, separating it from the left lung base and pleura; the visceral surface bears gastric, renal, colic and pancreatic impressions. The tail of the pancreas reaches the hilum in a large proportion of people, which is the anatomical basis of pancreatic tail injury at splenectomy.`,
      subsections: [
        {
          title: 'Peritoneal ligaments',
          content: `The spleen is invested by peritoneum and held by folds that are avascular in health but carry large collateral veins in portal hypertension and myeloproliferative disease.

| Ligament | Attachment | Contents and surgical significance |
|---|---|---|
| Gastrosplenic | Greater curvature of stomach to hilum | Short gastric and left gastroepiploic vessels; division risks gastric wall injury |
| Splenorenal (lienorenal) | Front of left kidney to hilum | Splenic artery and vein and tail of pancreas; dividing its posterior leaf mobilises the spleen |
| Splenocolic | Splenic flexure to lower pole | Usually avascular; traction on it tears the lower pole capsule during colectomy |
| Splenophrenic | Diaphragm to upper pole | Usually avascular; dense in perisplenitis and after previous inflammation |
| Phrenicocolic | Splenic flexure to diaphragm | Supports the lower pole; not part of the spleen itself |

In the normal spleen the lateral (splenophrenic and splenorenal) attachments can be divided by sharp dissection or even by the fingers, allowing the spleen and the pancreatic tail to be rotated forward and medially into the wound. This medial rotation is the key manoeuvre of open splenectomy.`,
        },
        {
          title: 'Blood supply and segmental anatomy',
          content: `The **splenic artery** arises from the coeliac trunk and runs a tortuous course to the left along the upper border of the pancreas, giving pancreatic branches (including the arteria pancreatica magna), the short gastric arteries and the left gastroepiploic artery. Near the hilum it divides into two or three lobar (superior and inferior, sometimes middle) branches, which divide again into segmental arteries. Two broad patterns are described: a **distributed** pattern, in which many branches enter over most of the medial surface, and a **magistral** (bundled) pattern, in which a short main trunk divides close to the hilum. The magistral pattern makes hilar dissection easier.

Splenic segments are end-arterial, separated by relatively avascular planes running transversely across the organ. This is what makes **partial splenectomy** possible: ligating the segmental vessels produces a visible line of demarcation along which the parenchyma can be divided with little blood loss.

The **splenic vein** runs behind the pancreas, often receives the inferior mesenteric vein (which in others drains into the superior mesenteric vein or the confluence), and joins the superior mesenteric vein behind the neck of the pancreas to form the portal vein. Thrombosis of the splenic vein (for example after pancreatitis) produces **sinistral (left-sided) portal hypertension** with isolated gastric varices, which is cured by splenectomy.`,
        },
        {
          title: 'Accessory spleens',
          content: `Accessory spleens are found in roughly 10–30% of people in autopsy and surgical series. They result from failure of fusion of the splenic primordia in the dorsal mesogastrium. Most lie at the splenic hilum or along the splenic vessels; others are found in the gastrosplenic ligament, the splenocolic ligament, the greater omentum, the tail of the pancreas, the mesentery and, rarely, near the left gonad.

Their importance is practical. When splenectomy is performed for a haematological disease such as **immune thrombocytopenia** or **hereditary spherocytosis**, a missed accessory spleen can hypertrophy and cause relapse. A systematic search is therefore part of every splenectomy for haematological disease. In trauma, accessory spleens are simply left alone, as they may contribute a little residual function.`,
        },
      ],
    },
    {
      title: 'Physiology and the Consequences of Asplenia',
      content: `The spleen is the largest secondary lymphoid organ and a specialised blood filter. Its structure has three functional compartments: the **white pulp** (periarteriolar lymphoid sheaths of T cells and B-cell follicles), the **marginal zone** at the boundary of white and red pulp, rich in specialised B cells and macrophages, and the **red pulp** of cords and sinuses through which blood percolates slowly. Some of the blood flowing through the spleen takes an "open" circulation through the cords and must squeeze through narrow slits in the sinus walls to re-enter the venous system; rigid, abnormal or antibody-coated cells are trapped there.`,
      subsections: [
        {
          title: 'Haematological functions',
          content: `- **Culling**: removal of old, damaged or abnormal red cells (spherocytes, sickled cells, antibody-coated cells).
- **Pitting**: removal of inclusions from red cells without destroying them: Howell–Jolly bodies (nuclear remnants), Heinz bodies (denatured haemoglobin), Pappenheimer bodies (iron granules) and intracellular parasites such as malaria.
- **Reservoir**: the normal spleen holds about one third of the circulating platelet mass, which is why splenectomy produces thrombocytosis and why hypersplenism produces thrombocytopenia.
- **Haemopoiesis**: important in fetal life; in adults it reappears (extramedullary haemopoiesis) in myelofibrosis and severe haemolytic anaemias such as thalassaemia major.
- **Iron recycling**: splenic macrophages recover iron from destroyed red cells.`,
        },
        {
          title: 'Immunological functions',
          content: `- The spleen filters blood-borne bacteria, particularly those that are poorly opsonised.
- **Marginal zone B cells** mount rapid, T-cell-independent IgM responses to **polysaccharide capsular antigens**. This is the central reason why the asplenic patient is vulnerable to encapsulated bacteria: without complement and antibody coating, Streptococcus pneumoniae, Haemophilus influenzae type b and Neisseria meningitidis are inefficiently cleared by the liver.
- The spleen produces opsonins such as **tuftsin** and **properdin** (alternative complement pathway) and is a major site of IgM memory B cells.
- It contributes to control of intra-erythrocytic parasites (**Plasmodium**, **Babesia**), explaining the severity of malaria and babesiosis after splenectomy.`,
        },
        {
          title: 'Laboratory signs of asplenia',
          content: `| Finding | Mechanism | Practical use |
|---|---|---|
| Howell–Jolly bodies | Loss of pitting | Their persistence after splenectomy for ITP or spherocytosis confirms absence of functioning tissue; their absence suggests an accessory spleen |
| Target cells, acanthocytes | Loss of membrane remodelling | Non-specific |
| Pappenheimer and Heinz bodies | Loss of pitting | Seen on special stains |
| Thrombocytosis | Loss of platelet pool | Peaks in the first two to three weeks after surgery |
| Leucocytosis | Loss of sequestration and demargination | A persisting or rising count after the first week suggests sepsis |
| Pitted ("pocked") red cells | Loss of pitting | Research measure of splenic function |

Technetium-99m heat-damaged red cell scintigraphy is the most sensitive test for functioning splenic tissue and is used to look for a missed accessory spleen in relapsed ITP.`,
        },
      ],
    },
    {
      title: 'Indications for Splenectomy',
      content: `Indications fall into emergency and elective groups. In most Nigerian and other low- and middle-income settings trauma is the commonest overall indication; in elective practice in high-income countries **immune thrombocytopenia** has traditionally been the most common, although medical therapy has reduced its frequency. Iatrogenic injury during left upper quadrant surgery remains a preventable cause.

| Category | Indication | Comment |
|---|---|---|
| Trauma | Blunt or penetrating injury in an unstable patient, failed non-operative management, high-grade injury where NOM or embolisation is not available | Commonest emergency indication |
| Iatrogenic | Capsular tear during gastric, colonic, pancreatic or left renal surgery | Repair or haemostatic agents first; splenectomy if this fails |
| Spontaneous rupture | Infectious mononucleosis, malaria, haematological malignancy, amyloid | Pathological spleen ruptures with trivial or no trauma |
| Immune cytopenias | ITP, warm autoimmune haemolytic anaemia, Evans syndrome | After failure of medical therapy |
| Congenital haemolytic anaemias | Hereditary spherocytosis, elliptocytosis with haemolysis, thalassaemia major and intermedia, pyruvate kinase deficiency | Spherocytosis responds best |
| Sickle cell disease | Recurrent acute splenic sequestration, chronic hypersplenism | Mainly children, and adults with HbSC or HbS-beta-thalassaemia |
| Hypersplenism and massive splenomegaly | Myelofibrosis, lymphoma, chronic myeloid leukaemia, Gaucher disease | Symptom relief and cytopenia; higher operative risk |
| Focal lesions | Abscess, non-parasitic and hydatid cysts, primary vascular tumours, isolated metastases, lymphoma | Partial splenectomy or drainage sometimes possible |
| Vascular | Splenic artery aneurysm, sinistral portal hypertension with bleeding gastric varices, splenic infarction with abscess | Endovascular treatment often first line for aneurysm |
| En bloc | Radical gastrectomy for upper gastric cancer invading the hilum, distal pancreatectomy for malignancy, left nephrectomy or colectomy with direct invasion | Routine splenectomy with gastrectomy is no longer advised |
| Other | Wandering spleen with torsion, splenic diagnosis when imaging and biopsy cannot establish it | Rare |

The decision is always a balance between what splenectomy offers and the lifelong risk of OPSI. That balance tilts towards surgery in a bleeding adult and away from it in a stable child.`,
      subsections: [
        {
          title: 'Contraindications and relative cautions',
          content: `- **Hyperreactive malarial splenomegaly**: treat with long-term antimalarial prophylaxis; splenectomy carries a high risk of overwhelming malaria and is rarely justified.
- **Portal hypertension from cirrhosis or schistosomiasis**: splenectomy alone does not lower portal pressure meaningfully, removes a portosystemic collateral bed, and may precipitate portal vein thrombosis. It is considered only as part of a planned devascularisation or shunt operation.
- **Asymptomatic splenomegaly** of any cause.
- **Children under about 5–6 years** except for compelling indications, because the OPSI risk is highest.
- **Hereditary stomatocytosis (xerocytosis)**: splenectomy is contraindicated because it gives little benefit and carries a high risk of severe venous and arterial thrombosis; this is why the diagnosis of a congenital haemolytic anaemia must be secure before referral.
- **Uncorrectable coagulopathy** and medical unfitness in elective cases.`,
        },
      ],
    },
    {
      title: 'Splenic Trauma: Assessment and Classification',
      content: `The spleen is the most frequently injured solid organ in blunt abdominal trauma in most series. Mechanisms include road traffic crashes (car occupants, pedestrians and especially motorcycle riders and passengers), falls, sports injuries and assaults. Penetrating injuries from stabs and gunshots involve the spleen less often and usually come with injuries to the stomach, colon, diaphragm, pancreas or left kidney. A normal spleen in a child is relatively well protected by a pliable rib cage, but an enlarged spleen, from malaria, haemoglobinopathy or infectious mononucleosis, ruptures with trivial force.`,
      subsections: [
        {
          title: 'Clinical features',
          content: `- Left upper quadrant pain and tenderness, often with abdominal wall bruising or lower left rib fractures (ninth to eleventh ribs should raise suspicion).
- **Kehr's sign**: pain referred to the left shoulder tip from diaphragmatic irritation by blood; it may be elicited by tilting the patient head-down.
- **Ballance's sign**: fixed dullness in the left flank with shifting dullness on the right (clotted blood around the spleen); rarely relied upon now.
- Signs of hypovolaemia: tachycardia, narrowed pulse pressure, hypotension, oliguria, altered sensorium. Young adults compensate well and may lose 30% of blood volume before the blood pressure falls.
- **Delayed rupture**: a subcapsular haematoma may rupture days to weeks after injury, typically presenting with sudden collapse. It underlines the need for clear discharge advice.`,
        },
        {
          title: 'Investigations',
          content: `- **Primary survey and resuscitation** according to ATLS principles come first; investigations must not delay surgery in a patient who is not responding to resuscitation.
- **FAST (focused assessment with sonography for trauma)**: detects free fluid in the splenorenal recess and pelvis. A positive FAST in an unstable patient is an indication for laparotomy. FAST does not grade organ injury and may miss small amounts of blood or retroperitoneal injury.
- **Contrast-enhanced CT** with an arterial and portal venous phase is the investigation of choice in the **haemodynamically stable** patient. It grades the injury, shows the volume of haemoperitoneum, detects **contrast blush** (active extravasation) and pseudoaneurysm, and identifies associated injuries.
- **Diagnostic peritoneal lavage** is now rarely used but remains a valid option where neither ultrasound nor CT is available.
- Blood tests: full blood count, grouping and cross-matching, coagulation screen, lactate, base deficit, renal function and, in women of reproductive age, a pregnancy test.`,
        },
        {
          title: 'AAST splenic injury scale (2018)',
          content: `The American Association for the Surgery of Trauma (AAST) Organ Injury Scale was revised in 2018 to incorporate CT vascular findings. Advance one grade for multiple injuries up to grade III.

| Grade | Imaging or operative criteria |
|---|---|
| I | Subcapsular haematoma under 10% of surface area; parenchymal laceration under 1 cm deep; capsular tear |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma over 50% of surface area; ruptured subcapsular or intraparenchymal haematoma 5 cm or more; laceration over 3 cm deep |
| IV | Any vascular injury (pseudoaneurysm, arteriovenous fistula) or active bleeding confined within the splenic capsule; laceration involving segmental or hilar vessels producing over 25% devascularisation |
| V | Shattered spleen; any vascular injury with active bleeding extending beyond the spleen into the peritoneum |

The WSES (World Society of Emergency Surgery, 2017) classification adds the patient's physiology to anatomy:

| WSES class | Severity | AAST grade | Haemodynamics | Usual first-line approach |
|---|---|---|---|---|
| I | Minor | I–II | Stable | Non-operative management |
| II | Moderate | III | Stable | Non-operative management; angioembolisation if blush |
| III | Moderate | IV–V | Stable | Non-operative management with angiography and embolisation where available |
| IV | Severe | I–V | Unstable | Operation |

The point of the scheme is that the decision to operate is driven by physiology far more than by the CT grade: a grade II injury in an unstable patient is a WSES IV injury.`,
        },
      ],
    },
    {
      title: 'Management of Splenic Trauma',
      content: `The management of splenic injury rests on one question: is the patient haemodynamically stable, or responding to resuscitation? The answer selects one of three pathways: non-operative management (NOM), angioembolisation, or operation.

1. Resuscitate according to ATLS principles with early haemorrhage control, permissive hypotension in the bleeding patient without head injury, balanced blood product transfusion and tranexamic acid within three hours of injury.
2. If the patient is **unstable and FAST-positive**, or has peritonitis, or has another indication for laparotomy, go to theatre.
3. If the patient is **stable or a transient responder who stabilises**, obtain a contrast CT.
4. Stable patients with AAST grade I–III injuries without blush are managed non-operatively.
5. Stable patients with a contrast blush, pseudoaneurysm, significant haemoperitoneum or grade IV–V injury are considered for **angioembolisation** where it is available, alongside NOM.
6. Any deterioration during NOM (falling haemoglobin despite transfusion, haemodynamic instability, developing peritonitis) mandates operation; in most settings this means splenectomy.`,
      subsections: [
        {
          title: 'Non-operative management',
          content: `NOM succeeds in most stable adults and in the great majority of children with blunt splenic injury. Its requirements are as important as its indications:

- A haemodynamically stable patient, or one who responds to modest resuscitation.
- No other indication for laparotomy (hollow viscus injury, peritonitis, diaphragmatic rupture).
- A surgeon who can reassess the patient repeatedly, an operating theatre that can be opened at any hour, blood for transfusion and, ideally, a high-dependency bed.

**Protocol in practice**: admission to a monitored bed; serial clinical examination and haemoglobin (for example six-hourly for the first day); bed rest for a short period; nil by mouth until it is clear operation will not be needed; and venous thromboembolism prophylaxis once the haemoglobin is stable, usually within 24–72 hours. Most failures of NOM occur within the first few days, but delayed failures do occur.

Factors associated with failure include higher AAST grade, contrast blush, large haemoperitoneum, older age and the need for transfusion. Older age and associated injuries are not, by themselves, contraindications in modern series, but they lower the threshold for intervention.

On discharge, patients are advised to avoid contact sports and heavy exertion for several weeks. Recommendations differ and are largely opinion-based: a few weeks for low-grade injuries and longer (often two to three months before contact sport) for high-grade injuries; for children the APSA guidance has traditionally used the injury grade plus two, in weeks. They are told to to return immediately if pain, dizziness or collapse occurs. Routine repeat imaging is not needed for low-grade injuries in asymptomatic adults.`,
        },
        {
          title: 'Angioembolisation',
          content: `Splenic artery embolisation increases the success of NOM in high-grade injuries and in patients with active extravasation or pseudoaneurysm.

- **Proximal embolisation** (coils in the main splenic artery beyond the dorsal pancreatic artery) reduces perfusion pressure while collaterals through the short gastric and pancreatic vessels keep the spleen alive.
- **Distal (selective) embolisation** targets the bleeding branch, at the cost of segmental infarction.
- Complications include rebleeding, splenic infarction and abscess, coil migration, contrast nephropathy and access-site problems.
- Most of the spleen's immune function appears to be preserved after embolisation, so these patients are generally not given full asplenia prophylaxis, although practice varies and some centres vaccinate after extensive embolisation.

In many Nigerian hospitals angiography is not available urgently. In that situation a stable patient with a high-grade injury may still be observed carefully, but the threshold for laparotomy must be lower and the patient must not be transferred out of reach of a theatre.`,
        },
        {
          title: 'Operative management of the injured spleen',
          content: `At laparotomy for trauma the priorities are haemorrhage control, contamination control and damage limitation.

- Pack all four quadrants, then explore systematically.
- Mobilise the spleen into the wound by dividing its lateral attachments and rotating it medially with the pancreatic tail. Compress the hilum between finger and thumb to control bleeding while the anaesthetist catches up.
- Decide between **splenectomy** and **splenic salvage**. Splenectomy is the correct choice in the unstable patient, the patient with multiple injuries or coagulopathy, the shattered or hilar-avulsed spleen, and when the surgeon is inexperienced with salvage. Salvage (splenorrhaphy, partial splenectomy, mesh wrap) is reasonable in a stable patient with a limited injury, especially a child.
- Inspect the pancreatic tail, stomach, splenic flexure, diaphragm and left kidney.
- Consider leaving a drain only if the pancreatic tail is injured.

**Splenic autotransplantation**, implanting thin slices of splenic tissue in an omental pocket, has been used after trauma splenectomy. Implants survive and may restore some filtering function, but there is no convincing evidence that they protect against OPSI, so these patients must still receive full asplenia prophylaxis.`,
        },
      ],
    },
    {
      title: 'Haematological Indications',
      content: `Elective splenectomy for blood disease is a team decision between haematologist and surgeon. The surgeon must understand why the operation is being done, what response is expected, and what the haematological preparation should be.`,
      subsections: [
        {
          title: 'Immune thrombocytopenia (ITP)',
          content: `ITP is an autoimmune disorder in which antibody-coated platelets are destroyed, mainly in the spleen, and platelet production is impaired. The spleen is both the major site of destruction and a site of antibody production.

- **First-line therapy** is corticosteroids (prednisolone or pulsed dexamethasone) and, when a rapid rise is needed, intravenous immunoglobulin (IVIG) or anti-D in selected patients.
- **Second-line options** are thrombopoietin receptor agonists (eltrombopag, romiplostim, avatrombopag), rituximab, fostamatinib and splenectomy.
- Splenectomy gives the highest rate of durable remission of any second-line option, with roughly two thirds of patients achieving a long-term response. The American Society of Hematology 2019 guideline suggests delaying splenectomy for **at least a year from diagnosis** where possible, because spontaneous remission can occur, and suggests either TPO receptor agonists or splenectomy for those who need second-line therapy, guided by patient preference.
- In low-resource settings, where TPO receptor agonists and rituximab are expensive or unavailable, splenectomy remains a cost-effective and important option.
- Patients with relapse after splenectomy should be investigated for an **accessory spleen** (Howell–Jolly bodies absent on the film; scintigraphy).

**Perioperative platelet management**: raise the count before surgery with steroids or IVIG (many haematologists aim for 50 ×10⁹/L or more for major surgery). Platelet transfusion is ineffective while the spleen is in circulation and is reserved for bleeding; when needed it is given **after the splenic artery has been ligated or clamped**.`,
        },
        {
          title: 'Hereditary spherocytosis',
          content: `Hereditary spherocytosis is caused by defects in red cell membrane proteins (ankyrin, spectrin, band 3, protein 4.2), producing rigid spherocytes that are trapped and destroyed in the splenic cords. It is the classic disease cured by splenectomy: the membrane defect persists, but haemolysis largely stops.

- Indications: severe disease (transfusion dependence), moderate disease with symptoms, growth failure, poor exercise tolerance or extramedullary haemopoiesis. Mild disease is managed with folic acid and observation.
- **Timing**: delay until after about six years of age where possible, and preferably avoid surgery under three years, because OPSI risk is highest in young children.
- **Partial (near-total) splenectomy** is an option in young children to reduce haemolysis while preserving some immune function; regrowth and recurrent haemolysis may require completion splenectomy later.
- **Gallstones**: pigment stones are common. Ultrasound the gallbladder before splenectomy and perform cholecystectomy at the same operation if stones are present (and symptomatic, or by local policy if asymptomatic).
- Laparoscopic splenectomy is the standard approach.`,
        },
        {
          title: 'Sickle cell disease and thalassaemia',
          content: `**Sickle cell disease** is the commonest serious haemoglobinopathy in Nigeria. In children with HbSS the spleen is often enlarged in infancy and then shrinks through repeated infarction, so most adults with HbSS are functionally asplenic. Splenectomy is considered for:

- **Recurrent acute splenic sequestration crisis (ASSC)**: sudden pooling of blood in the spleen with a rapid fall in haemoglobin, splenic enlargement and hypovolaemic shock, typically in children between about six months and five years. The first episode is treated with urgent transfusion (small aliquots, because sequestered blood returns to the circulation as the spleen shrinks). Recurrence is common, and after a second episode (or after one life-threatening episode in some protocols) splenectomy is usually recommended, often after a period of chronic transfusion to bridge younger children.
- **Chronic hypersplenism** with transfusion requirement.
- **Splenic abscess** and massive infarction.
- In older children and adults with **HbSC** or **HbS-beta-thalassaemia**, the spleen may remain enlarged into adult life, and sequestration or infarction can occur.

**Perioperative care in sickle cell disease** requires a haematologist: preoperative transfusion to a haemoglobin of about 10 g/dL (or exchange transfusion in selected cases), good hydration, warmth, oxygenation, analgesia and early mobilisation to prevent acute chest syndrome.

**Thalassaemia major and intermedia**: splenectomy reduces transfusion requirement in patients with hypersplenism, typically when the annual requirement rises substantially above the expected baseline (Thalassaemia International Federation guidance uses a packed red cell requirement of more than about 200–250 mL/kg per year), and now less often because of better transfusion and chelation practice. Thalassaemia patients carry among the highest risks of OPSI and of **post-splenectomy thrombosis** and pulmonary hypertension, so the indication must be firm.`,
        },
        {
          title: 'Autoimmune haemolysis and malignancy',
          content: `- **Warm autoimmune haemolytic anaemia**: steroids first, rituximab second; splenectomy is a later option with a lower and less durable response than in ITP. Cold agglutinin disease does not respond, because haemolysis is mainly hepatic and intravascular.
- **Myelofibrosis**: splenectomy relieves pain, early satiety and transfusion burden from massive splenomegaly, but carries significant morbidity and mortality (haemorrhage, thrombosis, extreme thrombocytosis, hepatomegaly). JAK inhibitors such as ruxolitinib have reduced the need.
- **Chronic myeloid leukaemia**: tyrosine kinase inhibitors (imatinib is widely available in Nigeria through access programmes) shrink the spleen; splenectomy is rarely indicated.
- **Lymphoma**: splenectomy may be diagnostic and therapeutic in splenic marginal zone lymphoma and in isolated splenic lymphoma when tissue cannot otherwise be obtained.
- **Hairy cell leukaemia**: historically treated by splenectomy; now by purine analogues.`,
        },
      ],
    },
    {
      title: 'Splenomegaly, Hypersplenism and Focal Splenic Disease',
      content: `Massive splenomegaly is a common clinic problem in Nigeria, and the surgeon is often asked whether removing the spleen will help. The answer depends entirely on the cause, so the first task is a diagnosis.

| Cause | Clues | Place of splenectomy |
|---|---|---|
| Hyperreactive malarial splenomegaly | Endemic area, very high IgM, high malaria antibody titres, hepatic sinusoidal lymphocytosis, regression on prophylaxis | Avoid; long-term antimalarial prophylaxis |
| Chronic myeloid leukaemia | Very high white count with left shift, basophilia, BCR-ABL1 | Rarely; tyrosine kinase inhibitors |
| Myelofibrosis | Leucoerythroblastic film, teardrop cells, dry tap | Selected patients for symptoms |
| Lymphoma and chronic lymphocytic leukaemia | Lymphadenopathy, B symptoms, flow cytometry | Diagnostic or for hypersplenism |
| Haemoglobinopathy (HbSC, thalassaemia) | Haemoglobin electrophoresis | For sequestration or hypersplenism |
| Schistosomal or cirrhotic portal hypertension | Varices, periportal fibrosis on ultrasound, ascites | Only within a planned portal hypertension operation |
| Visceral leishmaniasis | Fever, wasting, pancytopenia, endemic exposure | Medical treatment |
| Gaucher disease | Bone pain, Gaucher cells | Enzyme replacement where available |`,
      subsections: [
        {
          title: 'Hyperreactive malarial splenomegaly',
          content: `Hyperreactive malarial splenomegaly (formerly tropical splenomegaly syndrome) is an abnormal, exaggerated immune response to repeated malarial infection, with massive splenomegaly, polyclonal elevation of serum IgM, high malaria antibody titres and hepatic sinusoidal lymphocytosis. Malaria parasites are often scanty or absent on the blood film.

The diagnosis is confirmed by **regression of the spleen and fall in IgM on long-term antimalarial prophylaxis**, which is also the treatment. Splenectomy in these patients has historically carried a high mortality from overwhelming malaria and other infections and is rarely, if ever, justified. A small proportion of patients progress to a lymphoproliferative disorder (splenic lymphoma with villous lymphocytes), so failure to respond to prophylaxis should prompt haematological reassessment.`,
        },
        {
          title: 'Splenic abscess',
          content: `Splenic abscess is uncommon but important. Predisposing conditions include infective endocarditis, sickle cell disease (often Salmonella), immunosuppression including HIV, intravenous drug use, trauma with infarction, and contiguous spread from pancreatic or subphrenic infection. Fungal microabscesses occur in neutropenic patients.

- Presentation: fever, left upper quadrant pain, left pleural effusion, leucocytosis; occasionally rupture.
- Diagnosis: ultrasound or CT.
- Treatment: antibiotics guided by blood cultures, plus **percutaneous drainage** for unilocular abscesses; **splenectomy** for multilocular or multiple abscesses, failure of drainage, or rupture. Always look for and treat the source (echocardiography for endocarditis).`,
        },
        {
          title: 'Cysts, tumours and vascular lesions',
          content: `- **Non-parasitic (epithelial, epidermoid) cysts**: true cysts with an epithelial lining. Symptomatic or large cysts (commonly over 5 cm) are treated by laparoscopic partial splenectomy or wide unroofing (decapsulation) rather than total splenectomy. Aspiration alone recurs.
- **Pseudocysts**: post-traumatic, without lining; most small ones resolve.
- **Hydatid cysts** (Echinococcus granulosus): uncommon in southern Nigeria but reported elsewhere in Africa; treated with albendazole and splenectomy or cyst excision, with precautions against spillage.
- **Tumours**: haemangioma (commonest benign), lymphangioma, hamartoma, littoral cell angioma, angiosarcoma (rare, aggressive, prone to rupture); lymphoma is the commonest malignancy; metastases are rare.
- **Splenic artery aneurysm**: the commonest visceral artery aneurysm, more frequent in women and associated with pregnancy, portal hypertension and fibromuscular dysplasia. Treat if symptomatic, if enlarging, above a size threshold (traditionally 2 cm; the 2020 Society for Vascular Surgery guideline uses 3 cm for asymptomatic true aneurysms), and in any woman who is pregnant or may become pregnant, because rupture in pregnancy carries a very high maternal and fetal mortality. Options are endovascular coiling or stenting, or open ligation with or without splenectomy. **Pseudoaneurysms** (after pancreatitis or trauma) should always be treated.
- **Wandering spleen**: laxity of the suspensory ligaments allows the spleen to move and twist on its pedicle; torsion causes infarction. Treat by splenopexy if the spleen is viable, splenectomy if it is infarcted.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment and Preparation',
      content: `Preparation for elective splenectomy is a checklist exercise, and the most commonly forgotten item is vaccination.

| Domain | Action |
|---|---|
| Diagnosis and indication | Confirm with haematologist; document expected benefit |
| Imaging | Ultrasound or CT for size, accessory spleens, gallstones, portal and splenic vein patency |
| Vaccination | Pneumococcal, Hib, meningococcal ACWY and B, influenza, at least 2 weeks before surgery |
| Blood counts | Raise platelets in ITP (steroids, IVIG); transfuse to target haemoglobin in sickle cell disease |
| Blood bank | Group and cross-match; platelets available (but held until the artery is ligated) |
| Steroid cover | Perioperative hydrocortisone if the patient has been on long-term steroids |
| Thromboprophylaxis | Plan for mechanical and pharmacological prophylaxis, especially with massive spleens or myeloproliferative disease |
| Antibiotic prophylaxis | Single dose at induction (for example a cephalosporin) |
| Consent | Bleeding, conversion to open, pancreatic fistula, infection, thrombosis, lifelong OPSI risk and need for prophylaxis |
| Bowel and stomach | Nasogastric tube after induction to decompress the stomach for access to the short gastrics |`,
      subsections: [
        {
          title: 'Preoperative splenic artery embolisation',
          content: `For very large spleens some centres embolise the splenic artery the day before or on the day of surgery to reduce blood loss and spleen size. Evidence is mixed: it can reduce transfusion requirement in massive splenomegaly but is painful and may cause pancreatitis or abscess if surgery is delayed. In most settings intraoperative early ligation of the splenic artery in the lesser sac achieves the same aim.`,
        },
        {
          title: 'Emergency splenectomy',
          content: `In the emergency setting there is no time for vaccination. The decision to operate is made on physiological grounds; blood and blood products are activated through a massive transfusion protocol where one exists; and asplenia prophylaxis is planned for the postoperative period. Consent should still mention the lifelong infection risk, and if the patient is unconscious, the information must be given to the patient once recovered and recorded.`,
        },
      ],
    },
    {
      title: 'Operative Technique: Open and Laparoscopic',
      content: `Open splenectomy remains the standard in trauma, for very large spleens, in the presence of portal hypertension or dense adhesions, and wherever laparoscopic expertise and equipment are not available.

**Position and incision**: supine, with a sandbag under the left costal margin if desired. A **midline incision** is used in trauma (fast, allows full exploration). For elective surgery a **left subcostal (Kocher-type) incision** gives excellent access to the left upper quadrant; a long midline incision is preferred for massive splenomegaly.`,
      subsections: [
        {
          title: 'Operative steps for a normal-sized spleen',
          content: `1. Explore the abdomen and, in elective cases, search for accessory spleens before the field becomes bloody.
2. Place the right hand over the spleen, retract it medially, and divide the **splenophrenic and splenorenal (lateral) peritoneal attachments** with scissors or diathermy.
3. Develop the plane behind the spleen and pancreatic tail with the fingers, in front of the left kidney and adrenal, and rotate the spleen and tail of pancreas forward and medially into the wound.
4. Place large packs in the left upper quadrant behind the spleen to keep it delivered and to tamponade the raw bed.
5. Divide the **splenocolic ligament** and move the splenic flexure downwards.
6. Divide the **gastrosplenic ligament** with the short gastric vessels between ligatures or with an energy device, staying close to the spleen but clear of the gastric wall. Do not take bites of the stomach.
7. Identify the hilar vessels. Ligate the **artery before the vein** where practicable, so the spleen can autotransfuse and shrink. Ligate the branches close to the spleen, away from the pancreatic tail, using transfixion ligatures on the main trunks.
8. Remove the spleen and inspect it for completeness.
9. Remove the packs and check haemostasis in the bed, the short gastric stumps, the hilum and the diaphragm.
10. Inspect the pancreatic tail; if damaged, repair it and leave a closed drain.
11. Close the abdomen in layers.`,
        },
        {
          title: 'The massive spleen',
          content: `- Use a long midline incision.
- Open the lesser sac through the gastrocolic omentum and **ligate the splenic artery in continuity along the upper border of the pancreas** before mobilisation. This reduces blood loss, allows platelet transfusion to be effective, and shrinks the spleen.
- Expect large collateral veins in the ligaments, particularly in myelofibrosis and portal hypertension; divide them between ligatures.
- Mobilisation of a massive spleen through the lateral attachments may be impossible until the vascular pedicle is controlled anteriorly, so the order of steps is reversed: hilum first, lateral attachments last.
- Handle the capsule gently; tears bleed briskly.
- Consider a drain in the bed in massive splenomegaly or when haemostasis is uncertain.`,
        },
        {
          title: 'Splenorrhaphy and partial splenectomy',
          content: `**Splenorrhaphy** suits a stable patient with an isolated capsular tear or a simple laceration.

- Small capsular tears: pressure, topical haemostatic agents (oxidised cellulose, gelatin sponge, fibrin sealants) and argon beam or diathermy.
- Lacerations: horizontal mattress sutures of absorbable material over pledgets of Teflon, omentum or haemostatic sponge to prevent the sutures cutting through the soft parenchyma.
- Multiple lacerations with an intact hilum: wrapping the spleen in an absorbable mesh bag tightened around the hilum.

**Partial splenectomy** is used for polar injuries, cysts, benign tumours and in children with haemolytic anaemia. The segmental vessels to the part to be removed are ligated at the hilum, the line of demarcation is identified, and the parenchyma is divided along it with an energy device, stapler or finger fracture, controlling the cut surface with sutures and haemostatic agents. At least a quarter to a third of the splenic mass, with a good blood supply, should be preserved to maintain useful immune function.`,
        },
        {
          title: 'Laparoscopic splenectomy: place and benefits',
          content: `Since its first reports in the early 1990s, laparoscopic splenectomy has become the **standard approach for elective splenectomy in normal-sized and moderately enlarged spleens**. Compared with open surgery it offers less pain, shorter hospital stay, fewer wound and pulmonary complications and faster recovery, with comparable haematological outcomes in ITP and spherocytosis. The European Association for Endoscopic Surgery (EAES) guidelines endorse it as the preferred approach for most elective cases.`,
        },
        {
          title: 'The lateral ("hanging spleen") approach',
          content: `1. Position the patient in the **right lateral decubitus** position (or semi-lateral at about 45–60 degrees), with the table flexed to open the space between costal margin and iliac crest. Gravity draws the stomach and colon away and lets the spleen hang from its lateral attachments.
2. Establish pneumoperitoneum and place three or four ports along the left costal margin.
3. Perform a systematic search for accessory spleens (hilum, gastrosplenic ligament, omentum, splenocolic ligament, pancreatic tail) before dissection begins.
4. Mobilise the splenic flexure and divide the splenocolic ligament.
5. Divide the gastrosplenic ligament and short gastric vessels with an energy device.
6. Expose the hilum from the front and behind; identify the pancreatic tail.
7. Divide the hilar vessels with an **endovascular stapler** (vascular load) or by individual clipping and ligation, keeping the lateral attachments intact until this stage so that the spleen stays suspended.
8. Divide the remaining splenophrenic attachments.
9. Place the spleen in a **strong retrieval bag**, morcellate it within the bag with finger or forceps, and extract it through a port site. If histology is required (lymphoma, tumour), extract it intact through a small incision.
10. Check haemostasis at low pneumoperitoneum pressure.`,
        },
        {
          title: 'Splenomegaly and conversion',
          content: `Spleen size is the main determinant of difficulty. Very large spleens (commonly quoted as longer than about 20 cm or heavier than 1,000 g) increase operative time, blood loss and conversion rates. Options include:

- **Hand-assisted laparoscopic splenectomy (HALS)**: a hand port allows retraction and tactile control; the hand incision is used for extraction.
- Preoperative embolisation in selected cases.
- Planned open surgery for massive spleens, especially with portal hypertension.

Common reasons for **conversion** are bleeding that cannot be controlled laparoscopically, poor visibility because of size, and dense adhesions. Conversion is a sound decision, not a failure, and the patient should be consented for it.

Relative contraindications include massive splenomegaly, uncorrected coagulopathy, portal hypertension and severe cardiopulmonary disease that cannot tolerate pneumoperitoneum. Previous upper abdominal surgery is no longer an absolute contraindication.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Complications',
      content: `Routine care after splenectomy includes analgesia, chest physiotherapy and early mobilisation (left lower lobe atelectasis is common), nasogastric decompression only as needed, early oral intake after laparoscopic surgery, monitoring of the full blood count, thromboprophylaxis, and initiation of asplenia prophylaxis before discharge.

The overall complication rate is lower after laparoscopic than after open splenectomy, and higher in trauma, massive splenomegaly, myeloproliferative disease and cirrhosis.`,
      subsections: [
        {
          title: 'Early complications',
          content: `| Complication | Cause and features | Management |
|---|---|---|
| Haemorrhage | Slipped hilar ligature, short gastric vessels, diaphragmatic raw areas, coagulopathy | Resuscitate; return to theatre for significant bleeding |
| Left lower lobe atelectasis and pleural effusion | Upper abdominal incision, diaphragmatic irritation | Physiotherapy, analgesia; drain large effusions |
| Subphrenic abscess or collection | Haematoma, pancreatic leak, contamination | Antibiotics, image-guided drainage |
| Pancreatic fistula | Injury to tail during hilar ligation or stapling | Drain; most close with conservative care; somatostatin analogues of uncertain benefit |
| Gastric injury | Diathermy or ligature too close to greater curvature; necrosis presents late as a leak | Repair; prevention by careful dissection |
| Colonic injury | Splenic flexure dissection | Repair or resection |
| Ileus and gastric dilatation | Handling of stomach | Nasogastric decompression |
| Wound infection, dehiscence, incisional hernia | Open surgery, obesity, steroids | Standard care |

**Postoperative fever** after splenectomy is common and often benign in the first days, but persistent fever must be investigated for subphrenic collection, pancreatic leak, chest infection and line infection before being attributed to the splenectomy itself.`,
        },
        {
          title: 'Thrombocytosis and venous thrombosis',
          content: `The platelet count rises after splenectomy, peaking typically in the first one to three weeks. Very high counts (over 1,000 ×10⁹/L) are seen especially after splenectomy for myeloproliferative disorders and haemolytic anaemias.

- Reactive thrombocytosis in an otherwise normal patient carries a modest thrombotic risk; many units give low-dose aspirin when the count exceeds about 1,000 ×10⁹/L, but practice varies and there is no strong evidence base.
- **Portal and splenic vein thrombosis** occurs after a significant minority of splenectomies, particularly with massive splenomegaly, myeloproliferative neoplasms and haemolytic anaemias, and after laparoscopic surgery (perhaps because it is done for these diseases). It presents with abdominal pain, fever, ileus or raised liver enzymes, or may be silent. Contrast CT or Doppler ultrasound confirms it. Treatment is anticoagulation, which usually achieves recanalisation if started early.
- Long-term, asplenic patients (particularly those with haemolytic anaemias such as thalassaemia and hereditary stomatocytosis) have an increased risk of venous thromboembolism and pulmonary hypertension.`,
        },
        {
          title: 'Late complications',
          content: `- **OPSI** (see the next section).
- **Recurrence of haematological disease** from an accessory spleen or splenosis: look for absence of Howell–Jolly bodies, then scintigraphy; laparoscopic excision of the accessory spleen may restore remission.
- **Incisional hernia** after open surgery.
- **Severe malaria** in endemic areas.
- **Vascular events**: some cohort studies suggest increased long-term cardiovascular and thromboembolic risk after splenectomy.`,
        },
      ],
    },
    {
      title: 'Overwhelming Post-Splenectomy Infection and Prevention',
      content: `OPSI is a fulminant sepsis, usually bacteraemic, in an asplenic or hyposplenic patient. It typically begins with a short prodrome of fever, rigors, myalgia, headache, vomiting or diarrhoea, then progresses within hours to septic shock, **disseminated intravascular coagulation**, purpura fulminans, multi-organ failure and sometimes bilateral adrenal haemorrhage (Waterhouse–Friderichsen syndrome). Mortality is commonly reported at about 50% or higher once the full syndrome develops, and many deaths occur within 24–48 hours of the first symptom.

The lifetime risk of OPSI is low in absolute terms but far higher than in the general population, and it never falls to zero. A meta-analysis by Bisharat and colleagues of post-splenectomy patients reported invasive infection in about 3% and infection-related death in about 1–2% over follow-up, with higher rates in children and in those operated on for haematological disease.`,
      subsections: [
        {
          title: 'Organisms',
          content: `| Organism | Comment |
|---|---|
| Streptococcus pneumoniae | The commonest cause, accounting for the majority of cases |
| Haemophilus influenzae type b | Less common since Hib vaccination |
| Neisseria meningitidis | Important in the African meningitis belt and in outbreaks |
| Capnocytophaga canimorsus | After dog bites; fulminant sepsis |
| Salmonella species | Particularly in sickle cell disease |
| Gram-negative bacilli (E. coli, Klebsiella, Pseudomonas) | Hospital-acquired and in immunosuppression |
| Plasmodium falciparum | Severe, high-parasitaemia malaria |
| Babesia | Tick-borne; rare in Nigeria |`,
        },
        {
          title: 'Risk factors',
          content: `- **Age**: highest in young children, especially under five years.
- **Time since splenectomy**: risk is greatest in the first two to three years, but cases are reported decades later.
- **Indication**: highest after splenectomy for thalassaemia, sickle cell disease and haematological malignancy; lower after trauma and ITP, probably because of underlying immune function and splenosis.
- **Coexisting immunosuppression**: chemotherapy, HIV, steroids, chronic liver or kidney disease.
- **Lack of vaccination, prophylaxis or education**.`,
        },
        {
          title: 'Emergency management of suspected OPSI',
          content: `Any asplenic patient with fever is treated as having OPSI until proven otherwise.

1. Give **parenteral antibiotics immediately**, without waiting for investigations: for example **ceftriaxone 2 g IV** (children 80 mg/kg, maximum 4 g, once daily in severe sepsis, or according to local guidance) or cefotaxime; add vancomycin where penicillin-resistant pneumococci are prevalent or in suspected meningitis, according to local guidelines.
2. Take blood cultures if this causes no delay, and a malaria test (rapid diagnostic test and blood film) in endemic areas; treat malaria in parallel with IV artesunate if positive.
3. Begin sepsis resuscitation: oxygen, IV fluids, lactate, early vasopressors and critical care referral.
4. Manage DIC with blood products as needed; consider hydrocortisone in refractory shock.
5. Patients at home with a standby antibiotic should take it at the first sign of fever and then attend hospital immediately.`,
        },
        {
          title: 'The pillars of prevention',
          content: `Prevention of OPSI rests on four pillars: **vaccination**, **antibiotic prophylaxis**, **education with an alert card**, and **prompt treatment of febrile illness**. In a malaria-endemic country a fifth pillar, **malaria prevention**, is essential. Responsibility for starting all of these lies with the team that removes the spleen.`,
        },
        {
          title: 'Timing of vaccination',
          content: `- **Elective splenectomy**: give vaccines **at least 2 weeks before surgery**, when the spleen can still contribute to the antibody response.
- **Emergency splenectomy**: give vaccines **about 2 weeks after surgery**, when antibody responses are better than in the immediate postoperative period. If the patient may not return, vaccinate before discharge rather than miss the opportunity.
- **Chemotherapy or immunosuppression**: delay until at least three months after completion where possible, with haematology advice.
- Vaccines may be given in people with functional hyposplenism (for example sickle cell disease) on the same schedules.`,
        },
        {
          title: 'Recommended vaccines',
          content: `National schedules differ (UK Green Book, US ACIP, and national programmes), and product availability varies, so local guidance should be checked. A typical adult schedule is:

| Vaccine | Typical adult regimen | Notes |
|---|---|---|
| Pneumococcal conjugate (PCV13, PCV15 or PCV20) | One dose | Give first |
| Pneumococcal polysaccharide (PPSV23) | One dose at least 8 weeks after the conjugate vaccine | Not needed after PCV20 in the US schedule; some schedules (including the UK) have advised repeating it every 5 years |
| Haemophilus influenzae type b | One dose if not previously vaccinated | Product availability varies |
| Meningococcal ACWY conjugate | Two doses about 8 weeks apart in asplenia (US schedule) or one dose (UK) | Boosters every 5 years in the US schedule |
| Meningococcal B | Two doses (product-dependent schedule) | Where available |
| Influenza (inactivated) | Annually | Prevents secondary bacterial pneumonia |

Children follow age-specific schedules; in Nigeria, routine infant immunisation already includes pneumococcal conjugate and Hib-containing pentavalent vaccines, so the record must be checked and gaps filled. Live vaccines are not contraindicated by asplenia alone.`,
        },
        {
          title: 'Antibiotic prophylaxis',
          content: `Recommendations differ between guidelines, and evidence for adults comes mainly from extrapolation of the paediatric sickle cell trial (PROPS) and expert opinion. The British guideline (Davies and colleagues, 2011) recommends:

- Lifelong prophylaxis to be **offered** to asplenic patients at continuing high risk, and patients at lower risk to be counselled so that they can make an informed choice about stopping. High risk includes the first two years after splenectomy, children under 16 years, age over 50, inadequate response to pneumococcal vaccination, a history of previous invasive pneumococcal disease, and underlying haematological malignancy.
- **Phenoxymethylpenicillin (penicillin V)** orally twice daily: 250 mg for adults and children aged 5 years and over; 125 mg for children aged 1–4 years; 62.5 mg for infants under a year (BNF doses). **Amoxicillin** is an alternative.
- **Erythromycin** or another macrolide for penicillin allergy, recognising that pneumococcal macrolide resistance is common.
- A **standby (rescue) course** of antibiotic, such as amoxicillin, at home to start at the first sign of fever while seeking care.

Adherence to daily prophylaxis falls over time, so education must be repeated at each contact.`,
        },
        {
          title: 'Education, alert card and malaria',
          content: `Every patient (or parent) must understand, in plain language, before discharge:

- That fever, rigors or feeling unwell may be the start of a life-threatening infection, and that they must start their standby antibiotic and seek care the **same day**.
- That they should carry an **asplenia alert card** or bracelet and tell every health worker they have no spleen.
- That dog and other animal bites need prompt antibiotic cover (amoxicillin-clavulanate).
- That travel to, or residence in, malaria areas requires **strict mosquito bite avoidance** (insecticide-treated nets, repellents) and **chemoprophylaxis** appropriate to local resistance; and that any fever must be tested for malaria. In Nigeria, where malaria is endemic, this advice applies to daily life, not only to travel.
- That vaccines and boosters must be kept up to date, and that the hospital record and the primary care record must both carry the diagnosis of asplenia.`,
        },
      ],
    },
    {
      title: 'Special Groups and Prognosis',
      content: `Splenectomy decisions and post-splenectomy care differ across age groups and in pregnancy, and the expected outcome depends on the indication.`,
      subsections: [
        {
          title: 'Children',
          content: `- OPSI risk is greatest in young children, so splenic conservation is pursued vigorously.
- Paediatric blunt splenic injury is managed non-operatively in the great majority, guided by physiology rather than CT grade; the American Pediatric Surgical Association guidance supports short bed rest and early discharge for stable children.
- Elective splenectomy is deferred where possible beyond 5–6 years of age.
- Partial splenectomy is valuable in hereditary spherocytosis and selected haemoglobinopathy patients.
- Penicillin prophylaxis continues at least into adolescence (to 16 years in the UK guideline), and in sickle cell disease it is recommended from early infancy regardless of splenectomy.`,
        },
        {
          title: 'Older adults',
          content: `- Older patients are more likely to fail NOM in some series, and tolerate haemorrhage poorly; the threshold for intervention is lower, but age alone is not a contraindication to NOM.
- Comorbidity, anticoagulant and antiplatelet use, and frailty influence both trauma and elective decisions.
- Prophylaxis is particularly recommended in those over 50 years.`,
        },
        {
          title: 'Pregnancy',
          content: `- Splenic trauma in pregnancy is managed on maternal physiological criteria; the best treatment for the fetus is resuscitation of the mother. Left lateral tilt (or manual uterine displacement) after about 20 weeks relieves aortocaval compression.
- CT is not withheld when it is needed for maternal diagnosis.
- **Splenic artery aneurysm rupture** in pregnancy, usually in the third trimester, presents as sudden collapse and carries very high maternal and fetal mortality; it may be mistaken for placental abruption or uterine rupture.
- Elective splenectomy, if unavoidable (for example refractory ITP), is safest in the second trimester, and laparoscopy can be used.
- Inactivated vaccines can be given in pregnancy.`,
        },
        {
          title: 'Prognosis by indication',
          content: `- **Trauma**: mortality is determined mainly by associated injuries and by the delay in controlling haemorrhage. Successful NOM avoids splenectomy in most stable patients.
- **ITP**: about two thirds of patients achieve a durable remission; most relapses occur in the first few years and some are due to accessory spleens.
- **Hereditary spherocytosis**: haemolysis is effectively abolished in almost all patients after total splenectomy, though spherocytes persist on the film.
- **Thalassaemia and myelofibrosis**: symptomatic benefit and reduced transfusion needs, at the cost of higher thrombotic and infective risks.
- **Elective laparoscopic splenectomy** for normal-sized spleens has low mortality in experienced hands; mortality and morbidity rise with massive splenomegaly, malignancy, portal hypertension and emergency surgery.

The long-term outcome for every asplenic patient depends heavily on prevention: vaccination, prophylaxis, education and early treatment of fever.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Much of what is written about splenic surgery assumes 24-hour CT, interventional radiology, blood components and a full vaccine supply. In many Nigerian and other West African hospitals some or all of these are missing. Good practice can still be achieved by adapting the principles.`,
      subsections: [
        {
          title: 'Trauma without CT or angiography',
          content: `- Use clinical assessment, serial examination, serial haematocrit and **bedside ultrasound** (FAST, and repeated ultrasound for the volume of free fluid) to select and monitor patients for NOM.
- Observe stable patients only where a surgeon is present and a theatre and blood are available at any hour. A patient who cannot be monitored safely is safer with an early laparotomy than with "NOM" on a general ward without review.
- Where angiography is not available, the threshold for operation in grade IV–V injuries and in older patients must be lower.
- Blood is often limited: consider **intraoperative autotransfusion** of uncontaminated haemoperitoneum in isolated splenic injury, using a cell saver where available or simple filtered collection systems according to local protocol.
- Splenorrhaphy in a stable patient with a limited injury, particularly a child, preserves function and avoids the long-term costs of prophylaxis.`,
        },
        {
          title: 'Vaccines and long-term follow-up',
          content: `- Conjugate pneumococcal, meningococcal B and some meningococcal ACWY vaccines may be unavailable or expensive outside the routine childhood programme. Give what is available, document what is missing, and complete the schedule when the vaccines can be obtained.
- Vaccination before elective surgery is often the only reliable opportunity, so make it a hard stop on the theatre checklist.
- After emergency splenectomy, vaccinate before discharge if follow-up is uncertain.
- Phenoxymethylpenicillin and amoxicillin are cheap and widely available; prescribe them, explain them, and make sure the patient knows that fever means immediate treatment.
- Malaria prevention (nets and chemoprophylaxis) is as important as bacterial prophylaxis for asplenic patients in Nigeria.
- A handwritten or printed asplenia card in the patient's own language costs almost nothing and may save a life in a distant clinic.`,
        },
        {
          title: 'Avoiding unnecessary splenectomy',
          content: `- Do not remove large spleens of hyperreactive malarial splenomegaly; treat with antimalarial prophylaxis.
- Do not perform splenectomy alone for schistosomal or cirrhotic portal hypertension.
- Treat CML medically.
- Preserve the spleen in iatrogenic capsular tears with pressure and haemostatic agents.
- Remember that most adults with HbSS are already functionally asplenic and need the same prophylaxis and education as surgical patients.`,
        },
      ],
    },
  ],

  keyPoints: [
    'The spleen filters blood, removes abnormal red cells and inclusions, stores about a third of the platelet mass and mounts rapid IgM responses to polysaccharide capsules.',
    'Asplenia predisposes to OPSI, a fulminant sepsis most commonly caused by Streptococcus pneumoniae, with high mortality once established.',
    'Trauma is the commonest indication for splenectomy in Nigerian practice; ITP is the classic elective indication, and hereditary spherocytosis is the disease most reliably cured.',
    'Management of splenic trauma is driven by physiology: unstable patients go to theatre; stable patients get CT and are considered for non-operative management with or without angioembolisation.',
    'The 2018 AAST scale grades splenic injury I–V and places any vascular injury at grade IV or V.',
    'Non-operative management requires a stable patient, no other laparotomy indication, repeated surgical review and theatre available at all times.',
    'In open splenectomy the spleen is mobilised by dividing its lateral attachments and rotating it medially with the pancreatic tail; for a massive spleen, ligate the splenic artery in the lesser sac first.',
    'Laparoscopic splenectomy in the lateral position is the standard for elective normal-sized or moderately enlarged spleens; very large spleens may need hand assistance or open surgery.',
    'A systematic search for accessory spleens is mandatory in splenectomy for haematological disease; a missed accessory spleen causes relapse.',
    'In ITP, give platelets only after the splenic artery is ligated; preoperative steroids or IVIG are used to raise the count.',
    'Major complications include haemorrhage, left basal atelectasis, subphrenic abscess, pancreatic fistula, gastric injury, thrombocytosis and portal or splenic vein thrombosis.',
    'Vaccinate at least 2 weeks before elective splenectomy, or about 2 weeks after emergency splenectomy, against pneumococcus, Hib and meningococcus, plus annual influenza.',
    'Offer penicillin V prophylaxis (at least in the first two years and in children), a standby antibiotic, an alert card, and malaria prevention in endemic areas.',
    'Hyperreactive malarial splenomegaly is treated with antimalarial prophylaxis, not splenectomy.',
  ],

  examTips: [
    'In a trauma vignette, decide stability first: "unstable with positive FAST" means laparotomy, never CT.',
    'Know the 2018 AAST grading thresholds (10% and 50% surface area; 1 cm and 3 cm depth; 5 cm haematoma; vascular injury at grade IV–V).',
    'Remember the vaccine timing rule: at least 2 weeks before elective, about 2 weeks after emergency splenectomy.',
    'Name the encapsulated organisms in order of importance (pneumococcus, Hib, meningococcus) and add Capnocytophaga after dog bites and malaria in endemic areas.',
    'For a relapsed ITP patient after splenectomy with no Howell–Jolly bodies, think accessory spleen and request heat-damaged red cell scintigraphy.',
    'In a viva on hereditary spherocytosis, mention delaying surgery until after about 6 years, partial splenectomy, and checking for gallstones.',
    'Be able to describe the ligaments of the spleen and the contents of the splenorenal ligament (splenic vessels and pancreatic tail).',
    'In Nigerian exam questions, massive splenomegaly with very high IgM in a malaria-endemic area is hyperreactive malarial splenomegaly: the answer is antimalarial prophylaxis.',
  ],

  clinicalPearls: [
    'A left lower rib fracture plus left shoulder pain after a crash is splenic injury until proved otherwise.',
    'A young adult may be normotensive with a third of the blood volume gone; tachycardia and a narrow pulse pressure are the early warnings.',
    'Ligate the splenic artery before the vein: the spleen autotransfuses and shrinks, and platelet transfusion becomes effective in ITP.',
    'Divide short gastric vessels close to the spleen but never take a bite of the stomach; gastric necrosis presents late as a leak.',
    'Keep the lateral attachments intact until the hilum is divided in laparoscopic splenectomy, so the spleen stays hanging and the hilum stays exposed.',
    'Persistent fever and a rising white count beyond the first postoperative week mean a collection or pancreatic leak until imaging shows otherwise.',
    'Absent Howell–Jolly bodies on the film after splenectomy for ITP or spherocytosis means there is still functioning splenic tissue.',
    'Treat every febrile asplenic patient as OPSI: antibiotics in the first minutes, malaria test alongside, investigations afterwards.',
  ],

  commonMistakes: [
    'Sending an unstable trauma patient to CT because "the spleen might be managed non-operatively".',
    'Offering non-operative management on a general ward where nobody reassesses the patient overnight and theatre cannot be opened.',
    'Forgetting vaccination before elective splenectomy, or discharging an emergency splenectomy patient without any vaccination plan.',
    'Transfusing platelets to an ITP patient before the splenic artery is ligated, wasting scarce platelets.',
    'Injuring the pancreatic tail by ligating or stapling hilar vessels far from the spleen.',
    'Skipping the search for accessory spleens in splenectomy for ITP or hereditary spherocytosis.',
    'Performing splenectomy for hyperreactive malarial splenomegaly, or splenectomy alone for portal hypertension.',
    'Attributing persistent postoperative fever to "post-splenectomy fever" without excluding a subphrenic abscess or pancreatic fistula.',
    'Failing to give malaria prevention advice to asplenic patients living in an endemic country.',
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018. Chapter on the spleen.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the spleen.`,
    `Brunicardi FC, editor. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter on the spleen.`,
    `Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Davies JM, Lewis MPN, Wimperis J, et al. Review of guidelines for the prevention and treatment of infection in patients with an absent or dysfunctional spleen. Br J Haematol. 2011;155(3):308–317.`,
    `Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829–3866.`,
    `Provan D, Arnold DM, Bussel JB, et al. Updated international consensus report on the investigation and management of primary immune thrombocytopenia. Blood Adv. 2019;3(22):3780–3817.`,
    `Habermalz B, Sauerland S, Decker G, et al. Laparoscopic splenectomy: the clinical practice guidelines of the European Association for Endoscopic Surgery (EAES). Surg Endosc. 2008;22(4):821–848.`,
    `Bolton-Maggs PHB, Langer JC, Iolascon A, et al. Guidelines for the diagnosis and management of hereditary spherocytosis: 2011 update. Br J Haematol. 2012;156(1):37–49.`,
    `Bisharat N, Omari H, Lavi I, Raz R. Risk of infection and death among post-splenectomy patients. J Infect. 2001;43(3):182–186.`,
    `UK Health Security Agency. Immunisation against infectious disease (the Green Book). Chapter 7: Immunisation of individuals with underlying medical conditions. London: UKHSA; current edition.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old commercial motorcyclist is brought in after a collision. He has left upper quadrant tenderness and fractures of the left 10th and 11th ribs. Pulse is 132/min and blood pressure 80/50 mmHg after 2 L of crystalloid and 2 units of blood; FAST shows free fluid in the splenorenal recess and pelvis. What is the most appropriate next step?`,
      options: [
        `Contrast-enhanced CT of the abdomen to grade the splenic injury`,
        `Splenic angioembolisation`,
        `Immediate laparotomy`,
        `Diagnostic peritoneal lavage to confirm haemoperitoneum`,
        `Admission for non-operative management with serial haemoglobin`,
      ],
      correctAnswer: 2,
      explanation: `This patient is a non-responder to resuscitation with a positive FAST, so he needs immediate laparotomy for haemorrhage control. Sending an unstable patient to CT risks death in the scanner, and CT grade does not change the decision. Angioembolisation is reserved for stable or transiently responding patients with a blush. Diagnostic peritoneal lavage adds nothing once FAST shows blood. Non-operative management requires haemodynamic stability, which he lacks.`,
    },
    {
      id: 'q2',
      question: `A haemodynamically stable 30-year-old woman has CT after a fall. It shows a 4 cm deep splenic laceration with a ruptured subcapsular haematoma and a contained pseudoaneurysm within the splenic capsule, without extravasation into the peritoneum. According to the 2018 AAST splenic injury scale, what grade is this?`,
      options: [
        `Grade IV`,
        `Grade II`,
        `Grade III`,
        `Grade V`,
        `Grade I`,
      ],
      correctAnswer: 0,
      explanation: `The 2018 revision places any splenic vascular injury (pseudoaneurysm or arteriovenous fistula) or active bleeding confined within the capsule at grade IV. The laceration over 3 cm and the ruptured haematoma alone would be grade III, but the vascular injury upgrades it. Grade V requires a shattered spleen or vascular injury with bleeding extending into the peritoneum. Grades I and II describe small haematomas and shallow lacerations.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man is being managed non-operatively for a grade III splenic injury in a district hospital. There is no CT or angiography, and the only surgeon covers two hospitals and is away at night. He is stable on admission. What is the most important consideration in deciding whether to continue non-operative management?`,
      options: [
        `The CT grade of the injury`,
        `The volume of free fluid on the first ultrasound`,
        `Whether he has received tranexamic acid`,
        `His age and sex`,
        `Whether repeated surgical review and an available theatre can be guaranteed`,
      ],
      correctAnswer: 4,
      explanation: `Non-operative management is safe only when the patient can be reassessed repeatedly and taken to theatre at any hour if he deteriorates. Without that, a stable patient with a significant injury is safer with early operation or transfer. Grade and ultrasound volume guide risk but do not replace monitoring capacity. Tranexamic acid is useful but does not make unsupervised observation safe. Age influences risk but is not the deciding factor here.`,
    },
    {
      id: 'q4',
      question: `A 28-year-old woman with chronic ITP has had a platelet count of 8–15 ×10⁹/L for 18 months despite steroids and IVIG; TPO receptor agonists and rituximab are unaffordable. She is scheduled for laparoscopic splenectomy. Regarding platelet support, what is the best plan?`,
      options: [
        `Transfuse platelets to over 100 ×10⁹/L the evening before surgery`,
        `Raise the count with steroids or IVIG; give platelets only after arterial control`,
        `Give platelets at induction of anaesthesia routinely`,
        `Postpone surgery until the platelet count is normal`,
        `Avoid all preoperative therapy because the spleen will be removed`,
      ],
      correctAnswer: 1,
      explanation: `In ITP, transfused platelets are rapidly destroyed while the spleen is in circulation, so preoperative transfusion or transfusion at induction is largely wasted. The count is raised with steroids or IVIG, and platelets are given only for bleeding, ideally after the splenic artery is ligated or clamped. Waiting for a normal count is unrealistic in refractory disease, and omitting preparation increases bleeding risk.`,
    },
    {
      id: 'q5',
      question: `A 4-year-old girl has moderate hereditary spherocytosis with haemoglobin 8.5 g/dL, mild jaundice and normal growth. She needs about one transfusion a year. Her parents request splenectomy now. What is the most appropriate advice?`,
      options: [
        `Total laparoscopic splenectomy now, with cholecystectomy`,
        `Open splenectomy now because laparoscopy is unsafe in children`,
        `Splenectomy is never indicated in hereditary spherocytosis`,
        `Defer surgery until after about 6 years of age and continue folic acid`,
        `Splenic embolisation as definitive treatment`,
      ],
      correctAnswer: 3,
      explanation: `OPSI risk is highest in young children, so guidelines advise deferring splenectomy in hereditary spherocytosis until after about 6 years where possible, with folic acid meanwhile. If surgery is needed earlier, partial splenectomy can reduce haemolysis while preserving immune function. Immediate total splenectomy is not justified in moderate disease. Laparoscopy is the standard approach in children. Splenectomy is effective in hereditary spherocytosis, and embolisation is not a definitive treatment.`,
    },
    {
      id: 'q6',
      question: `A 38-year-old woman from rural Enugu has a spleen palpable 18 cm below the costal margin, recurrent fevers, mild anaemia and a very high serum IgM. Malaria parasites are scanty on the film; bone marrow and white count are unremarkable. What is the most appropriate management?`,
      options: [
        `Long-term antimalarial prophylaxis with monitoring of spleen size and IgM`,
        `Elective open splenectomy after vaccination`,
        `Laparoscopic splenectomy because the spleen is causing anaemia`,
        `Splenic artery embolisation`,
        `Imatinib`,
      ],
      correctAnswer: 0,
      explanation: `Massive splenomegaly with very high IgM in a malaria-endemic area suggests hyperreactive malarial splenomegaly. Treatment and diagnostic confirmation are by long-term antimalarial prophylaxis, which causes regression of the spleen and fall in IgM. Splenectomy, open or laparoscopic, carries a high risk of overwhelming malaria and infection and is rarely justified. Embolisation has no role. Imatinib treats chronic myeloid leukaemia, which is unlikely with a normal white count.`,
    },
    {
      id: 'q7',
      question: `During open splenectomy for a massive spleen (28 cm) in a patient with myelofibrosis, the lateral attachments cannot be reached safely and large collateral veins are present. What is the most appropriate step before attempting mobilisation?`,
      options: [
        `Divide the splenophrenic ligament blindly by finger dissection`,
        `Convert to a left thoracoabdominal incision immediately`,
        `Open the lesser sac and ligate the splenic artery along the upper border of the pancreas`,
        `Ligate the splenic vein first at the hilum`,
        `Abandon the operation and close`,
      ],
      correctAnswer: 2,
      explanation: `In massive splenomegaly, early ligation of the splenic artery in continuity through the lesser sac reduces blood loss, shrinks the spleen by autotransfusion and makes subsequent mobilisation safer. Blind finger dissection of the lateral attachments around a massive vascular spleen risks catastrophic haemorrhage. Ligating the vein before the artery engorges the spleen. A thoracoabdominal incision is rarely necessary, and abandoning the operation is not justified when anterior control is possible.`,
    },
    {
      id: 'q8',
      question: `Five days after open splenectomy for trauma, a 32-year-old man has drain output of 300 mL/day of clear fluid, left upper quadrant discomfort and a temperature of 38.2 °C. Drain fluid amylase is several times the serum value. What is the most likely cause?`,
      options: [
        `Gastric perforation from short gastric ligation`,
        `Overwhelming post-splenectomy infection`,
        `Colonic injury at the splenic flexure`,
        `Chylous leak from the thoracic duct`,
        `Pancreatic fistula from injury to the tail of the pancreas`,
      ],
      correctAnswer: 4,
      explanation: `Clear drain fluid with an amylase several times the serum level after splenectomy indicates a pancreatic fistula, usually from injury to the pancreatic tail during hilar ligation or stapling. Most close with drainage and conservative care. Gastric perforation would produce bile-stained or food-stained fluid and peritonitis. OPSI is a fulminant systemic sepsis, not a localised leak. Colonic injury gives faeculent fluid, and thoracic duct leaks are chylous and rich in triglycerides.`,
    },
    {
      id: 'q9',
      question: `A 22-year-old man underwent emergency splenectomy for a shattered spleen yesterday. He lives far away and has missed clinic appointments in the past. When should his pneumococcal, Hib and meningococcal vaccines ideally be given?`,
      options: [
        `In the anaesthetic room before the next operation`,
        `Only if he develops an infection`,
        `Six months after surgery`,
        `About 2 weeks after surgery, or before discharge if follow-up is unlikely`,
        `On the first postoperative day in all cases`,
      ],
      correctAnswer: 3,
      explanation: `After emergency splenectomy, vaccines are ideally given about 2 weeks after surgery when antibody responses are better. If the patient is unlikely to return, vaccination before discharge is preferred to missing it altogether. Waiting six months leaves him unprotected during the period of highest risk. Vaccinating only after infection defeats the purpose. Routine vaccination on the first day is not the ideal timing, though it is not harmful if no other opportunity exists.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man who had splenectomy for trauma 3 years ago presents with fever and rigors that began 6 hours ago. He is now confused, with blood pressure 85/50 mmHg and a purpuric rash. What is the most appropriate immediate action?`,
      options: [
        `Arrange CT of the abdomen to look for a collection`,
        `Immediate intravenous ceftriaxone with sepsis resuscitation`,
        `Give oral amoxicillin and review in 24 hours`,
        `Wait for blood culture results before choosing an antibiotic`,
        `Give intravenous artesunate alone`,
      ],
      correctAnswer: 1,
      explanation: `This is overwhelming post-splenectomy infection until proven otherwise, with shock and purpura suggesting pneumococcal or meningococcal sepsis and DIC. Parenteral antibiotics must be given immediately, alongside resuscitation; cultures and a malaria test are taken without delaying treatment. Imaging for a collection is not relevant years after surgery. Oral antibiotics and waiting for cultures waste the hours that determine survival. Artesunate alone would miss bacterial sepsis, although malaria is treated in parallel if positive.`,
    },
    {
      id: 'q11',
      question: `A 33-year-old teacher who had splenectomy for trauma 2 years ago, and who never completed her vaccinations, develops rigors and is in septic shock within 12 hours. She has had no animal bites and no travel. Blood cultures are taken. Which organism is most likely to grow?`,
      options: [
        `Neisseria meningitidis`,
        `Streptococcus pneumoniae`,
        `Haemophilus influenzae type b`,
        `Capnocytophaga canimorsus`,
        `Staphylococcus aureus`,
      ],
      correctAnswer: 1,
      explanation: `Streptococcus pneumoniae causes the majority of OPSI cases because asplenic patients cannot mount the rapid marginal zone IgM response needed to clear poorly opsonised encapsulated bacteria. Haemophilus influenzae type b and Neisseria meningitidis are the other classic encapsulated organisms but are less frequent, especially where Hib vaccination is routine. Capnocytophaga causes fulminant sepsis after dog bites but is rare. Staphylococcus aureus is not characteristic of asplenia.`,
    },
    {
      id: 'q12',
      question: `A 26-year-old woman had laparoscopic splenectomy for ITP 4 years ago with a good response. Her platelet count has now fallen to 20 ×10⁹/L. Her blood film shows no Howell–Jolly bodies. What is the most appropriate investigation?`,
      options: [
        `Bone marrow biopsy`,
        `Contrast CT of the chest`,
        `Upper gastrointestinal endoscopy`,
        `Anti-platelet antibody assay`,
        `Technetium-99m heat-damaged red cell scintigraphy`,
      ],
      correctAnswer: 4,
      explanation: `Relapse of ITP after splenectomy with absent Howell–Jolly bodies indicates functioning splenic tissue, most often a missed accessory spleen or splenosis. Heat-damaged red cell scintigraphy is the most sensitive test to locate it, and laparoscopic excision may restore remission. Bone marrow biopsy is used for atypical features, not to find splenic tissue. Antibody assays do not localise anything, and chest CT and endoscopy have no role here.`,
    },
    {
      id: 'q13',
      question: `During open splenectomy, the surgeon ligates the hilar vessels well away from the spleen instead of on its surface. Which structure is most at risk?`,
      options: [
        `Tail of the pancreas`,
        `Left adrenal vein`,
        `Left ureter`,
        `Inferior mesenteric artery`,
        `Left gastric artery`,
      ],
      correctAnswer: 0,
      explanation: `The tail of the pancreas lies within the splenorenal ligament and often reaches the splenic hilum, so ligation or stapling of hilar vessels away from the spleen risks pancreatic injury and fistula. The safe practice is to divide the branches close to the spleen. The left adrenal vein drains into the left renal vein posteriorly and is rarely at risk. The ureter, inferior mesenteric artery and left gastric artery lie outside the operative field of the hilum.`,
    },
    {
      id: 'q14',
      question: `A 3-year-old boy with HbSS is brought in pale and lethargic. His haemoglobin has fallen from a baseline of 8 g/dL to 3.5 g/dL, the spleen is palpable 10 cm below the costal margin, and he is tachycardic with cool peripheries. This is his second similar episode. After resuscitation, what is the most appropriate long-term plan?`,
      options: [
        `No further action, because sequestration does not recur`,
        `Immediate emergency splenectomy before any transfusion`,
        `Splenic embolisation`,
        `Elective splenectomy, with a period of chronic transfusion as a bridge if needed, plus vaccination and penicillin prophylaxis`,
        `Long-term antimalarial prophylaxis alone`,
      ],
      correctAnswer: 3,
      explanation: `This is recurrent acute splenic sequestration crisis. The acute episode is treated with careful transfusion, not emergency splenectomy. Because recurrence is common and potentially fatal, splenectomy is generally recommended after a second episode, sometimes bridged by chronic transfusion in young children, with vaccination and penicillin prophylaxis. Sequestration does recur, so doing nothing is unsafe. Embolisation is not standard, and antimalarial prophylaxis alone does not prevent sequestration.`,
    },
    {
      id: 'q15',
      question: `A 45-year-old man is planned for laparoscopic splenectomy for refractory ITP. Which step is most important to perform before hilar dissection to reduce the risk of later relapse?`,
      options: [
        `Place a drain in the splenic bed`,
        `Perform a cholecystectomy`,
        `Systematically search for accessory spleens`,
        `Ligate the splenic vein before the artery`,
        `Insert a urinary catheter`,
      ],
      correctAnswer: 2,
      explanation: `A missed accessory spleen is a recognised cause of relapse after splenectomy for ITP or spherocytosis. The search is best done early, before bleeding stains the tissues, at the hilum, gastrosplenic and splenocolic ligaments, omentum and pancreatic tail. Routine drainage does not prevent relapse. Cholecystectomy is relevant for gallstones in haemolytic disease, not ITP. Ligating the vein first engorges the spleen, and catheterisation has no bearing on relapse.`,
    },
    {
      id: 'q16',
      question: `A 31-year-old woman, 30 weeks pregnant, collapses at home with sudden left upper quadrant pain and shock. Ultrasound shows a large haemoperitoneum and a viable fetus; there is no history of trauma or vaginal bleeding. Which diagnosis must be considered urgently?`,
      options: [
        `Hyperreactive malarial splenomegaly`,
        `Acute pancreatitis`,
        `Wandering spleen without torsion`,
        `Splenic abscess`,
        `Ruptured splenic artery aneurysm`,
      ],
      correctAnswer: 4,
      explanation: `Spontaneous rupture of a splenic artery aneurysm is a classic cause of sudden haemoperitoneum and shock in the third trimester and carries very high maternal and fetal mortality. It can be mistaken for abruption or uterine rupture. Immediate resuscitation and laparotomy are required. Pancreatitis and splenic abscess do not cause sudden massive haemoperitoneum. Hyperreactive malarial splenomegaly and a wandering spleen without torsion would not explain the presentation.`,
    },
    {
      id: 'q17',
      question: `Ten days after laparoscopic splenectomy for thalassaemia intermedia, a 25-year-old man has fever, abdominal pain and ileus. His platelet count is 1,250 ×10⁹/L. Which complication is most likely, and what is the confirming investigation?`,
      options: [
        `Pancreatic fistula; drain fluid amylase`,
        `Portal or splenic vein thrombosis; contrast CT or Doppler ultrasound`,
        `Subphrenic abscess; chest radiograph`,
        `Overwhelming post-splenectomy infection; blood film`,
        `Incisional hernia; abdominal ultrasound`,
      ],
      correctAnswer: 1,
      explanation: `Portal and splenic vein thrombosis is a recognised complication after splenectomy, especially with haemolytic anaemias such as thalassaemia, myeloproliferative disease and marked thrombocytosis. Fever, pain and ileus in this context should prompt contrast CT or Doppler ultrasound, and early anticoagulation usually achieves recanalisation. A pancreatic fistula needs a drain to measure amylase. A chest radiograph cannot confirm a subphrenic abscess. OPSI is not diagnosed on a blood film, and incisional hernia does not cause fever.`,
    },
    {
      id: 'q18',
      question: `A 29-year-old woman is due to have elective laparoscopic splenectomy for hereditary spherocytosis in 3 weeks. Ultrasound shows multiple gallstones; she has had two episodes of biliary colic. What is the best plan?`,
      options: [
        `Splenectomy alone; gallstones will dissolve once haemolysis stops`,
        `Cholecystectomy first, splenectomy 6 months later`,
        `Vaccinate now and perform cholecystectomy at the same operation as splenectomy`,
        `Ursodeoxycholic acid and splenectomy`,
        `ERCP before splenectomy`,
      ],
      correctAnswer: 2,
      explanation: `Pigment gallstones are common in hereditary spherocytosis. Symptomatic stones should be removed at the same operation as splenectomy, which is feasible laparoscopically. Vaccination should be completed at least 2 weeks before surgery, so starting now is timely. Established pigment stones do not dissolve after haemolysis stops, and ursodeoxycholic acid does not dissolve pigment stones. Staging the operations adds risk without benefit, and ERCP is only indicated for bile duct stones.`,
    },
    {
      id: 'q19',
      question: `A 55-year-old man who had splenectomy for trauma 18 months ago asks whether he should still take phenoxymethylpenicillin. He has no other medical problems. According to British guidance, what is the best response?`,
      options: [
        `Continue it, because prophylaxis is particularly recommended in the first 2 years and should be offered lifelong`,
        `Stop it, because prophylaxis is only for children`,
        `Stop it, because trauma splenectomy carries no infection risk`,
        `Change to daily ciprofloxacin`,
        `Replace it with monthly benzathine penicillin injections for 6 months only`,
      ],
      correctAnswer: 0,
      explanation: `British guidance recommends that lifelong antibiotic prophylaxis be offered to asplenic patients and particularly recommends it in the first two years after splenectomy and in those over 50, both of which apply here. Prophylaxis is not limited to children. Trauma patients have a lower but real OPSI risk. Ciprofloxacin is not appropriate prophylaxis against pneumococcus, and a fixed six-month course of benzathine penicillin is not the recommended regimen.`,
    },
    {
      id: 'q20',
      question: `A 9-year-old boy is stable after a fall from a mango tree. CT shows an isolated grade III splenic injury with no contrast blush. His haemoglobin is stable on repeat testing. What is the most appropriate management?`,
      options: [
        `Laparotomy and splenectomy`,
        `Laparoscopic splenectomy`,
        `Angioembolisation`,
        `Non-operative management with monitoring, followed by activity restriction after discharge`,
        `Partial splenectomy`,
      ],
      correctAnswer: 3,
      explanation: `Most stable children with blunt splenic injury, including grade III injuries, are managed non-operatively with high success rates, guided by physiology rather than CT grade. Activity restriction follows discharge. Operative removal, open or laparoscopic, sacrifices the spleen and exposes the child to lifelong OPSI risk without need. Angioembolisation is rarely needed in children and is reserved for selected patients with ongoing bleeding. Partial splenectomy is an operation he does not need.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old man with schistosomal periportal fibrosis has splenomegaly, platelets of 70 ×10⁹/L and previously banded oesophageal varices. He asks for splenectomy to "cure" his low platelets. What is the most appropriate response?`,
      options: [
        `Laparoscopic splenectomy alone is the treatment of choice`,
        `Splenectomy alone lowers portal pressure and prevents variceal bleeding`,
        `Splenic embolisation alone is curative`,
        `Advise against isolated splenectomy and continue endoscopic and medical therapy`,
        `Splenectomy is indicated whenever platelets are under 100 ×10⁹/L`,
      ],
      correctAnswer: 3,
      explanation: `In portal hypertension, splenectomy alone does not meaningfully lower portal pressure, removes a portosystemic collateral bed and increases the risk of portal vein thrombosis, so it is not recommended in isolation. Mild thrombocytopenia from hypersplenism rarely needs treatment. Where operation is required, splenectomy forms part of a devascularisation or shunt procedure, with endoscopic variceal therapy and beta-blockade as the mainstay. Embolisation is not curative, and a platelet threshold alone is not an indication.`,
    },
    {
      id: 'q22',
      question: `During laparoscopic splenectomy in the right lateral decubitus position, why are the lateral (splenophrenic and splenorenal) attachments usually left intact until after the hilum is divided?`,
      options: [
        `They contain the short gastric vessels`,
        `They carry the main blood supply of the pancreatic tail`,
        `They keep the spleen suspended so that gravity exposes the hilum`,
        `Dividing them first causes pneumothorax`,
        `They contain accessory spleens that must be preserved`,
      ],
      correctAnswer: 2,
      explanation: `In the "hanging spleen" technique, gravity and the intact lateral attachments hold the spleen up and out, keeping the hilum on stretch and exposed for safe stapling. Dividing them early lets the spleen fall and obscure the hilum. The short gastric vessels run in the gastrosplenic ligament, not the lateral attachments. The pancreatic tail is supplied by splenic artery branches. Pneumothorax is not the reason, and accessory spleens are removed in haematological cases.`,
    },
    {
      id: 'q23',
      question: `A 45-year-old woman, who had splenectomy for ITP 5 years ago, is bitten on the hand by her dog. The wound is small and clean. What is the most appropriate management in addition to wound care?`,
      options: [
        `Observation only, because the wound is small`,
        `Topical antibiotic ointment only`,
        `Tetanus booster only`,
        `Oral ciprofloxacin`,
        `Prompt oral amoxicillin-clavulanate, with advice to seek urgent care for any fever`,
      ],
      correctAnswer: 4,
      explanation: `Asplenic patients bitten by dogs are at risk of fulminant Capnocytophaga canimorsus sepsis, so prompt antibiotic cover with amoxicillin-clavulanate is recommended even for minor bites, along with tetanus status review and urgent advice about fever. Observation alone or topical antibiotics do not cover this risk. Tetanus prophylaxis is necessary but not sufficient. Ciprofloxacin alone has poor activity against Capnocytophaga and other oral flora from dog bites.`,
    },
    {
      id: 'q24',
      question: `An adult is due for elective splenectomy and has never received pneumococcal vaccines. Using a schedule that includes the 23-valent polysaccharide vaccine, how should the pneumococcal vaccines be sequenced?`,
      options: [
        `Conjugate vaccine first, then PPSV23 at least 8 weeks later`,
        `PPSV23 first, then conjugate vaccine 1 week later`,
        `Both vaccines on the same day in the same arm`,
        `PPSV23 only, repeated monthly`,
        `Conjugate vaccine only, after surgery`,
      ],
      correctAnswer: 0,
      explanation: `The conjugate vaccine is given first because it primes a T-cell-dependent memory response; the polysaccharide vaccine follows at least 8 weeks later to broaden serotype coverage. Giving PPSV23 first can blunt the response to the conjugate vaccine. Same-day co-administration of the two pneumococcal vaccines is not recommended. Monthly PPSV23 is incorrect, and delaying all vaccination until after an elective operation loses the best opportunity for a response.`,
    },
    {
      id: 'q25',
      question: `On the third day after laparoscopic splenectomy, a 38-year-old woman has a temperature of 37.9 °C, reduced breath sounds and dullness at the left base, and mild left shoulder pain. Abdominal examination is unremarkable. What is the most likely explanation?`,
      options: [
        `Pancreatic fistula`,
        `Left lower lobe atelectasis with a small reactive pleural effusion`,
        `Overwhelming post-splenectomy infection`,
        `Gastric perforation`,
        `Portal vein thrombosis`,
      ],
      correctAnswer: 1,
      explanation: `Left lower lobe atelectasis and a small reactive pleural effusion are the commonest early complications after splenectomy, from diaphragmatic irritation and splinting. They cause low-grade fever and basal signs, and respond to physiotherapy and analgesia. A pancreatic fistula and portal vein thrombosis usually cause abdominal pain, ileus or drain changes. OPSI is fulminant, not a low-grade fever with chest signs. Gastric perforation produces peritonitis, which is absent here.`,
    },
  ],
};

export default article;
