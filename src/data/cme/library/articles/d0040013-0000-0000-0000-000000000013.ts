import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Lung Cancer: Surgical Principles of Diagnosis, Staging and Resection`,

  overview: `Lung cancer is the commonest cause of cancer death in the world. GLOBOCAN estimates put it among the two most frequently diagnosed cancers worldwide, with well over two million new cases and close to two million deaths each year, more deaths than breast, prostate and colorectal cancer combined in many high-income countries. Most patients still present with locally advanced or metastatic disease, when cure is no longer possible. The surgeon's role is therefore twofold: to cure the minority who present with early, resectable disease, and to make sure that every patient, operable or not, is accurately diagnosed and staged so that the right treatment is chosen.

For the surgeon, lung cancer is a disease of decisions. Is this lesion cancer at all, or tuberculosis, a hamartoma or a fungal ball? Is the tumour confined to the lung and its draining hilar nodes, or has it spread to the mediastinum, the pleura, the brain or the adrenals? Will this patient survive the operation and live a tolerable life with the lung that remains? Should the resection be a wedge, a segment, a lobe, a sleeve or the whole lung, and should it be done through a thoracotomy, a thoracoscope or a robot? Should treatment begin with surgery, or with chemotherapy, immunotherapy or radiotherapy? Each of these decisions rests on a body of evidence that has changed rapidly in the last decade: the eighth and ninth editions of the TNM classification, the 2021 WHO classification, endobronchial ultrasound, PET-CT, targeted therapy for driver mutations, perioperative immunotherapy, and the trials that brought segmentectomy back into favour for small peripheral tumours.

In Nigeria and much of West Africa, lung cancer is reported less often than in Europe, North America or East Asia, and the published hospital series are small. Several consistent themes emerge from them: patients present late, often after months of treatment for presumed pulmonary tuberculosis; many are already at stage III or IV at diagnosis; tissue diagnosis, immunohistochemistry and molecular testing are not always available; and PET-CT, endobronchial ultrasound, video-assisted thoracoscopic surgery and stereotactic radiotherapy are concentrated in a few centres. Tobacco use, biomass smoke exposure, occupational exposures and an ageing population mean that the burden is likely to grow.

This lecture is written for final-year students on Surgery 4, who must be able to recognise lung cancer, order the right first investigations, describe the staging system and state the principles of treatment, and for senior residents preparing for the WACS and NPMCN Part II examinations, who must be able to defend a staging and treatment plan, assess fitness for resection from first principles, describe the conduct of a lobectomy and manage its complications. It concentrates on primary lung cancer and the surgical decisions around it; pulmonary metastasectomy, mesothelioma and benign lung disease are covered in other library articles.`,

  learningObjectives: [
    `Describe the epidemiology and risk factors of lung cancer globally and in West Africa, and explain why diagnosis is often delayed in Nigerian practice.`,
    `Classify lung tumours using the 2021 WHO classification, and explain the importance of histological subtype, PD-L1 expression and driver mutations such as EGFR and ALK in planning treatment.`,
    `Recognise the local, regional, metastatic and paraneoplastic presentations of lung cancer, including Pancoast tumour, superior vena cava obstruction and hypercalcaemia.`,
    `Plan and interpret the investigation of a suspected lung cancer or solitary pulmonary nodule, choosing the safest test that gives both diagnosis and the highest stage.`,
    `Apply the eighth edition TNM classification and stage groups, outline the changes in the ninth edition, and describe invasive mediastinal staging with EBUS-TBNA and mediastinoscopy using the IASLC lymph node map.`,
    `Assess physiological fitness for lung resection using predicted postoperative FEV1 and DLCO, exercise testing and the thoracic revised cardiac risk index.`,
    `Select the appropriate extent of resection and surgical approach for a given tumour, and describe the operative principles of lobectomy, segmentectomy, sleeve resection, pneumonectomy and lymph node dissection.`,
    `Outline stage-based multimodality treatment, including adjuvant and neoadjuvant therapy, stereotactic radiotherapy, treatment of N2 disease and small cell lung cancer.`,
    `Recognise and manage the early and late complications of lung resection, and adapt care for the elderly, pregnant women, children and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Epidemiology and Risk Factors`,
      content: `**Lung cancer** (bronchogenic carcinoma) is a malignant epithelial tumour arising from the bronchial or bronchiolar epithelium or the alveolar lining. In clinical practice it is divided into **non-small cell lung cancer (NSCLC)**, about 85% of cases, and **small cell lung cancer (SCLC)**, about 15%. The distinction matters because SCLC is usually disseminated at diagnosis and is treated primarily with chemotherapy and radiotherapy, whereas NSCLC is potentially curable by surgery when localised. Pulmonary carcinoid tumours are neuroendocrine neoplasms of lower malignant potential and are managed largely by surgery.

A **primary** lung cancer arises in the lung; a **secondary** (metastatic) deposit arises elsewhere and spreads to the lung. The lung is one of the commonest sites of metastasis, and in an African surgical practice a solitary lung mass may as easily be a metastasis from osteosarcoma, renal cell carcinoma, breast cancer, choriocarcinoma or a soft tissue sarcoma as a primary.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Lung cancer is the leading cause of cancer mortality worldwide in men and among the leading causes in women. Incidence follows smoking patterns with a lag of 20–30 years: it has fallen in men in countries where smoking peaked decades ago, and is still rising in women and in many low and middle-income countries. Five-year survival across all stages remains poor, in the region of 20% in high-income countries and lower elsewhere, largely because about two-thirds of patients present with stage III or IV disease. Survival for resected stage I disease, by contrast, is well over 70%, which is the argument for early detection and screening.

The histological pattern has shifted. Adenocarcinoma has overtaken squamous cell carcinoma as the commonest type, attributed to changes in cigarette design (filters and lower-tar cigarettes inhaled more deeply, depositing carcinogens peripherally) and to the rising proportion of cancers in never-smokers, especially women and East Asians, in whom adenocarcinoma with EGFR mutation predominates.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Published series from Nigerian teaching hospitals report lung cancer as relatively uncommon compared with Western countries, though the true incidence is almost certainly underestimated because of limited cancer registration, limited access to pathology and frequent misdiagnosis. The consistent findings across these series are:

- **Late presentation**, with most patients at stage III or IV when first seen by a specialist.
- **Prolonged treatment for presumed tuberculosis**, often smear-negative, before the diagnosis is considered. A patient who does not improve on anti-tuberculous therapy, or who is smear and GeneXpert negative with a mass lesion, must be investigated for cancer.
- **A higher proportion of non-smokers** than in Western series, raising the importance of biomass smoke exposure from cooking with firewood and kerosene in poorly ventilated kitchens, occupational exposures and possibly genetic factors.
- **Adenocarcinoma** as the commonest histological type in most recent series.
- **Limited access** to PET-CT, endobronchial ultrasound, molecular testing, targeted drugs and immunotherapy, which shapes what can be offered.

Tobacco use in Nigeria is lower than in many regions but is not trivial, and is concentrated in men. Tobacco control, clean cooking fuel and occupational protection are therefore the most effective preventive measures available.`,
        },
        {
          title: `Risk factors`,
          content: `| Risk factor | Comment |
|---|---|
| Cigarette smoking | Accounts for most cases worldwide; risk rises with pack-years and falls slowly after cessation but never to baseline |
| Passive smoking | Increases risk in never-smokers living or working with smokers |
| Biomass and indoor air pollution | Wood, charcoal and kerosene smoke; important in women in sub-Saharan Africa and Asia |
| Radon | Second commonest cause in some countries; decay product of uranium in soil and buildings |
| Asbestos | Synergistic with smoking (multiplicative risk); also causes mesothelioma |
| Other occupational carcinogens | Arsenic, chromium, nickel, beryllium, silica, polycyclic aromatic hydrocarbons, diesel exhaust |
| Outdoor air pollution | Fine particulate matter (PM2.5), including gas flaring in oil-producing regions |
| Pre-existing lung disease | COPD, pulmonary fibrosis, and scarring from old tuberculosis (scar carcinoma) |
| HIV infection | Higher risk independent of smoking, often at a younger age |
| Family history and genetics | First-degree relative with lung cancer increases risk |
| Previous chest radiotherapy | For example after Hodgkin lymphoma or breast cancer |

Pack-years are calculated as the number of packs (20 cigarettes) smoked per day multiplied by the number of years smoked. A patient who smoked 10 cigarettes a day for 40 years has a 20 pack-year history.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy Relevant to Resection`,
      content: `Safe lung resection rests on a three-dimensional knowledge of the bronchovascular anatomy and the lymphatic drainage. The surgeon must know which structures lie at the hilum of each lobe, in what order they are met from the front, back and fissure, and where the lymph nodes that determine stage lie.`,
      subsections: [
        {
          title: `Lobes, segments and the bronchial tree`,
          content: `The **right lung** has three lobes (upper, middle and lower) separated by the oblique and horizontal fissures, and ten bronchopulmonary segments: three in the upper lobe (apical, posterior, anterior), two in the middle lobe (lateral, medial) and five in the lower lobe (superior and four basal). The **left lung** has two lobes (upper, including the lingula, and lower) and is usually described as having eight to ten segments; for calculating predicted postoperative function most units count the left lung as nine segments, giving **19 segments in total** (some units count 42 subsegments instead, which gives very similar answers).

A bronchopulmonary segment is a pyramidal unit with its own segmental bronchus and segmental artery running centrally, while the **pulmonary veins run intersegmentally**. This is the anatomical basis of anatomical segmentectomy: the segmental artery and bronchus are divided at the segment's apex and the intersegmental plane is defined by the veins and by inflation or fluorescence techniques.

The right main bronchus is shorter, wider and more vertical than the left. The right upper lobe bronchus arises within about 2 cm of the carina, leaving a short right main bronchus; the left main bronchus is about 5 cm long and passes under the aortic arch. These lengths explain why tumours of the right upper lobe orifice reach the carina sooner. After left pneumonectomy the divided left main bronchus retracts beneath the aortic arch, where it is harder to reach but naturally covered by mediastinal tissue; the right main bronchial stump lies exposed in the empty hemithorax and has a poorer blood supply, one reason why bronchopleural fistula is commoner after right pneumonectomy.`,
        },
        {
          title: `Hilar relations and pulmonary vessels`,
          content: `At the right hilum, from front to back, lie the superior pulmonary vein, the pulmonary artery and the bronchus; the azygos vein arches over the hilum to the superior vena cava. On the left, the pulmonary artery lies highest, arching over the left main bronchus, with the aortic arch above and the descending aorta behind. The phrenic nerve passes anterior to the hilum and the vagus posterior to it on both sides; the left recurrent laryngeal nerve hooks under the aortic arch at the ligamentum arteriosum and is at risk in aortopulmonary window dissection.

The pulmonary artery is thin-walled and unforgiving: its branches are variable (the right upper lobe commonly receives a truncus anterior and one or more posterior ascending branches, and the left upper lobe receives four to seven branches). Injury to the pulmonary artery is the most dangerous intraoperative event in lung surgery; proximal control of the main pulmonary artery before dissecting difficult branches is a fundamental safety principle.

The bronchial arteries arise from the descending aorta or intercostal arteries and supply the bronchial tree; they are divided during lymph node dissection, and their loss contributes to impaired bronchial stump healing.`,
        },
        {
          title: `Lymphatic drainage and the IASLC node map`,
          content: `Lymph drains from the lung through intrapulmonary and segmental nodes to lobar, interlobar and hilar nodes, then to mediastinal nodes and finally to the supraclavicular nodes and the thoracic duct. Drainage can skip the hilar nodes and go directly to the mediastinum in a proportion of patients ("skip metastasis"). The left lower lobe in particular may drain to the contralateral (right) mediastinum.

The **International Association for the Study of Lung Cancer (IASLC) lymph node map** (2009) is the standard for describing nodal stations:

| Station | Name | N category if involved (ipsilateral tumour) |
|---|---|---|
| 1 | Low cervical, supraclavicular and sternal notch | N3 |
| 2R, 2L | Upper paratracheal | N2 (N3 if contralateral) |
| 3a, 3p | Prevascular and retrotracheal | N2 |
| 4R, 4L | Lower paratracheal | N2 (N3 if contralateral) |
| 5 | Subaortic (aortopulmonary window) | N2 |
| 6 | Para-aortic (ascending aorta or phrenic) | N2 |
| 7 | Subcarinal | N2 |
| 8 | Paraoesophageal (below carina) | N2 |
| 9 | Pulmonary ligament | N2 |
| 10 | Hilar | N1 (N3 if contralateral) |
| 11 | Interlobar | N1 |
| 12–14 | Lobar, segmental and subsegmental | N1 |

The boundary between right and left paratracheal stations is the **left lateral border of the trachea**, not the midline. Stations 5 and 6 are reached only on the left at thoracotomy or by extended cervical mediastinoscopy or anterior mediastinotomy (Chamberlain procedure); they are not accessible by standard cervical mediastinoscopy. Stations 8 and 9 are not reached by mediastinoscopy but can be sampled by endoscopic oesophageal ultrasound (EUS) or at operation.`,
        },
      ],
    },
    {
      title: `Pathology and Molecular Classification`,
      content: `The **2021 WHO classification of thoracic tumours** classifies lung cancer on morphology supplemented by immunohistochemistry, and in small biopsies and cytology encourages the minimum use of tissue so that enough remains for molecular testing. Accurate subtyping is no longer an academic exercise: it decides eligibility for targeted therapy, immunotherapy and some chemotherapy drugs.`,
      subsections: [
        {
          title: `Main histological types`,
          content: `| Type | Approximate share | Typical features | Key immunohistochemistry |
