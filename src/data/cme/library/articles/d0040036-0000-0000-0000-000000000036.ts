import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Head and Neck Cancer: An Overview of Diagnosis, Staging and Surgical Management`,

  overview: `Head and neck cancer is the collective name for the malignant tumours that arise in the upper aerodigestive tract: the lips and oral cavity, the pharynx (nasopharynx, oropharynx and hypopharynx), the larynx, the nasal cavity and paranasal sinuses, and, by convention in most surgical texts, the major salivary glands. About nine in every ten of these cancers are squamous cell carcinomas arising from the mucosal lining, and the term "head and neck squamous cell carcinoma" (HNSCC) is often used as a shorthand for the whole group. Thyroid cancer, skin cancers of the face and scalp, lymphomas and sarcomas also occur in the head and neck, but each has its own natural history and is usually considered separately.

These tumours matter out of proportion to their numbers. They attack the structures that allow a person to breathe, eat, speak, see, hear and present a face to the world. Even when cure is achieved, treatment may leave the patient with a tracheostomy, a feeding tube, a dry mouth, a stiff jaw or a disfigured face. For this reason the management of head and neck cancer is the classic example of multidisciplinary care: the surgeon, the radiation oncologist, the medical oncologist, the pathologist, the radiologist, the dentist and oral and maxillofacial surgeon, the plastic and reconstructive surgeon, the speech and swallowing therapist, the dietitian, the nurse specialist and the palliative care team all have essential roles.

Globally, head and neck cancers together account for roughly 900,000 new cases and close to half a million deaths each year, with the highest burden of oral cancer in South and South-East Asia, where betel quid chewing is widespread, and a rapidly rising incidence of human papillomavirus (HPV) related oropharyngeal cancer in North America and Europe. In Nigeria and the wider West African subregion, hospital-based series consistently describe the same pattern: patients present late, often with fungating primary tumours, fixed neck nodes or airway obstruction, and many cannot complete treatment because of cost, distance from a radiotherapy centre or machine breakdown. Nasopharyngeal carcinoma, sinonasal tumours, oral cavity cancers and laryngeal cancers all feature prominently in Nigerian teaching hospital series, and Burkitt lymphoma of the jaw remains an important differential diagnosis in children.

This lecture is written for the final-year student who must recognise these cancers early and refer correctly, and for the senior resident preparing for the fellowship examinations who must understand staging, the evidence behind modern treatment and the operative principles of resection, neck dissection and reconstruction. It deliberately covers the whole field at overview level; individual sites such as the larynx, the salivary glands and the oral cavity deserve and receive more detailed treatment elsewhere in the library.`,

  learningObjectives: [
    `Define head and neck cancer, list its anatomical sites and subsites, and describe the global and Nigerian epidemiology and risk factors, including tobacco, alcohol, betel quid, HPV and Epstein–Barr virus.`,
    `Describe the anatomy of the cervical lymph node levels and predict the pattern of nodal spread from each primary site.`,
    `Recognise the presenting features of cancers of the oral cavity, oropharynx, nasopharynx, larynx, hypopharynx and sinonasal tract, and apply the three-week rule for referral.`,
    `Plan a logical diagnostic work-up for a suspected head and neck cancer and for a neck mass of unknown primary, and explain why open biopsy of a neck node is avoided.`,
    `Stage head and neck squamous cell carcinoma using the AJCC/UICC eighth edition TNM system, including depth of invasion, extranodal extension and the separate staging of HPV-associated oropharyngeal cancer.`,
    `Outline the principles of single-modality treatment for early disease and combined-modality treatment for advanced disease, including organ preservation and the indications for postoperative chemoradiotherapy.`,
    `Classify neck dissections and describe the principles of resection of the primary, management of the mandible, airway management and the reconstructive ladder.`,
    `Recognise and manage the complications of surgery and radiotherapy, plan survivorship care, and adapt management to resource-limited settings and special groups.`,
  ],

  sections: [
    {
      title: `Definitions, Sites and Scope`,
      content: `The upper aerodigestive tract is divided into sites and subsites for staging, treatment planning and audit. The divisions are not arbitrary: each site has its own lymphatic drainage, its own functional importance and its own response to treatment, and the same T stage can mean quite different things in the tongue and in the larynx.

| Site | Main subsites | Commonest malignancy |
| --- | --- | --- |
| Lip and oral cavity | Lip vermilion, oral tongue (anterior two-thirds), floor of mouth, buccal mucosa, upper and lower alveolus and gingiva, retromolar trigone, hard palate | Squamous cell carcinoma |
| Oropharynx | Base of tongue, tonsil and tonsillar fossa, soft palate and uvula, posterior pharyngeal wall | Squamous cell carcinoma (HPV-associated or not) |
| Nasopharynx | Fossa of Rosenmüller, posterosuperior wall, lateral walls | Nasopharyngeal carcinoma (non-keratinising) |
| Hypopharynx | Pyriform fossa, postcricoid region, posterior hypopharyngeal wall | Squamous cell carcinoma |
| Larynx | Supraglottis, glottis, subglottis | Squamous cell carcinoma |
| Nasal cavity and paranasal sinuses | Maxillary sinus, ethmoid sinus, nasal cavity | Squamous cell carcinoma, adenocarcinoma, others |
| Major salivary glands | Parotid, submandibular, sublingual | Mucoepidermoid and adenoid cystic carcinoma, others |

The boundary between the oral cavity and the oropharynx is clinically important. It is formed by the junction of the hard and soft palate above, the circumvallate papillae of the tongue below and the anterior tonsillar pillars laterally. A tumour of the anterior two-thirds of the tongue is an oral cavity cancer; a tumour of the base of tongue behind the circumvallate papillae is an oropharyngeal cancer, with different aetiology, staging and treatment.

