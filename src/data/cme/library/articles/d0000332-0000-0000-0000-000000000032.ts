import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Thoracic Surgery Fundamentals: Chest Trauma, Pleural Disease, Lung and Oesophageal Surgery`,

  overview: `It is two o'clock in the morning in the Emergency Department. A 24-year-old commercial motorcyclist has been brought in after a collision with a lorry on the Enugu–Onitsha expressway. He is breathless, his oxygen saturation is 84% on room air, his trachea is shifted to the left and the right hemithorax is silent and hyper-resonant. Behind him, a 52-year-old farmer from a rural community waits on a trolley with six weeks of fever, a foul cough and a right chest full of pus that has already been tapped twice at a primary health centre. On the ward, a 38-year-old woman who swallowed caustic soda three months ago can now take only sips of water, and in the clinic a 61-year-old retired teacher is anxious about a mass on his chest radiograph that was treated as tuberculosis for a year.

These four patients summarise the everyday work of thoracic surgery in a Nigerian teaching hospital. **Thoracic surgery** is the surgical specialty concerned with the chest wall, the pleura, the lungs and airways, the mediastinum, the oesophagus and the diaphragm. In Nigeria it is practised within **cardiothoracic surgery**, and the general surgeon, the trauma surgeon and the house officer on call are often the first to treat thoracic emergencies. Most chest emergencies do not need a thoracotomy: in trauma series worldwide, the large majority of patients are managed with airway care, oxygen, analgesia and a correctly placed chest tube. The skill lies in recognising the few who need more, and doing so quickly.

