import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Abdominal Wall Reconstruction: Hernia, Open Abdomen and Soft Tissue Defects',
  overview: `The abdominal wall is a dynamic, layered, musculoaponeurotic envelope that contains the viscera, supports respiration, coughing, defaecation, micturition and parturition, stabilises the trunk with the spine, and gives the body much of its visible contour. When it fails, whether because a laparotomy wound has given way, a necrotising infection has destroyed it, a tumour has been resected with it, a high-energy injury has avulsed it, or a damage-control laparotomy has left the abdomen open, the patient loses more than a covering. They may lose domain for their viscera, lose core stability and posture, acquire a chronic wound or an enteroatmospheric fistula, and suffer pain, shame and social withdrawal. Abdominal wall reconstruction (AWR) is the discipline that restores this envelope, and it sits at the junction of general, hernia, trauma and plastic surgery.

The modern approach rests on a few ideas that the fellowship candidate must be able to explain from first principles. First, the defect must be characterised precisely: its location, width, length, the layers missing, the quality of the overlying skin, the presence of contamination, the volume of the hernia relative to the abdominal cavity, and the condition of the patient. Second, the patient must be optimised before an elective operation, because obesity, smoking, diabetes, malnutrition and active infection are the main drivers of wound failure and recurrence. Third, the midline should be restored wherever possible so that the rectus muscles work again as a functional unit, using myofascial release techniques (component separation) when primary approximation is impossible without tension. Fourth, the repair should usually be reinforced with mesh placed in a well-vascularised plane with generous overlap, and the choice of mesh and plane should be dictated by the degree of contamination. Fifth, the soft tissue cover must be healthy and well vascularised, and when it is not, it must be replaced with grafts or flaps. Finally, in the contaminated or septic abdomen, reconstruction is often staged: control sepsis and protect the viscera first, accept a planned ventral hernia, and return for definitive reconstruction when the patient and the tissues are ready.

This lecture is written for senior residents in plastic surgery preparing for the Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It covers definitions, epidemiology, surgical anatomy with the vascular zones and nerve courses that make component separation safe, the physiology of the abdominal wall and of raised intra-abdominal pressure, the classification systems examiners expect you to know (European Hernia Society, Ventral Hernia Working Group, CDC wound class, loss of domain ratios and the open abdomen classification), clinical and radiological assessment, optimisation, mesh science, the anterior and posterior component separation operations step by step, management of the open abdomen and the contaminated field, flap reconstruction for full-thickness defects, complications, prognosis, special groups and the realities of practice in a resource-limited Nigerian teaching hospital.`,
  learningObjectives: [
    'Describe the layered anatomy, vascular zones and segmental innervation of the anterolateral abdominal wall and explain how they make anterior and posterior component separation safe',
    'Classify abdominal wall defects and hernias using the European Hernia Society, Ventral Hernia Working Group and CDC wound classification systems, and calculate loss of domain from CT volumetry',
    'Plan an evidence-based optimisation programme for elective complex abdominal wall reconstruction, including smoking cessation, glycaemic control, weight reduction, nutrition and preoperative chemical or pneumatic expansion',
    'Compare mesh materials and mesh positions and select an appropriate mesh and plane for clean, clean-contaminated and contaminated fields',
    'Describe the operative steps, advancement and complications of anterior component separation, perforator-sparing variants, Rives–Stoppa retromuscular repair and transversus abdominis release',
    'Manage the open abdomen and abdominal compartment syndrome, including temporary abdominal closure, staged closure and the planned ventral hernia pathway',
    'Select local, regional pedicled and free flaps for full-thickness and soft tissue abdominal wall defects, including those after necrotising infection, tumour resection and trauma',
    'Recognise and manage early and late complications of abdominal wall reconstruction, and adapt reconstruction to children, pregnancy, the elderly and resource-limited settings'
  ],
  sections: [
    {
      title: 'Definitions and Scope',
      content: `Abdominal wall reconstruction is the restoration of the structural, functional and cosmetic integrity of the anterolateral abdominal wall after loss or failure of one or more of its layers. It ranges from the repair of a large incisional hernia with intact skin, through closure of an open abdomen, to replacement of a full-thickness defect involving skin, fat, muscle, fascia and peritoneum.

A small number of terms recur in examinations and should be used precisely.

| Term | Definition |
|---|---|
| Ventral hernia | Protrusion through a defect in the anterior or lateral abdominal wall, excluding the groin |
| Primary ventral hernia | Hernia without previous incision: umbilical, epigastric, Spigelian, lumbar |
| Incisional hernia | Any abdominal wall gap, with or without a bulge, in the area of a postoperative scar, perceptible on examination or imaging |
| Complex abdominal wall defect | Large, recurrent, contaminated, lateral or loss-of-domain defect, or one with poor soft tissue, fistula or previous mesh infection |
| Loss of domain | A hernia so large that the viscera have lived outside the abdominal cavity long enough for the cavity to lose capacity to accept them |
| Open abdomen | The abdomen deliberately left open after laparotomy, with a temporary abdominal closure |
| Planned ventral hernia | A deliberate staged state in which viscera are covered by graft over granulation or absorbable mesh, with definitive repair postponed |
| Component separation | Release of one or more layers of the lateral abdominal wall to allow medial advancement of the rectus myofascial unit |

The definition of incisional hernia used here follows the European Hernia Society (EHS), which deliberately includes a fascial gap seen only on imaging. This matters because clinical examination misses a significant proportion of incisional hernias in obese patients, and trials of wound closure techniques now use ultrasound or CT to detect them.

### Goals of reconstruction

1. Protect and contain the viscera and eliminate the hernia.
2. Restore the linea alba so that the rectus muscles function as a dynamic, innervated unit.
3. Provide durable, well-vascularised soft tissue cover.
4. Minimise recurrence, surgical site occurrence and mesh infection.
5. Restore contour and quality of life, including the ability to work.

The plastic surgeon contributes most where the soft tissue cover is inadequate, where there is a full-thickness defect, where tissue planes must be developed while preserving perforators, and where the abdomen must be reconstructed in combination with panniculectomy or a flap. In many Nigerian centres the plastic surgery unit is consulted for necrotising soft tissue infection of the abdominal wall, burst abdomen with wound sepsis, post-caesarean wound breakdown and large recurrent incisional hernias, often in combination with general surgery colleagues.`
    },
    {
      title: 'Epidemiology and Aetiology',
      content: `Incisional hernia is the commonest long-term complication of abdominal surgery. Prospective series with imaging follow-up report incidences after midline laparotomy of the order of 10–20%, and considerably higher in high-risk groups such as patients with abdominal aortic aneurysm or obesity. The landmark trials of closure technique illustrate the scale: in the STITCH trial the one-year incisional hernia rate after large-bite closure was about one in five, and in the PRIMA trial the rate after primary suture alone in high-risk patients (abdominal aortic aneurysm or BMI of 27 kg/m2 or more) was about 30% at two years, against roughly 13% with prophylactic onlay mesh and 18% with sublay mesh. Most incisional hernias appear in the first two to three years after operation, but they continue to appear for many years afterwards.

Recurrence after repair is equally important. The randomised trial of Luijendijk and colleagues, with long-term follow-up reported by Burger and colleagues, showed that suture repair of incisional hernia carries a ten-year cumulative recurrence of over 60%, roughly double that of mesh repair. This single body of evidence is the reason that mesh reinforcement is now standard for all but the smallest incisional hernias.

### Nigerian and West African context

Robust population-based data on incisional hernia in Nigeria are lacking, and the candidate should not quote invented figures. What is well recognised in published West African hospital series and in daily practice is the following.

- Incisional hernia after caesarean section, myomectomy and emergency laparotomy for typhoid perforation, trauma or obstructed bowel forms a large part of the workload.
- Burst abdomen and surgical site infection after emergency laparotomy are common, because many operations are performed late, in septic, anaemic and malnourished patients.
- Umbilical hernia is very common in African children, and most close spontaneously.
- Necrotising soft tissue infection of the abdominal wall and perineum, and wound dehiscence after obstetric surgery, are regular referrals to plastic surgery.
- Presentation is often late, with giant hernias, skin ulceration, incarceration or loss of domain, partly because of cost, fear of surgery and the use of traditional remedies.

### Aetiology of abdominal wall defects

| Category | Examples |
|---|---|
| Iatrogenic | Incisional hernia, burst abdomen, open abdomen after damage-control surgery, stoma-related parastomal hernia, mesh infection with explantation |
| Infective | Necrotising fasciitis, Fournier gangrene extending to the abdominal wall, synergistic gangrene, infected laparotomy wounds |
| Traumatic | Gunshot and blast injury, degloving, traumatic abdominal wall hernia from blunt shearing (handlebar injury) |
| Oncological | Desmoid tumour, dermatofibrosarcoma protuberans, soft tissue sarcoma, locally advanced skin cancer, recurrent colorectal or ovarian cancer invading the wall |
| Congenital | Gastroschisis, exomphalos (omphalocele), prune belly syndrome, bladder exstrophy, umbilical hernia |
| Acquired weakness | Rectus diastasis, obesity, connective tissue disorders, chronic raised intra-abdominal pressure |
| Donor site | TRAM or DIEP flap donor site bulge or hernia |

### Risk factors for incisional hernia

Patient factors include obesity, smoking, diabetes, malnutrition, chronic obstructive pulmonary disease, steroid or immunosuppressant use, connective tissue disorders, previous hernia, abdominal aortic aneurysm and advanced age. Operative factors include midline incision (compared with transverse or paramedian), emergency surgery, contamination, surgical site infection (the strongest single modifiable factor), and technique of closure. The EHS guideline on closure of abdominal wall incisions recommends a continuous, slowly absorbable monofilament suture with the small-bites technique, aiming for a suture length to wound length ratio of at least 4:1, and avoiding closure with interrupted large bites. The same guideline suggests that prophylactic mesh augmentation may be considered in high-risk patients, such as those with abdominal aortic aneurysm or obesity, a suggestion strengthened by PRIMA; this is not yet routine practice in most Nigerian units, where cost and the high rate of contaminated emergency laparotomy limit its use.`
    },
    {
      title: 'Surgical Anatomy of the Abdominal Wall',
      content: `Safe reconstruction depends on a three-dimensional understanding of the layers, the planes between them, the blood supply of the skin and muscles, and the course of the segmental nerves. Every component separation operation can be understood as a controlled release of one layer while sparing the vessels and nerves that keep the rectus alive and functioning.`,
      subsections: [
        {
          title: 'Layers and the rectus sheath',
          content: `From superficial to deep the anterolateral wall consists of skin, subcutaneous fat divided by the membranous layer (Scarpa fascia below the umbilicus), the three flat muscles laterally (external oblique, internal oblique and transversus abdominis) with their aponeuroses, the paired rectus abdominis muscles in the midline enclosed in the rectus sheath, the transversalis fascia, preperitoneal fat and peritoneum.

The rectus sheath is formed by the aponeuroses of the flat muscles. Above the arcuate line the internal oblique aponeurosis splits: its anterior lamina joins the external oblique aponeurosis to form the anterior sheath, and its posterior lamina joins the transversus aponeurosis to form the posterior sheath. Below the arcuate line, roughly a third of the way from the umbilicus to the pubis, all aponeuroses pass anterior to the rectus, and the posterior aspect of the muscle lies only on transversalis fascia and peritoneum. This is why retrorectus dissection below the arcuate line enters the preperitoneal plane and why the posterior layer there is thin and tears easily.

The linea alba is the decussation of the aponeurotic fibres in the midline; it is the central tendon of the abdominal wall, and the lateral muscles pull on it. The linea semilunaris is the lateral border of the rectus sheath where the aponeuroses fuse. In the upper abdomen the transversus abdominis is muscular medial to the linea semilunaris, deep to the posterior rectus sheath, which is the anatomical basis of transversus abdominis release.

| Layer | Above arcuate line | Below arcuate line |
|---|---|---|
| Anterior rectus sheath | External oblique aponeurosis plus anterior lamina of internal oblique | All three aponeuroses |
| Posterior rectus sheath | Posterior lamina of internal oblique plus transversus aponeurosis | Absent; transversalis fascia only |
| Retrorectus plane | Between rectus and posterior sheath | Continuous with preperitoneal space |`
        },
        {
          title: 'Blood supply and the Huger zones',
          content: `Huger described three vascular zones of the abdominal wall skin, and this model still guides incision planning and undermining.

| Zone | Territory | Principal supply |
|---|---|---|
| Zone I | Central abdomen between the lateral borders of the rectus | Deep superior and deep inferior epigastric arcade via musculocutaneous perforators |
| Zone II | Lower abdomen below a line between the anterior superior iliac spines | Superficial inferior epigastric, superficial circumflex iliac and superficial external pudendal arteries |
| Zone III | Flanks and lateral abdomen | Intercostal, subcostal and lumbar arteries |

The periumbilical perforators of the deep inferior epigastric artery are the dominant cutaneous supply of the central abdominal skin. The classical open anterior component separation divides them all when wide subcutaneous flaps are raised to reach the linea semilunaris, leaving the central skin dependent on the lateral intercostal supply across the length of the flap. Combined with a midline scar and, often, a previous transverse scar, this explains the high rates of skin necrosis and wound dehiscence after the original Ramirez operation, and it is the reason for perforator-sparing techniques.

Previous scars must be mapped. A Kocher or chevron incision, a previous stoma site, or a Pfannenstiel scar may already have divided part of the supply. The rectus muscles themselves are supplied by the deep superior epigastric artery (continuation of the internal thoracic) and the deep inferior epigastric artery (from the external iliac), with segmental contributions laterally from the intercostal vessels that accompany the nerves.`
        },
        {
          title: 'Nerves of the abdominal wall',
          content: `The anterolateral wall is supplied by the ventral rami of the seventh to eleventh thoracic nerves (thoracoabdominal nerves), the subcostal nerve, and the iliohypogastric and ilioinguinal nerves from the first lumbar root. These nerves run forward in the neurovascular plane between the internal oblique and transversus abdominis, pierce the posterior rectus sheath close to its lateral edge, and enter the rectus muscle on its deep surface, where they also give off anterior cutaneous branches.

Two surgical consequences follow and are frequently examined.

- Any incision through the posterior sheath or flat muscles lateral to the point where the nerves enter the rectus will denervate the rectus segmentally, producing atrophy and a lateral bulge. This is why the Rives–Stoppa dissection stops medial to the linea semilunaris, and why transversus abdominis release divides the posterior sheath a short distance medial to the linea semilunaris, preserving the neurovascular bundles as they enter the rectus.
- External oblique release is relatively safe because no motor nerves to the rectus run superficial to the internal oblique.

Semilunar line injury, by contrast, from a misplaced lateral release, creates a lateral defect that is far harder to repair than the original midline hernia.`
        }
      ]
    },
    {
      title: 'Physiology and Pathophysiology',
      content: `The abdominal wall behaves as a pressurised cylinder. The lateral muscles, acting through their aponeuroses, pull the linea alba laterally; the rectus muscles flex the trunk; and the whole wall, with the diaphragm and pelvic floor, generates intra-abdominal pressure for coughing, straining and lifting and stabilises the lumbar spine. Normal resting intra-abdominal pressure in a critically ill adult is about 5–7 mmHg, rising during coughing and straining to far higher values for short periods.

### Why hernias enlarge

Once the linea alba is disrupted, the lateral muscles are unopposed. They retract, shorten and undergo fibrosis and fatty change, while the defect widens. By the law of Laplace, tension in the wall of a cylinder is proportional to pressure and radius, so the larger the defect, the greater the force tending to enlarge it further. The rectus muscles become lateralised and lose their mechanical advantage; trunk flexion weakens and back pain often develops. A large hernia therefore tends to grow, and recurrence after a tight repair is predictable.

### Loss of domain

When a large proportion of the viscera lives in the hernia sac, the abdominal cavity contracts and the lateral muscles shorten. Reducing the contents and closing the wall then raises intra-abdominal pressure acutely, splinting the diaphragm, reducing venous return and renal perfusion, and causing respiratory failure or abdominal compartment syndrome. This is the physiological basis of preoperative expansion with progressive pneumoperitoneum or botulinum toxin, and of intraoperative monitoring of airway pressures or bladder pressure during closure.

### Intra-abdominal hypertension and compartment syndrome

The World Society of the Abdominal Compartment Syndrome (WSACS) defines intra-abdominal hypertension (IAH) as a sustained or repeated intra-abdominal pressure of 12 mmHg or more, and abdominal compartment syndrome (ACS) as a sustained pressure above 20 mmHg with new organ dysfunction or failure.

| IAH grade | Intra-abdominal pressure |
|---|---|
| Grade I | 12–15 mmHg |
| Grade II | 16–20 mmHg |
| Grade III | 21–25 mmHg |
| Grade IV | Above 25 mmHg |

Pressure is measured through the bladder with an instillation of no more than 25 mL of sterile saline, in the supine position, at end-expiration, with the transducer zeroed at the midaxillary line, in the absence of active abdominal muscle contraction. Abdominal perfusion pressure (mean arterial pressure minus intra-abdominal pressure) can also be calculated, although the 2013 WSACS guideline made no firm recommendation on a target value.

### Healing of the repaired wall

Fascial wounds regain strength slowly; at about six weeks the wound has only a fraction of its final tensile strength, and it never regains the strength of uninjured aponeurosis. Collagen ratio abnormalities (an excess of immature type III collagen) have been described in patients with recurrent hernias, which supports the use of mesh. Mesh works by inducing a foreign body reaction and scar plate that integrates with the host tissue; the quality of this integration depends on pore size, the vascularity of the plane, and the absence of infection or seroma.`
    },
    {
      title: 'Classification Systems',
      content: `No single classification captures every feature of a complex abdominal wall defect. In practice, and in examinations, you should describe a defect with several systems: anatomical (EHS), risk-based (VHWG), wound class (CDC), volumetric (loss of domain) and, where relevant, open abdomen grade.`,
      subsections: [
        {
          title: 'European Hernia Society classification',
          content: `The EHS classification of Muysoms and colleagues describes primary and incisional hernias by location, width and recurrence. For incisional hernias, midline (M) and lateral (L) zones are defined.

| Code | Zone | Boundaries |
|---|---|---|
| M1 | Subxiphoidal | From the xiphoid to 3 cm caudally |
| M2 | Epigastric | From 3 cm below the xiphoid to 3 cm above the umbilicus |
| M3 | Umbilical | From 3 cm above to 3 cm below the umbilicus |
| M4 | Infraumbilical | From 3 cm below the umbilicus to 3 cm above the pubis |
| M5 | Suprapubic | From the pubic bone to 3 cm cranially |
| L1 | Subcostal | Between the costal margin and a horizontal line 3 cm above the umbilicus |
| L2 | Flank | Lateral to the rectus sheath at the level of the umbilicus |
| L3 | Iliac | Between the horizontal line 3 cm below the umbilicus and the inguinal region |
| L4 | Lumbar | Lateral to the anterior axillary line |

Width is the greatest horizontal distance between the lateral margins of the defect, and when there are multiple defects it is measured between the most lateral margins of the outermost defects.

| Width class | Measurement |
|---|---|
| W1 | Less than 4 cm |
| W2 | 4–10 cm |
| W3 | More than 10 cm |

Length and whether the hernia is recurrent (and how many previous repairs) are also recorded. For primary ventral hernias the EHS uses a simpler grid of location (umbilical, epigastric, Spigelian, lumbar) and size (small under 2 cm, medium 2–4 cm, large over 4 cm). M1 and M5 hernias, and L1 and L4 hernias, are technically difficult because overlap is limited by bone, and they deserve special mention in a viva.`
        },
        {
          title: 'Ventral Hernia Working Group grading',
          content: `The Ventral Hernia Working Group (VHWG) grading of 2010 stratifies patients by the risk of surgical site occurrence (SSO), which includes infection, seroma, dehiscence and fistula.

| VHWG grade | Description | Examples |
|---|---|---|
| Grade 1 | Low risk | No comorbidity, no history of wound infection |
| Grade 2 | Comorbid | Smoker, obesity, diabetes, immunosuppression, COPD |
| Grade 3 | Potentially contaminated | Previous wound infection, stoma present, violation of the gastrointestinal tract |
| Grade 4 | Infected | Infected mesh, septic dehiscence |

The original grading recommended biologic mesh for grades 3 and 4 and gave a role for it in grade 2, but these recommendations were based on expert opinion and have been superseded by evidence that permanent synthetic mesh in the retromuscular plane can be used safely in many clean-contaminated and contaminated cases. A modified VHWG by Kanters and colleagues collapses the grading to three groups (low risk, comorbid, and contaminated) because the original grades 3 and 4 had similar outcomes.`
        },
        {
          title: 'Wound class and loss of domain ratios',
          content: `The Centers for Disease Control and Prevention (CDC) surgical wound classification is applied at the time of operation.

| CDC class | Description | Abdominal wall example |
|---|---|---|
| Class I (clean) | No entry into hollow viscus, no inflammation | Elective hernia repair without enterotomy |
| Class II (clean-contaminated) | Controlled entry into gastrointestinal, biliary or urinary tract | Hernia repair with planned bowel resection or stoma reversal |
| Class III (contaminated) | Gross spillage, open fresh traumatic wound, acute non-purulent inflammation | Enterotomy with spillage during adhesiolysis |
| Class IV (dirty) | Established infection, perforated viscus, devitalised tissue | Infected mesh with fistula, necrotising infection |

Loss of domain is quantified on CT by measuring the volume of the hernia sac (VHS) and the abdominal cavity (VAC) or total peritoneal volume (VPT).

| Method | Ratio | Threshold usually quoted |
|---|---|---|
| Tanaka | VHS divided by VAC | 25% or more indicates loss of domain |
| Sabbagh | VHS divided by VPT | 20% or more predicts difficulty achieving tension-free fascial closure |

These thresholds are not absolute, but they identify patients who should be considered for preoperative botulinum toxin, progressive pneumoperitoneum, posterior component separation, or visceral volume reduction such as omentectomy or bowel resection.`
        },
        {
          title: 'Open abdomen classification',
          content: `The amended open abdomen classification of Björck and colleagues, endorsed by WSACS, describes the state of the open abdomen and predicts the chance of primary fascial closure.

| Grade | Description |
|---|---|
| 1A | Clean, no fixation of viscera to the wall |
| 1B | Contaminated, no fixation |
| 1C | Enteric leak, no fixation |
| 2A | Clean, developing fixation |
| 2B | Contaminated, developing fixation |
| 2C | Enteric leak, developing fixation |
| 3 | Frozen abdomen: viscera fixed, abdomen cannot be closed (3A clean, 3B contaminated) |
| 4 | Established enteroatmospheric fistula with frozen abdomen |

Progression from grade 1 to grade 3 is the enemy, and the main purpose of early active temporary closure is to prevent lateralisation of the fascia and adhesion of viscera to the wall.`
        }
      ]
    },
    {
      title: 'Clinical Assessment',
      content: `The history and examination aim to answer five questions: what is the defect, why did it occur, what is the state of the soft tissue, is there infection or a fistula, and is the patient fit and motivated for reconstruction?

### History

- The index operation and any operation notes: incision type, whether mesh was used, the type and position of any mesh, and whether there was contamination, infection or a fistula.
- Number of previous repairs and the interval to recurrence.
- Symptoms: pain, discomfort, enlarging bulge, episodes of obstruction or incarceration, skin breakdown, discharge, back pain, difficulty with work or self-care.
- Risk factors: smoking (including duration since stopping), diabetes and its control, weight trend, chronic cough, constipation, prostatism, steroid use, connective tissue disease, renal or hepatic disease, cardiopulmonary reserve.
- Nutritional history: appetite, weight loss, protein intake.
- Social context: occupation, distance from hospital, financial means, support at home, and the patient's own goals, which in Nigerian practice often centre on returning to manual work or trading.

### Examination

Examine the patient standing and supine, at rest and with a Valsalva manoeuvre or cough. Record the following.

1. Location and estimated size of the defect, the number of defects (Swiss cheese pattern in recurrent hernias) and their relationship to bony margins.
2. Reducibility; an irreducible hernia with tenderness suggests incarceration or strangulation.
3. Skin quality: thin atrophic skin over the sac, ulceration, skin graft over viscera, scars from previous incisions, stomas, sinuses and fistulae.
4. The pinch test over a skin graft on viscera: when the graft can be lifted free of the underlying bowel, the adhesions have matured and the patient is approaching readiness for definitive repair.
5. Abdominal panniculus, intertrigo and fungal infection, which must be treated before surgery.
6. Lateral abdominal wall bulges suggesting denervation or a lateral hernia.
7. General condition, body mass index, respiratory function, and signs of malnutrition.

### Differential diagnosis of an abdominal wall bulge

| Condition | Distinguishing features |
|---|---|
| True incisional hernia | Palpable fascial edge, cough impulse, contents reduce |
| Rectus diastasis | Midline ridge on straining, linea alba stretched but intact, no fascial ring |
| Denervation bulge (pseudohernia) | Diffuse lateral bulge without fascial defect, often after flank incision or lateral release; confirmed on CT |
| Lipoma or seroma | Soft swelling without cough impulse; ultrasound diagnostic |
| Desmoid tumour | Firm mass within the muscle, often in young women after pregnancy or in familial adenomatous polyposis |
| Abscess or mesh infection | Tender, erythematous, discharging; history of mesh |
| Spigelian hernia | Lies along the linea semilunaris below the umbilicus, often interparietal and hard to feel |`
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigation of a complex abdominal wall defect has three aims: define the anatomy, quantify risk, and identify problems that must be corrected first.`,
      subsections: [
        {
          title: 'Imaging',
          content: `Contrast-enhanced CT of the abdomen and pelvis is the standard for planning complex reconstruction. It should ideally be performed with a Valsalva manoeuvre, which unmasks hernias not apparent at rest. Interpret it systematically.

- Defect width, length and location, and the number of defects; measure the width between the medial edges of the rectus muscles.
- Rectus width: the ratio of the defect width to the combined rectus widths predicts whether a Rives–Stoppa repair alone will achieve midline closure or whether transversus abdominis release is needed.
- Condition of the lateral muscles: atrophy and fatty change suggest previous denervation and reduced compliance.
- Hernia sac and abdominal cavity volumes for loss of domain ratios.
- Existing mesh: position, extent, associated fluid or gas suggesting infection.
- Fistulae, abscesses, intra-abdominal collections and their relationship to the bowel.
- Associated pathology such as parastomal hernia, inguinal hernia, recurrent tumour or colorectal disease.

Ultrasound is useful for small hernias, for detecting occult defects in obese patients, and for the diagnosis of seroma, but it does not replace CT for complex planning. MRI is useful for desmoid tumours and sarcomas to define the extent of muscle involvement. Fistulography or CT with oral and rectal contrast defines enterocutaneous and enteroatmospheric fistulae. Where CT is unavailable or unaffordable, careful clinical examination, ultrasound and a plain abdominal film can still allow planning, but the surgeon must be ready to perform a posterior release on the table.`
        },
        {
          title: 'Laboratory and functional tests',
          content: `- Full blood count: anaemia is common in our patients and impairs healing; correct it before elective repair.
- Glycated haemoglobin (HbA1c): many units set a target below 8% before elective complex repair, and some below 7%; guidelines differ, but poorly controlled diabetes is a major driver of wound complications.
- Serum albumin and prealbumin: low albumin is a marker of malnutrition and inflammation and predicts complications; it should prompt nutritional assessment rather than be treated as a number.
- Renal and liver function, clotting, and HIV and hepatitis serology according to local policy.
- Cotinine testing where available to confirm smoking cessation.
- Pulmonary function tests or arterial blood gas in patients with chronic lung disease or giant hernias, since closure will reduce lung volumes.
- Cardiac assessment according to standard perioperative guidelines.
- Microbiology from sinuses or infected mesh, to guide antibiotic choice.

A risk calculator such as the Ventral Hernia Risk Score or the Carolinas Equation for Determining Associated Risks (CeDAR) may be used to estimate wound complication risk and to counsel the patient, but these tools were developed in high-income settings and have not been validated in Nigerian populations.`
        }
      ]
    },
    {
      title: 'Patient Optimisation Before Elective Repair',
      content: `Elective abdominal wall reconstruction is not an emergency. The best predictor of a good result is a well-prepared patient, and the surgeon who operates on an actively smoking, poorly controlled diabetic patient with a body mass index above 40 is choosing a high chance of failure. The exceptions are incarceration, strangulation, skin breakdown over the sac, and fistula with sepsis, which demand earlier intervention.

### The optimisation checklist

| Factor | Target commonly used | Rationale |
|---|---|---|
| Smoking | Complete cessation for at least 4 weeks before surgery | Smoking roughly doubles wound complications and increases recurrence |
| Diabetes | HbA1c below 8% (some units below 7%) | Hyperglycaemia impairs neutrophil function and collagen synthesis |
| Obesity | BMI below 35–40 for elective complex repair, thresholds vary | Obesity raises SSO, recurrence and technical difficulty |
| Nutrition | Correct protein–energy malnutrition; albumin trend upward | Hypoalbuminaemia predicts dehiscence and infection |
| Skin | Treat intertrigo, cellulitis and ulceration | Reduces wound infection |
| Infection | Eradicate mesh infection, abscess and sinus first | Staging avoids infecting a new repair |
| Pulmonary | Treat chest infection, physiotherapy, incentive spirometry | Reduces pulmonary complications after closure |
| Anaemia | Correct iron deficiency or other causes | Improves oxygen delivery and healing |

Weight loss can be hard to achieve; dietetic support, structured programmes and, where available, bariatric surgery before the hernia repair are options. Very large hernias limit exercise, so weight loss targets should be realistic.

### Preoperative expansion of the abdominal wall

Two adjuncts increase the capacity of the abdomen in patients with loss of domain or very wide defects.

- Botulinum toxin A (BTA) injected into the external oblique, internal oblique and transversus abdominis bilaterally, usually under ultrasound guidance, about 2–6 weeks before surgery. It produces a temporary flaccid paralysis that lengthens the lateral muscles, reduces the width of the defect and makes fascial closure easier. Doses and dilutions vary considerably between published protocols, so follow a recognised unit protocol and do not exceed the manufacturer's maximum. The effect lasts several months.
- Progressive preoperative pneumoperitoneum (PPP), described by Goñi Moreno, in which air is insufflated through an indwelling catheter over 1–3 weeks to stretch the abdominal wall and adhesions and to precondition the diaphragm and cardiorespiratory system. Complications include subcutaneous emphysema, pneumothorax, shoulder pain and, rarely, air embolism. It is cheap and has a place in resource-limited settings.

Both can be combined, and both complement rather than replace component separation.

### Counselling and consent

The patient should understand the risks of recurrence, surgical site infection, seroma, skin necrosis, mesh infection and explantation, enterotomy and fistula, chronic pain, and a long recovery with restriction of heavy lifting. Expectations about contour should be realistic; a panniculectomy may be combined but increases wound risk. Consent should include the possibility of a staged procedure, a stoma, and the use of mesh, with the type of mesh discussed in plain language.`
    },
    {
      title: 'Principles of Repair and Mesh Science',
      content: `The principles of modern repair can be summarised as: reapproximate the linea alba without excessive tension, reinforce with mesh in a vascularised plane with wide overlap, preserve the blood supply and innervation of the wall, close dead space, and secure healthy skin cover.

### Suture versus mesh

For incisional hernias, the evidence from the randomised trial of Luijendijk and colleagues and its long-term follow-up is decisive: mesh repair halves recurrence compared with suture repair, even for small defects. Suture repair alone is now reserved for very small primary hernias, and even then the EHS and Americas Hernia Society guideline on umbilical and epigastric hernias suggests mesh for defects of 1 cm or more in most adults.

### Bridging versus reinforcing

A bridged repair, in which mesh spans a fascial gap without the linea alba being restored, has higher recurrence, more seroma, worse function and, if the mesh is exposed, a high infection rate. Whenever possible the fascia should be closed over or in front of the mesh. When closure is genuinely impossible, bridging with the mesh in the retromuscular or preperitoneal plane, covered by the posterior layer and the rectus, is better than an inlay or exposed bridge.`,
      subsections: [
        {
          title: 'Mesh materials',
          content: `Meshes are classified by material, weight, pore size, filament structure and absorbability. The Amid classification of synthetic meshes by pore size remains useful.

| Amid type | Description | Examples | Infection behaviour |
|---|---|---|---|
| Type I | Totally macroporous, pores above 75 µm | Monofilament polypropylene | Macrophages and neutrophils can enter; often salvageable |
| Type II | Totally microporous, pores below 10 µm | Expanded PTFE | Bacteria enter but leucocytes cannot; must usually be removed |
| Type III | Macroporous with multifilament or microporous parts | Braided polyester, braided polypropylene | Intermediate; multifilament harbours bacteria |
| Type IV | Submicronic pores, solid sheets | Silicone sheet, polypropylene sheet, dural substitutes | No tissue ingrowth; used mainly as anti-adhesion barriers combined with type I mesh |

Broader categories used in practice are summarised below.

| Category | Examples | Strengths | Weaknesses |
|---|---|---|---|
| Permanent synthetic | Lightweight or midweight macroporous polypropylene, polyester | Durable, inexpensive, low recurrence | Infection risk in contaminated fields, adhesion if in contact with bowel |
| Coated or composite | Polypropylene or polyester with absorbable barrier, ePTFE | Can be placed intraperitoneally | Expensive; infection harder to clear |
| Biologic | Acellular human, porcine or bovine dermis, porcine small intestinal submucosa | Tolerates contamination better, can remodel | Very expensive, laxity and higher recurrence, especially when bridged |
| Biosynthetic (long-term absorbable) | Poly-4-hydroxybutyrate, polyglycolic acid and trimethylene carbonate | Absorbed over months, cheaper than biologic | Recurrence data still maturing |
| Short-term absorbable | Polyglactin 910, polyglycolic acid | Temporary visceral support in staged repair | Hernia will recur once absorbed |

Lightweight, large-pore polypropylene produces less stiffness, less chronic pain and better tissue integration than heavyweight small-pore mesh. Very lightweight meshes may fracture centrally when used to bridge, so midweight mesh is preferred in that circumstance. The randomised trial of Rosen and colleagues (2022) in single-stage repair of clean-contaminated and contaminated ventral hernias found lower two-year recurrence with retromuscular synthetic mesh than with biologic mesh, without an excess of surgical site infection. This has changed practice: biologic mesh is no longer the automatic choice for contaminated fields, and in a resource-limited setting its cost rarely justifies its use.`
        },
        {
          title: 'Mesh position',
          content: `| Position | Location | Advantages | Disadvantages |
|---|---|---|---|
| Onlay | On the anterior rectus sheath, under the subcutaneous fat | Technically simple, avoids the peritoneal cavity | Requires subcutaneous undermining; seroma and infection more common; recurrence higher than sublay in most series |
| Inlay | Sutured to the fascial edges, filling the defect | None of note | Highest recurrence; mesh pulls out at the edges |
| Sublay retromuscular | Between rectus and posterior rectus sheath (Rives–Stoppa), extended laterally by TAR | Well vascularised, protected from viscera and skin, held in place by abdominal pressure, low recurrence and infection | Technically demanding, more extensive dissection |
| Preperitoneal | Between transversalis fascia and peritoneum | Avoids visceral contact, good for lower midline and lateral defects | Peritoneum can be thin and tear |
| Intraperitoneal underlay (IPOM) | Against the peritoneum, in contact with viscera | Used laparoscopically, avoids extensive dissection | Needs barrier-coated mesh; adhesion, erosion and fistula risk; fixation with tacks causes pain |

The sublay retromuscular position is regarded as the reference standard for open complex repair. Recommended overlap is at least 5 cm beyond the defect edge in all directions, and much more for large defects; the mesh should be placed flat, without wrinkles, and fixed with a few transfascial or slowly absorbable sutures or by friction alone in the retromuscular space. The intra-abdominal pressure presses the mesh against the muscle, a principle often explained with Pascal's law.

In Nigeria, where commercial mesh may be unaffordable, sterilised mosquito net mesh (polyethylene or nylon) has been studied in groin hernia repair in low-income settings with acceptable outcomes. Its use in complex incisional repair is less well established and should follow local ethical and institutional policy.`
        }
      ]
    },
    {
      title: 'Component Separation Techniques',
      content: `Component separation is the release of one or more layers of the lateral abdominal wall to advance the rectus myofascial unit medially and restore the linea alba. The choice of technique depends on defect width, the presence of existing mesh, previous incisions, skin quality, contamination and surgeon experience. All techniques aim to achieve closure of the anterior fascia, ideally over a retromuscular mesh.

| Feature | Anterior component separation (open) | Perforator-sparing or endoscopic ACS | Rives–Stoppa retromuscular | Transversus abdominis release |
|---|---|---|---|---|
| Layer divided | External oblique aponeurosis | External oblique aponeurosis | Posterior rectus sheath only, at its medial edge | Posterior sheath and transversus muscle |
| Skin undermining | Wide, to the linea semilunaris | Limited tunnels or none | None | None |
| Perforators | Divided | Preserved | Preserved | Preserved |
| Mesh plane created | Onlay, or retrorectus if combined | Onlay or retrorectus | Retrorectus | Wide retromuscular and preperitoneal |
| Typical use | Midline defect, no retrorectus mesh option | As ACS, lower wound risk | Moderate width defects | Wide defects, lateral extension, loss of domain, previous mesh removal |
| Main hazard | Skin necrosis, seroma | Incomplete release | Inadequate closure in wide defects | Lateral injury, semilunar line injury if done wrongly |`,
      subsections: [
        {
          title: 'Open anterior component separation',
          content: `Ramirez, Ruas and Dellon described the components separation method in 1990 after cadaveric and clinical study. They reported unilateral advancement of the rectus complex of about 5 cm in the upper abdomen, 10 cm at the waist and 3 cm in the suprapubic region, giving bilateral closure of defects up to about 20 cm at the waist. Advancement is greatest at the waist and least near the costal margin and pubis.

Operative steps:

1. Midline laparotomy, careful adhesiolysis and excision of the hernia sac, preserving peritoneum or sac if it will be used as an extra layer.
2. Raise subcutaneous flaps on each side at the level of the anterior rectus sheath, extending laterally just beyond the linea semilunaris.
3. Identify the linea semilunaris by palpation and by the transition from the white aponeurosis to the red external oblique muscle.
4. Incise the external oblique aponeurosis about 1–2 cm lateral to the linea semilunaris, from several centimetres above the costal margin down to the inguinal ligament.
5. Separate the external oblique from the internal oblique bluntly in the avascular plane towards the mid-axillary line.
6. If more advancement is needed, the posterior rectus sheath can also be released from the rectus (a Rives–Stoppa type addition), which also creates a plane for retromuscular mesh.
7. Approximate the linea alba in the midline with a continuous slowly absorbable or permanent monofilament suture, reinforce with mesh, place closed suction drains, and close the skin, often with excision of redundant or scarred skin.

Complications are dominated by wound problems: skin edge necrosis, dehiscence, seroma and infection, because the periumbilical perforators have been divided. The release site may itself produce a lateral bulge. Ramirez's technique remains valuable when retromuscular dissection is impossible or the posterior layer is destroyed.`
        },
        {
          title: 'Perforator-sparing and endoscopic release',
          content: `To reduce wound complications, several modifications preserve the periumbilical perforators.

- Periumbilical perforator-sparing technique: the external oblique release is performed through limited transverse subcutaneous tunnels above and below the umbilicus, leaving a central bridge of skin and perforators intact.
- Endoscopic or minimally invasive component separation: a small incision is made lateral to the rectus, a balloon dissector or endoscope creates the space between the external and internal obliques, and the external oblique is divided under vision from the costal margin to the inguinal ligament without raising skin flaps.
- Separate lateral incisions over the linea semilunaris to divide the external oblique while avoiding central undermining.

Comparative series consistently show fewer wound complications with perforator-sparing approaches than with classical open release, with similar fascial advancement. The trade-off is a learning curve and the need for equipment that may not be available in many West African centres; in that setting a tunnel or lateral-incision approach under direct vision is an inexpensive compromise.`
        },
        {
          title: 'Rives–Stoppa retromuscular repair',
          content: `The Rives–Stoppa repair, developed by Rives and later popularised by Stoppa and by Wantz, places a large mesh in the retrorectus space.

1. Enter the abdomen, perform adhesiolysis and free the edges of the defect.
2. Incise the posterior rectus sheath along its medial edge on each side and dissect the rectus muscle off the posterior sheath laterally as far as the linea semilunaris, identifying and preserving the neurovascular bundles entering the muscle from the lateral side.
3. Below the arcuate line, continue into the preperitoneal space; above, the dissection can be continued under the xiphoid and behind the costal margins.
4. Close the posterior sheaths in the midline with a continuous absorbable suture, creating a closed extraperitoneal pocket.
5. Place a large macroporous mesh in the retrorectus space, flat and with generous overlap.
6. Close the anterior sheath and linea alba over the mesh, and close the skin over drains.

The limitation is lateral: the dissection is bounded by the linea semilunaris, so the width of mesh and the medial advancement are limited by the width of the rectus muscles. When the posterior sheaths or the anterior fascia cannot be closed, a posterior component separation is required.`
        },
        {
          title: 'Transversus abdominis release',
          content: `Novitsky and colleagues described transversus abdominis release (TAR) in 2012 as an extension of the Rives–Stoppa dissection. It divides the transversus abdominis muscle medial to the linea semilunaris, entering the plane between the transversus and the transversalis fascia or peritoneum, which can be developed laterally to the psoas muscle.

Steps after completing the Rives–Stoppa retrorectus dissection:

1. Identify the perforating neurovascular bundles at the lateral edge of the retrorectus space; these mark the lateral limit of safe division.
2. Incise the posterior lamina of the internal oblique aponeurosis (posterior rectus sheath) a short distance medial to the neurovascular bundles, starting in the upper third of the abdomen where the transversus muscle is most readily seen beneath it.
3. Divide the medial fibres of the transversus abdominis muscle along the length of the incision, exposing the underlying transversalis fascia.
4. Develop the plane between the transversus and the transversalis fascia or peritoneum laterally, towards the psoas, and superiorly behind the costal margin and into the retroxiphoid space; inferiorly connect with the space of Retzius and the myopectineal orifice.
5. Close the posterior layers (posterior sheath, transversalis fascia and peritoneum) in the midline, repairing any holes.
6. Place a large mesh across the whole space, from costal margin to pubis and from psoas to psoas if needed.
7. Close the linea alba over the mesh.

TAR preserves the neurovascular bundles and the external and internal oblique muscles, so the lateral wall retains innervated muscle and the skin perforators are untouched. It allows very large mesh placement and is the technique of choice for wide defects, lateral (L-zone) hernias, recurrence after previous retromuscular repair, parastomal hernias, and loss of domain. Its main hazards are division of the linea semilunaris, which creates a lateral hernia, injury to the neurovascular bundles if the incision is too lateral, and holes in the posterior layer that allow bowel to contact the mesh. Combining anterior and posterior releases on the same side is generally avoided because it can destabilise the lateral wall.`
        },
        {
          title: 'Choosing a release technique',
          content: `A practical decision sequence for an elective midline hernia is as follows.

1. Small defect (W1) with good tissues: primary closure with small bites, reinforced with sublay or preperitoneal mesh, or laparoscopic repair.
2. Moderate defect (W2) where the posterior sheaths and linea alba close easily after retrorectus dissection: Rives–Stoppa repair.
3. Wide defect (W3), failure of the posterior sheaths to meet, lateral extension, previous retromuscular mesh, or loss of domain: transversus abdominis release, with preoperative botulinum toxin or pneumoperitoneum if loss of domain is significant.
4. Retromuscular plane destroyed or inaccessible, or surgeon without TAR experience in a defect that closes with modest advancement: perforator-sparing anterior component separation with onlay or retrorectus mesh.
5. Fascia cannot be closed despite release: bridge with mesh in the retromuscular plane, covered by the posterior layer and well-vascularised soft tissue, or consider flap reconstruction.

Intraoperative monitoring of peak airway pressure or bladder pressure during closure is advisable in giant hernias; a sustained rise suggests that closure is too tight and that further release, visceral volume reduction or a bridged segment is needed.`
        },
        {
          title: 'Minimally invasive and robotic repair',
          content: `Laparoscopic intraperitoneal onlay mesh repair (IPOM) was the first widely adopted minimally invasive ventral hernia repair. It places a barrier-coated mesh against the peritoneum, fixed with tacks or transfascial sutures, usually without closing the defect. It reduces wound complications compared with open repair, but leaves a bulge or seroma in the old sac, the tacks cause pain, and the mesh lies in contact with bowel. Closure of the defect before IPOM (IPOM plus) reduces bulging and seroma and is preferred for moderate defects.

More recent techniques recreate the open retromuscular repair through small ports:

- Extended totally extraperitoneal repair (eTEP), which develops the retrorectus space endoscopically and can be extended with a transversus abdominis release, placing an uncoated mesh outside the peritoneal cavity.
- Robotic retromuscular repair and robotic TAR, which make the same dissection easier to perform from the lateral side of the abdomen.
- Mini or less open sublay techniques, such as MILOS, which use a small incision and endoscopic light to place a large sublay mesh.

These approaches reduce wound morbidity and hospital stay in experienced hands, but long-term recurrence data are still accumulating and the learning curve is steep. They are best suited to moderate defects with good skin; patients with skin ulceration, redundant scarred skin, a fistula or a need for panniculectomy usually need open surgery. Robotic platforms are not available in most West African centres, and the examiner will expect you to know the principles rather than the equipment.`
        },
        {
          title: 'Parastomal hernia',
          content: `Parastomal hernia is very common after end colostomy, and most stomas develop one if followed long enough with imaging. Many are asymptomatic or managed with a well-fitting appliance and a support belt. Indications for repair are obstruction or incarceration, pain, appliance leakage and skin problems, and inability to manage the stoma.

| Option | Principle | Comments |
|---|---|---|
| Local suture repair | Narrowing of the trephine through a local incision | High recurrence; largely abandoned |
| Stoma relocation | New stoma at a fresh site | Creates a new hernia risk at both sites |
| Keyhole mesh | Mesh with a slit around the bowel | Higher recurrence because the slit enlarges |
| Sugarbaker technique | Mesh covers the defect with the bowel lateralised beneath it | Lower recurrence than keyhole in published laparoscopic series |
| Retromuscular repair with TAR | Bowel passed through a posterior layer opening, covered by a large sublay mesh in a modified Sugarbaker fashion | Suits large or recurrent hernias combined with a midline incisional hernia |

Prophylactic mesh at the time of end colostomy formation was recommended in earlier guidance on the strength of small trials, but larger subsequent randomised trials have given conflicting results, so its routine use remains debated. Whenever possible, reversing the stoma is the best treatment of a parastomal hernia.`
        }
      ]
    },
    {
      title: 'The Contaminated Field and the Open Abdomen',
      content: `Reconstruction in a contaminated or infected field requires a different mindset: the priorities are sepsis control, protection of the viscera, prevention of fistula and preservation of options for later definitive repair.`,
      subsections: [
        {
          title: 'Indications and temporary abdominal closure',
          content: `The abdomen may be left open after damage-control laparotomy for trauma, for severe intra-abdominal sepsis requiring relook surgery, for abdominal compartment syndrome, for visceral oedema preventing closure, or after debridement of necrotising infection of the abdominal wall.

Temporary abdominal closure options:

| Method | Description | Comments |
|---|---|---|
| Bogotá bag | Sterile plastic sheet (often an intravenous fluid bag) sutured to the skin or fascia | Cheap and available everywhere; no fluid control or fascial traction; fascia lateralises |
| Barker vacuum pack | Fenestrated plastic sheet over bowel, towels or gauze with drains, and adhesive drape on suction | Low-cost negative pressure, easily improvised |
| Commercial negative pressure open abdomen system | Visceral protective layer, foam and controlled suction | Better fluid control and higher primary fascial closure rates; costly |
| Negative pressure with mesh-mediated fascial traction | Mesh sutured to fascial edges and tightened at each change | Highest delayed primary fascial closure rates in published series |
| Absorbable mesh | Polyglactin or polyglycolic acid mesh sutured to the fascia | Allows granulation and grafting; planned ventral hernia follows |

The fascia should not be sutured under tension during the first operation, and the dressing should be changed every two to three days, with progressive fascial approximation where possible. The aim is definitive fascial closure as early as the physiology allows, usually within the first week, because the chance of primary closure falls and the risks of frozen abdomen and enteroatmospheric fistula rise with time.

### Bowel protection

Never place negative pressure foam or synthetic mesh directly on exposed bowel. Use a non-adherent perforated protective layer, keep the bowel moist, avoid unnecessary handling, and keep the dressing changes gentle.`
        },
        {
          title: 'Enteroatmospheric fistula',
          content: `An enteroatmospheric fistula is a fistula opening directly into an open abdomen, without overlying soft tissue. It cannot close spontaneously because there is no tract. Management follows the principles summarised by the acronym SNAP: control of Sepsis and skin, Nutrition, definition of the Anatomy, and Planned (procedure) surgery.

1. Control sepsis with drainage and antibiotics guided by culture.
2. Isolate the fistula effluent from the rest of the wound with fistula adaptors, a floating stoma, or improvised rings within a negative pressure dressing, so that the remainder of the wound can granulate and be grafted.
3. Provide nutrition, enteral where possible (fistuloclysis of distal bowel is an option), parenteral if needed, with replacement of fluid and electrolyte losses.
4. Protect the skin.
5. Allow the abdomen to mature, typically for six months or more, until the graft is soft and lifts from the bowel.
6. Perform definitive reconstruction with resection of the fistula, restoration of intestinal continuity and abdominal wall reconstruction, often in one combined operation by an experienced team.

Early attempts to repair the fistula in a hostile abdomen usually fail and may create more fistulae.`
        },
        {
          title: 'The planned ventral hernia pathway',
          content: `When fascial closure cannot be achieved, the staged approach popularised by trauma surgeons such as Fabian and Jernigan is used.

1. Stage one: temporary closure with absorbable mesh or a vacuum system until granulation covers the viscera, followed by a split-thickness skin graft directly onto the granulating bowel.
2. Stage two: a waiting interval, usually 6–12 months, during which nutrition and general health are restored and the adhesions mature; readiness is judged by the pinch test and by the graft becoming soft and mobile.
3. Stage three: definitive reconstruction by excision of the graft, careful dissection off the bowel, component separation and mesh reinforcement, with soft tissue rearrangement or flaps as needed.

The planned ventral hernia is a safe bridge but not a cure; the patient must be followed so that stage three actually happens, which is a real challenge where patients live far from hospital and pay out of pocket.`
        },
        {
          title: 'Single-stage repair in contamination',
          content: `For clean-contaminated and selected contaminated cases, such as hernia repair combined with stoma reversal or bowel resection, single-stage reconstruction with retromuscular macroporous synthetic mesh is now accepted by many hernia centres, supported by the randomised evidence noted above and by prospective series. The key requirements are complete source control, removal of all infected foreign material, a well-vascularised retromuscular plane separated from the bowel by the closed posterior layer, closure of the linea alba over the mesh, and healthy skin cover.

Gross purulence, an infected field with necrotic tissue, or an infected existing mesh generally calls for a staged approach: explant the infected mesh, debride, control sepsis, and reconstruct later. Infected macroporous polypropylene can sometimes be salvaged with drainage, antibiotics and negative pressure, whereas infected ePTFE and multifilament polyester usually must be removed.`
        },
        {
          title: 'Burst abdomen and acute fascial dehiscence',
          content: `Acute fascial dehiscence (burst abdomen) is separation of the fascial closure in the early postoperative period, with or without evisceration. Reported rates after midline laparotomy are of the order of a few per cent, and much higher after emergency surgery in septic, anaemic, malnourished patients, which describes a large share of laparotomies for typhoid perforation, obstructed bowel and trauma in Nigerian hospitals.

**Risk factors** are those of incisional hernia in an acute form: emergency operation, peritonitis, surgical site infection, malnutrition and hypoalbuminaemia, anaemia, jaundice, uraemia, steroid use, raised intra-abdominal pressure from ileus, cough or vomiting, and poor closure technique, especially sutures placed too close to the fascial edge or too far apart.

**Presentation** is classically a serosanguinous (salmon-pink) discharge from an apparently intact wound during the first postoperative week or two, followed by a gap in the fascia or frank evisceration. Dehiscence is often the first sign of an underlying anastomotic leak or intra-abdominal collection, which must be sought.

Management follows a sequence.

1. Cover eviscerated bowel with warm, moist sterile packs, reassure the patient, give analgesia and resuscitate.
2. Look for the cause: sepsis, leak, collection, ileus or compartment syndrome, with imaging where available.
3. In a patient fit for theatre with healthy fascia and no ongoing sepsis, explore, wash out, deal with any leak and reclose with a continuous slowly absorbable monofilament suture using a technique appropriate to the quality of the fascia; mesh reinforcement at reclosure is increasingly reported, but evidence is limited.
4. When the fascia is necrotic, the field is septic or closure would raise intra-abdominal pressure dangerously, do not force it: manage as an open abdomen with temporary abdominal closure, aiming for delayed fascial closure or a planned ventral hernia.
5. A contained dehiscence under intact skin in a frail patient may be managed conservatively, with a binder and wound care, accepting a later incisional hernia.

Retention (tension) sutures through all layers are still widely used in our setting, but they have not been shown convincingly to prevent dehiscence, they cause pain and skin injury, and they do not replace correct primary closure technique. The mortality of burst abdomen reflects the underlying sepsis more than the wound itself.`
        }
      ]
    },
    {
      title: 'Soft Tissue Cover and Flap Reconstruction',
      content: `The plastic surgeon is most valuable where the skin and subcutaneous tissue are missing, scarred, irradiated or infected, or where the defect is full thickness. Reconstructive options follow the reconstructive ladder and elevator, but in the abdominal wall the defect must be considered in two components: the myofascial layer and the skin.

| Defect | Typical cause | Preferred options |
|---|---|---|
| Skin and fat only, fascia intact | Necrotising infection, degloving, wound breakdown | Negative pressure, delayed closure, split-thickness skin graft, local flaps, abdominoplasty-type advancement |
| Fascia missing, skin adequate | Incisional hernia, burst abdomen | Component separation with mesh |
| Full thickness, small to moderate | Tumour resection, trauma | Component separation with mesh plus local or regional flap for skin |
| Full thickness, large | Sarcoma, desmoid, mesh infection explant, necrotising infection | Mesh or fascia lata for the fascial layer, pedicled thigh flap, free flap |
| Lower abdomen and suprapubic | Tumour, Fournier extension | Pedicled ALT, tensor fasciae latae, rectus femoris, gracilis for perineal component |
| Upper abdomen | Tumour, chest wall continuity | Latissimus dorsi (pedicled reach limited), free flap, extended thigh flaps rarely reach |`,
      subsections: [
        {
          title: 'Skin grafts and local tissue',
          content: `After debridement of necrotising soft tissue infection with intact fascia, the wound can be prepared with negative pressure wound therapy or simple moist dressings and covered with meshed split-thickness skin graft once a healthy granulating bed is present. This is cheap, reliable and often the correct definitive treatment in a sick patient.

Local tissue rearrangement includes undermining and advancement of abdominal skin flaps, rotation flaps from the flank, and abdominoplasty or panniculectomy techniques that excise scarred, ulcerated or redundant skin while closing the wound. When combined with component separation, preservation of the periumbilical perforators is essential, and the Huger zones guide which skin will survive. A vertical or fleur-de-lis panniculectomy allows removal of the midline scar and lateral excess at the same time but carries a significant wound complication rate in obese patients.

Tissue expansion of the lateral abdominal skin, placed between the external and internal oblique or in the subcutaneous plane, has been used to provide both skin and, in the intermuscular plane, myofascial advancement for staged reconstruction after a planned ventral hernia. It takes weeks to months and carries infection and extrusion risks.`
        },
        {
          title: 'Pedicled thigh flaps',
          content: `The thigh provides the workhorse pedicled flaps for the lower and middle abdomen, based on the lateral circumflex femoral system.

| Flap | Pedicle | Reach and use | Notes |
|---|---|---|---|
| Anterolateral thigh (ALT) | Descending branch of lateral circumflex femoral artery | Lower abdomen, suprapubic region, groin; reaches the umbilicus when raised with a long pedicle | Can include vastus lateralis and vascularised fascia lata for fascial repair; donor site often closes directly if width is modest |
| Tensor fasciae latae (TFL) | Ascending (transverse) branch of lateral circumflex femoral artery | Lower abdomen and groin | Provides strong fascia lata; distal tip unreliable; innervated version possible |
| Rectus femoris | Descending branch of lateral circumflex femoral artery to the muscle | Lower abdomen and suprapubic | May weaken terminal knee extension, mainly noticed by athletes; the vasti compensate partly |
| Vastus lateralis | Descending branch of lateral circumflex femoral artery | Fills dead space, groin | Often with ALT as chimeric flap |
| Subtotal thigh flap | Lateral circumflex femoral system | Very large lower abdominal defects | Large composite flap, rarely needed |

Pedicle length can be increased by tracing the descending branch to its origin and passing the flap through a tunnel under the rectus femoris and sartorius. Reach above the umbilicus is unreliable for pedicled thigh flaps, and the upper abdomen usually needs a free flap or a different pedicled flap.`
        },
        {
          title: 'Flaps for the upper abdomen and free flaps',
          content: `The pedicled latissimus dorsi flap can cover the upper lateral abdomen and lower chest wall; extended and reverse designs have been described but reach to the midline epigastrium is limited. Rectus abdominis flaps are generally not available because the muscle is part of the defect or its blood supply is compromised.

Free tissue transfer is used when pedicled options are exhausted or cannot reach.

- Free ALT or TFL with fascia lata, or a free latissimus dorsi, are common choices.
- Recipient vessels include the deep inferior epigastric vessels if intact, the femoral vessels or saphenous vein loop (arteriovenous loop) in the groin, the internal mammary vessels for epigastric defects, and the gastroepiploic vessels in selected cases.
- Innervated free flaps, such as the TFL coapted to an intercostal nerve, have been reported to restore dynamic function, but are uncommon.

In a resource-limited setting, microsurgery may not be available or safe, so knowledge of pedicled options and of staged skin grafting is essential.`
        },
        {
          title: 'Fascial substitutes from autologous tissue',
          content: `Before modern mesh, and still where mesh is contraindicated or unavailable, autologous fascial substitutes were used.

- Fascia lata, either as a free graft or included with a TFL or ALT flap, is strong and resists infection when vascularised.
- Dermal grafts (de-epithelialised skin) and the hernia sac itself have been used as an additional layer.
- Relaxing incisions in the anterior rectus sheath (the Gibson technique) and turnover flaps of the anterior sheath add tissue in the midline at the expense of strength elsewhere in the sheath.

Vascularised fascia carried within a flap is the most reliable autologous option in a contaminated full-thickness defect, especially after explantation of infected mesh.`
        }
      ]
    },
    {
      title: 'Postoperative Care, Complications and Prognosis',
      content: `### Perioperative care

- Antibiotic prophylaxis within 60 minutes before incision, typically a first-generation cephalosporin such as cefazolin 2 g intravenously (3 g in patients above 120 kg in many guidelines), redosed for long operations; extend or tailor for contaminated cases according to culture.
- Venous thromboembolism prophylaxis with mechanical methods and low molecular weight heparin, for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and body weight.
- Enhanced recovery principles: multimodal analgesia, regional techniques such as epidural or transversus abdominis plane catheters, early mobilisation and early feeding.
- Monitoring of airway pressures, urine output and, in giant repairs, bladder pressure in the first 24–48 hours.
- Closed suction drains in the retromuscular and subcutaneous spaces, removed when output is low.
- An abdominal binder is widely used for comfort, although evidence that it reduces seroma or recurrence is limited.
- Avoidance of heavy lifting for several weeks; advice should be individualised.`,
      subsections: [
        {
          title: 'Complications and their management',
          content: `| Complication | Features | Management |
|---|---|---|
| Surgical site infection | Erythema, discharge, fever, usually in the first two weeks | Open and drain, culture, antibiotics; negative pressure; macroporous mesh often salvageable |
| Seroma | Fluctuant swelling, commonest after onlay and wide undermining | Observe if asymptomatic; aspirate under sterile conditions if symptomatic; avoid repeated aspiration in the ward without asepsis |
| Skin necrosis and dehiscence | Dusky skin edges, especially after open anterior release | Debride, negative pressure, graft or secondary closure; prevent by perforator preservation |
| Haematoma | Swelling, drain output, falling haemoglobin | Correct coagulopathy, re-explore if expanding |
| Abdominal compartment syndrome | Rising airway pressure, oliguria, bladder pressure above 20 mmHg with organ dysfunction | Sedation and paralysis, decompress stomach and bowel, consider opening the repair |
| Enterotomy and fistula | Missed enterotomy presents with peritonitis or enteric discharge | Re-exploration, repair or resection; may require mesh removal |
| Mesh infection | Chronic sinus, abscess, exposed mesh | Drainage and negative pressure; explantation for ePTFE, multifilament or failed salvage |
| Recurrence | Bulge, often at the mesh edge or along the release | Imaging, re-optimisation and redo repair with wider overlap or TAR |
| Lateral bulge or hernia | After anterior release or semilunar line injury | CT diagnosis; difficult revision with large retromuscular or preperitoneal mesh |
| Chronic pain | Persistent beyond three months | Neuropathic analgesia, nerve blocks, removal of painful transfascial sutures or tacks |
| Respiratory failure | After closure of loss-of-domain hernias | Ventilatory support, prevention by preoperative expansion and staged release |`
        },
        {
          title: 'Prognosis and outcome measures',
          content: `Recurrence after modern retromuscular mesh repair is considerably lower than after suture repair, but published rates vary widely with defect size, contamination, follow-up length and method of detection. Recurrence continues to accumulate for years, so short follow-up underestimates it. Surgical site occurrence remains common after complex repair, particularly in obese patients, smokers and contaminated cases. Patient-reported outcomes, including the Hernia-Related Quality-of-Life Survey and the Carolinas Comfort Scale, show that successful reconstruction improves pain, function and body image.

Factors associated with poor outcome include obesity, smoking, diabetes, contamination, previous repairs, surgical site infection, bridging, inadequate overlap and the use of onlay or inlay techniques. In our setting, delayed presentation, limited access to mesh and imaging, and loss to follow-up add further risk, and units should audit their own recurrence and complication rates rather than rely on figures from other health systems.`
        }
      ]
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Abdominal wall reconstruction must be adapted to the patient and the setting. The principles are the same, but the priorities and the available tools differ.`,
      subsections: [
        {
          title: 'Children',
          content: `Umbilical hernia is common in infants, particularly in children of African descent, and most close spontaneously in early childhood. Repair is usually recommended if the hernia persists beyond about 4–5 years of age, is very large, or causes incarceration; practice varies between centres. Strapping with coins or binders, a common traditional practice, does not hasten closure and may damage the skin.

Congenital abdominal wall defects are managed by paediatric surgeons, but plastic surgeons may contribute to reconstruction.

| Feature | Gastroschisis | Exomphalos (omphalocele) |
|---|---|---|
| Location | Right of an intact umbilical cord | Through the umbilical ring, cord inserts into the sac |
| Covering | None; bowel exposed and often thickened | Sac of amnion and peritoneum, unless ruptured |
| Associated anomalies | Uncommon apart from intestinal atresia | Common: cardiac, chromosomal, Beckwith–Wiedemann |
| Initial management | Protect bowel, fluids, primary reduction or silo | Protect sac, investigate anomalies, primary or staged closure, or escharotic treatment for giant defects |

In low-resource settings, giant exomphalos is often treated conservatively by encouraging epithelialisation of the sac with topical agents, accepting a ventral hernia that is repaired later in childhood. Prune belly syndrome involves deficient abdominal wall musculature with urinary tract anomalies and cryptorchidism, and abdominoplasty techniques improve appearance and possibly function. In older children with incisional hernias, mesh is used more selectively and growth must be considered.`
        },
        {
          title: 'Pregnancy and women of childbearing age',
          content: `Incisional hernias after caesarean section and myomectomy are common in Nigerian practice. Elective repair of an asymptomatic hernia is usually deferred until childbearing is complete, because pregnancy after repair increases the risk of recurrence, although mesh repair does not preclude a later pregnancy. During pregnancy, an uncomplicated hernia is managed conservatively and repaired after delivery; incarceration requires surgery regardless of gestation. Rectus diastasis is common after pregnancy, is not a hernia, and is treated first with physiotherapy; surgical plication, usually combined with abdominoplasty, is reserved for persistent symptomatic or cosmetic cases.

Desmoid tumours of the abdominal wall often occur in young women during or after pregnancy and in familial adenomatous polyposis. Active surveillance is now the initial approach for many stable desmoids, with surgery reserved for progressive or symptomatic tumours, and reconstruction after resection uses mesh and, if necessary, flaps.`
        },
        {
          title: 'The elderly and the frail',
          content: `Older patients have reduced physiological reserve, more cardiopulmonary disease and a higher risk of delirium and prolonged recovery. For asymptomatic or minimally symptomatic hernias, watchful waiting is reasonable, because the risk of incarceration in a wide-necked incisional hernia is relatively low. When surgery is needed, the simplest operation that achieves the goal is preferred, and frailty assessment, prehabilitation and careful anaesthetic planning are essential. Emergency presentation with incarceration carries a much higher mortality than elective repair, which is one argument for timely elective repair in fit older patients with narrow-necked or symptomatic hernias.`
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Many of the tools described in high-income literature are unavailable or unaffordable in Nigerian public hospitals, where patients often pay for consumables themselves. Good reconstruction is still possible.

- Investigate with what is available: careful clinical examination, ultrasound, and CT when affordable; plan for the posterior release on the table if CT cannot be obtained.
- Optimise patiently: smoking cessation, diabetes control, nutrition and treatment of anaemia are cheap and highly effective.
- Use progressive preoperative pneumoperitoneum when botulinum toxin is unaffordable; it requires only a catheter, a filter and air.
- Prefer retromuscular repair with a standard macroporous polypropylene mesh, which is relatively inexpensive and performs well; biologic mesh is rarely justified.
- Improvise negative pressure with gauze, a perforated plastic sheet, drains and wall suction, while ensuring bowel protection and safe suction pressures.
- Use the Bogotá bag or a vacuum pack for the open abdomen and aim for early fascial closure.
- Skin graft granulating wounds early to shorten hospital stay.
- Use pedicled thigh flaps rather than free flaps where microsurgical capacity is limited.
- Work as a team with general surgery, anaesthesia, dietetics, nursing and physiotherapy, and audit outcomes.

Sterilised mosquito net mesh has been studied in groin hernia repair in low-income countries. Its use in complex ventral reconstruction should be undertaken only within institutional approval and with informed consent.`
        }
      ]
    }
  ],
  keyPoints: [
    'Incisional hernia is the commonest long-term complication of laparotomy, and its prevention begins with small-bite continuous closure at a suture to wound length ratio of at least 4:1',
    'Mesh repair roughly halves long-term recurrence compared with suture repair of incisional hernia, so mesh reinforcement is standard for all but very small defects',
    'Describe every defect with the EHS classification (M1–M5, L1–L4, W1–W3, recurrence), the VHWG risk grade, the CDC wound class and, when relevant, loss of domain ratios on CT',
    'Loss of domain is usually defined by a Tanaka ratio of 25% or more or a Sabbagh ratio of 20% or more, and should prompt consideration of preoperative botulinum toxin or progressive pneumoperitoneum',
    'Optimisation before elective repair (smoking cessation for at least 4 weeks, HbA1c control, weight reduction, nutrition, treatment of skin and infection) is the most powerful way to reduce complications',
    'The sublay retromuscular position, with wide overlap of at least 5 cm, gives the lowest recurrence and infection rates; inlay and bridged repairs perform worst',
    'Anterior component separation divides the external oblique lateral to the linea semilunaris; Ramirez reported about 5, 10 and 3 cm of unilateral advancement in the upper, middle and lower abdomen',
    'Transversus abdominis release divides the posterior sheath and transversus medial to the neurovascular bundles, preserving rectus innervation and skin perforators and allowing very wide mesh placement',
    'Classical open anterior release divides the periumbilical perforators and causes skin necrosis; perforator-sparing and endoscopic variants reduce wound complications',
    'In clean-contaminated and contaminated single-stage repair, retromuscular synthetic mesh has outperformed biologic mesh in randomised evidence; infected or grossly septic fields need staging',
    'The open abdomen should be closed early with active temporary closure and fascial traction to avoid frozen abdomen and enteroatmospheric fistula, graded by the Björck classification',
    'Full-thickness lower abdominal defects are reconstructed with mesh or fascia lata plus pedicled ALT, TFL or rectus femoris flaps; the upper abdomen usually needs a free flap'
  ],
  examTips: [
    'When presented with a hernia in a viva, describe it in a structured way: location by EHS zone, width class, recurrence, skin quality, contamination, loss of domain and patient risk, then give your plan',
    'Be able to draw the rectus sheath above and below the arcuate line and show exactly where each release is made, including the neurovascular bundles between the internal oblique and transversus',
    'Know the Amid mesh classification and explain why infected macroporous polypropylene can often be salvaged whereas infected ePTFE must usually be removed',
    'Quote the landmark evidence correctly by name: Luijendijk and Burger for mesh versus suture, STITCH for small bites, PRIMA for prophylactic mesh, and the 2022 randomised trial of synthetic versus biologic mesh in contaminated fields',
    'Give the WSACS definitions of intra-abdominal hypertension and abdominal compartment syndrome and describe the correct technique of bladder pressure measurement',
    'Adapt your answer to the Nigerian setting: mention pneumoperitoneum when botulinum toxin is unaffordable, improvised negative pressure, pedicled thigh flaps, and the cost of biologic mesh',
    'Do not forget the staged approach: a septic abdomen is not the place for definitive reconstruction, and examiners reward candidates who prioritise sepsis control'
  ],
  clinicalPearls: [
    'The pinch test is the simplest guide to timing after a planned ventral hernia: when the skin graft lifts freely off the bowel, the adhesions have matured enough for safe dissection',
    'Start the transversus abdominis release in the upper abdomen, where the transversus is muscular medial to the linea semilunaris and is easiest to identify',
    'Always identify the perforating neurovascular bundles before dividing the posterior sheath; dividing lateral to them denervates the rectus and produces a lateral bulge',
    'A rising peak airway pressure during fascial closure is a warning of abdominal compartment syndrome; release further, reduce visceral volume or bridge rather than force closure',
    'Preserve the periumbilical perforators whenever possible; most skin necrosis after component separation is a self-inflicted vascular injury',
    'Close the posterior layer meticulously during TAR; small holes allow bowel to herniate into the retromuscular space and contact the mesh',
    'In the open abdomen, isolate an enteroatmospheric fistula from the rest of the wound so that the surrounding granulation can be grafted, and wait at least six months before definitive repair',
    'A CT taken with Valsalva often reveals additional defects and the true width; measure the rectus widths as well as the defect to predict whether a Rives–Stoppa alone will close'
  ],
  commonMistakes: [
    'Operating electively on a patient who is still smoking, has uncontrolled diabetes or has an untreated skin infection, then attributing the failure to the technique',
    'Bridging a defect with an inlay mesh sutured to the fascial edges instead of restoring the linea alba and placing mesh in the sublay plane',
    'Using too small a mesh with overlap of less than 5 cm, so that the hernia recurs at the mesh edge',
    'Dividing the posterior rectus sheath lateral to the neurovascular bundles or cutting through the linea semilunaris, creating a lateral hernia worse than the original defect',
    'Raising wide subcutaneous flaps in an obese smoker, dividing all the periumbilical perforators, and causing extensive skin necrosis',
    'Placing permanent synthetic mesh in a grossly infected field or attempting definitive repair of an enteroatmospheric fistula in a hostile, immature abdomen',
    'Ignoring loss of domain and forcing closure, leading to abdominal compartment syndrome and respiratory failure',
    'Placing foam or synthetic mesh directly on exposed bowel in the open abdomen, causing fistula'
  ],
  references: [
    'Ramirez OM, Ruas E, Dellon AL. "Components separation" method for closure of abdominal-wall defects: an anatomic and clinical study. Plast Reconstr Surg. 1990;86(3):519–526.',
    'Novitsky YW, Elliott HL, Orenstein SB, Rosen MJ. Transversus abdominis muscle release: a novel approach to posterior component separation during complex abdominal wall reconstruction. Am J Surg. 2012;204(5):709–716.',
    'Muysoms FE, Miserez M, Berrevoet F, et al. Classification of primary and incisional abdominal wall hernias. Hernia. 2009;13(4):407–414.',
    'Ventral Hernia Working Group; Breuing K, Butler CE, Ferzoco S, et al. Incisional ventral hernias: review of the literature and recommendations regarding the grading and technique of repair. Surgery. 2010;148(3):544–558.',
    'Luijendijk RW, Hop WC, van den Tol MP, et al. A comparison of suture repair with mesh repair for incisional hernia. N Engl J Med. 2000;343(6):392–398.',
    'Burger JW, Luijendijk RW, Hop WC, et al. Long-term follow-up of a randomized controlled trial of suture versus mesh repair of incisional hernia. Ann Surg. 2004;240(4):578–583.',
    'Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.',
    'Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.',
    'Rosen MJ, Krpata DM, Petro CC, et al. Biologic vs synthetic mesh for single-stage repair of contaminated ventral hernias: a randomized clinical trial. JAMA Surg. 2022;157(4):293–301.',
    'Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.',
    'Henriksen NA, Montgomery A, Kaufmann R, et al. Guidelines for treatment of umbilical and epigastric hernias from the European Hernia Society and Americas Hernia Society. Br J Surg. 2020;107(3):171–190.',
    'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190–1206.',
    'Björck M, Kirkpatrick AW, Cheatham M, et al. Amended classification of the open abdomen. Scand J Surg. 2016;105(1):5–10.',
    'Tanaka EY, Yoo JH, Rodrigues AJ Jr, et al. A computerized tomography scan method for calculating the hernia sac and abdominal cavity volume in complex large incisional hernia with loss of domain. Hernia. 2010;14(1):63–69.',
    'Huger WE Jr. The anatomic rationale for abdominal lipectomy. Am Surg. 1979;45(9):612–617.',
    'Sabbagh C, Dumont F, Robert B, et al. Peritoneal volume is predictive of tension-free fascia closure of large incisional hernias with loss of domain: a prospective study. Hernia. 2011;15(5):559–565.',
    'Kanters AE, Krpata DM, Blatnik JA, Novitsky YW, Rosen MJ. Modified hernia grading scale to stratify surgical site occurrence after open ventral hernia repairs. J Am Coll Surg. 2012.',
    'Jernigan TW, Fabian TC, Croce MA, et al. Staged management of giant abdominal wall defects: acute and long-term results. Ann Surg. 2003.',
    'Neligan PC (ed). Plastic Surgery. 4th ed. Volume 4: Trunk and Lower Extremity. Elsevier; 2018.',
    'Rosen MJ (ed). Atlas of Abdominal Wall Reconstruction. 2nd ed. Elsevier; 2017.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old trader has an incisional hernia after an emergency midline laparotomy. CT shows a single midline defect extending from 2 cm above to 2 cm below the umbilicus, with a maximum width of 11 cm. He has had no previous repair. Using the European Hernia Society classification, how is this hernia best described?',
      options: [
        'M2, W2, not recurrent',
        'M4, W2, not recurrent',
        'M3, W3, not recurrent',
        'M3, W2, recurrent',
        'L2, W3, not recurrent'
      ],
      correctAnswer: 2,
      explanation: 'The umbilical zone M3 extends from 3 cm above to 3 cm below the umbilicus, and this defect lies entirely within it; a width of more than 10 cm makes it W3, and it is a first presentation, so not recurrent. M2 is epigastric and M4 infraumbilical, neither of which describes the location, and W2 covers only 4–10 cm. L2 is a lateral flank zone, inappropriate for a midline defect. When a defect spans zones, each zone is listed.'
    },
    {
      id: 'q2',
      question: 'A 52-year-old woman is planned for elective repair of a large incisional hernia. She smokes ten cigarettes a day, her HbA1c is 10.2%, BMI is 38 kg/m2 and she has intertrigo under the panniculus. The hernia is reducible and asymptomatic apart from a dragging sensation. What is the most appropriate next step?',
      options: [
        'Defer surgery and begin an optimisation programme for smoking, glycaemic control, weight and skin',
        'Proceed with transversus abdominis release using biologic mesh to offset the infection risk',
        'Proceed with open anterior component separation and onlay mesh within two weeks',
        'Perform an emergency laparoscopic intraperitoneal onlay mesh repair',
        'Perform suture repair alone to avoid mesh infection'
      ],
      correctAnswer: 0,
      explanation: 'An asymptomatic reducible hernia allows time to correct modifiable risk factors, which are the strongest determinants of wound complications and recurrence. Smoking cessation for at least four weeks, better glycaemic control, weight reduction and treatment of intertrigo come first. Biologic mesh does not neutralise these risks and is costly. Wide undermining for anterior release in an obese smoker invites skin necrosis. There is no emergency, and suture repair has unacceptably high recurrence.'
    },
    {
      id: 'q3',
      question: 'During a Rives–Stoppa dissection, the resident proposes to incise the posterior rectus sheath along the linea semilunaris to gain more lateral space. Why is this dangerous?',
      options: [
        'It devascularises the periumbilical skin by dividing the deep inferior epigastric perforators',
        'It enters the peritoneal cavity and causes bowel injury in every case',
        'It divides the external oblique aponeurosis and weakens the inguinal canal',
        'It divides the segmental nerves entering the rectus and can disrupt the linea semilunaris, causing denervation and a lateral hernia',
        'It divides the superior epigastric artery and causes rectus necrosis'
      ],
      correctAnswer: 3,
      explanation: 'The thoracoabdominal nerves run between the internal oblique and transversus and enter the rectus near the lateral edge of the posterior sheath. Incising at the linea semilunaris divides them and may breach the semilunar line, producing rectus denervation and a lateral hernia. The periumbilical perforators run through the rectus anteriorly and are not divided by retrorectus dissection. The external oblique is superficial and untouched. The superior epigastric artery runs within the sheath and is not the issue.'
    },
    {
      id: 'q4',
      question: 'A 60-year-old man with a BMI of 34 kg/m2 has a W3 midline incisional hernia and old bilateral subcostal scars across the upper abdominal skin. After a retrorectus dissection, the posterior sheaths cannot be approximated in the midline without tension. Which technique is most appropriate to extend the repair?',
      options: [
        'Open anterior component separation with wide bilateral subcutaneous flaps',
        'Transversus abdominis release, dividing the posterior sheath and transversus medial to the neurovascular bundles',
        'Inlay bridging with polypropylene mesh sutured to the fascial edges',
        'Closure of the posterior sheath under tension with interrupted heavy sutures',
        'Abandon the repair and create a planned ventral hernia with a skin graft'
      ],
      correctAnswer: 1,
      explanation: 'Transversus abdominis release is the natural extension of the retrorectus dissection already performed, allowing medial advancement of the posterior layer and a very wide retromuscular mesh while preserving innervation and skin perforators. Open anterior release would need wide flaps across scarred skin in an obese patient, dividing the periumbilical perforators and risking skin necrosis. Inlay bridging has the highest recurrence. Forced closure under tension tears and recurs. A planned ventral hernia suits septic or open abdomens, not clean elective repair.'
    },
    {
      id: 'q5',
      question: 'Two weeks after open anterior component separation with wide subcutaneous flaps in a 110 kg smoker, the central skin around the umbilicus becomes black and the wound dehisces. Which anatomical factor best explains this complication?',
      options: [
        'Injury to the superficial inferior epigastric vessels in Huger zone II',
        'Division of the intercostal nerves causing trophic skin changes',
        'Occlusion of the superficial circumflex iliac artery by the drain',
        'Release of the external oblique, which supplies the overlying skin directly',
        'Division of the periumbilical perforators of the deep inferior epigastric artery, leaving central skin dependent on lateral Huger zone III supply'
      ],
      correctAnswer: 4,
      explanation: 'Raising wide flaps to reach the linea semilunaris divides the deep inferior epigastric perforators, the main supply to Huger zone I, so the central skin relies on distant intercostal and lumbar vessels. Obesity and smoking further reduce perfusion, causing necrosis. Superficial inferior epigastric and circumflex iliac vessels supply mainly the lower abdomen and do not explain periumbilical necrosis. Nerve division does not cause early necrosis, and the external oblique does not directly supply the skin.'
    },
    {
      id: 'q6',
      question: 'A 38-year-old woman needs repair of an incisional hernia combined with reversal of a loop ileostomy (a clean-contaminated field). The unit can afford either biologic mesh or a standard macroporous polypropylene mesh. Based on current randomised evidence, what is the best approach?',
      options: [
        'Biologic mesh placed as an inlay bridge',
        'Retromuscular macroporous synthetic mesh with closure of the linea alba over it',
        'Expanded PTFE mesh in the intraperitoneal position',
        'Suture repair alone with delayed mesh placement in six months',
        'Onlay heavyweight polypropylene with wide subcutaneous undermining'
      ],
      correctAnswer: 1,
      explanation: 'The 2022 randomised trial of single-stage repair in clean-contaminated and contaminated fields found lower two-year recurrence with retromuscular synthetic mesh than with biologic mesh, without excess wound infection. Bridging biologic mesh has particularly high recurrence. ePTFE is microporous and usually must be removed if infected. Suture repair carries high recurrence and a second operation. Onlay with wide undermining increases seroma and infection, especially in a contaminated case.'
    },
    {
      id: 'q7',
      question: 'A patient with a chronic discharging sinus 18 months after an incisional hernia repair has CT showing fluid surrounding an intraperitoneal expanded PTFE mesh. Cultures grow Staphylococcus aureus. What is the most appropriate definitive management?',
      options: [
        'Prolonged oral antibiotics and observation',
        'Percutaneous drainage and negative pressure therapy to salvage the mesh',
        'Excision of the sinus tract alone with primary closure',
        'Explantation of the infected mesh, debridement and staged or delayed reconstruction',
        'Placement of an additional onlay mesh to reinforce the area'
      ],
      correctAnswer: 3,
      explanation: 'Expanded PTFE is an Amid type II microporous mesh: bacteria can enter the pores but leucocytes cannot, so the infection cannot be cleared and the mesh must be removed, followed by debridement and delayed or carefully staged reconstruction. Antibiotics alone and sinus excision leave the infected foreign body. Drainage and negative pressure may salvage macroporous polypropylene, not ePTFE. Adding mesh in an infected field compounds the problem.'
    },
    {
      id: 'q8',
      question: 'A 48-year-old man has a giant incisional hernia. CT volumetry gives a hernia sac volume of 3,000 mL and an abdominal cavity volume of 9,000 mL. Which adjunct is most appropriate before planned transversus abdominis release in a unit where botulinum toxin is unaffordable?',
      options: [
        'Progressive preoperative pneumoperitoneum over 1–3 weeks',
        'Preoperative abdominal binder worn for six weeks',
        'Immediate surgery with forced closure and postoperative ventilation',
        'Preoperative tissue expansion of the thigh',
        'No adjunct, because the ratio is below the threshold for loss of domain'
      ],
      correctAnswer: 0,
      explanation: 'The Tanaka ratio here is 3,000 divided by 9,000, about 33%, above the 25% threshold, indicating loss of domain. Progressive preoperative pneumoperitoneum is cheap, stretches the wall and adhesions and preconditions the diaphragm, making it suitable where botulinum toxin is unaffordable. A binder does not expand the cavity. Forced closure risks compartment syndrome and respiratory failure. Thigh expansion is irrelevant, and stating that no adjunct is needed misreads the ratio.'
    },
    {
      id: 'q9',
      question: 'Six hours after repair of a giant incisional hernia with loss of domain, a ventilated patient has rising peak airway pressures, urine output of 10 mL per hour and a bladder pressure of 24 mmHg. What is the diagnosis?',
      options: [
        'Grade II intra-abdominal hypertension without compartment syndrome',
        'Hypovolaemia from third-space losses',
        'Tension pneumothorax from central line insertion',
        'Postoperative ileus',
        'Abdominal compartment syndrome'
      ],
      correctAnswer: 4,
      explanation: 'WSACS defines abdominal compartment syndrome as sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction; here there is respiratory and renal dysfunction with a pressure of 24 mmHg. Grade II intra-abdominal hypertension covers 16–20 mmHg. Hypovolaemia causes oliguria but not raised bladder pressure and airway pressures. Tension pneumothorax would cause unilateral signs and haemodynamic collapse rather than a raised bladder pressure. Ileus alone does not explain organ failure.'
    },
    {
      id: 'q10',
      question: 'A 30-year-old man had a damage-control laparotomy for a gunshot wound four days ago. The bowel is oedematous but viable, there is no leak, and the viscera are not yet adherent to the wall. Which Björck grade applies, and what is the priority?',
      options: [
        'Grade 3; accept a frozen abdomen and skin graft',
        'Grade 4; isolate the fistula',
        'Grade 1A; active temporary closure with fascial traction aiming for early fascial closure',
        'Grade 2C; urgent resection of the leaking segment',
        'Grade 1C; immediate permanent mesh bridging'
      ],
      correctAnswer: 2,
      explanation: 'A clean open abdomen without fixation of the viscera and without enteric leak is Björck grade 1A. The priority is to prevent fascial lateralisation and adhesion by active temporary closure, ideally negative pressure with fascial traction, with early definitive fascial closure. Grades 3 and 4 describe frozen abdomen and established fistula. Grade 1C and 2C imply enteric leak, which is absent. Permanent mesh bridging at this stage is inappropriate.'
    },
    {
      id: 'q11',
      question: 'A 28-year-old woman has a desmoid tumour in the lower right rectus abdominis that has grown steadily and become painful despite a period of active surveillance and medical therapy. Full-thickness resection leaves a 12 by 10 cm defect below the umbilicus including skin. Which reconstruction is most appropriate?',
      options: [
        'Mesh or vascularised fascia lata for the fascial layer with a pedicled anterolateral thigh flap for skin',
        'Split-thickness skin graft directly over the bowel',
        'Pedicled latissimus dorsi flap alone',
        'Primary closure under tension after anterior release',
        'Free radial forearm flap without fascial repair'
      ],
      correctAnswer: 0,
      explanation: 'A full-thickness lower abdominal defect needs both a fascial layer and skin cover. Mesh or vascularised fascia lata restores the fascia, and a pedicled ALT based on the descending branch of the lateral circumflex femoral artery reliably reaches the infraumbilical region. Skin grafting onto bowel accepts a ventral hernia. The pedicled latissimus does not reliably reach the lower abdomen. Forced primary closure risks dehiscence. A radial forearm flap is thin and small, and omitting fascial repair guarantees a hernia.'
    },
    {
      id: 'q12',
      question: 'A 3-year-old Nigerian boy has a reducible umbilical hernia with a 1 cm fascial ring. His grandmother has been strapping a coin over it. The parents ask about surgery. What is the best advice?',
      options: [
        'Immediate mesh repair because spontaneous closure is unlikely after age two',
        'Continue the coin strapping, which accelerates closure',
        'Observation, as most close spontaneously; repair if it persists beyond about 4–5 years, enlarges or incarcerates',
        'Laparoscopic repair before school entry regardless of size',
        'Urgent ultrasound to exclude exomphalos'
      ],
      correctAnswer: 2,
      explanation: 'Umbilical hernia is very common in African children and most small hernias close spontaneously during early childhood, so observation is appropriate, with repair if it persists beyond about four to five years, is very large or incarcerates. Mesh is not used routinely in young children. Coin strapping does not hasten closure and can damage the skin. Laparoscopic repair regardless of size is unnecessary, and exomphalos is a neonatal defect with a sac, not a reducible hernia in a toddler.'
    },
    {
      id: 'q13',
      question: 'During elective transversus abdominis release, the posterior layer has several small tears. The surgeon plans to place the mesh without repairing them. What is the main risk?',
      options: [
        'Denervation of the rectus muscle',
        'Necrosis of the central abdominal skin',
        'Rupture of the linea semilunaris',
        'Excessive tension at the midline closure',
        'Herniation of bowel through the holes into the retromuscular space with mesh contact, obstruction or fistula'
      ],
      correctAnswer: 4,
      explanation: 'The closed posterior layer separates the viscera from the retromuscular mesh. Unrepaired holes allow bowel to herniate into the space, where it may become obstructed or adhere to the mesh and erode, producing fistula. Denervation results from cutting too laterally, not from posterior layer tears. Skin necrosis is a consequence of perforator division, not TAR. Linea semilunaris disruption is a separate technical error, and tears do not increase midline tension.'
    },
    {
      id: 'q14',
      question: 'A 35-year-old woman, eight months after a burst abdomen managed with absorbable mesh and split-thickness skin graft over granulating bowel, wishes to proceed with definitive repair. Which finding best indicates readiness?',
      options: [
        'The graft has taken completely without areas of breakdown',
        'The graft is soft and can be pinched up off the underlying bowel',
        'Her serum albumin is above 30 g/L',
        'The defect has shrunk to less than 10 cm',
        'She has had no fever for one month'
      ],
      correctAnswer: 1,
      explanation: 'The pinch test, in which the skin graft can be lifted freely from the underlying bowel, indicates that the adhesions have matured and a safe plane exists, typically 6–12 months after grafting. Complete graft take is necessary but occurs early and does not imply a dissectible plane. Albumin and absence of fever reflect general condition but do not guarantee safe dissection. Defect width alone does not indicate readiness.'
    },
    {
      id: 'q15',
      question: 'An open abdomen after laparotomy for typhoid perforation has developed an enteroatmospheric fistula in the middle of the granulating wound two weeks after the laparotomy. The patient is septic and malnourished. What is the most appropriate approach?',
      options: [
        'Immediate laparotomy to resect the fistula and close the abdomen',
        'Direct suture repair of the fistula opening',
        'Place biologic mesh over the fistula to seal it',
        'Control sepsis, isolate the effluent, nutritional support and skin protection, then delayed definitive surgery after maturation',
        'Apply foam negative pressure directly over the fistula and bowel'
      ],
      correctAnswer: 3,
      explanation: 'An enteroatmospheric fistula in a fresh hostile abdomen is managed by sepsis control, nutrition, definition of anatomy and planned delayed surgery. Effluent is isolated with fistula adaptors or a floating stoma so the rest of the wound can granulate and be grafted, and definitive resection is delayed for about six months. Early laparotomy, direct suture repair and mesh sealing usually fail and may create new fistulae. Foam applied directly to bowel causes further fistulas.'
    },
    {
      id: 'q16',
      question: 'Which statement about the anatomy of the rectus sheath below the arcuate line is correct?',
      options: [
        'The posterior sheath is formed by the transversus aponeurosis alone',
        'The internal oblique aponeurosis splits around the rectus',
        'The rectus lies directly on the peritoneum with no fascial layer',
        'All three flat muscle aponeuroses pass anterior to the rectus, leaving only transversalis fascia posteriorly',
        'The external oblique aponeurosis passes posterior to the rectus'
      ],
      correctAnswer: 3,
      explanation: 'Below the arcuate line, all three aponeuroses pass anterior to the rectus, so posteriorly there is only transversalis fascia, preperitoneal fat and peritoneum. This is why retrorectus dissection there enters the preperitoneal plane and the posterior layer is thin. The internal oblique splits only above the arcuate line. The transversus aponeurosis contributes to the posterior sheath only above the line. Transversalis fascia is still present, and the external oblique always remains anterior.'
    },
    {
      id: 'q17',
      question: 'A 55-year-old man has a recurrent incisional hernia after previous onlay mesh repair. At operation, the onlay mesh is well incorporated and uninfected, and the recurrence is at its lower edge. Which principle most likely explains the recurrence?',
      options: [
        'Inadequate mesh overlap beyond the defect edge',
        'Use of a macroporous polypropylene mesh',
        'Fixation of the mesh with slowly absorbable sutures',
        'Placement of drains in the subcutaneous plane',
        'Preservation of the periumbilical perforators'
      ],
      correctAnswer: 0,
      explanation: 'Recurrence at the edge of a well-incorporated mesh is the classic result of insufficient overlap; at least 5 cm, and more for large defects, is recommended. Macroporous polypropylene integrates well and is the preferred material. Slowly absorbable fixation is acceptable once the mesh is integrated. Drains reduce seroma and do not cause recurrence. Preservation of perforators reduces skin complications and has no bearing on recurrence at the mesh edge.'
    },
    {
      id: 'q18',
      question: 'A 26-year-old woman, who plans further pregnancies, has an asymptomatic 3 cm incisional hernia in a Pfannenstiel scar after caesarean section. What is the most appropriate advice?',
      options: [
        'Urgent mesh repair before the next pregnancy is mandatory',
        'Laparoscopic intraperitoneal mesh repair during the next pregnancy',
        'Defer elective repair until childbearing is complete unless symptoms or complications develop',
        'Rectus plication and abdominoplasty now',
        'Suture repair now with mesh after the final pregnancy'
      ],
      correctAnswer: 2,
      explanation: 'An asymptomatic hernia in a woman planning further pregnancies is usually managed expectantly, with elective repair after childbearing, because pregnancy increases recurrence risk; incarceration would demand surgery at any time. Urgent repair is not mandatory. Elective repair during pregnancy is avoided. Plication with abdominoplasty treats diastasis, not a fascial defect, and is premature. Suture repair now adds an operation with high recurrence.'
    },
    {
      id: 'q19',
      question: 'A 62-year-old man had a flank incision for nephrectomy. He now has a diffuse bulge of the right flank. CT shows no fascial defect, with thinned and atrophic lateral muscles. What is the most likely diagnosis?',
      options: [
        'L2 incisional hernia',
        'Spigelian hernia',
        'Rectus diastasis',
        'Desmoid tumour',
        'Denervation pseudohernia'
      ],
      correctAnswer: 4,
      explanation: 'A diffuse bulge after a flank incision with atrophic lateral muscles but no fascial defect is a denervation pseudohernia from injury to the segmental nerves. An L2 incisional hernia requires a defect. A Spigelian hernia passes through the linea semilunaris below the umbilicus and is a true defect. Rectus diastasis is a midline widening of the linea alba. A desmoid is a solid mass that would be visible on CT.'
    },
    {
      id: 'q20',
      question: 'Which mesh characteristic most explains why an infected lightweight macroporous polypropylene mesh can often be salvaged with drainage and negative pressure therapy?',
      options: [
        'Its antibacterial coating kills organisms',
        'Its pores, above 75 µm, allow macrophages and neutrophils to enter and clear bacteria',
        'It is absorbed within weeks, removing the infected material',
        'It is biologic and remodels into host tissue',
        'It is impermeable to bacteria'
      ],
      correctAnswer: 1,
      explanation: 'Amid type I monofilament macroporous meshes have pores above 75 µm that admit leucocytes and fibrovascular tissue, so host defences can clear infection and many infected meshes can be salvaged. Standard polypropylene has no antibacterial coating and is permanent, not absorbable. It is synthetic, not biologic. No mesh is impermeable to bacteria; microporous ePTFE admits bacteria but excludes leucocytes, which is why it usually must be removed.'
    },
    {
      id: 'q21',
      question: 'During midline laparotomy closure in a high-risk patient, which closure technique is recommended by the European Hernia Society to reduce incisional hernia?',
      options: [
        'Interrupted large bites with braided absorbable suture',
        'Continuous small bites with slowly absorbable monofilament suture, suture to wound length ratio at least 4:1',
        'Mass closure with rapidly absorbable suture',
        'Layered closure of peritoneum and fascia separately',
        'Continuous large bites 2 cm apart with non-absorbable braided suture'
      ],
      correctAnswer: 1,
      explanation: 'The EHS guideline, supported by the STITCH trial, recommends a continuous small-bites technique with slowly absorbable monofilament suture, taking bites of about 5 mm from the wound edge at 5 mm intervals and achieving a suture to wound length ratio of at least 4:1; large bites, interrupted closure, rapidly absorbable sutures and braided materials are associated with more incisional hernias or sinus formation, and separate peritoneal closure gives no benefit.'
    },
    {
      id: 'q22',
      question: 'A 40-year-old woman requires debridement of necrotising fasciitis of the lower abdominal wall after caesarean section. The rectus sheath is intact after debridement, leaving a 25 by 15 cm area of exposed fascia. She is stable after five days. What is the most appropriate reconstruction?',
      options: [
        'Free latissimus dorsi flap',
        'Transversus abdominis release with retromuscular mesh',
        'Bilateral pedicled ALT flaps',
        'Immediate abdominoplasty closure under tension',
        'Wound bed preparation with dressings or negative pressure, then meshed split-thickness skin graft'
      ],
      correctAnswer: 4,
      explanation: 'With intact, healthy fascia, the defect involves only skin and fat. Once the bed granulates or is clean, a meshed split-thickness skin graft provides reliable, inexpensive cover, with later revision if needed. Free or pedicled flaps are unnecessary and add morbidity in a recently septic patient. Transversus abdominis release treats fascial defects, which are absent. Closure under tension in an infected, oedematous wound risks dehiscence and recurrence of infection.'
    },
    {
      id: 'q23',
      question: 'A man with a giant incisional hernia undergoes preoperative injection of botulinum toxin A. Which muscles are targeted and what is the intended effect?',
      options: [
        'External oblique, internal oblique and transversus abdominis bilaterally, producing flaccid paralysis that lengthens the lateral wall',
        'Rectus abdominis bilaterally, reducing midline tension',
        'Diaphragm, reducing intra-abdominal pressure',
        'Pyramidalis and rectus, improving lower abdominal closure',
        'Latissimus dorsi, reducing the posterior pull on the flank'
      ],
      correctAnswer: 0,
      explanation: 'Botulinum toxin A is injected into the three lateral flat muscles bilaterally, usually under ultrasound guidance some weeks before surgery. The resulting temporary flaccid paralysis lengthens the lateral wall, narrows the defect and makes fascial closure easier. The rectus is the muscle being advanced, so paralysing it does not help. The diaphragm is never targeted. Pyramidalis and latissimus dorsi do not contribute meaningfully to lateral retraction of the linea alba.'
    },
    {
      id: 'q24',
      question: 'An elective transversus abdominis release is being performed. Where should the posterior rectus sheath be incised to begin the release?',
      options: [
        'Along the linea alba in the midline',
        'Lateral to the linea semilunaris through the external oblique',
        'At the linea semilunaris, through all layers',
        'A short distance medial to the linea semilunaris, just medial to the perforating neurovascular bundles',
        'Along the arcuate line horizontally'
      ],
      correctAnswer: 3,
      explanation: 'The posterior rectus sheath is incised just medial to the neurovascular bundles entering the rectus, a short distance medial to the linea semilunaris, exposing the transversus muscle, which is then divided. This preserves innervation and the semilunar line. Midline incision begins a Rives–Stoppa dissection but is not the release. External oblique division lateral to the semilunar line is the anterior release. Incising at the linea semilunaris risks lateral hernia, and a horizontal arcuate line incision gives no advancement.'
    },
    {
      id: 'q25',
      question: 'A patient is to have repair of a large hernia with grossly purulent infection around a previous polyester mesh and an associated enterocutaneous fistula. What is the most appropriate overall strategy?',
      options: [
        'Single-stage repair with new heavyweight polypropylene onlay',
        'Leave the infected mesh and place a biologic mesh over it',
        'Staged approach: control sepsis, explant the infected mesh and fistula, then definitive reconstruction later',
        'Antibiotics alone until the sinus closes',
        'Single-stage IPOM repair with ePTFE'
      ],
      correctAnswer: 2,
      explanation: 'Gross purulence around a multifilament polyester mesh with a fistula is a dirty field. The mesh will not clear infection and must be removed with the fistula, sepsis controlled, nutrition restored, and definitive reconstruction staged once the field is clean. Placing new synthetic mesh, particularly as onlay or microporous ePTFE, invites infection. Covering infected mesh with biologic mesh leaves the source. Antibiotics alone will not cure an infected foreign body with fistula.'
    }
  ]
};

export default article;