The larynx is divided into three regions. The supraglottis extends from the tip of the epiglottis to the ventricle and includes the false cords, arytenoids and aryepiglottic folds; it has a rich lymphatic supply and early bilateral nodal spread. The glottis comprises the true vocal cords and the anterior and posterior commissures; it has very sparse lymphatics, which is why early glottic cancer rarely metastasises to the neck. The subglottis extends from below the cords to the lower border of the cricoid cartilage and drains to the paratracheal and pretracheal (level VI) nodes.`,
      subsections: [
        {
          title: `What is usually excluded`,
          content: `By convention, cancers of the thyroid and parathyroid glands, primary skin cancers of the face and scalp, primary tumours of the brain and eye, lymphomas and soft tissue sarcomas are managed under their own frameworks, although they often present as head and neck masses and are treated by the same surgeons. Cutaneous squamous cell carcinoma of the head and neck does have a separate AJCC chapter and shares the cervical nodal staging and neck dissection principles described here. In examinations, "head and neck cancer" without qualification almost always means mucosal squamous cell carcinoma of the upper aerodigestive tract.`
        },
        {
          title: `The concept of the upper aerodigestive tract`,
          content: `The whole mucosal lining from the lips to the oesophagus and the bronchi is exposed to the same inhaled and ingested carcinogens. This underlies the concept of field cancerisation, described by Slaughter and colleagues in 1953: the mucosa surrounding a cancer is genetically altered, and the patient is at life-long risk of a second primary tumour anywhere in the field. Second primaries develop in a substantial minority of survivors of tobacco-related head and neck cancer, most commonly in the head and neck itself, the lung and the oesophagus. This is why every patient needs a careful examination of the whole upper aerodigestive tract at diagnosis, a chest image at staging, and life-long follow-up with advice to stop smoking and drinking.`
        }
      ]
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Head and neck cancer is predominantly a disease of men in their sixth and seventh decades, although the male predominance is narrowing as smoking patterns change and HPV-associated disease affects younger people. There are two broad epidemiological groups. The first, and still the larger worldwide, is the tobacco and alcohol related group: older patients, heavy exposure, poor dentition, multiple comorbidities and a worse prognosis. The second is the HPV-associated oropharyngeal cancer group: younger patients, often non-smokers, with a history of multiple sexual partners, small primary tumours, large cystic neck nodes and a substantially better prognosis.

| Risk factor | Sites chiefly affected | Comment |
| --- | --- | --- |
| Tobacco smoking | All mucosal sites, especially larynx and hypopharynx | Dose-dependent; risk falls after stopping but remains above baseline for many years |
| Smokeless tobacco and snuff | Oral cavity, gingivobuccal sulcus | Snuff use is traditional in parts of Nigeria |
| Alcohol | Oral cavity, oropharynx, hypopharynx, supraglottis | Multiplies the effect of tobacco: the combined risk is greater than the sum of the separate risks |
| Betel quid and areca nut | Oral cavity, especially buccal mucosa | Major cause in South Asia; causes oral submucous fibrosis |
| High-risk HPV, chiefly type 16 | Oropharynx (tonsil and base of tongue) | Distinct biology and better prognosis |
| Epstein–Barr virus | Nasopharynx | Associated with non-keratinising nasopharyngeal carcinoma |
| Salted fish and preserved foods | Nasopharynx | Nitrosamines; classically southern Chinese diet |
| Wood dust, leather dust, nickel | Nasal cavity and ethmoid sinus | Occupational; adenocarcinoma of the ethmoid in woodworkers |
| Poor oral hygiene and chronic dental trauma | Oral cavity | Sharp teeth and ill-fitting dentures cause chronic ulceration |
| Immunosuppression | All sites | Transplant recipients and people living with HIV |
| Fanconi anaemia, dyskeratosis congenita | Oral cavity | Very young patients with oral cancer should be asked about these |
| Plummer–Vinson syndrome | Postcricoid region | Iron deficiency, dysphagia and oesophageal web, mostly in women |

**The Nigerian and West African picture.** Reliable population-based incidence data for head and neck cancer in Nigeria are limited, and most of what we know comes from hospital-based series and cancer registries such as those in Ibadan and Abuja. These series repeatedly report late presentation, with a majority of patients presenting with stage III or IV disease, a significant proportion of patients who do not smoke or drink heavily, and a broad spectrum of tumours that includes nasopharyngeal carcinoma, sinonasal malignancy, oral and laryngeal squamous cell carcinoma, salivary gland tumours and, in children, Burkitt lymphoma and rhabdomyosarcoma. Contributing factors include low awareness, initial consultation with traditional healers or patent medicine vendors, repeated courses of antibiotics for a "sore throat" or "tooth infection", tooth extraction for undiagnosed gingival cancer, and the cost of investigation and treatment.`,
      subsections: [
        {
          title: `HPV-associated oropharyngeal cancer`,
          content: `High-risk HPV, overwhelmingly type 16, causes a growing share of oropharyngeal squamous cell carcinomas. The virus infects the reticulated epithelium lining the deep crypts of the tonsil and base of tongue. The viral oncoproteins E6 and E7 inactivate p53 and the retinoblastoma protein respectively; loss of retinoblastoma function leads to overexpression of p16, which is why strong diffuse p16 immunohistochemistry is used as a surrogate marker of HPV-driven disease in the oropharynx.

HPV-associated tumours typically present as a small or occult primary with large, often cystic, neck nodes. They are more radiosensitive and chemosensitive, and patients have markedly better survival stage for stage. The landmark analysis by Ang and colleagues (NEJM 2010) showed that HPV status was the strongest determinant of survival in oropharyngeal cancer, followed by tobacco exposure. This led the AJCC eighth edition to stage p16-positive oropharyngeal cancer separately. The prevalence of HPV-associated oropharyngeal cancer in Nigeria is not well established; it should not be assumed to mirror Western figures, and p16 testing should be requested on every oropharyngeal cancer where available. HPV vaccination, now part of national programmes in many countries including Nigeria, is expected to reduce incidence in the long term.`
        },
        {
          title: `Epstein–Barr virus and nasopharyngeal carcinoma`,
          content: `Nasopharyngeal carcinoma has a striking geographical distribution: it is endemic in southern China and South-East Asia, of intermediate incidence in North Africa and the Arctic, and it is consistently reported in Nigerian and other sub-Saharan series, including in adolescents and young adults. Almost all non-keratinising nasopharyngeal carcinomas carry the Epstein–Barr virus genome. Plasma EBV DNA can be measured and is used in endemic regions for screening, prognosis and monitoring of response; EBV-encoded RNA (EBER) in situ hybridisation on a node biopsy can point to a nasopharyngeal primary in a patient presenting with an unknown primary.`
        }
      ]
    },
    {
      title: `Surgical Anatomy and Lymphatic Drainage`,
      content: `The neck contains roughly 300 lymph nodes, and metastasis to them is the single most important prognostic factor in head and neck squamous cell carcinoma: it is classically taught that a single involved node roughly halves the chance of cure in non-HPV disease, and extranodal extension worsens it further. Surgeons, radiologists and radiation oncologists describe the cervical nodes using the level system, originally developed at Memorial Sloan Kettering and standardised by the American Head and Neck Society and the American Academy of Otolaryngology–Head and Neck Surgery.

| Level | Name | Boundaries (simplified) | Main primary sites draining here |
| --- | --- | --- | --- |
| IA | Submental | Between the anterior bellies of the digastrics, above the hyoid | Lower lip, floor of mouth, tip of tongue |
| IB | Submandibular | Between the anterior and posterior bellies of digastric and the mandible | Oral cavity, anterior nasal cavity, face, submandibular gland |
| IIA | Upper jugular, anterior | Skull base to hyoid, anterior to the accessory nerve | Oral cavity, oropharynx, nasopharynx, larynx, parotid |
| IIB | Upper jugular, posterior | Skull base to hyoid, posterior to the accessory nerve | Oropharynx, nasopharynx |
| III | Mid jugular | Hyoid to the lower border of cricoid | Oral cavity, oropharynx, larynx, hypopharynx |
| IV | Lower jugular | Cricoid to clavicle | Larynx, hypopharynx, cervical oesophagus, thyroid |
| VA | Upper posterior triangle | Above the cricoid level, behind the sternocleidomastoid | Nasopharynx, oropharynx, scalp |
| VB | Lower posterior triangle | Below the cricoid level, includes transverse cervical nodes | Nasopharynx, thyroid, infraclavicular primaries |
| VI | Central compartment | Hyoid to suprasternal notch, between the carotids | Thyroid, subglottis, hypopharynx, cervical oesophagus |
| VII | Superior mediastinal | Below the suprasternal notch to the innominate artery | Thyroid, oesophagus |

Additional groups that matter clinically include the retropharyngeal nodes (nasopharynx, oropharynx, hypopharynx and posterior pharyngeal wall; seen on imaging but not on palpation), the parotid and periparotid nodes (scalp, ear and facial skin cancers), and the facial and buccal nodes.`,
      subsections: [
        {
          title: `Predictable patterns of nodal spread`,
          content: `Lymphatic spread in the untreated neck is orderly. Lindberg's classic study of patterns of nodal metastasis and the later pathological series by Shah established that oral cavity cancers spread first to levels I–III, oropharyngeal, laryngeal and hypopharyngeal cancers to levels II–IV, and nasopharyngeal cancers to level II, level V and the retropharyngeal nodes. "Skip" metastases, for example from the lateral tongue directly to level III or IV without involvement of levels I and II, occur in a small proportion of oral tongue cancers, which is why many surgeons include level IV when dissecting the neck for tongue cancer.

- Midline structures (tongue base, soft palate, floor of mouth near the midline, supraglottis, posterior pharyngeal wall, nasopharynx) drain bilaterally, and both sides of the neck must be considered.
- Lateralised structures (lateral tongue, buccal mucosa, tonsil, pyriform fossa) drain predominantly to the ipsilateral neck.
- The glottis has very sparse lymphatics: the risk of occult nodal disease in T1–T2 glottic cancer is so low that the neck is not treated electively.
- The supraglottis has a rich, bilateral lymphatic network, and occult nodal disease is common even in early tumours.`
        },
        {
          title: `Structures at risk in neck surgery`,
          content: `A working knowledge of the contents of the neck is essential for safe dissection and for understanding the classification of neck dissections.

- **Spinal accessory nerve:** crosses level II obliquely, enters the deep surface of the sternocleidomastoid and then crosses the posterior triangle to trapezius. Its sacrifice causes the shoulder syndrome: pain, drooping and limited abduction.
- **Internal jugular vein:** runs through levels II–IV with the deep cervical nodes clustered around it. Bilateral sacrifice at the same operation risks severe facial and cerebral oedema.
- **Sternocleidomastoid muscle:** removed in classical radical neck dissection; preserved where possible.
- **Marginal mandibular branch of the facial nerve:** runs deep to platysma near the lower border of the mandible, at risk in level IB dissection.
- **Hypoglossal and lingual nerves:** in the floor of the submandibular triangle.
- **Vagus and phrenic nerves, the sympathetic chain and the brachial plexus:** deep to the dissection plane.
- **Thoracic duct:** enters the left venous angle at the root of the neck; injury in level IV causes a chyle leak.`
        }
      ]
    },
    {
      title: `Pathology and Pathogenesis`,
      content: `Squamous cell carcinoma develops through a sequence of genetic and epigenetic events. In tobacco-related disease, early loss of chromosome 9p21 (CDKN2A, encoding p16) and 3p, followed by mutation of TP53 and other alterations, drives a progression from hyperplasia through dysplasia and carcinoma in situ to invasive carcinoma. Overexpression of the epidermal growth factor receptor (EGFR) is common, which is the basis for cetuximab therapy. HPV-associated disease follows a different pathway, driven by the viral oncoproteins, with wild-type TP53 and far fewer mutations.`,
      subsections: [
        {
          title: `Potentially malignant oral disorders`,
          content: `Several mucosal lesions carry an increased risk of malignant change and must be recognised, biopsied and followed.

| Lesion | Description | Malignant potential |
| --- | --- | --- |
| Leukoplakia | White patch that cannot be wiped off or characterised as any other condition | Low to moderate; higher if non-homogeneous, on the floor of mouth or ventral tongue, or dysplastic |
| Erythroplakia | Red velvety patch not attributable to another condition | High: a large proportion show severe dysplasia or carcinoma at biopsy |
| Speckled leukoplakia (erythroleukoplakia) | Mixed red and white patch | Higher than homogeneous leukoplakia |
| Proliferative verrucous leukoplakia | Multifocal, progressive warty white lesions, often in older women | Very high |
| Oral submucous fibrosis | Fibrous bands, trismus, blanched mucosa; linked to areca nut | Significant |
| Oral lichen planus | Lace-like white striae, erosive forms | Low; erosive lesions need biopsy and follow-up |

The degree of epithelial dysplasia on biopsy, graded mild, moderate or severe, guides management. Risk-factor cessation, excision or laser ablation of dysplastic lesions, and long-term surveillance are the mainstays.`
        },
        {
          title: `Histological features that predict behaviour`,
          content: `The pathology report on a resected head and neck cancer contains several features that directly determine adjuvant therapy and prognosis. Residents should be able to read and act on them.

- **Margin status:** in most guidelines a histological margin of 5 mm or more is "clear", 1–5 mm is "close" and under 1 mm is "involved"; definitions vary slightly between guidelines. An involved margin is a strong indication for re-excision or postoperative chemoradiotherapy.
- **Depth of invasion (DOI):** measured from the level of the adjacent normal basement membrane to the deepest point of invasion. It is now incorporated into oral cavity T staging and predicts occult nodal metastasis.
- **Perineural invasion and lymphovascular invasion:** both are adverse features that usually prompt postoperative radiotherapy.
- **Extranodal extension (ENE):** tumour breaching the capsule of an involved node. It is the most powerful adverse nodal feature and an indication for postoperative chemoradiotherapy.
- **Number and level of involved nodes:** multiple nodes or nodes in levels IV or V worsen prognosis.
- **Worst pattern of invasion:** a non-cohesive, infiltrative front is adverse.
- **Grade:** less predictive than the features above.`
        },
        {
          title: `Variants and non-squamous tumours`,
          content: `Recognised squamous variants include verrucous carcinoma (exophytic, pushing border, very rarely metastasises, treated by excision without neck dissection), basaloid squamous carcinoma (aggressive), spindle cell carcinoma, papillary squamous carcinoma and lymphoepithelial carcinoma. Nasopharyngeal carcinoma is classified by the WHO into keratinising squamous cell carcinoma, non-keratinising carcinoma (differentiated or undifferentiated) and basaloid squamous cell carcinoma; the non-keratinising type predominates and is strongly EBV-associated.

The remaining tenth of head and neck malignancies includes salivary gland carcinomas (mucoepidermoid, adenoid cystic, acinic cell, carcinoma ex pleomorphic adenoma), sinonasal adenocarcinoma and olfactory neuroblastoma, mucosal melanoma, lymphomas of Waldeyer's ring and the jaws, and sarcomas such as rhabdomyosarcoma and osteosarcoma of the jaw. A biopsy report that is not squamous cell carcinoma completely changes the management pathway, which is another reason why tissue diagnosis must precede definitive treatment.`
        }
      ]
    },
    {
      title: `Clinical Presentation by Site`,
      content: `The cardinal principle for every clinician is simple: **any ulcer, red or white patch, swelling, hoarseness, sore throat or difficulty swallowing in the head and neck that persists for more than three weeks must be assessed by a specialist, and any suspicious lesion must be biopsied.** Most head and neck cancers produce symptoms early; it is the delay in acting on them that produces late disease.

| Site | Early symptoms | Late symptoms and signs |
| --- | --- | --- |
| Oral cavity | Painless non-healing ulcer, red or white patch, loose tooth, ill-fitting denture | Pain referred to the ear, bleeding, trismus, tongue fixation, mandibular invasion, neck mass, orocutaneous fistula |
| Oropharynx | Persistent sore throat, unilateral tonsil enlargement, otalgia | Dysphagia, odynophagia, muffled "hot potato" voice, trismus (pterygoid invasion), neck mass, which is often the first sign |
| Nasopharynx | Unilateral serous otitis media in an adult, nasal obstruction, blood-stained nasal discharge | Neck mass (often the presenting feature), cranial nerve palsies (III, IV, V, VI from cavernous sinus; IX–XII from the parapharyngeal space), proptosis, headache |
| Glottis | Hoarseness, often early | Stridor, airway obstruction, haemoptysis |
| Supraglottis | Vague throat discomfort, odynophagia, otalgia | Voice change ("hot potato"), dysphagia, stridor, neck nodes (often bilateral) |
| Subglottis | Often silent | Stridor and airway obstruction |
| Hypopharynx | Pricking sensation in the throat, referred otalgia | Progressive dysphagia, weight loss, aspiration, hoarseness, neck mass |
| Sinonasal tract | Unilateral nasal obstruction, blood-stained discharge, "chronic sinusitis" | Loose upper teeth, palatal mass, cheek swelling, proptosis, diplopia, epiphora, facial numbness |

**Referred otalgia** deserves emphasis. Pain in the ear with a normal ear examination in an adult smoker should prompt a search of the oropharynx, larynx and hypopharynx: the glossopharyngeal and vagus nerves (via Jacobson's and Arnold's nerves) carry sensation from both the pharynx and the ear.`,
      subsections: [
        {
          title: `History and examination`,
          content: `The history establishes the duration and evolution of symptoms, the functional effects (voice, swallowing, breathing, weight loss, pain) and the risk factors: tobacco in all forms, alcohol, betel or kola nut chewing, occupational exposure, sexual history where relevant, previous cancer and previous radiotherapy. Comorbidities, especially cardiorespiratory disease, diabetes, HIV status and nutritional state, determine fitness for treatment. Performance status, usually recorded on the ECOG scale, should be documented.

Examination must be systematic and complete:

1. Inspect the face, scalp, ears and skin.
2. Examine the oral cavity with good light and two tongue depressors: lips, buccal mucosa, gingivae, floor of mouth, both sides and the undersurface of the tongue, hard and soft palate, tonsils.
3. Palpate the floor of mouth and tongue bimanually; induration is often more extensive than the visible ulcer.
4. Examine the nasopharynx, larynx and hypopharynx by flexible nasendoscopy, or by indirect mirror examination where endoscopy is not available.
5. Assess vocal cord mobility, pooling of saliva in the pyriform fossae and airway calibre.
6. Palpate every level of the neck from behind, both sides, noting the size, number, consistency, mobility and fixation of nodes.
7. Examine the cranial nerves, the ears (otoscopy for effusion), the eyes and the thyroid.`
        },
        {
          title: `Sinonasal tumours and Ohngren's line`,
          content: `Sinonasal cancers are notorious for late diagnosis, because their early symptoms mimic chronic rhinosinusitis and the tumour grows silently within a bony cavity. Unilateral symptoms in an adult (nasal obstruction, blood-stained discharge, a polyp on one side only) must never be attributed to sinusitis without endoscopy and, where there is doubt, imaging and biopsy. Every unilateral nasal polyp in an adult should be sent for histology.

The direction of spread produces the late features. Medial spread causes nasal obstruction and epistaxis; inferior spread loosens upper teeth and produces a palatal or alveolar mass; anterior spread swells the cheek; superior spread into the orbit causes proptosis, diplopia and epiphora; posterior spread into the pterygopalatine fossa and pterygoid muscles causes trismus and pain; and infraorbital nerve involvement causes numbness of the cheek.

**Ohngren's line**, drawn from the medial canthus to the angle of the mandible, divides the maxilla into an anteroinferior infrastructure and a posterosuperior suprastructure. Tumours of the suprastructure lie close to the orbit, skull base and pterygoid region, are harder to resect with clear margins and carry a worse prognosis. CT shows bone erosion; MRI distinguishes tumour from retained secretions and shows orbital, perineural and intracranial extension.`
        },
        {
          title: `Red flags demanding urgent action`,
          content: `- Stridor or rapidly progressive breathlessness: a threatened airway may need urgent tracheostomy under local anaesthesia before any other step.
- Bleeding from a fungating oral or neck mass, especially after radiotherapy: a herald bleed may precede carotid blowout.
- Inability to swallow saliva: risk of aspiration and dehydration.
- Multiple cranial nerve palsies: skull base involvement.
- Rapid weight loss: severe malnutrition increases surgical and radiotherapy complications.`
        }
      ]
    },
    {
      title: `The Adult Neck Lump and Unknown Primary`,
      content: `A persistent lateral neck lump in an adult is malignant until proven otherwise, and in an adult over 40 years old with a history of smoking, a firm, painless, enlarging lateral neck mass is most often a metastasis from a mucosal squamous cell carcinoma. The single most common error in practice is to excise such a lump as the first step.

**Why open biopsy is avoided.** Excision or incisional biopsy of a metastatic node before the primary has been identified seeds tumour into the tissues of the neck, disrupts the fascial planes, makes subsequent neck dissection more difficult and less oncologically sound, and has been associated with higher rates of neck recurrence. Fine-needle aspiration cytology (FNAC) or ultrasound-guided core biopsy is the correct first tissue test. If an open biopsy is unavoidable, for example when lymphoma is strongly suspected and FNAC is non-diagnostic, it should be done by a surgeon prepared to proceed to neck dissection, with the incision placed so that it can be incorporated into a later neck dissection incision.`,
      subsections: [
        {
          title: `Differential diagnosis of the adult neck lump`,
          content: `| Category | Examples | Clues |
| --- | --- | --- |
| Metastatic squamous cell carcinoma | From oral cavity, pharynx, larynx | Firm, painless, enlarging, smoker, otalgia, hoarseness |
| Lymphoma | Hodgkin and non-Hodgkin lymphoma | Rubbery nodes, multiple groups, B symptoms, hepatosplenomegaly |
| Thyroid | Nodule, goitre, papillary carcinoma nodes | Moves with swallowing; papillary metastases may be cystic |
| Salivary | Parotid or submandibular tumour | Position; facial nerve weakness suggests malignancy |
| Infective | Tuberculous lymphadenitis, reactive nodes, HIV-related lymphadenopathy | Matted nodes, abscess, sinus, constitutional symptoms; common in our setting |
| Congenital | Branchial cyst, thyroglossal cyst, dermoid | A "branchial cyst" in an adult over 40 is a cystic metastasis until proven otherwise |
| Vascular and neural | Carotid body tumour, schwannoma | Pulsatile or mobile side to side but not vertically |

Tuberculosis and HIV-related lymphadenopathy are common causes of neck lumps in Nigeria. A therapeutic trial of antituberculous drugs without tissue diagnosis is not acceptable: the clinician must obtain cytology or histology first.`
        },
        {
          title: `Work-up of the unknown primary`,
          content: `When FNAC shows squamous cell carcinoma and no primary is visible on clinical examination and nasendoscopy, the following sequence is recommended in most modern guidelines.

1. Test the aspirate or core for p16 (and HPV DNA where possible) and EBV: a p16-positive node suggests an oropharyngeal primary; an EBV-positive node points to the nasopharynx.
2. Image before biopsy: contrast-enhanced CT or MRI of the head and neck, with PET-CT where available, because biopsy artefact can produce false positive PET uptake.
3. Panendoscopy under general anaesthesia with targeted biopsies of any suspicious areas.
4. Tonsillectomy (bilateral in many centres), and tongue base mucosectomy (transoral) in selected cases, because the primary is frequently hidden in the crypts of the tonsil or base of tongue.
5. If no primary is found, treat the neck (neck dissection with or without radiotherapy) and consider radiotherapy to the likely mucosal sites; the details depend on nodal stage and p16 status.

In resource-limited centres without PET-CT, a meticulous examination under anaesthesia with biopsies of the nasopharynx, tonsils, tongue base and pyriform fossae remains the practical standard.`
        }
      ]
    },
    {
      title: `Investigations and Staging Work-up`,
      content: `The goals of investigation are to confirm the diagnosis histologically, to define the local, regional and distant extent of disease, to identify synchronous second primaries, and to assess the patient's fitness for treatment. Investigations should be planned so that imaging precedes biopsy where possible, because biopsy-induced oedema can exaggerate the apparent extent of the tumour on CT, MRI and PET.

| Investigation | Purpose | Interpretation points |
| --- | --- | --- |
| Biopsy of the primary (punch, incisional, endoscopic) | Histological diagnosis | Take from the edge of the lesion, avoiding necrotic centre; include depth |
| FNAC or core biopsy of neck node | Confirms nodal metastasis | Non-diagnostic FNAC does not exclude malignancy |
| p16 immunohistochemistry | HPV surrogate in oropharyngeal cancer | Strong, diffuse nuclear and cytoplasmic staining in the majority of cells is positive |
| EBER in situ hybridisation | EBV status | Supports nasopharyngeal primary |
| Contrast-enhanced CT head and neck | Primary extent, bone erosion, nodes | Necrotic centre or node over 1 cm (over 1.5 cm in level II) suggests metastasis |
| MRI | Soft tissue, perineural spread, tongue, nasopharynx, skull base, marrow invasion | Superior to CT for oral cavity, oropharynx and nasopharynx |
| Orthopantomogram (OPG) | Mandibular invasion and dental assessment | Insensitive to early cortical erosion |
| CT chest | Lung metastasis and second primary | Recommended for advanced disease |
| PET-CT | Distant metastasis, unknown primary, response assessment after chemoradiation | False positives from inflammation |
| Panendoscopy (EUA) | Extent, synchronous primary, biopsy | Laryngoscopy, pharyngoscopy, with or without oesophagoscopy and bronchoscopy |
| Plasma EBV DNA | Nasopharyngeal carcinoma | Prognostic and useful for surveillance |
| Blood count, renal and liver function, albumin, thyroid function | Fitness, baseline before cisplatin and radiotherapy | Creatinine clearance governs cisplatin eligibility |
| Audiometry | Baseline before cisplatin | Cisplatin is ototoxic |
| Dental assessment | Before radiotherapy | Extract unsalvageable teeth to reduce osteoradionecrosis |

**Nutritional assessment** is part of staging in all but name. Many patients have lost weight before diagnosis, and treatment will make swallowing worse. A dietitian should assess every patient, and enteral access (nasogastric tube or gastrostomy) planned for those who are malnourished or about to undergo intensive chemoradiotherapy.`,
      subsections: [
        {
          title: `Examination under anaesthesia and panendoscopy`,
          content: `Examination under anaesthesia allows palpation and mapping of the tumour, biopsy from the most representative area, assessment of the airway and a search for synchronous primaries. It is particularly important for tongue base, hypopharyngeal and laryngeal tumours. The anaesthetist must be warned in advance: a bulky supraglottic or oropharyngeal tumour may make intubation impossible, and the team must be ready for an awake fibreoptic intubation or a tracheostomy under local anaesthesia. Biopsy of a large obstructing laryngeal tumour can cause oedema and acute airway loss; the safest plan is often tracheostomy first, or a single combined procedure.`
        },
        {
          title: `Assessing mandibular invasion`,
          content: `Whether the tumour has invaded the mandible determines whether a marginal or segmental mandibulectomy is required. Clinically, fixation of the tumour to bone and a numb lower lip (inferior alveolar nerve involvement) suggest invasion. OPG detects gross erosion but misses early cortical invasion; CT is good for cortical bone; MRI is better for medullary involvement. In the edentulous patient, the alveolar crest is the usual route of entry, because the periosteum and cortex at the occlusal ridge are thinned by resorption. In the final analysis, the surgeon's intraoperative assessment and frozen section of the bone margin, where available, guide the decision.`
        }
      ]
    },
    {
      title: `TNM Staging: AJCC/UICC Eighth Edition`,
      content: `Head and neck cancers are staged with the TNM system jointly maintained by the American Joint Committee on Cancer (AJCC) and the Union for International Cancer Control (UICC). The eighth edition, implemented from 2018, introduced three major changes: depth of invasion in oral cavity T staging, extranodal extension in nodal staging for non-HPV disease, and a separate staging system for HPV-associated (p16-positive) oropharyngeal cancer. T categories differ for each site; N categories are shared by most sites, except the nasopharynx and p16-positive oropharynx.

**Oral cavity primary tumour (T)**

| Category | Definition (simplified) |
| --- | --- |
| T1 | Tumour 2 cm or less, with DOI 5 mm or less |
| T2 | Tumour 2 cm or less with DOI over 5 mm, or tumour over 2 cm but not more than 4 cm with DOI 10 mm or less |
| T3 | Tumour over 4 cm, or any tumour with DOI over 10 mm |
| T4a | Moderately advanced: invades through cortical bone of mandible or maxilla, into the maxillary sinus, or the skin of the face |
| T4b | Very advanced: invades masticator space, pterygoid plates or skull base, or encases the internal carotid artery |

Superficial erosion of bone or a tooth socket by a gingival primary alone is not enough to classify a tumour as T4. The table gives the definitions as first published. A later AJCC update refined them for large, deep tumours: as generally reported, a tumour over 4 cm with a DOI over 10 mm moves to T4a, and T3 then covers tumours over 2 cm and up to 4 cm with a DOI over 10 mm, or over 4 cm with a DOI of 10 mm or less. Check the current version of the manual when staging for treatment.

**Glottic larynx primary tumour (T)**

| Category | Definition (simplified) |
| --- | --- |
| T1a | Limited to one vocal cord, normal mobility |
| T1b | Involves both vocal cords, normal mobility |
| T2 | Extends to supraglottis or subglottis, or impaired vocal cord mobility |
| T3 | Limited to the larynx with vocal cord fixation, or invades paraglottic space or the inner cortex of the thyroid cartilage |
| T4a | Invades through the outer cortex of the thyroid cartilage or tissues beyond the larynx (trachea, strap muscles, thyroid, oesophagus, deep muscle of tongue) |
| T4b | Invades prevertebral space, encases carotid artery or invades mediastinal structures |`,
      subsections: [
        {
          title: `Clinical N stage for non-HPV disease`,
          content: `This system applies to the oral cavity, p16-negative oropharynx, larynx, hypopharynx and sinonasal tract.

| Category | Definition (clinical) |
| --- | --- |
| N0 | No regional node metastasis |
| N1 | Single ipsilateral node, 3 cm or less, ENE negative |
| N2a | Single ipsilateral node over 3 cm but not more than 6 cm, ENE negative |
| N2b | Multiple ipsilateral nodes, none over 6 cm, ENE negative |
| N2c | Bilateral or contralateral nodes, none over 6 cm, ENE negative |
| N3a | Any node over 6 cm, ENE negative |
| N3b | Any node with clinically overt ENE |

Clinically overt ENE means invasion of skin, infiltration of muscle, dense tethering to adjacent structures, or cranial nerve, brachial plexus, sympathetic trunk or phrenic nerve involvement. The pathological N stage after neck dissection is different: microscopic ENE in a single node of 3 cm or less upgrades it to pN2a, and ENE in larger or multiple nodes gives pN3b.`
        },
        {
          title: `HPV-associated (p16-positive) oropharyngeal cancer`,
          content: `For p16-positive oropharyngeal cancer the eighth edition uses a separate, simpler system that reflects its better prognosis. There is no T4b; T4 is a single category. Clinical N1 is one or more ipsilateral nodes, none larger than 6 cm; N2 is contralateral or bilateral nodes, none larger than 6 cm; N3 is any node larger than 6 cm. ENE does not change the stage. As a result, a patient with a T2 tonsil primary and several ipsilateral nodes up to 6 cm is stage I, whereas the same disease if p16-negative would be stage IVA. Stage for stage, survival in the two groups is not comparable, and treatment trials now stratify by HPV status.

| Clinical stage (p16-positive) | TNM combinations |
| --- | --- |
| I | T0–T2 with N0–N1, M0 |
| II | T0–T2 with N2, or T3 with N0–N2, M0 |
| III | Any T with N3, or T4 with any N, M0 |
| IV | Any distant metastasis (M1) |

T0 is used when a p16-positive nodal metastasis is found but no primary is identified, because the primary is presumed to lie in the oropharynx. The pathological N stage for p16-positive disease after neck dissection is based on the **number** of involved nodes rather than their size: pN1 is one to four positive nodes and pN2 is five or more. Remember that p16 is a reliable surrogate for HPV only in the oropharynx; p16 positivity in an oral cavity or laryngeal cancer does not move the patient into the HPV staging system.`
        },
        {
          title: `Stage groups and nasopharyngeal staging`,
          content: `For most non-HPV sites, the stage groups are as follows.

| Stage | TNM combinations |
| --- | --- |
| I | T1 N0 M0 |
| II | T2 N0 M0 |
| III | T3 N0 M0, or T1–T3 N1 M0 |
| IVA | T4a N0–N1 M0, or T1–T4a N2 M0 |
| IVB | Any T N3 M0, or T4b any N M0 |
| IVC | Any T any N M1 |

Nasopharyngeal carcinoma has its own T and N definitions. T stage reflects extension to the oropharynx, nasal cavity, parapharyngeal space, skull base, cranial nerves and intracranial structures. N stage reflects laterality, size (6 cm cut-off) and level: unilateral cervical nodes, or unilateral or bilateral retropharyngeal nodes, 6 cm or less and above the caudal border of the cricoid are N1; bilateral cervical nodes of that size and level are N2; and any node over 6 cm or extending below the caudal border of the cricoid is N3. Learn the principle that nasopharyngeal nodal staging differs; the detailed definitions are in the AJCC manual.

In practice, early disease means stage I–II, and locally advanced disease means stage III–IVB; this division drives the choice between single-modality and combined-modality treatment.`
        }
      ]
    },
    {
      title: `Principles of Treatment and the Multidisciplinary Team`,
      content: `Treatment decisions must be made at a multidisciplinary team (MDT) meeting before any definitive treatment begins. The MDT reviews the histology, imaging and examination findings, agrees the stage, and recommends treatment that balances cure, function, the patient's fitness and the patient's wishes. In Nigeria, the availability of radiotherapy, the waiting time for it and the patient's ability to pay are realistic and legitimate parts of the discussion.

The fundamental principles are:

1. **Early disease (stage I–II):** a single modality, either surgery or radiotherapy, gives similar cure rates at most sites. The choice depends on the functional and cosmetic result, the patient's preference and local expertise. Surgery is favoured for most oral cavity cancers; radiotherapy is favoured for nasopharyngeal cancer and is an excellent option for early glottic cancer.
2. **Locally advanced disease (stage III–IVB):** combined-modality treatment is required, either primary surgery followed by adjuvant radiotherapy or chemoradiotherapy, or primary concurrent chemoradiotherapy with surgery reserved for salvage.
3. **Metastatic or incurable disease (stage IVC or unresectable recurrence):** systemic therapy, palliative radiotherapy and best supportive care.

| Site | Usual primary treatment for early disease | Usual primary treatment for advanced disease |
| --- | --- | --- |
| Oral cavity | Surgery (with neck dissection where indicated) | Surgery, reconstruction and postoperative radiotherapy or chemoradiotherapy |
| Oropharynx | Radiotherapy or transoral surgery | Concurrent chemoradiotherapy; surgery for selected cases |
| Nasopharynx | Radiotherapy | Induction chemotherapy and concurrent chemoradiotherapy; surgery only for neck salvage |
| Glottic larynx | Radiotherapy or transoral laser microsurgery | Chemoradiotherapy for organ preservation, or total laryngectomy with postoperative radiotherapy (especially T4a) |
| Supraglottic larynx | Radiotherapy or partial laryngectomy | As for glottis; neck treated bilaterally |
| Hypopharynx | Radiotherapy or surgery (rarely early) | Pharyngolaryngectomy with reconstruction and postoperative radiotherapy, or chemoradiotherapy |
| Maxillary sinus | Surgery | Surgery with postoperative radiotherapy |`,
      subsections: [
        {
          title: `Radiotherapy principles`,
          content: `Definitive radiotherapy for head and neck squamous cell carcinoma conventionally delivers about 70 Gy in 2 Gy daily fractions over seven weeks to the gross tumour, with lower doses to elective nodal regions. Postoperative radiotherapy typically delivers 60–66 Gy, the higher dose to areas of positive margins or ENE, and should ideally start within six weeks of surgery: delays beyond this, and prolongation of the overall treatment time, reduce local control because of accelerated repopulation of tumour cells. Intensity-modulated radiotherapy (IMRT) spares the parotid glands and reduces xerostomia compared with conventional techniques, as shown in the PARSPORT trial. Altered fractionation (hyperfractionation or acceleration) improves locoregional control modestly in patients receiving radiotherapy alone.

Interruptions in a course of radiotherapy, for example from machine breakdown or inability to pay, are harmful, and gaps should be compensated where possible.`
        },
        {
          title: `Concurrent chemotherapy`,
          content: `Adding concurrent cisplatin to radiotherapy improves survival in locally advanced disease. The meta-analysis of chemotherapy in head and neck cancer (MACH-NC, Pignon and colleagues) showed an absolute survival benefit of about 6.5% at five years from concurrent chemoradiotherapy, whereas induction and adjuvant chemotherapy gave no significant benefit. The benefit fell with increasing age, and little or no benefit was seen in patients over 70 years.

- The standard regimen is cisplatin 100 mg/m² intravenously every three weeks for three cycles during radiotherapy. Weekly cisplatin 40 mg/m² intravenously is widely used and is supported by randomised evidence in the postoperative setting; guidelines differ on whether it is fully equivalent in the definitive setting. A cumulative cisplatin dose of about 200 mg/m² or more during radiotherapy is commonly cited as the target associated with benefit.
- Cisplatin requires adequate renal function (most protocols want a creatinine clearance of at least 50–60 mL/min), hearing and performance status, with pre- and post-hydration and antiemetics.
- Cetuximab (an anti-EGFR antibody) with radiotherapy improved survival over radiotherapy alone (Bonner and colleagues, NEJM 2006), but in HPV-positive oropharyngeal cancer it proved inferior to cisplatin in the RTOG 1016 and De-ESCALaTE HPV trials. It is reserved for patients who cannot receive cisplatin, and is expensive.
- Induction chemotherapy with docetaxel, cisplatin and fluorouracil (TPF) is superior to cisplatin and fluorouracil alone as induction, and is used in selected cases, including laryngeal preservation and advanced nasopharyngeal carcinoma, where induction gemcitabine and cisplatin is now an established option.`
        },
        {
          title: `Organ preservation`,
          content: `The Department of Veterans Affairs Laryngeal Cancer Study Group trial (NEJM 1991) showed that induction chemotherapy followed by radiotherapy in responders allowed about two-thirds of survivors with advanced laryngeal cancer to keep their larynx without compromising survival. The RTOG 91-11 trial then showed that concurrent cisplatin chemoradiotherapy gave the highest rate of larynx preservation. Organ preservation is therefore standard for many T2–T3 laryngeal and hypopharyngeal cancers.

Organ preservation is not appropriate for all. Tumours with cartilage destruction and extralaryngeal spread (T4a) and patients with a non-functioning larynx (aspiration, tracheostomy dependence) do better with total laryngectomy and postoperative radiotherapy. Organ preservation also depends on reliable access to radiotherapy, regular follow-up and salvage surgery when it fails: where these cannot be assured, primary surgery may be the safer choice.`
        },
        {
          title: `Adjuvant treatment after surgery`,
          content: `Postoperative radiotherapy is indicated for pT3–T4 tumours, pN2–N3 disease (and many surgeons include pN1), close margins, perineural or lymphovascular invasion, and level IV or V nodes from oral or oropharyngeal primaries.

The two landmark trials published together in 2004, EORTC 22931 (Bernier and colleagues) and RTOG 9501 (Cooper and colleagues), and their pooled analysis showed that adding concurrent cisplatin to postoperative radiotherapy improved outcomes in high-risk patients. The benefit was concentrated in those with **involved margins or extranodal extension**, which are now the accepted indications for postoperative chemoradiotherapy in fit patients.`
        },
        {
          title: `Recurrent and metastatic disease`,
          content: `For locoregional recurrence, salvage surgery offers the best chance of cure where the recurrence is resectable and the patient fit; re-irradiation is an option in specialist centres. For incurable recurrent or metastatic disease, the KEYNOTE-048 trial (Burtness and colleagues, Lancet 2019) established the immune checkpoint inhibitor pembrolizumab, alone or with platinum and fluorouracil, as first-line treatment, guided by PD-L1 expression (combined positive score). Before immunotherapy, the EXTREME regimen (platinum, fluorouracil and cetuximab) was the standard. In resource-limited practice, where these agents are often unaffordable, palliative radiotherapy for pain and bleeding, oral metronomic chemotherapy in some centres, tracheostomy and feeding gastrostomy for symptom relief, and early palliative care involvement are the realistic priorities.`
        }
      ]
    },
    {
      title: `Surgery of the Primary Tumour`,
      content: `The aim of surgery is complete removal of the tumour with an adequate margin of normal tissue, while preserving or restoring as much function and appearance as possible. A macroscopic margin of about 1 cm in the unfixed specimen is usually needed to achieve a histological margin of 5 mm, because tissue shrinks after excision and fixation, by up to a quarter or more in the tongue. Frozen section analysis of margins taken from the tumour bed is used in many centres, although sampling the specimen itself is more reliable.

**Access to the primary** depends on its site and size.

- **Peroral (transoral) excision:** small anterior oral cavity tumours.
- **Transoral laser microsurgery (TLM) and transoral robotic surgery (TORS):** selected laryngeal, oropharyngeal and hypopharyngeal tumours, with good functional results; TORS is not available in most African centres.
- **Lower cheek flap (visor or lip-split) approaches:** posterior oral cavity and oropharynx.
- **Mandibulotomy (mandibular swing):** a paramedian osteotomy, usually stepped and anterior to the mental foramen, gives wide access to the oropharynx and posterior oral cavity; the mandible is plated back at the end.
- **Pull-through approach:** the floor of mouth and tongue are delivered into the neck, avoiding a lip split, where the mandible is not involved.
- **Weber–Ferguson incision and maxillectomy:** sinonasal and palatal tumours.
- **Lateral rhinotomy and midfacial degloving:** nasal cavity and ethmoid tumours; endoscopic approaches in specialist centres.`,
      subsections: [
        {
          title: `Management of the mandible`,
          content: `The mandible may be preserved, partly removed or segmentally resected, depending on its relationship to the tumour.

| Situation | Procedure | Comment |
| --- | --- | --- |
| Tumour close to but not fixed to bone | Periosteal stripping and mucosal resection | Periosteum is the barrier |
| Tumour abutting bone or minimal superficial erosion of the alveolus | Marginal (rim) mandibulectomy | Preserves continuity; needs sufficient residual height, particularly in an atrophic edentulous jaw |
| Gross invasion of the medullary cavity, involvement of the inferior alveolar canal, previous radiotherapy | Segmental mandibulectomy | Requires reconstruction, ideally with a vascularised bone flap |

A segmental defect of the anterior mandible left unreconstructed produces the "Andy Gump" deformity: loss of chin projection, drooling and severe difficulty eating and speaking. This should be avoided wherever possible, even if a reconstruction plate and soft tissue flap are all that can be offered.`
        },
        {
          title: `Laryngectomy and pharyngectomy`,
          content: `Total laryngectomy removes the larynx and creates a permanent end tracheostome in the lower neck, separating the airway from the food passage. Indications include T4a laryngeal cancer, failure of organ preservation, and a non-functioning larynx. Partial laryngectomies (vertical hemilaryngectomy, supraglottic laryngectomy, supracricoid laryngectomy) preserve voice in carefully selected early tumours but require good pulmonary reserve because of the risk of aspiration.

Hypopharyngeal cancer often requires total laryngopharyngectomy, sometimes with oesophagectomy. The pharyngeal defect is closed primarily if enough mucosa remains, or reconstructed with a pectoralis major flap patch, a tubed radial forearm or anterolateral thigh free flap, a free jejunal graft, or a gastric pull-up for circumferential defects extending into the chest.

Voice rehabilitation after laryngectomy uses a tracheo-oesophageal puncture with a one-way voice prosthesis (the best quality voice, but the prosthesis needs periodic replacement and costs money), oesophageal speech, or an electrolarynx.`
        },
        {
          title: `The tracheostomy decision`,
          content: `A temporary tracheostomy is performed during major oral and oropharyngeal resections when postoperative oedema, a bulky flap or a mandibular swing threatens the airway. Several clinical scoring systems exist to help predict which patients need one; in their absence, bilateral neck dissection, a resection crossing the midline of the tongue base, segmental mandibulectomy with free flap and pre-existing airway compromise are the usual indications. A tracheostomy is not without risk: tube displacement, blockage, haemorrhage and infection all occur, and nurses on the ward must be trained in its care.`
        }
      ]
    },
    {
      title: `Management of the Neck and Neck Dissection`,
      content: `The neck is treated in every patient with clinically positive nodes, and electively in a clinically N0 neck when the risk of occult metastasis is high. The commonly quoted threshold for elective treatment is a risk of occult disease above about 15–20%. Elective treatment may be by neck dissection (if the primary is treated surgically) or by radiotherapy (if the primary is irradiated).

For early (T1–T2) oral cavity cancer, the randomised trial by D'Cruz and colleagues from Tata Memorial Hospital (NEJM 2015) showed that elective neck dissection at the time of primary resection improved overall survival compared with a watch-and-wait policy with therapeutic dissection at nodal relapse. Depth of invasion over about 3–4 mm predicts occult nodal disease in oral tongue cancer and is used as an additional trigger. Sentinel lymph node biopsy is an evidence-based alternative in specialist centres with nuclear medicine facilities.

**Classification of neck dissections** (American Head and Neck Society and AAO–HNS)

| Type | Levels removed | Non-lymphatic structures removed | Typical indication |
| --- | --- | --- | --- |
| Radical neck dissection | I–V | Spinal accessory nerve, internal jugular vein, sternocleidomastoid | Extensive nodal disease involving these structures |
| Modified radical, type I | I–V | IJV and SCM; accessory nerve preserved | Bulky nodes not involving the nerve |
| Modified radical, type II | I–V | SCM; accessory nerve and IJV preserved | Uncommon |
| Modified radical, type III (functional) | I–V | None; all three preserved | Clinically positive neck without fixation |
| Selective: supraomohyoid | I–III | None | N0 neck in oral cavity cancer (often extended to IV for tongue) |
| Selective: lateral | II–IV | None | N0 neck in laryngeal, hypopharyngeal, oropharyngeal cancer |
| Selective: posterolateral | II–V, suboccipital and retroauricular | None | Posterior scalp and neck skin cancers |
| Selective: central compartment | VI | None | Thyroid, subglottic, hypopharyngeal cancers |
| Extended | Any of the above plus additional nodes or structures | Carotid, skin, hypoglossal nerve, retropharyngeal or mediastinal nodes | Disease involving these structures |

Current nomenclature increasingly describes a neck dissection simply by the side, the levels removed and the non-lymphatic structures sacrificed, for example "right neck dissection, levels I–IV, with sacrifice of the internal jugular vein".`,
      subsections: [
        {
          title: `Operative principles`,
          content: `1. The patient lies supine with a shoulder roll and the head turned away; the airway is secured, often via tracheostomy in combined procedures.
2. Incisions are planned to give exposure, to protect the carotid artery with well-vascularised skin flaps, and to incorporate any previous biopsy scar. Common options include the apron, the hockey stick and the modified Schobinger incision; trifurcate incisions are avoided in irradiated necks because the junction may necrose over the carotid.
3. Subplatysmal flaps are raised, protecting the marginal mandibular nerve by staying deep to the investing fascia over the submandibular gland or by ligating and retracting the facial vein upward (the Hayes Martin manoeuvre).
4. The fascial envelope containing the nodes is removed en bloc, working systematically through the levels and preserving the nerves, vessels and muscles appropriate to the type of dissection.
5. The thoracic duct region on the left side is inspected for chyle leak before closure, with the anaesthetist applying positive pressure (a Valsalva manoeuvre).
6. Suction drains are placed and the specimen is oriented and labelled by level for the pathologist.`
        },
        {
          title: `Complications of neck dissection`,
          content: `| Complication | Mechanism | Prevention and management |
| --- | --- | --- |
| Haematoma | Bleeding from veins or arteries | Meticulous haemostasis; urgent return to theatre if the airway is compromised |
| Chyle leak | Injury to the thoracic duct or its tributaries, usually on the left | Milky drain fluid rising with feeding; medium-chain triglyceride diet or nil by mouth with parenteral nutrition, pressure dressing, octreotide; re-exploration for high-output or persistent leaks |
| Shoulder syndrome | Accessory nerve sacrifice or traction injury | Preserve the nerve when oncologically safe; physiotherapy |
| Marginal mandibular nerve palsy | Traction or division during level IB dissection | Lower lip asymmetry; usually recovers if the nerve was intact |
| Facial and cerebral oedema | Bilateral IJV ligation | Preserve at least one IJV; stage bilateral radical dissections |
| Wound breakdown and carotid exposure | Irradiated tissue, infection, fistula | Cover the carotid with vascularised tissue such as a pectoralis major flap |
| Carotid blowout | Rupture of an exposed, infected or irradiated carotid | Often heralded by a sentinel bleed; pressure, resuscitation, endovascular stenting or ligation; high mortality |
| Phrenic, vagus, hypoglossal or sympathetic injury | Direct injury | Careful dissection; Horner syndrome after sympathetic chain injury |`
        }
      ]
    },
    {
      title: `Reconstruction and the Airway`,
      content: `Head and neck reconstruction aims to restore separation of the airway and food passage, mobility of the tongue for speech and swallowing, oral competence, mandibular continuity, coverage of vital structures such as the carotid artery, and an acceptable appearance. The reconstructive ladder (or elevator, since the surgeon may step directly to the option that gives the best result) is:

1. Healing by secondary intention: small mucosal defects of the tongue and palate, and after laser excision.
2. Primary closure: small tongue and floor-of-mouth defects, provided tongue mobility is not tethered.
3. Skin grafts and dermal substitutes: floor of mouth and buccal mucosa, and lining of maxillectomy cavities with an obturator.
4. Local flaps: nasolabial flap, facial artery musculomucosal (FAMM) flap, tongue flaps, buccal fat pad flap (useful for palatal and buccal defects).
5. Regional pedicled flaps: pectoralis major myocutaneous flap, deltopectoral flap, submental island flap, supraclavicular artery island flap, temporalis flap, latissimus dorsi flap.
6. Free tissue transfer: radial forearm, anterolateral thigh, fibula, scapula, iliac crest and jejunal flaps.`,
      subsections: [
        {
          title: `Choosing the flap`,
          content: `| Defect | Preferred reconstruction | Alternatives |
| --- | --- | --- |
| Hemiglossectomy | Radial forearm free flap (thin, pliable) | Anterolateral thigh flap, pectoralis major flap, submental flap |
| Total glossectomy | Anterolateral thigh or rectus abdominis free flap (bulk) | Pectoralis major myocutaneous flap |
| Segmental mandibulectomy | Fibula osteocutaneous free flap | Iliac crest or scapula free flap; reconstruction plate with pectoralis major flap |
| Maxillectomy | Obturator prosthesis, or free flap (fibula, scapula, anterolateral thigh) | Temporalis flap |
| Circumferential pharyngeal defect | Free jejunum or tubed anterolateral thigh/radial forearm flap | Gastric pull-up |
| Through-and-through cheek defect | Folded free flap | Pectoralis major plus deltopectoral flaps |
| Carotid cover after salvage surgery | Pectoralis major muscle or myocutaneous flap | Free flap |

The **pectoralis major myocutaneous flap**, based on the thoracoacromial artery, remains the workhorse in most Nigerian centres. It is reliable, quick, needs no microsurgical equipment and brings well-vascularised muscle to cover the carotid. Its drawbacks are bulk, a tendency for the skin paddle to pull downward, limited reach above the zygoma and a less satisfactory donor site in women. Free flaps give superior functional results and their use is growing in African centres with microsurgical training, but they demand operating microscopes, prolonged anaesthesia and close postoperative flap monitoring.`
        },
        {
          title: `Airway management for head and neck cancer`,
          content: `The airway is the shared domain of surgeon and anaesthetist, and planning must start at the first clinic visit.

- A patient with stridor and a laryngeal or hypopharyngeal tumour should not be sent home "to come back for surgery": the airway can close suddenly, particularly with an upper respiratory infection or after a biopsy.
- Options for securing a difficult airway include awake fibreoptic intubation, awake tracheostomy under local anaesthesia, and, in specialist hands, high-flow nasal oxygen techniques.
- Emergency tracheostomy through a laryngeal tumour carries a risk of stomal recurrence; where possible, early definitive laryngectomy is preferred, but saving life takes priority.
- Avoid general anaesthetic induction with loss of spontaneous ventilation in a patient with severe upper airway obstruction unless the team can immediately obtain a surgical airway.`
        },
        {
          title: `Perioperative care`,
          content: `Major head and neck surgery carries significant risks in patients who are often older, malnourished, smokers and heavy drinkers. Good perioperative care includes nutritional optimisation (enteral feeding before surgery if there has been significant weight loss), antibiotic prophylaxis for clean-contaminated procedures, venous thromboembolism prophylaxis, alcohol withdrawal prophylaxis in heavy drinkers, careful fluid management to protect free flaps, chest physiotherapy, regular tracheostomy care, and hourly flap observation (colour, capillary refill, temperature, Doppler signal) in the first 24–48 hours after free tissue transfer. Refeeding syndrome must be anticipated in severely malnourished patients, with phosphate, potassium and magnesium monitored when feeding begins.`
        }
      ]
    },
    {
      title: `Complications of Treatment and Survivorship`,
      content: `Treatment for head and neck cancer leaves lasting effects, and survivorship care is a core part of management, not an afterthought.

| Complication | Cause | Prevention and management |
| --- | --- | --- |
| Oral mucositis | Radiotherapy, chemotherapy | Oral hygiene, saline and bicarbonate mouthwashes, analgesia (often opioids), nutritional support |
| Xerostomia | Radiation to the salivary glands | Parotid-sparing IMRT; saliva substitutes, sugar-free gum, pilocarpine in selected patients |
| Dental caries | Xerostomia | Fluoride trays or toothpaste, regular dental review |
| Osteoradionecrosis of the mandible | Radiation-induced hypovascularity, triggered by dental extraction or trauma | Dental assessment and extractions before radiotherapy; avoid extractions after; conservative care, pentoxifylline-tocopherol in some protocols, hyperbaric oxygen in selected cases, resection and free fibula flap for advanced disease |
| Trismus | Fibrosis of the masticator muscles | Jaw-stretching exercises from the start of treatment |
| Dysphagia and aspiration | Surgery, radiation fibrosis | Swallowing therapy, prophylactic swallowing exercises, gastrostomy if needed |
| Hypothyroidism | Radiation to the thyroid, laryngectomy with hemithyroidectomy | Check thyroid function periodically after neck irradiation |
| Pharyngocutaneous fistula | Breakdown of the pharyngeal repair after laryngectomy | Nil by mouth, enteral feeding, wound care; most close spontaneously; flap closure for persistent fistulae, especially after radiotherapy |
| Flap failure | Venous thrombosis more often than arterial | Early re-exploration salvages many free flaps; pedicled flap as back-up |
| Lymphoedema and fibrosis of the neck | Surgery plus radiotherapy | Manual lymphatic drainage, physiotherapy |
| Cisplatin toxicity | Nephrotoxicity, ototoxicity, neuropathy, emesis | Hydration, monitoring, dose modification |
| Psychological distress, body image, social isolation | Disfigurement, voice loss | Counselling, support groups, laryngectomy clubs |`,
      subsections: [
        {
          title: `Follow-up and surveillance`,
          content: `Most recurrences occur within the first two to three years. A typical schedule is review every one to two months in the first year, every two to three months in the second year, every three to six months in years three to five, and annually thereafter. Guidelines differ in detail. Each visit includes a symptom review, full head and neck examination with nasendoscopy, neck palpation and attention to nutrition, swallowing, speech, pain and mood. A baseline post-treatment scan (for example PET-CT about three months after chemoradiotherapy) helps distinguish residual disease from treatment change; the PET-NECK trial (Mehanna and colleagues, NEJM 2016) showed that PET-CT guided surveillance avoids many unnecessary neck dissections after chemoradiotherapy without compromising survival.

Smoking and alcohol cessation remain important after treatment because continued smoking reduces the effectiveness of radiotherapy and increases the risk of second primary tumours.`
        },
        {
          title: `Prognosis`,
          content: `Survival depends above all on stage at diagnosis. Early-stage disease at most sites is cured in a large majority of patients, whereas locally advanced non-HPV disease carries a much poorer prognosis, with roughly half or fewer surviving five years even with optimal care. HPV-positive oropharyngeal cancer in non-smokers has the best outlook of the advanced cancers. Adverse prognostic factors include nodal metastasis (especially ENE and lower neck nodes), involved margins, perineural invasion, poor performance status, continued smoking, malnutrition, treatment delays and interruptions, and incomplete treatment. In many Nigerian centres, the realistic determinants of outcome are stage at presentation and whether the planned treatment is completed, and survival figures reported in local series are lower than those in high-income settings for these reasons.`
        }
      ]
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Head and neck cancer care must be adapted to the patient and to the setting. The principles of tissue diagnosis, accurate staging, adequate resection and completion of treatment do not change, but the means of achieving them do.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Mucosal squamous cell carcinoma is rare in children; when it occurs, Fanconi anaemia and other syndromes should be considered. Head and neck malignancies of childhood in our setting include Burkitt lymphoma of the jaw (the endemic form, associated with Epstein–Barr virus and malaria), rhabdomyosarcoma of the orbit, nasopharynx and parameningeal sites, nasopharyngeal carcinoma in adolescents, retinoblastoma, neuroblastoma metastases and thyroid cancer. These tumours are often highly chemosensitive, and management is led by paediatric oncology. Burkitt lymphoma in particular must not be treated by radical surgery: the diagnosis is made by biopsy and the treatment is chemotherapy, with careful management of tumour lysis syndrome. Radiotherapy in children causes growth disturbance of the facial skeleton, and protocols are designed to minimise it.`
        },
        {
          title: `The elderly patient`,
          content: `Chronological age alone should not determine treatment. A comprehensive geriatric assessment of comorbidity, frailty, cognition, nutrition and social support helps distinguish patients who can tolerate radical treatment from those who cannot. The survival benefit of adding concurrent chemotherapy is smaller in patients over 70 years, as shown in the MACH-NC meta-analysis, and toxicity is greater; radiotherapy alone or surgery alone may be more appropriate. Free flap surgery is feasible in fit elderly patients.`
        },
        {
          title: `Pregnancy`,
          content: `Head and neck cancer in pregnancy is uncommon but is increasingly reported as women have children later. Management requires a team including the obstetrician. Surgery can usually proceed in the second trimester with appropriate anaesthetic care. Radiotherapy to the head and neck can be delivered with abdominal shielding in some cases, but the fetal dose must be estimated by a medical physicist, and it is often deferred until after delivery where this is safe. Chemotherapy is avoided in the first trimester. The timing of delivery is planned to balance fetal maturity against the risk of delaying cancer treatment.`
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Nigeria has few functioning radiotherapy machines relative to its population, and patients may wait weeks to months for treatment or travel long distances. Treatment interruptions due to machine breakdown are common. Practical consequences for the surgeon include:

- **Prioritise early diagnosis:** train primary care workers, dentists, pharmacists and general practitioners in the three-week rule and in oral examination; biopsy all suspicious lesions early.
- **Plan treatment the patient can complete:** a surgical plan that achieves clear margins may be preferable to an organ preservation protocol that cannot be delivered on time.
- **Use reliable, economical reconstruction:** the pectoralis major, deltopectoral, submental and nasolabial flaps provide good results without microsurgery.
- **Obtain the essentials of pathology:** margins, DOI, perineural invasion and ENE should be requested on every report; p16 testing should be sought for oropharyngeal cancers where possible.
- **Start dental care and nutrition early:** dental extraction before radiotherapy and early enteral feeding cost little and prevent serious complications.
- **Integrate palliative care early:** for patients presenting with incurable disease, which is a large proportion in our practice, palliative radiotherapy, oral morphine, wound care for fungating tumours (metronidazole for odour), tracheostomy and gastrostomy for symptom relief, and psychosocial support improve quality of life.
- **Keep records and audit outcomes:** local data on stage, treatment completion and survival are scarce, and each unit can contribute.`
        }
      ]
    }
  ],

  keyPoints: [
    `About 90% of head and neck cancers are squamous cell carcinomas of the mucosa of the upper aerodigestive tract; sites are the oral cavity, oropharynx, nasopharynx, hypopharynx, larynx and sinonasal tract.`,
    `Tobacco and alcohol act synergistically; HPV type 16 drives a distinct, more favourable oropharyngeal cancer; Epstein–Barr virus is linked to non-keratinising nasopharyngeal carcinoma.`,
    `Any ulcer, patch, hoarseness, sore throat or dysphagia persisting beyond three weeks needs specialist assessment and biopsy of any suspicious lesion.`,
    `A persistent lateral neck lump in an adult smoker is metastatic squamous carcinoma until proven otherwise; investigate with FNAC or core biopsy, never open excision first.`,
    `Nodal spread follows predictable levels: oral cavity to I–III, larynx, oropharynx and hypopharynx to II–IV, nasopharynx to II, V and retropharyngeal nodes; early glottic cancer rarely spreads to nodes.`,
    `The AJCC eighth edition added depth of invasion to oral cavity T staging, extranodal extension to N staging, and a separate system for p16-positive oropharyngeal cancer.`,
    `Early disease (stage I–II) is treated with a single modality; locally advanced disease (stage III–IVB) needs combined-modality treatment planned by a multidisciplinary team.`,
    `Concurrent cisplatin with radiotherapy improves survival in locally advanced disease; postoperative chemoradiotherapy is indicated for involved margins or extranodal extension.`,
    `Elective neck dissection improves survival in early oral cavity cancer (D'Cruz 2015); the neck is treated electively when the risk of occult disease exceeds about 15–20%.`,
    `Neck dissections are classified as radical, modified radical, selective and extended, defined by the levels removed and the non-lymphatic structures sacrificed.`,
    `The pectoralis major myocutaneous flap remains the workhorse regional flap in resource-limited settings; free flaps give the best functional results where microsurgery is available.`,
    `Dental assessment before radiotherapy, early nutritional support, airway planning and life-long surveillance for recurrence and second primaries are essential parts of care.`,
  ],

  examTips: [
    `Be able to draw the cervical lymph node levels and name the primary sites that drain to each, including the retropharyngeal nodes for nasopharyngeal and pharyngeal cancers.`,
    `In a "neck lump in an adult" long case or OSCE, state clearly that FNAC is the first tissue test and explain why open biopsy is avoided; then describe the search for the primary.`,
    `Know the eighth edition TNM changes (DOI, ENE, p16-positive oropharynx) and be able to stage a given clinical scenario, including the different meaning of ENE in clinical and pathological staging.`,
    `Quote the landmark trials by name and finding: VA larynx trial and RTOG 91-11 (organ preservation), EORTC 22931 and RTOG 9501 (postoperative chemoradiotherapy for margins and ENE), Bonner (cetuximab), D'Cruz (elective neck dissection), PET-NECK (surveillance), KEYNOTE-048 (pembrolizumab).`,
    `Classify neck dissection using the AHNS/AAO–HNS system, and list the three non-lymphatic structures removed in a radical neck dissection.`,
    `When discussing management in the fellowship examination, address the Nigerian context explicitly: late presentation, radiotherapy access, cost, pectoralis major reconstruction and early palliative care.`,
  ],

  clinicalPearls: [
    `Unilateral otitis media with effusion in an adult, especially with a neck node, is nasopharyngeal carcinoma until proven otherwise: examine the postnasal space.`,
    `Referred otalgia with a normal ear examination is a classic symptom of oropharyngeal, laryngeal or hypopharyngeal cancer.`,
    `A cystic lateral neck mass in an adult over 40 is far more likely to be a cystic metastasis (often from an HPV-positive oropharyngeal or papillary thyroid primary) than a branchial cyst.`,
    `Palpate, do not just look: induration in the tongue or floor of mouth often extends well beyond the visible ulcer and determines the resection margin.`,
    `A "dental abscess" or loose tooth that does not settle after extraction, or a socket that does not heal, should be biopsied: gingival cancer often presents to the dentist first.`,
    `Image before you biopsy where possible: post-biopsy oedema and inflammation can exaggerate tumour extent on CT, MRI and PET.`,
    `A small sentinel bleed from the neck or mouth in an irradiated patient with a wound breakdown or fistula is a warning of impending carotid blowout: admit, cross-match and plan intervention.`,
    `Arrange dental extraction of unsalvageable teeth before radiotherapy starts; extraction after radiotherapy is a common trigger for osteoradionecrosis.`,
  ],

  commonMistakes: [
    `Excising a persistent adult neck lump as the first diagnostic step, before FNAC and a search for the primary, which compromises later neck treatment.`,
    `Treating persistent hoarseness, sore throat or an oral ulcer with repeated courses of antibiotics for weeks or months instead of referring for laryngoscopy or biopsy.`,
    `Giving a trial of antituberculous therapy for a neck mass without obtaining cytology or histology first.`,
    `Staging p16-positive oropharyngeal cancer with the non-HPV TNM system, or failing to request p16 testing at all.`,
    `Taking a biopsy of an obstructing laryngeal tumour under general anaesthesia without a plan for the airway, provoking acute obstruction.`,
    `Starting radiotherapy without a prior dental assessment, then extracting teeth from an irradiated mandible.`,
    `Removing the specimen without orienting and labelling it, so the pathologist cannot report which margin is involved or which nodal level is positive.`,
    `Assuming that all head and neck cancers are squamous cell carcinoma and proceeding to radical surgery for a lymphoma, especially Burkitt lymphoma of the jaw in a child.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Watkinson JC, Clarke RW, eds. Scott-Brown's Otorhinolaryngology and Head and Neck Surgery. 8th ed. Boca Raton: CRC Press; 2018.`,
    `Shah JP, Patel SG, Singh B, Wong RJ. Jatin Shah's Head and Neck Surgery and Oncology. 5th ed. Philadelphia: Elsevier; 2019.`,
    `Amin MB, Edge SB, Greene FL, et al., eds. AJCC Cancer Staging Manual. 8th ed. New York: Springer; 2017.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Head and Neck Cancers. Current version. Available at nccn.org.`,
    `Ang KK, Harris J, Wheeler R, et al. Human papillomavirus and survival of patients with oropharyngeal cancer. N Engl J Med. 2010;363(1):24–35.`,
    `Bernier J, Domenge C, Ozsahin M, et al. Postoperative irradiation with or without concomitant chemotherapy for locally advanced head and neck cancer. N Engl J Med. 2004;350(19):1945–1952.`,
    `Cooper JS, Pajak TF, Forastiere AA, et al. Postoperative concurrent radiotherapy and chemotherapy for high-risk squamous-cell carcinoma of the head and neck. N Engl J Med. 2004;350(19):1937–1944.`,
    `Department of Veterans Affairs Laryngeal Cancer Study Group. Induction chemotherapy plus radiation compared with surgery plus radiation in patients with advanced laryngeal cancer. N Engl J Med. 1991;324(24):1685–1690.`,
    `Forastiere AA, Goepfert H, Maor M, et al. Concurrent chemotherapy and radiotherapy for organ preservation in advanced laryngeal cancer. N Engl J Med. 2003;349(22):2091–2098.`,
    `Bonner JA, Harari PM, Giralt J, et al. Radiotherapy plus cetuximab for squamous-cell carcinoma of the head and neck. N Engl J Med. 2006;354(6):567–578.`,
    `D'Cruz AK, Vaish R, Kapre N, et al. Elective versus therapeutic neck dissection in node-negative oral cancer. N Engl J Med. 2015;373(6):521–529.`,
    `Pignon JP, le Maître A, Maillard E, Bourhis J; MACH-NC Collaborative Group. Meta-analysis of chemotherapy in head and neck cancer (MACH-NC): an update on 93 randomised trials and 17,346 patients. Radiother Oncol. 2009;92(1):4–14.`,
    `Mehanna H, Wong WL, McConkey CC, et al. PET-CT surveillance versus neck dissection in advanced head and neck cancer. N Engl J Med. 2016;374(15):1444–1454.`,
    `Burtness B, Harrington KJ, Greil R, et al. Pembrolizumab alone or with chemotherapy versus cetuximab with chemotherapy for recurrent or metastatic squamous cell carcinoma of the head and neck (KEYNOTE-048). Lancet. 2019;394(10212):1915–1928.`,
    `Robbins KT, Clayman G, Levine PA, et al. Neck dissection classification update: revisions proposed by the American Head and Neck Society and the American Academy of Otolaryngology–Head and Neck Surgery. Arch Otolaryngol Head Neck Surg. 2002;128(7):751–758.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man who has smoked 30 pack-years presents with a painless, firm, 3 cm mass in the left upper jugular region that has grown over two months. Oral examination is unremarkable. What is the most appropriate next step?`,
      options: [
        `Excision biopsy of the neck mass under general anaesthesia`,
        `Fine-needle aspiration cytology of the mass and flexible nasendoscopy`,
        `A two-week course of oral amoxicillin-clavulanate and review`,
        `Empirical antituberculous therapy for six months`,
        `Reassurance and review in three months`,
      ],
      correctAnswer: 1,
      explanation: `A persistent lateral neck mass in an adult smoker is metastatic squamous carcinoma until proven otherwise. FNAC gives a tissue diagnosis without disturbing the neck, and nasendoscopy looks for the primary in the nasopharynx, oropharynx, larynx and hypopharynx. Excision biopsy as the first step seeds tumour and compromises later neck dissection. Antibiotics delay diagnosis, and a two-month history already argues against infection. Empirical antituberculous treatment without tissue is unacceptable. Reassurance is unsafe.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old Nigerian trader presents with a right neck mass, blood-stained nasal discharge and right-sided hearing loss. Otoscopy shows a dull, retracted right tympanic membrane with an effusion. Which investigation on a node aspirate would most strongly support the likely primary site?`,
      options: [
        `Strong diffuse p16 immunohistochemistry`,
        `Thyroglobulin immunostaining`,
        `Ziehl–Neelsen staining for acid-fast bacilli`,
        `Epstein–Barr virus encoded RNA (EBER) in situ hybridisation`,
        `Calcitonin immunostaining`,
      ],
      correctAnswer: 3,
      explanation: `Unilateral middle ear effusion in an adult with epistaxis and a neck node strongly suggests nasopharyngeal carcinoma, which obstructs the Eustachian tube. The non-keratinising type is almost universally EBV-associated, and EBER positivity in a node points to a nasopharyngeal primary. p16 positivity points to an HPV-associated oropharyngeal primary. Thyroglobulin and calcitonin would indicate differentiated and medullary thyroid cancer respectively. Ziehl–Neelsen staining tests for tuberculosis, which does not explain the effusion and nasal bleeding.`,
    },
    {
      id: 'q3',
      question: `A 62-year-old woman has a 1.8 cm ulcer on the lateral border of the oral tongue. Excision histology shows squamous cell carcinoma with a depth of invasion of 7 mm. The neck is clinically and radiologically negative. What is her pathological T category under the AJCC eighth edition?`,
      options: [
        `T2`,
        `T1`,
        `T3`,
        `T4a`,
        `Tis`,
      ],
      correctAnswer: 0,
      explanation: `In the eighth edition, oral cavity T stage combines size and depth of invasion. A tumour 2 cm or less is T1 only if the DOI is 5 mm or less; with a DOI over 5 mm and up to 10 mm it becomes T2. T3 needs a tumour over 4 cm or a DOI over 10 mm. T4a requires invasion of cortical bone, maxillary sinus or facial skin. Tis is carcinoma in situ, which does not apply to an invasive tumour.`,
    },
    {
      id: 'q4',
      question: `A 40-year-old non-smoker has a 1.5 cm right tonsillar carcinoma that is strongly p16-positive, with three ipsilateral level II nodes, the largest 4 cm, and no distant metastasis. What is his clinical N category under the AJCC eighth edition?`,
      options: [
        `N2b`,
        `N2a`,
        `N3a`,
        `N2`,
        `N1`,
      ],
      correctAnswer: 4,
      explanation: `For p16-positive oropharyngeal cancer the eighth edition uses a separate clinical N system: N1 is one or more ipsilateral nodes, none larger than 6 cm; N2 is contralateral or bilateral nodes up to 6 cm; N3 is any node over 6 cm. Multiple ipsilateral nodes up to 4 cm are therefore N1, and with a T1 primary he is stage I. N2b and N2a belong to the non-HPV system and would wrongly upstage him. N3a also belongs to the non-HPV system.`,
    },
    {
      id: 'q5',
      question: `After resection of a T3 floor-of-mouth cancer with neck dissection, histology shows a 1 mm closest margin, two positive level II nodes and extranodal extension in one of them. The patient is fit with normal renal function. What is the most appropriate adjuvant treatment?`,
      options: [
        `Observation with three-monthly review`,
        `Postoperative radiotherapy alone`,
        `Postoperative radiotherapy with concurrent cisplatin`,
        `Postoperative cetuximab alone`,
        `Six cycles of adjuvant cisplatin and fluorouracil without radiotherapy`,
      ],
      correctAnswer: 2,
      explanation: `The EORTC 22931 and RTOG 9501 trials, and their pooled analysis, showed that adding concurrent cisplatin to postoperative radiotherapy improves outcome in high-risk patients, with the clearest benefit in those with involved margins or extranodal extension. This patient has ENE and a margin under the clear threshold, so chemoradiotherapy is indicated. Radiotherapy alone undertreats him. Observation is inappropriate given these adverse features. Cetuximab alone and chemotherapy alone without radiotherapy are not standard adjuvant treatments.`,
    },
    {
      id: 'q6',
      question: `A 66-year-old man with a T1a glottic squamous cell carcinoma confined to the middle third of one mobile vocal cord asks about treatment of his neck. Which statement best guides management of the clinically N0 neck?`,
      options: [
        `No elective neck treatment is needed because the glottis has sparse lymphatics and occult nodal disease is rare`,
        `Bilateral elective selective neck dissection of levels II–IV is required`,
        `Elective radiotherapy to both sides of the neck is required`,
        `Ipsilateral elective supraomohyoid neck dissection is required`,
        `Elective central compartment neck dissection is required`,
      ],
      correctAnswer: 0,
      explanation: `The true vocal cords have very sparse lymphatic drainage, so the risk of occult nodal metastasis in T1–T2 glottic cancer is low, well below the threshold of about 15–20% that justifies elective neck treatment. The primary is treated with radiotherapy or transoral laser surgery, and the neck is observed. Bilateral selective dissection or nodal irradiation would be appropriate for supraglottic cancer, which drains richly and bilaterally. Supraomohyoid dissection targets oral cavity drainage, and central compartment dissection suits subglottic or thyroid disease.`,
    },
    {
      id: 'q7',
      question: `A 52-year-old woman has a 2.5 cm squamous cell carcinoma of the lateral oral tongue with DOI 6 mm and a clinically and radiologically N0 neck. She is fit for surgery. Which management of the neck is best supported by randomised evidence?`,
      options: [
        `Watchful waiting with therapeutic neck dissection only if nodes appear`,
        `Radical neck dissection`,
        `Elective selective neck dissection at the time of primary resection`,
        `Elective neck irradiation alone, without surgery to the primary`,
        `Ultrasound surveillance every year`,
      ],
      correctAnswer: 2,
      explanation: `The randomised trial by D'Cruz and colleagues in early oral cancer showed that elective neck dissection at the time of primary surgery improved overall survival compared with watchful waiting and therapeutic dissection at relapse. A selective dissection, usually levels I–III or I–IV for the tongue, is appropriate. Radical neck dissection causes unnecessary morbidity in an N0 neck. Primary surgery is standard for oral cavity cancer, so neck irradiation without resection is inappropriate. Annual surveillance is far too infrequent.`,
    },
    {
      id: 'q8',
      question: `During a left modified radical neck dissection, the surgeon preserves the spinal accessory nerve and internal jugular vein but removes the sternocleidomastoid muscle together with levels I–V. How is this dissection classified?`,
      options: [
        `Radical neck dissection`,
        `Modified radical neck dissection type I`,
        `Selective lateral neck dissection`,
        `Modified radical neck dissection type III`,
        `Modified radical neck dissection type II`,
      ],
      correctAnswer: 4,
      explanation: `Modified radical neck dissections remove levels I–V but preserve one or more of the three non-lymphatic structures sacrificed in a radical dissection. Type I preserves the accessory nerve alone; type II preserves the accessory nerve and internal jugular vein; type III (functional) preserves all three, including the sternocleidomastoid. A radical neck dissection removes all three structures. A selective lateral dissection removes only levels II–IV. Current practice often simply names the levels and structures removed.`,
    },
    {
      id: 'q9',
      question: `A 64-year-old man with a T3 N0 glottic cancer and fixed left vocal cord wishes to keep his voice. He has normal renal function and a functioning larynx without aspiration. Which treatment offers the best chance of larynx preservation without compromising survival?`,
      options: [
        `Total laryngectomy followed by postoperative radiotherapy`,
        `Concurrent cisplatin-based chemoradiotherapy, with salvage laryngectomy if disease persists`,
        `Radiotherapy alone, with no plan for salvage surgery`,
        `Induction chemotherapy alone`,
        `Cetuximab monotherapy`,
      ],
      correctAnswer: 1,
      explanation: `The VA larynx trial showed that a non-surgical approach could preserve the larynx without compromising survival, and RTOG 91-11 showed that concurrent cisplatin chemoradiotherapy achieved the highest larynx preservation rate. Salvage laryngectomy must remain available for persistent or recurrent disease. Total laryngectomy is preferred for T4a disease or a non-functioning larynx, neither of which applies here. Radiotherapy alone gives lower preservation rates, and induction chemotherapy alone or cetuximab alone are not definitive treatments.`,
    },
    {
      id: 'q10',
      question: `A 70-year-old man with a large supraglottic tumour has audible stridor at rest and an oxygen saturation of 93% on air. The theatre list for biopsy and staging is tomorrow. What is the safest plan for his airway?`,
      options: [
        `Rapid sequence induction and direct laryngoscopic biopsy as planned`,
        `Send him home on oral steroids and readmit for surgery next week`,
        `Inhalational induction and emergency cricothyroidotomy only if intubation fails`,
        `Awake tracheostomy under local anaesthesia, followed by examination under anaesthesia and biopsy`,
        `Biopsy under topical anaesthesia in the outpatient clinic`,
      ],
      correctAnswer: 3,
      explanation: `A patient with stridor at rest from an obstructing supraglottic tumour may lose his airway at induction or after biopsy-induced oedema. Securing a surgical airway under local anaesthesia while he breathes spontaneously, then proceeding to examination and biopsy, is safest. Rapid sequence induction risks a cannot-intubate, cannot-oxygenate situation. Sending him home risks sudden obstruction. Relying on rescue cricothyroidotomy through or near tumour is hazardous. Outpatient biopsy can precipitate obstruction without a secured airway.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old man with an anterior floor-of-mouth cancer is being planned for surgery. CT shows tumour abutting the lingual cortex of the mandible with minimal superficial erosion; the medullary cavity and inferior alveolar canal are uninvolved, and he has his own teeth with good mandibular height. Which bony procedure is most appropriate?`,
      options: [
        `Segmental mandibulectomy with fibula free flap`,
        `Hemimandibulectomy including the condyle`,
        `Marginal (rim) mandibulectomy`,
        `Total mandibulectomy`,
        `No bone resection; mucosal excision alone`,
      ],
      correctAnswer: 2,
      explanation: `When tumour abuts or minimally erodes the cortex without medullary or canal involvement, and adequate mandibular height remains, a marginal mandibulectomy achieves clearance while preserving mandibular continuity. Segmental resection is reserved for gross medullary invasion, canal involvement, previous radiotherapy or an atrophic jaw. Hemimandibulectomy and total mandibulectomy are excessive. Mucosal excision alone would leave tumour at the bony margin, because the tumour is already abutting the cortex.`,
    },
    {
      id: 'q12',
      question: `A 48-year-old man has a hemiglossectomy defect after resection of a lateral tongue cancer at a Nigerian centre without microsurgical facilities. Which reconstruction is the most appropriate reliable option?`,
      options: [
        `Pectoralis major myocutaneous flap`,
        `Radial forearm free flap`,
        `Split-thickness skin graft to the entire defect with a bolster`,
        `Leave the defect to heal by secondary intention`,
        `Fibula osteocutaneous free flap`,
      ],
      correctAnswer: 0,
      explanation: `The pectoralis major myocutaneous flap is reliable, quick and requires no microsurgery; it is the workhorse regional flap in most Nigerian centres and can reconstruct a hemiglossectomy defect, although it is bulkier than ideal. The radial forearm free flap is the ideal thin, pliable option but needs microsurgical facilities that are not available here. A fibula flap is for bony defects. Skin grafting or secondary healing of a large hemiglossectomy defect tethers the tongue and impairs speech and swallowing.`,
    },
    {
      id: 'q13',
      question: `Two days after a left radical neck dissection, the drain output rises to 600 mL per day and turns milky white after the patient starts nasogastric feeding. What is the most likely diagnosis?`,
      options: [
        `Pharyngocutaneous fistula`,
        `Wound infection with pus`,
        `Cerebrospinal fluid leak`,
        `Chyle leak from injury to the thoracic duct`,
        `Parotid salivary fistula`,
      ],
      correctAnswer: 3,
      explanation: `Milky drain fluid that increases with enteral feeding after a left-sided neck dissection is characteristic of a chyle leak from the thoracic duct, which joins the left venous angle in level IV. It is confirmed by triglycerides or chylomicrons in the fluid. Management starts with a medium-chain triglyceride diet or parenteral nutrition, pressure and octreotide, with re-exploration for persistent high output. A pharyngocutaneous fistula drains saliva. Pus would be accompanied by fever and wound erythema.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old man is due to start radical radiotherapy for a T2 N1 oropharyngeal carcinoma. He has several grossly carious, unrestorable lower molars. When and how should his dental problems be managed?`,
      options: [
        `Extract the teeth three months after completion of radiotherapy`,
        `Extract unsalvageable teeth before radiotherapy, allowing time for healing`,
        `Leave the teeth alone; dental care is irrelevant to radiotherapy`,
        `Extract all teeth, including healthy ones, during the radiotherapy course`,
        `Defer all dental care for at least five years after radiotherapy`,
      ],
      correctAnswer: 1,
      explanation: `Radiation reduces the vascularity of the mandible, and extraction of teeth after radiotherapy is a common trigger for osteoradionecrosis. Unsalvageable teeth should be extracted before treatment, ideally allowing about two weeks for healing, and the patient should receive fluoride and regular dental review for radiation caries. Extraction after radiotherapy is precisely what should be avoided. Ignoring dental disease, clearing healthy teeth unnecessarily, or deferring all care for years exposes the patient to caries and infection.`,
    },
    {
      id: 'q15',
      question: `A 68-year-old man is three weeks into chemoradiotherapy for hypopharyngeal cancer. He has lost 6 kg, has severe odynophagia and grade 3 mucositis, and is taking little by mouth. What is the most appropriate action regarding his nutrition?`,
      options: [
        `Stop radiotherapy until he can eat normally again`,
        `Prescribe oral multivitamins and continue as before`,
        `Start total parenteral nutrition through a peripheral line`,
        `Advise a liquid diet and review in one month`,
        `Establish enteral feeding by nasogastric tube or gastrostomy and give adequate analgesia`,
      ],
      correctAnswer: 4,
      explanation: `Severe mucositis and weight loss during chemoradiotherapy require prompt enteral feeding, by nasogastric tube or gastrostomy, together with effective analgesia, often opioids. The gut works, so enteral feeding is preferred to parenteral nutrition, which carries more complications. Interrupting radiotherapy prolongs overall treatment time and reduces tumour control through accelerated repopulation. Multivitamins and a liquid diet do not address his calorie and protein deficit, and waiting a month allows dangerous further weight loss.`,
    },
    {
      id: 'q16',
      question: `A 56-year-old woman with a squamous cell carcinoma metastatic to a right level II node has no visible primary on clinical examination and nasendoscopy. The node is strongly p16-positive. Where is the primary most likely to be found?`,
      options: [
        `Glottic larynx`,
        `Pyriform fossa`,
        `Lateral border of the oral tongue`,
        `Tonsil or base of tongue`,
        `Maxillary sinus`,
      ],
      correctAnswer: 3,
      explanation: `HPV-associated cancers arise in the reticulated epithelium of the tonsillar and base of tongue crypts, often as a small occult primary with a large, sometimes cystic, level II node. Strong p16 positivity in a nodal metastasis therefore points to the oropharynx, and work-up should include imaging, panendoscopy, tonsillectomy and, in selected cases, tongue base mucosectomy. The glottis rarely metastasises early. Pyriform fossa, oral tongue and maxillary sinus primaries are usually HPV-negative and are usually visible or detectable on imaging.`,
    },
    {
      id: 'q17',
      question: `A 47-year-old man presents with right facial numbness, diplopia from a right lateral rectus palsy and a right upper neck node. Which primary tumour best explains this combination?`,
      options: [
        `Carcinoma of the right tonsil`,
        `Nasopharyngeal carcinoma`,
        `Carcinoma of the right pyriform fossa`,
        `Carcinoma of the glottis`,
        `Pleomorphic adenoma of the parotid`,
      ],
      correctAnswer: 1,
      explanation: `Nasopharyngeal carcinoma spreads upward through the foramen lacerum and skull base to the cavernous sinus, where it involves the abducent nerve (lateral rectus palsy) and the trigeminal nerve (facial numbness); level II and V nodes are common at presentation. Tonsillar carcinoma rarely produces these cranial neuropathies early. Pyriform fossa and glottic cancers affect swallowing and voice, not orbital or facial sensory nerves. A pleomorphic adenoma is benign and does not cause cranial neuropathies.`,
    },
    {
      id: 'q18',
      question: `A 59-year-old man with a T4a N2c laryngeal cancer, with destruction of the thyroid cartilage, extralaryngeal spread and a tracheostomy already in place for stridor, is fit for surgery. What is the most appropriate primary treatment?`,
      options: [
        `Total laryngectomy with bilateral neck dissection, followed by postoperative radiotherapy or chemoradiotherapy`,
        `Concurrent chemoradiotherapy for larynx preservation`,
        `Transoral laser microsurgery`,
        `Radiotherapy alone`,
        `Palliative care only`,
      ],
      correctAnswer: 0,
      explanation: `T4a laryngeal cancer with cartilage destruction and extralaryngeal spread, and a non-functioning larynx needing tracheostomy, are recognised indications for primary total laryngectomy rather than organ preservation, which gives poorer control in such tumours. Bilateral neck dissection treats the N2c disease, and adjuvant therapy follows according to pathology. Transoral laser microsurgery is for selected early tumours. Radiotherapy alone undertreats him. He is fit and potentially curable, so palliation alone is inappropriate.`,
    },
    {
      id: 'q19',
      question: `Four months after salvage surgery and previous radiotherapy for a neck recurrence, a patient with an orocutaneous fistula has a brief, self-limiting bleed of bright red blood from the neck wound. What does this most likely represent, and what is the priority?`,
      options: [
        `Granulation tissue bleeding; apply silver nitrate and discharge`,
        `Minor venous ooze; change the dressing daily`,
        `Tumour recurrence; arrange routine outpatient biopsy`,
        `Anticoagulant effect; stop aspirin and review in a week`,
        `A sentinel bleed heralding carotid blowout; admit, secure access, cross-match and plan urgent intervention`,
      ],
      correctAnswer: 4,
      explanation: `A self-limiting arterial bleed in an irradiated neck with a fistula and wound breakdown is a classic sentinel bleed preceding carotid blowout, which carries a high mortality. The patient should be admitted with large-bore access, cross-matched blood and an urgent plan for endovascular stenting or surgical ligation. Treating it as granulation tissue bleeding, a venous ooze or an anticoagulant effect falsely reassures. Recurrence may coexist, but a routine outpatient biopsy ignores the immediate threat to life.`,
    },
    {
      id: 'q20',
      question: `A 12-year-old boy from a rural area presents with a rapidly enlarging, painless swelling of the left mandible over four weeks, with loosening of teeth. What is the most appropriate approach?`,
      options: [
        `Immediate hemimandibulectomy and reconstruction`,
        `Incision and drainage for presumed dental abscess`,
        `Biopsy for histology, followed by chemotherapy if confirmed as Burkitt lymphoma`,
        `Radical neck dissection`,
        `Observation for three months`,
      ],
      correctAnswer: 2,
      explanation: `A rapidly growing jaw mass in a child in a malaria-endemic region suggests endemic Burkitt lymphoma, which is highly chemosensitive. The priority is tissue diagnosis by biopsy, then chemotherapy under paediatric oncology with attention to tumour lysis syndrome. Radical surgery such as hemimandibulectomy or neck dissection is inappropriate and mutilating for a chemosensitive lymphoma. Incision and drainage of a presumed abscess delays diagnosis. Observation allows a tumour with a very short doubling time to progress.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man completed concurrent chemoradiotherapy for a T2 N2a oropharyngeal cancer. A PET-CT performed 12 weeks later shows complete metabolic response in the primary and neck, with a small residual node of 1.2 cm without increased uptake. What is the most appropriate management of the neck?`,
      options: [
        `Planned bilateral modified radical neck dissection`,
        `Further concurrent chemotherapy`,
        `Immediate re-irradiation`,
        `Open excision biopsy of the residual node`,
        `Continued clinical and imaging surveillance`,
      ],
      correctAnswer: 4,
      explanation: `The PET-NECK trial showed that PET-CT guided surveillance after chemoradiotherapy, with neck dissection only for incomplete or equivocal response, gave survival equivalent to planned neck dissection while avoiding many operations. A small residual node without metabolic activity after complete response can be safely observed. Planned neck dissection adds morbidity without benefit here. Further chemotherapy and re-irradiation are not indicated for a complete response, and open biopsy of an irradiated neck node is unnecessary and risks wound problems.`,
    },
    {
      id: 'q22',
      question: `A 54-year-old man with a T2 N0 lateral tongue cancer had a selective neck dissection. Pathology shows a 3 mm metastasis in a level III node but no nodes in levels I or II. Which concept best explains this finding?`,
      options: [
        `Field cancerisation`,
        `Haematogenous spread`,
        `Skip metastasis`,
        `Perineural spread along the lingual nerve`,
        `Retrograde lymphatic flow from the larynx`,
      ],
      correctAnswer: 2,
      explanation: `Oral tongue cancers occasionally metastasise directly to level III or IV without involving levels I and II, a phenomenon called skip metastasis. This is why many surgeons extend the elective neck dissection to level IV in tongue cancer. Field cancerisation explains second primary tumours, not nodal patterns. Haematogenous spread produces distant metastases, not isolated cervical nodes. Perineural spread travels along nerves towards the skull base, and retrograde flow from the larynx is not relevant to a tongue primary.`,
    },
    {
      id: 'q23',
      question: `A 72-year-old woman with multiple comorbidities, ECOG performance status 2 and a creatinine clearance of 40 mL/min has a stage III non-HPV oropharyngeal carcinoma. She is offered definitive radiotherapy. Which statement about adding concurrent chemotherapy is most accurate?`,
      options: [
        `High-dose three-weekly cisplatin should be given because it doubles survival at all ages`,
        `The benefit of concurrent chemotherapy is smaller above 70 years, and her renal function makes cisplatin unsuitable`,
        `Cetuximab has been shown to be superior to cisplatin in all patients`,
        `Concurrent docetaxel, cisplatin and fluorouracil is the standard for elderly patients`,
        `Chemotherapy should be given instead of radiotherapy`,
      ],
      correctAnswer: 1,
      explanation: `The MACH-NC meta-analysis showed that the survival benefit of concurrent chemotherapy decreases with age and is small above 70 years, while toxicity rises. A creatinine clearance of 40 mL/min makes cisplatin unsuitable, so radiotherapy alone, or radiotherapy with a non-cisplatin agent, is reasonable after geriatric assessment. Cisplatin does not double survival. Cetuximab was inferior to cisplatin in HPV-positive patients. TPF is an induction regimen, not a concurrent standard, and chemotherapy alone is not curative.`,
    },
    {
      id: 'q24',
      question: `A 50-year-old man has a 2 cm white patch on the lateral border of his tongue that cannot be wiped off and has been present for four months. He smokes and drinks alcohol. What is the most appropriate initial management?`,
      options: [
        `Incisional biopsy of the lesion, with advice to stop smoking and drinking`,
        `Topical antifungal therapy for two weeks`,
        `Reassurance, since leukoplakia is benign`,
        `Wide local excision with neck dissection`,
        `Radiotherapy to the tongue`,
      ],
      correctAnswer: 0,
      explanation: `Leukoplakia is a potentially malignant disorder, and a persistent lesion on a high-risk site such as the lateral or ventral tongue in a smoker and drinker must be biopsied to grade any dysplasia or detect invasive carcinoma. Risk-factor cessation is essential. Antifungals suit candidiasis, which can be wiped off. Reassurance ignores the malignant potential. Wide excision with neck dissection and radiotherapy would be overtreatment before histology is known.`,
    },
    {
      id: 'q25',
      question: `On the second day after a radial forearm free flap reconstruction of the tongue, the nurse reports that the flap has become dusky and congested, with brisk dark bleeding on pinprick. What is the most appropriate action?`,
      options: [
        `Continue hourly observation and review the next morning`,
        `Apply a warm compress and elevate the head of the bed only`,
        `Start oral aspirin and wait 24 hours`,
        `Return to theatre urgently for exploration of the venous anastomosis`,
        `Remove the flap and allow secondary healing`,
      ],
      correctAnswer: 3,
      explanation: `A dusky, congested flap that bleeds dark blood briskly on pinprick indicates venous congestion, usually from thrombosis at the venous anastomosis, which is the commonest cause of free flap failure. Early re-exploration, ideally within hours, salvages many flaps. Delayed review, warm compresses or oral aspirin alone allow the flap to die. Removing the flap without attempting salvage abandons a reconstruction that can often be rescued and leaves a large defect.`,
    },
  ],
};

export default article;