This lecture covers the fundamentals that every final-year student must know and every surgical registrar must master. It begins with surgical anatomy and physiology, then deals with the assessment of the thoracic patient, chest trauma and its immediately life-threatening injuries, pneumothorax, haemothorax, rib fractures and flail chest, tube thoracostomy, pleural infection and empyema, lung cancer and other indications for lung resection, oesophageal emergencies and diseases that need surgery, thoracic incisions and postoperative complications, special patient groups and practice in resource-limited settings. Throughout, the emphasis is on physiological reasoning: almost every thoracic problem is ultimately a problem of ventilation, oxygenation, venous return or contamination of a closed space, and treatment follows logically once you identify which.`,

  learningObjectives: [
    `Describe the surgical anatomy of the chest wall, pleura, lungs, mediastinum and oesophagus, including the safe triangle and the intercostal neurovascular bundle.`,
    `Recognise and treat the immediately life-threatening chest injuries of the primary survey: tension pneumothorax, open pneumothorax, massive haemothorax, flail chest with contusion and cardiac tamponade.`,
    `Insert, manage and remove an intercostal chest drain safely, and interpret swinging, bubbling and drainage volumes.`,
    `Classify pleural effusions and pleural infection, apply Light's criteria and pleural fluid pH, and choose between drainage, intrapleural fibrinolysis, VATS and decortication.`,
    `Outline the diagnostic workup, staging and physiological fitness assessment of a patient with suspected lung cancer, and the principles of anatomical lung resection.`,
    `Diagnose and manage oesophageal perforation, corrosive oesophageal injury and its strictures, and outline the surgical treatment of oesophageal carcinoma and achalasia.`,
    `List the common postoperative complications of thoracic surgery and describe their prevention and management.`,
    `Adapt thoracic surgical care to children, the elderly, pregnant women and resource-limited Nigerian hospitals.`,
  ],

  sections: [
    {
      title: `Scope and Burden of Thoracic Surgical Disease`,
      content: `Thoracic surgical disease in Nigeria differs in its pattern from that described in many Western textbooks. Trauma, pleural infection, post-tuberculous lung destruction, corrosive oesophageal injury and late-presenting cancers form a large part of the workload, while elective lung cancer resection is less frequent than in high-income countries. Published Nigerian cardiothoracic series consistently report chest trauma (from road traffic crashes, assault, gunshot and stab wounds and falls) and empyema thoracis among the commonest reasons for thoracic admission, and they emphasise late presentation, prior inadequate drainage and limited access to intensive care.`,
      subsections: [
        {
          title: `Global perspective`,
          content: `Chest injury contributes to a substantial share of trauma deaths worldwide, either directly through haemorrhage and hypoxia or indirectly through pneumonia and respiratory failure in survivors of rib fractures. Lung cancer is the leading cause of cancer death globally, and oesophageal carcinoma remains common in a band across East and Southern Africa, the Middle East and Asia. Pleural infection affects all ages and carries meaningful mortality, particularly in the elderly and in patients with comorbidity.

Most thoracic trauma is managed without an operation. The often quoted teaching from trauma systems is that only a small minority (commonly cited as around 10–15% of blunt and somewhat more of penetrating chest injuries) require thoracotomy; the rest are managed with chest drains, analgesia and supportive care. This is a powerful message for junior doctors: correct basic care saves most lives.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Several features shape thoracic practice in our setting:

- **Trauma** from motorcycle and vehicle crashes, gunshot wounds from armed robbery and communal conflict, and falls from trees and buildings.
- **Tuberculosis** remains endemic, so tuberculous empyema, destroyed lung, aspergilloma and bronchiectasis are regular surgical problems; conversely, lung cancer is often first misdiagnosed as tuberculosis, delaying diagnosis.
- **Pleural infection** often presents late, after repeated needle aspirations, at the fibrinopurulent or organising stage.
- **Corrosive ingestion**, especially of caustic soda used in local soap making, causes oesophageal strictures in children and adults.
- **Oesophageal carcinoma** is mostly squamous cell carcinoma, presenting with advanced dysphagia and weight loss.
- **HIV infection** modifies the presentation of pleural and pulmonary disease and must be considered in every patient.

Facilities vary: many hospitals have no CT scanner available out of hours, no VATS equipment, limited blood and few ICU beds. Good thoracic surgery in this setting depends on careful clinical assessment, plain radiography and ultrasound, and well performed basic procedures.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy and Physiology of the Thorax`,
      content: `A clear mental image of thoracic anatomy prevents most procedural complications and explains most clinical signs.`,
      subsections: [
        {
          title: `Chest wall and intercostal spaces`,
          content: `The bony thorax consists of 12 pairs of ribs, the sternum and the thoracic vertebrae. Ribs 1–7 are true ribs attached directly to the sternum; ribs 8–10 attach through the costal cartilage of the rib above; ribs 11 and 12 are floating. Each intercostal space contains three muscle layers (external, internal and innermost intercostals). The **intercostal neurovascular bundle** (vein, artery and nerve from above downwards, VAN) runs in the costal groove on the inferior border of each rib, between the internal and innermost layers. All instruments entering the chest should therefore pass just **above the upper border of the lower rib**.

The **internal thoracic (mammary) arteries** run about 1–2 cm lateral to the sternal edge; needles and drains placed parasternally can injure them. Fractures of the first and second ribs require great force and should raise suspicion of injury to the subclavian vessels, brachial plexus and thoracic aorta, while fractures of ribs 9–12 are associated with injuries to the liver, spleen and kidneys.`,
        },
        {
          title: `The safe triangle`,
          content: `The **safe triangle** for chest drain insertion is bounded by:

- **Anteriorly**, the lateral border of pectoralis major.
- **Posteriorly**, the anterior border of latissimus dorsi.
- **Inferiorly**, a horizontal line at the level of the nipple (about the fifth intercostal space in men).
- **Apex**, just below the axilla.

Insertion here avoids the internal thoracic vessels, the breast tissue, the long thoracic nerve (which lies on serratus anterior behind the mid-axillary line) and, if one stays above the nipple line, the diaphragm, which can rise as high as the fourth or fifth space in full expiration, more so in obesity, pregnancy and abdominal distension.`,
        },
        {
          title: `Pleura, lungs and mediastinum`,
          content: `The parietal and visceral pleurae enclose a potential space containing a few millilitres of fluid. The parietal pleura is innervated by intercostal and phrenic nerves and is pain sensitive; the visceral pleura is not. Pleural fluid is produced mainly from parietal pleural capillaries and absorbed through parietal pleural lymphatic stomata, which explains why lymphatic obstruction by tumour causes effusions.

The right lung has three lobes and ten segments; the left has two lobes and, depending on the convention used, eight to ten segments, with the lingula equivalent to the right middle lobe. The **right main bronchus** is wider, shorter and more vertical than the left, so aspirated foreign bodies and misplaced endotracheal tubes usually enter the right side. The **mediastinum** is divided into superior, anterior, middle and posterior compartments; the thymus and anterior masses lie anteriorly, the heart and hila in the middle, and the oesophagus, descending aorta, thoracic duct, azygos system and sympathetic chains posteriorly.`,
        },
        {
          title: `The oesophagus`,
          content: `The oesophagus is about 25 cm long, extending from the cricopharyngeus (about 15 cm from the incisors) to the gastro-oesophageal junction (about 40 cm from the incisors). It has three natural constrictions where swallowed foreign bodies and corrosives tend to lodge: at the cricopharyngeus, where it is crossed by the aortic arch and left main bronchus, and at the hiatus. It **lacks a serosa**, so anastomoses heal less securely and infection spreads readily into the mediastinum. The upper third is supplied by the inferior thyroid artery, the middle by bronchial and aortic branches, and the lower by the left gastric and inferior phrenic arteries. Its rich submucosal lymphatics allow longitudinal spread of carcinoma beyond the visible tumour.

The **thoracic duct** ascends to the right of the oesophagus, crosses to the left at about the level of the fifth thoracic vertebra and drains into the junction of the left subclavian and internal jugular veins. Injury below the crossing tends to cause right chylothorax; injury above it, left chylothorax.`,
        },
        {
          title: `Applied respiratory physiology`,
          content: `Inspiration depends on negative intrapleural pressure generated by the diaphragm and chest wall. Anything that abolishes this negative pressure (air, blood, pus or fluid in the pleural space, or an unstable chest wall) reduces ventilation of the affected lung, creating **shunt** and hypoxaemia. A tension pneumothorax adds a second mechanism: the rising intrathoracic pressure compresses the vena cavae and shifts the mediastinum, reducing **venous return** and causing obstructive shock.

Pain from rib fractures and thoracotomy limits deep breathing and coughing, causing sputum retention, atelectasis and pneumonia. In the elderly, whose respiratory reserve is smaller, this sequence is the main cause of death after apparently minor rib fractures. Effective analgesia is therefore a respiratory treatment, not merely comfort care.`,
        },
      ],
    },
    {
      title: `Assessment of the Thoracic Surgical Patient`,
      content: `Elective and emergency thoracic patients need a structured assessment that answers three questions: what is the diagnosis, how far has the disease spread, and can the patient survive the proposed treatment.`,
      subsections: [
        {
          title: `History and examination`,
          content: `Ask about cough, sputum (volume, colour, smell), haemoptysis, chest pain (pleuritic or constant), breathlessness and exercise tolerance (how many flights of stairs), dysphagia (level, progression, solids before liquids), weight loss, fever and night sweats. Record smoking in pack-years, exposure to wood smoke and occupational dusts, previous tuberculosis treatment, HIV status and comorbidities (diabetes, heart disease, chronic kidney disease).

Examine for clubbing, cyanosis, lymphadenopathy (supraclavicular nodes may be the easiest route to a tissue diagnosis), tracheal position, chest expansion, percussion note, breath sounds and signs of superior vena cava obstruction or Horner syndrome. In trauma, inspect the whole chest including the back and axillae for wounds and look for paradoxical movement.`,
        },
        {
          title: `Imaging`,
          content: `| Investigation | Main uses | Key interpretation points |
|---|---|---|
| Chest radiograph (erect PA) | First test for almost all chest problems | Blunted costophrenic angle needs roughly 200–300 mL fluid; lateral meniscus; air-fluid level suggests abscess or hydropneumothorax |
| Supine trauma film | Unstable trauma patient | Fluid layers posteriorly as diffuse haziness; pneumothorax may show only a deep sulcus sign |
| Thoracic ultrasound | Effusion, haemothorax, pneumothorax, guiding aspiration and drains | Septations suggest complicated effusion; absent lung sliding and a lung point indicate pneumothorax |
| eFAST | Trauma primary survey | Pericardial fluid, haemothorax, pneumothorax |
| Contrast CT chest | Staging tumours, empyema, trauma in stable patients | Split pleura sign in empyema; aortic injury; nodal enlargement |
| PET-CT | Lung cancer staging where available | Occult nodal and distant metastases; false positives with TB and infection |
| Water-soluble contrast swallow | Suspected oesophageal perforation or leak | Extravasation; follow with dilute barium if negative and suspicion persists |
| Barium swallow | Strictures, achalasia, tumours | Bird-beak appearance in achalasia; irregular shouldered stricture in cancer |

Ultrasound deserves special emphasis in Nigerian practice: it is cheap, portable and more sensitive than a chest radiograph for small effusions and pneumothorax, and it should guide every pleural aspiration and drain insertion for fluid.`,
        },
        {
          title: `Endoscopy and tissue diagnosis`,
          content: `**Flexible bronchoscopy** allows inspection of the airways, biopsy, brushings, bronchoalveolar lavage and clearance of secretions. **Rigid bronchoscopy** remains the procedure of choice for removing inhaled foreign bodies in children and for controlling massive haemoptysis. **Oesophagogastroduodenoscopy** is essential for dysphagia and for grading corrosive injury. Tissue can be obtained by CT-guided or ultrasound-guided needle biopsy, endobronchial ultrasound-guided transbronchial needle aspiration (EBUS-TBNA), mediastinoscopy, pleural biopsy (closed Abrams needle or thoracoscopic) and biopsy of palpable lymph nodes. Always send pleural tissue and fluid for mycobacterial culture and, where available, molecular testing for tuberculosis.`,
        },
        {
          title: `Pulmonary function and fitness`,
          content: `Spirometry (FEV1, FVC), diffusing capacity (DLCO) and exercise testing estimate whether a patient will tolerate lung resection. The **predicted postoperative (ppo) value** is calculated by multiplying the preoperative value by the fraction of functioning lung segments that will remain. For example, a right lower lobectomy removes 5 of 19 segments, so ppoFEV1 equals the preoperative FEV1 multiplied by 14/19.

The physiological algorithm in the ACCP guideline (2013) is summarised below; the ERS/ESTS guidance is broadly similar.

| Finding | Interpretation | Next step |
|---|---|---|
| ppoFEV1 and ppoDLCO both above 60% predicted | Low risk | Proceed to resection |
| Either between 30% and 60% | Moderate risk | Low-technology exercise test (stair climb or shuttle walk) |
| Either below 30% | High risk | Formal cardiopulmonary exercise testing |
| Peak VO2 above 20 mL/kg/min | Low risk | Proceed |
| Peak VO2 below 10 mL/kg/min | High risk | Consider non-surgical options or limited resection |

Where formal testing is unavailable, stair climbing remains useful: patients who cannot manage a modest climb are at increased risk. Cardiac assessment, nutrition, control of infection and smoking cessation complete the work-up.`,
        },
      ],
    },
    {
      title: `Chest Trauma: Principles and Primary Survey`,
      content: `Chest injuries are classified as **blunt** (road traffic crashes, falls, assaults, crush) or **penetrating** (stab and gunshot wounds, impalement). Blunt trauma injures the chest wall, lungs and, through deceleration, the aorta and bronchi; penetrating trauma injures whatever lies in the track, and wounds medial to the nipples or scapulae (the "cardiac box") threaten the heart and great vessels.

Assessment follows the ATLS sequence. In the **primary survey**, the thoracic injuries that kill within minutes must be identified and treated as they are found, usually without waiting for imaging.`,
      subsections: [
        {
          title: `Immediately life-threatening injuries`,
          content: `| Injury | Key clinical signs | Immediate treatment |
|---|---|---|
| Airway obstruction or laryngeal injury | Stridor, hoarseness, subcutaneous emphysema of the neck | Definitive airway; surgical airway if needed |
| Tracheobronchial tree injury | Haemoptysis, surgical emphysema, massive air leak, lung fails to re-expand | Secure airway (may need bronchial intubation), drain, bronchoscopy, repair |
| Tension pneumothorax | Distress, hypotension, tracheal deviation away, absent breath sounds, distended neck veins | Needle or finger decompression, then chest drain |
| Open pneumothorax | Sucking wound, distress | Three-sided dressing, chest drain away from wound, later closure |
| Massive haemothorax | Shock, dull percussion, absent breath sounds, flat neck veins | Large-bore access, blood, chest drain, surgeon called |
| Flail chest with pulmonary contusion | Paradoxical movement, hypoxia | Oxygen, analgesia, ventilation if failing |
| Cardiac tamponade | Hypotension, raised JVP, muffled heart sounds, PEA | Pericardiocentesis as a bridge; operative decompression |

Each of these is a disorder of airway, breathing or circulation, and each is treated during the primary survey before the patient leaves the resuscitation bay. Note that the ATLS 10th edition lists airway obstruction, tracheobronchial tree injury, tension pneumothorax, open pneumothorax, massive haemothorax, cardiac tamponade and traumatic circulatory arrest in the primary survey, and moved flail chest with pulmonary contusion to the secondary survey; older editions and many textbooks still teach flail chest as a primary survey injury, and a flail segment causing respiratory failure is, of course, treated as soon as it is found.`,
        },
        {
          title: `Potentially life-threatening injuries`,
          content: `The secondary survey, with chest radiograph, eFAST and CT where the patient is stable, looks for injuries that kill over hours:

- **Simple pneumothorax** and **haemothorax**.
- **Pulmonary contusion**, which worsens over 24–48 hours.
- **Tracheobronchial injury**, suggested by a persistent large air leak, a lung that will not re-expand despite a working drain, pneumomediastinum and the "fallen lung" sign.
- **Blunt cardiac injury**, suggested by arrhythmias and ECG changes; troponin and ECG help to stratify risk.
- **Traumatic aortic disruption**, suggested by a widened mediastinum, loss of the aortic knob, deviation of the trachea or nasogastric tube to the right, depression of the left main bronchus and a left apical cap; confirmed by CT angiography.
- **Traumatic diaphragmatic injury**, more often left sided after blunt trauma, with bowel or a nasogastric tube seen in the chest.
- **Oesophageal rupture**, rare after blunt trauma, suspected with pneumomediastinum or particulate matter in the chest drain.

Blunt aortic injury requires control of blood pressure and heart rate (ATLS suggests a heart rate below about 80 per minute and a mean arterial pressure of 60–70 mmHg, commonly using a short-acting beta-blocker such as esmolol once bleeding elsewhere is controlled; targets vary between guidelines) while definitive repair, now usually thoracic endovascular aortic repair (TEVAR), is arranged.`,
        },
        {
          title: `Resuscitative thoracotomy`,
          content: `Emergency department (resuscitative) thoracotomy through a left anterolateral incision allows release of tamponade, control of cardiac and hilar bleeding, open cardiac massage and cross-clamping of the descending aorta. Outcomes are best after penetrating cardiac stab wounds and worst after blunt trauma without signs of life. The EAST guideline (2015) strongly recommends it for patients with penetrating thoracic injury who arrive pulseless but with signs of life, conditionally recommends it for other pulseless penetrating injuries and for pulseless blunt trauma patients with signs of life, and conditionally recommends against it in pulseless blunt trauma patients without signs of life. It should only be performed where a surgeon capable of definitive repair and an operating theatre are immediately available; in many Nigerian hospitals this is not the case, and rapid transfer to theatre is the more realistic option.`,
        },
      ],
    },
    {
      title: `Pneumothorax`,
      content: `A **pneumothorax** is air in the pleural space. It may be **spontaneous** (primary, without clinical lung disease; or secondary, complicating underlying lung disease), **traumatic** (blunt or penetrating), or **iatrogenic** (after central line insertion, pleural aspiration, lung biopsy or positive-pressure ventilation).`,
      subsections: [
        {
          title: `Classification and risk factors`,
          content: `| Type | Typical patient | Underlying cause | Implication |
|---|---|---|---|
| Primary spontaneous | Tall, thin young man, often a smoker | Apical blebs and bullae | Usually tolerated; recurrence common |
| Secondary spontaneous | Older patient with lung disease | COPD, TB, pneumocystis pneumonia, cystic fibrosis, malignancy | Poorly tolerated; admit and drain |
| Traumatic | Blunt or penetrating chest injury | Lung laceration, rib fracture | Usually needs a drain; check for haemothorax |
| Iatrogenic | Inpatient after a procedure | Needle injury, barotrauma | Often small; ventilated patients need a drain |
| Tension | Any of the above | One-way valve | Emergency decompression |
| Catamenial | Woman of reproductive age | Thoracic endometriosis | Recurs with menses; consider hormonal therapy |

In Nigeria, secondary spontaneous pneumothorax complicating pulmonary tuberculosis and HIV-related pneumonia is common, and these patients need admission and drainage.`,
        },
        {
          title: `Tension pneumothorax`,
          content: `Tension pneumothorax develops when a one-way valve lets air enter but not leave the pleural space. Pressure rises, the lung collapses, the mediastinum shifts and venous return falls. It is a **clinical diagnosis**: do not wait for a chest radiograph. In a ventilated patient it presents as rising airway pressures, falling saturation and hypotension.

Decompression options:

1. Needle decompression with a long cannula (at least 5 cm, ideally 8 cm in adults). ATLS 10th edition recommends the fourth or fifth intercostal space just anterior to the mid-axillary line in adults, because the chest wall there is thinner than at the traditional second intercostal space in the mid-clavicular line, which remains the site for children.
2. Finger thoracostomy through a small incision in the safe triangle, especially in ventilated patients and when a needle has failed.
3. Definitive chest drain insertion in every case afterwards.`,
        },
        {
          title: `Managing spontaneous pneumothorax`,
          content: `The British Thoracic Society guideline (2023) moved the emphasis from radiographic size to **symptoms and patient priorities**. A rim of 2 cm at the level of the hilum on a PA film corresponds to roughly half of the hemithorax volume and is still used as a working threshold of a large pneumothorax.

**Primary spontaneous pneumothorax:**

- Minimal symptoms, whatever the size: conservative management with outpatient review is an option supported by randomised evidence, provided the patient can return promptly.
- Symptomatic: needle aspiration, an ambulatory device with a one-way valve, or a small-bore chest drain.
- Advise against flying until full resolution is confirmed, and against diving permanently unless definitive surgery has been done.

**Secondary spontaneous pneumothorax:**

- Admit all patients. Most need a small-bore chest drain; very small, minimally symptomatic ones may be observed with oxygen.
- Give supplemental oxygen with care in patients at risk of hypercapnia, targeting their usual saturation range.

**Indications for surgery (VATS bullectomy with pleurectomy or pleural abrasion):**

- Second ipsilateral pneumothorax.
- First contralateral pneumothorax.
- Bilateral simultaneous pneumothorax.
- Persistent air leak or failure of re-expansion despite drainage (commonly after 3–5 days).
- Spontaneous haemopneumothorax.
- High-risk occupations such as pilots and divers.

Where VATS is not available, a limited axillary thoracotomy achieves the same bullectomy and pleurectomy. Chemical pleurodesis through the drain is an option for patients unfit for surgery.`,
        },
      ],
    },
    {
      title: `Haemothorax and Indications for Thoracotomy`,
      content: `**Haemothorax** is blood in the pleural space, most often from injured intercostal or internal thoracic arteries or lacerated lung. Bleeding from the low-pressure pulmonary circulation usually stops once the lung re-expands, whereas bleeding from systemic arteries (intercostal, internal thoracic) or the heart and great vessels may continue.`,
      subsections: [
        {
          title: `Diagnosis and initial drainage`,
          content: `An erect chest radiograph shows a fluid level or blunted angle; a supine film shows only diffuse haziness of one hemithorax and may miss up to several hundred millilitres. Ultrasound detects smaller volumes and can be repeated at the bedside.

A **massive haemothorax** is conventionally defined as rapid accumulation of more than 1,500 mL of blood, or one-third or more of the patient's blood volume. Treatment begins with two large-bore cannulae, blood sent for cross-match, and a chest drain placed in the safe triangle. ATLS recommends a large tube (28–32 Fr); more recent studies suggest smaller tubes may drain traumatic haemothorax adequately in stable patients, so practice is evolving and local guidance differs. Where blood is scarce, consider **autotransfusion** of drained blood collected in a sterile system, particularly when there is no contamination from bowel or oesophagus. Tranexamic acid (1 g intravenously over 10 minutes, then 1 g over 8 hours) should be given within 3 hours of injury in bleeding trauma patients, following the CRASH-2 trial.`,
        },
        {
          title: `When to operate`,
          content: `| Indication | Commonly used threshold |
|---|---|
| Initial drainage | More than 1,500 mL immediately after insertion |
| Continued bleeding | More than 200 mL per hour for 2–4 hours |
| Physiology | Persistent haemodynamic instability or ongoing transfusion requirement |
| Cardiac injury | Tamponade or penetrating wound in the cardiac box with instability |
| Air leak | Massive leak with failure of lung re-expansion (suspect bronchial injury) |
| Other organs | Oesophageal injury, diaphragmatic rupture with herniation, great vessel injury |
| Chest wall | Large open defect requiring debridement and reconstruction |

The numbers are guides, not rules. A patient who drains 1,200 mL and remains shocked needs theatre; one who drains 1,600 mL of old clotted blood hours after injury and is stable may not. The trend in physiology matters more than any single number. Never clamp a chest drain to "tamponade" the bleeding: it simply converts a visible haemorrhage into a hidden one and may cause tension.`,
        },
        {
          title: `Retained haemothorax`,
          content: `Blood that is not fully evacuated clots, becomes loculated and either becomes infected (post-traumatic empyema) or organises into a fibrous peel with a trapped lung (fibrothorax). A **retained haemothorax** is suspected when a significant opacity persists on a radiograph after drainage and is confirmed by ultrasound or CT.

Inserting a second drain is rarely effective once clot has formed. Early **VATS evacuation**, ideally within the first 3–7 days, is preferred where available; intrapleural fibrinolytics are an alternative in selected patients. Where VATS is unavailable, a limited thoracotomy to evacuate clot is better than waiting for an empyema to develop, after which decortication becomes harder and bloodier.`,
        },
      ],
    },
    {
      title: `Rib Fractures, Flail Chest and Pulmonary Contusion`,
      content: `Rib fractures are the commonest chest injury. Their importance lies less in the bone than in the pain they cause and the injuries that accompany them. In the elderly, mortality and pneumonia rates rise with each additional fractured rib, as shown by Bulger and colleagues; elderly patients with multiple rib fractures should be admitted and monitored even if they look well on arrival.`,
      subsections: [
        {
          title: `Flail chest: definition and physiology`,
          content: `A **flail segment** occurs when several adjacent ribs are each fractured in two or more places, so that part of the chest wall loses continuity with the rest. ATLS defines it as two or more adjacent ribs each fractured in two or more places; many radiological and surgical definitions require three or more. A flail segment can also be created by bilateral costochondral separation (anterior or sternal flail).

The segment moves **paradoxically**, inward on inspiration and outward on expiration. Paradoxical movement itself contributes relatively little to hypoxia; the main causes of respiratory failure are the **underlying pulmonary contusion** and **pain-induced hypoventilation**. Flail segments may not be visible initially when muscle spasm splints the wall, and can become apparent only after intubation or as the patient tires.`,
        },
        {
          title: `Management of rib fractures and flail chest`,
          content: `1. Give oxygen, and monitor saturation and respiratory rate closely.
2. Provide excellent analgesia. Use multimodal regimens: regular paracetamol (1 g orally or intravenously 6-hourly in adults over 50 kg), a non-steroidal anti-inflammatory drug if renal function and bleeding risk allow, and opioids as needed. Regional techniques (thoracic epidural, paravertebral, erector spinae or serratus anterior plane blocks, or intercostal blocks) give the best relief and reduce pulmonary complications.
3. Start chest physiotherapy, incentive spirometry and early mobilisation.
4. Use judicious fluids, because contused lung is prone to oedema; once euvolaemic, avoid fluid overload.
5. Use non-invasive ventilation in selected alert, cooperative patients with progressive hypoxaemia.
6. Intubate and ventilate patients with respiratory failure, deteriorating consciousness or other indications ("internal pneumatic stabilisation").

**Surgical stabilisation of rib fractures (SSRF)** using plates has gained support. The EAST guideline (2017) conditionally recommends operative fixation in adults with flail chest to reduce mortality, duration of ventilation, ICU stay and pneumonia. Other relative indications include severe displacement, chest wall deformity, non-union and fractures encountered during thoracotomy for another reason. Availability of rib plating is limited in Nigeria, and good analgesia and physiotherapy remain the backbone of care.`,
        },
        {
          title: `Pulmonary contusion and sternal fracture`,
          content: `**Pulmonary contusion** is bruising of lung parenchyma with alveolar haemorrhage and oedema. The radiograph may be normal at first and show patchy non-segmental opacification within 6 hours, worsening over 24–48 hours. Management is supportive: oxygen, analgesia, physiotherapy, careful fluid balance and ventilation if needed. Antibiotics and steroids are not given routinely. Contusion predisposes to pneumonia and acute respiratory distress syndrome.

**Sternal fractures** occur in deceleration injuries, classically from steering-wheel impact. Isolated sternal fractures with a normal ECG generally have a good prognosis, but an ECG and, where available, troponin should be obtained to screen for blunt cardiac injury.`,
        },
      ],
    },
    {
      title: `Open Pneumothorax, Cardiac Tamponade and Penetrating Injury`,
      content: `Penetrating chest injuries are common in Nigerian emergency departments. Most can be managed with a chest drain, but the surgeon must remain alert to injuries of the heart, great vessels, oesophagus and abdomen.`,
      subsections: [
        {
          title: `Open pneumothorax`,
          content: `When a chest wall defect is larger than about two-thirds of the diameter of the trachea, air preferentially enters through the wound rather than the airway with each breath, producing a "sucking chest wound" and severe hypoxia.

Initial treatment is a **sterile occlusive dressing taped on three sides**, which acts as a flutter valve; commercial vented chest seals serve the same purpose. A chest drain is then inserted **through a separate incision** away from the wound, and the wound is later debrided and closed. Fully occluding the wound without a drain risks converting the injury into a tension pneumothorax. Large defects, such as those from close-range shotgun injuries, may require muscle flap reconstruction.`,
        },
        {
          title: `Cardiac tamponade`,
          content: `Tamponade is most often caused by penetrating wounds in the cardiac box. Classic signs are **Beck's triad** (hypotension, distended neck veins and muffled heart sounds), but the triad is complete in only a minority, and neck veins may be flat in a hypovolaemic patient. Pulsus paradoxus (a fall in systolic pressure of more than 10 mmHg on inspiration) and Kussmaul's sign may be present. eFAST shows pericardial fluid quickly and is the key investigation.

Pericardiocentesis (subxiphoid, aiming towards the left shoulder, ideally under ultrasound guidance) can relieve tamponade temporarily, but clotted blood often cannot be aspirated. The definitive treatment of traumatic tamponade is **operative decompression and repair** through a median sternotomy or left anterolateral thoracotomy. A subxiphoid pericardial window is a diagnostic option in stable patients where ultrasound is equivocal.`,
        },
        {
          title: `Thoracoabdominal and mediastinal wounds`,
          content: `Wounds below the nipple line anteriorly or the tip of the scapula posteriorly may cross the diaphragm. On the left, diaphragmatic injuries from stab wounds are often missed and present months or years later with strangulated herniated viscera; **diagnostic laparoscopy** is recommended in stable patients with left thoracoabdominal stab wounds. Transmediastinal gunshot wounds (crossing from one side of the chest to the other) carry a high risk of cardiac, great vessel, tracheal and oesophageal injury and require CT angiography in stable patients and exploration in unstable ones.`,
        },
      ],
    },
    {
      title: `Tube Thoracostomy: Insertion, Care and Removal`,
      content: `Intercostal chest drain insertion is the single most important thoracic procedure for a surgical trainee. It is also a common source of serious complications when done carelessly, which is why both the BTS and national patient safety agencies have issued specific guidance.`,
      subsections: [
        {
          title: `Indications and drain choice`,
          content: `Indications include pneumothorax (tension after decompression, traumatic, secondary spontaneous, any pneumothorax in a ventilated patient), haemothorax, pleural infection, malignant effusion requiring drainage or pleurodesis, and after thoracic surgery.

| Situation | Suggested drain | Comment |
|---|---|---|
| Spontaneous pneumothorax | Small bore (8–14 Fr), Seldinger | Less painful, equally effective |
| Pleural infection | Small bore (12–14 Fr) with regular flushes | Large bore not shown to improve outcomes |
| Traumatic haemothorax | Traditionally 28–32 Fr | Smaller drains increasingly used in stable patients |
| Post-thoracotomy | 24–32 Fr | Surgeon's preference |
| Massive air leak or blood | Large bore | Allows high flow |

The BTS strongly recommends ultrasound guidance for every pleural procedure for fluid. Check clotting and platelet count when time allows, and confirm the side by clinical examination and imaging immediately before the procedure; wrong-side insertion still happens.`,
        },
        {
          title: `Step-by-step blunt dissection technique`,
          content: `1. Obtain consent, give analgesia, and position the patient supine or semi-recumbent with the arm abducted behind the head.
2. Identify the safe triangle, usually the fourth or fifth intercostal space just anterior to the mid-axillary line.
3. Prepare and drape widely using full aseptic technique.
4. Infiltrate local anaesthetic down to the parietal pleura; aspirate air or fluid to confirm position. Lidocaine maximum dose is about 3 mg/kg plain, higher with adrenaline.
5. Make a 2–3 cm incision parallel to the rib, over the rib below the chosen space.
6. Bluntly dissect with curved forceps over the upper border of the rib and puncture the parietal pleura.
7. Insert a finger to confirm entry into the pleural space and sweep for adhesions.
8. Insert the tube without a trocar, directed apically for air and basally and posteriorly for fluid, until all side holes are inside.
9. Connect to an underwater seal drain and look for swinging, bubbling or drainage.
10. Secure with a robust stay suture and dressing; place a closure suture across the wound for later use.
11. Obtain a chest radiograph to confirm position.

**The trocar should never be used to force the tube into the chest**; it has caused lacerations of lung, heart, liver, spleen and great vessels.`,
        },
        {
          title: `Underwater seal drainage and daily care`,
          content: `The tube is connected to a tube submerged about 2–3 cm below water in the collection bottle, allowing air and fluid to leave but not return. The bottle must always stay **below the level of the chest**.

| Observation | Meaning | Action |
|---|---|---|
| Swinging (respiratory fluctuation) | Tube patent and in pleural space | None |
| No swing | Tube blocked, kinked, displaced or lung fully expanded | Check tubing, chest radiograph |
| Continuous bubbling | Air leak from lung or system | Check connections; persistent leak needs review |
| Bubbling only on cough | Small residual air leak | Usually resolving |
| Heavy bloody drainage | Ongoing bleeding | Monitor hourly; theatre criteria |

Rules for the ward: **never clamp a bubbling drain**; when draining a large effusion, release no more than about 1.5 L in the first hour (and slow drainage if the patient coughs or becomes uncomfortable) to avoid re-expansion pulmonary oedema; suction (commonly about 10–20 cmH2O) can help persistent air leaks or incomplete expansion but should be supervised. Record drainage volume, character, swinging and bubbling at least every shift, and teach nurses and patients to keep the bottle upright and below the chest.`,
        },
        {
          title: `Removal and complications`,
          content: `A drain may be removed when the original problem has resolved: no air leak (no bubbling, including on cough) for at least 24 hours, the lung is fully expanded on radiograph, and drainage of fluid has fallen to a low volume (many units use less than about 200 mL per 24 hours, provided it is not pus, blood or chyle). Remove the tube swiftly at end-expiration or during a Valsalva manoeuvre, tie the closure suture, and obtain a chest radiograph if there is any clinical concern.

Complications include malposition (subcutaneous, fissural or intra-abdominal placement), organ injury, bleeding from intercostal vessels, surgical emphysema, infection (drain-site infection and empyema), re-expansion pulmonary oedema, blockage, dislodgement and residual pneumothorax after removal. Most are avoided by correct site selection, blunt dissection, finger confirmation and secure fixation.`,
        },
      ],
    },
    {
      title: `Pleural Effusion, Pleural Infection and Empyema`,
      content: `A **pleural effusion** is an abnormal collection of fluid in the pleural space. **Empyema thoracis** is pus in the pleural space, or fluid with organisms on Gram stain or culture. Pleural infection is a spectrum: parapneumonic effusions begin as simple exudates, progress to complicated (infected, loculated) effusions and finally to frank empyema with a fibrous peel.`,
      subsections: [
        {
          title: `Transudate or exudate: Light's criteria`,
          content: `Fluid is an **exudate** if **one or more** of Light's criteria is met:

- Pleural fluid protein divided by serum protein is greater than 0.5.
- Pleural fluid LDH divided by serum LDH is greater than 0.6.
- Pleural fluid LDH is greater than two-thirds of the upper limit of normal for serum LDH.

| Transudates | Exudates |
|---|---|
| Heart failure | Parapneumonic effusion and empyema |
| Cirrhosis with ascites | Tuberculosis |
| Nephrotic syndrome | Malignancy (lung, breast, lymphoma, mesothelioma) |
| Hypoalbuminaemia and malnutrition | Pulmonary embolism |
| Peritoneal dialysis | Pancreatitis and subphrenic or amoebic liver abscess |

Light's criteria may misclassify transudates as exudates in patients on diuretics. In Nigeria, **tuberculous effusion** is a leading cause of lymphocytic exudates; a raised adenosine deaminase supports the diagnosis, and pleural biopsy with culture confirms it. A right-sided effusion in a patient with a tender liver should prompt a search for an amoebic liver abscess.`,
        },
        {
          title: `Stages of empyema`,
          content: `| ATS stage | Timing (approximate) | Pleural fluid | Pathology | Treatment |
|---|---|---|---|---|
| I: Exudative | First few days | Thin, pH above 7.2, normal glucose | Free-flowing fluid, lung expandable | Antibiotics; drain if large or symptomatic |
| II: Fibrinopurulent | About 1–2 weeks | Turbid or pus, low pH and glucose, high LDH | Fibrin deposits, loculation | Chest drain, consider fibrinolytics or VATS |
| III: Organising | From about 2–3 weeks | Thick pus | Fibroblast ingrowth, inelastic peel, trapped lung | Decortication |

The timings overlap considerably and the stage should be judged from the fluid and imaging, not from the calendar.

Indications for chest drainage in pleural infection (BTS): frank pus or turbid fluid, organisms on Gram stain or culture, a pleural fluid pH below 7.2 (measured in a blood gas analyser, never with litmus paper), and loculated effusions. A low glucose (below about 3.4 mmol/L) supports the decision when pH is unavailable.`,
        },
        {
          title: `Medical management`,
          content: `1. Send pleural fluid for pH, glucose, LDH, protein, Gram stain, culture (including in blood-culture bottles), AFB and GeneXpert where available, and cytology.
2. Start antibiotics according to local resistance patterns. For community-acquired infection, a common regimen is a beta-lactam with anaerobic cover, for example amoxicillin–clavulanate, or ceftriaxone (1–2 g intravenously daily) plus metronidazole (500 mg intravenously 8-hourly); hospital-acquired infection needs broader cover. Aminoglycosides penetrate pleural pus poorly. Total courses of 3–6 weeks are traditional; the BTS 2023 guideline suggests the duration be guided by clinical, biochemical and radiological response, and shorter courses are being studied.
3. Insert a chest drain and flush it regularly with saline.
4. Provide nutritional support, since many patients are malnourished, and give VTE prophylaxis.
5. If drainage is poor, consider intrapleural **tissue plasminogen activator 10 mg plus DNase 5 mg twice daily for 3 days**, the regimen shown in the MIST2 trial to improve radiological drainage and reduce referral for surgery. Streptokinase alone (MIST1) did not improve outcomes.

The RAPID score (renal function, age, purulence, infection source and dietary albumin) stratifies mortality risk and helps identify patients who may need early surgical referral.`,
        },
        {
          title: `Surgical management and decortication`,
          content: `Refer for surgery when sepsis persists despite drainage and antibiotics for about 5–7 days, when the collection remains undrained, or when the lung is trapped.

- **VATS debridement** removes fibrin and loculations in stage II disease, with less pain and shorter stay than open surgery.
- **Open decortication** through a posterolateral thoracotomy strips the fibrous peel from visceral and parietal pleura, allowing the lung to re-expand. It is often the only option in Nigerian practice, where patients present late with organised empyema.
- **Open window thoracostomy** (Eloesser flap or rib resection drainage) suits frail patients with chronic empyema and a fixed mediastinum, or those with bronchopleural fistula.
- **Thoracoplasty** and muscle flaps (latissimus dorsi, serratus anterior) obliterate residual spaces in chronic cases.

Before decortication, confirm that the underlying lung is worth expanding: a destroyed tuberculous lung may need resection instead. Tuberculous empyema needs antituberculous therapy, and surgery is reserved for complications.`,
        },
        {
          title: `Malignant effusion and chylothorax`,
          content: `**Malignant pleural effusion** indicates advanced disease. Treatment aims to relieve breathlessness with the fewest procedures: talc pleurodesis (by slurry through a drain or poudrage at thoracoscopy) or an **indwelling pleural catheter** for patients with a trapped lung or a short prognosis. Repeated therapeutic aspirations are acceptable only for patients with a very short prognosis.

**Chylothorax** follows injury to the thoracic duct (surgery, trauma) or obstruction by lymphoma and other tumours. The fluid is milky, with triglycerides above 1.24 mmol/L (110 mg/dL) or chylomicrons on lipoprotein electrophoresis. Management is drainage, a low-fat diet with medium-chain triglycerides or parenteral nutrition, and octreotide in some protocols; persistent high-output leaks need thoracic duct ligation or embolisation.`,
        },
      ],
    },
    {
      title: `Lung Cancer, Lung Resection and Mediastinal Masses`,
      content: `Primary lung cancer is the leading indication for lung resection in most of the world. In Nigeria it is less common than in high-income countries but is increasingly recognised, and patients often present with advanced disease after months of treatment for presumed tuberculosis. A smoker or ex-smoker over 40 years with persistent cough, haemoptysis, weight loss or a non-resolving opacity on chest radiograph needs investigation for cancer, and a negative sputum test for TB should prompt that search rather than empirical antituberculous therapy.`,
      subsections: [
        {
          title: `Pathology and presentation`,
          content: `Lung cancers are broadly divided into **non-small cell lung cancer (NSCLC)**, about 85% of cases (adenocarcinoma, squamous cell carcinoma and large cell carcinoma), and **small cell lung cancer (SCLC)**, which is usually disseminated at diagnosis and treated with chemotherapy and radiotherapy rather than surgery.

Clinical features arise from the primary tumour (cough, haemoptysis, wheeze, pneumonia), local spread (pleural effusion, hoarseness from left recurrent laryngeal nerve involvement, superior vena cava obstruction, Pancoast syndrome with shoulder pain and Horner syndrome, phrenic nerve palsy, dysphagia), distant metastases (bone, brain, liver, adrenals) and paraneoplastic syndromes (hypercalcaemia from PTH-related peptide in squamous carcinoma, SIADH and ectopic ACTH in small cell carcinoma, hypertrophic pulmonary osteoarthropathy, Lambert–Eaton syndrome).`,
        },
        {
          title: `Diagnosis and staging`,
          content: `The goal is to obtain a tissue diagnosis and stage the disease with the fewest procedures, ideally by biopsying the site that would give the highest stage.

1. Contrast CT of the chest and upper abdomen (including liver and adrenals).
2. PET-CT where available, to detect mediastinal nodal and occult distant disease.
3. Tissue diagnosis by bronchoscopy, CT-guided biopsy, EBUS-TBNA, or biopsy of an accessible metastasis or lymph node.
4. Invasive mediastinal staging (EBUS or mediastinoscopy) when nodes are enlarged or PET-positive, because both TB and infection cause false positive PET results.
5. Brain imaging for patients with higher-stage disease or neurological symptoms.
6. Molecular testing of adenocarcinoma (EGFR, ALK and PD-L1) where available, because it guides systemic therapy.

Staging uses the IASLC TNM classification. The eighth edition remains widely used; the ninth edition, adopted from 2025, subdivides N2 and M1c. In broad terms: stages I and II are generally treated with resection; stage IIIA is treated within a multidisciplinary team using combinations of chemotherapy, immunotherapy, radiotherapy and selected resection; stages IIIB–IV are generally not resected.`,
        },
        {
          title: `Principles of lung resection`,
          content: `| Operation | Indication | Notes |
|---|---|---|
| Lobectomy with systematic nodal dissection | Standard for operable stage I–II NSCLC | Lung Cancer Study Group trial (1995) showed more local recurrence after limited resection |
| Segmentectomy | Small (2 cm or less) peripheral tumours; limited reserve | JCOG0802 and CALGB 140503 showed it is not inferior for selected small peripheral tumours |
| Wedge resection | Diagnosis, metastasectomy, frail patients | Not an anatomical cancer operation |
| Sleeve lobectomy | Central tumours at the lobar origin | Avoids pneumonectomy |
| Pneumonectomy | Central tumours not suitable for sleeve resection | Highest mortality, particularly right sided |

Access is by thoracotomy, video-assisted thoracoscopic surgery (VATS) or robotic surgery. Minimally invasive lobectomy reduces pain and length of stay and is standard where equipment and training exist. Adjuvant chemotherapy (and, increasingly, targeted or immunotherapy) is offered after resection of stage II–IIIA disease.`,
        },
        {
          title: `Benign indications common in our setting`,
          content: `- **Post-tuberculous destroyed lung**, with recurrent infection or haemoptysis, treated by lobectomy or pneumonectomy; these operations are technically demanding because of dense adhesions and enlarged bronchial arteries.
- **Aspergilloma** in an old tuberculous cavity, presenting with haemoptysis; resection is indicated for recurrent or massive bleeding in fit patients.
- **Bronchiectasis** localised to one lobe, failing medical treatment.
- **Lung abscess** that fails to resolve with prolonged antibiotics and drainage, or is complicated by bleeding.
- **Massive haemoptysis**: position the patient bleeding side down, secure the airway (selective intubation of the non-bleeding lung or a double-lumen tube), give tranexamic acid, and arrange bronchial artery embolisation where available; surgery is reserved for failure or a localised, resectable cause.
- **Hydatid cysts** are uncommon in southern Nigeria but should be remembered in patients from endemic areas.`,
        },
        {
          title: `Mediastinal masses`,
          content: `Mediastinal masses are classified by compartment, because the compartment predicts the likely diagnosis. The International Thymic Malignancy Interest Group (ITMIG) now describes prevascular, visceral and paravertebral compartments, which correspond broadly to the traditional anterior, middle and posterior mediastinum.

| Compartment | Common lesions | Clues |
|---|---|---|
| Anterior (prevascular) | Thymoma, teratoma and other germ cell tumours, lymphoma, retrosternal thyroid | The "four Ts"; myasthenia gravis with thymoma; raised AFP or beta-hCG in non-seminomatous germ cell tumours |
| Middle (visceral) | Lymphadenopathy (TB, lymphoma, sarcoidosis, metastases), bronchogenic and pericardial cysts | Hilar and paratracheal nodes; TB is common in our setting |
| Posterior (paravertebral) | Neurogenic tumours (schwannoma, neurofibroma, ganglioneuroma, neuroblastoma in children) | Rib or vertebral erosion; dumb-bell extension into the spinal canal |

Contrast CT is the key investigation, with tumour markers in young men with anterior masses. Tissue diagnosis is by CT-guided core biopsy, EBUS-TBNA, mediastinoscopy or anterior mediastinotomy (Chamberlain procedure). Thymomas that appear encapsulated are usually resected without prior biopsy; lymphoma is treated with chemotherapy, so obtaining enough tissue for typing matters more than resection.

A **large anterior mediastinal mass is an anaesthetic emergency in waiting**: general anaesthesia and muscle relaxation can cause total airway or cardiovascular collapse. Warning features include orthopnoea, stridor, superior vena cava obstruction and tracheal compression on CT. Biopsy such patients under local anaesthesia where possible, keep them breathing spontaneously, and involve a senior anaesthetist before any sedation.`,
        },
      ],
    },
    {
      title: `Oesophageal Disorders Requiring Surgery`,
      content: `Oesophageal surgery is among the most demanding in thoracic practice. This section covers the conditions that trainees in Nigeria encounter most: perforation, foreign bodies, corrosive injury, carcinoma and achalasia.`,
      subsections: [
        {
          title: `Oesophageal perforation and Boerhaave syndrome`,
          content: `Causes include **iatrogenic** injury during endoscopy and dilatation (the most common cause in most series), **spontaneous rupture** after forceful vomiting (Boerhaave syndrome), foreign bodies, trauma, corrosives and tumours. Boerhaave rupture typically affects the left posterolateral wall of the distal oesophagus.

**Mackler's triad** (vomiting, lower chest pain and subcutaneous emphysema) is classical but often incomplete. The pain may mimic myocardial infarction, perforated peptic ulcer or pancreatitis. A chest radiograph may show pneumomediastinum, surgical emphysema, a left pleural effusion or hydropneumothorax. **Water-soluble contrast swallow** or CT with oral contrast confirms the leak; a pleural aspirate with low pH, food particles or a raised amylase is highly suggestive.

Management principles:

1. Nil by mouth, intravenous fluids and broad-spectrum antibiotics with antifungal cover.
2. Drain all contaminated pleural and mediastinal collections.
3. Restore oesophageal continuity or control the leak: primary repair with tissue reinforcement (pleural, intercostal muscle or diaphragmatic flap) is preferred in fit patients presenting early; endoscopic stents or clips suit selected contained leaks.
4. Provide nutritional access (feeding jejunostomy or gastrostomy).
5. For late presentation with severe mediastinitis or an underlying tumour, consider exclusion and diversion (cervical oesophagostomy and gastrostomy) or oesophagectomy.

Delay beyond 24 hours is associated with markedly higher mortality, so the diagnosis must be considered early in any patient with chest pain after vomiting or instrumentation.`,
        },
        {
          title: `Foreign bodies`,
          content: `Coins are the commonest oesophageal foreign bodies in children and lodge mostly at the cricopharyngeus. In adults, food bolus impaction and fish or meat bones predominate. **Button batteries** in the oesophagus are emergencies, because they cause liquefactive necrosis within hours and can erode into the trachea or aorta; they need removal at once. Rigid or flexible oesophagoscopy is used for removal; sharp objects need careful extraction with protective overtubes. After removal, look for mucosal injury and signs of perforation.`,
        },
        {
          title: `Corrosive ingestion and strictures`,
          content: `Alkalis such as caustic soda cause liquefactive necrosis with deep penetration; acids cause coagulative necrosis. Ingestion may be accidental in children, often from drinks bottles used to store caustic solutions, or deliberate in adults.

Acute management: resuscitate and secure the airway if there is stridor or drooling; do not induce vomiting or attempt neutralisation; give nothing by mouth; and perform early endoscopy (ideally within 12–48 hours) to grade the injury, unless perforation is suspected. The **Zargar classification** is used:

| Grade | Endoscopic finding | Expected course |
|---|---|---|
| 0 | Normal | Discharge |
| 1 | Oedema and hyperaemia | Heals without stricture |
| 2a | Superficial ulcers, erosions, exudates | Low stricture risk |
| 2b | Deep or circumferential ulcers | High stricture risk |
| 3a | Scattered necrosis | High stricture risk |
| 3b | Extensive necrosis | Risk of perforation and death |

Signs of full-thickness necrosis or perforation (peritonitis, mediastinitis, free air) need emergency resection. Strictures typically develop after the third week and are managed by **serial dilatation** (bougie or balloon), with a gastrostomy for nutrition. Strictures that are long, multiple or resistant to dilatation require **oesophageal replacement**, most often with colon or a gastric conduit. Patients with corrosive strictures have a long-term increased risk of oesophageal carcinoma and need surveillance.`,
        },
        {
          title: `Oesophageal carcinoma`,
          content: `Squamous cell carcinoma predominates in sub-Saharan Africa, whereas adenocarcinoma of the lower oesophagus has become common in Western countries. Risk factors for squamous carcinoma include tobacco, alcohol, very hot beverages, nutritional deficiencies, corrosive strictures and achalasia; adenocarcinoma is associated with reflux, Barrett's oesophagus and obesity.

Patients present with **progressive dysphagia** (solids then liquids), weight loss, regurgitation, and sometimes hoarseness or a tracheo-oesophageal fistula with coughing on swallowing. Diagnosis is by endoscopy and biopsy, staging by CT (and PET-CT and endoscopic ultrasound where available).

For resectable disease in fit patients, neoadjuvant chemoradiotherapy (CROSS regimen) or perioperative chemotherapy followed by **oesophagectomy** (Ivor Lewis, McKeown three-stage or transhiatal approaches) is standard. In Nigeria most patients present with advanced, unresectable disease, and the priority is **palliation of dysphagia**: self-expanding metal stents, radiotherapy or brachytherapy, and nutritional support. Gastrostomy improves nutrition but not the ability to swallow saliva.`,
        },
        {
          title: `Achalasia`,
          content: `Achalasia is loss of inhibitory neurons in the myenteric plexus, producing failure of lower oesophageal sphincter relaxation and absent peristalsis. Patients present with dysphagia to both solids and liquids, regurgitation of undigested food and weight loss, often over years. Barium swallow shows a dilated oesophagus tapering to a smooth "bird's beak"; endoscopy excludes pseudoachalasia from tumour; high-resolution manometry confirms the diagnosis and the Chicago classification divides it into types I, II and III, with type II responding best to treatment.

Treatment options are pneumatic dilatation, **laparoscopic Heller myotomy with partial fundoplication** (Dor or Toupet), and peroral endoscopic myotomy (POEM), which carries a higher rate of reflux. Botulinum toxin injection gives temporary relief for frail patients. Chagas disease causes an identical picture but is not seen in West Africa.`,
        },
      ],
    },
    {
      title: `Thoracic Incisions, Perioperative Care and Complications`,
      content: `Choosing the right incision and anticipating complications are core skills of the thoracic surgeon.`,
      subsections: [
        {
          title: `Common thoracic incisions`,
          content: `| Incision | Access | Typical uses |
|---|---|---|
| Posterolateral thoracotomy | Whole hemithorax, posterior mediastinum | Lung resection, decortication, oesophagus |
| Anterolateral thoracotomy | Anterior hemithorax, heart (left) | Trauma, resuscitative thoracotomy |
| Clamshell (bilateral anterior) | Both pleural spaces, heart, anterior mediastinum | Major trauma, bilateral access |
| Median sternotomy | Heart, great vessels, anterior mediastinum | Cardiac injury, thymectomy |
| VATS (one to three ports) | Pleura, lung, mediastinum | Pneumothorax, biopsy, lobectomy, empyema |
| Axillary or muscle-sparing thoracotomy | Upper hemithorax | Apical bullae, sympathectomy |

The patient is positioned in the lateral decubitus position for most thoracotomies. Lung isolation with a double-lumen tube or bronchial blocker allows the operated lung to collapse and protects the other lung from blood or pus.`,
        },
        {
          title: `Enhanced recovery after thoracic surgery`,
          content: `Enhanced recovery principles apply to thoracic surgery:

- Smoking cessation, nutritional optimisation and pre-habilitation (walking, breathing exercises).
- Regional analgesia (thoracic epidural or paravertebral catheter) with multimodal oral analgesia.
- Restrictive but adequate fluid therapy, since lung resection patients are vulnerable to pulmonary oedema.
- Early mobilisation, chest physiotherapy and incentive spirometry from the first postoperative day.
- Minimal drains, removed as soon as criteria are met.
- VTE prophylaxis with low molecular weight heparin and mechanical methods.`,
        },
        {
          title: `Postoperative complications`,
          content: `| Complication | Features | Management |
|---|---|---|
| Prolonged air leak | Bubbling beyond 5 days | Continue drainage, ambulatory valve, blood patch, chemical pleurodesis, reoperation if large |
| Atelectasis and sputum retention | Hypoxia, collapse on radiograph | Analgesia, physiotherapy, bronchoscopic toilet |
| Pneumonia | Fever, purulent sputum | Antibiotics, physiotherapy |
| Atrial fibrillation | Common in the first few days after lung resection | Rate control, correct potassium and magnesium, anticoagulation if persistent |
| Bronchopleural fistula | Fever, cough with fluid like the effusion, falling fluid level after pneumonectomy | Drainage, bronchoscopy, re-closure with muscle flap or open window |
| Post-pneumonectomy empyema | Sepsis, often with fistula | Drainage, open window, later space obliteration |
| Post-pneumonectomy pulmonary oedema | Hypoxia from the second or third day | Supportive; prevent with fluid restriction |
| Haemorrhage | High drain output, shock | Resuscitate, re-explore |
| Chylothorax | Milky drain fluid after starting feeds | Diet, drainage, duct ligation if high output |
| Recurrent laryngeal or phrenic nerve injury | Hoarseness, weak cough, raised hemidiaphragm | Speech therapy; medialisation if persistent |
| Anastomotic leak after oesophagectomy | Sepsis, saliva in drain | Drainage, stent, or diversion |

Bronchopleural fistula is more common after **right pneumonectomy**, because the right main bronchial stump is larger and has a poorer blood supply and less mediastinal tissue cover. After a pneumonectomy, the patient should lie with the operated side down to protect the remaining lung from spill-over if a fistula develops.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, the Elderly and Pregnancy`,
      content: `Thoracic problems in special groups follow the same principles, but anatomy, physiology and priorities differ.`,
      subsections: [
        {
          title: `Children`,
          content: `- The child's chest wall is **compliant**, so serious intrathoracic injury (pulmonary contusion, cardiac injury) can occur without rib fractures. Rib fractures in a child indicate major force and, in infants, should raise suspicion of non-accidental injury.
- The mediastinum is mobile, so tension physiology develops quickly. Needle decompression is performed at the second intercostal space in the mid-clavicular line.
- **Inhaled foreign bodies** (groundnuts, seeds, beads) are common in toddlers; a history of choking, unilateral wheeze and air trapping on expiratory radiographs should lead to rigid bronchoscopy.
- **Paediatric empyema**, often due to Staphylococcus aureus or Streptococcus pneumoniae, is treated with antibiotics and drainage; intrapleural urokinase or VATS are equivalent options in published trials. Pneumatoceles from staphylococcal pneumonia usually resolve without surgery.
- Congenital lesions include congenital diaphragmatic hernia, congenital pulmonary airway malformation, congenital lobar emphysema, oesophageal atresia with tracheo-oesophageal fistula and pectus deformities.
- Children with caustic strictures may need years of dilatation or colonic replacement, with major nutritional and social consequences.`,
        },
        {
          title: `The elderly`,
          content: `Older patients have less physiological reserve, more comorbidity and frequently take anticoagulant or antiplatelet drugs. After rib fractures they are at greater risk of pneumonia, respiratory failure and death, so admission, regional analgesia and early physiotherapy are essential even for apparently minor injuries. For lung cancer, chronological age alone should not exclude surgery; assessment of function, frailty and patient wishes, and consideration of limited resection or stereotactic radiotherapy, allow a tailored plan.`,
        },
        {
          title: `Pregnancy`,
          content: `In pregnancy the diaphragm is elevated by up to 4 cm, so **chest drains should be inserted one or two intercostal spaces higher** than usual to avoid abdominal injury. Oxygen consumption rises and functional residual capacity falls, so pregnant women desaturate rapidly. After about 20 weeks, manual left uterine displacement or a left lateral tilt relieves aortocaval compression during resuscitation. Necessary imaging, including chest radiographs and CT, should not be withheld, since maternal survival is the priority for the fetus too; shield the abdomen where possible. Involve the obstetric team early.`,
        },
      ],
    },
    {
      title: `Thoracic Surgery in Resource-Limited Settings`,
      content: `Much excellent thoracic care is delivered in Nigerian hospitals without VATS, PET-CT or rib plating. The key is to do the basic things very well and to know when and how to refer.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Clinical diagnosis first.** Tension pneumothorax and tamponade are diagnosed at the bedside; delay for imaging kills.
- **Ultrasound everywhere.** A portable ultrasound machine detects pneumothorax, haemothorax, effusion and pericardial fluid, and guides safe drain placement.
- **Underwater seal systems.** Where commercial units are scarce, a sterile glass or plastic bottle with sterile water and a correctly submerged tube works well if the principles are understood. A Heimlich flutter valve allows ambulatory care.
- **Blood conservation.** Tranexamic acid, autotransfusion of uncontaminated haemothorax blood and careful surgical haemostasis reduce reliance on scarce donor blood.
- **Early decortication.** Late empyema is common; a well-done open decortication is effective and can be performed in general surgical units with careful planning.
- **Nutrition.** Malnourished empyema and oesophageal patients benefit from early enteral feeding, including feeding gastrostomy or jejunostomy.
- **Tuberculosis and HIV.** Test every patient with pleural disease for HIV and tuberculosis, and coordinate treatment with physicians.`,
        },
        {
          title: `Training, teamwork and referral`,
          content: `Every surgical trainee should be competent in chest drain insertion, needle and finger decompression, eFAST, and the management of the drained patient. Nurses should be trained to observe drains, record output and recognise blocked or dislodged tubes. Units should agree local protocols for analgesia in rib fractures, criteria for thoracotomy and empyema pathways.

Refer early to a cardiothoracic centre for suspected great vessel or tracheobronchial injury, potentially resectable lung or oesophageal cancer, complex empyema with bronchopleural fistula, corrosive strictures needing replacement, and persistent air leaks. Stabilise before transfer: airway, drains in place and functioning, venous access, blood available, analgesia and a clear handover note.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most chest injuries are managed without thoracotomy; airway care, oxygen, analgesia and a well-placed chest drain save most lives.`,
    `Tension pneumothorax is a clinical diagnosis; decompress immediately (fourth or fifth intercostal space anterior to the mid-axillary line in adults) and follow with a chest drain.`,
    `Insert chest drains in the safe triangle, over the upper border of the rib, with blunt dissection and finger confirmation; never use a trocar to force entry.`,
    `Thoracotomy after haemothorax is indicated by about 1,500 mL immediate drainage, more than 200 mL per hour for 2–4 hours, or persistent instability; the trend in physiology matters most.`,
    `In flail chest the underlying pulmonary contusion and pain cause most of the respiratory failure; analgesia, physiotherapy and judicious fluids are the foundations of care.`,
    `Light's criteria separate transudates from exudates; a pleural fluid pH below 7.2, pus or positive microbiology mandates drainage of a parapneumonic effusion.`,
    `Empyema progresses through exudative, fibrinopurulent and organising stages; late organised empyema with trapped lung needs decortication.`,
    `Intrapleural tPA with DNase (MIST2) improves drainage of pleural infection; streptokinase alone does not.`,
    `Lobectomy with nodal dissection is the standard operation for operable early NSCLC; segmentectomy is an alternative for small peripheral tumours.`,
    `Predicted postoperative FEV1 and DLCO above 60% indicate low risk for lung resection; lower values need exercise testing.`,
    `Oesophageal perforation must be suspected after vomiting or instrumentation with chest pain; delay beyond 24 hours sharply increases mortality.`,
    `Corrosive oesophageal injury is graded endoscopically (Zargar); strictures are dilated serially and long or resistant ones need oesophageal replacement.`,
  ],

  examTips: [
    `In OSCE stations on chest drains, examiners expect you to name the boundaries of the safe triangle, describe blunt dissection over the upper border of the rib, and explain swinging and bubbling.`,
    `Know the immediately life-threatening chest injuries of the primary survey and the single immediate action for each, and be able to say that ATLS 10th edition moved flail chest with pulmonary contusion to the secondary survey.`,
    `For empyema questions, state the three ATS stages, the pleural fluid features of each and the matching treatment; mention TB and HIV testing in a Nigerian context.`,
    `When asked about lung cancer surgery, structure your answer as diagnosis, staging, fitness (ppoFEV1, ppoDLCO, exercise testing), operation and adjuvant therapy.`,
    `In Part II vivas, be ready to discuss controversies: needle decompression site, drain size for haemothorax, rib fixation, and segmentectomy versus lobectomy.`,
    `For Boerhaave syndrome, quote Mackler's triad, the usual site (left posterolateral distal oesophagus) and the investigation of choice (water-soluble contrast swallow or CT with oral contrast).`,
  ],

  clinicalPearls: [
    `A ventilated patient with suddenly rising airway pressures, falling saturation and hypotension has a tension pneumothorax until proven otherwise.`,
    `A chest drain that stops swinging is either blocked, kinked, misplaced or in a fully expanded lung; examine the patient and get a radiograph before assuming success.`,
    `Never clamp a bubbling chest drain, especially during transfer; it can create a tension pneumothorax.`,
    `A persistent large air leak with a lung that will not re-expand despite a working drain suggests tracheobronchial injury; arrange bronchoscopy.`,
    `In a smoker with a "TB" opacity that does not improve after two months of treatment, think of lung cancer and obtain tissue.`,
    `Particulate matter or food in a chest drain means oesophageal perforation; check pleural fluid amylase and pH.`,
    `A left thoracoabdominal stab wound in a stable patient needs laparoscopy to exclude a diaphragmatic injury that can present years later as strangulated hernia.`,
    `In the pregnant trauma patient, put the chest drain one or two spaces higher than usual.`,
  ],

  commonMistakes: [
    `Delaying decompression of tension pneumothorax to obtain a chest radiograph.`,
    `Inserting chest drains below the nipple line or too posteriorly, injuring the liver, spleen or long thoracic nerve, or using a trocar.`,
    `Clamping a chest drain to stop bleeding, which hides ongoing haemorrhage and risks tension.`,
    `Performing repeated needle aspirations of a loculated empyema instead of draining it properly and referring early for surgery.`,
    `Measuring pleural fluid pH with litmus paper or after leaving the sample exposed to air, which gives misleading results.`,
    `Under-treating pain in elderly patients with rib fractures and discharging them home, leading to pneumonia and respiratory failure.`,
    `Treating a persistent lung opacity empirically as tuberculosis without microbiological confirmation, delaying the diagnosis of lung cancer.`,
    `Giving oral feeds or inducing vomiting after caustic ingestion before endoscopic assessment.`,
  ],

  references: [
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Sellke FW, del Nido PJ, Swanson SJ, editors. Sabiston and Spencer Surgery of the Chest. 9th ed. Philadelphia: Elsevier; 2016.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3).`,
    `Light RW, MacGregor MI, Luchsinger PC, Ball WC. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med. 1972;77(4):507–513.`,
    `Rahman NM, Maskell NA, West A, et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection. N Engl J Med. 2011;365(6):518–526.`,
    `Brunelli A, Kim AW, Berger KI, Addrizzo-Harris DJ. Physiologic evaluation of the patient with lung cancer being considered for resectional surgery: Diagnosis and management of lung cancer, 3rd ed: American College of Chest Physicians evidence-based clinical practice guidelines. Chest. 2013;143(5 Suppl):e166S–e190S.`,
    `Ginsberg RJ, Rubinstein LV. Randomized trial of lobectomy versus limited resection for T1 N0 non-small cell lung cancer. Lung Cancer Study Group. Ann Thorac Surg. 1995;60(3):615–622.`,
    `Saji H, Okada M, Tsuboi M, et al. Segmentectomy versus lobectomy in small-sized peripheral non-small-cell lung cancer (JCOG0802/WJOG4607L): a multicentre, open-label, phase 3, randomised, controlled, non-inferiority trial. Lancet. 2022;399:1607–1617.`,
    `Kasotakis G, Hasenboehler EA, Streib EW, et al. Operative fixation of rib fractures after blunt trauma: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2017;82(3):618–626.`,
    `Bulger EM, Arneson MA, Mock CN, Jurkovich GJ. Rib fractures in the elderly. J Trauma. 2000;48(6):1040–1046.`,
    `Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159–173.`,
    `Altorki N, Wang X, Kozono D, et al. Lobar or sublobar resection for peripheral stage IA non-small-cell lung cancer. N Engl J Med. 2023;388(6):489–498.`,
    `Zargar SA, Kochhar R, Mehta S, Mehta SK. The role of fiberoptic endoscopy in the management of corrosive ingestion and modified endoscopic classification of burns. Gastrointest Endosc. 1991;37(2):165–169.`,
    `van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer. N Engl J Med. 2012;366(22):2074–2084.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376:23–32.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old motorcyclist is brought in after a crash. He is agitated, with respiratory rate 36 per minute, SpO2 82% on oxygen, BP 78/50 mmHg, distended neck veins, trachea deviated to the left and an absent breath sound with hyper-resonance on the right. What is the most appropriate immediate action?`,
      options: [
        `Obtain an urgent portable chest radiograph to confirm the diagnosis`,
        `Perform an eFAST examination of the pericardium`,
        `Decompress the right pleural space immediately, then insert a chest drain`,
        `Intubate and start positive-pressure ventilation`,
        `Give a 2 L crystalloid bolus and reassess`,
      ],
      correctAnswer: 2,
      explanation: `This is tension pneumothorax, a clinical diagnosis requiring immediate needle or finger decompression followed by a chest drain. Waiting for a radiograph or eFAST delays life-saving treatment while venous return continues to fall. Intubation and positive-pressure ventilation before decompression will increase intrapleural pressure and may precipitate cardiac arrest. Fluid alone does not relieve the mechanical obstruction to venous return, although intravenous access and fluids are appropriate once decompression is done.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man with a stab wound to the right chest has a chest drain inserted. 1,700 mL of blood drains immediately. He remains hypotensive despite 2 units of blood. What is the most appropriate next step?`,
      options: [
        `Urgent thoracotomy in theatre`,
        `Clamp the chest drain to tamponade the bleeding`,
        `Insert a second chest drain to improve evacuation`,
        `CT angiography of the chest`,
        `Observe hourly drainage for the next 4 hours`,
      ],
      correctAnswer: 0,
      explanation: `An initial drainage above 1,500 mL with ongoing haemodynamic instability meets the criteria for urgent thoracotomy. Clamping the drain hides continued bleeding and risks tension physiology. A second drain does not stop arterial bleeding. CT is inappropriate in an unstable patient and delays control. Observing drainage for 2–4 hours is reasonable only in a patient who stabilises after a smaller initial drainage, not in one who remains shocked despite transfusion.`,
    },
    {
      id: 'q3',
      question: `A 72-year-old woman fell at home and has three fractured ribs on the left with no pneumothorax. She is alert, SpO2 95% on air, and asks to go home with paracetamol. What is the best management?`,
      options: [
        `Discharge with oral paracetamol and review in clinic in 2 weeks`,
        `Discharge with oral opioids and advice to rest in bed`,
        `Apply a chest strapping and discharge`,
        `Arrange elective rib fixation`,
        `Admit for multimodal and regional analgesia, physiotherapy and monitoring`,
      ],
      correctAnswer: 4,
      explanation: `Elderly patients with multiple rib fractures have high rates of pneumonia, respiratory failure and death, rising with each additional fracture. Admission for effective analgesia, including regional blocks, with physiotherapy and close monitoring is recommended. Discharge with simple analgesia or opioids risks sputum retention, especially with bed rest. Chest strapping restricts ventilation and promotes atelectasis. Rib fixation is mainly considered for flail chest or severe displacement, not uncomplicated fractures.`,
    },
    {
      id: 'q4',
      question: `A house officer is about to insert a chest drain for a traumatic haemothorax. Which description of the site and technique is most appropriate?`,
      options: [
        `Second intercostal space, mid-clavicular line, using a trocar`,
        `Fifth intercostal space just anterior to the mid-axillary line, blunt dissection over the upper border of the rib`,
        `Seventh intercostal space, posterior axillary line, along the lower border of the rib`,
        `Fourth intercostal space, parasternal, with sharp dissection through the intercostals`,
        `Eighth intercostal space, mid-scapular line, under ultrasound guidance`,
      ],
      correctAnswer: 1,
      explanation: `The safe triangle (lateral border of pectoralis major, anterior border of latissimus dorsi, nipple line) with blunt dissection over the upper border of the rib avoids the neurovascular bundle and abdominal organs. The second space mid-clavicular site is for needle decompression in children, and trocars cause organ injury. Low posterior sites risk liver, spleen and diaphragm injury, and passing below the rib hits the bundle. Parasternal insertion endangers the internal thoracic artery.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old man has had fever and right pleuritic pain for 10 days after pneumonia. Ultrasound shows a septated effusion. Aspirate is turbid with pH 7.05, glucose 1.8 mmol/L and LDH 1,800 IU/L; Gram stain is negative. What is the best next step?`,
      options: [
        `Continue antibiotics alone and repeat ultrasound in a week`,
        `Perform daily therapeutic needle aspirations`,
        `Arrange immediate open decortication`,
        `Insert an image-guided chest drain and continue antibiotics`,
        `Start antituberculous therapy empirically`,
      ],
      correctAnswer: 3,
      explanation: `A turbid, septated effusion with pH below 7.2 and low glucose is a complicated parapneumonic effusion (fibrinopurulent stage) that needs drainage plus antibiotics, regardless of a negative Gram stain. Antibiotics alone are inadequate. Repeated aspirations fail with loculation and delay definitive care. Decortication is reserved for failure of drainage or organised empyema with trapped lung. TB should be tested for, but the biochemistry here indicates bacterial infection needing drainage.`,
    },
    {
      id: 'q6',
      question: `A patient with pleural infection has had a 14 Fr drain for 3 days with antibiotics. Ultrasound shows a residual loculated collection, fever persists, and he is not fit for general anaesthesia this week. What intrapleural therapy has trial evidence for improving drainage?`,
      options: [
        `Tissue plasminogen activator combined with DNase`,
        `Streptokinase alone`,
        `DNase alone`,
        `Intrapleural gentamicin`,
        `Intrapleural hydrocortisone`,
      ],
      correctAnswer: 0,
      explanation: `The MIST2 trial showed that combined tPA (10 mg) and DNase (5 mg) twice daily for 3 days improved radiological drainage and reduced surgical referral and hospital stay. Each agent alone, including DNase, was not superior to placebo, and MIST1 found streptokinase did not improve mortality or need for surgery. Intrapleural antibiotics and steroids have no established role; systemic antibiotics are the standard.`,
    },
    {
      id: 'q7',
      question: `A 55-year-old farmer has had a right empyema for 8 weeks, treated with repeated aspirations at a health centre. CT shows a thick enhancing pleural peel, a small residual collection and a contracted hemithorax, with lung parenchyma that appears healthy. Which treatment is most appropriate?`,
      options: [
        `Insertion of a large-bore chest drain`,
        `Intrapleural fibrinolytic therapy`,
        `Decortication by thoracotomy`,
        `Right pneumonectomy`,
        `Six weeks of intravenous antibiotics alone`,
      ],
      correctAnswer: 2,
      explanation: `This is stage III (organising) empyema with a fibrous peel trapping a lung that appears healthy and should re-expand once freed, so decortication is indicated. A drain or fibrinolytics cannot remove an organised peel. Pneumonectomy is reserved for a destroyed lung, not a healthy trapped one. Antibiotics alone will not clear undrained pus or release the trapped lung.`,
    },
    {
      id: 'q8',
      question: `Pleural fluid from a 50-year-old woman with breathlessness shows protein 28 g/L (serum 70 g/L), LDH 90 IU/L (serum 200 IU/L; upper limit of normal serum LDH 250 IU/L). How should this fluid be classified?`,
      options: [
        `Exudate, because the LDH ratio exceeds 0.4`,
        `Exudate, because pleural protein exceeds 25 g/L`,
        `Exudate, because pleural LDH exceeds one-third of serum upper limit`,
        `Chylous effusion`,
        `Transudate, because none of Light's criteria are met`,
      ],
      correctAnswer: 4,
      explanation: `Protein ratio is 0.4 (not above 0.5), LDH ratio is 0.45 (not above 0.6) and pleural LDH is 90 IU/L, below two-thirds of 250 (about 167). No Light criterion is met, so this is a transudate. The protein cut-off of 30 g/L is a cruder rule and is not the basis of Light's criteria, and the LDH thresholds offered in the distractors are incorrect. There is no milky fluid or triglyceride result to suggest chylothorax.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man vomited forcefully after a heavy meal and alcohol and developed severe lower chest pain. He has crepitus in the neck. Chest radiograph shows pneumomediastinum and a left effusion. What is the most appropriate next investigation?`,
      options: [
        `Barium swallow as the first contrast study`,
        `Serum lipase and abdominal ultrasound`,
        `Troponin and coronary angiography`,
        `Water-soluble contrast swallow or CT with oral contrast`,
        `Immediate flexible upper endoscopy with insufflation`,
      ],
      correctAnswer: 3,
      explanation: `Mackler's triad with pneumomediastinum and left effusion suggests Boerhaave syndrome. Water-soluble contrast swallow or CT with oral contrast confirms and localises the perforation. Barium leaking into the mediastinum causes inflammation, so it is used only if water-soluble studies are negative. Pancreatitis and myocardial infarction are differentials but do not explain surgical emphysema. Endoscopy with insufflation can enlarge the tear and worsen contamination and is not the first diagnostic step.`,
    },
    {
      id: 'q10',
      question: `A 62-year-old smoker has a 3 cm peripheral right upper lobe adenocarcinoma with no nodal or distant disease on CT and PET. FEV1 is 2.4 L (85% predicted) and DLCO 80% predicted. What is the most appropriate treatment?`,
      options: [
        `Wedge resection`,
        `Right upper lobectomy with systematic mediastinal lymph node dissection`,
        `Right pneumonectomy`,
        `Palliative chemotherapy`,
        `Observation with repeat CT in 3 months`,
      ],
      correctAnswer: 1,
      explanation: `This is early-stage NSCLC in a fit patient; anatomical lobectomy with systematic nodal dissection is standard. The Lung Cancer Study Group trial showed higher local recurrence after limited resection, and wedge resection is not an anatomical cancer operation. Segmentectomy is an alternative mainly for tumours of 2 cm or less. Pneumonectomy removes unnecessary lung with higher mortality. Chemotherapy alone and observation would forfeit a curative opportunity.`,
    },
    {
      id: 'q11',
      question: `A patient being assessed for a right lower lobectomy (5 of 19 segments) has a preoperative FEV1 of 70% predicted and DLCO 72% predicted. Which statement about his predicted postoperative values is correct?`,
      options: [
        `ppoFEV1 is about 18%, indicating inoperability`,
        `ppoFEV1 is about 52%, so low-technology exercise testing is advised`,
        `ppoFEV1 is about 70%, so he can proceed without further tests`,
        `Predicted postoperative values are only needed for pneumonectomy`,
        `ppoDLCO is irrelevant if ppoFEV1 is adequate`,
      ],
      correctAnswer: 1,
      explanation: `ppoFEV1 equals 70% multiplied by 14/19, about 52%; ppoDLCO is about 53%. Under the ACCP algorithm, values between 30% and 60% call for a stair climb or shuttle walk test. The 18% figure confuses the resected with the remaining fraction. Unchanged values ignore the resected segments. Predicted values are needed for any anatomical resection, and DLCO independently predicts complications, so it cannot be disregarded.`,
    },
    {
      id: 'q12',
      question: `A 4-year-old boy swallowed liquid caustic soda stored in a soft-drink bottle 6 hours ago. He is drooling but has no stridor; abdomen is soft and the chest radiograph is normal. What is the most appropriate management?`,
      options: [
        `Induce vomiting with ipecacuanha`,
        `Give dilute vinegar to neutralise the alkali`,
        `Start oral feeds to test swallowing`,
        `Perform oesophageal dilatation within 48 hours`,
        `Keep nil by mouth, resuscitate and arrange early endoscopy to grade the injury`,
      ],
      correctAnswer: 4,
      explanation: `After caustic ingestion, the child should be kept nil by mouth and resuscitated, with endoscopy within about 12–48 hours to grade injury (Zargar) and plan care, provided perforation is not suspected. Inducing vomiting re-exposes the oesophagus, and neutralisation causes exothermic injury. Oral feeds before assessment are unsafe in a drooling child. Dilatation in the acute phase risks perforation; strictures form after about three weeks and are dilated then.`,
    },
    {
      id: 'q13',
      question: `A 35-year-old woman had serial dilatations for a corrosive stricture over 18 months. She now has a 12 cm stricture with recurrence within 2 weeks of each dilatation and is losing weight. What is the most appropriate definitive management?`,
      options: [
        `Oesophageal replacement, for example with colon or stomach`,
        `Continue dilatation every 2 weeks indefinitely`,
        `Permanent self-expanding metal stent`,
        `Botulinum toxin injection`,
        `Heller myotomy`,
      ],
      correctAnswer: 0,
      explanation: `Long strictures that recur rapidly despite repeated dilatation are refractory and are best treated by oesophageal replacement (colon interposition or gastric conduit), often with a feeding gastrostomy to optimise nutrition first. Indefinite dilatation carries cumulative perforation risk. Permanent metal stents are for malignant disease and cause complications in benign strictures. Botulinum toxin and Heller myotomy treat achalasia, not fibrotic strictures.`,
    },
    {
      id: 'q14',
      question: `A 22-year-old has a stab wound in the left fourth intercostal space just lateral to the sternum. BP 80/60 mmHg, raised JVP, muffled heart sounds. eFAST shows pericardial fluid. What is the definitive treatment?`,
      options: [
        `Repeated pericardiocentesis`,
        `Chest drain on the left side`,
        `Operative decompression and cardiac repair via sternotomy or left anterolateral thoracotomy`,
        `CT angiography of the chest`,
        `Inotropes and observation in ICU`,
      ],
      correctAnswer: 2,
      explanation: `This is traumatic cardiac tamponade from a penetrating cardiac-box wound. Definitive treatment is operative pericardial decompression and repair of the cardiac wound. Pericardiocentesis is only a temporary bridge and often fails because blood clots. A chest drain does not decompress the pericardium. CT delays surgery in an unstable patient, and inotropes cannot overcome the mechanical restriction of filling.`,
    },
    {
      id: 'q15',
      question: `A 27-year-old male with a first primary spontaneous pneumothorax is mildly breathless on exertion only. Radiograph shows a 2.5 cm rim at the hilum. According to current BTS guidance, which statement is most accurate?`,
      options: [
        `He must have a large-bore chest drain`,
        `VATS pleurectomy is indicated after a first episode`,
        `He should receive high-flow oxygen and remain in hospital until resolution`,
        `Conservative outpatient management, aspiration or an ambulatory device are options, guided by symptoms and preference`,
        `He may fly within 24 hours if he feels well`,
      ],
      correctAnswer: 3,
      explanation: `The 2023 BTS guideline emphasises symptoms and patient priorities over size; minimally symptomatic primary pneumothorax may be managed conservatively, by aspiration or with an ambulatory device. Large-bore drains are unnecessary. Surgery is generally reserved for recurrence, persistent leak or special occupations. Mandatory admission is not required. Air travel should be avoided until radiological resolution is confirmed.`,
    },
    {
      id: 'q16',
      question: `On the second day after a right pneumonectomy for central carcinoma, a patient becomes increasingly hypoxic with bilateral infiltrates on the radiograph. Fluid balance shows a positive balance of 4 litres. There is no fever, and the bronchial stump appears intact on bronchoscopy. What is the most likely diagnosis?`,
      options: [
        `Bronchopleural fistula`,
        `Post-pneumonectomy empyema`,
        `Chylothorax`,
        `Post-pneumonectomy pulmonary oedema`,
        `Recurrent laryngeal nerve palsy`,
      ],
      correctAnswer: 3,
      explanation: `Post-pneumonectomy pulmonary oedema typically presents within the first few days with hypoxia and infiltrates in the remaining lung and is associated with positive fluid balance; prevention with fluid restriction is key. An intact stump excludes bronchopleural fistula. Empyema presents with sepsis later. Chylothorax affects the operated space and not the remaining lung. Nerve palsy causes hoarseness and weak cough rather than diffuse infiltrates.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old man had a chest drain for traumatic haemothorax 5 days ago. He is stable, but CT shows a 600 mL clotted collection with a partly collapsed lower lobe. VATS is available. What is the best management?`,
      options: [
        `VATS evacuation of the retained haemothorax`,
        `Insertion of a second chest drain`,
        `Observation, as retained blood always resorbs`,
        `Six weeks of oral antibiotics`,
        `Decortication after 3 months if symptoms persist`,
      ],
      correctAnswer: 0,
      explanation: `Retained haemothorax of significant volume should be evacuated early, ideally by VATS within the first week, to prevent empyema and fibrothorax. A second drain rarely evacuates clot. Large collections do not reliably resorb and may become infected. Antibiotics alone do not remove clot. Waiting months allows organisation and makes decortication harder and bloodier, with poorer lung function outcomes.`,
    },
    {
      id: 'q18',
      question: `A 68-year-old man has a chest drain after a left upper lobectomy. On the sixth day there is still continuous bubbling, the lung is almost fully expanded and he is clinically well. What is the most appropriate option?`,
      options: [
        `Clamp the drain to see whether the leak stops`,
        `Remove the drain immediately`,
        `Continue drainage with an ambulatory valve or consider blood patch or chemical pleurodesis`,
        `Proceed to completion pneumonectomy`,
        `Commence high-dose corticosteroids`,
      ],
      correctAnswer: 2,
      explanation: `A leak beyond 5 days is a prolonged air leak; in a well patient with an expanded lung, options include continued drainage on an ambulatory valve, autologous blood patch or chemical pleurodesis, with reoperation for large or persistent leaks. Clamping a bubbling drain risks tension pneumothorax, and removing it with an active leak causes recurrence. Completion pneumonectomy is grossly excessive. Steroids impair healing.`,
    },
    {
      id: 'q19',
      question: `A 2-year-old has a sudden choking episode while eating groundnuts, followed by cough and right-sided wheeze. Inspiratory chest radiograph is normal. What is the most appropriate next step?`,
      options: [
        `Treat as asthma with salbutamol and review in a week`,
        `Prescribe oral amoxicillin for presumed pneumonia`,
        `Perform chest physiotherapy with postural drainage`,
        `Arrange CT chest under general anaesthesia`,
        `Arrange rigid bronchoscopy`,
      ],
      correctAnswer: 4,
      explanation: `A witnessed choking episode with unilateral wheeze strongly suggests an inhaled foreign body, usually in the right bronchus. Groundnuts are radiolucent, so a normal inspiratory film does not exclude it; expiratory films may show air trapping. Rigid bronchoscopy is diagnostic and therapeutic. Treating as asthma or pneumonia delays removal and invites complications. Physiotherapy can dislodge the object into the airway. CT adds delay and radiation without removing the object.`,
    },
    {
      id: 'q20',
      question: `A 63-year-old man presents with progressive dysphagia to solids over 4 months and 12 kg weight loss. Endoscopy shows an ulcerated mid-oesophageal tumour; biopsy confirms squamous cell carcinoma. CT shows liver metastases. What is the most appropriate management?`,
      options: [
        `Ivor Lewis oesophagectomy`,
        `Palliation of dysphagia, for example with a self-expanding metal stent, plus nutritional support`,
        `Neoadjuvant chemoradiotherapy followed by oesophagectomy`,
        `Repeated bougie dilatation as the sole treatment`,
        `Feeding jejunostomy only`,
      ],
      correctAnswer: 1,
      explanation: `Distant metastases make the tumour incurable, so treatment aims to palliate dysphagia and maintain nutrition, typically with a stent or radiotherapy or brachytherapy, plus systemic therapy if fit. Oesophagectomy, with or without neoadjuvant therapy, is for resectable non-metastatic disease. Dilatation alone gives brief relief with perforation risk. A jejunostomy provides nutrition but does not allow swallowing of saliva.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old woman has had dysphagia to solids and liquids for 3 years, regurgitation of undigested food and weight loss. Barium swallow shows a dilated oesophagus with a smooth tapering "bird's beak". Endoscopy shows no tumour. Which investigation confirms the diagnosis?`,
      options: [
        `CT chest with contrast`,
        `24-hour pH monitoring`,
        `Endoscopic ultrasound`,
        `Repeat barium meal and follow-through`,
        `High-resolution oesophageal manometry`,
      ],
      correctAnswer: 4,
      explanation: `The picture suggests achalasia. High-resolution manometry confirms impaired lower sphincter relaxation and absent peristalsis, and the Chicago classification subtypes guide treatment. CT and endoscopic ultrasound help to exclude pseudoachalasia from tumour but do not establish achalasia. pH monitoring assesses reflux. A barium follow-through examines the small bowel and adds nothing here.`,
    },
    {
      id: 'q22',
      question: `A pregnant woman at 32 weeks' gestation is injured in a road crash and has a large left haemothorax. Where should the chest drain be inserted?`,
      options: [
        `Seventh intercostal space, posterior axillary line`,
        `Usual fifth space with the patient flat on her back`,
        `One or two intercostal spaces higher than usual, within the safe triangle`,
        `Second intercostal space, mid-clavicular line`,
        `No drain; manage conservatively until after delivery`,
      ],
      correctAnswer: 2,
      explanation: `In late pregnancy the diaphragm is elevated by up to about 4 cm, so drains are placed one or two spaces higher than usual within the safe triangle to avoid abdominal injury. Low posterior sites risk diaphragm and spleen injury. Lying flat causes aortocaval compression; left uterine displacement is needed. The second intercostal mid-clavicular site does not drain blood well. Withholding a drain from a large haemothorax endangers mother and fetus.`,
    },
    {
      id: 'q23',
      question: `A 25-year-old with a left thoracoabdominal stab wound below the nipple is haemodynamically stable with a normal chest radiograph, a soft non-tender abdomen and a negative FAST. What is the best way to exclude diaphragmatic injury?`,
      options: [
        `Repeat chest radiograph in 6 hours`,
        `Diagnostic laparoscopy`,
        `Plain abdominal radiograph`,
        `Discharge with advice`,
        `Barium meal`,
      ],
      correctAnswer: 1,
      explanation: `Small left diaphragmatic lacerations from stab wounds are frequently missed by radiographs, ultrasound and even CT, yet can present years later with strangulated herniation. Diagnostic laparoscopy is the most accurate test in stable patients and allows repair. Serial radiographs and plain abdominal films are insensitive. Discharge risks a missed injury. Barium studies do not reliably detect small diaphragmatic defects.`,
    },
    {
      id: 'q24',
      question: `A 40-year-old has a chest drain for pneumothorax. On the ward round the drain is not swinging or bubbling, and the patient is newly breathless with reduced breath sounds. What should be done first?`,
      options: [
        `Check the tubing and fixation for kinks or dislodgement and obtain a chest radiograph`,
        `Remove the drain because the lung has expanded`,
        `Clamp the drain and observe`,
        `Raise the drainage bottle to the level of the bed`,
        `Increase the opioid dose`,
      ],
      correctAnswer: 0,
      explanation: `A drain that has stopped swinging in a newly breathless patient with reduced breath sounds is probably blocked, kinked or dislodged, and the pneumothorax may have re-accumulated. Check the system and get a chest radiograph. Removal assumes success that the clinical signs contradict. Clamping risks tension. Raising the bottle can siphon fluid back into the chest. Analgesia does not address the mechanical problem.`,
    },
    {
      id: 'q25',
      question: `A 45-year-old previously treated for pulmonary tuberculosis has recurrent haemoptysis. CT shows a fungus ball within a right upper lobe cavity. He coughs up about 400 mL of blood in 24 hours. Besides securing the airway, what is the most appropriate initial positioning and definitive plan?`,
      options: [
        `Place him left side down and plan medical treatment only`,
        `Sit him upright and start antituberculous therapy again`,
        `Place him prone and give oral itraconazole alone`,
        `Place him right side down, give tranexamic acid, arrange bronchial artery embolisation, and plan resection if fit`,
        `Place him left side down and arrange immediate pneumonectomy`,
      ],
      correctAnswer: 3,
      explanation: `Massive haemoptysis from an aspergilloma is managed by placing the bleeding side down to protect the good lung, securing the airway, giving tranexamic acid and arranging bronchial artery embolisation, with resection (usually lobectomy) in fit patients to prevent recurrence. Left side down floods the healthy lung. Antituberculous drugs and oral antifungals do not control haemorrhage. Immediate pneumonectomy is rarely needed and carries high risk.`,
    },
  ],
};

export default article;
