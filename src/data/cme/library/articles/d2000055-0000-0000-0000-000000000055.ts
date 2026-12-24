import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Neck Masses in Children: Diagnosis and Management',

  overview: `A 4-year-old boy is brought to the children's outpatient clinic because his mother has noticed "a lump" on the side of his neck for three weeks. She is frightened because a neighbour's child died of "a swelling that turned to cancer". The house officer feels a 2 cm node below the angle of the mandible, mobile and slightly tender, and wonders whether to request an ultrasound, an excision biopsy, a course of antibiotics or anti-tuberculous drugs. Scenes like this happen every week in our clinics, and the decision is rarely as simple as the textbooks make it seem.

A **neck mass** in a child is any palpable or visible swelling between the lower border of the mandible and the clavicles, from the skin surface to the prevertebral fascia, that is abnormal in size, consistency or persistence. The great majority are benign. In most published series from high-income countries, inflammatory and reactive lymph nodes account for the largest share, congenital lesions come second and true neoplasms are a small minority; the figure often quoted is that around nine in ten childhood neck masses are benign. In Nigeria and much of sub-Saharan Africa the pattern is broadly similar, but **tuberculous lymphadenitis, HIV-related lymphadenopathy and lymphoma (including endemic Burkitt lymphoma)** form a larger part of the work than they do in Europe or North America, and children often present late, with larger and more complicated lesions.

The surgeon's job is threefold: to recognise the common benign masses confidently so that children are not subjected to unnecessary operations; to identify the minority with malignancy, airway threat or serious infection quickly and accurately; and to perform the correct operation, once, for congenital lesions that recur when incompletely excised. Three simple organising ideas carry most of the clinical reasoning: **age** (neonate, infant, child, adolescent), **site** (midline, lateral anterior triangle, posterior triangle, parotid, supraclavicular) and **duration and tempo** (days, weeks or months). Combined with a careful examination, these narrow the differential diagnosis to a few possibilities before any investigation is ordered.

This lecture covers the anatomy and embryology that explain where each lesion appears, a classification and differential diagnosis framework, the clinical assessment and red flags for malignancy, the choice and interpretation of investigations, and the specific management of inflammatory, granulomatous, congenital, vascular and neoplastic masses. It ends with an integrated management algorithm and a discussion of practice in resource-limited settings such as ours. Neighbouring subjects, such as adult neck masses, thyroid surgery in detail and the full oncological treatment of lymphoma, are covered in other library articles and are touched on here only where the child with a neck lump needs them.`,

  learningObjectives: [
    'Describe the surgical anatomy of the paediatric neck, including the triangles, the lymph node levels and the nerves at risk during surgery',
    'Explain the embryology of the thyroglossal duct, the pharyngeal (branchial) apparatus and the lymphatic system, and use it to predict the site and course of congenital neck lesions',
    'Construct a differential diagnosis for a neck mass in a child using age, site, duration and physical signs, and list the red flags that suggest malignancy',
    'Select and interpret appropriate investigations, including ultrasound, fine-needle aspiration cytology, Xpert MTB/RIF, chest radiography and excision biopsy, and explain why a chest X-ray is needed before anaesthesia in suspected lymphoma',
    'Outline the management of acute bacterial lymphadenitis, neck abscess, deep neck space infection, tuberculous and non-tuberculous mycobacterial lymphadenitis',
    'Describe the presentation and definitive surgical management of thyroglossal duct cysts (the Sistrunk operation) and branchial cleft anomalies, and the reasons for recurrence',
    'Classify vascular anomalies according to the ISSVA system and outline the management of infantile haemangioma and lymphatic malformation',
    'Recognise the common malignant neck masses of childhood, including Hodgkin and non-Hodgkin lymphoma, Burkitt lymphoma, rhabdomyosarcoma, neuroblastoma and thyroid carcinoma, and plan their initial work-up',
    'Adapt the diagnostic and treatment pathway to a resource-limited setting without compromising safety',
  ],

  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `Neck swellings in childhood are among the commonest reasons for referral to paediatric surgeons, ENT surgeons and plastic surgeons. Most children have palpable cervical lymph nodes at some time, and small nodes are a normal finding rather than a disease. The challenge is to separate the normal from the abnormal, and the benign from the dangerous.`,
      subsections: [
        {
          title: 'Key definitions',
          content: `- **Lymphadenopathy**: lymph nodes that are abnormal in size, number or consistency. In children, a cervical node is generally regarded as enlarged when it is more than 1 cm in its longest diameter; jugulodigastric nodes up to about 1.5 cm are often normal in a well child.
- **Lymphadenitis**: lymphadenopathy caused by inflammation within the node itself, usually from infection, with tenderness and sometimes overlying erythema.
- **Acute** lymphadenopathy lasts less than 2 weeks, **subacute** 2–6 weeks and **chronic** more than 6 weeks. These cut-offs are conventions, but they are useful when planning when to investigate.
- **Congenital neck mass**: a lesion arising from an embryological remnant or developmental error (thyroglossal duct cyst, branchial anomaly, dermoid, teratoma, vascular malformation), whether or not it is visible at birth.
- **Vascular tumour** versus **vascular malformation**: tumours (for example infantile haemangioma) arise by cellular proliferation and may regress; malformations (for example lymphatic or venous malformation) are errors of vessel development that grow with the child and never involute.`,
        },
        {
          title: 'How common, and how often malignant?',
          content: `Published series consistently show that inflammatory and reactive conditions are the commonest cause of a neck mass in children, followed by congenital lesions, with malignant tumours forming a small minority. The proportion that is malignant depends heavily on the setting: series from general paediatric clinics report very low rates, whereas series of children who underwent biopsy at tertiary centres report much higher rates because they are pre-selected. Students should avoid quoting a single figure as if it were universal.

Among **congenital** neck lesions, the thyroglossal duct cyst is the commonest, and second branchial cleft anomalies are the commonest lateral congenital lesion. Among **malignant** childhood neck masses, lymphoma (Hodgkin and non-Hodgkin) is the commonest overall; in younger children, neuroblastoma and rhabdomyosarcoma feature more prominently, and in adolescents Hodgkin lymphoma and thyroid carcinoma predominate.

In Nigeria and West Africa, hospital series of childhood neck masses repeatedly identify tuberculous lymphadenitis as an important cause of chronic cervical lymphadenopathy, and Burkitt lymphoma (endemic in the malaria belt and strongly associated with Epstein–Barr virus) as an important childhood malignancy presenting in the head and neck, classically in the jaw. Paediatric HIV infection adds generalised lymphadenopathy, atypical mycobacterial disease and HIV-associated lymphoma to the differential. These patterns, rather than exact percentages, should shape your thinking in an African clinic.`,
        },
        {
          title: 'Why the paediatric approach differs',
          content: `In adults, a persistent lateral neck lump is metastatic squamous carcinoma until proved otherwise, and open biopsy is avoided until a primary has been sought. In children, the pre-test probability of malignancy is far lower, metastatic squamous carcinoma is exceptional, and most masses can be diagnosed clinically and with ultrasound. Conversely, a child cannot describe symptoms well, airway compromise can develop very quickly in a small airway, and the consequences of a missed lymphoma or a misdiagnosed congenital lesion (for example incision and drainage of an infected branchial cyst, which then recurs as a chronic sinus) are significant. The paediatric approach therefore leans on observation with a defined review date for low-risk lesions, and early, decisive biopsy for high-risk ones.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Paediatric Neck',
      content: `The anatomy of the neck explains the clinical signs of each lesion and the risks of surgery. A child's neck is short, the hyoid and larynx are higher than in the adult, the skin is thin and the vital structures lie close to the surface, so careless dissection is punished quickly.`,
      subsections: [
        {
          title: 'Triangles of the neck',
          content: `The sternocleidomastoid muscle divides each side of the neck into an anterior and a posterior triangle.

- The **anterior triangle** is bounded by the midline, the lower border of the mandible and the anterior border of sternocleidomastoid. It is subdivided into the submental, submandibular (digastric), carotid and muscular triangles. It contains the submandibular gland, the carotid sheath, the hypoglossal nerve and the larynx and thyroid.
- The **posterior triangle** is bounded by the posterior border of sternocleidomastoid, the anterior border of trapezius and the middle third of the clavicle. Its roof is the investing layer of deep cervical fascia and its floor the prevertebral fascia over the scalene and levator scapulae muscles. The **spinal accessory nerve** crosses it obliquely, very superficially, from roughly the junction of the upper and middle thirds of the posterior border of sternocleidomastoid to the anterior border of trapezius a few centimetres above the clavicle, and is the structure most often injured during posterior triangle node biopsy.

Midline swellings lie in the submental triangle or over the larynx, thyroid and suprasternal notch. Lateral swellings lie in either triangle, and their relation to sternocleidomastoid is one of the most useful signs in the examination.`,
        },
        {
          title: 'Cervical lymph node levels',
          content: `Lymph nodes are described by the level system used in head and neck surgery. Knowing the drainage area of each level tells you where to look for the source of infection.

| Level | Site | Main drainage area |
|---|---|---|
| IA | Submental triangle | Lower lip, chin, floor of mouth, tip of tongue |
| IB | Submandibular triangle | Face, nose, cheek, upper lip, anterior oral cavity |
| II | Upper jugular, skull base to hyoid | Oropharynx, tonsils, posterior oral cavity, parotid |
| III | Middle jugular, hyoid to cricoid | Larynx, hypopharynx, thyroid |
| IV | Lower jugular, cricoid to clavicle | Thyroid, cervical oesophagus, larynx |
| V | Posterior triangle | Scalp, nasopharynx, posterior neck skin |
| VI | Central compartment | Thyroid, larynx, trachea |

Outside this system lie the **pre-auricular and parotid nodes** (scalp, eyelids, external ear), the **post-auricular and occipital nodes** (scalp; classically enlarged in rubella and scalp infection) and the **supraclavicular nodes**. The left supraclavicular node (Virchow's node) receives lymph from the thoracic duct and drains the abdomen and thorax; the right drains the mediastinum, lungs and oesophagus. A supraclavicular node in a child is regarded as abnormal and is a strong indication for biopsy.`,
        },
        {
          title: 'Fascial spaces and nerves at risk',
          content: `The deep cervical fascia has an investing layer, a pretracheal (visceral) layer and a prevertebral layer, with the carotid sheath formed from all three. Between them lie potential spaces through which infection spreads.

- The **retropharyngeal space** lies between the buccopharyngeal fascia and the alar fascia. In young children it contains lymph nodes draining the nasopharynx, adenoids and sinuses; these nodes regress with age, which is why retropharyngeal abscess is mainly a disease of children under about 5 years.
- The **danger space** lies behind the alar fascia and extends to the diaphragm, so infection here can track into the posterior mediastinum.
- The **parapharyngeal space** is an inverted pyramid lateral to the pharynx, containing the carotid sheath and lower cranial nerves.
- The **submandibular and sublingual spaces** are involved in Ludwig's angina, usually of dental origin.

The nerves most at risk in paediatric neck surgery are the **marginal mandibular branch of the facial nerve** (which can lie below the lower border of the mandible, especially when the head is extended and turned), the **spinal accessory nerve** in the posterior triangle, the **hypoglossal nerve** above the carotid bifurcation, the **vagus** within the carotid sheath, and the **facial nerve trunk** in parotid and first branchial cleft surgery. Incisions in the neck should be placed in or parallel to skin creases and, in the submandibular region, at least two fingerbreadths below the mandible.`,
        },
      ],
    },
    {
      title: 'Embryology That Predicts the Lesion',
      content: `Most congenital neck masses are predictable once the embryology is understood. The examiner asks the embryology not as trivia but because it tells the surgeon where a tract will run and what must be removed to prevent recurrence.`,
      subsections: [
        {
          title: 'Descent of the thyroid',
          content: `The thyroid gland begins as an endodermal diverticulum in the floor of the primitive pharynx at the **foramen caecum**, at the junction of the anterior two-thirds and posterior third of the tongue, during the fourth week of gestation. It descends in the midline anterior to the pharynx, remaining attached to the tongue by the **thyroglossal duct**. The duct passes close to, and often through, the developing hyoid bone, which is why the central part of the hyoid is removed in the Sistrunk operation. The gland reaches its final position in front of the trachea by about the seventh week, and the duct normally involutes by the eighth to tenth week. The pyramidal lobe represents the persistent lower end of the duct.

Failure of the duct to involute leaves epithelium that can secrete and form a **thyroglossal duct cyst** anywhere from the tongue base to the thyroid, most often at or just below the hyoid. Failure of descent leaves **ectopic thyroid**, most often as a lingual thyroid; a midline mass that is actually the child's only thyroid tissue must never be excised without first confirming a normally sited gland.`,
        },
        {
          title: 'The pharyngeal apparatus',
          content: `During the fourth and fifth weeks, the lateral wall of the embryonic head and neck forms a series of **pharyngeal (branchial) arches**, separated externally by **clefts** (lined by ectoderm) and internally by **pouches** (lined by endoderm). Each arch has its own nerve, artery, cartilage and muscles.

| Arch | Nerve | Main derivatives | Related anomaly |
|---|---|---|---|
| First | Mandibular (V3) | Malleus, incus, muscles of mastication; first cleft forms the external auditory canal | First cleft anomaly near the ear and parotid |
| Second | Facial (VII) | Stapes, styloid, lesser horn of hyoid, muscles of facial expression | Second cleft anomaly, the commonest |
| Third | Glossopharyngeal (IX) | Greater horn of hyoid, stylopharyngeus; third pouch forms inferior parathyroids and thymus | Third arch sinus to pyriform fossa |
| Fourth | Vagus, superior laryngeal branch | Thyroid cartilage, pharyngeal constrictors; fourth pouch forms superior parathyroids and ultimobranchial body | Fourth arch sinus to pyriform apex |

Normally, the second arch grows down over the second, third and fourth clefts, enclosing a temporary space called the **cervical sinus of His**, which then disappears. Persistence of part of this system produces a **cyst** (no opening), a **sinus** (one opening, internal or external) or a **fistula** (both openings). The course of a tract follows a simple rule: it passes **deep to the structures derived from its own arch and superficial to those of the next arch**. Thus a second cleft tract passes superficial to the glossopharyngeal and hypoglossal nerves and runs between the internal and external carotid arteries, emerging in the tonsillar fossa.`,
        },
        {
          title: 'Lymphatic and thymic development',
          content: `The lymphatic system develops from venous outgrowths that form paired **jugular lymph sacs** near the junction of the internal jugular and subclavian veins in the sixth week. Failure of parts of these primitive channels to connect normally with the venous system, or abnormal sequestration of lymphatic tissue, produces **lymphatic malformations**, which explains why they are commonest in the posterior triangle and the base of the neck.

The **thymus** arises from the third pharyngeal pouch and descends to the anterior mediastinum. Remnants along this path give rise to **cervical thymic cysts**, which lie along the line of the carotid sheath from the angle of the mandible to the mediastinum and may extend into the chest. Dermoid cysts arise from ectoderm trapped along lines of fusion, especially in the submental region and at the suprasternal notch.`,
        },
      ],
    },
    {
      title: 'Classification and Differential Diagnosis',
      content: `No single classification captures every neck mass, so clinicians use several overlapping frameworks. The two most useful at the bedside are by aetiology and by site, cross-checked against the age of the child.`,
      subsections: [
        {
          title: 'Classification by aetiology',
          content: `| Group | Common examples | Less common examples |
|---|---|---|
| Inflammatory, acute | Reactive (viral) nodes, acute bacterial lymphadenitis, lymph node abscess | Retropharyngeal and parapharyngeal abscess, Ludwig's angina, suppurative parotitis |
| Inflammatory, chronic | Tuberculous lymphadenitis, HIV-associated lymphadenopathy | Non-tuberculous mycobacterial lymphadenitis, cat-scratch disease, toxoplasmosis, Kawasaki disease, Kikuchi disease, Rosai–Dorfman disease |
| Congenital | Thyroglossal duct cyst, second branchial anomaly, dermoid cyst | First, third and fourth branchial anomalies, cervical thymic cyst, teratoma, bronchogenic cyst, plunging ranula, laryngocele |
| Vascular | Infantile haemangioma, lymphatic malformation | Venous malformation, congenital haemangioma, kaposiform haemangioendothelioma, arteriovenous malformation |
| Neoplastic, benign | Lipoma, pilomatricoma, pleomorphic adenoma | Neurofibroma, schwannoma, lipoblastoma |
| Neoplastic, malignant | Hodgkin and non-Hodgkin lymphoma, Burkitt lymphoma | Rhabdomyosarcoma, neuroblastoma, thyroid carcinoma, nasopharyngeal carcinoma, mucoepidermoid carcinoma, Langerhans cell histiocytosis |
| Other | Sternocleidomastoid tumour of infancy, goitre | Ectopic thyroid, cervical rib, prominent transverse process of C1 |`,
        },
        {
          title: 'Classification by site',
          content: `| Site | Most likely | Must consider |
|---|---|---|
| Midline, submental | Submental node, dermoid cyst | Thyroglossal duct cyst, plunging ranula |
| Midline, at or below hyoid | Thyroglossal duct cyst | Dermoid, ectopic thyroid, pyramidal lobe, delphian node |
| Midline, lower neck | Thyroid nodule or goitre | Dermoid at the suprasternal notch, thymic cyst |
| Lateral, upper anterior triangle | Reactive or infected jugulodigastric node | Second branchial cyst, NTM or TB node, lymphoma |
| Anterior border of sternocleidomastoid, lower third | Second branchial sinus or fistula opening | Third or fourth arch sinus |
| Within sternocleidomastoid, infant | Sternocleidomastoid tumour of infancy | Lymphatic malformation, neuroblastoma |
| Posterior triangle | Reactive node (scalp source), lymphatic malformation | TB, lymphoma, nasopharyngeal carcinoma, rhabdomyosarcoma |
| Parotid and pre-auricular | Reactive node, parotitis | First branchial anomaly, haemangioma, pleomorphic adenoma, NTM |
| Supraclavicular | Lymphoma or other malignancy until proved otherwise | TB |
| Left lower neck, recurrent abscess | Third or fourth arch sinus | Acute suppurative thyroiditis |`,
        },
        {
          title: 'Classification by age',
          content: `- **Neonate (first month)**: sternocleidomastoid tumour of infancy, lymphatic malformation, congenital haemangioma, cervical teratoma, neuroblastoma, suppurative parotitis in the sick or dehydrated neonate.
- **Infant (1–12 months)**: infantile haemangioma (appears after birth and proliferates over the first months), lymphatic malformation, acute bacterial lymphadenitis, sternocleidomastoid tumour, neuroblastoma.
- **Pre-school child (1–5 years)**: reactive nodes, acute bacterial lymphadenitis and abscess, retropharyngeal abscess, non-tuberculous mycobacterial lymphadenitis, thyroglossal duct cyst, dermoid, Kawasaki disease, rhabdomyosarcoma.
- **School child (5–12 years)**: reactive nodes, tuberculous lymphadenitis, thyroglossal duct cyst, branchial anomalies, Burkitt lymphoma (classically peaks in middle childhood in endemic areas), non-Hodgkin lymphoma.
- **Adolescent (13–18 years)**: reactive nodes, infectious mononucleosis, tuberculous lymphadenitis, Hodgkin lymphoma, thyroid nodules and carcinoma, branchial cysts (which often first become apparent in older children and young adults), peritonsillar abscess, nasopharyngeal carcinoma.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `A careful history and examination provide the diagnosis in most children. Write down the size of the mass in centimetres, measured with a ruler or calipers, at the first visit; without that baseline, "it is getting smaller" or "it is getting bigger" at review is guesswork.`,
      subsections: [
        {
          title: 'History',
          content: `- **Age at onset and duration**: present at birth (malformation, teratoma, congenital haemangioma), appeared in the first weeks (infantile haemangioma, sternocleidomastoid tumour), or acquired later.
- **Tempo**: hours to days (infection, haemorrhage into a lymphatic malformation), weeks (reactive, mycobacterial, lymphoma), months to years (congenital, benign tumour, slowly growing malignancy). Very rapid growth over days to a few weeks in a school-aged child should prompt thought of Burkitt lymphoma.
- **Fluctuation in size**: lesions that enlarge with upper respiratory tract infections and then shrink suggest a thyroglossal or branchial cyst, or a lymphatic malformation.
- **Local symptoms**: pain, redness, discharge from a skin opening (sinus or fistula), dysphagia, drooling, noisy breathing, change in voice, neck stiffness or torticollis, trismus, ear pain, nasal obstruction or epistaxis (nasopharyngeal pathology).
- **Systemic symptoms**: fever, night sweats, weight loss (B symptoms of lymphoma and TB), pruritus, fatigue, bone pain, bruising or pallor (leukaemia), rash and conjunctivitis (Kawasaki disease), sore throat (infectious mononucleosis).
- **Exposures**: TB contact in the household, BCG vaccination, maternal or child HIV status, contact with cats or kittens (cat-scratch disease), recent dental pain or extraction, scalp infection or lice, insect bites, raw milk.
- **Past and family history**: prior radiation to the head and neck (thyroid cancer risk), family history of thyroid cancer or endocrine neoplasia, immunodeficiency.
- **Treatment already given**: antibiotics (and the response), herbal or traditional incisions or poultices, and especially **corticosteroids**, which can shrink lymphoma temporarily and make histology non-diagnostic.`,
        },
        {
          title: 'Examination of the mass',
          content: `Examine the child sitting on the parent's lap, from behind as well as in front. Describe the mass systematically:

- **Site** (relate it to the midline, the hyoid, sternocleidomastoid and the node levels), **size**, **shape** and **surface**.
- **Tenderness and warmth**: acute inflammation or abscess.
- **Consistency**: soft and cystic (cysts, lymphatic malformation), rubbery (lymphoma, reactive), firm to hard (malignancy, fibrosis, calcified TB), fluctuant (abscess).
- **Mobility and fixity**: fixity to skin or deep structures and matting of nodes suggest TB or malignancy.
- **Overlying skin**: erythema (acute infection), violaceous thin skin (non-tuberculous mycobacteria), sinus or scar (TB, branchial sinus), bluish discoloration (venous malformation, haemangioma), strawberry red raised lesion (superficial haemangioma).
- **Movement with swallowing and tongue protrusion**: a thyroglossal duct cyst moves up with both, because it is attached to the hyoid and tongue base; a thyroid mass moves with swallowing but not with tongue protrusion; a dermoid typically moves with neither, being attached to skin.
- **Transillumination**: positive in macrocystic lymphatic malformation.
- **Compressibility and change with crying or the Valsalva manoeuvre**: venous malformation and laryngocele enlarge; haemangioma may swell when the child cries.
- **Pulsatility or bruit**: carotid body tumour and arteriovenous malformation (both rare in children), or a prominent normal carotid bifurcation in a thin child.`,
        },
        {
          title: 'General and regional examination',
          content: `A neck mass examination is incomplete without the following:

1. Inspection of the scalp, ears, face, eyes and skin for a source of infection that drains to the enlarged node.
2. Examination of the oral cavity, teeth, tonsils and, where possible, the nasopharynx; look for asymmetry of the tonsils, a bulge in the posterior pharyngeal wall, or a lingual thyroid.
3. Examination of all other node groups (axillary, inguinal, epitrochlear) to separate localised from generalised lymphadenopathy.
4. Palpation of the liver and spleen; hepatosplenomegaly suggests infectious mononucleosis, HIV, leukaemia, lymphoma or disseminated TB.
5. Respiratory examination for stridor, tachypnoea, or signs of a mediastinal mass (superior vena cava obstruction with facial plethora and distended neck veins, wheeze, orthopnoea).
6. Eyes for Horner syndrome (ptosis, miosis, anhidrosis), which suggests cervical or thoracic neuroblastoma; heterochromia of the iris suggests a congenital Horner syndrome.
7. Growth parameters and nutritional status, recorded on a growth chart.`,
        },
        {
          title: 'Red flags for malignancy',
          content: `The following features individually raise concern and together make biopsy mandatory:

- Supraclavicular node at any size.
- Node larger than 2 cm that is not clearly inflammatory, or any node that keeps growing after about 2 weeks, or persists without regression after 4–6 weeks.
- Hard, rubbery, fixed or matted nodes, especially if non-tender.
- Systemic features: unexplained fever, drenching night sweats, weight loss of more than 10% over 6 months, pallor, bruising, bone pain.
- Hepatosplenomegaly or generalised lymphadenopathy without an obvious infective cause.
- Abnormal chest radiograph, especially a widened mediastinum or hilar adenopathy.
- Abnormal blood film (blasts, cytopenias) or very high lactate dehydrogenase.
- A neonate or infant with a solid neck mass, especially with Horner syndrome.
- Failure to respond to an appropriate course of antibiotics, with no fluctuance.

No single cut-off is perfect, and different guidelines use slightly different thresholds; the guiding principle is that a node that is getting bigger, harder or more numerous despite time and treatment needs tissue diagnosis.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `Investigations are chosen to answer specific questions: is it cystic or solid, is it a node or not, is it infected, is it mycobacterial, is it malignant, and is it safe to anaesthetise this child? Ordering everything for every child wastes money in a system where families usually pay out of pocket.`,
      subsections: [
        {
          title: 'Blood tests',
          content: `- **Full blood count and film**: neutrophilia in bacterial lymphadenitis; atypical lymphocytes in infectious mononucleosis; blasts, anaemia and thrombocytopenia in leukaemia; lymphopenia in HIV and Hodgkin lymphoma.
- **ESR and C-reactive protein**: non-specific markers of inflammation; very high values in Kawasaki disease, abscess and TB; useful for monitoring response.
- **Lactate dehydrogenase and uric acid**: raised in high-grade lymphomas such as Burkitt lymphoma and reflect tumour burden and the risk of tumour lysis syndrome.
- **Serology**: EBV (heterophile antibody tests are less sensitive in young children, so EBV-specific antibodies are preferred), CMV, toxoplasma, Bartonella henselae where available.
- **HIV testing** with consent and counselling, which is standard practice for chronic lymphadenopathy in our setting.
- **Thyroid function tests** for any thyroid or suspected ectopic thyroid mass.
- **Tuberculin skin test or interferon-gamma release assay**: a strongly positive tuberculin test supports TB; an intermediate reaction is common with non-tuberculous mycobacteria and with prior BCG; a negative test does not exclude TB, especially in malnourished or HIV-infected children.`,
        },
        {
          title: 'Imaging',
          content: `**Ultrasound** is the first-line imaging test for almost every paediatric neck mass. It is cheap, widely available, needs no sedation and involves no radiation. It distinguishes solid from cystic lesions, shows whether a node has a preserved echogenic fatty hilum and normal hilar blood flow (reassuring) or is round, hypoechoic with loss of the hilum, necrosis or peripheral vascularity (concerning), detects abscess cavities suitable for drainage, confirms a normal thyroid before thyroglossal cyst surgery, and diagnoses sternocleidomastoid tumour of infancy and many vascular anomalies with Doppler.

**Plain radiographs**: a lateral soft-tissue neck film shows widening of the prevertebral soft tissue in retropharyngeal abscess (in children, more than about 7 mm at the level of C2, or more than half the width of the adjacent vertebral body, is a commonly used rule of thumb, and the film must be taken in extension during inspiration to avoid false positives). A **chest radiograph** is essential in suspected lymphoma or TB.

**CT with contrast** delineates deep neck space infections and their relation to the great vessels, and stages malignancy; it carries a radiation dose that matters in children. **MRI** is preferred for vascular malformations, soft tissue sarcomas, deep lesions and parotid tumours, but often requires sedation or anaesthesia in young children. **Thyroid scintigraphy** confirms ectopic thyroid tissue. Fistulography and barium swallow have largely been replaced by endoscopy for third and fourth arch sinuses, but a barium swallow can still demonstrate a pyriform sinus tract where endoscopy is unavailable.`,
        },
        {
          title: 'Chest X-ray before anaesthesia',
          content: `A child with suspected lymphoma may have a large **anterior mediastinal mass**. Under general anaesthesia, loss of muscle tone and spontaneous ventilation can allow the mass to compress the trachea, bronchi, heart or great vessels, causing complete airway obstruction or cardiovascular collapse that cannot be reversed by intubation. Deaths have been reported after "simple" node biopsy in such children.

Therefore every child with suspected lymphoma must have a **chest radiograph before any procedure under anaesthesia or sedation**. If a mediastinal mass is found, the anaesthetist and oncologist must be involved before theatre; options include biopsy of a peripheral node under local anaesthesia, ultrasound-guided core biopsy, sampling of a pleural effusion or bone marrow, or, in a critically compromised child, empirical corticosteroids with the understanding that diagnostic yield will fall.`,
        },
        {
          title: 'Tissue diagnosis',
          content: `- **Fine-needle aspiration cytology (FNAC)** is quick, cheap and widely available in Nigerian teaching hospitals. It is excellent for confirming reactive hyperplasia, abscess, granulomatous inflammation with caseation, and for sending material for **acid-fast bacilli staining, Xpert MTB/RIF (or Xpert Ultra) and mycobacterial culture**. Its limitation is that it cannot reliably subtype lymphoma, which requires assessment of node architecture and immunohistochemistry. In children, FNAC may need sedation or a skilled, quick operator.
- **Ultrasound-guided core needle biopsy** gives more tissue and some architecture, and is increasingly used in children, but may still be insufficient for lymphoma classification.
- **Excision biopsy** of the whole node is the gold standard when lymphoma is suspected. Choose the largest, most abnormal and most accessible node (the supraclavicular node if enlarged). Remove it intact without crushing. Send part **fresh in saline** to the laboratory for flow cytometry, cytogenetics and molecular studies where available, part in **formalin** for histology and immunohistochemistry, and part for **mycobacterial and bacterial culture**. Agree in advance with the pathologist what is needed.
- **Bone marrow aspirate and trephine** are part of staging for lymphoma and may provide the diagnosis in leukaemia without the need for node biopsy.`,
        },
        {
          title: 'Technique of cervical node biopsy',
          content: `1. Confirm the indication, review the chest radiograph and obtain informed consent that mentions bleeding, infection, scar, recurrence of lymphadenopathy and specific nerve injury.
2. Mark the node with the child awake, because small nodes can disappear when the neck is extended on the table.
3. Place a skin-crease incision directly over the node; for submandibular nodes keep at least two fingerbreadths below the mandible to protect the marginal mandibular nerve.
4. In the posterior triangle, identify and protect the spinal accessory nerve, which lies just deep to the investing fascia; do not use diathermy blindly near it, and consider a nerve stimulator if available.
5. Dissect on the capsule of the node, ligate or coagulate the hilar vessels, and deliver the node intact.
6. Achieve haemostasis, close in layers with an absorbable subcuticular suture, and divide the specimen as agreed with the laboratory.

Spinal accessory nerve injury causes shoulder droop, pain and inability to abduct the arm above the horizontal because of trapezius paralysis. It is a recognised medicolegal hazard of posterior triangle biopsy and should be explored and repaired early if recognised.`,
        },
      ],
    },
    {
      title: 'Acute Inflammatory Neck Masses',
      content: `Acute inflammatory masses are the commonest neck swellings in children. Most are self-limiting reactive nodes, but suppuration and deep neck space infection can threaten the airway and the great vessels.`,
      subsections: [
        {
          title: 'Reactive lymphadenopathy',
          content: `Reactive (hyperplastic) nodes follow viral upper respiratory tract infections, tonsillitis, dental infection, otitis, scalp infection and skin lesions. They are usually bilateral, small (often under 2 cm), soft to rubbery, mobile and mildly tender. The child is well.

Management is **explanation, reassurance and review**. The parents should be told that nodes may remain palpable for several weeks after an infection. Measure the node, give a review date in 2–4 weeks, and list the warning signs that should bring the child back sooner. Antibiotics are not indicated for reactive nodes without evidence of bacterial infection, and their routine use only delays diagnosis in the rare child with lymphoma.`,
        },
        {
          title: 'Acute bacterial lymphadenitis',
          content: `Acute bacterial lymphadenitis usually affects a single node or group, classically in the submandibular or upper jugular region, in children aged about 1–4 years. The commonest organisms are **Staphylococcus aureus** and **Streptococcus pyogenes** (group A streptococcus); anaerobes are involved when there is dental infection. In neonates, group B streptococcus causes the "cellulitis–adenitis" syndrome.

The child presents with fever and a tender, warm, enlarging node with overlying erythema. Management:

- Uncomplicated cases in a well child are treated with oral antibiotics active against staphylococci and streptococci, such as amoxicillin–clavulanate, flucloxacillin or a first-generation cephalosporin (cefalexin), for about 10 days. Clindamycin is an alternative in penicillin allergy and where MRSA is a concern. Doses should be weight-based according to the BNF for Children or the local formulary.
- Admission for intravenous antibiotics (for example cloxacillin or flucloxacillin, ceftriaxone or amoxicillin–clavulanate, with clindamycin where MRSA is suspected) is needed for infants, toxic children, those who cannot swallow, those with large or rapidly spreading lesions and those failing oral therapy after 48–72 hours.
- **Ultrasound** is used when there is no improvement after 48–72 hours, or when fluctuance is suspected, to look for an abscess.`,
        },
        {
          title: 'Lymph node abscess',
          content: `An abscess is suggested by fluctuance, persistent fever and ultrasound evidence of a liquefied collection. Small abscesses (often under about 2–3 cm) may resolve with antibiotics alone or with **ultrasound-guided needle aspiration**, which can be repeated. Larger or loculated abscesses, and those with thin, threatening skin, are treated by **incision and drainage** under general anaesthesia: a skin-crease incision over the most fluctuant point, blunt breakdown of loculi, pus sent for Gram stain, culture and acid-fast bacilli, and loose packing or a drain.

Two warnings apply. First, an abscess in the lower anterior neck on the **left** side in a child, especially if recurrent, should raise suspicion of a third or fourth arch pyriform sinus tract, which will cause repeated abscesses until it is dealt with. Second, a "cold" abscess with little pain or redness, often with overlying violaceous skin, may be mycobacterial; incising it can produce a chronic discharging sinus, so obtain an aspirate for mycobacterial studies first.`,
        },
        {
          title: 'Deep neck space infections',
          content: `| Feature | Retropharyngeal abscess | Peritonsillar abscess (quinsy) | Ludwig's angina |
|---|---|---|---|
| Typical age | Under 5 years | Adolescents | Older children and adolescents |
| Usual source | Upper respiratory infection draining to retropharyngeal nodes | Tonsillitis | Infected lower molar teeth |
| Key features | Fever, neck stiffness or torticollis, refusal to move the neck, drooling, stridor, posterior pharyngeal bulge | Severe unilateral sore throat, trismus, "hot potato" voice, uvular deviation | Brawny bilateral submandibular swelling, elevated tongue, drooling, airway threat |
| Imaging | Lateral neck X-ray, CT with contrast | Usually clinical; ultrasound or CT if unclear | Clinical; CT when the airway is safe |
| Treatment | IV antibiotics; drainage (usually transoral) if a mature abscess or no improvement | Needle aspiration or incision and drainage plus antibiotics | Airway control first, IV antibiotics, dental extraction, surgical decompression |

Complications of deep neck infections include airway obstruction, aspiration of pus, mediastinitis via the danger space, internal jugular vein thrombosis with septic emboli (**Lemierre syndrome**, classically due to Fusobacterium necrophorum), and erosion of the carotid artery. Children with these infections are managed jointly with the anaesthetist and ENT surgeon. The child with stridor should not be laid flat, upset by unnecessary procedures or sent alone to the radiology department.`,
        },
        {
          title: 'Salivary gland inflammation',
          content: `- **Mumps** causes painful bilateral (sometimes unilateral) parotid swelling that obscures the angle of the mandible and lifts the ear lobe; immunisation has reduced it where vaccine coverage is high, but mumps vaccine is not currently part of Nigeria's routine national immunisation schedule, so it remains common.
- **Acute suppurative parotitis** occurs in dehydrated or debilitated children and neonates; pus may be expressed from Stensen's duct. Treatment is rehydration, antistaphylococcal antibiotics and drainage if an abscess forms.
- **Juvenile recurrent parotitis** produces repeated episodes of unilateral or bilateral parotid swelling; ultrasound shows multiple small hypoechoic areas, and most children improve at puberty.
- **Submandibular sialadenitis** with stones is less common in children than in adults.`,
        },
      ],
    },
    {
      title: 'Chronic and Granulomatous Lymphadenitis',
      content: `Chronic lymphadenopathy (more than 6 weeks) in an African child requires a structured approach, because the main differentials, tuberculosis, HIV-related disease and lymphoma, all need very different treatment, and all three are common.`,
      subsections: [
        {
          title: 'Tuberculous lymphadenitis',
          content: `Tuberculous cervical lymphadenitis (historically called **scrofula**) is the commonest form of extrapulmonary TB in children. It is usually caused by Mycobacterium tuberculosis, rarely by M. bovis acquired from unpasteurised milk. The child is often of school age, and there may be a household contact with pulmonary TB.

Clinically, the nodes are usually in the upper jugular or posterior triangle, initially discrete and firm, then **matted** together as periadenitis develops. Caseation produces a **cold abscess**, which may break through the deep fascia to form a **collar-stud abscess** (a superficial collection communicating through a small hole in the deep fascia with a deeper caseating node), and finally a chronically discharging **sinus** with undermined edges and puckered scars. Systemic features (fever, night sweats, weight loss) are present in a minority. The classic clinicopathological staging (Jones and Campbell) is:

1. Enlarged, firm, mobile discrete nodes (reactive hyperplasia).
2. Large rubbery nodes fixed to surrounding tissue (periadenitis).
3. Central softening due to abscess formation.
4. Collar-stud abscess.
5. Sinus formation.

**Diagnosis** rests on FNAC or biopsy showing granulomas with caseation, acid-fast bacilli on Ziehl–Neelsen stain, and detection of M. tuberculosis by **Xpert MTB/RIF or Xpert Ultra** on aspirate (which also detects rifampicin resistance), with culture where available. Always look for pulmonary TB with a chest radiograph and sputum or gastric aspirate testing, and offer HIV testing.

**Treatment** is medical. Standard therapy for children follows the national TB programme, based on WHO guidance: an intensive phase of isoniazid, rifampicin and pyrazinamide (with ethambutol in settings of high HIV or isoniazid resistance) for 2 months, followed by isoniazid and rifampicin. Since 2022, WHO recommends a **4-month regimen** (2 months HRZ(E) then 2 months HR) for children and adolescents aged 3 months to 16 years with **non-severe TB**, which includes peripheral lymph node TB without airway obstruction; children with severe disease receive the 6-month regimen. National programmes vary in how quickly they have adopted this, so follow the current Nigerian guideline. Child-friendly fixed-dose combination tablets are used where available.

**Surgery** is limited to diagnosis (FNAC or biopsy), aspiration of a large cold abscess, and occasionally excision of persistent residual nodes or chronic sinuses after adequate chemotherapy. Incision and drainage of a tuberculous abscess without chemotherapy is likely to produce a chronic sinus. Nodes may enlarge, or new nodes appear, during the first weeks of treatment; this **paradoxical reaction** is an immune phenomenon and does not mean treatment failure, but drug resistance and non-adherence should be excluded.`,
        },
        {
          title: 'Non-tuberculous mycobacteria',
          content: `Non-tuberculous mycobacteria (NTM), such as Mycobacterium avium complex, M. scrofulaceum and M. haemophilum, are environmental organisms acquired from soil and water. In high-income countries they cause most mycobacterial neck infections in immunocompetent children aged 1–5 years. They are probably under-recognised in Africa, where any mycobacterial node tends to be labelled TB.

Typical features are a **unilateral**, non-tender submandibular or pre-auricular node in a well, afebrile toddler, with progressive **violaceous discoloration and thinning of the overlying skin**, eventually breaking down to a sinus. Chest radiograph is normal, there is no TB contact, and the tuberculin test is often weakly or intermediately positive.

**Complete surgical excision** of the affected nodes is the treatment of choice; a multicentre randomised trial (Lindeboom and colleagues, 2007) showed higher cure rates and better cosmetic results with excision than with clarithromycin and rifabutin. Incision and drainage alone causes chronic sinuses and should be avoided. Where excision is risky (for example nodes close to the facial nerve in the parotid), alternatives are curettage, macrolide-based antibiotic therapy or watchful waiting, as the disease eventually resolves spontaneously with scarring. NTM does not respond to standard anti-TB therapy, which is one reason why culture or molecular identification matters.`,
        },
        {
          title: 'Comparing the chronic node differentials',
          content: `The viva question "a child with a neck lump for two months" is answered by contrasting the main chronic causes. The table summarises typical, not invariable, features.

| Feature | Tuberculous | Non-tuberculous mycobacterial | Lymphoma | HIV-related |
|---|---|---|---|---|
| Usual age | School age and adolescents | 1–5 years | Adolescents (Hodgkin); any age (non-Hodgkin, Burkitt) | Any age |
| Distribution | Upper jugular or posterior triangle, often bilateral | Unilateral submandibular or pre-auricular | Lower cervical and supraclavicular, often mediastinal | Generalised, with parotid enlargement |
| Consistency | Firm, matted, later fluctuant | Firm, then soft with violaceous skin | Rubbery, discrete then matted, non-tender | Soft to firm, symmetrical |
| Systemic features | Fever, weight loss in some | Usually none | B symptoms in some | Failure to thrive, recurrent infections |
| Contact or exposure | Household TB contact | Soil and water, none specific | None | Maternal HIV |
| Chest radiograph | May show pulmonary or hilar TB | Normal | May show mediastinal mass | Variable |
| Key test | FNAC with acid-fast stain and Xpert | Culture or molecular identification, excision histology | Excision biopsy with immunohistochemistry | HIV test, then sample any dominant node |
| Treatment | Anti-TB chemotherapy | Complete excision | Chemotherapy under paediatric oncology | Antiretroviral therapy, treat the specific cause |`,
        },
        {
          title: 'HIV-associated lymphadenopathy',
          content: `Children with HIV infection may have persistent generalised lymphadenopathy, parotid enlargement (lymphoepithelial cysts and lymphoid hyperplasia) and recurrent infections. They are at increased risk of TB, NTM, and lymphomas, especially Burkitt and diffuse large B-cell lymphoma. In a child known or found to be HIV-positive, a single rapidly enlarging or asymmetric node should be sampled rather than attributed to HIV alone. Antiretroviral therapy can produce an immune reconstitution inflammatory syndrome with sudden node enlargement when latent TB is unmasked.`,
        },
        {
          title: 'Other chronic causes',
          content: `- **Cat-scratch disease** (Bartonella henselae) follows a scratch or lick from a kitten; a papule at the inoculation site is followed 1–3 weeks later by regional lymphadenopathy, sometimes suppurative. Most cases resolve without treatment over weeks to months; azithromycin speeds resolution in some children.
- **Toxoplasmosis** causes painless posterior cervical lymphadenopathy, often with few systemic symptoms.
- **Infectious mononucleosis** (EBV) causes bilateral, often posterior, cervical lymphadenopathy with exudative tonsillitis, fever, fatigue and splenomegaly; the spleen may rupture with trauma, so contact sports are avoided for several weeks. Amoxicillin often causes a rash in this condition.
- **Kawasaki disease** is a vasculitis of young children; criteria include fever for at least 5 days plus features such as bilateral non-purulent conjunctivitis, oral mucosal changes, polymorphous rash, extremity changes and **unilateral cervical lymphadenopathy of 1.5 cm or more**. It is important because untreated it causes coronary artery aneurysms; treatment is intravenous immunoglobulin and aspirin under paediatric care.
- **Kikuchi–Fujimoto disease** (histiocytic necrotising lymphadenitis) and **Rosai–Dorfman disease** (sinus histiocytosis with massive lymphadenopathy) are rare benign causes diagnosed on biopsy.`,
        },
      ],
    },
    {
      title: 'Congenital Midline Masses',
      content: `Midline masses in children are dominated by the thyroglossal duct cyst and the dermoid cyst. Distinguishing them before surgery matters because the operation differs.`,
      subsections: [
        {
          title: 'Thyroglossal duct cyst: presentation',
          content: `The thyroglossal duct cyst is the commonest congenital neck mass in children. It usually presents between about 2 and 10 years of age, but can appear at any age, including in adults. Typical features are:

- A smooth, round, painless, cystic midline swelling, most often at or just below the hyoid bone, sometimes slightly to one side (usually the left) in the infrahyoid region.
- **Movement upwards on swallowing and on protrusion of the tongue**, because of the tract's attachment to the hyoid and foramen caecum.
- Enlargement or infection after an upper respiratory tract infection, sometimes presenting as a red, tender midline abscess.
- A midline **thyroglossal fistula** or sinus, which is almost always the result of previous infection, spontaneous rupture or incision, rather than congenital.

Differential diagnosis includes dermoid cyst, submental lymph node, ectopic thyroid, pyramidal lobe of the thyroid, and a delphian (prelaryngeal) node.`,
        },
        {
          title: 'Thyroglossal duct cyst: work-up',
          content: `- **Ultrasound** confirms a cystic lesion in the line of descent and, crucially, shows a **normally sited thyroid gland**. If no normal thyroid is seen, or the mass looks solid, proceed to thyroid function tests and thyroid scintigraphy, because the mass may be **ectopic thyroid**; in a minority of children with apparent thyroglossal cysts the ectopic tissue is the only functioning thyroid, and excision would make the child permanently hypothyroid.
- **Thyroid function tests** are advisable before surgery.
- An **infected cyst** is treated with antibiotics first; if an abscess forms, needle aspiration is preferred to incision, because incision increases the risk of later fistula and recurrence. Definitive surgery is delayed until inflammation settles, usually after 4–6 weeks.
- Papillary carcinoma arises in a small proportion of thyroglossal remnants (around 1% in most series, mostly in adults); a solid component or calcification on ultrasound should be noted and the specimen examined histologically.`,
        },
        {
          title: 'The Sistrunk operation',
          content: `The definitive treatment is the **Sistrunk operation** (described by Walter Sistrunk in 1920), which removes the cyst, the **central portion of the hyoid bone** and a core of tissue along the tract up to the foramen caecum. Simple excision of the cyst alone has a much higher recurrence rate (commonly quoted at about 50% or more) than the Sistrunk procedure (commonly quoted at about 3–5%), because the duct is often multiple, branched and intimately related to the hyoid.

Operative steps:

1. General anaesthesia with oral intubation, neck extended on a shoulder roll.
2. Transverse skin-crease incision over the cyst; if there is a fistula, include it in an ellipse of skin.
3. Raise subplatysmal flaps and separate the strap muscles in the midline.
4. Dissect the cyst free inferiorly and laterally and follow the tract upwards to the hyoid.
5. Divide the body of the hyoid about 1 cm on each side of the midline (medial to the lesser horns), freeing the central segment in continuity with the tract.
6. Continue dissection above the hyoid as a core of tissue towards the foramen caecum, taking a cuff of tongue base muscle; an assistant's finger in the mouth pressing on the foramen caecum helps define the upper limit.
7. Ligate the tract at the tongue base, close the muscle defect, achieve haemostasis, place a small drain if needed, and close in layers.

The hyoid does not need to be reconstructed. Complications include haematoma, wound infection, seroma, recurrence (with prior infection, incomplete removal of the hyoid or tract rupture as risk factors), and, rarely, injury to the hypoglossal nerve or entry into the pharynx or airway. Recurrent cysts are treated by a wider revision ("extended Sistrunk") that removes a central block of tissue including scar and suprahyoid muscle.`,
        },
        {
          title: 'Dermoid and other midline lesions',
          content: `**Dermoid cysts** are lined by keratinising squamous epithelium with adnexal structures (hair follicles, sebaceous glands) and contain cheesy keratin. In the neck they occur most often in the submental region or at the suprasternal notch. They are often tethered to the overlying skin and do not move with tongue protrusion. Treatment is simple complete excision with the cyst wall intact; recurrence is rare. At operation, a lesion thought to be a dermoid that is found to be attached to the hyoid should be treated as a thyroglossal cyst with a Sistrunk procedure, which is why both possibilities should be discussed with the parents beforehand.

**Plunging ranula** is a mucus extravasation pseudocyst from the sublingual gland that herniates through or around the mylohyoid muscle into the submandibular or submental region. It presents as a soft, painless, cystic swelling, sometimes with a bluish swelling in the floor of the mouth. Treatment is excision of the sublingual gland of origin, with drainage of the pseudocyst; excising the cyst alone leads to recurrence.

**Cervical teratoma** is a rare congenital tumour, often large and detected antenatally, containing tissue from all three germ layers. It can obstruct the airway at birth; planned delivery with an ex utero intrapartum treatment (EXIT) procedure, where the airway is secured while the baby remains on placental circulation, is used in specialist centres. Elsewhere, delivery should be planned in a centre with neonatal airway expertise.`,
        },
      ],
    },
    {
      title: 'Branchial Cleft Anomalies',
      content: `Branchial (pharyngeal) cleft anomalies are the second commonest congenital neck lesions in children and the commonest lateral congenital lesions. Second cleft anomalies make up the great majority; first, third and fourth anomalies are uncommon but frequently misdiagnosed.`,
      subsections: [
        {
          title: 'Second branchial anomalies',
          content: `Second cleft **sinuses and fistulae** usually present in infancy or early childhood as a tiny pit or opening at the **anterior border of sternocleidomastoid in the lower third of the neck**, which may discharge clear mucoid fluid or become infected. They are bilateral in a minority of cases, and bilateral lesions should prompt consideration of the **branchio-oto-renal syndrome** (with ear anomalies, hearing loss and renal anomalies).

Second cleft **cysts** usually present later, in older children, adolescents or young adults, as a smooth, painless, fluctuant swelling at the **anterior border of sternocleidomastoid at the junction of its upper and middle thirds**, often appearing or enlarging after an upper respiratory tract infection. Aspirate may contain cholesterol crystals. Infection can produce an abscess, which is easily mistaken for suppurative lymphadenitis.

The **course** of a complete second cleft fistula is from the skin opening, upwards along the carotid sheath, deep to platysma, **superficial to the hypoglossal and glossopharyngeal nerves**, **between the internal and external carotid arteries**, to open internally into the **tonsillar fossa**.

Second branchial cysts are often described by the Bailey classification:

| Bailey type | Position |
|---|---|
| I | Superficial, along the anterior border of sternocleidomastoid, deep to platysma |
| II | Commonest; at the anterior border of sternocleidomastoid, deep to the investing fascia, lateral to the carotid sheath and posterior to the submandibular gland |
| III | Passes between the internal and external carotid arteries towards the pharyngeal wall |
| IV | Medial to the carotid arteries, against the pharyngeal wall near the tonsillar fossa |`,
        },
        {
          title: 'Surgery for second cleft anomalies',
          content: `Treatment is **complete excision** of the cyst or tract once any infection has settled. Infected lesions are treated with antibiotics and, if necessary, needle aspiration rather than incision, because incision causes scarring that makes later excision harder and increases recurrence.

For a fistula, an elliptical incision is made around the external opening and the tract is dissected upwards. Because the tract may be long, a second, higher parallel skin-crease incision (**stepladder incision**) allows dissection to the carotid bifurcation and beyond without a long vertical scar. A fine probe or lacrimal probe, or injection of methylene blue into the tract, can help identification, though dye can stain surrounding tissue if it leaks. The tract is followed between the carotid arteries to the pharyngeal wall and ligated, and the tonsil does not usually need to be removed. The hypoglossal and glossopharyngeal nerves, the vagus and the internal jugular vein must be protected. Recurrence is uncommon after complete primary excision but considerably higher after previous infection or incomplete surgery.`,
        },
        {
          title: 'First branchial anomalies',
          content: `First cleft anomalies arise in the region between the external auditory canal and the submandibular triangle. They are often misdiagnosed as recurrent parotid or ear infections, and their importance lies in their relation to the **facial nerve**.

- **Work type I** anomalies are of ectodermal origin, a duplication of the membranous external auditory canal, usually lying lateral to the facial nerve, running parallel to the external auditory canal and presenting as a cyst or sinus in the pre-auricular or post-auricular region.
- **Work type II** anomalies contain ectoderm and mesoderm (skin and cartilage), present below the angle of the mandible or in the upper neck, pass through the parotid in close relation to the facial nerve (lateral to it, medial to it or between its branches), and often end at the junction of the bony and cartilaginous external auditory canal.

Clinical clues are a sinus opening near the angle of the mandible, recurrent abscess at the angle of the jaw, or otorrhoea from a pit in the floor of the ear canal. Treatment is complete excision with formal **identification and preservation of the facial nerve**, usually through a parotidectomy approach; this is specialist surgery.`,
        },
        {
          title: 'Third and fourth arch sinuses',
          content: `Third and fourth arch anomalies are usually sinuses that begin in the **pyriform fossa** and pass down towards the thyroid lobe. The overwhelming majority are **left-sided**; the reason is uncertain, and asymmetric development of the ultimobranchial body and of the fourth arch arteries are among the proposed explanations. The third arch tract pierces the thyrohyoid membrane above the internal branch of the superior laryngeal nerve, whereas the fourth arch tract exits the pyriform apex below it; in practice, the two are hard to distinguish and are managed similarly.

They present as **recurrent left lower neck abscesses** or as **acute suppurative thyroiditis** in a child (a condition that is otherwise rare because the thyroid is resistant to infection), sometimes with stridor in neonates. Repeated incision and drainage without dealing with the tract leads to recurrence.

Work-up after the acute episode includes ultrasound or CT, and **direct laryngoscopy and pharyngoscopy** to identify the internal opening in the pyriform fossa (barium swallow can show the tract when endoscopy is not available). Treatment options include **endoscopic cauterisation** of the sinus opening (chemical or electrocautery), which is minimally invasive and increasingly preferred, and open excision of the tract, often with ipsilateral hemithyroidectomy, which has a risk of recurrent laryngeal nerve injury.`,
        },
      ],
    },
    {
      title: 'Vascular Anomalies of the Neck',
      content: `The **ISSVA classification** (International Society for the Study of Vascular Anomalies) divides vascular anomalies into **vascular tumours**, which arise by endothelial proliferation, and **vascular malformations**, which are structural errors of vessel development. This distinction predicts natural history and treatment, and old terms such as "cavernous haemangioma" or "cystic hygroma" should be translated into ISSVA language.`,
      subsections: [
        {
          title: 'ISSVA framework',
          content: `| Feature | Infantile haemangioma (tumour) | Vascular malformation |
|---|---|---|
| Present at birth | Usually absent or a faint precursor mark | Present, though may not be noticed until later |
| Early course | Rapid proliferation in the first months | Grows in proportion to the child |
| Later course | Slow involution over years | Never involutes; may expand with infection, trauma, hormones |
| GLUT1 immunostaining | Positive | Negative |
| Main types | Infantile haemangioma; congenital haemangiomas (RICH, NICH, PICH) are GLUT1 negative | Capillary, venous, lymphatic, arteriovenous, combined |
| First-line treatment | Observation or propranolol | Depends on type: sclerotherapy, sirolimus, surgery, embolisation |`,
        },
        {
          title: 'Infantile haemangioma',
          content: `Infantile haemangioma is the commonest tumour of infancy. It is more common in girls, preterm and low-birthweight infants. It is usually absent or a faint mark at birth, becomes apparent in the first weeks, proliferates rapidly (most growth is complete by about 3–5 months of age), plateaus, then involutes slowly over several years, often leaving residual fibrofatty tissue or skin changes. Superficial lesions are bright red and raised; deep lesions are bluish, warm, soft masses.

In the neck, two associations matter:

- A haemangioma in the **"beard" distribution** (pre-auricular, chin, lower lip, anterior neck) is associated with **airway (subglottic) haemangioma**; noisy breathing or a hoarse cry in such an infant requires urgent airway endoscopy.
- Large segmental facial haemangiomas may be part of **PHACE syndrome** (posterior fossa anomalies, haemangioma, arterial anomalies, cardiac defects, eye anomalies), requiring brain and vascular imaging, echocardiography and eye examination before treatment.

**Oral propranolol** is first-line treatment for haemangiomas that threaten function (airway, vision, feeding), ulcerate, or risk permanent disfigurement, following the 2008 report by Léauté-Labrèze and colleagues and the 2019 American Academy of Pediatrics guideline. The AAP guideline recommends a target dose of **2–3 mg/kg/day orally, usually in two divided doses** (European consensus statements accept 1–3 mg/kg/day), started at about 1 mg/kg/day and increased over one to two weeks, given with or just after feeds, and typically continued for at least 6 months and often until about 12 months of age. Infants who were preterm, are under about 5 weeks corrected age, or have cardiac or airway comorbidity are usually started in hospital with heart rate and blood pressure monitoring. Side effects include hypoglycaemia (doses should not be given if the infant is not feeding), bradycardia, hypotension, bronchospasm and sleep disturbance. Treatment is best started early, during the proliferative phase; referral at a few weeks of age is far more effective than referral at a year. Topical timolol is used for small superficial lesions. Surgery is reserved for residual tissue after involution, some ulcerated or pedunculated lesions, and failures of medical therapy.

**Kaposiform haemangioendothelioma** is a locally aggressive vascular tumour that can cause the **Kasabach–Merritt phenomenon**, a life-threatening consumptive coagulopathy with profound thrombocytopenia; it is not a complication of ordinary infantile haemangioma.`,
        },
        {
          title: 'Lymphatic malformation',
          content: `Lymphatic malformations (formerly "cystic hygroma" and "lymphangioma") are low-flow malformations of lymphatic channels. Most are evident at birth or by 2 years of age and many are detected on antenatal ultrasound; antenatal posterior neck lesions are associated with chromosomal abnormalities such as Turner syndrome and trisomies. They are classified as **macrocystic** (cysts large enough to aspirate; thresholds of 1 cm or 2 cm are used in different series), **microcystic**, or **mixed**.

Clinically, a macrocystic lesion is a soft, compressible, non-tender, **brilliantly transilluminating** swelling, classically in the posterior triangle, which may extend to the floor of the mouth, the tongue, the parapharyngeal space or the mediastinum. Sudden painful enlargement is caused by **intralesional haemorrhage or infection**, often during an upper respiratory tract infection, and can compromise the airway.

The **de Serres staging** for head and neck lymphatic malformations is widely used:

| Stage | Extent |
|---|---|
| I | Unilateral infrahyoid |
| II | Unilateral suprahyoid |
| III | Unilateral, both suprahyoid and infrahyoid |
| IV | Bilateral suprahyoid |
| V | Bilateral, both suprahyoid and infrahyoid |

Complication rates and the likelihood of incomplete treatment rise with stage. Ultrasound and MRI define the extent.

Management is multidisciplinary:

- **Observation** for small asymptomatic lesions; some regress spontaneously.
- **Sclerotherapy** is first-line for macrocystic lesions, using agents such as OK-432 (picibanil), doxycycline, bleomycin or ethanol, often under ultrasound guidance and general anaesthesia; several sessions may be needed. Swelling after sclerotherapy can transiently threaten the airway in large lesions.
- **Sirolimus** (an mTOR inhibitor) has become an important treatment for microcystic and complex lesions not amenable to sclerotherapy or surgery.
- **Surgical excision** is used for localised lesions, failures of sclerotherapy and some microcystic lesions; because lymphatic malformations infiltrate between nerves and vessels, complete excision is often impossible, and nerve injury, prolonged lymphatic leak and recurrence are common risks. The aim is function and appearance, not radical clearance at the cost of the facial or hypoglossal nerve.
- **Airway management** for large lesions with airway compromise may require tracheostomy; antenatally diagnosed giant lesions may need delivery with an EXIT procedure.`,
        },
        {
          title: 'Venous and other malformations',
          content: `**Venous malformations** are soft, compressible, bluish masses that enlarge with crying, straining or dependency and may contain phleboliths (small calcifications visible on radiographs or ultrasound). They do not involute. Treatment options include compression where practical, sclerotherapy (for example with ethanol or sodium tetradecyl sulphate) and surgery for localised lesions. **Arteriovenous malformations** are rare in the paediatric neck; they are warm, pulsatile, with a thrill or bruit, and are dangerous to biopsy or partially excise. They need specialist imaging and embolisation.`,
        },
      ],
    },
    {
      title: 'Neonatal and Infant Masses',
      content: `Some neck masses are characteristic of the first months of life. Recognising them prevents unnecessary investigation or surgery.`,
      subsections: [
        {
          title: 'Sternocleidomastoid tumour of infancy',
          content: `Sternocleidomastoid tumour of infancy (**fibromatosis colli**) is a benign fibrous mass within the sternocleidomastoid muscle. It appears typically at about 2–4 weeks of age, often after a difficult or breech delivery or forceps use, and is thought to result from birth trauma or intrauterine positioning causing fibrosis within the muscle.

The infant has a firm, non-tender, fusiform mass within the lower or middle part of the muscle that moves with the muscle, and often **torticollis**: the head is tilted towards the affected side and the chin rotated to the opposite side. Untreated torticollis can lead to plagiocephaly and facial asymmetry.

**Ultrasound** is diagnostic, showing fusiform enlargement of the muscle without a separate mass, and avoids the need for biopsy. Associated conditions such as developmental dysplasia of the hip should be checked, because both relate to intrauterine positioning. Other causes of torticollis (cervical spine anomalies, ocular torticollis from squint, posterior fossa tumours, and in older children atlantoaxial rotatory subluxation after infection, known as Grisel syndrome) must be considered when the mass is absent or the history is atypical.

Management is **physiotherapy**: gentle passive stretching exercises taught to the parents, positioning to encourage rotation towards the affected side, and tummy time. Most infants recover fully within months. Surgical division or lengthening of the sternocleidomastoid (at its lower end, upper end, or both) is reserved for persistent torticollis despite adequate physiotherapy, typically after about 12–18 months of age, and has good results.`,
        },
        {
          title: 'Other neonatal masses',
          content: `- **Lymphatic malformation**: the commonest large cystic mass at birth (see the vascular anomalies section).
- **Congenital haemangiomas** (rapidly involuting, non-involuting or partially involuting) are fully formed at birth, unlike infantile haemangioma.
- **Cervical teratoma**: large, mixed solid and cystic, sometimes calcified, with airway threat at birth.
- **Congenital goitre**: from maternal antithyroid drugs, maternal iodine deficiency or dyshormonogenesis; large goitres can obstruct the airway.
- **Neuroblastoma** of the cervical sympathetic chain may present as a firm mass with Horner syndrome; urinary catecholamine metabolites and imaging guide the diagnosis.
- **Neonatal suppurative parotitis** or **cellulitis–adenitis** due to group B streptococcus or Staphylococcus aureus in a febrile infant.`,
        },
      ],
    },
    {
      title: 'Malignant Neck Masses',
      content: `Although a minority, malignant tumours are the reason for careful assessment of every persistent neck mass. Prompt diagnosis matters: Burkitt lymphoma can double in size within days, and most childhood lymphomas are curable with modern chemotherapy when treated early.`,
      subsections: [
        {
          title: 'Hodgkin lymphoma',
          content: `Hodgkin lymphoma is the commonest malignant neck mass in adolescents in many series, and in resource-limited settings it also occurs in younger children, with mixed cellularity histology and EBV association more common than in high-income countries. It presents with painless, rubbery, slowly enlarging lower cervical or supraclavicular nodes, often with mediastinal involvement. B symptoms (fever, night sweats, weight loss) carry prognostic significance; pruritus and alcohol-induced pain are classic but uncommon.

Diagnosis requires **excision biopsy** showing Hodgkin (Reed–Sternberg) cells in an appropriate background, with immunohistochemistry (for example CD15 and CD30 positivity in classical Hodgkin lymphoma). Staging uses imaging of the neck, chest and abdomen (CT or PET-CT where available) and the Ann Arbor or Lugano system. Treatment is with combination chemotherapy, with or without radiotherapy, under paediatric oncology; survival is excellent in high-income settings and good in well-organised African programmes.`,
        },
        {
          title: 'Non-Hodgkin and Burkitt lymphoma',
          content: `Childhood non-Hodgkin lymphomas are almost all high-grade: Burkitt lymphoma, diffuse large B-cell lymphoma, lymphoblastic lymphoma and anaplastic large cell lymphoma. They grow rapidly and often present with extranodal disease.

**Endemic Burkitt lymphoma** is the commonest childhood cancer in many parts of equatorial Africa, including much of Nigeria, where it is associated with Epstein–Barr virus and with holoendemic malaria. It classically affects children of about 4–9 years, with a rapidly growing **jaw tumour** (loosening teeth, proptosis) or abdominal mass, but cervical nodes, orbital and other head and neck sites are also involved. Sporadic Burkitt lymphoma more often presents with abdominal disease. Histology shows a "starry sky" pattern of tingible-body macrophages among sheets of monotonous medium-sized B cells with a very high proliferation index, and the MYC translocation, classically t(8;14).

Burkitt lymphoma has one of the fastest doubling times of any human tumour, so diagnosis should not wait. **FNAC** is often sufficient in experienced hands for endemic jaw disease in resource-limited programmes, combined with clinical features, but tissue biopsy is preferred where feasible. Before chemotherapy, the child needs hydration, allopurinol (or rasburicase where available) and monitoring of potassium, phosphate, calcium, uric acid and creatinine because of the risk of **tumour lysis syndrome**. Cyclophosphamide-based chemotherapy protocols adapted for African settings achieve worthwhile cure rates, particularly in localised disease, but late presentation, abandonment of treatment and the costs to families remain major obstacles.

Childhood non-Hodgkin lymphoma is staged with the **St Jude (Murphy) system**, revised in 2015 as the International Pediatric NHL Staging System; in outline, stage I is a single nodal or extranodal tumour outside the chest and abdomen, stage II is regional disease on one side of the diaphragm or a resectable gastrointestinal primary, stage III includes any primary in the chest, extensive abdominal disease or disease on both sides of the diaphragm, and stage IV involves the bone marrow or central nervous system. Staging needs a chest radiograph, abdominal ultrasound, bone marrow examination and cerebrospinal fluid cytology.

**Lymphoblastic lymphoma** commonly presents with an anterior mediastinal mass and cervical nodes in an older child or adolescent, with the airway risk described earlier.`,
        },
        {
          title: 'Rhabdomyosarcoma and neuroblastoma',
          content: `**Rhabdomyosarcoma** is the commonest soft tissue sarcoma of childhood, and the head and neck is its commonest site. Peaks are in early childhood (embryonal type) and adolescence (alveolar type). Sites are divided into orbital, parameningeal (nasopharynx, nasal cavity, paranasal sinuses, middle ear, infratemporal fossa) and non-parameningeal head and neck. It presents as a painless, enlarging firm mass, sometimes with nasal obstruction, epistaxis, ear discharge, cranial nerve palsies or proptosis, and is easily mistaken for infection or polyps. Diagnosis is by biopsy with immunohistochemistry (desmin, myogenin, MyoD1). Treatment combines chemotherapy with surgery and/or radiotherapy; radical surgery that causes major disfigurement is generally avoided because the tumour is chemosensitive.

**Neuroblastoma** of the cervical sympathetic chain presents in infants or young children as a firm mass, often with Horner syndrome. Cervical neuroblastoma, especially in infants, tends to have a more favourable outlook than abdominal disease. Diagnosis uses urinary catecholamine metabolites (vanillylmandelic acid and homovanillic acid), imaging and biopsy. Metastatic neuroblastoma from the abdomen can also present with cervical or supraclavicular nodes.`,
        },
        {
          title: 'Thyroid nodules and carcinoma',
          content: `Thyroid nodules are less common in children than in adults, but a nodule in a child is more likely to be malignant; the American Thyroid Association paediatric guideline (2015) cites a malignancy rate of roughly one in four nodules in children (about 22–26% in surgical series), compared with about 5–10% in adults. Risk factors include prior radiation exposure, iodine deficiency, autoimmune thyroiditis, and familial syndromes, notably **multiple endocrine neoplasia type 2** (medullary carcinoma; RET mutation carriers are offered prophylactic thyroidectomy at ages determined by the specific mutation).

**Papillary carcinoma** accounts for most paediatric thyroid cancers. Children more often present with cervical node metastases (sometimes as a lateral neck mass with an impalpable thyroid primary) and pulmonary metastases than adults, yet their prognosis for survival is excellent.

Work-up includes thyroid function tests, ultrasound of the thyroid and neck nodes, and ultrasound-guided FNAC reported using the Bethesda system. Management of confirmed differentiated thyroid cancer in children is usually total thyroidectomy with central neck dissection when nodes are involved, followed by risk-stratified radioactive iodine and thyroid hormone suppression; this should be done by surgeons experienced in paediatric thyroid surgery because the risks of recurrent laryngeal nerve injury and hypoparathyroidism are higher in children.

**Goitre** is common in adolescent girls in iodine-deficient areas, although universal salt iodisation in Nigeria has reduced iodine-deficiency goitre. In iodine-sufficient populations, a diffuse goitre in a child is most often due to autoimmune (Hashimoto) thyroiditis, Graves disease or simple colloid goitre.`,
        },
        {
          title: 'Other malignancies',
          content: `- **Nasopharyngeal carcinoma**: has a bimodal age distribution in some populations, with a peak in adolescence, and has been reported in African adolescents. It presents with upper jugular or posterior triangle nodes, nasal obstruction, epistaxis or unilateral serous otitis media, and is strongly EBV-associated. Endoscopic examination and biopsy of the nasopharynx are essential in any adolescent with unexplained posterior or upper jugular nodes.
- **Salivary gland tumours**: in infants, haemangioma is the commonest parotid mass; in older children, pleomorphic adenoma is the commonest solid tumour and mucoepidermoid carcinoma the commonest malignant one. A solid salivary mass in a child carries a higher risk of malignancy than in an adult.
- **Leukaemia** presents with generalised lymphadenopathy, pallor, bruising and hepatosplenomegaly; the blood film and bone marrow make the diagnosis.
- **Langerhans cell histiocytosis** may cause cervical nodes, lytic skull lesions, seborrhoeic-like rash and otorrhoea.`,
        },
      ],
    },
    {
      title: 'Management Algorithm, Complications and Practice in Our Setting',
      content: `The following step-by-step approach summarises how a surgical team should proceed for a child referred with a neck mass. It is a guide to reasoning, not a substitute for judgement. Complications arise from the disease itself, from delay, and from treatment. In our setting, the dominant problems are late presentation, financial barriers to investigation and treatment, limited access to imaging, histopathology turnaround and specialist oncology, and the effect of traditional treatments.`,
      subsections: [
        {
          title: 'Step 1: Is the child unwell or the airway at risk?',
          content: `Look first for stridor, drooling, inability to swallow saliva, trismus, tachypnoea, toxic appearance, superior vena cava obstruction, or massive rapid swelling. These children need resuscitation and senior input immediately, with an anaesthetist and ENT or paediatric surgeon present. Keep them in the position of comfort, give oxygen, avoid distressing procedures, secure intravenous access only when it can be done calmly, and arrange imaging and theatre accordingly. Causes include deep neck space abscess, Ludwig's angina, haemorrhage into a lymphatic malformation, airway haemangioma and mediastinal lymphoma.`,
        },
        {
          title: 'Step 2: Clinical diagnosis by age, site and tempo',
          content: `Use the history and examination to place the mass in one of these groups:

1. Obviously reactive nodes in a well child with an identified infection: reassure, measure and review in 2–4 weeks.
2. Acute bacterial lymphadenitis: oral or intravenous antibiotics according to severity; ultrasound if no response at 48–72 hours or if fluctuant; drain any abscess.
3. Typical congenital lesion (thyroglossal cyst, branchial cyst or sinus, dermoid): ultrasound, treat infection first, then elective complete excision.
4. Typical vascular anomaly: ultrasound with Doppler, and referral to a vascular anomalies or plastic surgery team; urgent referral for haemangiomas threatening the airway, eyes or feeding.
5. Infant with a firm mass in sternocleidomastoid: ultrasound and physiotherapy.
6. Chronic lymphadenopathy or any red flag: proceed to Step 3.`,
        },
        {
          title: 'Step 3: Work-up of chronic or worrying nodes',
          content: `- Full blood count and film, ESR or CRP, LDH, HIV test, tuberculin test or IGRA, and serology guided by the history.
- **Chest radiograph** in every child with chronic nodes or suspected lymphoma or TB.
- Ultrasound of the neck, with attention to node architecture, necrosis and matting.
- **FNAC** with acid-fast bacilli staining, Xpert MTB/RIF and culture for nodes that look mycobacterial.
- **Excision biopsy** (after the chest radiograph, with the anaesthetist informed) when lymphoma is suspected, FNAC is non-diagnostic, or nodes keep growing.
- Do not give corticosteroids before biopsy, and do not give an empirical "trial" of anti-TB drugs without at least attempting microbiological or cytological confirmation.`,
        },
        {
          title: 'Step 4: Treat and follow up',
          content: `Once the diagnosis is established, management follows the disease-specific principles in the preceding sections. Important follow-up points:

- TB: notify and register with the national TB programme (DOTS), screen household contacts, monitor adherence, and recognise paradoxical reactions.
- Lymphoma and other cancers: refer promptly to the paediatric oncology team, counsel the family, plan nutrition and psychosocial support, and actively prevent treatment abandonment.
- Congenital lesions: review the histology; explain that recurrence is possible and that any new swelling or discharge should be reported.
- Vascular anomalies: long-term follow-up, because malformations can enlarge at puberty or with infection.
- Nodes being observed: if the node is not shrinking at the agreed review, the plan changes to investigation; repeated courses of antibiotics without a diagnosis are not acceptable.`,
        },
        {
          title: 'Complications and their management',
          content: `| Complication | Typical cause | Management |
|---|---|---|
| Airway obstruction | Deep neck abscess, haemorrhage into lymphatic malformation, mediastinal lymphoma, airway haemangioma | Senior airway management, drainage, steroids or propranolol where appropriate, tracheostomy if needed |
| Chronic discharging sinus | Incision of TB or NTM abscess, incomplete excision of branchial or thyroglossal tract | Anti-TB therapy for TB, excision of NTM nodes, complete excision of congenital tract |
| Recurrent thyroglossal cyst | Simple excision without hyoid, rupture, prior infection | Extended Sistrunk operation |
| Recurrent left neck abscess | Unrecognised pyriform sinus tract | Endoscopy and cauterisation or excision |
| Spinal accessory nerve palsy | Posterior triangle node biopsy | Early exploration and repair, physiotherapy |
| Marginal mandibular nerve palsy | Submandibular incisions placed too high | Prevention; most neuropraxias recover |
| Tumour lysis syndrome | Starting chemotherapy for Burkitt lymphoma | Prehydration, allopurinol or rasburicase, electrolyte monitoring, dialysis if needed |
| Hypothyroidism | Excision of ectopic thyroid mistaken for thyroglossal cyst | Prevention with pre-operative ultrasound; lifelong levothyroxine |
| Septic thrombophlebitis | Lemierre syndrome after pharyngeal infection | Prolonged IV antibiotics, drainage of collections |`,
        },
        {
          title: 'Prognosis',
          content: `- Reactive and acute bacterial lymphadenitis have an excellent prognosis.
- Tuberculous lymphadenitis is curable with chemotherapy; residual nodes and scarring are common, and outcomes depend on adherence and on detecting drug resistance and HIV co-infection.
- NTM lymphadenitis is cured by complete excision in most children; without surgery it resolves slowly with scarring.
- Congenital lesions are cured by complete primary excision in the great majority; recurrence is mainly a consequence of previous infection or incomplete surgery.
- Infantile haemangiomas involute, and propranolol has transformed the outlook for problematic lesions; lymphatic malformations are chronic conditions with variable outcomes according to stage.
- Childhood lymphomas are among the most curable cancers in high-income settings; in sub-Saharan Africa, survival is lower, largely because of late diagnosis, treatment abandonment, toxicity and limited supportive care, rather than different biology. Early diagnosis is the surgeon's main contribution to survival.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `- **Clinical skill is the most available resource.** A good history and examination, with the age, site and tempo framework, will correctly classify most masses without any test.
- **Ultrasound first**: it is affordable and widely available, and in many cases it is the only imaging needed. Insist on a report that describes node architecture, not just "lymphadenopathy".
- **FNAC with Xpert**: GeneXpert machines are widely distributed through the national TB programme in Nigeria, so aspirate from a suspected TB node can usually be tested; this avoids both blind anti-TB treatment and unnecessary excision.
- **Prioritise the chest radiograph**: it is cheap, it detects pulmonary TB and mediastinal masses, and it can prevent an anaesthetic death.
- **Excision biopsy with a plan**: if flow cytometry is not available locally, agree with the pathologist how to handle the specimen; send formalin-fixed tissue promptly and follow up the result personally, because lost results lead to lost patients.
- **Avoid harmful shortcuts**: empirical anti-TB therapy without diagnosis, repeated antibiotic courses, steroids before biopsy, and incision and drainage of congenital cysts or mycobacterial nodes all cause harm.
- **Traditional practices**: scarification, incisions and poultices over neck swellings are common; they introduce infection, obscure signs and delay presentation. Ask about them respectfully and counsel families.
- **Financial and social barriers**: most families pay out of pocket. Explain the plan, its costs and its importance clearly; enrol eligible children in the National Health Insurance Authority schemes or hospital support programmes where they exist; and liaise with social workers, especially for children with cancer, where treatment abandonment is a major cause of death.
- **Referral**: know when to refer, for example first cleft anomalies involving the facial nerve, extensive lymphatic malformations, thyroid carcinoma and all childhood malignancies, to a centre with paediatric oncology, anaesthesia and intensive care.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Most neck masses in children are benign; reactive and inflammatory lymph nodes are the commonest cause, followed by congenital lesions, with malignancy a small minority.',
    'Age, site and tempo of growth narrow the differential diagnosis before any investigation is ordered.',
    'Cervical nodes up to about 1 cm are normal in children; a supraclavicular node at any size, or a node that is hard, fixed, matted, larger than 2 cm or persistently enlarging, needs investigation.',
    'Ultrasound is the first-line imaging test for almost every paediatric neck mass.',
    'Every child with suspected lymphoma needs a chest radiograph before any anaesthetic or sedation, because an anterior mediastinal mass can cause fatal airway or cardiovascular collapse.',
    'Do not give corticosteroids before a tissue diagnosis in suspected lymphoma; they can make the biopsy non-diagnostic.',
    'Tuberculous lymphadenitis is common in Nigeria; diagnose it with FNAC, acid-fast staining and Xpert MTB/RIF, treat it with anti-TB chemotherapy, and avoid incising cold abscesses.',
    'Non-tuberculous mycobacterial lymphadenitis presents in toddlers with a unilateral node and violaceous skin and is best treated by complete excision, not incision and drainage.',
    'A thyroglossal duct cyst moves with tongue protrusion; confirm a normal thyroid on ultrasound and treat with the Sistrunk operation, which removes the central hyoid.',
    'Second branchial anomalies open at the anterior border of sternocleidomastoid; the tract runs between the internal and external carotid arteries to the tonsillar fossa.',
    'Recurrent left lower neck abscess or suppurative thyroiditis in a child suggests a third or fourth arch pyriform sinus tract.',
    'Infantile haemangioma proliferates in the first months and involutes; propranolol is first-line for problematic lesions, and beard-distribution lesions suggest airway haemangioma.',
    'Lymphatic malformations transilluminate, never involute, may enlarge suddenly with haemorrhage or infection, and are treated first with sclerotherapy when macrocystic.',
    'Burkitt lymphoma is endemic in Nigeria, grows extremely fast and requires urgent diagnosis and tumour lysis prophylaxis before chemotherapy.',
  ],

  examTips: [
    'In the short case, always relate the mass to the midline, the hyoid and sternocleidomastoid, and demonstrate movement with swallowing and with tongue protrusion; examiners expect both tests for a midline mass.',
    'When asked about the Sistrunk operation, state the three components (cyst, central hyoid, tract to the foramen caecum) and the reason: the duct passes through or around the hyoid and is often branched.',
    'Know the course of a second branchial fistula using the arch rule: deep to second arch structures, superficial to third arch structures, between the internal and external carotid arteries, ending in the tonsillar fossa.',
    'For any question on lymph node biopsy, mention the chest radiograph before anaesthesia, sending tissue fresh as well as in formalin and for mycobacterial culture, and protection of the spinal accessory nerve in the posterior triangle.',
    'Distinguish vascular tumours from malformations using the ISSVA classification; examiners penalise the use of "cystic hygroma" or "cavernous haemangioma" without explaining the modern terms.',
    'In viva questions on chronic cervical lymphadenopathy in Nigeria, structure your answer around TB, HIV and lymphoma, and show that you know when FNAC suffices and when excision biopsy is needed.',
    'Be ready to give a red-flag list for malignancy and an age-based differential diagnosis from memory; these are favourite opening questions.',
  ],

  clinicalPearls: [
    'Mark a small node with the child awake before anaesthesia; nodes that are obvious in clinic can be impossible to find on the operating table.',
    'A "dermoid" found at operation to be attached to the hyoid should be treated as a thyroglossal cyst, so consent for a Sistrunk operation beforehand.',
    'Needle aspiration rather than incision is preferred for infected congenital cysts and suspected mycobacterial abscesses; incision creates the very sinus you will later struggle to excise.',
    'A left-sided neck abscess that keeps coming back after drainage is a pyriform sinus tract until proved otherwise; look in the pyriform fossa.',
    'An infant with a beard-distribution haemangioma and a hoarse cry or noisy breathing needs airway endoscopy, not reassurance.',
    'Nodes that enlarge during the first weeks of anti-TB therapy are usually a paradoxical reaction; check adherence and drug susceptibility before changing treatment.',
    'A firm mass within sternocleidomastoid in a 3-week-old infant is almost always a sternocleidomastoid tumour; ultrasound confirms it and physiotherapy treats it, so a biopsy is not needed.',
    'Ask specifically whether the child has received steroids, including herbal remedies that may contain them, before planning a lymphoma biopsy.',
  ],

  commonMistakes: [
    'Excising a midline neck "cyst" without first confirming a normally sited thyroid gland, leaving a child permanently hypothyroid after removal of ectopic thyroid.',
    'Performing simple excision of a thyroglossal duct cyst without removing the central hyoid and tract, leading to high recurrence.',
    'Incising and draining a non-tuberculous mycobacterial node or a tuberculous cold abscess, producing a chronic discharging sinus.',
    'Starting empirical anti-tuberculous therapy for chronic cervical lymphadenopathy without attempting FNAC, acid-fast staining or Xpert testing, and so missing lymphoma.',
    'Giving repeated courses of antibiotics for a persistent non-tender node instead of setting a review date and investigating if it fails to resolve.',
    'Anaesthetising a child with suspected lymphoma for node biopsy without a chest radiograph, risking catastrophic airway collapse from a mediastinal mass.',
    'Placing the incision for a submandibular node biopsy too close to the mandible, injuring the marginal mandibular nerve, or dissecting carelessly in the posterior triangle and dividing the spinal accessory nerve.',
    'Sending an entire lymph node in formalin when lymphoma is suspected, so that flow cytometry and microbiological culture cannot be done.',
    'Delaying referral of an infant with a rapidly growing haemangioma until involution is expected, missing the window for effective propranolol therapy.',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the neck, the thyroid and paediatric surgery.',
    'Holcomb GW III, Murphy JP, St Peter SD, editors. Holcomb and Ashcraft\'s Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020. Chapters on lymphadenopathy, cysts and sinuses of the neck, and vascular anomalies.',
    'Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, editors. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011.',
    'Sistrunk WE. The surgical treatment of cysts of the thyroglossal tract. Annals of Surgery. 1920;71(2):121–122.',
    'Work WP. Newer concepts of first branchial cleft defects. Laryngoscope. 1972;82(9):1581–1593.',
    'de Serres LM, Sie KC, Richardson MA. Lymphatic malformations of the head and neck: a proposal for staging. Archives of Otolaryngology – Head and Neck Surgery. 1995;121(5):577–582.',
    'International Society for the Study of Vascular Anomalies. ISSVA Classification of Vascular Anomalies (2018 version; updated periodically). Available at issva.org/classification.',
    'Jones PG, Campbell PE. Tuberculous lymphadenitis in childhood: the significance of anonymous mycobacteria. British Journal of Surgery. 1962;50:302–314.',
    'Léauté-Labrèze C, Dumas de la Roque E, Hubiche T, Boralevi F, Thambo JB, Taïeb A. Propranolol for severe hemangiomas of infancy. New England Journal of Medicine. 2008;358(24):2649–2651.',
    'Krowchuk DP, Frieden IJ, Mancini AJ, et al. Clinical practice guideline for the management of infantile hemangiomas. Pediatrics. 2019;143(1):e20183475.',
    'Lindeboom JA, Kuijper EJ, Bruijnesteijn van Coppenraet ES, Lindeboom R, Prins JM. Surgical excision versus antibiotic treatment for nontuberculous mycobacterial cervicofacial lymphadenitis in children: a multicenter, randomized, controlled trial. Clinical Infectious Diseases. 2007;44(8):1057–1064.',
    'World Health Organization. WHO consolidated guidelines on tuberculosis. Module 5: management of tuberculosis in children and adolescents. Geneva: WHO; 2022.',
    'Francis GL, Waguespack SG, Bauer AJ, et al. Management guidelines for children with thyroid nodules and differentiated thyroid cancer: the American Thyroid Association Guidelines Task Force on Pediatric Thyroid Cancer. Thyroid. 2015;25(7):716–759.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 6-year-old girl has a 2 cm smooth, painless, cystic swelling in the midline of the neck just below the hyoid bone, present for 4 months. It moves upwards when she swallows and when she protrudes her tongue. What is the most important investigation before definitive surgery?`,
      options: [
        `Fine-needle aspiration cytology of the swelling`,
        `CT scan of the neck with contrast`,
        `Ultrasound of the neck to confirm a normally sited thyroid gland`,
        `Barium swallow to outline the tract`,
        `Serum calcium and parathyroid hormone`,
      ],
      correctAnswer: 2,
      explanation: `The findings are classic for a thyroglossal duct cyst. Before excision, ultrasound must confirm a normal thyroid in the usual position, because a midline mass may be ectopic thyroid that is the child's only functioning thyroid; removing it causes permanent hypothyroidism. FNAC is not routinely needed and rarely changes management. CT adds radiation without adding essential information. Barium swallow is used for pyriform sinus tracts, not thyroglossal cysts, and parathyroid tests are irrelevant to this lesion.`,
    },
    {
      id: 'q2',
      question: `During a Sistrunk operation for a thyroglossal duct cyst, which step most reduces the risk of recurrence?`,
      options: [
        `Excision of the central portion of the hyoid bone in continuity with the tract`,
        `Routine placement of a suction drain for 5 days`,
        `Injection of methylene blue into the cyst before dissection`,
        `Excision of the pyramidal lobe of the thyroid`,
        `Closure of the strap muscles in two layers`,
      ],
      correctAnswer: 0,
      explanation: `The thyroglossal duct passes through or immediately around the developing hyoid bone and is often branched, so removal of the central hyoid with a core of tissue up to the foramen caecum is the key step that lowers recurrence from about 50% after simple excision to a few percent. Drains manage dead space but do not affect recurrence. Dye can help identify a tract but stains tissue and is not essential. The pyramidal lobe is not routinely removed, and muscle closure technique does not influence recurrence.`,
    },
    {
      id: 'q3',
      question: `A 3-year-old boy has had a unilateral, non-tender, 3 cm submandibular swelling for 8 weeks. He is afebrile and well. The overlying skin has become thin and purplish. Chest radiograph is normal, there is no TB contact, and the tuberculin test shows a 7 mm induration. What is the most appropriate treatment?`,
      options: [
        `Incision and drainage under general anaesthesia`,
        `A 6-month course of standard anti-tuberculous therapy`,
        `Oral amoxicillin–clavulanate for 2 weeks`,
        `Repeated needle aspiration every week`,
        `Complete surgical excision of the affected nodes`,
      ],
      correctAnswer: 4,
      explanation: `A well toddler with a unilateral submandibular node, violaceous thinning skin, no TB contact, a normal chest film and an intermediate tuberculin reaction suggests non-tuberculous mycobacterial lymphadenitis. Complete excision gives the highest cure rate and best cosmesis, as shown in a randomised trial. Incision and drainage leaves a chronic discharging sinus. Standard anti-TB therapy is ineffective against most NTM. Ordinary antibiotics do not treat mycobacteria, and repeated aspiration does not eradicate the infection.`,
    },
    {
      id: 'q4',
      question: `A 12-year-old boy presents with a 3 cm rubbery, non-tender left supraclavicular node, night sweats and weight loss over 2 months. A surgeon plans excision biopsy under general anaesthesia. Which investigation must be reviewed before the anaesthetic?`,
      options: [
        `Serum lactate dehydrogenase`,
        `Chest radiograph`,
        `Tuberculin skin test`,
        `Abdominal ultrasound`,
        `Monospot test`,
      ],
      correctAnswer: 1,
      explanation: `This picture strongly suggests lymphoma, which often involves the anterior mediastinum. Under general anaesthesia a mediastinal mass can compress the airway and great vessels, causing collapse that intubation cannot reverse; a chest radiograph must therefore be reviewed first, and if a mass is present the anaesthetist and oncologist plan alternatives such as local anaesthetic biopsy. LDH helps assess tumour burden but does not alter anaesthetic safety. Tuberculin testing, abdominal ultrasound and the Monospot test are useful but are not critical safety checks.`,
    },
    {
      id: 'q5',
      question: `A 2-year-old child has a pit at the anterior border of the right sternocleidomastoid muscle in the lower third of the neck that intermittently discharges clear mucus. At surgery, the tract is followed upwards. Between which structures would you expect it to pass?`,
      options: [
        `Between the internal jugular vein and the vagus nerve`,
        `Deep to the hypoglossal nerve and the internal carotid artery`,
        `Through the thyrohyoid membrane into the pyriform fossa`,
        `Between the internal and external carotid arteries, superficial to the hypoglossal nerve`,
        `Through the parotid gland, medial to the facial nerve`,
      ],
      correctAnswer: 3,
      explanation: `A pit at the anterior border of sternocleidomastoid in the lower neck is a second branchial sinus or fistula. Following the arch rule, the tract runs deep to second arch derivatives and superficial to third arch structures, so it passes superficial to the hypoglossal and glossopharyngeal nerves, between the internal and external carotid arteries, and ends in the tonsillar fossa. Passage through the thyrohyoid membrane describes third or fourth arch tracts. A parotid course relates to first cleft anomalies, and the other options are anatomically incorrect.`,
    },
    {
      id: 'q6',
      question: `A 7-year-old girl has had three episodes of a painful swelling in the left lower anterior neck over 18 months, each treated by incision and drainage. Ultrasound now shows inflammation extending into the left thyroid lobe. What is the most likely underlying diagnosis?`,
      options: [
        `A third or fourth branchial arch sinus from the pyriform fossa`,
        `An infected thyroglossal duct cyst`,
        `Tuberculous lymphadenitis with a collar-stud abscess`,
        `Infected lymphatic malformation`,
        `Papillary thyroid carcinoma with nodal metastasis`,
      ],
      correctAnswer: 0,
      explanation: `Recurrent left lower neck abscesses, especially with thyroid involvement or suppurative thyroiditis, are characteristic of a third or fourth arch sinus beginning in the pyriform fossa; most are left-sided. Drainage alone fails because the tract persists, and endoscopy with cauterisation or excision is needed. A thyroglossal cyst is midline and related to the hyoid. Tuberculous abscesses are typically cold and not recurrently acute. Lymphatic malformations are usually present from infancy, and carcinoma would not present as repeated acute abscesses.`,
    },
    {
      id: 'q7',
      question: `A 3-week-old boy born by breech delivery has a firm, non-tender, 2 cm mass in the lower part of the right sternocleidomastoid. His head is tilted to the right and his chin rotated to the left. What is the most appropriate initial management?`,
      options: [
        `Fine-needle aspiration cytology`,
        `MRI of the neck under sedation`,
        `Ultrasound confirmation and a programme of passive stretching physiotherapy`,
        `Early surgical division of the sternocleidomastoid`,
        `A collar to hold the head in the neutral position`,
      ],
      correctAnswer: 2,
      explanation: `This is a sternocleidomastoid tumour of infancy with torticollis, typically appearing at 2–4 weeks after a difficult delivery. Ultrasound confirms fusiform enlargement of the muscle, and parent-delivered stretching physiotherapy resolves most cases. Biopsy and MRI under sedation are unnecessary when the clinical and ultrasound features are typical. Surgery is reserved for persistent torticollis after adequate physiotherapy, usually beyond 12–18 months. Collars are not part of standard management and do not treat the shortened muscle.`,
    },
    {
      id: 'q8',
      question: `A 9-year-old boy in Enugu has a rapidly enlarging swelling of the right mandible over 3 weeks, with loosening of the molar teeth and a 3 cm upper jugular node. Which of the following is the most likely diagnosis?`,
      options: [
        `Tuberculous lymphadenitis with osteomyelitis`,
        `Endemic Burkitt lymphoma`,
        `Ameloblastoma`,
        `Hodgkin lymphoma`,
        `Dental abscess with reactive lymphadenopathy`,
      ],
      correctAnswer: 1,
      explanation: `A rapidly growing jaw tumour with loosening teeth in a school-aged child in a malaria-endemic region is the classic presentation of endemic Burkitt lymphoma, which is EBV-associated and has an extremely short doubling time. Ameloblastoma grows slowly over years and is uncommon at this age. Hodgkin lymphoma presents with slowly enlarging nodes, rarely jaw masses. Tuberculous osteomyelitis of the mandible is rare and indolent, and a dental abscess would be painful and inflamed rather than a rapidly growing mass.`,
    },
    {
      id: 'q9',
      question: `A child with confirmed Burkitt lymphoma is about to start chemotherapy. His serum uric acid and LDH are high. Which measure is most important to start before the first dose?`,
      options: [
        `Prophylactic oral antifungal therapy`,
        `Fluid restriction to prevent overload`,
        `Insertion of a central venous catheter for parenteral nutrition`,
        `Oral potassium supplements`,
        `Intravenous hydration with allopurinol or rasburicase`,
      ],
      correctAnswer: 4,
      explanation: `Burkitt lymphoma has a very high proliferation rate, and chemotherapy causes rapid cell death with release of potassium, phosphate and uric acid, producing tumour lysis syndrome and acute kidney injury. Prevention with vigorous hydration and allopurinol, or rasburicase where available, and close electrolyte monitoring is essential. Fluid restriction would worsen renal injury. Potassium supplements are dangerous because hyperkalaemia is a feature of tumour lysis. Antifungal prophylaxis and parenteral nutrition may have roles but are not the priority.`,
    },
    {
      id: 'q10',
      question: `A 10-year-old girl has had matted, firm, slightly tender right posterior triangle nodes for 3 months, with evening fevers and weight loss. Her uncle, who lives with the family, has a chronic cough. What is the best next step to establish the diagnosis?`,
      options: [
        `Start a 6-month course of anti-tuberculous drugs empirically`,
        `Excise all the matted nodes en bloc`,
        `Give a 2-week course of amoxicillin–clavulanate and review`,
        `Fine-needle aspiration with acid-fast staining and Xpert MTB/RIF, plus chest radiograph`,
        `Request a CT scan of the neck and chest`,
      ],
      correctAnswer: 3,
      explanation: `Matted posterior triangle nodes, systemic symptoms and a household contact with chronic cough strongly suggest tuberculous lymphadenitis. FNAC with Ziehl–Neelsen staining and Xpert MTB/RIF confirms TB quickly and detects rifampicin resistance, and a chest radiograph looks for pulmonary disease. Empirical treatment without attempting confirmation risks missing lymphoma or resistance. En bloc excision is unnecessary and risks nerve injury because TB is treated medically. Antibiotics only delay diagnosis, and CT adds cost and radiation without providing a microbiological diagnosis.`,
    },
    {
      id: 'q11',
      question: `A 4-month-old girl has a rapidly growing red haemangioma covering the chin, lower lip and anterior neck. Her mother reports that she has developed noisy breathing over the last week. What is the most appropriate next step?`,
      options: [
        `Reassure that the haemangioma will involute and review in 6 months`,
        `Urgent airway assessment by endoscopy and start propranolol under specialist supervision`,
        `Surgical excision of the neck component`,
        `Laser treatment of the skin lesion`,
        `Topical timolol to the skin lesion`,
      ],
      correctAnswer: 1,
      explanation: `A haemangioma in a beard distribution is associated with subglottic haemangioma, and new noisy breathing suggests airway involvement. Urgent airway endoscopy and systemic propranolol, started with monitoring for hypoglycaemia and bradycardia, are indicated. Simple reassurance ignores a potentially fatal airway lesion. Surgery during proliferation is hazardous and unnecessary when propranolol works. Laser treats only superficial skin and topical timolol is for small superficial lesions; neither addresses an airway haemangioma.`,
    },
    {
      id: 'q12',
      question: `A newborn has a soft, compressible, non-tender 6 cm swelling in the left posterior triangle that transilluminates brilliantly. Ultrasound shows large thin-walled cysts without solid components. Breathing and feeding are normal. Which treatment is usually first-line for this lesion if it needs treatment?`,
      options: [
        `Oral propranolol`,
        `Radical excision with sacrifice of involved nerves`,
        `Incision and drainage`,
        `Radiotherapy`,
        `Percutaneous sclerotherapy, for example with OK-432, doxycycline or bleomycin`,
      ],
      correctAnswer: 4,
      explanation: `A transilluminating multicystic posterior triangle mass in a neonate is a macrocystic lymphatic malformation. Sclerotherapy is first-line for macrocystic lesions, often over several sessions, with good results. Propranolol treats infantile haemangioma, not lymphatic malformation. Radical excision sacrificing nerves is not justified for a benign lesion and should not be first-line. Incision and drainage leads to persistent leak and infection, and radiotherapy has no role in benign vascular malformations in children.`,
    },
    {
      id: 'q13',
      question: `A 5-year-old boy presents with a 2-day history of fever and a tender, warm, 3 cm right submandibular node with mild overlying redness. He is drinking well and not toxic. There is no fluctuance. What is the most appropriate management?`,
      options: [
        `Oral antistaphylococcal and antistreptococcal antibiotic, such as amoxicillin–clavulanate, with review in 48–72 hours`,
        `Immediate incision and drainage`,
        `Excision biopsy of the node`,
        `Start anti-tuberculous therapy`,
        `Reassurance without antibiotics and review in 6 weeks`,
      ],
      correctAnswer: 0,
      explanation: `Acute bacterial lymphadenitis in a well child is usually caused by Staphylococcus aureus or group A streptococcus and is treated with an oral agent covering both, such as amoxicillin–clavulanate or cefalexin, with review in 48–72 hours and ultrasound if there is no improvement. Without fluctuance there is no abscess to drain. Excision biopsy and anti-TB therapy are inappropriate for a 2-day acute illness. Reassurance alone ignores a treatable bacterial infection that may progress to an abscess.`,
    },
    {
      id: 'q14',
      question: `A 14-year-old girl has a 1.5 cm firm, painless nodule in the right lobe of the thyroid. Thyroid function is normal. Which statement best guides management?`,
      options: [
        `Thyroid nodules in children are less likely to be malignant than in adults, so observation is sufficient`,
        `Radioactive iodine should be given to shrink the nodule`,
        `Thyroid nodules in children carry a higher risk of malignancy than in adults and need ultrasound and ultrasound-guided FNAC`,
        `Total thyroidectomy should be done without cytology`,
        `Levothyroxine suppression is the treatment of choice`,
      ],
      correctAnswer: 2,
      explanation: `The American Thyroid Association paediatric guideline notes that thyroid nodules in children are more often malignant than in adults, so a palpable nodule warrants ultrasound and ultrasound-guided FNAC reported by the Bethesda system. Observation alone is unsafe. Radioactive iodine is not used for undiagnosed nodules. Thyroidectomy without cytology risks unnecessary surgery and poor planning of node dissection. Levothyroxine suppression is not an effective treatment for a solitary nodule and is not recommended in children.`,
    },
    {
      id: 'q15',
      question: `A house officer plans excision biopsy of a 2 cm node in the right posterior triangle of a 13-year-old boy. Which structure is most at risk during this procedure?`,
      options: [
        `Marginal mandibular branch of the facial nerve`,
        `Hypoglossal nerve`,
        `Recurrent laryngeal nerve`,
        `Spinal accessory nerve`,
        `Phrenic nerve`,
      ],
      correctAnswer: 3,
      explanation: `The spinal accessory nerve crosses the posterior triangle very superficially, just deep to the investing fascia, and is the nerve most often injured in posterior triangle node biopsy, causing shoulder droop, pain and weak abduction from trapezius paralysis. The marginal mandibular nerve is at risk in submandibular surgery. The hypoglossal nerve lies in the anterior triangle above the carotid bifurcation. The recurrent laryngeal nerve is at risk in thyroid surgery, and the phrenic nerve lies deep to the prevertebral fascia.`,
    },
    {
      id: 'q16',
      question: `A 3-year-old child has fever, neck stiffness with reluctance to turn the head, drooling and a muffled voice following an upper respiratory tract infection. A lateral neck radiograph shows widening of the prevertebral soft tissue. What is the most likely diagnosis?`,
      options: [
        `Meningitis`,
        `Peritonsillar abscess`,
        `Acute epiglottitis`,
        `Sternocleidomastoid tumour of infancy`,
        `Retropharyngeal abscess`,
      ],
      correctAnswer: 4,
      explanation: `Retropharyngeal abscess occurs mainly in children under about 5 years, when retropharyngeal nodes are present, and follows upper respiratory infection. Neck stiffness or torticollis, drooling, a muffled voice and prevertebral widening on a lateral neck film are characteristic. Peritonsillar abscess is mainly adolescent with trismus and uvular deviation. Epiglottitis causes thumbprint swelling of the epiglottis, not prevertebral widening. Meningitis lacks the radiographic finding, and sternocleidomastoid tumour presents in infants without fever.`,
    },
    {
      id: 'q17',
      question: `A 10-year-old girl with chronic cervical lymphadenopathy is found to have Hodgkin lymphoma on excision biopsy. Before referral, a resident asks what should have been done with the specimen. Which handling is most appropriate for a node excised for suspected lymphoma?`,
      options: [
        `Place the entire node in formalin for routine histology`,
        `Send part fresh in saline for flow cytometry and cytogenetics, part in formalin, and part for mycobacterial culture`,
        `Freeze the entire node at minus 20 degrees`,
        `Send the node in alcohol for cytology`,
        `Bisect the node and send one half to microbiology only`,
      ],
      correctAnswer: 1,
      explanation: `When lymphoma is suspected, the node should be removed intact and divided as agreed with the pathologist: fresh tissue in saline for flow cytometry, cytogenetics and molecular studies, formalin-fixed tissue for histology and immunohistochemistry, and tissue for mycobacterial culture because TB is an important differential. Placing the whole node in formalin prevents flow cytometry and culture. Freezing in an ordinary freezer and alcohol fixation damage architecture, and sending half only to microbiology wastes tissue needed for diagnosis.`,
    },
    {
      id: 'q18',
      question: `A 4-year-old boy is started on anti-tuberculous therapy for Xpert-confirmed, drug-susceptible tuberculous cervical lymphadenitis. After 4 weeks, the nodes have enlarged and a new node has appeared, although he is otherwise better and gaining weight. Adherence is confirmed. What is the most likely explanation?`,
      options: [
        `Development of multidrug-resistant TB`,
        `Coexisting Hodgkin lymphoma`,
        `Secondary bacterial infection requiring incision and drainage`,
        `Paradoxical reaction to treatment`,
        `Inadequate drug absorption requiring double doses`,
      ],
      correctAnswer: 3,
      explanation: `Enlargement of existing nodes or the appearance of new nodes during the early weeks of effective therapy in a child who is otherwise improving is a recognised paradoxical reaction, an immune-mediated phenomenon. With drug-susceptible disease and good adherence, resistance is unlikely. Coexisting lymphoma should be considered if the child deteriorates or the course is atypical, but it is less likely here. There are no features of acute bacterial infection, and doubling doses would be unsafe and unjustified.`,
    },
    {
      id: 'q19',
      question: `An 8-year-old boy has a smooth, painless, firm 1.5 cm submental swelling attached to the overlying skin. It does not move with swallowing or tongue protrusion. Ultrasound shows a well-defined cyst with echogenic contents; the thyroid is normal. What is the most likely diagnosis?`,
      options: [
        `Dermoid cyst`,
        `Thyroglossal duct cyst`,
        `Plunging ranula`,
        `Reactive submental lymph node`,
        `Ectopic thyroid`,
      ],
      correctAnswer: 0,
      explanation: `A submental cyst attached to the skin that does not move with swallowing or tongue protrusion and contains echogenic material (keratin) is typical of a dermoid cyst, treated by simple excision. A thyroglossal cyst moves with tongue protrusion because of its attachment to the hyoid and tongue base. A plunging ranula is a soft, thin-walled pseudocyst often with a floor-of-mouth component. A reactive node would be solid with a hilum, and ectopic thyroid would be solid tissue with an absent normal gland.`,
    },
    {
      id: 'q20',
      question: `A 3-year-old girl has had fever for 6 days, bilateral non-purulent conjunctivitis, red cracked lips, a polymorphous rash and a 2 cm unilateral tender cervical node. She has not improved on oral antibiotics. Why is it urgent to make the correct diagnosis?`,
      options: [
        `The node is likely to become a tuberculous cold abscess`,
        `She needs urgent excision biopsy to exclude lymphoma`,
        `Untreated, the condition can cause coronary artery aneurysms`,
        `The condition is highly contagious to siblings`,
        `She is at high risk of retropharyngeal abscess`,
      ],
      correctAnswer: 2,
      explanation: `Prolonged fever with conjunctivitis, oral mucosal changes, rash and unilateral cervical lymphadenopathy of at least 1.5 cm meets criteria for Kawasaki disease, a vasculitis that causes coronary artery aneurysms if not treated promptly with intravenous immunoglobulin and aspirin. Recognising it prevents unnecessary surgery. TB does not cause this acute multisystem picture. Excision biopsy is not needed. Kawasaki disease is not known to be contagious, and retropharyngeal abscess is not its recognised complication.`,
    },
    {
      id: 'q21',
      question: `A 16-year-old boy has a 4 cm cystic swelling at the anterior border of the left sternocleidomastoid at the junction of its upper and middle thirds. It appeared after a sore throat and is now red and tender, with fluctuance. Ultrasound shows a thick-walled cyst with debris. What is the most appropriate immediate management?`,
      options: [
        `Formal incision and drainage with a corrugated drain`,
        `Immediate complete excision of the cyst`,
        `Observation without antibiotics`,
        `Antibiotics with needle aspiration, followed by elective complete excision when inflammation settles`,
        `Sclerotherapy with doxycycline`,
      ],
      correctAnswer: 3,
      explanation: `An infected second branchial cleft cyst should be treated with antibiotics and, if needed, needle aspiration, then completely excised electively once inflammation settles. Formal incision and drainage creates scarring that makes later excision difficult and increases recurrence. Excision of an acutely inflamed cyst is technically hazardous and more likely to be incomplete. Observation without antibiotics risks spreading infection. Sclerotherapy is used for lymphatic malformations, not branchial cysts, which have an epithelial lining and need excision.`,
    },
    {
      id: 'q22',
      question: `An 8-month-old girl has a soft, bluish, warm mass on the side of the neck that was not present at birth, appeared at 3 weeks of age and grew rapidly over the next 4 months but has now stopped growing. Which immunohistochemical marker would be positive if it were biopsied?`,
      options: [
        `GLUT1`,
        `Desmin`,
        `CD30`,
        `S-100`,
        `Thyroglobulin`,
      ],
      correctAnswer: 0,
      explanation: `A lesion appearing after birth, proliferating rapidly over the first months and then plateauing is an infantile haemangioma, and GLUT1 immunostaining is positive in infantile haemangioma but negative in vascular malformations and congenital haemangiomas. Desmin is a marker of muscle tumours such as rhabdomyosarcoma. CD30 is expressed by Reed–Sternberg cells and anaplastic large cell lymphoma. S-100 marks neural and melanocytic tumours and Langerhans cells. Thyroglobulin marks thyroid follicular tissue. In practice biopsy is rarely needed because the history is diagnostic.`,
    },
    {
      id: 'q23',
      question: `A 2-year-old boy has a firm 3 cm mass in the left lower neck. His mother has noticed that his left eyelid droops and the left pupil is smaller than the right. What investigation is most useful in supporting the likely diagnosis?`,
      options: [
        `Monospot test`,
        `Thyroid function tests`,
        `Serum alpha-fetoprotein`,
        `Tuberculin skin test`,
        `Urinary catecholamine metabolites (VMA and HVA)`,
      ],
      correctAnswer: 4,
      explanation: `A firm neck mass with Horner syndrome (ptosis and miosis) in a young child suggests neuroblastoma of the cervical sympathetic chain. Raised urinary vanillylmandelic and homovanillic acids support the diagnosis, alongside imaging and biopsy. The Monospot test is unreliable in young children and does not explain Horner syndrome. Thyroid function would not explain the eye signs. Alpha-fetoprotein is a marker for germ cell tumours and hepatoblastoma. The tuberculin test is not relevant to a sympathetic chain tumour.`,
    },
    {
      id: 'q24',
      question: `A 5-year-old girl with chronic bilateral cervical lymphadenopathy is about to undergo excision biopsy for suspected lymphoma. Her mother mentions that a clinic elsewhere gave her prednisolone for 2 weeks "to reduce the swelling", and the nodes shrank. What is the main concern?`,
      options: [
        `Steroids will increase the risk of wound infection only`,
        `Steroids can partially treat lymphoma and make the biopsy non-diagnostic`,
        `Steroids cause adrenal suppression that prevents any anaesthetic`,
        `Shrinkage of the nodes proves the diagnosis is reactive`,
        `Steroids confirm tuberculous disease`,
      ],
      correctAnswer: 1,
      explanation: `Corticosteroids are lymphocytolytic and can shrink lymphoma, especially lymphoblastic and other high-grade lymphomas, altering histology and making biopsy non-diagnostic, and they may also precipitate tumour lysis. Shrinkage after steroids therefore does not prove a benign diagnosis. Steroids do increase infection risk, but that is not the main concern. Adrenal suppression after a short course requires perioperative awareness and possible steroid cover but does not prohibit anaesthesia. Steroid response does not confirm TB; steroids can worsen untreated TB.`,
    },
    {
      id: 'q25',
      question: `A 9-month-old boy has a 5 cm soft, cystic, transilluminating swelling of the right neck, present since birth. During a cold, the swelling enlarged suddenly over 24 hours, became tense and bluish, and he now has noisy breathing. What is the most likely cause of the sudden change?`,
      options: [
        `Malignant transformation of the lesion`,
        `Rupture of a branchial cyst into the pharynx`,
        `Intralesional haemorrhage or infection in a lymphatic malformation`,
        `Proliferative phase of an infantile haemangioma`,
        `Acute suppurative thyroiditis`,
      ],
      correctAnswer: 2,
      explanation: `A cystic, transilluminating neck swelling present since birth is a lymphatic malformation, which classically enlarges suddenly with intralesional haemorrhage or infection, often during an upper respiratory tract infection, and may compromise the airway. Malignant transformation does not occur. Branchial cysts are rarely present from birth and rupture would decompress rather than enlarge them. Infantile haemangiomas are not present at birth and grow over weeks, not hours. Suppurative thyroiditis is a midline or left lower neck infection without transillumination.`,
    },
  ],
};

export default article;
