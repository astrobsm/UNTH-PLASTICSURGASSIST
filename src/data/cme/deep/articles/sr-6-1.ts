import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Mandible and Oral Cavity Reconstruction',
  overview: `The mandible is the only mobile bone of the facial skeleton and the foundation of the lower third of the face. It carries the lower dentition, gives attachment to the muscles of mastication, the suprahyoid muscles and the genioglossus, holds the tongue forward to keep the airway open, and defines the contour of the chin and jawline. The oral cavity that it frames is a highly specialised space for speech, mastication, swallowing, taste, salivary control and facial expression. When a tumour, a gunshot wound, an infection such as noma or osteoradionecrosis destroys part of this complex, the patient loses far more than bone: they may drool, be unable to keep food in the mouth, lose intelligible speech, aspirate, lose the ability to wear a denture, and carry a visible deformity that isolates them socially.

Mandible and oral reconstruction is therefore a functional discipline first and an aesthetic one second. The modern standard for a segmental mandibular defect, especially after cancer surgery and in a bed that will be irradiated, is a vascularised bone flap, most often the free fibula, shaped to the native arch, fixed with plates, and combined where necessary with soft tissue to replace mucosa, tongue, floor of mouth and skin. The principles that guide the surgeon are old ones: replace like with like, restore the arch and occlusion, provide a watertight separation between mouth and neck, preserve mobility of the residual tongue, and plan for dental rehabilitation from the start.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, this topic is examined at several levels: the anatomy of the mandible and the floor of mouth and the forces that displace its fragments; the classification of bony and soft tissue defects; the staging and resection principles of oral cancer and the indications for marginal versus segmental mandibulectomy; the choice of reconstruction for a given defect and patient; the anatomy and harvest of the fibula, iliac crest, scapula and radial forearm flaps; the management of complications such as plate exposure, flap failure and osteoradionecrosis; and the realities of practice where microsurgery, radiotherapy and prosthodontic services are limited.

The Nigerian context shapes the case mix. In our practice large benign odontogenic tumours, particularly neglected ameloblastomas in young adults, are a major indication for segmental mandibulectomy, alongside oral squamous cell carcinoma, gunshot and road traffic injuries, sequelae of noma in children from poor communities, jaw tumours such as Burkitt lymphoma and ossifying fibroma, and infection. Patients often present late with huge tumours, anaemia and malnutrition. This lecture covers the full pathway, from the first consultation to dental rehabilitation, with emphasis on decisions that the examiner expects you to defend.`,
  learningObjectives: [
    'Describe the surgical anatomy of the mandible, floor of mouth and tongue, and explain how muscle pull displaces mandibular segments after resection',
    'Classify mandibular and composite oral defects using the HCL, Urken and Brown systems and use the classification to plan reconstruction',
    'Apply the indications for marginal versus segmental mandibulectomy and outline the staging and resection principles of oral cavity cancer',
    'Compare the fibula, iliac crest, scapula and radial forearm osteocutaneous flaps, including anatomy, bone stock, implant suitability and donor morbidity',
    'Select soft tissue reconstruction for tongue, floor of mouth, buccal and lip defects, from local flaps to free tissue transfer',
    'Plan perioperative care, flap monitoring, dental and prosthetic rehabilitation, and recognise and manage early and late complications including osteoradionecrosis',
    'Adapt reconstruction to children, the elderly and resource-limited settings, including the role of non-vascularised bone grafts and the pectoralis major flap'
  ],
  sections: [
    {
      title: 'Definitions, Goals and Epidemiology',
      content: `**Mandibular reconstruction** is the restoration of the continuity, contour, height and function of the mandible after loss of bone, together with the soft tissues that cover and line it. **Oral reconstruction** is the restoration of the lining, bulk, mobility and sensation of the tongue, floor of mouth, buccal mucosa, gingiva, palate and lips. In practice the two are planned together because most defects are composite.

A **marginal (rim) mandibulectomy** removes the alveolar or inner cortical portion of the mandible while preserving a continuous inferior border. A **segmental mandibulectomy** removes a full-thickness segment and interrupts continuity. A **hemimandibulectomy** removes the mandible from the midline or parasymphysis to and often including the condyle. A **composite resection** removes mandible together with adjacent soft tissue, classically the "commando" operation, which combines mandibulectomy, intraoral resection and neck dissection.`,
      subsections: [
        {
          title: 'Goals of reconstruction',
          content: `The goals, in order of priority, are:

1. A safe, healed wound with a watertight separation of the oral cavity from the neck, so that saliva does not track to the great vessels and the plate.
2. A secure airway, which depends on anterior tongue support from the symphysis and genial muscles.
3. Restoration of mandibular continuity, arch form, projection and occlusion so that the remaining teeth meet and the jaw does not deviate.
4. Preservation of tongue mobility and oral competence for speech and swallowing.
5. Adequate bone height and width, and a suitable soft tissue envelope, for dental rehabilitation with implants or a denture.
6. Acceptable facial contour and symmetry.
7. Minimal donor site morbidity and a timely start of any adjuvant radiotherapy.

An elegant bony reconstruction that delays radiotherapy by months because of a breakdown has failed the cancer patient. Reliability is the first virtue of any oncological reconstruction.`
        },
        {
          title: 'Epidemiology and the case mix',
          content: `Lip and oral cavity cancer is among the commoner cancers worldwide, with roughly 380,000 new cases a year in the GLOBOCAN estimates, and the highest burden in South and South East Asia, where betel quid and smokeless tobacco chewing are prevalent. Tobacco smoking and alcohol act synergistically; other risk factors include poor oral hygiene, chronic trauma, immunosuppression and, for oropharyngeal rather than oral cavity cancer, human papillomavirus.

In Nigeria and West Africa oral squamous cell carcinoma is seen less often than in South Asia, but it typically presents at an advanced stage. Published Nigerian series consistently identify ameloblastoma as the commonest odontogenic tumour, frequently presenting as a massive expansile lesion in a young adult after years of neglect or traditional treatment. Other important indications in our setting include:

- Gunshot and blast injuries of the lower face, now frequent in conflict-affected regions.
- Road traffic and assault injuries with comminution and bone loss.
- Noma (cancrum oris), which destroys lip, cheek and jaw in malnourished children and leaves trismus and gross deformity in survivors.
- Burkitt lymphoma of the jaw in children, which is treated with chemotherapy rather than resection, and juvenile ossifying fibroma and fibro-osseous lesions.
- Chronic osteomyelitis and medication or radiation related osteonecrosis.

Precise national incidence figures for mandibular reconstruction are not available, and you should not quote invented numbers in the examination. It is enough to state the pattern: young patients with large benign tumours, older patients with advanced carcinoma, and trauma, all presenting late.`
        },
        {
          title: 'How the cause shapes the reconstruction',
          content: `The cause of the defect determines the margin of resection, the state of the recipient bed, the need for adjuvant therapy, and the urgency and type of reconstruction.

| Cause | Typical patient | Implications for reconstruction |
| --- | --- | --- |
| Oral squamous cell carcinoma | Older adult, tobacco or alcohol exposure | Composite defect, neck dissection, adjuvant radiotherapy likely; vascularised bone preferred |
| Ameloblastoma and other benign odontogenic tumours | Young adult, often massive in Nigeria | Clean, non-irradiated bed; immediate reconstruction; non-vascularised graft acceptable for short defects |
| Osteosarcoma and other sarcomas | Adolescent or young adult | Wide resection, chemotherapy timing, vascularised bone |
| Gunshot and blast injury | Young adult male | Contaminated, comminuted, soft tissue loss; staged approach with debridement first |
| Osteoradionecrosis | Previously irradiated patient | Hostile bed, vessel depletion; vascularised tissue mandatory |
| Medication related osteonecrosis | Patient on antiresorptives or antiangiogenics | Conservative care first; resection and free flap for advanced disease |
| Noma sequelae | Child or young adult survivor | Trismus, ankylosis, lip and cheek loss; staged release and flap reconstruction |
| Chronic osteomyelitis | Any age | Debridement to bleeding bone before reconstruction |`
        }
      ]
    },
    {
      title: 'Surgical Anatomy of the Mandible and Oral Cavity',
      content: `The mandible consists of a horseshoe shaped body carrying the alveolar process, and two rami that ascend to the coronoid and condylar processes. The symphysis is the midline; the parasymphysis lies between the midline and the canine; the body runs from the canine to the angle; the angle joins body to ramus. The condyle articulates with the glenoid fossa of the temporal bone through the articular disc of the temporomandibular joint.

The mandible is a tubular bone with thick cortices and relatively little medullary bone, especially at the inferior border, which is the strongest part. The dentate mandible in an adult is roughly 2.5–3.5 cm high at the body; after tooth loss the alveolar ridge resorbs and the atrophic edentulous mandible may be less than 1.5 cm high, which matters for marginal mandibulectomy and for matching flap bone height.`,
      subsections: [
        {
          title: 'Blood and nerve supply',
          content: `The inferior alveolar artery, a branch of the maxillary artery, enters the mandibular foramen on the medial ramus with the inferior alveolar nerve, runs in the mandibular canal and exits partly as the mental vessels through the mental foramen, usually below the second premolar. The periosteum, supplied by the facial artery and muscle attachments, provides a second, centripetal blood supply. In the elderly and edentulous, the endosteal supply diminishes and the bone becomes more dependent on periosteum, which explains why stripping and irradiation make the old mandible vulnerable to necrosis.

The inferior alveolar nerve supplies the lower teeth and, through the mental nerve, the lower lip and chin. Its sacrifice causes lip numbness, which predisposes to drooling and lip biting. The lingual nerve lies close to the lingual cortex at the third molar and runs in the floor of mouth, hooking under the submandibular duct; it carries general sensation and taste to the anterior two thirds of the tongue. The hypoglossal nerve supplies the intrinsic and most extrinsic tongue muscles. The marginal mandibular branch of the facial nerve runs below the lower border within or deep to the platysma, crossing superficial to the facial vessels, and must be protected in every neck incision.`
        },
        {
          title: 'Muscles and displacement of fragments',
          content: `Understanding muscle pull explains the deformity after resection and the need to maintain the position of the segments.

| Muscle group | Attachment | Effect when continuity is lost |
| --- | --- | --- |
| Masseter, medial pterygoid, temporalis | Ramus, angle, coronoid | Pull the proximal segment upward and medially, often with some rotation |
| Lateral pterygoid | Condylar neck and disc | Pulls the condyle forward and medially |
| Genioglossus, geniohyoid | Genial tubercles | Pull the anterior segment backward and downward; loss causes tongue fall and airway obstruction |
| Digastric (anterior belly), mylohyoid | Digastric fossa, mylohyoid line | Pull the anterior segment down and back |

After a lateral segmental resection without reconstruction, the remaining mandible swings toward the defect, the occlusion is lost and the chin deviates. After an unreconstructed anterior resection the chin collapses and the tongue falls back, producing the classic "Andy Gump" deformity with drooling, airway obstruction and severe disfigurement. This is why anterior defects must always be reconstructed with bone.`
        },
        {
          title: 'Floor of mouth, tongue and spaces',
          content: `The floor of mouth is the crescent of mucosa between the lower alveolus and the ventral tongue, supported by the mylohyoid diaphragm. Above the mylohyoid lie the sublingual gland, the submandibular duct, the lingual nerve and the hypoglossal nerve; below it lies the submandibular triangle. Tumours of the floor of mouth readily invade the lingual cortex of the mandible and the sublingual space and drain to level I and II nodes, often bilaterally when near the midline.

The tongue consists of intrinsic muscles, which change its shape, and extrinsic muscles (genioglossus, hyoglossus, styloglossus, palatoglossus), which change its position. The mobile anterior tongue is critical for articulation and bolus manipulation; the tongue base drives the bolus into the pharynx and protects the airway. Reconstruction of the anterior tongue aims at thin, pliable tissue that does not tether the remnant; reconstruction of the tongue base aims at bulk to contact the palate and pharyngeal wall.

The buccal mucosa, retromolar trigone and lower gingiva lie close to the mandible. Retromolar trigone tumours spread to the ramus, the pterygoid muscles and the pterygomandibular space, and early trismus suggests deep invasion.`
        }
      ]
    },
    {
      title: 'Pathology: Tumour Invasion and Ameloblastoma',
      content: `Two pathological processes dominate mandibular resection in our practice: the invasion of the mandible by oral squamous cell carcinoma, which decides between marginal and segmental resection, and the behaviour of ameloblastoma, which decides the margin needed for cure.`,
      subsections: [
        {
          title: 'How carcinoma invades the mandible',
          content: `Squamous cell carcinoma does not usually enter the mandible through the intact periosteum. Classical work by McGregor and MacDonald, and later by Brown and colleagues, showed that tumour reaches the bone at the point of soft tissue attachment and, in the dentate mandible, enters through the dental sockets and periodontal ligament. In the edentulous mandible, tumour enters through the occlusal ridge, where the cortex is deficient and pores lead to the medullary space. Once in the medulla it may spread along the inferior alveolar canal, especially in perineural disease.

Two patterns of invasion are described. The **erosive** pattern advances on a broad front with a clear interface and carries a better prognosis. The **infiltrative** pattern advances as finger like projections into medullary bone and requires wider bony margins. These concepts justify marginal mandibulectomy for tumour abutting the alveolus of an adequately high mandible, and segmental resection when there is medullary invasion.`
        },
        {
          title: 'Ameloblastoma in our practice',
          content: `Ameloblastoma is a locally aggressive benign epithelial odontogenic tumour, most often in the posterior mandible. The conventional (solid or multicystic) type infiltrates the medullary bone beyond its radiological margin, so curettage or enucleation alone gives high recurrence rates. Standard treatment is resection with a bony margin of about 1–1.5 cm beyond the radiological limit, with segmental resection when the tumour involves the full height of the bone. The unicystic type, particularly the luminal and intraluminal subtypes, may be treated more conservatively with enucleation and close follow-up, while the mural subtype behaves like the conventional type.

The Nigerian patient frequently presents with a tumour that has expanded both cortices, displaced teeth and distorted the face for years. These are young people with long life expectancy, a clean bed and no need for radiotherapy. They are ideal candidates for reconstruction that permits dental rehabilitation, whether a free fibula or, where microsurgery is not available and the defect is suitable, an immediate non-vascularised iliac crest graft.`
        }
      ]
    },
    {
      title: 'Classification of Mandibular and Oral Defects',
      content: `A classification is useful only if it predicts the reconstructive difficulty and guides the choice of flap. Three systems are examined most often. All emphasise that anterior defects crossing the canine are the most demanding, because they require a curved reconstruction that supports the tongue and lip.`,
      subsections: [
        {
          title: 'HCL classification (Jewer and Boyd)',
          content: `Described by Jewer, Boyd and colleagues in 1989 in their iliac crest series, this remains the classic system.

| Letter | Defect | Comment |
| --- | --- | --- |
| H | Lateral defect of any length including the condyle, not crossing the midline | Hemimandible type; condyle reconstruction needed |
| L | Lateral defect excluding the condyle, not including the central segment | Commonest; most forgiving |
| C | Central segment containing the four incisors and two canines | Must be reconstructed with bone |
| Combinations | LC, HC, LCL, HCL | Increasing complexity and need for multiple osteotomies |

Boyd later added lowercase soft tissue modifiers: o for no soft tissue loss, m for mucosa, s for skin, and sm for both, so that an LCm defect describes an anterolateral bony defect with intraoral mucosal loss.`
        },
        {
          title: 'Urken classification',
          content: `Urken and colleagues (1991) produced a more detailed scheme that records each bony region and the soft tissue and neurological deficits.

- Bony regions: C (condyle), R (ramus), B (body), S (symphysis, either the whole symphysis or a hemisymphysis designated SH).
- Soft tissue: mucosa of the floor of mouth, buccal and labial regions, tongue (graded by extent), skin of lip and cheek, and the soft palate.
- Neurological: sacrifice of the hypoglossal, lingual, inferior alveolar and facial nerves.

The Urken system is more cumbersome but better for research and audit, because it captures the soft tissue and nerve deficits that drive functional outcome.`
        },
        {
          title: 'Brown classification (2016)',
          content: `Brown and colleagues proposed a simple system in Lancet Oncology based on the four "corners" of the mandible: the two angles and the two canines. It correlates with the number of osteotomies and the choice of flap.

| Class | Defect | Typical reconstruction |
| --- | --- | --- |
| I | Lateral, not including the canine or the condyle | Fibula or iliac crest, often no osteotomy |
| II | Hemimandibulectomy including the ipsilateral canine, not the condyle | Fibula or iliac crest with one osteotomy |
| III | Anterior, including both canines, not the angles | Fibula with two osteotomies |
| IV | Extensive anterolateral, including both canines and one or both angles | Fibula with multiple osteotomies |

A suffix c is added when the condyle is resected (for example Ic, IIc, IVc). The strength of this system is that it is easy to remember and that each class predicts a reconstructive strategy.`
        },
        {
          title: 'Classifying the soft tissue defect',
          content: `Soft tissue defects are described by site (tongue, floor of mouth, buccal, gingiva, lip, palate, external skin), extent (for example partial, hemi, subtotal or total glossectomy), and whether they are through and through to the skin. A useful functional grouping is:

- Thin lining defects of the floor of mouth and buccal mucosa, where pliability matters most.
- Volume defects of the tongue base and total glossectomy, where bulk matters most.
- Through and through defects of cheek or lip, requiring both lining and cover.
- Defects that involve the oral commissure or lower lip, where sphincteric function must be restored.`
        }
      ]
    },
    {
      title: 'Oral Cavity Cancer: Staging and Resection Principles',
      content: `The reconstructive surgeon must understand the ablative operation because the margins, the need for neck dissection and the expectation of radiotherapy all influence reconstruction. Every patient should be discussed in a multidisciplinary tumour board that includes the head and neck surgeon, the reconstructive surgeon, the radiation and medical oncologists, the pathologist, the radiologist, the restorative dentist or prosthodontist, the speech and swallowing therapist, the dietitian and the nurse specialist.`,
      subsections: [
        {
          title: 'AJCC eighth edition T staging',
          content: `The eighth edition of the AJCC Cancer Staging Manual introduced depth of invasion (DOI) into the T category for oral cavity cancer, reflecting its strong link with nodal metastasis and survival.

| T category | Criteria |
| --- | --- |
| T1 | Tumour 2 cm or less with DOI 5 mm or less |
| T2 | Tumour 2 cm or less with DOI more than 5 mm, or tumour more than 2 cm but not more than 4 cm with DOI 10 mm or less |
| T3 | Tumour more than 2 cm but not more than 4 cm with DOI more than 10 mm, or tumour more than 4 cm with DOI 10 mm or less |
| T4a | Moderately advanced: tumour more than 4 cm with DOI more than 10 mm, or invasion of adjacent structures only, such as through the cortical bone of the mandible or maxilla, the maxillary sinus or the skin of the face |
| T4b | Very advanced: invades masticator space, pterygoid plates or skull base, or encases the internal carotid artery |

These are the definitions of the corrected (2018) eighth edition. The first printing placed every tumour over 4 cm or with DOI over 10 mm in T3; the correction moved tumours that are both over 4 cm and deeper than 10 mm into T4a, so check which version a source is using. Superficial erosion of bone or a tooth socket by a gingival primary alone is not sufficient to classify a tumour as T4a. The eighth edition also added extranodal extension (ENE) to the N category, because it is one of the strongest adverse prognostic factors.`
        },
        {
          title: 'Imaging the mandible',
          content: `- **Orthopantomogram (OPG)**: inexpensive and widely available; shows the dentition, bone height and gross erosion, but misses early cortical invasion because bone must lose a large proportion of its mineral before change is visible.
- **Contrast CT of the head and neck**: the standard first line study for cortical erosion, tumour extent and cervical nodes, with thin bone window reconstructions. Dental amalgam artefact can obscure the alveolus.
- **MRI**: more sensitive for medullary marrow invasion, perineural spread along the inferior alveolar nerve, tongue and floor of mouth extent, and DOI; it may overcall invasion because of marrow oedema.
- **CT of the chest or PET-CT**: for distant metastasis and synchronous primary tumours in advanced disease.
- **CT angiography of the legs or clinical vascular assessment**: when a fibula flap is planned.

Clinical examination remains essential: a tumour that is fixed to bone, a mobile tooth in the tumour area or numbness of the lower lip suggests mandibular involvement. Biopsy every suspicious lesion before definitive surgery, and examine under anaesthesia when pain or trismus limits assessment.`
        },
        {
          title: 'Marginal or segmental mandibulectomy',
          content: `The decision is examined frequently.

| Favours marginal mandibulectomy | Favours segmental mandibulectomy |
| --- | --- |
| Tumour abuts or is fixed to periosteum, or superficial cortical erosion only | Gross invasion of cortex into the medullary cavity |
| Adequate height of mandible, so that at least about 1 cm of basal bone remains | Atrophic edentulous mandible with insufficient height |
| Dentate or minimally resorbed mandible | Previously irradiated mandible, which may fracture after a rim resection |
| No involvement of the inferior alveolar canal | Involvement of the inferior alveolar nerve or perineural spread |
| Benign or small tumour with clear plane | Large tumour where soft tissue access requires bone removal |

Marginal mandibulectomy is usually performed as a smooth curved cut with rounded corners rather than a right angled step, because sharp corners concentrate stress and increase the risk of fracture. A rim resection in an irradiated atrophic mandible is a recipe for pathological fracture and osteoradionecrosis.`
        },
        {
          title: 'Margins and the neck',
          content: `For oral squamous cell carcinoma the surgeon aims for a clinical margin of about 1 cm in soft tissue, which after specimen shrinkage typically yields a histological margin of 5 mm or more. A histological margin under 1 mm is generally regarded as involved, and 1–5 mm as close; definitions vary between guidelines. Frozen section of the tumour bed may guide re-resection, but re-excision of a positive margin after reconstruction rarely restores the prognosis of an initially clear resection. Margin planning must be done before the reconstruction team inset the flap.

The neck: for the clinically node negative neck in early oral cancer, the randomised trial of D'Cruz and colleagues (NEJM 2015) showed better overall survival with elective neck dissection than with watchful waiting and therapeutic dissection on relapse. Elective selective neck dissection of levels I–III, extended to IV for oral tongue in some protocols, is now standard for most tumours apart from the thinnest; many guidelines use a DOI of about 3–4 mm as a threshold, and sentinel node biopsy is an alternative in experienced centres. The neck dissection also exposes the recipient vessels for free flap anastomosis.`
        },
        {
          title: 'Adjuvant therapy',
          content: `Postoperative radiotherapy is recommended for advanced primary tumours (T3–T4), multiple nodes or a node over 3 cm, perineural or lymphovascular invasion, and close margins. Two landmark randomised trials published in 2004 (Bernier and colleagues for the EORTC, and Cooper and colleagues for the RTOG) showed that adding concurrent cisplatin to postoperative radiotherapy improved locoregional control in high risk patients, and a pooled analysis identified positive margins and extranodal extension as the factors where chemoradiotherapy clearly benefits. The regimen used was cisplatin 100 mg/m² intravenously on days 1, 22 and 43 of radiotherapy; weekly schedules are also used in practice, and guidelines differ on the preferred schedule.

Radiotherapy should ideally begin within about six weeks of surgery. The reconstruction must therefore heal quickly and reliably. Delays caused by fistula, flap loss or plate exposure measurably harm oncological outcome. This is a central argument for vascularised tissue in cancer reconstruction.`
        }
      ]
    },
    {
      title: 'Preoperative Assessment and Planning',
      content: `Reconstruction is planned at the same time as the resection, not afterwards. The plan should answer five questions: what will be removed (bone, mucosa, tongue, skin, nerves), what will the bed be like (irradiated, infected, vessel depleted), what does the patient need (survival, function, appearance, dentition), what can the patient tolerate (comorbidity, frailty, nutrition), and what can the team and hospital deliver (microsurgery, intensive care, blood, follow-up).`,
      subsections: [
        {
          title: 'Patient assessment',
          content: `- **General fitness**: cardiovascular and respiratory disease, diabetes, smoking and alcohol use (risk of withdrawal), renal function. Age alone is not a contraindication to free tissue transfer; physiological status and frailty matter more.
- **Nutrition**: weight loss, albumin and anaemia are common in our patients with large tumours. Preoperative nutritional support by nasogastric tube or oral supplements, and correction of anaemia, reduce wound complications. Consider a gastrostomy if prolonged dysphagia is expected.
- **Airway**: large tumours, trismus and bulky floor of mouth disease may make intubation difficult. Plan with the anaesthetist; awake fibreoptic intubation or tracheostomy under local anaesthesia may be needed.
- **Dental assessment**: dental extraction of teeth with poor prognosis in the field of radiotherapy should be done before or at the time of surgery, to reduce later osteoradionecrosis risk. Record the occlusion and take impressions if a prosthesis is planned.
- **Donor site assessment**: palpate dorsalis pedis and posterior tibial pulses, check for venous disease, previous fractures or surgery of the leg, and assess the forearm (Allen test), hip and scapula as alternatives.`
        },
        {
          title: 'Assessing the leg for a fibula flap',
          content: `The peroneal artery is usually a branch of the tibioperoneal trunk. In a minority of limbs it is dominant and supplies the foot because the anterior or posterior tibial artery is hypoplastic (peronea arteria magna). Harvesting the fibula in such a limb risks ischaemia of the foot. Peripheral vascular disease in smokers and diabetics may also make the leg unsuitable.

When pulses are normal and there is no history of trauma or vascular disease, many surgeons proceed on clinical examination with Doppler. When pulses are weak, the patient is elderly, diabetic or a heavy smoker, or there has been leg trauma, CT angiography, MR angiography or conventional angiography is indicated. CT angiography also allows mapping of skin perforators and provides the data for virtual surgical planning.`
        },
        {
          title: 'Virtual surgical planning',
          content: `Virtual surgical planning (VSP) uses fine cut CT of the facial skeleton and the donor bone to plan the resection, the osteotomies and the plate position on a computer. Three dimensional printed cutting guides are then made for the mandible and the fibula, and a pre-bent or patient specific plate may be manufactured.

Benefits include accurate reproduction of arch form, shorter ischaemia time, better bone contact, improved positioning for dental implants and the ability to restore the original contour when the tumour has distorted the mandible, by mirroring the normal side. Limitations are cost, the time needed for planning and manufacture, and inflexibility if the resection margins change at operation.

Where VSP is unavailable, the same aims can be achieved by bending a reconstruction plate to the native mandible before resection (if the tumour does not distort the outer cortex), by using a stereolithographic model printed locally, or by making templates from the resected specimen. Applying the plate and drilling the screw holes before the osteotomy preserves the condyle position and occlusion.`
        }
      ]
    },
    {
      title: 'Reconstructive Options and Selection',
      content: `The reconstructive ladder for the mandible ranges from no reconstruction to a composite free flap. The choice depends on the site and length of the defect, the soft tissue loss, the bed and the patient.

| Option | Indications | Limitations |
| --- | --- | --- |
| No bony reconstruction, soft tissue closure only | Small posterior lateral defects in frail or palliative patients | Deviation, malocclusion; never for anterior defects |
| Reconstruction plate with soft tissue flap | Lateral defects in poor candidates, palliative surgery | Plate exposure and fracture common, especially anteriorly and after radiotherapy |
| Non-vascularised bone graft (iliac crest, rib) | Defects up to about 6 cm, good soft tissue, no radiotherapy, benign disease or trauma | Resorption, infection and failure in irradiated or contaminated beds |
| Pedicled osteomyocutaneous flaps (pectoralis major with rib, trapezius with scapular spine) | Historical or salvage | Unreliable bone blood supply, poor shape |
| Vascularised free bone flap | Standard for most segmental defects, anterior defects, irradiated beds, long defects | Requires microsurgical skill and resources |`,
      subsections: [
        {
          title: 'The 6 cm rule for non-vascularised grafts',
          content: `Pogrel and colleagues (1997) compared vascularised and non-vascularised bone in mandibular continuity defects and found that the failure rate of non-vascularised grafts rose steeply with defect length beyond about 6 cm and with radiotherapy, whereas vascularised bone succeeded regardless of length. Foster and colleagues (1999), from the same group, showed that primary bony union and endosseous implant success were both better with vascularised bone. This underpins the common teaching that non-vascularised bone is reserved for short defects in well vascularised, non-irradiated beds with adequate soft tissue cover, and that it should not be used in a bed that has been or will be irradiated.

Non-vascularised grafts heal by creeping substitution; they depend entirely on the bed for revascularisation and are vulnerable to salivary contamination. They need rigid fixation, ideally a watertight mucosal closure, and should be placed through an extraoral approach where possible to avoid contamination.`
        },
        {
          title: 'Choosing a free bone flap',
          content: `| Feature | Fibula | Iliac crest (DCIA) | Scapula | Radial forearm osteocutaneous |
| --- | --- | --- | --- | --- |
| Bone length | Up to about 22–25 cm | Up to about 14–16 cm | Up to about 10–14 cm (lateral border) | About 10–12 cm |
| Bone quality | Bicortical, tubular, good for implants | Thick, curved, excellent height for implants | Thin, moderate for implants | Thin unicortical segment, limited for implants |
| Osteotomies | Many, segmental supply | Limited | Limited | Limited |
| Pedicle length | Long, can be lengthened by discarding proximal bone | Short to moderate | Long (with thoracodorsal system) | Long |
| Skin paddle | Thin, reliable with septocutaneous perforators | Bulky, less reliable; internal oblique for lining | Large, independent paddles possible | Thin, pliable, excellent for lining |
| Donor morbidity | Ankle and toe problems, graft loss | Hernia, gait disturbance, thigh numbness | Shoulder weakness; positioning | Radius fracture, tendon exposure |
| Two team approach | Yes | Yes | Difficult (lateral position) | Yes |

The fibula is the workhorse because it provides the longest, most reliably vascularised, multi-segment bone with a two team approach. The iliac crest is excellent for lateral and hemimandible defects in a dentate patient, because its natural curve and height suit implants. The scapula suits the elderly with peripheral vascular disease and those needing large or multiple soft tissue components. The radial forearm osteocutaneous flap is used for short defects with a dominant lining need, usually in older patients.`
        },
        {
          title: 'An algorithm by defect',
          content: `1. Identify the bony defect by class: lateral, hemimandible with or without condyle, anterior, or extensive.
2. Anterior defects (C, Brown class III and IV) always need bone, almost always a vascularised flap, usually a fibula with two or more osteotomies.
3. Lateral defects in a healthy patient need bone: fibula or iliac crest in cancer or irradiated beds; a non-vascularised graft is acceptable if under about 6 cm in a clean bed.
4. Lateral defects in frail or palliative patients may be managed with soft tissue alone or a plate and a robust soft tissue flap, accepting some deviation.
5. Assess the soft tissue component: small lining defects can be covered by the fibula skin paddle; large or separate lining and skin defects may need a chimeric flap, a second free flap, or a pedicled flap such as pectoralis major.
6. Choose fixation and plan dental rehabilitation at the same time.
7. If the condyle is resected, decide how the new condyle will articulate with the glenoid fossa.`
        }
      ]
    },
    {
      title: 'The Free Fibula Osteocutaneous Flap',
      content: `First described for mandibular reconstruction by Hidalgo in 1989, the fibula flap transformed oromandibular reconstruction. It is the flap that every candidate must be able to describe in detail, from anatomy to closure of the donor site.`,
      subsections: [
        {
          title: 'Anatomy',
          content: `The fibula is a long, straight, tricortical bone that carries little weight; most load is borne by the tibia. The **peroneal artery**, with two venae comitantes, arises from the tibioperoneal trunk a few centimetres below the origin of the anterior tibial artery, runs between tibialis posterior and flexor hallucis longus and close to the posterior medial surface of the fibula, and supplies the bone through a nutrient artery entering near the middle third (endosteal supply) and through segmental periosteal branches. Because of these segmental branches the fibula can be osteotomised into several segments, each surviving on its periosteal supply, provided the periosteum is not stripped.

The skin paddle is supplied by septocutaneous perforators in the posterior crural septum, between the lateral (peroneal) and posterior compartments, and by musculocutaneous perforators through soleus and flexor hallucis longus. Perforators are most numerous in the junction of the middle and distal thirds, so the skin paddle is centred there over the posterior border of the fibula.

At least about 6 cm of distal fibula is preserved to maintain ankle stability, and the proximal 4–6 cm is preserved to protect the common peroneal nerve, which winds around the fibular neck. Up to about 22–25 cm of bone is available in an adult.`
        },
        {
          title: 'Harvest technique',
          content: `1. Mark the fibular head, the lateral malleolus, the posterior border of the fibula and the line of the posterior crural septum. Locate perforators with a handheld Doppler and centre the skin paddle on them.
2. Exsanguinate and inflate a thigh tourniquet, if not contraindicated.
3. Incise the anterior border of the skin paddle and dissect subfascially toward the septum, identifying the perforators.
4. Release the peroneus longus and brevis from the fibula, leaving a thin cuff of muscle to protect the periosteum, and enter the anterior compartment by incising the anterior intermuscular septum.
5. Divide the interosseous membrane along the fibula, protecting the anterior tibial vessels and the deep peroneal nerve.
6. Perform the proximal and distal osteotomies with a saw, protecting the vessels with a malleable retractor.
7. Rotate the fibula laterally and dissect the peroneal vessels from the tibialis posterior and flexor hallucis longus, including a cuff of flexor hallucis longus or soleus if extra bulk or a reliable musculocutaneous perforator is needed.
8. Complete the posterior skin incision and divide the pedicle proximally once the recipient site is ready.

Shaping can be done on the leg while the flap is perfused, which shortens ischaemia time, and is guided by cutting guides when VSP is used. Each segment should be at least about 2–2.5 cm long to retain periosteal perfusion and allow two screws per segment.`
        },
        {
          title: 'Insetting and fixation',
          content: `The fibula is placed with its lateral surface facing outward or inward depending on the side and pedicle direction, and the skin paddle is passed into the mouth to line the floor or gingiva. The pedicle is directed toward the chosen recipient vessels without kinking or tension. Fixation options include a single 2.4 mm locking reconstruction plate, or several miniplates on each segment. Reconstruction plates provide strength and are simple to apply; miniplates allow fine adjustment and may have fewer exposure problems in some series. Both are acceptable when applied with good bone contact and stable occlusion.

The fibula is only about 1.5 cm high, while the dentate mandible is roughly twice that. To improve dental rehabilitation the fibula can be positioned high, at the level of the alveolar ridge rather than the inferior border, or used as a "double barrel" with two stacked segments, at the cost of contour of the lower border. A distraction osteogenesis or secondary bone graft can also add height.`
        },
        {
          title: 'Donor site closure and morbidity',
          content: `Skin paddles up to about 4 cm wide can often be closed directly; wider paddles need a split thickness skin graft, which may fail over exposed flexor hallucis longus or peroneal tendons. A negative pressure dressing helps graft take. Monitor for compartment syndrome if closure is tight.

Donor morbidity includes:
- Wound breakdown and skin graft loss, the commonest problem.
- Flexor hallucis longus contracture producing a claw great toe, reduced by releasing or adjusting the muscle and early mobilisation.
- Ankle instability or pain if too little distal fibula is left; in children, progressive valgus deformity of the ankle.
- Injury to the common or superficial peroneal nerve.
- Reduced ankle range and gait changes, which usually improve with physiotherapy.

Most patients walk unaided within weeks. Elevate the leg, splint the ankle at neutral for the first few days, and mobilise with a physiotherapist.`
        }
      ]
    },
    {
      title: 'Other Bone Flaps and Bone Grafts',
      content: `Every reconstructive surgeon needs alternatives to the fibula, for patients with unsuitable legs, for specific defects, and for salvage when a first flap has failed.`,
      subsections: [
        {
          title: 'Deep circumflex iliac artery flap',
          content: `The iliac crest flap based on the deep circumflex iliac artery and vein, popularised by Taylor and colleagues, provides thick corticocancellous bone with a natural curvature that resembles a hemimandible, with the anterior superior iliac spine shaped to the angle. It offers the best bone height of all donor sites for osseointegrated implants. The internal oblique muscle, supplied by the ascending branch of the DCIA, can be harvested as a thin muscle flap to line the floor of mouth and mucosalises in the mouth.

Disadvantages include a bulky, less reliable skin paddle, a short pedicle with small veins, and donor morbidity: abdominal wall hernia or bulge (reduced by meticulous layered repair of transversalis, internal oblique and external oblique), pain and gait disturbance, injury to the lateral femoral cutaneous nerve with thigh numbness, and contour deformity of the hip.`
        },
        {
          title: 'Scapular and parascapular flaps',
          content: `The lateral border of the scapula can be harvested on the circumflex scapular artery, a branch of the subscapular artery, with transverse (scapular) and vertical (parascapular) skin paddles that can be positioned independently. The scapular tip can be harvested on the angular branch of the thoracodorsal artery, which gives a long pedicle and a bone shape suited to the angle and posterior mandible or the palate. Combining the latissimus dorsi, serratus anterior and scapular components on the subscapular system creates a large chimeric flap for massive composite defects.

The subscapular system is rarely affected by atherosclerosis, which makes it valuable in elderly patients with peripheral vascular disease. The bone is thinner and less ideal for implants, and the patient must be turned to the lateral position for harvest, which prevents a simultaneous two team approach and lengthens the operation. Shoulder weakness and stiffness are usually mild with physiotherapy.`
        },
        {
          title: 'Radial forearm osteocutaneous flap',
          content: `A segment of the radius, between the insertion of pronator teres and the brachioradialis tendon, can be harvested with the thin skin of the radial forearm flap. No more than about 40 percent of the cross section of the radius should be taken, and prophylactic plating of the radius substantially reduces the risk of fracture, which was a serious complication in early series. The bone is thin and of limited value for implants; the strength of the flap lies in its pliable skin for complex lining defects of the floor of mouth and buccal region with a short bony gap.`
        },
        {
          title: 'Non-vascularised iliac crest and rib grafts',
          content: `Non-vascularised anterior or posterior iliac crest grafts remain useful, particularly in resource-limited settings and for benign disease and trauma. Corticocancellous blocks can be shaped to a lateral defect, fixed with a reconstruction plate, and closed with a watertight mucosal repair. Particulate cancellous bone and marrow can be packed into a titanium mesh tray. The posterior iliac crest yields more bone with less pain on walking, but requires the patient to be turned.

Costochondral grafts are used for condylar reconstruction in children because the cartilage cap has growth potential, although growth is unpredictable and may be excessive or deficient. Results of non-vascularised grafts are best when the defect is short, the bed is healthy and well vascularised, there is no radiotherapy, the mucosa is closed without tension, and the fragments are rigidly fixed.`
        }
      ]
    },
    {
      title: 'Soft Tissue Reconstruction of the Oral Cavity',
      content: `Soft tissue reconstruction aims to provide lining, restore volume where needed, keep the residual tongue mobile, and seal the mouth from the neck. The choice depends on the size and site of the defect, the need for bulk versus pliability, and the availability of microsurgery.

| Defect | First choices | Alternatives |
| --- | --- | --- |
| Small floor of mouth or ventral tongue | Primary closure, healing by secondary intention, skin graft, FAMM or nasolabial flap | Submental island flap if neck nodes are clear |
| Hemiglossectomy | Radial forearm free flap | ALT (thin), submental island flap, pectoralis major |
| Subtotal or total glossectomy | ALT, rectus abdominis or latissimus free flap with bulk | Pectoralis major myocutaneous flap |
| Buccal mucosa | Radial forearm free flap, buccal fat pad for small defects | Nasolabial, platysma, temporalis |
| Through and through cheek | Folded radial forearm, ALT or two paddle flap | Pectoralis major with deltopectoral flap |
| Composite mandible with large lining loss | Fibula with skin paddle plus second flap, or chimeric scapular flap | Fibula plus pectoralis major |`,
      subsections: [
        {
          title: 'Local and regional flaps',
          content: `- **Facial artery musculomucosal (FAMM) flap**: an axial flap of buccal mucosa and buccinator on the facial artery, useful for small defects of the floor of mouth, alveolus and palate; it is unreliable if the facial artery has been ligated in the neck.
- **Nasolabial flap**: inferiorly based on facial artery perforators and tunnelled into the mouth for anterior floor of mouth defects; it may need a second stage to divide the pedicle and can carry hair in men.
- **Buccal fat pad**: a reliable pedicled fat flap for small buccal and retromolar defects that mucosalises in a few weeks.
- **Submental island flap**: based on the submental branch of the facial artery, thin and with a good colour match; it should be used with caution in oral cancer because level IA nodes lie in the flap territory.
- **Temporalis muscle flap**: for retromolar, palatal and lateral oropharyngeal defects; it leaves a temporal hollow.`
        },
        {
          title: 'Pectoralis major myocutaneous flap',
          content: `Described by Ariyan in 1979, the pectoralis major myocutaneous flap is based on the pectoral branch of the thoracoacromial artery, with contributions from the lateral thoracic artery and internal mammary perforators. It is robust, quick to raise, provides bulk and muscle that covers the great vessels and a reconstruction plate, and is within the reach of most general plastic and head and neck surgeons. In Nigeria and much of West Africa it remains a workhorse for advanced oral cancer, salvage after free flap loss, and patients who cannot have a free flap.

Its limitations include bulk, especially in obese patients and women with large breasts; tethering of the residual tongue; gravitational pull on the inset that may cause dehiscence at the upper margin; limited reach above the level of the zygoma; and partial necrosis of the skin paddle when it is placed over the rectus sheath rather than the muscle. It provides no vascularised bone of reliable quality. The deltopectoral flap of Bakamjian (1965), based on the internal mammary perforators of the second and third (sometimes fourth) intercostal spaces, is useful for external neck and lower facial skin and is often combined with pectoralis major for through and through defects.`
        },
        {
          title: 'Free soft tissue flaps',
          content: `The **radial forearm free flap** is thin, pliable, reliable, has a long pedicle of good calibre and can be made sensate by including the lateral or medial antebrachial cutaneous nerve and coapting it to the lingual nerve. It is the classic flap for hemiglossectomy and floor of mouth reconstruction. Its drawbacks are a visible forearm donor site, possible tendon exposure under a skin graft, and sacrifice of a major artery to the hand; confirm a normal Allen test before harvest.

The **anterolateral thigh (ALT) flap**, based on perforators of the descending branch of the lateral circumflex femoral artery, offers a large skin paddle with a long pedicle and a concealed donor site that is often closed directly. It can be thinned, made chimeric with vastus lateralis muscle, or harvested with fascia lata. In thin patients it is suitable for hemiglossectomy; in heavier patients its bulk suits subtotal and total glossectomy.

The **rectus abdominis** and **latissimus dorsi** flaps provide reliable bulk for total glossectomy and large skull base and orbit defects. For total glossectomy the goal is a convex neotongue that contacts the palate, and many surgeons add laryngeal suspension to reduce aspiration.`
        },
        {
          title: 'Lip and commissure',
          content: `Lip defects up to about a third of the lower lip can usually be closed directly with a wedge or W excision. Defects of a third to two thirds may be reconstructed with an Abbe or Estlander cross lip flap, or a Karapandzic flap, which preserves the neurovascular supply to the orbicularis oris and maintains sensation and sphincter function at the price of microstomia. Larger defects need Bernard Burow or Webster type cheek advancement, or a free radial forearm flap with a palmaris longus sling to support the lip. Restoring a competent lower lip is critical to prevent drooling after mandibular resection.`
        }
      ]
    },
    {
      title: 'Special Defects: Condyle, Gunshot Injury and Osteoradionecrosis',
      content: `Some situations require specific principles beyond the routine composite resection.`,
      subsections: [
        {
          title: 'Condyle and ramus reconstruction',
          content: `When the condyle is resected for tumour, options include placing the rounded distal end of the fibula directly into the glenoid fossa, preserving the articular disc where oncologically safe, with the fibula slightly shorter than the original ramus to avoid pressure on the fossa. The condyle can be reattached as a free graft to the fibula end in benign disease when it is not involved by tumour, although resorption is a risk. Alloplastic condylar heads attached to reconstruction plates have been associated with erosion into the middle cranial fossa and are best avoided, particularly when radiotherapy is planned. Total joint prostheses are an option in selected non-irradiated patients. Early mobilisation with jaw exercises prevents ankylosis.`
        },
        {
          title: 'Gunshot and blast injuries',
          content: `Ballistic injuries of the mandible combine comminution, bone loss, soft tissue destruction, contamination and often associated airway and vascular injury. Priorities follow advanced trauma life support principles, with early definitive airway control, usually a tracheostomy, and control of bleeding.

Management is often staged:
1. Debridement of non-viable tissue while preserving every viable bone fragment and soft tissue attachment.
2. Stabilisation of the remaining segments with a reconstruction plate or an external fixator to maintain the space and occlusion.
3. Soft tissue closure, which may need a local or regional flap or free flap.
4. Delayed bone reconstruction once the wound is clean, with a vascularised or non-vascularised graft depending on the defect and bed.

Primary free tissue transfer within the first few days is advocated by some centres for high energy injuries in stable patients, because it restores form early and reduces contracture. Either approach is defensible if the principles of debridement, stability and well vascularised cover are respected.`
        },
        {
          title: 'Osteoradionecrosis',
          content: `Osteoradionecrosis (ORN) is irradiated bone that becomes devitalised and exposed through overlying skin or mucosa and fails to heal over a period of about three months, without residual tumour. The mandible is far more affected than the maxilla because of its dense bone and limited blood supply. Marx described the "three H" concept: hypoxic, hypocellular and hypovascular tissue. Later work emphasised radiation induced fibrosis as a key mechanism. Risk factors include high radiation dose to bone, dental extraction after radiotherapy, poor oral hygiene, smoking, alcohol and surgery to the irradiated mandible.

The Notani classification is commonly used for staging:

| Grade | Extent |
| --- | --- |
| I | ORN confined to the alveolar bone |
| II | ORN limited to the alveolar bone and mandible above the inferior alveolar canal |
| III | ORN extending below the inferior alveolar canal, or with skin fistula or pathological fracture |

Management begins with prevention: dental assessment and extraction of unsalvageable teeth before radiotherapy, fluoride, and careful hygiene. Early disease is treated with saline irrigation, antiseptic mouthwash, antibiotics for acute infection, removal of sequestra and smoking cessation. Pentoxifylline with tocopherol, with or without clodronate, is used in some centres for established disease, but evidence remains limited. Hyperbaric oxygen is controversial; the HOPON randomised trial (Shaw and colleagues, 2019) did not show a clinically meaningful benefit of hyperbaric oxygen for preventing ORN after dental extraction in irradiated patients, and its use varies between guidelines. Advanced ORN with pathological fracture, orocutaneous fistula or intractable pain requires resection to bleeding bone and reconstruction with vascularised tissue, usually a fibula, often with vein grafts or contralateral recipient vessels because the neck is scarred and vessel depleted.`
        }
      ]
    },
    {
      title: 'Perioperative Care, Monitoring and Complications',
      content: `Major oromandibular reconstruction is a long operation in a frail, often malnourished patient. Attention to detail before, during and after the operation determines outcome as much as the choice of flap.`,
      subsections: [
        {
          title: 'Intraoperative principles',
          content: `- Two teams work simultaneously where possible: the ablative team and the flap harvest team.
- Apply the reconstruction plate or mark the bone before resection to preserve occlusion and condylar position; maxillomandibular fixation can be used briefly to hold occlusion while the plate is applied.
- Choose recipient vessels early. The facial artery, superior thyroid artery and lingual artery are the commonest arterial choices; the facial vein, the common facial vein, branches of the internal jugular vein, or end to side anastomosis to the internal jugular vein are common venous options. In the vessel depleted neck, the transverse cervical vessels, the superficial temporal vessels, the contralateral neck, or a cephalic vein transposition can be used.
- Close the intraoral mucosa watertight over the bone and plate, and close the neck in layers over suction drains.
- Antibiotic prophylaxis for clean contaminated head and neck surgery is commonly given for no more than 24 hours, for example intravenous co-amoxiclav, or cefuroxime with metronidazole; local protocols differ, and prolonged courses do not reduce infection.
- Tracheostomy is commonly performed for extensive or bilateral resections and bulky reconstructions; selected smaller resections can be managed with delayed extubation.`
        },
        {
          title: 'Postoperative monitoring and care',
          content: `Free flaps are monitored clinically by colour, capillary refill, temperature, turgor and bleeding on pin prick, supplemented by handheld or implantable Doppler, every hour for the first 24 hours and then less frequently. Intraoral skin paddles can be difficult to see; a small external monitoring paddle or an implantable Doppler is helpful for buried flaps.

Venous thrombosis is the commonest cause of flap compromise and presents with congestion, rapid capillary refill and dark bleeding; arterial thrombosis presents with pallor, coolness and absent bleeding. Most thromboses occur within the first 48–72 hours. A compromised flap is an emergency: prompt return to theatre for exploration, thrombectomy and revision of the anastomosis salvages a substantial proportion of flaps, and the chance of salvage falls with delay.

Other elements of care include avoidance of tight tracheostomy ties around the neck, head position that prevents pedicle compression, maintenance of normothermia and adequate perfusion, mechanical and pharmacological thromboprophylaxis according to local protocol, early enteral nutrition by nasogastric tube, chlorhexidine mouthwash and oral care, alcohol withdrawal prophylaxis when indicated, and early involvement of speech and swallowing therapists.`
        },
        {
          title: 'Complications at a glance',
          content: `Complications may be early or late, at the recipient or donor site, and the examiner expects a structured approach.

| Complication | Timing | Management |
| --- | --- | --- |
| Haematoma | Hours | Return to theatre, evacuate, control bleeding; check the pedicle |
| Flap venous or arterial thrombosis | First 72 hours mostly | Urgent exploration and revision; thrombolysis or leech therapy as adjuncts in selected cases |
| Total flap loss | Days | Debride; salvage with a second free flap or pectoralis major; maintain the bony gap with a plate |
| Orocutaneous fistula | First two weeks | Nutrition, drainage, pressure dressing; small fistulae close; persistent ones need flap closure |
| Wound infection | First two weeks | Drain collections, culture guided antibiotics |
| Plate exposure (intraoral or extraoral) | Weeks to years | Soft tissue flap cover; plate removal if loose or infected once bone union is secure |
| Plate fracture | Months to years | Usually from absent bone support; replace with vascularised bone |
| Nonunion or malunion | Months | Revision with grafting, refixation |
| Osteoradionecrosis of native or flap bone | Months to years | As for ORN; resection and vascularised reconstruction for advanced disease |
| Trismus | Weeks to months | Early jaw exercises, devices, release in selected cases |`
        },
        {
          title: 'Plate exposure and failure',
          content: `Plate exposure is the classic late complication of reconstruction with a plate and soft tissue alone. It is far commoner after anterior reconstruction, when radiotherapy is given, and when the soft tissue cover is thin. An exposed plate in a lateral defect may be managed conservatively for a time in a palliative patient, but definitive management usually requires removal of the plate and reconstruction with vascularised bone, or at least robust vascularised soft tissue cover. When the plate is exposed over a healed fibula, the plate can often simply be removed because the bone has united.`
        },
        {
          title: 'Functional complications',
          content: `- **Drooling and oral incompetence**: from lip numbness, lower lip loss or commissure distortion; address with lip support, sling procedures or revision.
- **Dysphagia and aspiration**: especially after tongue base and total glossectomy; managed by speech and swallowing therapy, positioning, texture modification and sometimes gastrostomy or laryngeal suspension.
- **Speech impairment**: depends on residual tongue mobility; avoid tethering the tongue with bulky or short flaps.
- **Malocclusion and deviation**: prevented by accurate plate positioning and preservation of condylar position.
- **Poor contour or bulky intraoral paddle**: managed with secondary debulking, vestibuloplasty and replacing the paddle with a skin graft or mucosa to allow a denture or implant prosthesis.`
        }
      ]
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Children, the elderly and pregnant women each require adjustments, and practice in low resource settings demands a pragmatic but principled approach.`,
      subsections: [
        {
          title: 'Children',
          content: `Indications in children include benign tumours (ameloblastoma, ossifying fibroma, giant cell lesions), sarcomas, trauma, noma and congenital hypoplasia such as hemifacial microsomia (graded by the Pruzansky classification, later modified by Kaban). The growing mandible and the developing dentition must be respected: avoid damaging tooth buds where possible and expect growth discrepancies.

The fibula free flap is safe in children and its vessels are relatively large for their age. Preserve at least about 6 cm of distal fibula, and consider a tibiofibular syndesmotic screw or fixation in young children to prevent progressive ankle valgus, with orthopaedic follow-up until growth is complete. Costochondral grafts for condylar reconstruction retain growth potential but grow unpredictably. Burkitt lymphoma of the jaw responds to chemotherapy and must not be resected; biopsy any rapidly growing jaw mass in a child before planning resection. Noma survivors need nutritional rehabilitation, release of trismus and ankylosis, and staged reconstruction with local flaps or free tissue transfer, ideally in experienced centres.`
        },
        {
          title: 'The elderly',
          content: `Age is not a contraindication to free tissue transfer; flap success in elderly patients is comparable to younger patients, but medical complications such as pneumonia, delirium, cardiac events and alcohol withdrawal are commoner. Comprehensive geriatric assessment and attention to frailty help identify patients at risk. Atherosclerosis of the leg vessels more often rules out the fibula; the scapula and subscapular system are good alternatives. Shorter operations, a single flap and early mobilisation reduce risk. For the frail elderly with a lateral defect, a soft tissue flap alone or a plate with soft tissue may be a reasonable choice that accepts some deviation in exchange for safety.`
        },
        {
          title: 'Pregnancy',
          content: `Oral cancer in pregnancy is uncommon, and benign lesions such as pregnancy epulis (pyogenic granuloma) are far more frequent and often regress after delivery. Elective reconstruction is deferred until after delivery. When a malignant or aggressive tumour is diagnosed, management is individualised with the obstetric team: surgery is safest in the second trimester, the patient is positioned with left lateral tilt in the later stages, imaging uses MRI without gadolinium and shielded plain films where possible, thromboprophylaxis is important, and radiotherapy and chemotherapy are usually delayed until after delivery. Long free flap operations are feasible but the risks to mother and fetus must be discussed openly.`
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Many hospitals in West Africa do not have reliable microsurgical instruments, operating microscopes, intensive care beds, blood banks, radiotherapy or prosthodontic services. Principles do not change, but the means do.

- Refer patients early to a centre that can offer the full pathway where possible, rather than performing a compromised resection locally.
- For benign tumours and trauma in non-irradiated beds, an immediate non-vascularised iliac crest graft fixed with a reconstruction plate and closed watertight gives good results for lateral defects up to about 6 cm, and some centres report success beyond that with careful selection.
- The pectoralis major myocutaneous flap, combined with a reconstruction plate for lateral defects, is a reliable option for oral cancer when free flaps are unavailable, recognising the risk of plate exposure, especially anteriorly and after radiotherapy.
- When the anterior arch must be resected without microsurgical capacity, a plate with a robust pedicled flap is a temporising option, but the patient should be offered later vascularised reconstruction.
- Avoid bridging defects with Kirschner wires or Steinmann pins as definitive treatment; they migrate and extrude.
- Loupe magnification is adequate for experienced microsurgeons to perform anastomoses of the commonly used vessels when a microscope is unavailable.
- Long waits for radiotherapy are common; a reconstruction that heals without complication avoids adding to the delay.
- Train and retain a multidisciplinary team, including nurses skilled in flap monitoring and tracheostomy care, and maintain an outcome audit.`
        }
      ]
    },
    {
      title: 'Rehabilitation, Outcomes and Prognosis',
      content: `Restoration of chewing is often the final step that returns a patient to normal eating and social life. It must be planned at the outset with a prosthodontist, because the position of the bone, the thickness of the soft tissue over it and the depth of the sulcus decide whether a prosthesis is possible.`,
      subsections: [
        {
          title: 'Osseointegrated implants',
          content: `Fibula and iliac crest provide bicortical or thick bone suitable for osseointegrated implants; scapula and radius are less suitable. Implants can be placed primarily, at the time of reconstruction, or secondarily after healing, typically some months later.

| Primary implant placement | Secondary implant placement |
| --- | --- |
| Fewer operations and earlier rehabilitation | Allows confirmation of clear margins and tumour control |
| Placement before radiotherapy, which may improve integration | Implants can be positioned to suit the final soft tissue and occlusion |
| Risk of malposition and of implants in a patient who never uses them | Placement in irradiated bone may carry a higher failure and ORN risk |
| Best with VSP and benign disease | Commoner in cancer surgery |

Implant survival in vascularised fibula is generally good in non-irradiated patients; radiotherapy reduces success, and practice regarding hyperbaric oxygen before implant placement in irradiated bone varies. The thick, mobile skin paddle over the bone must usually be thinned or replaced with a split skin or palatal mucosal graft around the implants to create keratinised, stable peri-implant tissue.`
        },
        {
          title: 'Conventional prostheses and realities',
          content: `Where implants are unavailable or unaffordable, a conventional removable partial or complete denture may be possible after vestibuloplasty and sulcus deepening. Retention is poorer than with implants, especially after radiotherapy with xerostomia. For maxillary defects obturator prostheses restore oronasal separation. In Nigeria, the cost of implants and limited prosthodontic services mean that many patients never achieve dental rehabilitation; the reconstruction should still provide the best bone position and soft tissue for a future prosthesis, and close liaison with the restorative dentistry department of the teaching hospital should begin before surgery.`
        },
        {
          title: 'Flap, functional and oncological outcomes',
          content: `Free flap success in experienced head and neck units is widely reported in the region of 95–99 percent, with fibula flaps performing similarly to other flaps. Bony union of vascularised flaps is high, and patients generally achieve good mandibular contour, a stable occlusion when teeth remain, and acceptable donor site function.

Functional outcomes depend more on the soft tissue component than on the bone. Speech and swallowing after reconstruction are best predicted by the volume of tongue resected, the preservation of tongue mobility, sensation, and the use of radiotherapy. Patients who have an anterior arch reconstruction with vascularised bone have far better airway, speech and appearance than those left with an Andy Gump deformity.

The prognosis of oral cancer is driven by the stage at presentation, depth of invasion, nodal status, extranodal extension, margins and perineural invasion, and not by the type of reconstruction. Early stage disease has a good prognosis with surgery alone, while advanced disease with nodal spread carries a much poorer outlook. Late presentation in Nigeria worsens survival, which makes early recognition and referral of oral lesions one of the most effective interventions any doctor can make. For benign tumours such as ameloblastoma, adequate resection and reconstruction usually cure the patient and restore near normal life, provided the patient is followed up long term for recurrence.

Quality of life questionnaires such as the University of Washington Quality of Life questionnaire and the MD Anderson Dysphagia Inventory are used to measure outcomes. Audit of complication rates, time to radiotherapy, flap success and functional outcome should be part of every reconstructive service.`
        }
      ]
    }
  ],
  keyPoints: [
    'Mandible reconstruction is primarily functional: airway, oral competence, speech, swallowing and mastication come before contour',
    'Anterior (central) defects must always be reconstructed with bone to prevent the Andy Gump deformity with airway obstruction and drooling',
    'The HCL, Urken and Brown classifications all identify anterior defects crossing the canines as the most demanding; Brown classes are based on the two angles and two canines',
    'Marginal mandibulectomy needs adequate residual bone height and no medullary invasion; segmental resection is required for medullary invasion, inferior alveolar canal involvement and the atrophic or irradiated mandible',
    'In the edentulous mandible squamous cell carcinoma usually enters through the occlusal ridge',
    'The free fibula flap is the workhorse: long bicortical bone, segmental periosteal supply that allows multiple osteotomies, a reliable skin paddle and two team harvest',
    'Preserve about 6 cm of distal fibula for ankle stability and the proximal fibula to protect the common peroneal nerve; assess the leg vessels to exclude peronea arteria magna',
    'Non-vascularised bone grafts are reserved for short defects, around 6 cm or less, in well vascularised beds without radiotherapy',
    'Iliac crest gives the best bone height for implants; the scapula suits elderly patients with peripheral vascular disease; the radial forearm osteocutaneous flap suits short defects with complex lining needs',
    'The pectoralis major myocutaneous flap remains a vital workhorse and salvage option, particularly in resource-limited settings',
    'Elective neck dissection improves survival in node negative early oral cancer (D\'Cruz, NEJM 2015); chemoradiotherapy is indicated for positive margins and extranodal extension',
    'Flap compromise is an emergency; most thromboses occur in the first 48–72 hours and early re-exploration salvages many flaps',
    'Dental rehabilitation must be planned before surgery with a prosthodontist; bone position and soft tissue thickness determine whether a prosthesis is possible'
  ],
  examTips: [
    'When asked to classify a mandibular defect, name a system, give its components in a table and then say how the class changes your reconstruction; examiners reward linking classification to management',
    'In a long case with oral cancer, describe the multidisciplinary pathway in order: biopsy, staging imaging, tumour board, resection with margins, neck dissection, reconstruction, adjuvant therapy and rehabilitation',
    'Be ready to describe fibula harvest step by step, including the landmarks, the posterior crural septum, the bone to preserve proximally and distally, and the donor complications',
    'Justify any choice of non-vascularised graft by stating defect length, bed quality and radiotherapy status; quoting the 6 cm guide with these conditions shows judgement',
    'In a viva on osteoradionecrosis, define it, give the Marx and fibrosis theories, stage it with Notani, and state honestly that hyperbaric oxygen evidence is conflicting and that the HOPON trial did not support it for prevention',
    'When discussing practice in Nigeria, show you can deliver safe care with pectoralis major flaps and non-vascularised iliac crest grafts while knowing the international gold standard'
  ],
  clinicalPearls: [
    'Pre-bend and apply the reconstruction plate, and drill the screw holes, before you cut the mandible; this preserves the occlusion and the condyle in the fossa',
    'Keep each fibula segment at least about 2 cm long and never strip its periosteum; the segments live on periosteal branches',
    'Set the fibula toward the alveolar level rather than the lower border in a dentate patient who wants implants; height matters more than lower border contour for function',
    'Numb lower lip in a patient with a jaw lesion means inferior alveolar nerve involvement until proven otherwise and points toward segmental resection',
    'An intraoral flap you cannot see is a flap you cannot monitor: leave an external monitoring paddle or use an implantable Doppler for buried flaps',
    'A rapidly growing jaw mass in a Nigerian child must be biopsied before any resection is planned; Burkitt lymphoma is treated with chemotherapy, not mandibulectomy',
    'Watertight mucosal closure over a non-vascularised graft is as important as rigid fixation; saliva contamination is the commonest cause of graft loss',
    'In the vessel depleted irradiated neck, the transverse cervical vessels and the superficial temporal vessels are reliable recipients, and a long pedicle flap or vein grafts may be required'
  ],
  commonMistakes: [
    'Leaving an anterior mandibular defect unreconstructed or bridged with a plate alone, leading to plate exposure, chin collapse and airway problems',
    'Performing a marginal mandibulectomy in an atrophic edentulous or previously irradiated mandible, which then fractures and develops osteoradionecrosis',
    'Using a non-vascularised bone graft in a bed that has been or will be irradiated, or for a long defect with poor soft tissue cover',
    'Harvesting a fibula without assessing the leg circulation, risking foot ischaemia in a patient with a dominant peroneal artery',
    'Taking too much distal fibula, causing ankle instability or, in a child, progressive valgus deformity',
    'Delaying re-exploration of a congested or pale flap while waiting to see if it improves',
    'Choosing a bulky flap that tethers the residual tongue after hemiglossectomy, worsening speech and swallowing',
    'Resecting a jaw mass in a child without biopsy, missing a chemosensitive Burkitt lymphoma'
  ],
  references: [
    'Neligan PC, editor. Plastic Surgery. 4th ed. Volume 3: Craniofacial, Head and Neck Surgery and Pediatric Plastic Surgery. Elsevier; 2018.',
    'Wei FC, Mardini S, editors. Flaps and Reconstructive Surgery. 2nd ed. Elsevier; 2017.',
    'Hidalgo DA. Fibula free flap: a new method of mandible reconstruction. Plast Reconstr Surg. 1989;84(1):71–79.',
    'Jewer DD, Boyd JB, Manktelow RT, et al. Orofacial and mandibular reconstruction with the iliac crest free flap: a review of 60 cases and a new method of classification. Plast Reconstr Surg. 1989;84(3):391–403.',
    'Urken ML, Weinberg H, Vickery C, et al. Oromandibular reconstruction using microvascular composite free flaps: report of 71 cases and a new classification scheme for bony, soft-tissue, and neurologic defects. Arch Otolaryngol Head Neck Surg. 1991;117(7):733–744.',
    'Brown JS, Barry C, Ho M, Shaw R. A new classification for mandibular defects after oncological resection. Lancet Oncol. 2016;17(1):e23–e30.',
    'Foster RD, Anthony JP, Sharma A, Pogrel MA. Vascularized bone flaps versus nonvascularized bone grafts for mandibular reconstruction: an outcome analysis of primary bony union and endosseous implant success. Head Neck. 1999;21(1):66–71.',
    'D\'Cruz AK, Vaish R, Kapre N, et al. Elective versus therapeutic neck dissection in node-negative oral cancer. N Engl J Med. 2015;373(6):521–529.',
    'Bernier J, Domenge C, Ozsahin M, et al. Postoperative irradiation with or without concomitant chemotherapy for locally advanced head and neck cancer. N Engl J Med. 2004;350(19):1945–1952.',
    'Cooper JS, Pajak TF, Forastiere AA, et al. Postoperative concurrent radiotherapy and chemotherapy for high-risk squamous-cell carcinoma of the head and neck. N Engl J Med. 2004;350(19):1937–1944.',
    'Pogrel MA, Podlesh S, Anthony JP, Alexander J. A comparison of vascularized and nonvascularized bone grafts for reconstruction of mandibular continuity defects. J Oral Maxillofac Surg. 1997;55(11):1200–1206.',
    'Ariyan S. The pectoralis major myocutaneous flap: a versatile flap for reconstruction in the head and neck. Plast Reconstr Surg. 1979;63(1):73–81.',
    'Amin MB, Edge SB, Greene FL, et al, editors. AJCC Cancer Staging Manual. 8th ed. Springer; 2017.',
    'Shaw RJ, Butterworth CJ, Silcocks P, et al. HOPON (Hyperbaric Oxygen for the Prevention of Osteoradionecrosis): a randomized controlled trial of hyperbaric oxygen to prevent osteoradionecrosis of the irradiated mandible after dentoalveolar surgery. Int J Radiat Oncol Biol Phys. 2019;104(3):530–539.',
    'Marx RE. Osteoradionecrosis: a new concept of its pathophysiology. J Oral Maxillofac Surg. 1983;41(5):283–288.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 62-year-old edentulous man has a squamous cell carcinoma of the anterior floor of mouth that is fixed to the lingual aspect of the mandible. CT shows cortical erosion with extension into the medullary cavity of the symphysis, and the mandible is about 1.2 cm high. He will need postoperative radiotherapy. What is the most appropriate management of the mandible?',
      options: [
        'Marginal mandibulectomy with a curved cut and primary closure',
        'Marginal mandibulectomy and a radial forearm free flap',
        'Segmental mandibulectomy and reconstruction with a free fibula osteocutaneous flap',
        'Segmental mandibulectomy and a reconstruction plate covered by a pectoralis major flap',
        'Segmental mandibulectomy and an immediate non-vascularised iliac crest graft'
      ],
      correctAnswer: 2,
      explanation: 'Medullary invasion in an atrophic edentulous mandible requires segmental resection, and an anterior defect in a bed that will be irradiated needs vascularised bone, so a free fibula is best. Marginal mandibulectomy, with or without a soft tissue flap, is contraindicated by medullary invasion and inadequate height. A plate with pectoralis major anteriorly has a high exposure rate after radiotherapy. A non-vascularised graft would fail in an irradiated bed.'
    },
    {
      id: 'q2',
      question: 'A 24-year-old woman has a 7 cm multicystic ameloblastoma of the left mandibular body and ramus, sparing the condyle and not reaching the canine. She is fit, non-smoking, and hopes to have dental implants. Your unit has microsurgical capability. Which reconstruction best meets her goals?',
      options: [
        'Free fibula flap placed at the alveolar level to allow implants',
        'Reconstruction plate alone with primary mucosal closure',
        'Pectoralis major myocutaneous flap with a reconstruction plate',
        'Radial forearm osteocutaneous flap',
        'Enucleation and curettage without reconstruction'
      ],
      correctAnswer: 0,
      explanation: 'A young patient with a 7 cm lateral defect who wants implants is best served by vascularised bicortical bone; a fibula positioned at the alveolar level gives height for implants. A plate alone or with pectoralis major provides no bone for teeth and risks exposure. The radial forearm osteocutaneous flap provides too little and too thin bone. Curettage of a conventional ameloblastoma carries high recurrence because it infiltrates beyond its radiological margins.'
    },
    {
      id: 'q3',
      question: 'Before planning a fibula flap for a 68-year-old diabetic smoker, you find weak dorsalis pedis and posterior tibial pulses on the chosen leg. What is the most appropriate next step?',
      options: [
        'Proceed with harvest using a tourniquet and assess the foot after release',
        'Abandon free tissue transfer and use a pectoralis major flap',
        'Use handheld Doppler alone to locate skin perforators',
        'Obtain CT or MR angiography of both legs',
        'Harvest the fibula from the other leg without imaging'
      ],
      correctAnswer: 3,
      explanation: 'Weak pulses in a diabetic smoker suggest atherosclerosis or a dominant peroneal artery (peronea arteria magna), and angiographic imaging of both legs is needed before harvest. Proceeding and assessing after tourniquet release risks foot ischaemia. Abandoning free tissue transfer is premature; other donor sites such as the scapula may be suitable. Doppler for perforators does not assess the axial vessels. The other leg is likely to be similarly affected and must also be imaged.'
    },
    {
      id: 'q4',
      question: 'After resection of an oral carcinoma, the defect extends from the right angle across the symphysis to the left canine, sparing both condyles. In the Brown classification, which class is this defect?',
      options: [
        'Class I',
        'Class IV',
        'Class III',
        'Class IIc',
        'Class Ic'
      ],
      correctAnswer: 1,
      explanation: 'The Brown classification is based on the four corners: the two angles and the two canines. A defect that includes both canines and one angle is class IV, the most extensive anterolateral defect. Class I is lateral without the canine, class II a hemimandible including the canine but not crossing to the other canine, and class III anterior including both canines but no angle. The suffix c denotes the condyle, which is spared here.'
    },
    {
      id: 'q5',
      question: 'A 55-year-old man underwent anterior segmental mandibulectomy at a district hospital five years ago with no bony reconstruction. He now has drooling, difficulty breathing when lying flat and a retruded chin. Which mechanism best explains his airway symptoms?',
      options: [
        'Unopposed pull of the masseter on the remaining rami',
        'Paralysis of the marginal mandibular branch of the facial nerve',
        'Scar contracture of the platysma',
        'Loss of the lingual nerve causing tongue paralysis',
        'Loss of genioglossus and geniohyoid attachment allowing the tongue to fall back'
      ],
      correctAnswer: 4,
      explanation: 'The Andy Gump deformity follows unreconstructed anterior resection: the genioglossus and geniohyoid lose their attachment to the genial tubercles, so the tongue falls back and obstructs the airway, especially when supine. Masseter pull displaces lateral segments but does not explain airway obstruction. Marginal mandibular palsy affects the lip depressors. The lingual nerve is sensory and carries taste. Platysma contracture does not cause tongue fall.'
    },
    {
      id: 'q6',
      question: 'You are raising a free fibula flap for a 9 cm mandibular defect. The adult patient has a fibula of 36 cm. Which harvest plan best protects the donor limb?',
      options: [
        'Preserve at least 6 cm distally and about 4–6 cm proximally',
        'Preserve 2 cm distally to maximise bone length',
        'Harvest from the fibular head downward to obtain the longest pedicle',
        'Take the distal fibula including the lateral malleolus for a straighter segment',
        'Preserve 6 cm proximally only, as the ankle is stabilised by the tibia'
      ],
      correctAnswer: 0,
      explanation: 'Leaving about 6 cm of distal fibula maintains the ankle mortise and stability, and leaving the proximal 4–6 cm protects the common peroneal nerve at the fibular neck. Preserving only 2 cm distally or taking the malleolus causes ankle instability. Harvesting from the fibular head risks peroneal nerve injury and the knee ligaments. The ankle depends on the distal fibula as well as the tibia.'
    },
    {
      id: 'q7',
      question: 'A 35-year-old man has a 5 cm lateral mandibular defect after resection of an ameloblastoma at a hospital without microsurgical facilities. The mucosa can be closed without tension, and no radiotherapy is planned. Which option is most appropriate?',
      options: [
        'Leave the defect unreconstructed and refer for a fibula in a year',
        'Bridge the defect with a Steinmann pin',
        'Immediate non-vascularised iliac crest graft with rigid plate fixation',
        'Reconstruction plate and pectoralis major flap',
        'Maxillomandibular fixation alone for six weeks'
      ],
      correctAnswer: 2,
      explanation: 'A short defect under about 6 cm in a clean, well vascularised, non-irradiated bed with watertight mucosal closure is a good indication for an immediate non-vascularised iliac crest graft with rigid fixation. Leaving it unreconstructed causes deviation and contracture. Steinmann pins migrate and extrude. A plate with pectoralis major gives no bone for future teeth. Maxillomandibular fixation alone does not restore continuity.'
    },
    {
      id: 'q8',
      question: 'Six hours after a fibula flap reconstruction, the nurse reports that the intraoral skin paddle is purple and swollen, with rapid capillary refill and dark blood on pinprick. What is the most appropriate action?',
      options: [
        'Elevate the head and review in four hours',
        'Start an intravenous heparin infusion and observe',
        'Apply leeches and continue observation',
        'Remove some sutures at the bedside and observe',
        'Return to theatre urgently for exploration of the anastomosis'
      ],
      correctAnswer: 4,
      explanation: 'Purple, swollen tissue with brisk refill and dark bleeding indicates venous congestion, the commonest cause of flap compromise. The best chance of salvage is immediate re-exploration with revision of the venous anastomosis. Observation and positioning waste time. Heparin and leeches are adjuncts, not substitutes for surgical correction of a thrombosed anastomosis. Releasing sutures helps only when the cause is external compression and does not replace exploration.'
    },
    {
      id: 'q9',
      question: 'A 45-year-old woman has a 3 cm squamous cell carcinoma of the lateral tongue with a depth of invasion of 8 mm and no palpable or radiological neck nodes. What is the best management of the neck?',
      options: [
        'Observation with ultrasound every three months',
        'Elective selective neck dissection of levels I–III',
        'Radical neck dissection',
        'Neck radiotherapy alone',
        'Fine needle aspiration of the largest node before deciding'
      ],
      correctAnswer: 1,
      explanation: 'A T2 tongue cancer with an 8 mm depth carries a substantial risk of occult nodal metastasis, and elective selective neck dissection of levels I–III improves overall survival compared with watchful waiting, as shown by D\'Cruz and colleagues. Observation is inferior. Radical neck dissection adds morbidity without benefit in the N0 neck. Radiotherapy alone is not standard when the primary is treated surgically. There are no nodes to aspirate.'
    },
    {
      id: 'q10',
      question: 'The histology after composite resection of a floor of mouth carcinoma shows a positive mucosal margin and extranodal extension in a level II node. The patient is 50 years old with normal renal function. What adjuvant treatment is most appropriate?',
      options: [
        'Observation with three monthly review',
        'Postoperative radiotherapy alone',
        'Cetuximab alone',
        'Postoperative radiotherapy with concurrent cisplatin',
        'Palliative chemotherapy only'
      ],
      correctAnswer: 3,
      explanation: 'Positive margins and extranodal extension are the two high risk features for which adding concurrent cisplatin to postoperative radiotherapy improves locoregional control, based on the EORTC and RTOG trials. Radiotherapy alone undertreats these features. Observation is inappropriate after high risk pathology. Cetuximab alone is not standard adjuvant therapy. Palliative chemotherapy is not indicated in a patient being treated with curative intent.'
    },
    {
      id: 'q11',
      question: 'A 70-year-old man with severe peripheral vascular disease of both legs requires reconstruction of a 10 cm lateral mandibular defect and a large buccal and skin defect after resection of a cheek cancer. Which flap is most suitable?',
      options: [
        'Free fibula osteocutaneous flap',
        'Deep circumflex iliac artery flap with internal oblique',
        'Radial forearm osteocutaneous flap',
        'Chimeric scapular flap with separate skin paddles on the subscapular system',
        'Non-vascularised rib graft with a pectoralis major flap'
      ],
      correctAnswer: 3,
      explanation: 'The subscapular system is rarely affected by atherosclerosis and provides lateral border bone with independent scapular and parascapular skin paddles for lining and cover, making it ideal here. The fibula is unsafe with severe leg vascular disease. The DCIA is based on the external iliac system, which may be diseased, and its skin paddle is bulky. The radial osteocutaneous flap gives too little bone. Non-vascularised rib would fail with likely radiotherapy.'
    },
    {
      id: 'q12',
      question: 'A 58-year-old man had a lateral mandibulectomy reconstructed with a reconstruction plate and pectoralis major flap, followed by radiotherapy. Eighteen months later the plate is exposed intraorally, with surrounding granulation and no tumour on biopsy. He is otherwise well. What is the best definitive management?',
      options: [
        'Remove the plate and reconstruct with a vascularised bone flap',
        'Long term antibiotics and chlorhexidine mouthwash',
        'Trim the exposed part of the plate',
        'Cover the plate with a split skin graft',
        'Hyperbaric oxygen alone'
      ],
      correctAnswer: 0,
      explanation: 'Plate exposure after radiotherapy in a fit, disease free patient is best managed by removing the plate and reconstructing with vascularised bone, usually a fibula, which also brings healthy tissue to the irradiated bed. Antibiotics and mouthwash are temporising only. Trimming the plate leaves a contaminated foreign body. A skin graft will not take on a metal plate. Hyperbaric oxygen does not cover exposed metal.'
    },
    {
      id: 'q13',
      question: 'An 8-year-old child is referred from a rural hospital with a rapidly enlarging, painless right mandibular swelling over six weeks, loose teeth and a normal neck. The referring team asks you to book a hemimandibulectomy. What is your next step?',
      options: [
        'Hemimandibulectomy with fibula reconstruction',
        'Enucleation and curettage',
        'Radiotherapy to the mandible',
        'Marginal mandibulectomy with costochondral graft',
        'Incisional biopsy with staging investigations'
      ],
      correctAnswer: 4,
      explanation: 'A rapidly growing jaw mass with loose teeth in a West African child suggests Burkitt lymphoma, which is highly chemosensitive and must not be resected. Tissue diagnosis and staging come first. Hemimandibulectomy or marginal resection would cause needless deformity. Enucleation is inappropriate without a diagnosis. Radiotherapy is not first line treatment for Burkitt lymphoma and would harm the growing facial skeleton.'
    },
    {
      id: 'q14',
      question: 'A 48-year-old man had a left hemiglossectomy and floor of mouth resection, with preservation of the mandible. The defect is thin, about 6 by 5 cm, and the surgeon wishes to preserve maximal tongue mobility and sensation. Which reconstruction is most appropriate?',
      options: [
        'Pectoralis major myocutaneous flap',
        'Rectus abdominis myocutaneous free flap',
        'Sensate radial forearm free flap coapted to the lingual nerve',
        'Split thickness skin graft',
        'Primary closure of the tongue to the floor of mouth'
      ],
      correctAnswer: 2,
      explanation: 'A hemiglossectomy needs thin, pliable tissue that does not tether the residual tongue; a radial forearm free flap, made sensate by coapting the antebrachial cutaneous nerve to the lingual nerve, best restores mobility and sensation. Pectoralis major and rectus are too bulky and tether the tongue. A skin graft contracts over such a large defect. Primary closure would tether the tongue severely and impair speech.'
    },
    {
      id: 'q15',
      question: 'A 60-year-old man presents with exposed, necrotic bone in the right mandible two years after radiotherapy for tonsillar cancer. There is an orocutaneous fistula and a pathological fracture. Biopsy shows no tumour. What is the most appropriate treatment?',
      options: [
        'Hyperbaric oxygen therapy alone',
        'Resection to bleeding bone and reconstruction with a vascularised bone flap',
        'Pentoxifylline and tocopherol alone for 12 months',
        'Sequestrectomy and primary closure',
        'Maxillomandibular fixation and antibiotics'
      ],
      correctAnswer: 1,
      explanation: 'Osteoradionecrosis with pathological fracture and fistula is advanced (Notani grade III) and needs resection to bleeding bone with vascularised reconstruction, usually a fibula. Hyperbaric oxygen and pentoxifylline with tocopherol are adjuncts for earlier disease and will not unite a fracture. Sequestrectomy is for small loose fragments in early disease. Maxillomandibular fixation will not heal necrotic irradiated bone.'
    },
    {
      id: 'q16',
      question: 'A 30-year-old man sustains a close range gunshot wound to the lower face with comminution of the left mandibular body, loss of soft tissue and gross contamination. He has been intubated and is haemodynamically stable. What is the most appropriate initial definitive surgical step?',
      options: [
        'Immediate non-vascularised iliac crest graft',
        'Debridement of devitalised tissue and stabilisation of the segments, preserving viable fragments',
        'Removal of all bone fragments to reduce infection',
        'Closure of the skin over the fragments without fixation',
        'Maxillomandibular fixation only and delayed review in six weeks'
      ],
      correctAnswer: 1,
      explanation: 'Ballistic injuries are managed by debridement of non-viable tissue while keeping viable bone attached to soft tissue, and stabilisation with a plate or external fixator to maintain space and occlusion. A non-vascularised graft would fail in a contaminated wound. Removing all fragments creates an unnecessarily large defect. Skin closure without fixation and debridement invites infection. Maxillomandibular fixation alone does not address contamination or the soft tissue loss.'
    },
    {
      id: 'q17',
      question: 'A 66-year-old woman needs a lateral mandibular resection for a gingival carcinoma. Preoperative CT shows superficial erosion of the alveolar cortex only, and the dentate mandible is 3 cm high. No radiotherapy has been given. What is the most appropriate bony resection?',
      options: [
        'Hemimandibulectomy including the condyle',
        'Segmental mandibulectomy from angle to canine',
        'No bone resection; resect the soft tissue only',
        'Segmental resection with immediate plate only',
        'Marginal mandibulectomy preserving the inferior border'
      ],
      correctAnswer: 4,
      explanation: 'Superficial cortical erosion in a dentate mandible of good height, without medullary invasion or prior radiotherapy, can be treated by marginal mandibulectomy, preserving at least about 1 cm of basal bone and continuity. Segmental or hemimandibulectomy is unnecessary and increases morbidity. Soft tissue resection alone leaves tumour on bone. A plate alone after segmental resection is both unnecessary and inferior reconstruction.'
    },
    {
      id: 'q18',
      question: 'During planning of a fibula reconstruction for a dentate 30-year-old, the prosthodontist warns that the fibula is too low compared with the native alveolus for a functional implant prosthesis. Which technique best addresses this?',
      options: [
        'Position the fibula at the alveolar level or use a double barrel construct',
        'Place the fibula along the inferior border and use longer implants',
        'Replace the fibula with a radial forearm osteocutaneous flap',
        'Add a thick skin paddle over the bone',
        'Avoid implants and use a conventional denture over the paddle'
      ],
      correctAnswer: 0,
      explanation: 'The fibula is roughly half the height of a dentate mandible. Placing it at the alveolar level, or folding it into a double barrel, reduces the vertical gap to the opposing teeth and makes implant restoration feasible. Inferior border placement leaves an excessive crown height. The radial bone is thinner and poorer for implants. A thick skin paddle worsens the problem. A denture over a mobile paddle has poor retention.'
    },
    {
      id: 'q19',
      question: 'In a Nigerian teaching hospital without access to free tissue transfer, a 52-year-old man undergoes resection of an advanced buccal carcinoma with a lateral segmental mandibulectomy and a large intraoral lining defect. Radiotherapy will follow. Which reconstruction is most appropriate in this setting?',
      options: [
        'Non-vascularised iliac crest graft and nasolabial flap',
        'Steinmann pin across the defect and primary closure',
        'Primary closure without any flap',
        'Reconstruction plate with a pectoralis major myocutaneous flap',
        'Temporalis muscle flap alone'
      ],
      correctAnswer: 3,
      explanation: 'Without free flaps, a reconstruction plate for a lateral defect combined with a pectoralis major myocutaneous flap gives reliable lining and robust vascularised cover over the plate and great vessels, accepting some risk of later plate exposure. A non-vascularised graft would fail with radiotherapy. Steinmann pins migrate and extrude. Primary closure is impossible with a large lining defect. Temporalis alone cannot cover a large lining defect and the plate.'
    },
    {
      id: 'q20',
      question: 'A 40-year-old man had a free fibula flap three days ago. The leg skin graft is intact, but he has severe calf pain disproportionate to the wound, pain on passive toe extension and tense swelling. What is the most likely diagnosis?',
      options: [
        'Deep vein thrombosis',
        'Skin graft infection',
        'Compartment syndrome of the leg',
        'Common peroneal nerve injury',
        'Flexor hallucis longus contracture'
      ],
      correctAnswer: 2,
      explanation: 'Disproportionate pain, pain on passive stretch and tense swelling after fibula harvest, especially after tight closure, indicate compartment syndrome, which needs urgent fasciotomy and release of the closure. Deep vein thrombosis causes swelling but not pain on passive stretch. Graft infection presents with discharge and graft loss. Peroneal nerve injury causes foot drop and numbness rather than pain. Flexor hallucis longus contracture is a later problem causing a claw toe.'
    },
    {
      id: 'q21',
      question: 'A 65-year-old woman had a right hemimandibulectomy including the condyle for a carcinoma invading the ramus, and postoperative radiotherapy is planned. Which method of condylar reconstruction is least advisable?',
      options: [
        'Shaping the distal fibula end and placing it in the glenoid fossa',
        'Preserving the articular disc and placing the fibula against it',
        'Setting the fibula slightly short of the original ramus height',
        'Early postoperative jaw exercises',
        'An alloplastic condylar head attached to a reconstruction plate'
      ],
      correctAnswer: 4,
      explanation: 'Alloplastic condylar heads attached to reconstruction plates have been associated with erosion into the middle cranial fossa and extrusion, especially after radiotherapy, so they are least advisable. Placing a shaped fibula end in the fossa, preserving the disc where oncologically safe, setting the fibula slightly short to avoid pressure, and early jaw exercises to prevent ankylosis are all accepted principles of condylar reconstruction.'
    },
    {
      id: 'q22',
      question: 'A 7-year-old girl requires a fibula flap to reconstruct a mandibular defect after resection of a juvenile ossifying fibroma. What additional consideration is most important for the donor leg?',
      options: [
        'Harvest the entire fibula to avoid growth disturbance',
        'Avoid harvesting a skin paddle in children',
        'Preserve adequate distal fibula and consider syndesmotic fixation to prevent ankle valgus',
        'Use a tourniquet pressure of at least 400 mmHg',
        'Delay weight bearing for six months'
      ],
      correctAnswer: 2,
      explanation: 'In children, loss of distal fibula support can lead to progressive ankle valgus during growth, so adequate distal fibula is preserved and syndesmotic fixation is considered, with orthopaedic follow-up until skeletal maturity. Taking the whole fibula would destabilise the ankle. A skin paddle is safe in children. Excessive tourniquet pressure is harmful and inappropriate. Prolonged non weight bearing is unnecessary and promotes stiffness.'
    },
    {
      id: 'q23',
      question: 'A 54-year-old woman needs reconstruction of a left lateral mandibular defect (angle to first premolar) after resection of an ameloblastoma. She wants implant-retained teeth. Her legs have bilateral varicose veins and previous tibial fractures, so the fibula is unavailable. Which flap gives the best bone for implants?',
      options: [
        'Deep circumflex iliac artery flap',
        'Scapular tip flap on the angular artery',
        'Radial forearm osteocutaneous flap',
        'Anterolateral thigh flap with vastus lateralis',
        'Pectoralis major with a segment of rib'
      ],
      correctAnswer: 0,
      explanation: 'The DCIA iliac crest provides thick corticocancellous bone with a natural curvature resembling the hemimandible and the greatest height of any donor site for implants, ideal for a lateral defect. The scapular tip is thinner and less suited to implants. The radial segment is too thin and short. The anterolateral thigh flap contains no bone. Pectoralis major with rib has an unreliable bone blood supply.'
    },
    {
      id: 'q24',
      question: 'A 50-year-old man has a previously irradiated, heavily scarred neck after bilateral neck dissections, and now needs a free flap for recurrent oral cancer. No suitable facial or superior thyroid vessels are found. Which recipient vessels are most likely to be reliable?',
      options: [
        'The lingual artery and the anterior jugular vein on the same side',
        'The transverse cervical artery and vein',
        'The occipital artery and vein',
        'The posterior auricular vessels',
        'The ascending pharyngeal artery'
      ],
      correctAnswer: 1,
      explanation: 'In the vessel depleted irradiated neck, the transverse cervical vessels in the posterior triangle are usually outside the field of previous dissection and remain reliable; the superficial temporal vessels and cephalic vein transposition are other options. The lingual artery is in the scarred field and usually already sacrificed. The occipital and posterior auricular vessels are small and difficult to reach. The ascending pharyngeal artery is deep and too small.'
    },
    {
      id: 'q25',
      question: 'A 64-year-old man is due to have postoperative radiotherapy after an oral cavity resection and fibula reconstruction. Several of his remaining lower teeth are carious with poor prognosis. What is the best approach to these teeth to reduce later osteoradionecrosis risk?',
      options: [
        'Leave them and extract only if they become painful after radiotherapy',
        'Extract them six months after completing radiotherapy',
        'Treat them with root canal therapy during radiotherapy',
        'Extract them before or at the time of surgery, before radiotherapy starts',
        'Prescribe hyperbaric oxygen and extract during radiotherapy'
      ],
      correctAnswer: 3,
      explanation: 'Teeth with poor prognosis in the radiation field should be extracted before radiotherapy, ideally at the time of resection, allowing healing before irradiation. Extraction after radiotherapy is a major risk factor for osteoradionecrosis, so waiting or extracting later is wrong. Dental procedures during radiotherapy are avoided because of mucositis and poor healing. Hyperbaric oxygen is not a substitute and its preventive value was not supported by the HOPON trial.'
    }
  ]
};

export default article;