|---|---|---|---|
| Adenocarcinoma | Commonest, around 40–50% | Peripheral; never-smokers and women; glandular differentiation or mucin | TTF-1 and napsin A positive |
| Squamous cell carcinoma | Around 25–30% | Central; strongly linked to smoking; keratinisation, cavitation; hypercalcaemia | p40 and p63 positive, CK5/6 positive |
| Large cell carcinoma | Under 5% | Diagnosis of exclusion on resected tumour | Negative for squamous and glandular markers |
| Small cell carcinoma | Around 15% | Central, bulky mediastinal nodes; early metastasis; paraneoplastic syndromes | Neuroendocrine markers (synaptophysin, chromogranin, INSM1), very high Ki-67 |
| Large cell neuroendocrine carcinoma | Around 3% | Aggressive, behaves like SCLC | Neuroendocrine markers |
| Carcinoid (typical and atypical) | 1–2% | Often central, younger patients, may present with haemoptysis or recurrent pneumonia | Neuroendocrine markers, low Ki-67 |

A biopsy that shows NSCLC without clear differentiation is reported as **NSCLC, favour adenocarcinoma** or **favour squamous cell carcinoma** on the basis of a limited immunohistochemical panel (TTF-1 and p40), or as **NSCLC not otherwise specified** when neither is expressed.`,
        },
        {
          title: `The adenocarcinoma spectrum`,
          content: `Adenocarcinoma develops along a spectrum that correlates closely with prognosis and with the appearance on CT:

- **Atypical adenomatous hyperplasia (AAH)**: a lesion of 5 mm or less of atypical pneumocytes along alveolar walls; a precursor lesion.
- **Adenocarcinoma in situ (AIS)**: 3 cm or less, purely lepidic growth (tumour cells lining intact alveolar walls) with no invasion. Usually a pure ground-glass nodule on CT. Complete resection gives close to 100% disease-specific survival.
- **Minimally invasive adenocarcinoma (MIA)**: 3 cm or less, predominantly lepidic, with an invasive component of 5 mm or less. Also near 100% survival after resection.
- **Invasive non-mucinous adenocarcinoma**: graded by predominant pattern (lepidic, acinar, papillary, micropapillary, solid). The IASLC grading system adds a high-grade component of 20% or more (solid, micropapillary, cribriform or complex glandular) as grade 3, which carries a worse prognosis.
- **Invasive mucinous adenocarcinoma**: often multifocal or pneumonic in appearance, frequently KRAS mutated.

For staging, only the **invasive component** of a part-solid tumour is used to assign the T category. On CT the solid component approximates the invasive size, so the consolidation-to-tumour ratio (CTR) is an important predictor of node-negative, indolent disease, and underlies the selection criteria for segmentectomy trials.`,
        },
        {
          title: `Driver mutations and biomarkers`,
          content: `Molecular testing is now part of the standard work-up of non-squamous NSCLC and increasingly of resected early-stage disease, because a positive result changes both adjuvant and advanced-stage treatment.

| Biomarker | Typical patient | Therapeutic relevance |
|---|---|---|
| EGFR mutation (exon 19 deletion, L858R) | Never-smokers, women, East Asian ancestry, adenocarcinoma | EGFR tyrosine kinase inhibitors (for example osimertinib), including adjuvant use after resection |
| ALK rearrangement | Young never-smokers, adenocarcinoma, often signet-ring features | ALK inhibitors (alectinib and others), including adjuvant alectinib |
| ROS1 rearrangement | Young never-smokers | Crizotinib, entrectinib and newer agents |
| KRAS mutation | Smokers, mucinous adenocarcinoma | KRAS G12C inhibitors (sotorasib, adagrasib) in advanced disease |
| BRAF V600E, MET exon 14, RET, NTRK, HER2 | Various | Specific targeted drugs in advanced disease |
| PD-L1 expression (tumour proportion score) | All NSCLC | Predicts benefit from immune checkpoint inhibitors |

Patients with EGFR or ALK driver alterations benefit little from checkpoint inhibitors, and current guidelines recommend testing for EGFR and ALK before perioperative immunotherapy is started. Where molecular testing is not available locally, as is often the case in Nigeria, tissue blocks can be sent to reference laboratories; the surgeon should ensure the pathologist keeps enough tissue for this.`,
        },
        {
          title: `Patterns of spread`,
          content: `Lung cancer spreads by **direct extension** to the pleura, chest wall, mediastinum, diaphragm, pericardium, great vessels, nerves (phrenic, recurrent laryngeal, sympathetic chain, brachial plexus) and vertebrae; by **lymphatic spread** to hilar, mediastinal and supraclavicular nodes; by **haematogenous spread**, most commonly to the brain, bone, liver and adrenal glands; and by **aerogenous and pleural spread**, producing satellite nodules and malignant pleural effusion. SCLC and adenocarcinoma metastasise early to the brain, which is why brain imaging features in the staging of potentially curable disease.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `Many early lung cancers are asymptomatic and are found incidentally on a chest radiograph or CT performed for another reason, or by screening. Symptomatic patients usually have advanced disease. Symptoms fall into four groups: those caused by the primary tumour, by intrathoracic spread, by distant metastases, and by paraneoplastic syndromes. Every patient should also be assessed for performance status, weight loss and comorbidity, because these determine what treatment is possible.`,
      subsections: [
        {
          title: `Symptoms of the primary tumour`,
          content: `- **Cough**: the commonest symptom; a change in the character of a chronic smoker's cough should raise suspicion.
- **Haemoptysis**: more common with central tumours; any haemoptysis in a smoker over 40 years of age needs a chest radiograph and, if unexplained, CT and bronchoscopy.
- **Breathlessness**: from airway obstruction, lobar collapse, effusion or lymphangitis carcinomatosa.
- **Recurrent or non-resolving pneumonia** in the same lobe, from bronchial obstruction. Pneumonia that has not cleared radiologically six weeks after treatment in an adult smoker must be investigated.
- **Chest pain**: dull pain is common; pleuritic or localised severe pain suggests pleural or chest wall invasion.
- **Wheeze**: a fixed monophonic wheeze indicates partial obstruction of a large airway.`,
        },
        {
          title: `Intrathoracic spread`,
          content: `| Structure involved | Clinical feature | Staging implication |
|---|---|---|
| Recurrent laryngeal nerve (usually left) | Hoarseness, bovine cough | T4 or N2 (station 5) disease |
| Phrenic nerve | Raised hemidiaphragm, breathlessness | T3 |
| Superior vena cava | Facial swelling, distended neck and chest wall veins, headache | T4 or bulky N2/N3; usually unresectable |
| Oesophagus | Dysphagia | T4 or bulky subcarinal nodes |
| Pleura | Effusion, pleuritic pain | Malignant effusion is M1a |
| Pericardium | Effusion, tamponade, arrhythmia | Pericardial effusion with malignant cells is M1a |
| Brachial plexus and sympathetic chain | Pancoast syndrome | T3 or T4 superior sulcus tumour |

**Pancoast (superior sulcus) tumour** arises at the lung apex and invades the chest wall at the thoracic inlet. It causes pain in the shoulder and along the medial arm and forearm (C8 and T1 distribution), wasting of the small muscles of the hand, and **Horner syndrome** (ptosis, miosis, anhidrosis and enophthalmos) from involvement of the stellate ganglion. It is often misdiagnosed as cervical spondylosis or shoulder disease, and the chest radiograph may show only apical pleural thickening.

**Superior vena cava obstruction** is most often due to SCLC or right-sided NSCLC with mediastinal nodes. It is rarely an immediate threat to life unless there is laryngeal or cerebral oedema; tissue diagnosis should be obtained before steroids or radiotherapy where possible, because steroids may make a lymphoma or SCLC impossible to diagnose. Endovascular stenting gives the fastest relief.`,
        },
        {
          title: `Metastatic and paraneoplastic features`,
          content: `Distant metastases present as bone pain or pathological fracture, headache, seizures or focal neurological deficit (brain), jaundice and hepatomegaly (liver), and, rarely, adrenal insufficiency. Palpable supraclavicular or cervical nodes are common and are the easiest site for a tissue diagnosis.

| Syndrome | Mechanism | Usual histology |
|---|---|---|
| Hypercalcaemia | Parathyroid hormone-related peptide, or bone metastases | Squamous cell carcinoma |
| SIADH (hyponatraemia) | Ectopic antidiuretic hormone | Small cell carcinoma |
| Ectopic Cushing syndrome | Ectopic ACTH | Small cell carcinoma, carcinoid |
| Lambert-Eaton myasthenic syndrome | Antibodies to voltage-gated calcium channels | Small cell carcinoma |
| Hypertrophic pulmonary osteoarthropathy | Periostitis of long bones with clubbing | Adenocarcinoma, squamous cell carcinoma |
| Finger clubbing | Uncertain | NSCLC (rare in SCLC) |
| Gynaecomastia | Ectopic gonadotrophin | Large cell carcinoma |
| Trousseau syndrome and venous thromboembolism | Hypercoagulability | Adenocarcinoma |
| Cerebellar degeneration, encephalitis | Anti-neuronal antibodies (anti-Hu) | Small cell carcinoma |

A paraneoplastic syndrome does not itself mean the tumour is unresectable. Hypercalcaemia from PTHrP in a patient with a resectable squamous cell carcinoma resolves after resection, whereas hypercalcaemia from bone metastases does not.`,
        },
      ],
    },
    {
      title: `Investigation: Diagnosis and the Solitary Pulmonary Nodule`,
      content: `Investigation has three aims, pursued together: to confirm the diagnosis and histological type, to establish the stage, and to assess fitness for treatment. The guiding principle (NICE NG122 and ACCP guidelines) is to **choose the investigation that gives the diagnosis and the highest stage with the least risk**. If a supraclavicular node is enlarged, biopsy of that node both diagnoses and stages the cancer as N3, sparing the patient a bronchoscopy and a lung biopsy.`,
      subsections: [
        {
          title: `First investigations`,
          content: `1. **Chest radiograph**: may show a mass, collapse, effusion, hilar enlargement, a raised hemidiaphragm or rib destruction. A normal film does not exclude cancer, particularly a central tumour or a small nodule behind the heart.
2. **Contrast-enhanced CT of the chest and upper abdomen** (including liver and adrenals): the key imaging test. It defines the size, site and relations of the tumour, its proximity to the fissures, hilum and mediastinum, the presence of lymph node enlargement (short axis over 10 mm is the conventional threshold), satellite nodules, effusion, and liver or adrenal lesions. Ideally CT should be done **before** bronchoscopy, so that the bronchoscopist knows where to look and so that biopsy can be targeted.
3. **Blood tests**: full blood count, urea and electrolytes, liver function, calcium and albumin, clotting, and HIV status with consent. Raised alkaline phosphatase or calcium suggests bone metastases.
4. **Sputum cytology**: cheap but insensitive, most useful for central tumours. **Sputum for acid-fast bacilli and GeneXpert MTB/RIF** is essential in our setting, because tuberculosis is the main differential diagnosis and the two diseases may coexist.`,
        },
        {
          title: `Obtaining tissue`,
          content: `| Technique | Best for | Main risk or limitation |
|---|---|---|
| Flexible bronchoscopy with biopsy, brushings and washings | Central, endobronchially visible tumours | Low yield for peripheral lesions |
| EBUS-TBNA | Mediastinal and hilar nodes, central tumours adjacent to airway | Needs equipment and training; small samples |
| EUS-FNA (oesophageal) | Stations 7, 8 and 9 and left adrenal | Limited for anterior nodes |
| CT-guided percutaneous core biopsy | Peripheral lesions | Pneumothorax in roughly 15–25%, few need a drain; haemoptysis |
| Ultrasound-guided biopsy | Supraclavicular nodes, chest wall masses, liver | Operator dependent |
| Pleural aspiration and pleural biopsy | Pleural effusion | Cytology positive in only about 60% of malignant effusions; thoracoscopic biopsy if negative |
| Mediastinoscopy | Paratracheal and subcarinal nodes | General anaesthetic; morbidity under 1–2% |
| Surgical biopsy (VATS wedge) | Peripheral nodule when other methods fail or are unsafe | General anaesthetic; may proceed to resection |

A **non-diagnostic** biopsy does not exclude cancer. When the clinical and radiological suspicion is high and the lesion is resectable, it is often appropriate to proceed to surgical excision without a preoperative tissue diagnosis, provided the multidisciplinary team agrees and the patient understands; frozen section then guides the extent of resection. Repeated needle biopsies of a small peripheral nodule waste time and carry cumulative risk.`,
        },
        {
          title: `The solitary pulmonary nodule`,
          content: `A **pulmonary nodule** is a rounded opacity up to 3 cm in diameter surrounded by lung; larger lesions are called **masses** and are cancer until proven otherwise. Nodules are classified as solid, part-solid or pure ground-glass. The probability of malignancy depends on patient factors (age, smoking, previous cancer) and nodule factors (size, growth, spiculation, upper lobe location, part-solid nature).

The **Fleischner Society (2017)** guidelines manage incidental nodules in adults over 35 years of age: solid nodules under 6 mm in low-risk patients need no routine follow-up, while larger or higher-risk nodules are followed with CT or investigated further. The **Brock (PanCan) model** estimates malignancy risk and is used in the BTS 2015 guideline, with PET-CT and the **Herder model** applied to nodules of 8 mm or more. Growth is assessed by volume doubling time: solid cancers usually double in 30–400 days; a solid nodule stable for 2 years is very likely benign, but subsolid lesions grow slowly and need longer follow-up.

| Differential diagnosis | Clues |
|---|---|
| Primary lung cancer | Smoker, spiculated margin, growth, upper lobe, part-solid |
| Metastasis | Known primary, multiple, smooth, lower zones |
| Tuberculoma | Calcification, satellite lesions, upper lobe, endemic setting |
| Hamartoma | Popcorn calcification and fat density on CT |
| Fungal ball (aspergilloma) | Within an old cavity, air crescent sign |
| Carcinoid | Central, smooth, enhancing, younger patient |
| Round pneumonia or abscess | Fever, rapid change, air-fluid level |
| Hydatid cyst | Water-lily sign, endemic exposure |
| Arteriovenous malformation | Feeding artery and draining vein on CT |

In Nigeria, granulomatous disease is common and causes both false-positive PET scans and diagnostic confusion with tuberculosis; a negative tuberculosis work-up and failure to respond to therapy should trigger biopsy rather than a second course of anti-tuberculous drugs.`,
        },
      ],
    },
    {
      title: `Staging: The TNM Classification`,
      content: `Lung cancer is staged using the **TNM classification**. The **eighth edition** (UICC and AJCC, 2017) is based on the IASLC Lung Cancer Staging Project database and remains the reference for most examination answers and published trials. The **ninth edition**, introduced from 2025, keeps the T categories but subdivides N2 and M1c; candidates should know that it exists and what it changes. Clinical stage (cTNM) is assigned before treatment, pathological stage (pTNM) after resection, and yp-stage after neoadjuvant therapy.`,
      subsections: [
        {
          title: `T category (eighth edition)`,
          content: `| Category | Definition |
|---|---|
| TX | Primary not assessed, or malignant cells in sputum without a visible tumour |
| Tis | Carcinoma in situ (adenocarcinoma in situ or squamous carcinoma in situ) |
| T1mi | Minimally invasive adenocarcinoma |
| T1a | 1 cm or less |
| T1b | More than 1 cm but not more than 2 cm |
| T1c | More than 2 cm but not more than 3 cm |
| T2a | More than 3 cm but not more than 4 cm, or a tumour of 4 cm or less with a T2 feature |
| T2b | More than 4 cm but not more than 5 cm |
| T3 | More than 5 cm but not more than 7 cm; or invasion of chest wall (including parietal pleura and superior sulcus), phrenic nerve or parietal pericardium; or separate tumour nodule(s) in the same lobe |
| T4 | More than 7 cm; or invasion of diaphragm, mediastinum, heart, great vessels, trachea, carina, recurrent laryngeal nerve, oesophagus or vertebral body; or separate nodule(s) in a different ipsilateral lobe |

**T2 features** are: involvement of the main bronchus regardless of distance from the carina (but without carinal involvement), invasion of the visceral pleura, or atelectasis or obstructive pneumonitis extending to the hilum, whether it involves part or all of the lung. Only the invasive (solid) component of a part-solid tumour counts toward size.`,
        },
        {
          title: `N and M categories`,
          content: `| Category | Definition |
|---|---|
| N0 | No regional node metastasis |
| N1 | Ipsilateral peribronchial, hilar or intrapulmonary nodes, including direct extension |
| N2 | Ipsilateral mediastinal and/or subcarinal nodes |
| N3 | Contralateral mediastinal or hilar nodes, or any scalene or supraclavicular node |
| M0 | No distant metastasis |
| M1a | Separate nodule(s) in a contralateral lobe; pleural or pericardial nodules; malignant pleural or pericardial effusion |
| M1b | A single extrathoracic metastasis in a single organ |
| M1c | Multiple extrathoracic metastases in one or more organs |

**Ninth edition changes**: N2 is divided into **N2a** (involvement of a single N2 station) and **N2b** (multiple N2 stations), and M1c is divided into **M1c1** (multiple metastases in one organ system) and **M1c2** (metastases in multiple organ systems). Several stage groups move as a result. Check the current manual before applying the ninth edition stage groups to a patient.`,
        },
        {
          title: `Stage groups (eighth edition)`,
          content: `| Stage | TNM combinations |
|---|---|
| IA1 | T1mi or T1a, N0, M0 |
| IA2 | T1b, N0, M0 |
| IA3 | T1c, N0, M0 |
| IB | T2a, N0, M0 |
| IIA | T2b, N0, M0 |
| IIB | T1–T2, N1, M0; or T3, N0, M0 |
| IIIA | T1–T2, N2, M0; or T3, N1, M0; or T4, N0–N1, M0 |
| IIIB | T1–T2, N3, M0; or T3–T4, N2, M0 |
| IIIC | T3–T4, N3, M0 |
| IVA | Any T, any N, M1a or M1b |
| IVB | Any T, any N, M1c |

As a working rule for surgeons: stages I and II are generally resectable; stage IIIA is a heterogeneous group in which some tumours are resected (T3N1, T4N0 by local invasion, single-station N2 in selected cases) and others are treated with chemoradiotherapy; stage IIIB and IIIC are generally treated non-surgically; and stage IV is treated systemically, with surgery reserved for selected oligometastatic disease.

**Small cell lung cancer** is staged with TNM as well, but the older Veterans Administration terms are still used clinically: **limited stage** disease is confined to one hemithorax and its regional nodes and can be encompassed in a single tolerable radiotherapy field; **extensive stage** disease is anything beyond that.`,
        },
      ],
    },
    {
      title: `Staging Investigations and Mediastinal Staging`,
      content: `Clinical staging determines treatment, and errors in staging are the commonest reason for futile thoracotomy. The two critical questions before surgery are: **are there distant metastases?** and **are the mediastinal nodes involved?**`,
      subsections: [
        {
          title: `PET-CT and brain imaging`,
          content: `**FDG PET-CT** is recommended for all patients being considered for treatment with curative intent. It detects unsuspected distant metastases in a significant minority of patients who appear operable on CT, and assesses mediastinal nodes more accurately than CT alone. The PLUS trial (van Tinteren and colleagues, Lancet 2002) showed that adding PET to conventional work-up reduced futile thoracotomies by about half. Its limitations must be understood:

- **False positives** from infection and inflammation: tuberculosis, sarcoidosis, fungal infection, pneumonia and reactive nodes. In our setting a PET-positive mediastinal node must be sampled before a patient is denied surgery.
- **False negatives** in small lesions (under 8–10 mm), in adenocarcinoma in situ and lepidic tumours, in carcinoid tumours, and in hyperglycaemia.
- A PET-positive extrathoracic lesion that would change management from curative to palliative should be confirmed by biopsy or further imaging if it is solitary.

**Brain imaging** with contrast MRI (or contrast CT where MRI is unavailable) is recommended for patients with stage III disease being considered for curative treatment, for those with neurological symptoms, and by many guidelines for stage II. NICE suggests considering it for stage II and offering it for stage III. Practice differs between guidelines for stage I.

**Bone scintigraphy** is unnecessary when PET-CT has been done, but in units without PET it is used for patients with bone pain, raised calcium or alkaline phosphatase.`,
        },
        {
          title: `When to perform invasive mediastinal staging`,
          content: `Invasive mediastinal staging is recommended (ESTS 2014 guidelines and ACCP 2013) when:

- Mediastinal nodes are enlarged on CT (short axis over 10 mm) or PET-positive, whatever the size.
- The tumour is **central** (in the inner third of the hemithorax).
- The tumour is larger than 3 cm, particularly adenocarcinoma with high FDG uptake.
- There is **N1 disease** on CT or PET, which increases the risk of occult N2 disease.
- The primary tumour has low FDG uptake, making a negative PET less reliable.

It may be omitted for a peripheral tumour of 3 cm or less with no node enlargement and no PET uptake in hilar or mediastinal nodes. The rule is that **positive imaging must be confirmed by tissue before a patient is denied surgery, and negative imaging must be confirmed by tissue when the risk of occult N2 disease is high**.`,
        },
        {
          title: `EBUS, EUS and mediastinoscopy`,
          content: `**Endosonography** (EBUS-TBNA, with or without EUS-FNA) is now the first-line invasive staging test. The ASTER trial (Annema and colleagues, JAMA 2010) showed that starting with endosonography followed by mediastinoscopy if negative detected more nodal metastases and caused fewer unnecessary thoracotomies than mediastinoscopy alone. Because endosonography has a meaningful false-negative rate, a **negative EBUS in a patient with a high pretest probability** (enlarged or PET-positive nodes) should be followed by mediastinoscopy before resection.

**Cervical mediastinoscopy** is performed through a small incision above the suprasternal notch; the pretracheal fascia is opened and a mediastinoscope is advanced along the trachea to sample stations 2R, 2L, 4R, 4L and the subcarinal station. Video-assisted mediastinoscopic lymphadenectomy extends this to a near-complete dissection. Complications are uncommon but include haemorrhage from the innominate artery, azygos vein or pulmonary artery, recurrent laryngeal nerve palsy, pneumothorax and oesophageal injury. The surgeon must be prepared to perform sternotomy or thoracotomy if major bleeding occurs, and the first step is packing.

**Anterior mediastinotomy** (Chamberlain procedure, through the second left intercostal space or costal cartilage) and **VATS** are used to reach stations 5 and 6 for left upper lobe tumours.

In units without EBUS, which includes many Nigerian centres, cervical mediastinoscopy remains a safe, inexpensive and accurate staging test and should be part of the thoracic surgeon's repertoire. Where neither is available, a decision may have to be made on CT appearances, accepting a higher risk of finding N2 disease at thoracotomy; a systematic nodal dissection at operation then gives the pathological stage.`,
        },
      ],
    },
    {
      title: `Assessing Fitness for Lung Resection`,
      content: `Lung resection removes functioning lung, and a technically perfect cancer operation is a failure if the patient dies of respiratory failure or is left breathless at rest. Fitness assessment asks three questions: is the patient's general condition adequate, can the heart withstand the operation, and will enough lung function remain? The evidence-based frameworks are the **ACCP 2013** guideline (Brunelli and colleagues), the **ERS/ESTS 2009** algorithm and the **BTS 2010** guideline. Fitness should be judged by a team that includes a thoracic surgeon, because a patient deemed "unfit" by a single test may be a safe candidate for a smaller resection.`,
      subsections: [
        {
          title: `Performance status and general assessment`,
          content: `| ECOG grade | Description |
|---|---|
| 0 | Fully active, no restriction |
| 1 | Restricted in strenuous activity, able to do light work |
| 2 | Ambulatory and capable of self-care, unable to work; up and about more than half of waking hours |
| 3 | Capable of only limited self-care; in bed or chair more than half of waking hours |
| 4 | Completely disabled, confined to bed or chair |

Patients with ECOG 0–1 are usually suitable for surgery; ECOG 2 requires careful individual judgement; ECOG 3–4 is generally a contraindication to radical treatment. Weight loss of more than 10% in 6 months, low albumin, active smoking, uncontrolled diabetes, chronic kidney disease and frailty all increase risk. **Smoking cessation** should be encouraged at every contact; it reduces pulmonary complications, though surgery should not be delayed solely to achieve a long abstinence period.

**Age alone is not a contraindication**. Fit patients over 80 years of age can undergo lobectomy, especially by VATS, with acceptable mortality; pneumonectomy in the elderly carries considerably higher risk and is avoided where possible.`,
        },
        {
          title: `Cardiac assessment`,
          content: `The **thoracic revised cardiac risk index (ThRCRI)** is the recommended screening tool (ACCP 2013, ERS/ESTS):

| Factor | Points |
|---|---|
| Ischaemic heart disease | 1.5 |
| Cerebrovascular disease (stroke or transient ischaemic attack) | 1.5 |
| Serum creatinine over 2 mg/dL (about 177 micromol/L) | 1 |
| Planned pneumonectomy | 1.5 |

A score above 1.5, a need for cardiac medication, a newly suspected cardiac condition, or inability to climb two flights of stairs should prompt cardiology review and non-invasive testing; otherwise the patient can proceed to pulmonary assessment. Coronary revascularisation before lung resection follows the same indications as in non-surgical patients; it is not done simply to "prepare" for surgery. Recent coronary stenting creates a dilemma over antiplatelet therapy that must be resolved with the cardiologist.`,
        },
        {
          title: `Predicted postoperative lung function`,
          content: `Spirometry (FEV1) and the **diffusing capacity for carbon monoxide (DLCO)** should be measured in every candidate. DLCO is measured even when spirometry is normal, because it independently predicts pulmonary complications and mortality.

The **predicted postoperative (ppo)** value is calculated from the number of functioning segments to be removed:

**ppoFEV1 = preoperative FEV1 × (1 − segments to be removed ÷ total functioning segments)**

using 19 segments in total (right upper lobe 3, middle lobe 2, right lower lobe 5, left upper lobe 5 including the lingula, left lower lobe 4). Segments that are completely obstructed by tumour contribute no function and are excluded from both numerator and denominator. For pneumonectomy, or when the distribution of function is uneven, **quantitative perfusion scintigraphy** gives a more accurate estimate: ppoFEV1 = preoperative FEV1 × (1 − fraction of total perfusion in the lung to be removed). The same calculations apply to DLCO.

**Worked example**: a patient with FEV1 of 1.8 L (65% predicted) needs a right lower lobectomy (5 segments) with no obstructed segments. ppoFEV1 = 1.8 × (1 − 5/19) = 1.8 × 0.74 = about 1.33 L, which is about 48% predicted.`,
        },
        {
          title: `The ACCP 2013 risk algorithm`,
          content: `1. If **both ppoFEV1 and ppoDLCO are over 60% predicted**, the patient is at low risk and can proceed to resection, including pneumonectomy, without further tests.
2. If **either is between 30% and 60%**, a low-technology exercise test is done: stair climbing to a height of more than 22 m, or a shuttle walk of more than 400 m, indicates acceptable risk.
3. If **either is under 30%**, or the low-technology test is failed, formal **cardiopulmonary exercise testing (CPET)** is performed.
4. On CPET, a **peak oxygen consumption (VO2 peak) over 20 mL/kg/min** indicates low risk; **10–20 mL/kg/min** indicates moderate risk to be weighed against the benefit; **under 10 mL/kg/min** (or under 35% predicted) indicates high risk, and the patient should be counselled toward minimally invasive surgery, sublobar resection or non-surgical treatment such as stereotactic radiotherapy.

Older guidance, still quoted in examinations, used absolute spirometry thresholds: FEV1 over 1.5 L for lobectomy and over 2 L for pneumonectomy as indicators of adequate function without further tests (BTS 2001). The figure of a ppoFEV1 of 800 mL is an older absolute threshold; percentage predicted values are preferred because they account for body size, age and sex.

**Lung volume reduction effect**: in patients with heterogeneous upper lobe emphysema, resection of a tumour-bearing emphysematous lobe may cause much less loss of function than calculated, and some patients improve. Such patients may be operable despite very poor spirometry, and should be assessed in an experienced unit.

In a resource-limited setting where CPET and DLCO are not available, a careful history of exercise tolerance, spirometry with ppoFEV1 calculation, oxygen saturation at rest and after exercise, and a supervised **stair-climbing test** with pulse oximetry give a reasonable and inexpensive assessment. A fall in saturation of more than 4% during exercise is a marker of increased risk.`,
        },
      ],
    },
    {
      title: `Stage-Based Treatment and Neuroendocrine Tumours`,
      content: `All patients with lung cancer should be discussed at a **multidisciplinary team (MDT) meeting** including a thoracic surgeon, respiratory physician, clinical and medical oncologists, radiologist, pathologist, palliative care specialist and specialist nurse. The MDT confirms the diagnosis and stage, considers fitness and patient preference, and agrees the plan. Treatment intent is either **radical (curative)** or **palliative**. The subsections below cover NSCLC by stage, then the neuroendocrine tumours (small cell carcinoma and carcinoid), whose treatment differs fundamentally.`,
      subsections: [
        {
          title: `Stage I and II disease`,
          content: `- **Surgery** is the treatment of choice for fit patients with stage I and II NSCLC. The standard operation is anatomical resection (lobectomy, or segmentectomy for selected small peripheral tumours) with systematic lymph node assessment.
- **Stereotactic ablative radiotherapy (SABR, or SBRT)** is the standard for patients with stage I disease who are medically inoperable or decline surgery, giving high rates of local control. Trials comparing SABR with surgery in operable patients have so far been underpowered or closed early, so surgery remains the standard for fit patients.
- **Adjuvant chemotherapy**: cisplatin-based doublet chemotherapy for four cycles after complete resection of stage II and IIIA disease (under the eighth edition this includes node-negative tumours over 4 cm, which are now stage IIA; it may be considered for selected high-risk stage IB tumours) improves 5-year survival by about 5% in absolute terms, according to the LACE meta-analysis (Pignon and colleagues, J Clin Oncol 2008). It is usually started within 6–8 weeks of surgery when the patient has recovered.
- **Adjuvant targeted therapy**: osimertinib for 3 years after resection of EGFR-mutated stage IB–IIIA NSCLC (ADAURA trial) produced a large improvement in disease-free survival and an overall survival benefit. Adjuvant alectinib for ALK-positive resected disease (ALINA trial) improved disease-free survival.
- **Adjuvant immunotherapy**: atezolizumab after adjuvant chemotherapy for stage II–IIIA disease with PD-L1 expression of 1% or more (IMpower010) improved disease-free survival, most clearly in tumours with high PD-L1 expression; adjuvant pembrolizumab (KEYNOTE-091/PEARLS) is an alternative in some guidelines.
- **Postoperative radiotherapy** is not recommended for completely resected N0 or N1 disease, where it worsened survival in the PORT meta-analysis (Lancet 1998), and the Lung ART trial found no disease-free survival benefit from routine postoperative radiotherapy after complete resection of N2 disease. It is considered for positive resection margins.`,
        },
        {
          title: `Neoadjuvant and perioperative therapy`,
          content: `Giving systemic therapy before surgery treats micrometastases early, allows assessment of response and may downstage the tumour. The landmark trials are:

- **CheckMate 816** (Forde and colleagues, NEJM 2022): three cycles of nivolumab with platinum chemotherapy before resection of stage IB–IIIA NSCLC improved event-free survival and the pathological complete response rate compared with chemotherapy alone, without increasing surgical complications or reducing resection rates.
- **KEYNOTE-671** (Wakelee and colleagues, NEJM 2023): perioperative pembrolizumab (before and after surgery) with neoadjuvant chemotherapy improved event-free survival in resectable stage II–IIIB (N2) disease, and a later analysis (Spicer and colleagues, Lancet 2024) showed improved overall survival.

Perioperative chemo-immunotherapy is now a standard option for resectable stage II–III NSCLC without EGFR or ALK alterations in centres where these drugs are available. Guidelines differ on whether adjuvant or neoadjuvant immunotherapy is preferred for a given patient, and access and cost dominate the choice in Nigeria. Where immunotherapy is unavailable, surgery followed by adjuvant cisplatin-based chemotherapy remains the evidence-based standard.

**Systemic regimens the surgeon should recognise.** Doses are prescribed by the oncologist and vary between protocols; the examples below are the commonly used trial or licensed schedules.

| Setting | Typical regimen |
|---|---|
| Adjuvant chemotherapy | Cisplatin 75 mg/m² IV on day 1 with vinorelbine 25–30 mg/m² IV on days 1 and 8, every 21 days for four cycles (other cisplatin doublets are acceptable; carboplatin is used when cisplatin is contraindicated, with weaker evidence) |
| Adjuvant osimertinib (EGFR) | 80 mg orally once daily for 3 years |
| Adjuvant alectinib (ALK) | 600 mg orally twice daily for 2 years |
| Neoadjuvant nivolumab (CheckMate 816) | 360 mg IV every 3 weeks for three cycles with platinum doublet chemotherapy |
| Consolidation durvalumab (PACIFIC) | 10 mg/kg IV every 2 weeks, or a fixed 1,500 mg every 4 weeks, for up to 12 months |

Cisplatin needs pre-hydration and monitoring of renal function, hearing and magnesium. Immune checkpoint inhibitors can cause pneumonitis, colitis, hepatitis, thyroiditis and adrenal or pituitary failure, which the surgeon must recognise when such a patient presents after resection.`,
        },
        {
          title: `Stage III disease and N2 nodes`,
          content: `Stage III is heterogeneous and is where MDT judgement matters most.

- **T3N1 and T4N0–1 tumours** with local invasion of the chest wall, a separate nodule in another lobe, or a central airway or limited mediastinal involvement may be resected, often with neoadjuvant therapy, by en bloc chest wall resection, sleeve resection or carinal resection.
- **Occult (incidental) N2 disease** found at operation after thorough preoperative staging: the planned resection should usually be completed with full nodal dissection, followed by adjuvant therapy.
- **Known single-station, non-bulky N2 disease**: options are induction chemotherapy or chemo-immunotherapy followed by surgery if the mediastinum is downstaged, or definitive chemoradiotherapy. The **Intergroup 0139 trial** (Albain and colleagues, Lancet 2009) found no overall survival benefit for adding surgery to chemoradiotherapy, but excess treatment-related mortality after **pneumonectomy**, particularly right pneumonectomy; exploratory analysis suggested benefit when lobectomy sufficed. Surgery after induction therapy should therefore generally be limited to patients who need a lobectomy.
- **Bulky or multistation N2 disease and N3 disease** (unresectable stage III, which includes some stage IIIA and most stage IIIB and IIIC tumours) are treated with **concurrent chemoradiotherapy** followed by **consolidation durvalumab** for one year in patients whose disease has not progressed (PACIFIC trial, which showed improved overall survival).`,
        },
        {
          title: `Stage IV disease`,
          content: `Stage IV NSCLC is treated with systemic therapy chosen by histology, driver mutation status and PD-L1 expression: targeted tyrosine kinase inhibitors for EGFR, ALK, ROS1 and other drivers; immune checkpoint inhibitors alone or with chemotherapy for others; and platinum-based chemotherapy where newer drugs are unavailable. Survival in patients with targetable drivers has improved dramatically, sometimes to several years.

The surgeon's roles in stage IV disease are:

- Obtaining tissue (VATS pleural biopsy, node biopsy).
- **Palliation of malignant pleural effusion**: talc pleurodesis by slurry through a chest drain or by thoracoscopic poudrage, or an indwelling pleural catheter when the lung is trapped. The AMPLE and TIME trials informed these choices.
- **Oligometastatic disease**: patients with a limited number of metastases (for example a solitary brain or adrenal metastasis) and a controllable primary may benefit from radical treatment of all sites (surgery or SABR to the metastasis and resection of the primary), after systemic therapy and careful selection by the MDT.
- Palliative relief of airway obstruction (debulking, stenting) and of SVC obstruction (stenting).`,
        },
        {
          title: `Small cell lung cancer`,
          content: `SCLC is almost exclusively a disease of heavy smokers. It grows rapidly, metastasises early, and two-thirds of patients have extensive-stage disease at diagnosis. It is highly sensitive to chemotherapy and radiotherapy initially, but relapse is the rule.

- **Limited stage**: concurrent platinum and etoposide chemotherapy with thoracic radiotherapy, followed by prophylactic cranial irradiation or MRI surveillance in responders. In the ADRIATIC trial (Cheng and colleagues, NEJM 2024), consolidation durvalumab after chemoradiotherapy improved overall survival in limited-stage disease.
- **Extensive stage**: platinum and etoposide chemotherapy with an immune checkpoint inhibitor (atezolizumab or durvalumab) where available; radiotherapy for symptoms.
- **Surgery** has a limited but real role: for **T1–T2 N0** disease after thorough mediastinal staging (PET-CT and invasive staging), lobectomy with nodal dissection followed by adjuvant chemotherapy gives good outcomes. Occasionally SCLC is diagnosed only after resection of an indeterminate nodule; adjuvant chemotherapy is then given.`,
        },
        {
          title: `Carcinoid tumours`,
          content: `Typical carcinoids (fewer than 2 mitoses per 2 mm squared, no necrosis) and atypical carcinoids (2–10 mitoses per 2 mm squared and/or punctate necrosis) occur in younger patients, often non-smokers. Central carcinoids present with haemoptysis, wheeze misdiagnosed as asthma, or recurrent pneumonia distal to an obstruction; bronchoscopy shows a smooth, vascular, cherry-red endobronchial mass that may bleed briskly on biopsy. Carcinoid syndrome is rare unless there are liver metastases.

**Surgery is the treatment of choice**, with lung-sparing techniques (sleeve resection, bronchoplasty, segmentectomy) preferred, because typical carcinoids rarely recur after complete resection. Systematic nodal dissection is still required, as nodal metastases occur, more often with atypical carcinoid. Endobronchial resection alone is reserved for purely intraluminal typical carcinoids in specialist centres or patients unfit for surgery. Five-year survival exceeds 90% for typical carcinoid and is lower for atypical carcinoid. Octreotide scintigraphy or gallium-68 DOTATATE PET is more useful than FDG PET for these tumours.`,
        },
      ],
    },
    {
      title: `Principles of the Cancer Operation`,
      content: `The objectives of a lung cancer operation are to remove the tumour completely with clear margins, to remove or sample the draining lymph nodes for accurate staging and local control, and to preserve as much healthy lung as possible. These objectives sometimes conflict, and the art of thoracic oncological surgery lies in balancing them.`,
      subsections: [
        {
          title: `Extent of resection`,
          content: `| Operation | Indication | Remarks |
|---|---|---|
| Lobectomy | Standard for most operable NSCLC | Operative mortality in modern series about 1–3% |
| Anatomical segmentectomy | Peripheral tumour 2 cm or less (especially with ground-glass component) or limited function | Supported by JCOG0802 and CALGB 140503 |
| Wedge resection | Small peripheral tumour in a patient who cannot tolerate anatomical resection; diagnostic excision | Higher local recurrence; nodal assessment often incomplete |
| Sleeve lobectomy | Tumour at a lobar orifice involving the main bronchus | Lung-sparing alternative to pneumonectomy; similar or better outcomes |
| Pneumonectomy | Central tumour involving the main bronchus or pulmonary artery that cannot be cleared by a sleeve | Operative mortality about 5–8%, higher on the right and after induction therapy |
| Bilobectomy | Tumour crossing the right oblique or horizontal fissure, or involving the bronchus intermedius | Upper and middle, or middle and lower lobes |
| Extended resection | En bloc chest wall, diaphragm, pericardium, vertebral body, carina, atrium | Selected T3 and T4 tumours in specialist units |

**Lobectomy versus limited resection**: the Lung Cancer Study Group trial (Ginsberg and Rubinstein, Ann Thorac Surg 1995) found a threefold increase in local recurrence and a trend to worse survival with limited resection for T1N0 tumours, establishing lobectomy as the standard for three decades. Two modern trials, using careful CT selection, have changed this for small tumours:

- **JCOG0802/WJOG4607L** (Saji and colleagues, Lancet 2022): for peripheral NSCLC of 2 cm or less with a consolidation-to-tumour ratio above 0.5, **segmentectomy gave better overall survival** than lobectomy, despite more local recurrences, probably because preserved lung function allowed treatment of second cancers and reduced deaths from other causes.
- **CALGB 140503** (Altorki and colleagues, NEJM 2023): for peripheral tumours of 2 cm or less with N0 status confirmed at frozen section, **sublobar resection (wedge or segmentectomy) was non-inferior** to lobectomy for disease-free and overall survival.

These results apply to carefully selected small, peripheral, node-negative tumours; they do not justify wedge resection of larger or central tumours. The margin for sublobar resection should be at least 2 cm, or at least equal to the tumour diameter.`,
        },
        {
          title: `Surgical approach: open, VATS and robotic`,
          content: `- **Posterolateral thoracotomy** through the fifth intercostal space (fourth for upper lobe and some pneumonectomies) gives the widest exposure and remains essential for large central tumours, chest wall resections, sleeve resections and bleeding. Muscle-sparing anterolateral and axillary thoracotomies reduce pain.
- **Video-assisted thoracoscopic surgery (VATS)** lobectomy uses one to four ports without rib spreading. The **VIOLET trial** (Lim and colleagues, NEJM Evidence 2022) showed that VATS lobectomy, compared with open lobectomy, gave better physical function at 5 weeks and fewer in-hospital complications, with no evidence of worse oncological outcomes at one year. VATS is now the preferred approach for stage I disease where expertise exists.
- **Robotic-assisted thoracic surgery (RATS)** offers three-dimensional vision and wristed instruments; outcomes appear similar to VATS at higher cost.

The approach must never compromise the cancer operation: conversion to thoracotomy for bleeding, dense adhesions or an inadequate margin is a sign of good judgement, not failure. In Nigerian practice, where thoracoscopic equipment and staplers are often unavailable, an open lobectomy using careful suture ligation of vessels and hand-sewn bronchial closure remains a safe and effective cancer operation.`,
        },
        {
          title: `Conduct of a lobectomy`,
          content: `1. **Preparation**: confirm the diagnosis, stage and side; review the CT with the team; double-lumen endobronchial tube or bronchial blocker for one-lung ventilation; epidural or paravertebral catheter for analgesia; antibiotic prophylaxis; arterial line; venous thromboembolism prophylaxis.
2. **Position and access**: lateral decubitus position with the table flexed; thoracotomy or VATS ports.
3. **Exploration**: confirm there is no pleural dissemination or unexpected spread; take pleural washings if indicated; palpate the tumour and the rest of the lung; sample suspicious nodes for frozen section where results would change the plan.
4. **Hilar dissection**: open the mediastinal pleura around the hilum; identify the phrenic and vagus nerves and protect them.
5. **Vascular division**: dissect and divide the lobar vein and the arterial branches, in a sequence dictated by the lobe, the approach and the anatomy found, by stapler or by ligation and suture ligation; obtain proximal control of the main pulmonary artery when dissection is difficult.
6. **Fissure**: complete the fissure with a stapler or diathermy, avoiding air leak.
7. **Bronchus**: clear the bronchus of nodes, divide it close to its origin to avoid a long stump, and close it by stapler or interrupted sutures; send the bronchial margin for frozen section if close.
8. **Air leak test**: re-inflate the remaining lung under saline at about 20–25 cmH2O; repair significant leaks.
9. **Lymph node dissection**: complete the systematic mediastinal dissection (see below).
10. **Closure**: one or two chest drains, intercostal nerve block if no epidural, rib approximation, layered closure.

The bronchial stump should be covered by a vascularised flap (pericardial fat, pleura, intercostal muscle) when the risk of bronchopleural fistula is high, notably after right pneumonectomy, after induction chemoradiotherapy and in patients with diabetes or malnutrition.`,
        },
        {
          title: `Lymph node assessment and margins`,
          content: `Accurate nodal staging guides adjuvant therapy and is an essential part of the operation. The **ESTS guideline (Lardinois and colleagues, 2006)** recommends systematic nodal dissection, removing all mediastinal tissue containing nodes in anatomical landmarks. As a minimum, **at least six nodes** should be removed or sampled, **three from mediastinal stations, always including the subcarinal station (7)**, and three from hilar and intrapulmonary stations. On the right, stations 2R, 4R, 7, 8 and 9 are dissected; on the left, stations 4L, 5, 6, 7, 8 and 9 are dissected.

The **ACOSOG Z0030 trial** (Darling and colleagues, J Thorac Cardiovasc Surg 2011) found that, when systematic sampling was negative, complete mediastinal dissection did not improve survival in early-stage disease. Thorough sampling is therefore acceptable, but either approach must be systematic; picking only visibly enlarged nodes understages patients.

**Residual tumour classification**:

| Category | Meaning |
|---|---|
| R0 | Complete resection: clear margins, systematic nodal assessment, highest node negative, no extracapsular extension |
| R1 | Microscopic residual tumour at a resection margin, extracapsular extension at the edge of a resected node, or malignant cells in a pleural or pericardial effusion |
| R2 | Macroscopic residual tumour or unresected involved nodes |
| R(un) | Uncertain: margins clear but nodal assessment inadequate, highest mediastinal node removed is positive, carcinoma in situ at the bronchial margin, or positive pleural lavage cytology |

An R1 or R2 resection carries a worse prognosis and normally prompts postoperative radiotherapy or chemoradiotherapy.`,
        },
        {
          title: `Pancoast tumours and other extended resections`,
          content: `Superior sulcus tumours require complete staging including MRI of the brachial plexus and spine. The standard for resectable T3 and T4 N0–1 tumours, based on the SWOG 9416 (Intergroup 0160) trial (Rusch and colleagues, J Clin Oncol 2007), is **induction concurrent chemoradiotherapy followed by en bloc resection** of the upper lobe, involved ribs, transverse processes and the lower trunk of the brachial plexus (T1 root) where needed, through a posterior (Paulson), anterior transcervical (Dartevelle) or combined approach. This approach achieved high complete resection rates and good long-term survival. N2 disease and extensive involvement of the brachial plexus above T1 or of the vertebral body are generally contraindications.

Chest wall invasion by peripheral tumours (T3) is managed by en bloc resection of the lung and involved ribs with at least one rib margin above and below, followed by reconstruction with mesh or a rigid prosthesis when the defect is large enough to cause paradoxical movement (commonly taken as more than two ribs or about 5 cm), except for posterior defects covered by the scapula, where reconstruction is often unnecessary unless the defect lies where the tip of the scapula could catch in it. The plastic and reconstructive surgeon may provide muscle flaps for coverage.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications of Lung Resection`,
      content: `Most deaths after lung resection are due to respiratory complications. Good postoperative care rests on excellent analgesia, early mobilisation, physiotherapy, careful fluid management and vigilant chest drain management, ideally delivered through an **enhanced recovery after surgery (ERAS) pathway** such as that published jointly by the ERAS Society and ESTS in 2019.`,
      subsections: [
        {
          title: `Routine postoperative care`,
          content: `- **Analgesia**: thoracic epidural or paravertebral block, supplemented by regular paracetamol and opioids as needed; good pain control allows coughing and deep breathing, which prevents sputum retention.
- **Physiotherapy and mobilisation** from the first postoperative day.
- **Fluid restriction**: avoid positive fluid balance, especially after pneumonectomy; excessive fluid is linked to post-pneumonectomy pulmonary oedema.
- **Chest drains**: drains are connected to an underwater seal or digital drainage system, usually without suction; they are removed when there is no air leak and drainage is less than about 300–450 mL per day, according to unit protocol. After pneumonectomy a drain, if used, is kept clamped or on a balanced drainage system and removed early; suction must never be applied to a post-pneumonectomy space, because it shifts the mediastinum dangerously.
- **Thromboprophylaxis** with low molecular weight heparin and early ambulation.
- **Daily chest radiograph** in the early period, and blood tests for haemoglobin and electrolytes.`,
        },
        {
          title: `Specific complications`,
          content: `| Complication | Features | Management |
|---|---|---|
| Haemorrhage | Drain output over about 200 mL/h for several hours, haemodynamic instability, haemothorax | Resuscitate, correct coagulopathy, return to theatre |
| Prolonged air leak | Air leak beyond 5 days; commonest complication after lobectomy, especially in emphysema | Conservative in most; Heimlich valve or portable drainage for discharge; autologous blood patch; reoperation rarely |
| Sputum retention, atelectasis and pneumonia | Hypoxia, fever, collapse on radiograph | Physiotherapy, analgesia, bronchoscopic toilet, antibiotics; minitracheostomy in selected cases |
| Atrial fibrillation | Common, peaks on days 2–4, more after pneumonectomy and in the elderly | Correct potassium and magnesium; rate or rhythm control; anticoagulation if persistent |
| Bronchopleural fistula | Commonest after right pneumonectomy (1–2 weeks); fever, cough with serous or purulent sputum, fall in post-pneumonectomy fluid level, subcutaneous emphysema | Position with the operated side down to protect the remaining lung; urgent chest drain; bronchoscopy; re-closure with flap cover or open window thoracostomy |
| Empyema | Fever, effusion, raised inflammatory markers; often with fistula after pneumonectomy | Drainage, antibiotics, debridement; open window thoracostomy (Eloesser flap) or the Clagett procedure for post-pneumonectomy empyema |
| Post-pneumonectomy pulmonary oedema | Acute lung injury on days 1–3 with no cardiac cause; high mortality | Supportive ventilation; prevention by fluid restriction |
| Recurrent laryngeal nerve palsy | Hoarseness, weak cough, aspiration | Speech therapy; vocal cord medialisation if persistent |
| Chylothorax | Milky drain fluid after mediastinal dissection; pleural triglycerides over 1.24 mmol/L (110 mg/dL) or chylomicrons present | Low-fat diet with medium-chain triglycerides or nil by mouth with parenteral nutrition; thoracic duct ligation if high output persists |
| Lobar torsion | Usually middle lobe after right upper lobectomy; collapse and haemoptysis | Urgent bronchoscopy and reoperation; often resection |
| Cardiac herniation | After intrapericardial pneumonectomy with a pericardial defect; sudden circulatory collapse on turning | Turn the patient operated side up and return to theatre immediately to close the defect |
| Post-thoracotomy pain syndrome | Pain along the incision persisting beyond 2 months | Multimodal analgesia, neuropathic agents, nerve blocks |

**Bronchopleural fistula after pneumonectomy is a life-threatening emergency**: the fluid in the pneumonectomy space can drain through the fistula into the remaining lung, causing aspiration pneumonia and drowning. The immediate step, before any investigation, is to sit the patient up and lie them with the operated side down, then insert a chest drain into the pneumonectomy space.`,
        },
        {
          title: `Mortality and quality of care`,
          content: `Operative mortality varies with the extent of resection, patient factors and hospital volume. In modern Western and national database series, 30-day mortality is roughly 1–3% after lobectomy and 5–8% after pneumonectomy, higher after right pneumonectomy and after induction chemoradiotherapy, and 90-day mortality is higher than 30-day mortality because some patients die of slowly progressive respiratory failure. Higher-volume units and specialist thoracic surgeons achieve better outcomes in several national datasets. Each unit should audit its own results, including 90-day mortality, rather than quote international figures to patients. Risk models such as **Thoracoscore** and the **ESTS** composite scores can be used for counselling and audit.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Screening`,
      content: `Stage is the most powerful predictor of survival. The IASLC data used to develop the eighth edition (Goldstraw and colleagues, J Thorac Oncol 2016) show the steep fall in survival with increasing stage.`,
      subsections: [
        {
          title: `Survival by clinical stage`,
          content: `| Clinical stage | Approximate 5-year survival (IASLC eighth edition data) |
|---|---|
| IA1 | 92% |
| IA2 | 83% |
| IA3 | 77% |
| IB | 68% |
| IIA | 60% |
| IIB | 53% |
| IIIA | 36% |
| IIIB | 26% |
| IIIC | 13% |
| IVA | 10% |
| IVB | Close to 0% |

These figures derive mainly from patients treated before the widespread use of targeted therapy and immunotherapy, and current outcomes for stages III and IV with access to these drugs are better. They are also from well-resourced settings, and outcomes in Nigeria are likely to be worse because of late presentation and limited access to treatment. Other adverse prognostic factors include poor performance status, weight loss, male sex, visceral pleural invasion, lymphovascular invasion, high-grade histological patterns and incomplete resection.`,
        },
        {
          title: `Follow-up after resection`,
          content: `After curative resection patients remain at risk of recurrence (highest in the first 2–3 years) and of a **second primary lung cancer** (a continuing risk of roughly 1–2% per year, especially in those who continue to smoke). Guidelines differ on the exact schedule, but a common approach is clinical review with CT of the chest every 6 months for 2–3 years and then annually. Smoking cessation must be repeatedly supported. Symptoms of recurrence (new cough, haemoptysis, bone pain, headache, weight loss) need prompt investigation. Isolated local recurrence or a second primary may still be treated with curative intent by surgery or SABR.`,
        },
        {
          title: `Screening with low-dose CT`,
          content: `The **National Lung Screening Trial** (NLST, NEJM 2011) randomised over 53,000 high-risk current and former smokers to three annual low-dose CT scans or chest radiographs and found a **20% relative reduction in lung cancer mortality** with CT. The Dutch-Belgian **NELSON trial** (de Koning and colleagues, NEJM 2020) confirmed a reduction of about one-quarter in lung cancer mortality in men. The **US Preventive Services Task Force (2021)** recommends annual low-dose CT for adults aged 50–80 years with at least a 20 pack-year history who currently smoke or quit within the past 15 years. Screening programmes need structured nodule management (for example Lung-RADS), smoking cessation services and access to thoracic surgery.

Screening detects stage I disease in most screen-detected cancers, but has harms: false positives, incidental findings, radiation exposure, overdiagnosis of indolent ground-glass lesions, and complications from invasive investigation of benign nodules. In Nigeria there is no national lung cancer screening programme; priorities are tobacco control, clean cooking fuel, earlier referral of patients who fail to respond to anti-tuberculous therapy, and improved access to CT and pathology.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Lung cancer and its treatment present particular challenges at the extremes of age, in pregnancy, in people living with HIV and in never-smokers.`,
      subsections: [
        {
          title: `The elderly`,
          content: `About half of patients with lung cancer are over 70 years of age. Chronological age is a poor predictor of outcome; physiological fitness, comorbidity, frailty and cognitive function matter more. A comprehensive geriatric assessment helps. Fit elderly patients should be offered lobectomy, preferably by VATS, as their survival benefit is similar to younger patients. Pneumonectomy is poorly tolerated and should be avoided where a sleeve resection or non-surgical option is possible. Segmentectomy and SABR are valuable options for the frail patient with a small peripheral tumour. Adjuvant chemotherapy can be given to fit elderly patients, with dose adjustment.`,
        },
        {
          title: `Pregnancy`,
          content: `Lung cancer in pregnancy is rare but increasing with rising maternal age and lung cancer in young never-smokers. It is usually diagnosed late because breathlessness and cough are attributed to pregnancy, and is often advanced adenocarcinoma. Management requires a team including an obstetrician, oncologist, thoracic surgeon and neonatologist. Chest radiographs and CT with abdominal shielding, and MRI without gadolinium, are acceptable when needed. Surgery for early-stage disease is feasible, ideally in the second trimester. Platinum-based chemotherapy can be given in the second and third trimesters; tyrosine kinase inhibitors and immunotherapy have limited safety data and are generally avoided. Lung cancer is one of the tumours that can metastasise to the placenta, which should be examined histologically after delivery.`,
        },
        {
          title: `Children and adolescents`,
          content: `Primary lung cancer is extremely rare in children. A lung mass in a child is far more likely to be infective (pneumonia, abscess, tuberculosis), congenital (congenital pulmonary airway malformation, sequestration, bronchogenic cyst) or metastatic (Wilms tumour, osteosarcoma, Ewing sarcoma, rhabdomyosarcoma, hepatoblastoma) than a primary carcinoma. The primary lung tumours that do occur in children include **carcinoid tumours**, **inflammatory myofibroblastic tumour** and **pleuropulmonary blastoma** (associated with DICER1 mutation and sometimes arising in a cystic lesion thought to be a congenital malformation). Pulmonary metastasectomy for osteosarcoma is a recognised curative procedure. Children with lung masses should be managed in a paediatric surgical oncology setting.`,
        },
        {
          title: `People living with HIV and never-smokers`,
          content: `People living with HIV have a higher risk of lung cancer, which tends to present at a younger age and a more advanced stage; differentials include tuberculosis, Kaposi sarcoma, lymphoma and fungal infection. Patients on effective antiretroviral therapy with good CD4 counts can undergo resection with outcomes comparable to HIV-negative patients, and drug interactions between antiretrovirals and chemotherapy or targeted therapy must be checked.

**Never-smokers** with lung cancer are more often women and more often have adenocarcinoma with EGFR, ALK or ROS1 alterations. Molecular testing is particularly important in this group, because targeted therapy may transform their prognosis. In Nigeria, a never-smoking woman who cooks with firewood and presents with a peripheral mass and effusion after months of anti-tuberculous therapy is a characteristic presentation.`,
        },
      ],
    },
    {
      title: `Lung Cancer Surgery in Resource-Limited Settings`,
      content: `Much of what international guidelines recommend, such as PET-CT, EBUS, molecular testing, immunotherapy, VATS and SABR, is unavailable or unaffordable for many patients in Nigeria. The principles of good care do not depend on technology, and a well-organised unit can still achieve accurate diagnosis, sensible staging, safe surgery and good palliation.`,
      subsections: [
        {
          title: `Shortening the path to diagnosis`,
          content: `- Teach primary care and chest clinic staff to suspect lung cancer in any adult with persistent cough, haemoptysis, weight loss or a chest radiograph abnormality who is smear and GeneXpert negative or fails to improve on anti-tuberculous therapy within 2 months.
- Obtain a contrast CT of the chest and upper abdomen early; it is now widely available in Nigerian cities and is the single most useful investigation.
- Choose the biopsy that gives the most information: supraclavicular node, liver lesion, pleural fluid cytology and pleural biopsy are often quicker and safer than lung biopsy.
- CT-guided or ultrasound-guided core biopsy is inexpensive and achievable in most teaching hospitals with interventional radiology.
- Work with pathologists to obtain at least a basic immunohistochemical panel (TTF-1, p40, neuroendocrine markers) and to preserve tissue blocks for referral molecular testing when the patient can access targeted drugs.`,
        },
        {
          title: `Staging and surgery without advanced technology`,
          content: `- Without PET-CT, use contrast CT of the chest and abdomen, brain CT for stage III or symptomatic patients, abdominal ultrasound, and bone scan or targeted radiographs for bone symptoms.
- **Cervical mediastinoscopy** needs only a mediastinoscope, light source and standard instruments; it should be done whenever there are enlarged mediastinal nodes or a central tumour, because a futile thoracotomy is costly and dangerous.
- Open lobectomy through a muscle-sparing thoracotomy, with suture ligation of vessels and hand-sewn bronchial closure, is an oncologically sound operation; staplers make it faster but are not essential.
- Without DLCO and CPET, use spirometry with ppoFEV1, resting and exercise oxygen saturation, and a stair-climbing test. Plan lobectomy rather than pneumonectomy wherever a sleeve resection is technically possible.
- Postoperative care depends heavily on nursing, physiotherapy and analgesia rather than on technology. Thoracic epidural or paravertebral analgesia, chest physiotherapy and early mobilisation should be routine.
- Formal MDT meetings, even small ones, improve decisions; teleconference links with larger centres can support units without a thoracic surgeon or oncologist.`,
        },
        {
          title: `Palliation and supportive care`,
          content: `Because most patients present late, palliation is the main treatment for the majority. Surgeons contribute through pleural drainage and talc pleurodesis (commonly 4–5 g of sterile graded talc as a slurry through a chest drain once the lung has re-expanded), indwelling pleural catheters where available, management of haemoptysis, and tissue diagnosis. Palliative radiotherapy relieves haemoptysis, bone pain, SVC obstruction and airway compression. Oral morphine for pain and breathlessness, dexamethasone for cerebral oedema, management of hypercalcaemia with intravenous fluids and bisphosphonates, and good nursing care relieve suffering at low cost. Early referral to palliative care services improves quality of life, and the Temel trial (NEJM 2010) found that early palliative care in metastatic NSCLC also improved survival. Honest, culturally sensitive communication with the patient and family about prognosis and the cost of treatment is part of the surgeon's duty.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Lung cancer is the leading cause of cancer death worldwide; NSCLC accounts for about 85% and SCLC about 15%, and adenocarcinoma is now the commonest type.`,
    `In Nigeria most patients present at stage III or IV, often after months of treatment for presumed tuberculosis; failure to respond to anti-tuberculous therapy, or a negative tuberculosis work-up with a mass, demands investigation for cancer.`,
    `Choose the investigation that gives the diagnosis and the highest stage with the least risk; CT of the chest and upper abdomen should precede bronchoscopy.`,
    `In the eighth edition TNM, T1 is 3 cm or less, T2 more than 3 to 5 cm, T3 more than 5 to 7 cm and T4 more than 7 cm; N1 is ipsilateral hilar, N2 ipsilateral mediastinal or subcarinal, N3 contralateral or supraclavicular; malignant effusion is M1a.`,
    `PET-CT is recommended before curative treatment, but positive mediastinal findings must be confirmed by tissue (EBUS or mediastinoscopy) before a patient is denied surgery, especially where tuberculosis is common.`,
    `Fitness for resection is assessed with ppoFEV1 and ppoDLCO: both over 60% means low risk; either between 30% and 60% needs a stair-climb or shuttle test; under 30% or a failed test needs CPET, with VO2 peak under 10 mL/kg/min indicating high risk.`,
    `Lobectomy with systematic nodal assessment is the standard operation; segmentectomy is now appropriate for selected peripheral tumours of 2 cm or less, based on JCOG0802 and CALGB 140503.`,
    `Systematic nodal assessment should remove at least six nodes, three from mediastinal stations including the subcarinal station; picking only enlarged nodes understages patients.`,
    `Adjuvant cisplatin-based chemotherapy benefits completely resected stage II–IIIA disease; adjuvant osimertinib for EGFR-mutated disease and perioperative immunotherapy have further improved outcomes where available.`,
    `Avoid pneumonectomy after induction therapy where possible, as Intergroup 0139 showed excess mortality; sleeve lobectomy is preferred when anatomy allows.`,
    `Stage I disease in medically inoperable patients is treated with stereotactic ablative radiotherapy; unresectable stage III disease with concurrent chemoradiotherapy and consolidation durvalumab.`,
    `Bronchopleural fistula after pneumonectomy is an emergency: lie the patient operated side down and drain the space immediately to protect the remaining lung.`,
  ],

  examTips: [
    `When asked to stage a tumour, state the size by the invasive component, then each T feature, the N station by the IASLC map, the M category and finally the stage group; examiners reward a systematic answer.`,
    `Know the ppoFEV1 formula and be ready to calculate it at the bedside using 19 segments; then quote the ACCP 2013 algorithm thresholds (60%, 30%, 22 m stairs, 400 m shuttle, VO2 peak 10 and 20 mL/kg/min).`,
    `For a long case of a "chest mass" in a Nigerian adult, always discuss tuberculosis as a differential and as a coexisting disease, and state how you would exclude it (sputum AFB, GeneXpert, biopsy with culture).`,
    `Quote landmark trials by name and finding: LCSG 1995 (lobectomy over limited resection), JCOG0802 and CALGB 140503 (segmentectomy for 2 cm or less), Intergroup 0139 (avoid pneumonectomy after induction), PACIFIC (durvalumab after chemoradiotherapy), NLST (20% mortality reduction).`,
    `In a viva on mediastinoscopy, describe the stations reached (2R, 2L, 4R, 4L, 7) and those not reached (5, 6, 8, 9), and how to manage bleeding (pack first, then sternotomy or thoracotomy).`,
    `For the management of N2 disease, distinguish occult N2 found at operation (complete the resection, then adjuvant therapy) from known preoperative N2 (multimodality treatment decided by the MDT).`,
    `Remember the ninth edition subdivides N2 into N2a and N2b and M1c into M1c1 and M1c2; mention it, but use the eighth edition stage groups unless the examiner asks otherwise.`,
  ],

  clinicalPearls: [
    `A non-resolving "pneumonia" in a smoker more than six weeks after treatment is a central tumour until bronchoscopy proves otherwise.`,
    `Shoulder pain radiating down the inner arm with Horner syndrome in a smoker is a Pancoast tumour, not cervical spondylosis; look closely at the lung apex on the radiograph.`,
    `Do not give steroids to a patient with SVC obstruction before tissue is taken unless the airway is threatened; they can make lymphoma and SCLC undiagnosable.`,
    `A hoarse voice in a patient with a left upper lobe tumour usually means station 5 nodal disease or direct invasion of the recurrent laryngeal nerve, and often unresectability.`,
    `Emphysematous upper lobes containing a tumour can be removed with less functional loss than predicted; do not reject such patients on spirometry alone without a specialist opinion.`,
    `After pneumonectomy never put the chest drain on suction, keep fluids restricted, and watch the fluid level on serial radiographs; a falling level with productive cough means a fistula.`,
    `New atrial fibrillation on the third postoperative day is common, but look for its cause: hypokalaemia, hypomagnesaemia, sepsis, a fistula or pulmonary embolism.`,
    `A cherry-red, smooth endobronchial mass in a young non-smoker is likely a carcinoid; biopsy in a setting where bleeding can be controlled.`,
  ],

  commonMistakes: [
    `Treating a smear-negative patient with a lung mass for tuberculosis for months without imaging or biopsy, so that a resectable cancer becomes incurable.`,
    `Denying surgery on the basis of PET-positive or enlarged mediastinal nodes without tissue confirmation, when the uptake may be due to tuberculosis or reactive change.`,
    `Performing bronchoscopy before CT, which lowers the diagnostic yield and may miss the opportunity to target a node or peripheral lesion.`,
    `Using only FEV1 to judge fitness and forgetting DLCO, or ignoring the exercise test when predicted values are borderline.`,
    `Removing only visibly enlarged nodes rather than performing systematic nodal sampling or dissection, which understages patients and denies them adjuvant therapy.`,
    `Doing a wedge resection for a larger or central tumour in a fit patient, in the mistaken belief that recent segmentectomy trials justify limited resection for all tumours.`,
    `Planning pneumonectomy after induction chemoradiotherapy, particularly on the right, when a sleeve lobectomy or non-surgical treatment would be safer.`,
    `Placing a post-pneumonectomy patient with a suspected bronchopleural fistula operated side up, allowing infected fluid to flood the remaining lung.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Goldstraw P, Chansky K, Crowley J, et al. The IASLC Lung Cancer Staging Project: proposals for revision of the TNM stage groupings in the forthcoming (eighth) edition of the TNM classification for lung cancer. J Thorac Oncol. 2016;11(1):39–51.`,
    `Brunelli A, Kim AW, Berger KI, Addrizzo-Harris DJ. Physiologic evaluation of the patient with lung cancer being considered for resectional surgery: diagnosis and management of lung cancer, 3rd ed: American College of Chest Physicians evidence-based clinical practice guidelines. Chest. 2013;143(5 Suppl):e166S–e190S.`,
    `National Institute for Health and Care Excellence. Lung cancer: diagnosis and management. NICE guideline NG122. London: NICE; 2019 (updated).`,
    `Ginsberg RJ, Rubinstein LV. Randomized trial of lobectomy versus limited resection for T1 N0 non-small cell lung cancer. Lung Cancer Study Group. Ann Thorac Surg. 1995;60(3):615–622.`,
    `Saji H, Okada M, Tsuboi M, et al. Segmentectomy versus lobectomy in small-sized peripheral non-small-cell lung cancer (JCOG0802/WJOG4607L): a multicentre, open-label, phase 3, randomised, controlled, non-inferiority trial. Lancet. 2022;399(10335):1607–1617.`,
    `Altorki N, Wang X, Kozono D, et al. Lobar or sublobar resection for peripheral stage IA non-small-cell lung cancer. N Engl J Med. 2023;388(6):489–498.`,
    `Albain KS, Swann RS, Rusch VW, et al. Radiotherapy plus chemotherapy with or without surgical resection for stage III non-small-cell lung cancer: a phase III randomised controlled trial. Lancet. 2009;374(9687):379–386.`,
    `National Lung Screening Trial Research Team. Reduced lung-cancer mortality with low-dose computed tomographic screening. N Engl J Med. 2011;365(5):395–409.`,
    `De Leyn P, Dooms C, Kuzdzal J, et al. Revised ESTS guidelines for preoperative mediastinal lymph node staging for non-small-cell lung cancer. Eur J Cardiothorac Surg. 2014;45(5):787–798.`,
    `Forde PM, Spicer J, Lu S, et al. Neoadjuvant nivolumab plus chemotherapy in resectable lung cancer. N Engl J Med. 2022;386(21):1973–1985.`,
    `Nicholson AG, Tsao MS, Beasley MB, et al. The 2021 WHO classification of lung tumors: impact of advances since 2015. J Thorac Oncol. 2022;17(3):362–387.`,
    `Lim E, Batchelor TJP, Dunning J, et al. Video-assisted thoracoscopic or open lobectomy in early-stage lung cancer. NEJM Evid. 2022;1(3).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old retired civil servant with a 30 pack-year smoking history has been on anti-tuberculous therapy for 3 months for a right upper zone opacity. Three sputum smears and GeneXpert were negative and his cough and weight loss persist. The chest radiograph is unchanged. What is the most appropriate next step?`,
      options: [
        `Extend anti-tuberculous therapy to 9 months`,
        `Contrast CT of the chest and upper abdomen followed by tissue diagnosis`,
        `Start second-line drugs for presumed drug-resistant tuberculosis`,
        `Repeat sputum smears monthly for 3 months`,
        `Refer directly for right upper lobectomy`,
      ],
      correctAnswer: 1,
      explanation: `Failure to respond to anti-tuberculous therapy in a smear and GeneXpert negative smoker with a persisting opacity strongly suggests lung cancer. Contrast CT of the chest and upper abdomen defines the lesion, nodes, liver and adrenals and guides the safest biopsy. Extending therapy or switching to second-line drugs without evidence of resistance delays diagnosis while a cancer progresses. Repeating smears adds little after a negative GeneXpert. Lobectomy without staging risks a futile or inappropriate operation in a patient who may have metastatic disease.`,
    },
    {
      id: 'q2',
      question: `A CT scan shows a 3.5 cm peripheral adenocarcinoma in the left lower lobe invading the visceral pleura, with no enlarged nodes. PET-CT shows uptake only in the primary tumour. Using the eighth edition TNM, what is the T category?`,
      options: [
        `T1c`,
        `T2b`,
        `T2a`,
        `T3`,
        `T4`,
      ],
      correctAnswer: 2,
      explanation: `A tumour more than 3 cm but not more than 4 cm is T2a, and visceral pleural invasion is a T2 feature, so this tumour is T2a whichever criterion is used. T1c covers tumours over 2 to 3 cm without T2 features. T2b is reserved for tumours over 4 to 5 cm. T3 would require a size over 5 cm, chest wall or parietal pleural invasion, or a separate nodule in the same lobe. T4 needs size over 7 cm, mediastinal invasion or a nodule in another ipsilateral lobe.`,
    },
    {
      id: 'q3',
      question: `During staging of a right upper lobe NSCLC, EBUS-TBNA confirms metastatic carcinoma in station 4L, a lower paratracheal node lying to the left of the left lateral border of the trachea. There are no distant metastases. What is the N category?`,
      options: [
        `N3`,
        `N1`,
        `N2`,
        `N2b`,
        `N0`,
      ],
      correctAnswer: 0,
      explanation: `Station 4L lies to the left of the left lateral tracheal border and is therefore contralateral to a right-sided tumour; contralateral mediastinal node involvement is N3. N2 applies to ipsilateral mediastinal or subcarinal nodes, which for a right tumour would include 2R, 4R and 7. N2b is a ninth edition term for multiple ipsilateral N2 stations, not contralateral disease. N1 refers to hilar and intrapulmonary nodes. The midline is not the right-left boundary; the left tracheal border is.`,
    },
    {
      id: 'q4',
      question: `A 64-year-old man needs a right lower lobectomy (5 segments, none obstructed). His preoperative FEV1 is 70% predicted and DLCO is 50% predicted. What is the most appropriate next step according to the ACCP 2013 algorithm?`,
      options: [
        `Proceed to lobectomy without further tests`,
        `Formal cardiopulmonary exercise testing before any decision`,
        `Advise stereotactic radiotherapy as he is inoperable`,
        `Perform a stair-climbing or shuttle walk test`,
        `Perform quantitative perfusion scintigraphy for pneumonectomy`,
      ],
      correctAnswer: 3,
      explanation: `The ppoFEV1 is 70 × (1 − 5/19), about 52%, and ppoDLCO is 50 × 0.74, about 37%. Both lie between 30% and 60%, so the ACCP algorithm recommends a low-technology exercise test: stair climbing over 22 m or shuttle walk over 400 m indicates acceptable risk. Proceeding directly is appropriate only if both values exceed 60%. CPET is reserved for values under 30% or a failed simple test. He is not shown to be inoperable, and perfusion scanning is mainly for pneumonectomy planning.`,
    },
    {
      id: 'q5',
      question: `A 62-year-old woman with a central 4 cm squamous cell carcinoma of the right upper lobe has CT-enlarged (14 mm) station 4R and 7 nodes that are PET-avid. She lives in an area with high tuberculosis prevalence. EBUS is not available. What is the best next step?`,
      options: [
        `Proceed to right upper lobectomy with nodal dissection`,
        `Refer for definitive chemoradiotherapy on the basis of PET findings`,
        `Offer palliative care as she has stage IIIB disease`,
        `Repeat PET-CT after 3 months of anti-tuberculous therapy`,
        `Cervical mediastinoscopy to sample stations 4R and 7`,
      ],
      correctAnswer: 4,
      explanation: `PET-positive or enlarged mediastinal nodes must be confirmed by tissue before a patient is denied surgery, particularly where tuberculosis and other granulomatous diseases cause false-positive uptake. Without EBUS, cervical mediastinoscopy reaches stations 4R and 7 safely and accurately. Proceeding to lobectomy ignores probable N2 disease and risks a futile operation. Referring for chemoradiotherapy or palliation on imaging alone may deny a curable patient surgery. Empirical anti-tuberculous therapy without a diagnosis delays treatment.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old woman has a 1.6 cm peripheral part-solid nodule in the right upper lobe with a consolidation-to-tumour ratio of 0.7. Biopsy shows adenocarcinoma. PET-CT and EBUS show no nodal disease. Her lung function is good. Which operation is best supported by current randomised evidence?`,
      options: [
        `Right pneumonectomy`,
        `Anatomical segmentectomy with lymph node assessment`,
        `Right upper lobectomy without nodal assessment`,
        `Non-anatomical wedge resection with a 5 mm margin`,
        `Bilobectomy of the upper and middle lobes`,
      ],
      correctAnswer: 1,
      explanation: `JCOG0802 showed better overall survival with segmentectomy than lobectomy for peripheral tumours of 2 cm or less with a consolidation-to-tumour ratio above 0.5, and CALGB 140503 showed sublobar resection was non-inferior in node-negative tumours of 2 cm or less. Nodal assessment remains mandatory. Pneumonectomy and bilobectomy remove far more lung than needed. Lobectomy without nodal assessment is an incomplete cancer operation. A wedge with a 5 mm margin is inadequate; the margin should be at least 2 cm or the tumour diameter.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old man undergoes right upper lobectomy for a 3 cm adenocarcinoma. Preoperative PET-CT and EBUS were negative. Frozen section of station 4R during the operation shows metastatic adenocarcinoma in a single node. What is the most appropriate action?`,
      options: [
        `Abandon the resection and close the chest`,
        `Convert to right pneumonectomy for clearance`,
        `Complete the lobectomy with systematic nodal dissection and plan adjuvant therapy`,
        `Perform a wedge resection only and refer for radiotherapy`,
        `Close and give induction chemotherapy before reoperating`,
      ],
      correctAnswer: 2,
      explanation: `Unexpected (occult) single-station N2 disease found at operation after thorough preoperative staging is best managed by completing the planned anatomical resection with systematic mediastinal nodal dissection, followed by adjuvant therapy. Abandoning or closing for induction treatment exposes the patient to two thoracotomies and delays cure. Converting to pneumonectomy adds risk without oncological benefit, since nodal disease is addressed by dissection, not by removing more lung. A wedge resection leaves an incomplete cancer operation.`,
    },
    {
      id: 'q8',
      question: `Five days after a right pneumonectomy, a 66-year-old man develops fever and a cough productive of copious thin brownish fluid. The chest radiograph shows a fall in the air-fluid level in the right hemithorax. What is the most important immediate action?`,
      options: [
        `Position him with the operated (right) side down and insert a chest drain into the pneumonectomy space`,
        `Start broad-spectrum antibiotics and repeat the radiograph tomorrow`,
        `Perform urgent rigid bronchoscopy before any other measure`,
        `Lie him with the operated side up to drain fluid by postural drainage`,
        `Give intravenous furosemide for post-pneumonectomy pulmonary oedema`,
      ],
      correctAnswer: 0,
      explanation: `A falling fluid level with productive cough after pneumonectomy indicates a bronchopleural fistula. Fluid from the pneumonectomy space can flood the remaining left lung, so the first action is to position the patient operated side down and insert a chest drain into the space. Bronchoscopy confirms the fistula but comes after the remaining lung is protected. Lying operated side up is dangerous. Antibiotics alone are inadequate. Post-pneumonectomy oedema presents earlier with bilateral infiltrates, not a falling fluid level.`,
    },
    {
      id: 'q9',
      question: `A 52-year-old woman presents with 4 months of pain in the right shoulder radiating to the medial forearm, wasting of the small muscles of the right hand and right-sided ptosis and miosis. She was treated for cervical spondylosis. What is the most likely diagnosis?`,
      options: [
        `Cervical rib causing thoracic outlet syndrome`,
        `Brachial neuritis (Parsonage-Turner syndrome)`,
        `Syringomyelia`,
        `Superior sulcus (Pancoast) tumour`,
        `Metastatic carcinoma to the cervical spine`,
      ],
      correctAnswer: 3,
      explanation: `C8 and T1 pain, intrinsic hand wasting and Horner syndrome together point to a superior sulcus tumour invading the lower brachial plexus and stellate ganglion. Thoracic outlet syndrome from a cervical rib causes hand wasting but not Horner syndrome. Brachial neuritis is acute, painful then weak, and self-limiting, without Horner syndrome. Syringomyelia causes dissociated sensory loss, usually bilateral. Cervical spine metastasis may cause root pain but seldom this combination. CT of the chest and MRI of the thoracic inlet are needed.`,
    },
    {
      id: 'q10',
      question: `A 78-year-old man has a 2.2 cm peripheral squamous cell carcinoma of the left upper lobe, stage IA3 after PET-CT and EBUS. He has severe COPD with ppoFEV1 of 25%, and CPET shows a VO2 peak of 9 mL/kg/min. What treatment should be recommended?`,
      options: [
        `Left upper lobectomy by thoracotomy`,
        `Left pneumonectomy`,
        `Palliative chemotherapy only`,
        `Observation with CT every 6 months`,
        `Stereotactic ablative radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `A VO2 peak under 10 mL/kg/min with ppoFEV1 under 30% places this patient at high risk for anatomical resection. For medically inoperable stage I NSCLC, stereotactic ablative radiotherapy is the standard of care with high local control. Lobectomy and pneumonectomy carry prohibitive risk, the latter especially. Palliative chemotherapy alone is inappropriate for localised, potentially curable disease. Observation allows progression of a proven cancer that can be treated radically with little toxicity.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old non-smoking woman, who cooks with firewood, has a resected stage IIB adenocarcinoma of the left lower lobe. Molecular testing shows an EGFR exon 19 deletion. She has completed adjuvant cisplatin-based chemotherapy. Which additional adjuvant treatment has the strongest evidence?`,
      options: [
        `Adjuvant atezolizumab for one year`,
        `Adjuvant osimertinib for 3 years`,
        `Postoperative radiotherapy to the mediastinum`,
        `Consolidation durvalumab for one year`,
        `Prophylactic cranial irradiation`,
      ],
      correctAnswer: 1,
      explanation: `The ADAURA trial showed that 3 years of adjuvant osimertinib after resection of EGFR-mutated stage IB–IIIA NSCLC markedly improved disease-free survival and improved overall survival. Patients with EGFR mutations gain little from checkpoint inhibitors such as atezolizumab or durvalumab, and durvalumab consolidation applies after chemoradiotherapy for unresectable stage III disease. Postoperative radiotherapy is not recommended for completely resected N0 or N1 disease. Prophylactic cranial irradiation is used in small cell lung cancer, not NSCLC.`,
    },
    {
      id: 'q12',
      question: `A 59-year-old man has stage IIIA NSCLC with biopsy-proven single-station N2 disease. After induction chemoradiotherapy, restaging shows mediastinal clearance, but the tumour now requires a right pneumonectomy for complete resection. Based on the Intergroup 0139 trial, what is the most appropriate recommendation?`,
      options: [
        `Proceed to right pneumonectomy, as survival is improved in all patients`,
        `Proceed to right pneumonectomy with mediastinal flap reinforcement only`,
        `Avoid pneumonectomy and complete definitive chemoradiotherapy`,
        `Perform a wedge resection of the residual tumour`,
        `Repeat induction chemotherapy until a lobectomy becomes possible`,
      ],
      correctAnswer: 2,
      explanation: `Intergroup 0139 showed no overall survival advantage for surgery after chemoradiotherapy and excess treatment-related mortality after pneumonectomy, especially right pneumonectomy; benefit appeared confined to patients who needed only a lobectomy. Completing definitive chemoradiotherapy, followed by consolidation immunotherapy where available, is the safer choice. A flap reduces fistula risk but does not remove the excess mortality. A wedge leaves residual cancer. Continued induction chemotherapy to downsize a tumour is not an evidence-based strategy.`,
    },
    {
      id: 'q13',
      question: `A 24-year-old non-smoker presents with recurrent left lower lobe pneumonia and occasional haemoptysis. Bronchoscopy shows a smooth, cherry-red polypoid mass occluding the left lower lobe bronchus. Biopsy shows a typical carcinoid. CT shows no nodal enlargement. What is the treatment of choice?`,
      options: [
        `Lung-sparing anatomical resection (for example sleeve resection) with lymph node dissection`,
        `Endobronchial laser debulking alone`,
        `Platinum and etoposide chemotherapy`,
        `Left pneumonectomy as standard`,
        `Octreotide therapy with surveillance`,
      ],
      correctAnswer: 0,
      explanation: `Surgery is the treatment of choice for bronchial carcinoid, using lung-sparing techniques such as sleeve resection or lobectomy, together with systematic lymph node dissection because nodal metastases occur. Endobronchial debulking alone is reserved for unfit patients or purely intraluminal lesions in specialist centres. Platinum and etoposide are used in small cell carcinoma, not typical carcinoid. Pneumonectomy sacrifices lung unnecessarily when a sleeve resection suffices. Octreotide is for symptomatic or metastatic neuroendocrine disease, not localised resectable tumour.`,
    },
    {
      id: 'q14',
      question: `A 61-year-old man with a 6 cm left upper lobe tumour has a moderate left pleural effusion. Thoracentesis shows malignant cells consistent with adenocarcinoma. There are no other metastases. What is his stage under the eighth edition TNM?`,
      options: [
        `IIB`,
        `IIIA`,
        `IIIB`,
        `IVA`,
        `IVB`,
      ],
      correctAnswer: 3,
      explanation: `A malignant pleural effusion is classified as M1a, and any M1a or M1b disease is stage IVA regardless of T and N. Without the effusion, a 6 cm tumour would be T3 and, if N0, stage IIB, which is why the stage IIB and IIIA options are tempting. IIIB requires N2 or N3 nodal disease without metastasis. IVB is for multiple extrathoracic metastases (M1c). Resection is not appropriate; treatment is systemic with pleural palliation such as talc pleurodesis.`,
    },
    {
      id: 'q15',
      question: `On the third day after left upper lobectomy, a 70-year-old woman develops palpitations. ECG shows atrial fibrillation with a ventricular rate of 140/min; blood pressure is 118/72 mmHg. Serum potassium is 3.1 mmol/L. What is the most appropriate first step in management?`,
      options: [
        `Immediate synchronised DC cardioversion`,
        `Start long-term warfarin and discharge`,
        `Return to theatre to exclude haemorrhage`,
        `Urgent coronary angiography`,
        `Correct potassium and magnesium and control the ventricular rate`,
      ],
      correctAnswer: 4,
      explanation: `Atrial fibrillation is common two to four days after lung resection. In a haemodynamically stable patient, correct electrolytes (potassium and magnesium), look for triggers such as sepsis or fistula, and control the rate with a beta-blocker or amiodarone, considering anticoagulation if it persists. DC cardioversion is for haemodynamic instability. Long-term warfarin without assessment is premature. There is no evidence of bleeding to justify reoperation, and coronary angiography is not indicated for postoperative AF without ischaemia.`,
    },
    {
      id: 'q16',
      question: `A 57-year-old man has a 2.5 cm central squamous cell carcinoma arising at the origin of the right upper lobe bronchus and extending 1 cm into the right main bronchus. Nodes are negative on EBUS. His ppoFEV1 for lobectomy is 55% but for pneumonectomy is 32%. What is the best operation?`,
      options: [
        `Right pneumonectomy`,
        `Right upper lobe sleeve lobectomy`,
        `Wedge resection of the tumour`,
        `Right upper lobe segmentectomy`,
        `Endobronchial debulking followed by observation`,
      ],
      correctAnswer: 1,
      explanation: `A tumour at a lobar orifice that extends into the main bronchus can be removed by sleeve lobectomy, excising a cuff of main bronchus with the lobe and re-anastomosing the airway. It gives oncological results comparable or superior to pneumonectomy with lower mortality and better preserved function, important here given his limited reserve. Pneumonectomy would leave him at high risk. Wedge resection and segmentectomy cannot clear a central tumour involving the main bronchus. Debulking alone is palliative and inappropriate for curable disease.`,
    },
    {
      id: 'q17',
      question: `A thoracic surgeon performs a right lower lobectomy for a 2.8 cm adenocarcinoma. Which nodal management meets the ESTS minimum standard?`,
      options: [
        `Removal of any visibly enlarged nodes only`,
        `Sampling of station 10 alone, as it drains the lower lobe`,
        `At least six nodes, including three mediastinal stations, always including station 7`,
        `No nodal sampling, as PET-CT was negative`,
        `Sampling of stations 5 and 6 only`,
      ],
      correctAnswer: 2,
      explanation: `The ESTS guideline recommends removing at least six nodes, three from mediastinal stations including the subcarinal station 7, and three from hilar and intrapulmonary stations. On the right, stations 2R, 4R, 7, 8 and 9 are assessed. Picking only enlarged nodes and sampling station 10 alone understage patients. A negative PET does not exclude microscopic nodal disease and does not replace pathological staging. Stations 5 and 6 are left-sided and irrelevant to a right lower lobectomy.`,
    },
    {
      id: 'q18',
      question: `A 63-year-old man with a 4 cm right lower lobe tumour and no adenopathy is planned for curative resection. His history includes a stroke 2 years ago and stable angina; creatinine is normal. He can climb two flights of stairs. What is his thoracic revised cardiac risk index (ThRCRI) and the appropriate action?`,
      options: [
        `Score 3; cardiology review and non-invasive testing before surgery`,
        `Score 1.5; proceed directly to pulmonary assessment`,
        `Score 0; no cardiac evaluation needed`,
        `Score 4.5; surgery is contraindicated`,
        `Score 2; proceed but avoid epidural analgesia`,
      ],
      correctAnswer: 0,
      explanation: `The ThRCRI gives 1.5 points each for ischaemic heart disease and cerebrovascular disease, 1 for creatinine over 2 mg/dL and 1.5 for planned pneumonectomy. This patient scores 3 for angina and stroke, above the 1.5 threshold, so cardiology review and non-invasive testing are recommended before pulmonary assessment. A score of 1.5 or 0 would ignore one or both of his risk factors. A raised score is a trigger for evaluation, not an automatic contraindication, and has no bearing on epidural use.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old heavy smoker presents with confusion and serum sodium of 118 mmol/L with low plasma osmolality and inappropriately concentrated urine. CT shows a bulky central mass with extensive mediastinal lymphadenopathy. Which histological type is most likely?`,
      options: [
        `Adenocarcinoma`,
        `Squamous cell carcinoma`,
        `Typical carcinoid`,
        `Small cell carcinoma`,
        `Large cell carcinoma`,
      ],
      correctAnswer: 3,
      explanation: `SIADH with hyponatraemia, together with a bulky central tumour and extensive mediastinal nodes in a heavy smoker, is characteristic of small cell carcinoma, which commonly produces ectopic hormones including ADH and ACTH. Squamous cell carcinoma is classically associated with hypercalcaemia from PTHrP. Adenocarcinoma is usually peripheral and associated with hypertrophic osteoarthropathy and thrombosis. Typical carcinoid is rarely associated with SIADH and seldom causes bulky adenopathy. Large cell carcinoma is linked with gynaecomastia.`,
    },
    {
      id: 'q20',
      question: `A 64-year-old woman has unresectable stage IIIB NSCLC (a T3 tumour with bulky multistation N2 disease) with good performance status and no EGFR or ALK alteration. She completes concurrent chemoradiotherapy without progression. What is the recommended next treatment where available?`,
      options: [
        `Pneumonectomy with mediastinal dissection`,
        `Observation only`,
        `Prophylactic cranial irradiation`,
        `Adjuvant osimertinib for 3 years`,
        `Consolidation durvalumab for one year`,
      ],
      correctAnswer: 4,
      explanation: `The PACIFIC trial showed that consolidation durvalumab for one year after concurrent chemoradiotherapy in unresectable stage III NSCLC without progression improved progression-free and overall survival, and it is the standard where available. Pneumonectomy is inappropriate for bulky multistation N2 disease. Observation alone forgoes a proven survival benefit. Prophylactic cranial irradiation is used in small cell lung cancer. Osimertinib is for EGFR-mutated disease, which she does not have.`,
    },
    {
      id: 'q21',
      question: `During a cervical mediastinoscopy, the surgeon wishes to sample nodes in a patient with a left upper lobe tumour. Which station cannot be reached through a standard cervical mediastinoscopy and requires an anterior mediastinotomy or VATS?`,
      options: [
        `Station 4L`,
        `Station 5`,
        `Station 7`,
        `Station 2R`,
        `Station 4R`,
      ],
      correctAnswer: 1,
      explanation: `Station 5 (subaortic, aortopulmonary window) lies lateral to the ligamentum arteriosum beneath the aortic arch and is not accessible by standard cervical mediastinoscopy. It is reached by anterior (Chamberlain) mediastinotomy, extended cervical mediastinoscopy or VATS, and is the first nodal station for left upper lobe tumours. Stations 2R, 4R, 4L and 7 lie along the trachea and carina and are routinely sampled by cervical mediastinoscopy. Stations 8 and 9 are also unreachable but are not offered here.`,
    },
    {
      id: 'q22',
      question: `A 47-year-old man presents with facial swelling, distended neck veins and dilated chest wall veins for 2 weeks. He breathes comfortably without stridor. CT shows a right paratracheal mass compressing the superior vena cava. What is the most appropriate approach?`,
      options: [
        `Start high-dose dexamethasone immediately and arrange radiotherapy`,
        `Emergency surgical bypass of the superior vena cava`,
        `Obtain a tissue diagnosis promptly before steroids, and consider stenting for relief`,
        `Start anticoagulation and review in 2 weeks`,
        `Perform emergency right pneumonectomy`,
      ],
      correctAnswer: 2,
      explanation: `SVC obstruction without airway compromise or cerebral oedema is rarely immediately life-threatening, so a tissue diagnosis should be obtained first, because steroids can make lymphoma and small cell carcinoma undiagnosable. Endovascular stenting gives fast symptom relief and does not interfere with diagnosis. Giving dexamethasone and radiotherapy before biopsy risks losing the diagnosis. Surgical bypass and pneumonectomy are inappropriate for what is usually unresectable mediastinal disease. Anticoagulation alone neither diagnoses nor relieves malignant compression.`,
    },
    {
      id: 'q23',
      question: `A 66-year-old former smoker asks about lung cancer screening. Which statement about low-dose CT screening is best supported by randomised evidence?`,
      options: [
        `Annual low-dose CT in high-risk smokers reduced lung cancer mortality by about 20% in the NLST`,
        `Annual chest radiography reduces lung cancer mortality as effectively as CT`,
        `Screening is recommended for all adults over 40 years of age regardless of smoking history`,
        `Screening has no harms apart from radiation exposure`,
        `Sputum cytology combined with CT doubles the mortality benefit`,
      ],
      correctAnswer: 0,
      explanation: `The National Lung Screening Trial showed a 20% relative reduction in lung cancer mortality with three annual low-dose CT scans compared with chest radiographs in high-risk current and former smokers, and NELSON confirmed benefit. Chest radiography screening has not reduced mortality. USPSTF criteria target adults aged 50–80 with at least 20 pack-years, not everyone over 40. Screening harms include false positives, overdiagnosis and complications of invasive work-up. Sputum cytology adds no proven mortality benefit.`,
    },
    {
      id: 'q24',
      question: `Two days after a right upper lobectomy, a 59-year-old man has a persistent large air leak, then develops haemoptysis and fever. Chest radiograph shows opacification of the right middle lobe, and bronchoscopy shows a fish-mouth, closed middle lobe bronchus. What is the most likely diagnosis?`,
      options: [
        `Bronchopleural fistula from the upper lobe stump`,
        `Post-pneumonectomy pulmonary oedema`,
        `Simple sputum retention`,
        `Torsion of the middle lobe`,
        `Chylothorax`,
      ],
      correctAnswer: 3,
      explanation: `After right upper lobectomy the middle lobe may rotate on its narrow pedicle. Torsion causes venous infarction with haemoptysis, fever and opacification, and bronchoscopy shows a twisted, fish-mouth bronchus that will not open. Urgent reoperation is needed, usually with resection. Sputum retention produces mucus plugs that can be aspirated, not a twisted orifice. A bronchopleural fistula causes air leak and effusion but not lobar infarction. Post-pneumonectomy oedema needs a pneumonectomy, and chylothorax causes milky drainage.`,
    },
    {
      id: 'q25',
      question: `A 68-year-old woman has a resected 4.5 cm adenocarcinoma with metastasis in two hilar nodes (pT2bN1). Margins are clear. EGFR and ALK testing is negative; PD-L1 is 1%. She has recovered well at 5 weeks. What is the most appropriate adjuvant treatment?`,
      options: [
        `Postoperative radiotherapy to the hilum and mediastinum`,
        `Observation only, as resection was complete`,
        `Adjuvant osimertinib for 3 years`,
        `Prophylactic cranial irradiation`,
        `Four cycles of cisplatin-based doublet chemotherapy`,
      ],
      correctAnswer: 4,
      explanation: `pT2bN1 is stage IIB. The LACE meta-analysis showed that cisplatin-based adjuvant chemotherapy improves 5-year survival by about 5% after complete resection of stage II–IIIA NSCLC, usually started within 6–8 weeks of surgery. Observation forgoes this benefit. Postoperative radiotherapy worsened survival in completely resected N0 and N1 disease. Osimertinib applies only to EGFR-mutated disease. Prophylactic cranial irradiation is a small cell lung cancer treatment. Because PD-L1 is 1%, adjuvant immunotherapy may follow chemotherapy where available.`,
    },
  ],
};

export default article;
