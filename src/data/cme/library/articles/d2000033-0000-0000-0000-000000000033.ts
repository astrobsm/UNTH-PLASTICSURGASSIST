import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Brain and Spinal Cord Tumours: Principles of Diagnosis and Management`,

  overview: `Tumours of the central nervous system (CNS) are not the commonest tumours a general surgeon will meet, but they are among the most important to recognise early. A headache that wakes a patient at night, a first seizure in a 45-year-old, a child who vomits every morning and walks unsteadily, a woman who has quietly lost the outer halves of both visual fields, or a man with known prostate cancer who now has back pain and weak legs: each of these is a tumour of the brain or spinal cord until proved otherwise. In every case the outcome depends far more on how quickly the doctor in front of the patient thinks of the diagnosis and arranges imaging than on any later operation.

The brain and spinal cord sit inside rigid bony containers. A tumour therefore harms the patient in two ways: by destroying or compressing the nervous tissue around it (focal deficits and seizures), and by occupying space inside a closed box (raised intracranial pressure, brain herniation, hydrocephalus and, in the spine, cord compression). Benign tumours can kill by position alone, and a small malignant tumour in the brainstem may be inoperable, so the surgical language of benign and malignant has to be used carefully in neuro-oncology.

This lecture builds the subject from first principles. It defines the main terms, summarises what is known about the epidemiology globally and in Nigeria, and revises the applied anatomy and the physiology of intracranial pressure. It sets out the 2021 World Health Organization classification, which now combines histology with molecular markers. It then describes the clinical features of tumours by location, the common adult and paediatric tumours, the investigations and how to interpret them, emergency management (steroids, seizures, hydrocephalus and herniation), and the principles of surgery, radiotherapy and chemotherapy. Spinal tumours, including metastatic spinal cord compression, which is a true surgical emergency, have their own sections. The lecture closes with complications, prognosis, special groups (children, the elderly and pregnant women), and the practical realities of neuro-oncology in a resource-limited setting such as ours, where late presentation, limited MRI and scarce radiotherapy shape every decision.

The aim is not to make a neurosurgeon of the reader, but to make sure that the medical student can answer the examination question, the house officer does the right first things at 2 a.m., and the junior resident understands the reasoning behind the plans made at the multidisciplinary meeting.`,

  learningObjectives: [
    `Explain the Monro–Kellie doctrine, the pressure–volume curve and the mechanisms of raised intracranial pressure and brain herniation caused by tumours`,
    `Outline the 2021 WHO classification of CNS tumours, including the role of IDH, 1p/19q codeletion and other molecular markers in diagnosis and grading`,
    `Describe the clinical features of intracranial tumours by location, including raised intracranial pressure, seizures, focal deficits and false localising signs`,
    `Recognise the common adult tumours (glioma, meningioma, metastasis, pituitary adenoma, vestibular schwannoma, lymphoma) and the common paediatric tumours (pilocytic astrocytoma, medulloblastoma, ependymoma, craniopharyngioma, diffuse midline glioma)`,
    `Choose and interpret appropriate investigations, including CT, MRI sequences, endocrine tests, staging for a primary tumour and tissue diagnosis`,
    `Manage the emergencies of neuro-oncology: cerebral oedema, seizures, obstructive hydrocephalus, pituitary apoplexy and impending herniation`,
    `State the principles of surgery (biopsy, maximal safe resection, transsphenoidal surgery, CSF diversion), radiotherapy and chemotherapy, including the standard treatment of glioblastoma`,
    `Classify spinal tumours by compartment, and recognise and manage metastatic spinal cord compression as an emergency`,
    `Discuss prognosis, follow-up, palliative care and the adaptation of care for children, the elderly, pregnant women and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `A **CNS tumour** is any neoplasm arising in, or spreading to, the brain, spinal cord, their coverings (meninges), the cranial and spinal nerve roots, or the pituitary and pineal regions. It is useful to separate three groups from the start, because their behaviour and treatment differ:

- **Primary intra-axial tumours** arise from the brain or cord tissue itself (gliomas, embryonal tumours, primary CNS lymphoma). They infiltrate, have no true capsule and can rarely be cured by surgery alone.
- **Primary extra-axial tumours** arise from the coverings or nearby structures (meningioma, schwannoma, pituitary adenoma, craniopharyngioma). Most are histologically benign and many can be cured by complete removal.
- **Secondary (metastatic) tumours** reach the brain, spine or meninges from a primary cancer elsewhere. In adults they outnumber primary brain tumours.

The terms **intra-axial** (within the substance of the brain or cord) and **extra-axial** (outside it, but inside the skull or spinal canal) are basic imaging language and should be used in every presentation. In the spine the equivalent terms are **extradural**, **intradural extramedullary** and **intramedullary**.`,
      subsections: [
        {
          title: `Global epidemiology`,
          content: `Population registries in high-income countries provide the best figures. The Central Brain Tumor Registry of the United States (CBTRUS) reports that the commonest primary CNS tumour in adults is **meningioma**, followed by pituitary tumours, and that **glioblastoma** is the commonest primary malignant brain tumour. Metastases are commoner than all primary tumours combined in adults; the commonest sources are lung cancer, breast cancer and melanoma, followed by renal and colorectal cancer.

In children, CNS tumours are the commonest solid tumours and the second commonest childhood cancer after leukaemia in high-income countries. Roughly half of childhood brain tumours (more in many series) lie in the posterior fossa, although in infants under about two years supratentorial tumours predominate. The commonest are **pilocytic astrocytoma**, **medulloblastoma**, **ependymoma** and **diffuse midline glioma** of the pons, with craniopharyngioma the commonest sellar tumour of childhood.

Established risk factors are few:

- **Ionising radiation** to the head, especially in childhood (for example cranial irradiation for leukaemia), increases the risk of meningioma and glioma years later.
- **Inherited syndromes**: neurofibromatosis type 1 (optic pathway glioma), neurofibromatosis type 2 (now called NF2-related schwannomatosis: bilateral vestibular schwannomas, meningiomas, ependymomas), tuberous sclerosis (subependymal giant cell astrocytoma), von Hippel–Lindau disease (haemangioblastoma), Li–Fraumeni syndrome and Turcot syndrome.
- **Immunosuppression** (HIV infection, transplant recipients) for primary CNS lymphoma, usually associated with Epstein–Barr virus.

Mobile phones, head injury and diet have not been shown convincingly to cause brain tumours, and patients often ask about them.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `There is no national population-based registry of CNS tumours in Nigeria, so reliable incidence rates are not available. The published data are hospital-based series from neurosurgical centres such as Enugu, Ibadan, Lagos, Zaria and Kano. These series consistently describe a few features that matter in practice, although exact proportions vary between centres and should not be quoted as national figures:

- Meningiomas, gliomas and pituitary adenomas are among the commonest tumours operated on, and pituitary adenomas and craniopharyngiomas often present with severe visual loss.
- Presentation is frequently late, with large tumours, papilloedema, optic atrophy or blindness, because of distance from neurosurgical care, cost, the limited availability of CT and MRI, and initial consultation with traditional or religious healers.
- Brain metastases are probably under-diagnosed, because many patients with advanced breast, lung or prostate cancer are never imaged.
- Histological confirmation, and especially molecular testing, is not available everywhere, so many tumours are classified on histology alone.

The practical lesson for a doctor anywhere in Nigeria is that the diagnosis is usually not difficult once it is suspected; the delay lies in suspecting it and in reaching imaging.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Pathophysiology`,
      content: `An understanding of the intracranial compartments and of the physiology of intracranial pressure (ICP) explains almost every symptom of a brain tumour and every emergency in neuro-oncology.

The cranial cavity is divided by dural folds. The **falx cerebri** separates the two cerebral hemispheres, and the **tentorium cerebelli** separates the supratentorial compartment (cerebral hemispheres, diencephalon) from the infratentorial compartment or posterior fossa (cerebellum, pons and medulla). The midbrain passes through the **tentorial hiatus**, with the oculomotor nerve and the posterior cerebral artery close to the free edge of the tentorium. The medulla and cerebellar tonsils sit just above the **foramen magnum**.

Cerebrospinal fluid (CSF) is produced mainly by the choroid plexus at about 500 mL a day, flows from the lateral ventricles through the foramina of Monro, the third ventricle, the aqueduct of Sylvius and the fourth ventricle, leaves through the foramina of Luschka and Magendie into the subarachnoid space, and is absorbed through the arachnoid granulations into the venous sinuses. A tumour anywhere along this narrow pathway, especially at the aqueduct, the third ventricle or the fourth ventricle, causes **obstructive (non-communicating) hydrocephalus**.`,
      subsections: [
        {
          title: `The Monro–Kellie doctrine`,
          content: `The adult skull is a rigid box containing three components: brain (about 80%), blood (about 10%) and CSF (about 10%). The Monro–Kellie doctrine states that the total volume is fixed, so any increase in one component, or the addition of a new one such as a tumour, must be balanced by a decrease in another, or ICP rises.

The early compensation is displacement of CSF into the spinal subarachnoid space and compression of the low-pressure venous system. Once these reserves are used up, the **pressure–volume curve** turns steeply upwards: a small further increase in volume (tumour growth, oedema, a haemorrhage into the tumour, hypercapnia from sedation) produces a large rise in pressure. This explains why a patient with a large slow-growing meningioma may be nearly normal one day and comatose the next.

Normal ICP in an adult lying flat is about 5–15 mmHg. Cerebral perfusion pressure (CPP) equals mean arterial pressure minus ICP, so a rising ICP reduces brain perfusion and causes ischaemia, which in turn worsens oedema. The **Cushing response** (hypertension, bradycardia and irregular breathing) is a late sign of brainstem compression, not an early warning.`,
        },
        {
          title: `Cerebral oedema around tumours`,
          content: `Most of the swelling around a brain tumour, and therefore much of the mass effect, is **vasogenic oedema**. Tumour cells, particularly in glioblastoma and metastases, secrete vascular endothelial growth factor, which opens the blood–brain barrier and lets protein-rich fluid leak into the white matter. On CT it appears as finger-like low density spreading along white-matter tracts and sparing the cortex.

Vasogenic oedema responds well to corticosteroids, usually within 24–72 hours. This is why a patient with a metastasis who is drowsy and hemiparetic on admission may improve dramatically on dexamethasone before any operation. **Cytotoxic oedema** (from ischaemia) responds poorly to steroids. Osmotic agents such as mannitol act on all types but only briefly.`,
        },
        {
          title: `Brain herniation syndromes`,
          content: `When pressure is unequal between compartments, brain is pushed across the dural openings. The main syndromes are:

| Herniation | Mechanism | Key clinical signs |
|---|---|---|
| Subfalcine (cingulate) | Hemisphere mass pushes cingulate gyrus under falx | Often silent; may compress anterior cerebral artery, causing leg weakness |
| Transtentorial (uncal) | Medial temporal lobe (uncus) herniates through tentorial hiatus | Ipsilateral dilated pupil (third nerve), drowsiness, contralateral hemiparesis; later ipsilateral hemiparesis (Kernohan notch) |
| Central (axial) | Diffuse or bilateral supratentorial pressure pushes diencephalon down | Falling consciousness, small pupils, Cheyne–Stokes breathing, bilateral posturing |
| Tonsillar | Posterior fossa mass pushes cerebellar tonsils into foramen magnum | Neck pain and stiffness, head tilt, apnoea, sudden death |
| Upward transtentorial | Posterior fossa mass pushes cerebellum up through tentorial hiatus | Rapid deterioration, sometimes provoked by ventricular drainage |

Lumbar puncture in a patient with a mass lesion and raised ICP can provoke tonsillar herniation by lowering pressure below the foramen magnum. This is why imaging must come before lumbar puncture whenever a mass is suspected.`,
        },
        {
          title: `False localising signs`,
          content: `Raised ICP produces signs that point to the wrong site. The classic examples are:

- **Sixth (abducens) nerve palsy**, unilateral or bilateral, because of its long intracranial course over the petrous apex; it does not indicate a lesion near the nerve.
- **Third nerve palsy** from uncal herniation, which lateralises to the side of the mass but is a sign of herniation, not of a tumour of the nerve.
- **Ipsilateral hemiparesis** from compression of the opposite cerebral peduncle against the tentorial edge (Kernohan notch phenomenon).
- **Bitemporal or homonymous visual field defects** from a dilated third ventricle pressing on the chiasm in hydrocephalus.

A good examination answer always distinguishes true localising signs (those caused by the tumour itself) from false localising signs (those caused by raised pressure).`,
        },
      ],
    },
    {
      title: `Classification of CNS Tumours`,
      content: `CNS tumours are classified by the World Health Organization. The fifth edition (WHO CNS5, 2021) made two major changes from older textbooks. First, it **integrates molecular findings with histology**, so that a diagnosis such as glioblastoma now requires a particular molecular profile, and the same appearance under the microscope can carry a different name and prognosis. Second, grades are now written in Arabic numerals (CNS WHO grade 1 to 4) and are assigned **within** each tumour type rather than across all tumours.

The recommended report is a **layered (integrated) diagnosis**: the integrated diagnosis, the histological diagnosis, the CNS WHO grade and the molecular information. Where molecular testing has not been done, the suffix **NOS** (not otherwise specified) is added; where it has been done but does not fit a defined type, **NEC** (not elsewhere classified) is used. In Nigeria, NOS diagnoses are common because molecular testing is scarce, and this is acceptable as long as it is stated.`,
      subsections: [
        {
          title: `Main groups in WHO CNS5`,
          content: `| Group | Examples | Typical grade range |
|---|---|---|
| Adult-type diffuse gliomas | Astrocytoma IDH-mutant; oligodendroglioma IDH-mutant and 1p/19q-codeleted; glioblastoma IDH-wildtype | Grade 2–4 |
| Paediatric-type diffuse gliomas (low-grade and high-grade groups) | Diffuse midline glioma H3 K27-altered; diffuse hemispheric glioma H3 G34-mutant; MYB/MYBL1-altered diffuse astrocytoma | Grade 1 (low-grade types) to grade 4 (high-grade types) |
| Circumscribed astrocytic gliomas | Pilocytic astrocytoma; subependymal giant cell astrocytoma; pleomorphic xanthoastrocytoma | Grade 1–3 |
| Ependymal tumours | Supratentorial, posterior fossa and spinal ependymomas (molecularly defined); myxopapillary ependymoma; subependymoma | Grade 1–3 (subependymoma 1; myxopapillary now 2) |
| Embryonal tumours | Medulloblastoma (WNT, SHH, non-WNT/non-SHH groups); atypical teratoid/rhabdoid tumour | Grade 4 |
| Meningiomas | Meningioma, with subtypes | Grade 1–3 |
| Cranial and paraspinal nerve tumours | Schwannoma; neurofibroma; malignant peripheral nerve sheath tumour | Grade 1 (benign types) |
| Sellar region tumours | Pituitary adenoma (now called pituitary neuroendocrine tumour, PitNET); adamantinomatous and papillary craniopharyngioma | Not graded / grade 1 |
| Haematolymphoid tumours | Primary diffuse large B-cell lymphoma of the CNS | Not graded |
| Germ cell tumours | Germinoma; non-germinomatous germ cell tumours | Not graded |
| Metastases | Brain, spinal and leptomeningeal metastases | Not graded |`,
        },
        {
          title: `Molecular markers you must know`,
          content: `| Marker | Where it matters | Meaning |
|---|---|---|
| IDH1/IDH2 mutation | Adult diffuse gliomas | IDH-mutant tumours occur in younger adults and have a much better prognosis than IDH-wildtype tumours |
| 1p/19q codeletion | IDH-mutant gliomas | Defines oligodendroglioma; predicts good response to chemoradiotherapy and long survival |
| MGMT promoter methylation | Glioblastoma | Predicts benefit from temozolomide; methylated tumours respond better |
| TERT promoter mutation, EGFR amplification, chromosome 7 gain / 10 loss | IDH-wildtype diffuse astrocytic glioma in adults | Any one makes the tumour a glioblastoma (grade 4) even if it looks lower grade |
| CDKN2A/B homozygous deletion | IDH-mutant astrocytoma | Upgrades the tumour to grade 4 |
| H3 K27 alteration | Midline gliomas (pons, thalamus, spinal cord) | Defines diffuse midline glioma, a grade 4 tumour with poor prognosis |
| BRAF fusion or mutation | Pilocytic astrocytoma, others | Typical of low-grade paediatric tumours; a target for BRAF/MEK inhibitors |
| WNT or SHH activation | Medulloblastoma | WNT group has the best prognosis |

For the examination, remember three facts: IDH mutation is good news, 1p/19q codeletion means oligodendroglioma, and MGMT methylation predicts response to temozolomide.`,
        },
        {
          title: `Classification by location`,
          content: `Location often predicts the likely tumour before any histology is available, and is the basis of differential diagnosis on imaging:

| Site | Adults | Children |
|---|---|---|
| Cerebral hemisphere, intra-axial | Metastasis, glioblastoma, lower-grade glioma, lymphoma | Less common; high-grade glioma, embryonal tumours |
| Convexity, falx, skull base (extra-axial) | Meningioma | Rare |
| Sellar and suprasellar | Pituitary adenoma, meningioma, craniopharyngioma, aneurysm (mimic) | Craniopharyngioma, optic pathway glioma, germinoma |
| Cerebellopontine angle | Vestibular schwannoma, meningioma, epidermoid | Rare |
| Cerebellum | Metastasis, haemangioblastoma | Pilocytic astrocytoma, medulloblastoma |
| Fourth ventricle | Ependymoma (less common) | Ependymoma, medulloblastoma |
| Brainstem | Glioma, metastasis (uncommon) | Diffuse midline glioma of the pons |
| Pineal region | Germ cell tumour, pineal parenchymal tumour, meningioma | Germinoma (often boys) |

A useful rule: a solitary enhancing intra-axial mass at the grey–white junction in an adult over 50 is a metastasis or a glioblastoma until proved otherwise; a cystic cerebellar mass with an enhancing mural nodule is a pilocytic astrocytoma in a child and a haemangioblastoma in an adult.`,
        },
      ],
    },
    {
      title: `Clinical Features of Intracranial Tumours`,
      content: `The symptoms of a brain tumour fall into three groups: those of **raised ICP**, **seizures**, and **focal neurological deficits** that depend on the site. A fourth group, **endocrine and visual** symptoms, belongs to sellar tumours. Many patients have more than one group, and the history usually shows a progressive course over weeks to months, in contrast to the sudden onset of stroke. A sudden deterioration in a patient with a tumour suggests haemorrhage into the tumour, acute hydrocephalus or a seizure.`,
      subsections: [
        {
          title: `Raised intracranial pressure`,
          content: `The classic triad is **headache, vomiting and papilloedema**, though only a minority of patients have all three at presentation.

- **Headache** is typically worse in the morning or on waking, worse on coughing, straining or bending, and progressively more severe. In isolation, headache is a poor predictor of tumour; most patients with headache do not have a tumour, and most patients with a tumour have other features. New headache with any neurological sign, a change in personality, or headache in a patient with known cancer needs imaging.
- **Vomiting** is often early morning and may be effortless, sometimes relieving the headache. In children, recurrent morning vomiting with unsteadiness is a posterior fossa tumour until proved otherwise, and is often misdiagnosed as gastroenteritis.
- **Papilloedema** is swelling of the optic discs from raised pressure. Early on vision is normal apart from an enlarged blind spot; prolonged papilloedema leads to optic atrophy and permanent blindness. Absence of papilloedema does not exclude raised ICP.
- **Other features**: visual obscurations (brief greying of vision on standing), diplopia from sixth nerve palsy, drowsiness, and in infants an enlarging head, bulging fontanelle, splayed sutures and the sunset sign.`,
        },
        {
          title: `Seizures`,
          content: `Seizures are the presenting symptom in a large proportion of brain tumours and are especially common in slow-growing cortical tumours such as low-grade gliomas, oligodendrogliomas and dysembryoplastic neuroepithelial tumours, as well as meningiomas over the motor cortex. Glioblastoma and metastases also cause seizures.

Seizures may be **focal** (for example jerking of one hand spreading up the arm, a Jacksonian march; or an olfactory aura from a temporal tumour) with or without spread to a bilateral tonic–clonic seizure. A **first seizure in an adult** always needs brain imaging, ideally MRI with contrast. Post-ictal weakness (Todd paresis) can mimic a fixed deficit and should resolve within hours.`,
        },
        {
          title: `Focal signs by location`,
          content: `| Location | Typical features |
|---|---|
| Frontal lobe | Personality change, apathy or disinhibition, poor judgement, urinary incontinence, contralateral weakness, expressive dysphasia (dominant side), anosmia (olfactory groove meningioma) |
| Temporal lobe | Focal seizures with déjà vu or olfactory auras, memory disturbance, receptive dysphasia (dominant), contralateral upper quadrantanopia |
| Parietal lobe | Contralateral sensory loss, neglect (non-dominant), dyspraxia, lower quadrantanopia |
| Occipital lobe | Contralateral homonymous hemianopia, visual hallucinations |
| Cerebellum | Ipsilateral ataxia, intention tremor, dysdiadochokinesia, nystagmus; truncal ataxia with midline (vermis) lesions |
| Brainstem | Multiple cranial nerve palsies with long-tract signs (crossed signs), dysphagia, dysarthria |
| Cerebellopontine angle | Unilateral sensorineural hearing loss, tinnitus, imbalance, later facial numbness (fifth nerve) and facial weakness |
| Pineal region | Parinaud syndrome (upward gaze palsy, light–near dissociation), hydrocephalus |
| Corpus callosum | Cognitive decline, disconnection syndromes; glioblastoma may cross it (butterfly glioma) |

Frontal tumours are notorious for presenting late with only personality change, which relatives may attribute to depression or to spiritual causes.`,
        },
        {
          title: `Sellar tumours: visual and endocrine features`,
          content: `A pituitary or suprasellar tumour pressing on the optic chiasm from below classically causes a **bitemporal hemianopia**, often starting in the upper temporal quadrants. Craniopharyngiomas, pressing from above, may start in the lower quadrants. Patients often do not notice the field loss until they bump into objects or have road accidents; confrontation testing of the visual fields must be part of every examination of a patient with headache.

Endocrine features are of two kinds:

- **Hormone excess** from functioning adenomas: prolactinoma (amenorrhoea, galactorrhoea, infertility, reduced libido and erectile dysfunction in men), growth hormone (acromegaly in adults, gigantism in children), ACTH (Cushing disease) and, rarely, TSH (hyperthyroidism).
- **Hypopituitarism** from compression of the normal gland: typically growth hormone and gonadotrophins are lost first, then TSH and ACTH. Secondary adrenal insufficiency is the dangerous one, because it can cause collapse during intercurrent illness or surgery.

**Diabetes insipidus** at presentation is uncommon in pituitary adenoma and should suggest craniopharyngioma, germinoma, metastasis or an inflammatory lesion.`,
        },
      ],
    },
    {
      title: `Common Adult Brain Tumours`,
      content: `This section summarises the tumours that make up most of adult neuro-oncology. The emphasis is on recognition, the key imaging features, and the outline of treatment; details of radiotherapy and chemotherapy follow later.`,
      subsections: [
        {
          title: `Glioblastoma and other diffuse gliomas`,
          content: `**Glioblastoma, IDH-wildtype (CNS WHO grade 4)** is the commonest primary malignant brain tumour in adults, usually in people over fifty. It presents over weeks with headache, focal deficit, personality change or seizures. MRI shows an irregular, thick, ring-enhancing mass with central necrosis and extensive surrounding oedema; it may cross the corpus callosum. Standard treatment for a fit patient is **maximal safe resection followed by radiotherapy with concurrent and adjuvant temozolomide** (the Stupp regimen). Even with full treatment, median survival in trials is a little over a year, and long-term survival is uncommon.

**Astrocytoma, IDH-mutant (grade 2, 3 or 4)** occurs in younger adults, often in their thirties, frequently with seizures. On MRI a lower-grade tumour is a diffuse, poorly enhancing, T2/FLAIR-bright mass. Prognosis is considerably better than glioblastoma.

**Oligodendroglioma, IDH-mutant and 1p/19q-codeleted (grade 2 or 3)** typically involves the frontal cortex, often calcifies, and presents with seizures. It is the most chemosensitive glioma, and many patients survive for well over a decade.

Diffuse gliomas infiltrate beyond their visible margins, so even a complete resection of the enhancing or FLAIR abnormality leaves tumour cells behind. Surgery aims to establish the diagnosis, relieve mass effect and reduce tumour burden, which improves survival when it can be done safely.`,
        },
        {
          title: `Meningioma`,
          content: `Meningiomas arise from arachnoid cap cells and are attached to the dura. They are commoner in women (about twice as common), increase with age, and are associated with prior cranial irradiation and NF2. Common sites are the convexity, parasagittal region and falx, sphenoid wing, olfactory groove, tuberculum sellae, cerebellopontine angle and spinal canal (especially thoracic, in women).

Most (about 80%) are grade 1 and grow slowly; atypical (grade 2) and anaplastic (grade 3) meningiomas recur more often. On imaging they are extra-axial, broad-based on the dura, enhance strongly and uniformly, may show a **dural tail**, calcification and hyperostosis of the adjacent bone. They may contain progesterone receptors and can enlarge in pregnancy.

Management depends on size, symptoms and site:

- Small, asymptomatic, incidentally found meningiomas, particularly in the elderly, are usually observed with serial imaging.
- Symptomatic or growing tumours are treated by **surgical excision of the tumour with its dural attachment and any involved bone**. The extent of resection is described by the **Simpson grade**; complete removal with dura and bone (Simpson grade I) has the lowest recurrence rate.
- Stereotactic radiosurgery or fractionated radiotherapy is used for small tumours, residual tumour at the skull base or cavernous sinus, recurrent tumours and higher-grade meningiomas.

Large meningiomas can be very vascular; preoperative embolisation is used in some centres, and blood must be cross-matched before surgery.`,
        },
        {
          title: `Brain metastases`,
          content: `Metastases are the commonest intracranial tumours in adults. The commonest primaries are lung, breast, melanoma, kidney and colorectal cancers; in Nigeria, breast and prostate cancer (the latter more often to bone and spine) feature prominently in clinical practice. A significant minority of patients with brain metastases (figures vary widely between series) present with the brain lesion before the primary is known, most often from lung cancer.

Metastases are typically well circumscribed, round, ring-enhancing or solidly enhancing lesions at the **grey–white matter junction**, often multiple, with oedema disproportionate to their size. Melanoma, renal cell, choriocarcinoma and thyroid metastases tend to bleed.

Management is decided by the number, size and site of lesions, the control of the primary disease and the patient's performance status:

- **Single or few lesions, controlled systemic disease, good performance status**: surgical resection (particularly for a large lesion causing mass effect, or when the diagnosis is uncertain) and/or **stereotactic radiosurgery**, often followed by radiotherapy to the cavity.
- **Multiple lesions**: radiosurgery where available for a limited number, or whole-brain radiotherapy; systemic therapy that crosses the blood–brain barrier (for example some targeted drugs for EGFR-mutant lung cancer or HER2-positive breast cancer).
- **Poor performance status and uncontrolled disease**: best supportive care with steroids may be the kindest option; the QUARTZ trial showed that whole-brain radiotherapy added little for many such patients with lung cancer.

Patchell and colleagues showed in 1990 that for a single brain metastasis, surgery plus whole-brain radiotherapy gave better survival and quality of life than radiotherapy alone.`,
        },
        {
          title: `Pituitary adenoma (PitNET)`,
          content: `Pituitary adenomas are benign tumours of the anterior pituitary. They are classified by size (**microadenoma** under 10 mm; **macroadenoma** 10 mm or larger) and by function (non-functioning, prolactinoma, somatotroph, corticotroph and others). Non-functioning macroadenomas typically present with visual loss and hypopituitarism.

Key points of management:

- Every patient with a sellar mass needs a full **pituitary hormone profile** and a formal **visual field assessment** before treatment.
- **Prolactinomas are treated medically first**, with a dopamine agonist (cabergoline, or bromocriptine where cabergoline is not available), even when large and causing visual loss; most shrink rapidly. Surgery is for intolerance or resistance.
- A mildly raised prolactin with a large non-functioning macroadenoma is due to **stalk compression** (loss of dopamine inhibition), not a prolactinoma. A very high prolactin suggests a true prolactinoma. A falsely low result in a very large prolactinoma (the hook effect) is avoided by asking the laboratory to dilute the sample.
- Other symptomatic adenomas are treated by **transsphenoidal surgery**, through the nose and sphenoid sinus, which avoids a craniotomy.
- **Pituitary apoplexy** is sudden haemorrhage or infarction of an adenoma, presenting with thunderclap headache, visual loss, ophthalmoplegia and collapse. It needs immediate hydrocortisone and urgent neurosurgical review.`,
        },
        {
          title: `Vestibular schwannoma and other nerve tumours`,
          content: `A vestibular schwannoma (often still called an acoustic neuroma) arises from the Schwann cells of the vestibular part of the eighth cranial nerve, in the internal auditory canal and cerebellopontine angle. It presents with **unilateral progressive sensorineural hearing loss** and tinnitus, then imbalance; large tumours compress the fifth nerve (loss of the corneal reflex is an early sign), the seventh nerve, the brainstem and the fourth ventricle (hydrocephalus). Any patient with asymmetric sensorineural hearing loss needs MRI of the internal auditory meatus.

Management options are observation with serial MRI (small tumours, elderly patients), stereotactic radiosurgery (small to medium tumours), and microsurgical excision (large tumours or those compressing the brainstem). Preservation of facial nerve function is a key measure of surgical outcome. Bilateral vestibular schwannomas are diagnostic of NF2-related schwannomatosis.`,
        },
        {
          title: `Other tumours and tumour-like lesions`,
          content: `Several less common lesions are favourites in examinations because of how they present:

- **Colloid cyst of the third ventricle**: a benign cyst at the foramina of Monro in young and middle-aged adults. It can block both foramina and cause intermittent positional headache, drop attacks and, rarely, sudden death from acute hydrocephalus. A symptomatic cyst is removed endoscopically or microsurgically; a patient with a colloid cyst and acute headache with drowsiness needs emergency ventricular drainage.
- **Haemangioblastoma**: a vascular tumour (CNS WHO grade 1) of the cerebellum, brainstem or cord, typically a cyst with an enhancing mural nodule in an adult. Multiple lesions, or presentation under about 40 years, should prompt screening for von Hippel–Lindau disease (retinal angiomas, renal cell carcinoma, phaeochromocytoma). Some secrete erythropoietin and cause polycythaemia.
- **Epidermoid and dermoid cysts**: congenital inclusion cysts. Epidermoids favour the cerebellopontine angle and are bright on diffusion-weighted imaging; dermoids are midline and contain fat, and rupture causes chemical meningitis.
- **Chordoma**: a slow-growing malignant bone tumour of notochordal remnants at the clivus or sacrum, causing cranial nerve palsies (especially the sixth) or sacral pain and sphincter disturbance. It is treated by radical resection and high-dose (often proton) radiotherapy.
- **Leptomeningeal metastasis** (carcinomatous meningitis): spread of cancer over the brain and cord surfaces, most often from breast and lung cancer, melanoma and haematological malignancy. It causes multiple cranial nerve palsies, radicular pain, headache and hydrocephalus; contrast MRI of the whole neuraxis and CSF cytology confirm it, and the prognosis is usually poor.
- **Arachnoid cyst**: a CSF-filled cyst, often found incidentally in the middle cranial fossa; most need no treatment.`,
        },
        {
          title: `Primary CNS lymphoma`,
          content: `Primary CNS lymphoma is usually a diffuse large B-cell lymphoma confined to the brain, eyes, meninges or cord. It occurs in the elderly and in immunosuppressed patients, including those with advanced HIV infection. On imaging it is typically a periventricular, homogeneously enhancing mass, often involving the corpus callosum and deep grey matter.

Two practical points matter for the surgeon. First, **steroids should be withheld, if the patient is safe, until a biopsy has been taken**, because steroids can make lymphoma melt away on imaging and make the biopsy non-diagnostic. Second, the treatment is **stereotactic biopsy, not resection**, followed by high-dose methotrexate-based chemotherapy; resection does not improve survival. In a patient with HIV, the main differential diagnosis of a ring-enhancing lesion is cerebral toxoplasmosis, and a trial of anti-toxoplasma treatment with repeat imaging is common practice before biopsy.`,
        },
      ],
    },
    {
      title: `Paediatric Brain Tumours`,
      content: `Brain tumours in children differ from those in adults in their sites (more often infratentorial), their types (embryonal and low-grade glial tumours rather than metastases and glioblastoma), their presentation (hydrocephalus, vomiting and ataxia, a growing head in infants) and their treatment (great caution with radiotherapy in young children because of its effect on the developing brain). Children should be treated by a paediatric neuro-oncology team wherever possible.`,
      subsections: [
        {
          title: `Posterior fossa tumours compared`,
          content: `| Feature | Pilocytic astrocytoma | Medulloblastoma | Ependymoma |
|---|---|---|---|
| Typical site | Cerebellar hemisphere | Midline vermis, roof of fourth ventricle | Floor of fourth ventricle, extends through foramina |
| Imaging | Cyst with enhancing mural nodule | Solid, hyperdense on CT, restricted diffusion | Heterogeneous, calcified, plastic growth into foramina and cisterns |
| Grade | 1 | 4 | 2 or 3 |
| Spread | Rarely spreads | Seeds through CSF (drop metastases) | May seed through CSF |
| Main treatment | Surgery alone is often curative | Surgery, craniospinal radiotherapy (age-adapted), chemotherapy | Maximal resection, then focal radiotherapy |
| Prognosis | Excellent after complete resection | Depends on molecular group, age and spread; WNT best | Depends on extent of resection |

A child with a posterior fossa tumour usually presents with **morning headache and vomiting, truncal ataxia and papilloedema**, from obstructive hydrocephalus. Hemispheric cerebellar tumours add limb ataxia on the same side. Head tilt and neck stiffness warn of tonsillar herniation.`,
        },
        {
          title: `Craniopharyngioma`,
          content: `Craniopharyngioma arises from remnants of Rathke pouch in the sellar and suprasellar region. The adamantinomatous type affects children (and a second peak in middle age) and is typically **cystic, calcified and solid** (the cysts contain fluid often described as like machine oil). It presents with visual loss, raised ICP from hydrocephalus, **growth failure**, delayed puberty, obesity and diabetes insipidus.

Although histologically benign (grade 1), it adheres to the hypothalamus, optic apparatus and vessels. Aggressive radical removal can cause severe hypothalamic damage with obesity and behavioural problems, so many centres now favour limited surgery plus radiotherapy. Lifelong hormone replacement, including desmopressin, is often needed.`,
        },
        {
          title: `Diffuse midline glioma and others`,
          content: `**Diffuse midline glioma, H3 K27-altered**, includes what was previously called diffuse intrinsic pontine glioma (DIPG). It affects children typically aged 5–10 years, presenting over weeks with a classic triad of **cranial nerve palsies (especially sixth and seventh), long-tract signs and ataxia**. MRI shows an expansile, poorly enhancing mass occupying most of the pons. The tumour is not resectable; radiotherapy gives temporary improvement, and median survival is around one year. The diagnosis is usually made on typical imaging, though biopsy is increasingly done for molecular study.

Other important childhood tumours include **optic pathway glioma** (often with NF1, usually low grade), **germinoma** of the pineal or suprasellar region (very sensitive to radiotherapy and chemotherapy; serum and CSF alpha-fetoprotein and beta-hCG help diagnosis: a pure germinoma has a normal alpha-fetoprotein and at most a mildly raised beta-hCG, whereas markedly raised markers indicate a secreting non-germinomatous germ cell tumour), **atypical teratoid/rhabdoid tumour** in infants, and **choroid plexus tumours** in infants, which cause hydrocephalus partly by overproducing CSF and partly by obstructing its flow.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `The investigation of a suspected brain tumour has four aims: to confirm a mass and define its site and effect, to narrow the differential diagnosis, to assess the patient's fitness and general state (including the search for a primary cancer), and to obtain a tissue diagnosis when it will change treatment.`,
      subsections: [
        {
          title: `CT scanning`,
          content: `A non-contrast CT is usually the first scan in an emergency and is widely available. It shows the mass or its oedema, midline shift, hydrocephalus, haemorrhage, calcification (oligodendroglioma, craniopharyngioma, meningioma, ependymoma) and bone changes (hyperostosis with meningioma, erosion with metastasis). Contrast-enhanced CT improves the detection of tumours and metastases when MRI is unavailable.

Signs of dangerous mass effect on CT that must be reported to the neurosurgeon immediately include midline shift, effacement of the basal cisterns, a trapped or dilated contralateral ventricle, and dilatation of the lateral and third ventricles with a small or absent fourth ventricle (obstruction at the fourth ventricle or aqueduct).`,
        },
        {
          title: `MRI and advanced imaging`,
          content: `MRI with gadolinium contrast is the investigation of choice for almost all CNS tumours.

| Sequence | What it shows |
|---|---|
| T1 with gadolinium | Enhancement where the blood–brain barrier is broken: high-grade tumours, metastases, meningiomas |
| T2 and FLAIR | Oedema and the extent of non-enhancing infiltrative tumour (low-grade gliomas) |
| Diffusion-weighted imaging | Restricted diffusion in very cellular tumours (lymphoma, medulloblastoma) and in abscess; helps separate abscess from necrotic tumour |
| Susceptibility-weighted imaging | Blood products and calcification |
| Perfusion imaging | Raised blood volume in high-grade tumours; helps separate recurrence from radiation necrosis |
| MR spectroscopy | Raised choline and reduced N-acetyl aspartate in tumour; lactate in necrosis |

Functional MRI and diffusion tractography map eloquent cortex and white-matter tracts before surgery near language or motor areas. Whole-spine MRI is mandatory in medulloblastoma, ependymoma and germ cell tumours to look for drop metastases, ideally before surgery because postoperative blood can mimic disease.`,
        },
        {
          title: `Differential diagnosis of a ring-enhancing lesion`,
          content: `A ring-enhancing lesion is a common examination and clinical problem, and in our setting infection is a real alternative to tumour.

| Lesion | Clues |
|---|---|
| Glioblastoma | Older adult, thick irregular wall, single, crosses corpus callosum |
| Metastasis | Known cancer, multiple, grey–white junction, oedema out of proportion |
| Cerebral abscess | Fever, source (ear, sinus, dental, cyanotic heart disease), thin smooth wall, strong restricted diffusion in the centre |
| Tuberculoma | Tuberculosis elsewhere, HIV, often multiple, may be associated with basal meningitis |
| Toxoplasmosis | Advanced HIV, multiple lesions in basal ganglia and grey–white junction |
| Neurocysticercosis | Scolex within cyst, multiple stages, seizures |
| Resolving haematoma or demyelination | History of bleed; incomplete (open) ring in demyelination |

The mnemonic MAGIC DR (metastasis, abscess, glioblastoma, infarct, contusion, demyelination, radiation necrosis or resolving haematoma) is widely used, but it leaves out tuberculoma, toxoplasmosis, cysticercosis and lymphoma in the immunosuppressed (which, unlike lymphoma in the immunocompetent, often ring-enhances), all of which matter in our practice.`,
        },
        {
          title: `Laboratory and staging investigations`,
          content: `- **General**: full blood count, electrolytes, urea and creatinine, glucose (baseline before steroids), liver function, clotting screen, group and save or cross-match, HIV test with consent.
- **Sellar lesions**: prolactin (with dilution if the tumour is large), morning cortisol, free T4 and TSH, LH, FSH, testosterone or oestradiol, IGF-1; serum and urine osmolality and sodium if polyuria; formal visual fields.
- **Suspected metastasis with no known primary**: careful examination of breasts, skin, thyroid, prostate and testes; chest X-ray, then CT of the chest, abdomen and pelvis; PSA in men; mammography or breast ultrasound where indicated.
- **Germ cell tumours**: serum and CSF alpha-fetoprotein and beta-hCG.
- **CSF cytology** for suspected leptomeningeal disease, medulloblastoma staging (taken after surgery) or lymphoma, and only when imaging has shown it is safe.`,
        },
        {
          title: `Tissue diagnosis`,
          content: `A histological diagnosis is required before radiotherapy or chemotherapy in almost all cases. It is obtained by resection or by biopsy (stereotactic frame-based, frameless neuronavigation-guided, or open). Exceptions where treatment may proceed without tissue include typical diffuse midline glioma of the pons, typical small meningioma or vestibular schwannoma for radiosurgery, prolactinoma (diagnosed biochemically) and a secreting germ cell tumour with markedly raised serum or CSF alpha-fetoprotein or beta-hCG. A pure germinoma, whose markers are normal or only mildly raised, still needs biopsy.

The neuropathologist should receive fresh tissue where possible, with clinical and imaging details, and the request should ask for the integrated diagnosis. Where molecular tests are not available locally, tissue blocks can be sent to reference laboratories; immunohistochemistry for IDH1 R132H, ATRX and p53 is cheaper and more widely available than sequencing and gives much useful information.`,
        },
      ],
    },
    {
      title: `Emergency and Initial Management`,
      content: `Most deaths in the first days after presentation with a brain tumour are due to raised ICP, herniation, uncontrolled seizures or unrecognised adrenal failure, not to the tumour biology. The house officer's first job is to stabilise the patient and to get the right people involved early.`,
      subsections: [
        {
          title: `Initial assessment and general measures`,
          content: `1. Assess airway, breathing and circulation, and record the Glasgow Coma Scale (GCS), pupil size and reactions and limb power; repeat these at intervals so that deterioration is noticed.
2. Nurse with the head elevated to about 30 degrees and the neck straight, avoiding tight tube ties or collars that obstruct venous return.
3. Avoid hypoxia, hypercapnia, hypotension, hyponatraemia and hyperthermia, all of which worsen brain swelling; give isotonic fluids, not hypotonic dextrose solutions.
4. Treat pain and nausea, but avoid heavy sedation that masks deterioration and causes hypercapnia.
5. Discuss the scan with the neurosurgical team early, sending images electronically where possible.
6. If the GCS falls to 8 or less, or the airway is threatened, secure the airway with intubation and controlled ventilation, aiming for normal carbon dioxide levels.`,
        },
        {
          title: `Corticosteroids`,
          content: `**Dexamethasone** is the steroid of choice because it has minimal mineralocorticoid effect. It reduces vasogenic oedema and often improves headache and deficits within one to three days.

- A common regimen for symptomatic oedema is 8–16 mg per day in divided doses, orally or intravenously; a loading dose of 10 mg IV followed by 4 mg every 6 hours is the classic textbook regimen. Mild symptoms may need only 4–8 mg per day. Guidelines and local practice differ, and the trend is to use the lowest effective dose.
- Give a proton pump inhibitor or H2 antagonist while on high doses, monitor blood glucose, and taper the dose as soon as the oedema is controlled or the tumour treated, because prolonged use causes myopathy, hyperglycaemia, infection, psychosis and Cushingoid features.
- Asymptomatic patients with no significant oedema do not need steroids.
- **Withhold steroids when primary CNS lymphoma is suspected** and the patient is stable, until biopsy.
- Patients on steroids for more than a few weeks must not have them stopped abruptly because of adrenal suppression.`,
        },
        {
          title: `Seizure management`,
          content: `Patients who have had a seizure should be started on an antiseizure medicine. **Levetiracetam** is widely preferred because it does not interact with chemotherapy or dexamethasone; a usual adult starting dose is 500 mg twice daily orally or IV, increased as needed up to 1,500 mg twice daily. Phenytoin and carbamazepine are cheaper and still widely used in Nigeria, but they induce liver enzymes and reduce the effect of dexamethasone and some chemotherapy drugs.

Patients who have **never had a seizure** do not need prophylactic antiseizure medicines; guidelines from the American Academy of Neurology, and later the Society for Neuro-Oncology and the European Association of Neuro-Oncology, advise against routine long-term prophylaxis. Practice around the time of craniotomy varies between surgeons. Status epilepticus is managed by the standard protocol (benzodiazepine first, then a loading dose of a second-line drug such as levetiracetam, phenytoin or sodium valproate), with urgent imaging.`,
        },
        {
          title: `Hydrocephalus and impending herniation`,
          content: `Acute obstructive hydrocephalus, typically from a posterior fossa, third ventricular or pineal tumour, can kill quickly. Signs of deterioration (falling GCS, a new dilated pupil, bradycardia with hypertension) require immediate action:

1. Call the senior neurosurgeon at once and prepare for theatre.
2. Secure the airway and ventilate to normal carbon dioxide; brief hyperventilation is a temporising measure only, as it reduces cerebral blood flow.
3. Give **mannitol** 0.25–1 g/kg IV over 15–20 minutes (or hypertonic saline) as a bridge to surgery; catheterise the bladder and watch electrolytes.
4. Relieve the hydrocephalus by **external ventricular drain**, **endoscopic third ventriculostomy** or, less often in the acute setting, a ventriculoperitoneal shunt, or by removing the tumour.

With posterior fossa tumours, the ventricles should be drained cautiously, because rapid decompression can provoke upward herniation or haemorrhage into the tumour. Many surgeons now prefer early tumour resection with a temporary drain over a permanent shunt.`,
        },
        {
          title: `Pituitary apoplexy and adrenal crisis`,
          content: `A patient with a known or suspected pituitary tumour who becomes unwell, hypotensive, hyponatraemic or drowsy may have **acute adrenal insufficiency**. Give **hydrocortisone 100 mg IV** immediately after taking blood for cortisol, without waiting for results, followed by 50–100 mg IV 6-hourly or by infusion, with IV fluids. In pituitary apoplexy with severe or deteriorating visual loss or falling consciousness, urgent transsphenoidal decompression is usually recommended; patients with mild, stable deficits may be managed conservatively under close observation, and guidelines differ on the threshold.`,
        },
      ],
    },
    {
      title: `Principles of Definitive Treatment`,
      content: `Definitive treatment is planned at a **neuro-oncology multidisciplinary team (MDT) meeting** involving neurosurgeons, neuroradiologists, neuropathologists, clinical and radiation oncologists, specialist nurses, and where relevant endocrinologists, paediatric oncologists and palliative care. The decision depends on the likely diagnosis, the site, the patient's age and performance status (Karnofsky or WHO/ECOG), the patient's wishes, and the resources available.`,
      subsections: [
        {
          title: `Performance status`,
          content: `Performance status is one of the strongest predictors of survival in malignant brain tumours and metastases, and it decides how aggressive treatment should be. Two scales are used:

| Karnofsky (KPS) | Meaning | Approximate ECOG/WHO grade |
|---|---|---|
| 100–90 | Normal activity, minimal or no symptoms | 0 |
| 80–70 | Symptomatic; cares for self but cannot work normally | 1 |
| 60–50 | Needs occasional to considerable help; up and about for more than half the day | 2 |
| 40–30 | Disabled, needs special care; largely in bed or chair | 3 |
| 20–10 | Very sick or moribund; completely bedbound | 4 |

A patient whose poor performance is due to oedema or hydrocephalus may improve markedly with steroids or CSF drainage, so performance status should be reassessed after these measures before a decision against active treatment is made. Many trials of radical treatment for glioblastoma and metastases enrolled patients with a KPS of 70 or more.`,
        },
        {
          title: `Goals of neurosurgery`,
          content: `Surgery serves one or more of these purposes:

- **Tissue diagnosis**, by biopsy or resection.
- **Relief of mass effect and raised ICP**, which may rapidly improve symptoms and allow other treatment.
- **Cure**, for well-circumscribed benign tumours such as most meningiomas, schwannomas, pilocytic astrocytomas and many pituitary adenomas.
- **Cytoreduction**, for infiltrative tumours, where a greater extent of resection is associated with longer survival in glioblastoma and lower-grade gliomas, provided new deficits are avoided.
- **CSF diversion** for hydrocephalus.
- **Seizure control**, especially in low-grade tumours causing epilepsy.

The guiding phrase is **maximal safe resection**: removing as much tumour as possible without causing new permanent deficit, because a new hemiparesis or aphasia shortens survival and reduces quality of life more than residual tumour does.`,
        },
        {
          title: `Operative principles`,
          content: `- **Planning**: imaging review, neuronavigation (where available), consideration of functional MRI or tractography near eloquent areas, steroids and antiseizure medicines as indicated, blood cross-match, and informed consent covering death, stroke, new deficit, seizures, infection, CSF leak and the possibility of further treatment.
- **Positioning and anaesthesia**: head fixation in pins, head elevated, avoidance of venous obstruction; the anaesthetist controls carbon dioxide, blood pressure and brain relaxation (mannitol, hypertonic saline).
- **Approach**: a craniotomy (a bone flap is removed and replaced) placed over the shortest safe route to the tumour, avoiding eloquent cortex; keyhole and skull-base approaches for deep or basal tumours; the transsphenoidal route (microscopic or endoscopic) for most pituitary tumours.
- **Adjuncts**: the operating microscope, ultrasonic aspirator, intraoperative ultrasound, cortical and subcortical stimulation mapping, **awake craniotomy** for tumours in language areas, and 5-aminolevulinic acid fluorescence, which makes high-grade glioma glow under blue light and increases the rate of complete resection of the enhancing tumour.
- **Closure**: watertight dural closure to prevent CSF leak, bone flap replacement and careful scalp closure.
- **Postoperative care**: neurosurgical high-dependency observation, early CT if deterioration, and early postoperative MRI (ideally within 48–72 hours) to assess the extent of resection.

A **stereotactic biopsy** is chosen for deep, multifocal or eloquent tumours, suspected lymphoma, and patients too frail for craniotomy. The main risks are haemorrhage and a non-diagnostic sample.`,
        },
        {
          title: `Radiotherapy`,
          content: `Radiotherapy is the most effective non-surgical treatment for most malignant CNS tumours.

- **Fractionated conformal radiotherapy** (for example 60 Gy in 30 daily fractions for glioblastoma in fit patients) targets the tumour bed and margin. Shorter courses, such as 40 Gy in 15 fractions, are used in elderly or frail patients with glioblastoma.
- **Stereotactic radiosurgery** (Gamma Knife or linear accelerator) delivers a single high dose or a few doses to a small, well-defined target, such as a metastasis, small meningioma, vestibular schwannoma or residual pituitary tumour.
- **Whole-brain radiotherapy** treats multiple metastases but causes cognitive decline; memantine and hippocampal-avoidance techniques reduce this where available.
- **Craniospinal irradiation** treats the whole CSF space in medulloblastoma and some germ cell tumours.

Side effects are acute (fatigue, hair loss, skin reaction, worsening oedema), early delayed (somnolence syndrome, especially in children, a few weeks to months after treatment) and late (radiation necrosis, cognitive impairment, hypopituitarism, cataract, second tumours, vasculopathy). Radiotherapy is avoided or delayed in children under about three years because of severe effects on brain development.`,
        },
        {
          title: `Chemotherapy and targeted treatment`,
          content: `- **Temozolomide** is an oral alkylating agent that crosses the blood–brain barrier. In the Stupp regimen it is given at 75 mg/m² daily during radiotherapy, then at 150–200 mg/m² on days 1–5 of each 28-day cycle for six cycles. The EORTC/NCIC trial reported in 2005 showed improved survival compared with radiotherapy alone, with the greatest benefit in MGMT-methylated tumours. Blood counts must be monitored; prophylaxis against Pneumocystis pneumonia is advised during concurrent treatment because of lymphopenia.
- **PCV** (procarbazine, lomustine and vincristine) is used with radiotherapy for oligodendroglioma and other IDH-mutant gliomas.
- **High-dose methotrexate**-based regimens are the backbone of treatment for primary CNS lymphoma.
- **Bevacizumab**, an anti-VEGF antibody, reduces oedema and steroid need in recurrent glioblastoma but has not clearly prolonged overall survival.
- **Targeted agents** are increasingly used: vorasidenib (an IDH inhibitor) for some IDH-mutant low-grade gliomas, BRAF and MEK inhibitors for BRAF-altered tumours, everolimus for subependymal giant cell astrocytoma in tuberous sclerosis, and targeted drugs for brain metastases from EGFR-mutant or ALK-rearranged lung cancer and HER2-positive breast cancer.
- **Medical treatment of pituitary tumours**: cabergoline for prolactinoma, somatostatin analogues for acromegaly.

Many of these drugs are expensive and not routinely available in Nigeria; temozolomide, PCV components and methotrexate are more accessible than targeted therapies.`,
        },
        {
          title: `Treatment summary for major tumours`,
          content: `| Tumour | First-line treatment | Notes |
|---|---|---|
| Glioblastoma, fit patient | Maximal safe resection, then radiotherapy 60 Gy with temozolomide | Short-course radiotherapy, or temozolomide alone if MGMT-methylated, in the elderly |
| IDH-mutant lower-grade glioma | Maximal safe resection; radiotherapy and chemotherapy for high-risk cases | Watchful waiting after resection may suit young patients with complete resection |
| Meningioma | Observation if small and asymptomatic; resection if symptomatic | Radiosurgery for residual skull-base tumour; radiotherapy for grade 3 and many grade 2 tumours |
| Single brain metastasis | Resection or radiosurgery, plus cavity treatment | Depends on primary control and performance status |
| Pituitary macroadenoma, non-functioning | Transsphenoidal surgery | Hormone replacement as needed |
| Prolactinoma | Dopamine agonist | Surgery only for resistance or intolerance |
| Vestibular schwannoma | Observation, radiosurgery or microsurgery | Choice by size, age and hearing |
| Primary CNS lymphoma | Biopsy, then methotrexate-based chemotherapy | Avoid steroids before biopsy if safe |
| Medulloblastoma | Resection, craniospinal radiotherapy, chemotherapy | Age-adapted; avoid radiotherapy in infants |`,
        },
      ],
    },
    {
      title: `Spinal Tumours`,
      content: `Spinal tumours are classified by their relation to the dura and the cord, because the compartment predicts the likely tumour, the symptoms and the operation.

| Compartment | Proportion and nature | Common tumours |
|---|---|---|
| Extradural | Most common; mainly metastatic | Metastases (prostate, breast, lung, kidney, thyroid, myeloma, lymphoma); primary bone tumours (haemangioma, chordoma, osteosarcoma) |
| Intradural extramedullary | Most primary spinal tumours | Schwannoma, meningioma, neurofibroma; myxopapillary ependymoma at the filum terminale |
| Intramedullary | Least common | Ependymoma (commonest in adults), astrocytoma (commonest in children), haemangioblastoma |

Spinal tuberculosis (Pott disease) is an important mimic of extradural spinal tumour in Nigeria; its typical imaging feature is destruction of the disc space and adjacent vertebrae with a paravertebral abscess, whereas metastases usually spare the disc.`,
      subsections: [
        {
          title: `Clinical features of spinal tumours`,
          content: `- **Pain** is the commonest early symptom: localised back pain, often worse at night or lying flat; radicular pain in a dermatomal band; and pain on coughing or straining.
- **Cord compression** produces progressive weakness, spasticity, sensory loss below a level, and sphincter disturbance. Upper motor neuron signs (hyperreflexia, upgoing plantar responses, clonus) are found below the level of compression.
- **Conus and cauda equina** lesions cause saddle anaesthesia, urinary retention or overflow incontinence, constipation and lower motor neuron weakness of the legs.
- **Intradural extramedullary tumours** often cause radicular pain first and may produce a **Brown-Séquard syndrome** (ipsilateral weakness and loss of joint position sense with contralateral loss of pain and temperature).
- **Intramedullary tumours** typically cause a central cord pattern with dissociated sensory loss (loss of pain and temperature with preserved touch) and early sphincter involvement; sacral sparing may occur.

Sensory level on examination may be several segments below the true level of compression, so imaging the whole spine is essential.`,
        },
        {
          title: `Metastatic spinal cord compression`,
          content: `Metastatic spinal cord compression (MSCC) is an oncological emergency. The **neurological state at the start of treatment is the strongest predictor of outcome**: patients who can walk when treatment starts usually remain able to walk, while patients who are already paraplegic rarely recover. The thoracic spine is the commonest site.

Red flags in a patient with known cancer (or a possible occult cancer) include: thoracic or cervical back pain, progressive or severe pain, pain worse lying down or at night, localised spinal tenderness, band-like pain, and any new limb weakness, sensory change, gait disturbance or sphincter symptoms.

Management:

1. **Urgent MRI of the whole spine**, as soon as possible and in any case within 24 hours when MSCC is suspected (NICE NG234); CT, or CT myelography, if MRI is not possible or contraindicated.
2. **Dexamethasone 16 mg daily** (orally or IV) as soon as MSCC is suspected, with gastric protection and glucose monitoring, unless lymphoma is a likely diagnosis and there is time for biopsy. Higher bolus doses (up to 96 mg) have been used but carry more side effects without clear additional benefit.
3. **Spinal precautions** (log-rolling, flat bed rest) if there is suspected mechanical instability or severe pain, until stability is assessed.
4. **Definitive treatment within 24 hours** where possible, decided jointly by spinal surgeon and oncologist: **surgical decompression and stabilisation followed by radiotherapy** in selected patients, or **radiotherapy alone** for others.
5. VTE prophylaxis, bladder care, bowel care, pressure area care and early rehabilitation.

The randomised trial by Patchell and colleagues (Lancet 2005) showed that in selected patients with a single area of compression, surgery followed by radiotherapy kept more patients walking, and for longer, than radiotherapy alone. Surgery is favoured for a fit patient with a single level, a radioresistant tumour (such as renal cell carcinoma or melanoma), spinal instability, unknown primary needing tissue, or progression despite radiotherapy. Radiotherapy alone suits radiosensitive tumours (lymphoma, myeloma, small cell lung cancer, many prostate and breast cancers), multiple levels, poor general condition, or complete paraplegia of more than about 48 hours.`,
        },
        {
          title: `Scoring systems in spinal metastases`,
          content: `Decisions about surgery for spinal metastases are supported by validated scores:

| Score | Assesses | Use |
|---|---|---|
| Spinal Instability Neoplastic Score (SINS) | Location, pain, bone lesion type, alignment, vertebral collapse, posterolateral involvement | Score 0–6 stable, 7–12 indeterminate, 13–18 unstable; scores of 7 or more warrant surgical opinion |
| Tokuhashi (revised) score | General condition, extraspinal and vertebral metastases, visceral metastases, primary type, neurological state | Estimates prognosis to guide extent of surgery |
| Tomita score | Primary tumour growth rate, visceral and bone metastases | Guides choice between aggressive and palliative surgery |
| NOMS framework | Neurological, oncological, mechanical and systemic factors | Decision framework combining surgery, radiotherapy and systemic therapy |

Junior doctors are not expected to calculate these in the emergency department, but should know that mechanical instability is a separate indication for surgery from neurological compression.`,
        },
        {
          title: `Primary intradural spinal tumours`,
          content: `**Schwannomas** arise from dorsal (sensory) roots and may grow through the intervertebral foramen as a **dumbbell tumour**, widening the foramen on plain films. **Spinal meningiomas** are commonest in the thoracic spine of middle-aged and elderly women. Both are usually curable by microsurgical excision, with good neurological recovery if treated before severe deficit.

**Intramedullary ependymomas** in adults often have a clear plane and can be removed completely through a midline myelotomy; **astrocytomas** infiltrate and can usually only be debulked or biopsied. Intraoperative neurophysiological monitoring (motor and somatosensory evoked potentials) is used where available. **Haemangioblastomas** are vascular, may be associated with a syrinx and von Hippel–Lindau disease, and must be removed en bloc rather than piecemeal to avoid bleeding.`,
        },
      ],
    },
    {
      title: `Complications and Perioperative Care`,
      content: `Complications arise from the tumour, from surgery, from radiotherapy and chemotherapy, and from steroids and immobility. Recognising and treating them is the daily work of ward doctors.`,
      subsections: [
        {
          title: `Complications of cranial surgery`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Postoperative haematoma (intracerebral, extradural, subdural) | Falling GCS, new deficit, seizure, usually within 24 hours | Urgent CT; re-operation for evacuation |
| Cerebral oedema and venous infarction | Worsening deficit, raised ICP | Steroids, osmotherapy, sometimes decompression |
| New neurological deficit | Weakness, dysphasia, visual loss | Distinguish transient (oedema, supplementary motor area syndrome) from permanent; rehabilitation |
| Seizures | Clinical seizure, unexplained drop in GCS | Antiseizure medicine, check electrolytes and CT |
| CSF leak and pseudomeningocele | Clear fluid from wound or nose, fluctuant swelling | Pressure dressing, wound resuture, lumbar drain, repair |
| Infection (wound, bone flap, meningitis, abscess) | Fever, wound discharge, neck stiffness | Cultures, antibiotics, removal of infected bone flap |
| Hydrocephalus | Headache, drowsiness, enlarging ventricles | CSF diversion |
| Venous thromboembolism | Leg swelling, breathlessness, hypoxia | Prevention with stockings or pneumatic compression, then low molecular weight heparin when bleeding risk allows; treatment requires neurosurgical discussion |
| Hyponatraemia | Confusion, seizures | Distinguish SIADH from cerebral salt wasting before restricting fluids |

After **transsphenoidal surgery**, watch for **diabetes insipidus** (polyuria over about 250–300 mL per hour for two to three consecutive hours, rising serum sodium, dilute urine), CSF rhinorrhoea, epistaxis, visual deterioration (haematoma) and adrenal insufficiency. Perioperative hydrocortisone cover is given according to local protocol, and the hypothalamic–pituitary–adrenal axis is reassessed after surgery. Diabetes insipidus may follow a triphasic pattern, with a phase of SIADH in between.`,
        },
        {
          title: `Complications of non-surgical treatment`,
          content: `- **Steroids**: hyperglycaemia, gastric ulceration, proximal myopathy, insomnia and psychosis, oral candidiasis, Pneumocystis pneumonia with long courses, osteoporosis, adrenal suppression.
- **Radiotherapy**: early worsening of oedema; somnolence syndrome; late radiation necrosis, which can mimic recurrence on MRI (pseudoprogression in the first three months after chemoradiotherapy for glioblastoma); cognitive decline; hypopituitarism; vasculopathy; second tumours.
- **Chemotherapy**: myelosuppression (temozolomide, lomustine), nausea, infection, peripheral neuropathy (vincristine), nephrotoxicity and mucositis (high-dose methotrexate, which requires hydration, urinary alkalinisation and folinic acid rescue).
- **Tumour-related**: venous thromboembolism is very common in glioma and metastatic cancer; epilepsy; depression; fatigue; endocrine deficits.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Palliative Care`,
      content: `Prognosis depends on the tumour type and its molecular profile, the patient's age and performance status, the extent of resection and the response to treatment. A few broad statements are well supported:

| Tumour | Broad prognosis |
|---|---|
| Glioblastoma, IDH-wildtype | Median survival a little over one year with full treatment; few survive five years |
| Astrocytoma, IDH-mutant | Many years for grade 2; shorter for grade 3 and 4 |
| Oligodendroglioma, IDH-mutant, 1p/19q-codeleted | Often more than ten years with treatment |
| Meningioma grade 1 | Usually curable; recurrence related to Simpson grade |
| Pilocytic astrocytoma | Excellent after complete resection |
| Medulloblastoma | Long-term survival for most children with standard-risk disease in well-resourced centres; WNT group best |
| Diffuse midline glioma | Median survival about a year |
| Brain metastases | Highly variable; depends on primary, control of systemic disease and performance status |

Follow-up is by clinical review and serial MRI at intervals that depend on the tumour; for glioblastoma, typically every three months after treatment initially. Benign tumours that have been completely removed may need only occasional imaging.`,
      subsections: [
        {
          title: `Rehabilitation and quality of life`,
          content: `Neuro-oncology patients often have physical, cognitive, communication, emotional and endocrine problems. Physiotherapy, occupational therapy, speech and language therapy, and psychological support should begin early. Driving rules vary between countries; after a seizure or craniotomy patients should be advised not to drive for a period and to follow the national licensing authority's guidance. Employment, finances and family roles change, and social work support is valuable.`,
        },
        {
          title: `Palliative and end-of-life care`,
          content: `For many patients with high-grade glioma, multiple metastases or diffuse midline glioma, the goal of care becomes comfort. Good palliative care in this group focuses on:

- Clear, honest, culturally sensitive communication with the patient and family about the likely course, including early discussions of the patient's wishes while they still have capacity, because cognition and language are often lost.
- Symptom control: headache (analgesics, steroids), seizures (continued antiseizure medicines, with buccal or rectal options when swallowing fails, such as buccal midazolam), nausea, agitation, and noisy secretions.
- Gradual reduction of steroids when they no longer help, to avoid side effects.
- Support for caregivers, who carry a heavy burden, and planning for care at home where most Nigerian families prefer it.

Early involvement of the palliative care team improves quality of life and does not shorten survival.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles above apply to all patients, but children, the elderly and pregnant women need specific adjustments.`,
      subsections: [
        {
          title: `Children`,
          content: `- Presentation is often non-specific: irritability, vomiting, failure to thrive, regression of milestones, a large head in infants, squint, head tilt, or a deteriorating school performance. Repeated vomiting without diarrhoea, especially on waking, demands fundoscopy and imaging.
- Radiotherapy is delayed or avoided in very young children because of the effects on intelligence, growth and endocrine function; chemotherapy is used to buy time.
- Survivors need lifelong follow-up for growth, puberty, hormones, hearing (after cisplatin), cognition and second tumours.
- Child protection is not usually the issue, but delayed presentation and abandonment of treatment because of cost are major problems in our setting, and early social support reduces abandonment.`,
        },
        {
          title: `The elderly`,
          content: `- Glioblastoma and metastases are commonest in older adults, who are also more likely to have comorbidities and reduced tolerance of treatment.
- Performance status, not age alone, should guide treatment. For fit elderly patients with glioblastoma, short-course radiotherapy (for example 40 Gy in 15 fractions) with temozolomide improves survival compared with short-course radiotherapy alone (Perry and colleagues, 2017, in patients aged 65 or over); temozolomide alone is an option for MGMT-methylated tumours, and radiotherapy alone for unmethylated tumours.
- Incidental meningiomas are common in the elderly and usually need only observation.
- Delirium, falls, steroid toxicity (diabetes, myopathy) and drug interactions are common; doses should be reviewed often.`,
        },
        {
          title: `Pregnancy`,
          content: `Brain tumours in pregnancy are uncommon but challenging. Meningiomas and some gliomas may enlarge during pregnancy because of hormonal influences and increased blood volume, and pituitary adenomas, particularly prolactinomas, may grow.

- MRI without gadolinium is safe in pregnancy and is the investigation of choice; gadolinium is avoided unless essential. CT with abdominal shielding is acceptable in an emergency.
- Dexamethasone and levetiracetam are commonly used; valproate should be avoided because of its teratogenicity.
- Management requires a joint neurosurgical, obstetric and anaesthetic plan. Urgent surgery is performed in any trimester when life or vision is threatened; otherwise surgery may be deferred until after delivery, or planned for the second trimester.
- Mode of delivery is usually decided on obstetric grounds; caesarean section under general anaesthesia may be preferred when ICP is raised, to avoid the pressure surges of pushing and the risks of dural puncture.
- Women with treated prolactinomas need visual field checks during pregnancy, and dopamine agonists may be restarted if the tumour grows.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the world's neuro-oncology patients are treated in health systems where MRI, neuropathology, molecular testing, radiotherapy and neurosurgeons are scarce. Nigeria has a small number of neurosurgeons for its population, a limited number of functioning radiotherapy centres, and frequent equipment downtime. Patients usually pay out of pocket. Good care in this setting is still possible if priorities are clear.`,
      subsections: [
        {
          title: `Practical priorities`,
          content: `- **Early suspicion and referral**: every doctor should examine the fundi and visual fields, and refer patients with red-flag headache, first adult seizure, progressive deficit or bitemporal field loss for imaging. Telephone or messaging contact with the neurosurgical team, with images shared electronically and with consent, saves time and journeys.
- **CT when MRI is not available**: contrast-enhanced CT answers most urgent questions (mass, hydrocephalus, shift, haemorrhage) and can guide surgery.
- **Stabilise before transfer**: dexamethasone for symptomatic oedema, antiseizure medicine after a seizure, hydrocortisone for suspected hypopituitarism, airway protection for falling GCS, and a referral letter with GCS trends and drug doses.
- **Hydrocephalus first**: in centres without full tumour services, relief of hydrocephalus by ventriculoperitoneal shunt or endoscopic third ventriculostomy may be life-saving while definitive treatment is arranged.
- **Tissue matters**: histology should be obtained wherever possible, and immunohistochemistry (IDH1, ATRX, p53, Ki-67) provides useful molecular information at lower cost than sequencing.
- **Treat infection as a real differential**: tuberculoma, abscess, toxoplasmosis and neurocysticercosis are common mimics; HIV testing and a chest X-ray are part of the work-up.
- **Realistic, shared decisions**: discuss costs, travel and likely benefit openly; hypofractionated radiotherapy schedules reduce the number of visits and costs; palliative care is a valid choice and must be offered, not withheld.
- **Avoid harm**: do not perform lumbar puncture before imaging a patient with suspected mass; do not give prolonged high-dose steroids without a plan; do not attribute progressive neurological symptoms to spiritual causes or malaria without examination.`,
        },
        {
          title: `Building services`,
          content: `Neuro-oncology services improve through multidisciplinary tumour boards (which can be held virtually), regional referral pathways, hospital-based tumour registries that record diagnoses in the WHO format, collaborations for molecular testing, training in neuropathology and radiation oncology, and paediatric oncology support schemes that reduce treatment abandonment. Junior doctors contribute by accurate documentation, timely referral, and careful follow-up of patients who might otherwise be lost.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A CNS tumour harms by destroying or compressing local tissue (seizures, focal deficits) and by occupying space in a rigid container (raised ICP, herniation, hydrocephalus, cord compression).`,
    `In adults, metastases are the commonest intracranial tumours, meningioma the commonest primary tumour, and glioblastoma the commonest primary malignant tumour.`,
    `In children, brain tumours are the commonest solid tumours and about half or more are in the posterior fossa: pilocytic astrocytoma, medulloblastoma, ependymoma and diffuse midline glioma.`,
    `The WHO CNS5 classification (2021) combines histology and molecular markers; IDH mutation, 1p/19q codeletion and MGMT methylation are the key markers in gliomas.`,
    `The classic features of raised ICP are morning headache, vomiting and papilloedema; sixth nerve palsy is a false localising sign.`,
    `A first seizure in an adult, new headache with neurological signs, and bitemporal field loss all require brain imaging; MRI with contrast is the investigation of choice.`,
    `Never perform lumbar puncture before imaging in a patient who may have an intracranial mass.`,
    `Dexamethasone rapidly reduces vasogenic oedema, but should be withheld if primary CNS lymphoma is suspected and the patient is stable until biopsy.`,
    `Antiseizure medicines are given after a seizure; routine long-term prophylaxis in patients who have never had a seizure is not recommended.`,
    `The standard treatment of glioblastoma in a fit patient is maximal safe resection followed by radiotherapy with concurrent and adjuvant temozolomide.`,
    `Prolactinomas are treated with dopamine agonists first, even when large; most other symptomatic pituitary adenomas are treated by transsphenoidal surgery.`,
    `Metastatic spinal cord compression is an emergency: whole-spine MRI, dexamethasone and definitive treatment within 24 hours; walking ability at the start of treatment predicts outcome.`,
    `Spinal tumours are classified as extradural (mostly metastases), intradural extramedullary (schwannoma, meningioma) and intramedullary (ependymoma, astrocytoma).`,
    `In resource-limited settings, early suspicion, CT, stabilisation, relief of hydrocephalus, tissue diagnosis and honest shared decision-making give most of the benefit.`,
  ],

  examTips: [
    `When describing a brain tumour case, always state whether the mass is intra-axial or extra-axial and supratentorial or infratentorial before giving a differential diagnosis.`,
    `Distinguish true localising signs from false localising signs; examiners often ask about sixth nerve palsy and Kernohan notch.`,
    `Know the WHO CNS5 changes: integrated diagnosis, Arabic numeral grades, and the rule that an IDH-wildtype adult astrocytoma with TERT mutation, EGFR amplification or 7+/10− is a glioblastoma.`,
    `For a child with morning vomiting and ataxia, say posterior fossa tumour with obstructive hydrocephalus and give the three common types with their imaging features.`,
    `In any pituitary question, mention visual fields, the full hormone profile, hydrocortisone cover, the stalk effect and the medical treatment of prolactinoma.`,
    `For metastatic spinal cord compression, recite the sequence: suspicion, dexamethasone 16 mg daily, urgent whole-spine MRI, and decompression with radiotherapy or radiotherapy alone, guided by the Patchell trial.`,
    `When asked about the management of glioblastoma, quote the Stupp regimen and the significance of MGMT promoter methylation.`,
  ],

  clinicalPearls: [
    `Headache that is worse in the morning and on coughing, with vomiting that relieves it, is raised ICP until proved otherwise; look at the fundi in every patient with headache.`,
    `A child repeatedly diagnosed with gastroenteritis who vomits every morning but has no diarrhoea needs fundoscopy, a gait examination and a scan.`,
    `A dramatic improvement on dexamethasone suggests vasogenic oedema around a metastasis or glioma; a lesion that vanishes on steroids suggests lymphoma.`,
    `A large pituitary tumour with prolactin only mildly raised is usually a non-functioning adenoma with stalk compression; ask for dilution to exclude the hook effect before deciding.`,
    `Any patient with a pituitary tumour who collapses, becomes hyponatraemic or does not wake well after surgery needs hydrocortisone first and questions later.`,
    `In a patient with cancer and new thoracic back pain, do not wait for weakness: early MRI of the whole spine saves legs.`,
    `In our setting, always include tuberculoma, abscess, toxoplasmosis and neurocysticercosis in the differential diagnosis of a ring-enhancing lesion, and test for HIV.`,
    `A sensory level on examination may lie several segments below the true level of cord compression; image the whole spine.`,
  ],

  commonMistakes: [
    `Performing lumbar puncture in a drowsy patient with headache before CT, risking tonsillar herniation.`,
    `Starting dexamethasone before biopsy in a stable patient with suspected primary CNS lymphoma, making the biopsy non-diagnostic.`,
    `Sending a patient with a macroadenoma for surgery without checking cortisol and giving hydrocortisone cover, or operating on a prolactinoma that would have shrunk with cabergoline.`,
    `Treating a sixth nerve palsy in a patient with papilloedema as a localising sign and looking for a lesion near the nerve.`,
    `Waiting for neurological signs before imaging a cancer patient with spinal pain, or imaging only the lumbar spine when the sensory level is thoracic.`,
    `Leaving patients on high-dose steroids for weeks without a tapering plan, gastric protection or glucose monitoring.`,
    `Giving prophylactic phenytoin to every patient with a brain tumour, causing drug interactions with dexamethasone and chemotherapy, when seizure-free patients do not need it.`,
    `Attributing progressive headache, personality change or weakness to malaria, stress or spiritual causes without a full neurological examination.`,
  ],

  references: [
    `O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapters on elective neurosurgery and the spine.)`,
    `Winn HR (ed). Youmans and Winn Neurological Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `WHO Classification of Tumours Editorial Board. Central Nervous System Tumours. WHO Classification of Tumours, 5th ed, vol. 6. Lyon: International Agency for Research on Cancer; 2021.`,
    `Louis DN, Perry A, Wesseling P, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology. 2021;23(8):1231–1251.`,
    `Stupp R, Mason WP, van den Bent MJ, et al. Radiotherapy plus concomitant and adjuvant temozolomide for glioblastoma. N Engl J Med. 2005;352(10):987–996.`,
    `Hegi ME, Diserens AC, Gorlia T, et al. MGMT gene silencing and benefit from temozolomide in glioblastoma. N Engl J Med. 2005;352(10):997–1003.`,
    `Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.`,
    `Patchell RA, Tibbs PA, Walsh JW, et al. A randomized trial of surgery in the treatment of single metastases to the brain. N Engl J Med. 1990;322(8):494–500.`,
    `Perry JR, Laperriere N, O’Callaghan CJ, et al. Short-course radiation plus temozolomide in elderly patients with glioblastoma. N Engl J Med. 2017;376(11):1027–1037.`,
    `Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021;18(3):170–186.`,
    `National Institute for Health and Care Excellence. Brain tumours (primary) and brain metastases in over 16s (NG99). London: NICE; 2018, updated 2021.`,
    `National Institute for Health and Care Excellence. Spinal metastases and metastatic spinal cord compression (NG234). London: NICE; 2023.`,
    `Fisher CG, DiPaola CP, Ryken TC, et al. A novel classification system for spinal instability in neoplastic disease: an evidence-based approach and expert consensus from the Spine Oncology Study Group. Spine. 2010;35(22):E1221–E1229.`,
    `Mulvenna P, Nankivell M, Barton R, et al. Dexamethasone and supportive care with or without whole brain radiotherapy in treating patients with non-small cell lung cancer with brain metastases unsuitable for resection or stereotactic radiotherapy (QUARTZ): results from a phase 3, non-inferiority, randomised trial. Lancet. 2016;388(10055):2004–2014.`,
    `Ostrom QT, Price M, Neff C, et al. CBTRUS Statistical Report: Primary Brain and Other Central Nervous System Tumors Diagnosed in the United States. Neuro-Oncology. (Annual report; most recent edition.)`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old woman presents with three months of headache that is worst on waking and on coughing. She vomited twice this morning. Examination shows bilateral papilloedema and a left lateral rectus palsy, with no other neurological signs. What is the best interpretation of the left sixth nerve palsy?`,
      options: [
        `A tumour in the left cavernous sinus compressing the abducens nerve`,
        `A false localising sign of raised intracranial pressure`,
        `A lesion of the left pons involving the abducens nucleus`,
        `Early left uncal herniation through the tentorial hiatus`,
        `A left cerebellopontine angle tumour stretching the nerve`,
      ],
      correctAnswer: 1,
      explanation: `With papilloedema and no other signs, a sixth nerve palsy is a false localising sign: the nerve has a long intracranial course over the petrous apex and is stretched when ICP rises, so it does not point to the tumour site. A cavernous sinus or pontine lesion would usually involve other nerves or long tracts. Uncal herniation affects the third nerve, causing a dilated pupil and drowsiness. A cerebellopontine angle tumour would first cause hearing loss.`,
    },
    {
      id: 'q2',
      question: `A 6-year-old boy has had morning headaches and vomiting for four weeks and has become unsteady when walking. He has been treated twice for gastroenteritis. There is no diarrhoea. He has truncal ataxia and bilateral papilloedema. CT shows a midline posterior fossa mass in the vermis, hyperdense, with dilated lateral and third ventricles. What is the most likely diagnosis?`,
      options: [
        `Pilocytic astrocytoma`,
        `Diffuse midline glioma of the pons`,
        `Craniopharyngioma`,
        `Medulloblastoma`,
        `Haemangioblastoma`,
      ],
      correctAnswer: 3,
      explanation: `A solid, hyperdense midline vermian mass with obstructive hydrocephalus in a young child is typical of medulloblastoma, an embryonal grade 4 tumour whose high cellularity makes it hyperdense on CT. Pilocytic astrocytoma usually lies in a cerebellar hemisphere as a cyst with a mural nodule. A pontine glioma causes cranial nerve palsies and long-tract signs. Craniopharyngioma is suprasellar, and haemangioblastoma is an adult tumour.`,
    },
    {
      id: 'q3',
      question: `A 64-year-old man is brought with drowsiness. CT shows a large right frontal mass with midline shift. Over 30 minutes his GCS falls from 13 to 8 and his right pupil becomes dilated and sluggish. The neurosurgeon is on the way. Which immediate measure is most appropriate while preparing for theatre?`,
      options: [
        `Secure the airway, ventilate to normal carbon dioxide and give intravenous mannitol`,
        `Perform a lumbar puncture to measure and lower the pressure`,
        `Give intravenous dexamethasone and repeat the CT in 24 hours`,
        `Give a hypotonic dextrose infusion to protect the brain from hypoglycaemia`,
        `Start prolonged hyperventilation to a low carbon dioxide level for several hours`,
      ],
      correctAnswer: 0,
      explanation: `Falling GCS with a new dilated ipsilateral pupil signals uncal herniation. The airway is secured, normocapnia maintained, and mannitol 0.25–1 g/kg IV given as a bridge to urgent decompression. Lumbar puncture risks fatal herniation. Dexamethasone acts over hours to days and is too slow alone. Hypotonic fluids worsen oedema. Prolonged hyperventilation reduces cerebral blood flow and causes ischaemia; it is only a brief temporising manoeuvre.`,
    },
    {
      id: 'q4',
      question: `A 56-year-old man presents with a month of progressive left-sided weakness. MRI shows a single right parietal lesion with a thick, irregular enhancing rim, central necrosis and extensive oedema, extending into the corpus callosum. Chest X-ray and CT of the chest, abdomen and pelvis are normal. He is fully independent. What is the most appropriate definitive management after histological confirmation of glioblastoma?`,
      options: [
        `Whole-brain radiotherapy alone`,
        `Stereotactic biopsy followed by observation`,
        `Maximal safe resection, then radiotherapy with concurrent and adjuvant temozolomide`,
        `High-dose methotrexate-based chemotherapy`,
        `Dexamethasone and palliative care only`,
      ],
      correctAnswer: 2,
      explanation: `For a fit adult with glioblastoma, the evidence-based standard is maximal safe resection followed by radiotherapy (about 60 Gy in 30 fractions) with concurrent and adjuvant temozolomide, as shown in the EORTC/NCIC trial. Whole-brain radiotherapy is for multiple metastases. Biopsy alone without treatment wastes the chance of benefit in a fit patient. Methotrexate is for primary CNS lymphoma. Palliative care alone suits patients with poor performance status.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old woman has a new convexity mass on MRI. Which imaging feature most strongly suggests a meningioma rather than an intra-axial tumour?`,
      options: [
        `Central necrosis with a thick irregular enhancing rim`,
        `Restricted diffusion throughout the lesion`,
        `Non-enhancing T2-bright mass expanding the cortex`,
        `Multiple lesions at the grey–white matter junction`,
        `Broad dural base, uniform enhancement and a dural tail`,
      ],
      correctAnswer: 4,
      explanation: `Meningiomas are extra-axial tumours attached to the dura, so a broad dural base, strong homogeneous enhancement, a dural tail, and sometimes hyperostosis are characteristic. A thick necrotic ring suggests glioblastoma. Uniform restricted diffusion is typical of lymphoma or a highly cellular tumour. A non-enhancing expansile cortical mass suggests low-grade glioma. Multiple lesions at the grey–white junction suggest metastases.`,
    },
    {
      id: 'q6',
      question: `A 58-year-old man with HIV infection on irregular antiretroviral therapy has confusion and right-sided weakness. MRI shows a single periventricular homogeneously enhancing lesion with restricted diffusion, involving the corpus callosum. Toxoplasma serology is negative. He is alert and stable. Which step is most appropriate before starting treatment?`,
      options: [
        `Stereotactic biopsy before steroids are given`,
        `Immediate high-dose dexamethasone to reduce oedema`,
        `Craniotomy and complete resection of the lesion`,
        `Whole-brain radiotherapy without tissue diagnosis`,
        `Lumbar puncture as the first diagnostic test`,
      ],
      correctAnswer: 0,
      explanation: `The features suggest primary CNS lymphoma. Tissue is needed, and steroids should be withheld in a stable patient until biopsy, because they can cause lymphoma to regress and make the biopsy non-diagnostic. Resection does not improve survival in lymphoma, so stereotactic biopsy is preferred. Radiotherapy without a diagnosis is inappropriate. Lumbar puncture may help staging but is not the first test with a mass lesion before safety is assessed.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old woman has amenorrhoea and galactorrhoea and has recently noticed she bumps into door frames. MRI shows a 28 mm sellar mass compressing the chiasm. Serum prolactin is greatly raised (several thousand mU/L). Visual fields show a bitemporal hemianopia. What is the most appropriate first-line treatment?`,
      options: [
        `Urgent transsphenoidal surgery`,
        `Craniotomy and excision`,
        `Cabergoline with close monitoring of visual fields and prolactin`,
        `Stereotactic radiosurgery`,
        `Observation with repeat MRI in a year`,
      ],
      correctAnswer: 2,
      explanation: `A very high prolactin with a macroadenoma means a prolactinoma, and dopamine agonists are first-line even with visual compromise, because most tumours shrink rapidly with improvement in vision. Close visual field monitoring is essential. Surgery is reserved for resistance, intolerance or apoplexy. Craniotomy is rarely needed. Radiosurgery is a third-line option and is avoided near the chiasm. Observation is unsafe with visual loss.`,
    },
    {
      id: 'q8',
      question: `A 50-year-old man with a 32 mm non-functioning pituitary macroadenoma is admitted for transsphenoidal surgery. His serum prolactin is mildly raised. Morning cortisol is low and free T4 is low. Which is the most important step before surgery?`,
      options: [
        `Start cabergoline and postpone surgery for three months`,
        `Give levothyroxine alone and proceed`,
        `Treat with desmopressin before induction`,
        `Repeat the MRI with perfusion sequences`,
        `Give hydrocortisone replacement and cover, then thyroxine`,
      ],
      correctAnswer: 4,
      explanation: `He has secondary adrenal insufficiency and hypothyroidism. Glucocorticoid replacement must come first, and perioperative hydrocortisone cover is essential; starting thyroxine before steroids can precipitate an adrenal crisis. The mild prolactin rise is due to stalk compression, so cabergoline will not shrink the tumour. Desmopressin is for diabetes insipidus, which he does not have. Further imaging does not change the immediate safety priority.`,
    },
    {
      id: 'q9',
      question: `A 68-year-old man with known metastatic prostate cancer has had three weeks of mid-thoracic back pain that is worse lying down. Today he reports that his legs feel heavy, but he can still walk with a stick. What is the most appropriate immediate management?`,
      options: [
        `Analgesia and outpatient MRI of the lumbar spine next week`,
        `Dexamethasone 16 mg daily and urgent MRI of the whole spine`,
        `Plain thoracic spine X-ray and review in clinic`,
        `Lumbar puncture to exclude carcinomatous meningitis`,
        `Start hormone therapy and observe for a week`,
      ],
      correctAnswer: 1,
      explanation: `This is suspected metastatic spinal cord compression: known cancer, thoracic pain worse lying down and early weakness. Dexamethasone (commonly 16 mg daily) should start at once, with urgent whole-spine MRI and definitive treatment within 24 hours, because ambulatory status at the start of treatment predicts outcome. Delayed or lumbar-only imaging misses thoracic compression. Plain films are insensitive. Lumbar puncture is not indicated, and waiting for hormone effect risks paraplegia.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman with renal cell carcinoma has MRI-confirmed spinal cord compression at a single thoracic level, with vertebral collapse and mechanical pain. She was walking until yesterday and has been weak for less than 24 hours. She is otherwise fit with a reasonable life expectancy. What is the best treatment?`,
      options: [
        `Radiotherapy alone`,
        `Dexamethasone alone`,
        `Chemotherapy with sunitinib`,
        `Surgical decompression and stabilisation followed by radiotherapy`,
        `Bed rest and analgesia`,
      ],
      correctAnswer: 3,
      explanation: `A fit patient with single-level compression, mechanical instability and a radioresistant tumour such as renal cell carcinoma benefits most from decompression and stabilisation followed by radiotherapy, as in the Patchell trial, where surgery plus radiotherapy kept more patients walking. Radiotherapy alone suits radiosensitive tumours or poor candidates. Steroids alone are not definitive. Systemic therapy is too slow for the emergency. Bed rest alone allows progression.`,
    },
    {
      id: 'q11',
      question: `A 44-year-old man has had progressive hearing loss in the right ear for two years, with tinnitus and imbalance. Examination shows reduced right corneal reflex. Audiometry shows right sensorineural hearing loss. What is the most likely diagnosis?`,
      options: [
        `Ménière disease`,
        `Otosclerosis`,
        `Right vestibular schwannoma`,
        `Pontine glioma`,
        `Chronic suppurative otitis media`,
      ],
      correctAnswer: 2,
      explanation: `Unilateral progressive sensorineural hearing loss with tinnitus and imbalance is a vestibular schwannoma until excluded, and reduced corneal reflex shows fifth nerve compression by a larger cerebellopontine angle tumour. MRI of the internal auditory meatus is needed. Ménière disease causes episodic vertigo and fluctuating hearing without trigeminal signs. Otosclerosis causes conductive loss. A pontine glioma causes long-tract signs. Otitis media causes conductive loss and discharge.`,
    },
    {
      id: 'q12',
      question: `A 35-year-old teacher has had three focal seizures beginning in the right hand. MRI shows a non-enhancing left frontal T2/FLAIR-bright lesion with calcification. Histology after resection shows a diffuse glioma that is IDH-mutant and 1p/19q-codeleted. What is the integrated diagnosis?`,
      options: [
        `Oligodendroglioma, IDH-mutant and 1p/19q-codeleted`,
        `Glioblastoma, IDH-wildtype`,
        `Astrocytoma, IDH-mutant`,
        `Pilocytic astrocytoma`,
        `Diffuse midline glioma, H3 K27-altered`,
      ],
      correctAnswer: 0,
      explanation: `Under WHO CNS5, an IDH-mutant diffuse glioma with 1p/19q codeletion is by definition an oligodendroglioma, and the frontal location, calcification and seizures fit. Glioblastoma in adults is IDH-wildtype. An IDH-mutant glioma without codeletion (often with ATRX loss) is an astrocytoma. Pilocytic astrocytoma is circumscribed and usually BRAF-altered. Diffuse midline glioma involves midline structures and carries H3 K27 alteration.`,
    },
    {
      id: 'q13',
      question: `A 40-year-old woman with a newly diagnosed meningioma has never had a seizure. The surgeon asks whether she should start long-term antiseizure medicine now. What is the best advice?`,
      options: [
        `Start phenytoin now and continue for life`,
        `Start sodium valproate now because it is the most effective drug`,
        `Start carbamazepine now and stop it five years after surgery`,
        `Give a loading dose of phenobarbital and continue for a year`,
        `Routine long-term prophylaxis is not indicated in a patient who has never had a seizure`,
      ],
      correctAnswer: 4,
      explanation: `Guidelines from neurology and neuro-oncology societies advise against routine long-term antiseizure prophylaxis in patients with brain tumours who have never had a seizure, because benefit is unproven and side effects are real. Perioperative practice varies. Phenytoin and carbamazepine induce liver enzymes and interact with dexamethasone and chemotherapy. Valproate is not first choice for prophylaxis and is teratogenic. Phenobarbital causes sedation and cognitive slowing.`,
    },
    {
      id: 'q14',
      question: `A 7-year-old girl has three weeks of double vision, facial asymmetry and unsteady gait. Examination shows bilateral sixth nerve palsies, a left lower motor neuron facial palsy, brisk reflexes and ataxia. MRI shows an expansile, poorly enhancing mass occupying most of the pons. What is the most likely diagnosis and outlook?`,
      options: [
        `Pilocytic astrocytoma with excellent prognosis after resection`,
        `Diffuse midline glioma, H3 K27-altered, with poor prognosis`,
        `Medulloblastoma with good prognosis after surgery`,
        `Brainstem abscess curable with antibiotics`,
        `Ependymoma curable by complete resection`,
      ],
      correctAnswer: 1,
      explanation: `The triad of cranial nerve palsies, long-tract signs and ataxia over weeks with a diffusely expanded, poorly enhancing pons is typical of diffuse midline glioma, previously called DIPG. It is unresectable, radiotherapy gives temporary benefit, and median survival is about a year. Pilocytic astrocytoma is cerebellar and cystic. Medulloblastoma and ependymoma arise in or near the fourth ventricle. An abscess shows ring enhancement and restricted diffusion with fever.`,
    },
    {
      id: 'q15',
      question: `A 25-year-old man is drowsy with severe headache. CT shows dilated lateral ventricles and a mass in the posterior third ventricle. There is no papilloedema yet. A colleague suggests lumbar puncture to exclude meningitis. What is the main reason this is contraindicated?`,
      options: [
        `It will cause a post-dural puncture headache`,
        `It cannot detect meningitis in the presence of a tumour`,
        `It will seed tumour cells into the lumbar canal`,
        `It may cause brain herniation because of obstructive hydrocephalus with a mass`,
        `It is always contraindicated without papilloedema`,
      ],
      correctAnswer: 3,
      explanation: `With a mass causing obstructive hydrocephalus, the pressure above the obstruction is high. Removing CSF from the lumbar space creates a pressure gradient that can drive transtentorial or tonsillar herniation and death. Post-puncture headache is a minor issue. CSF can still show meningitis. Seeding of tumour by lumbar puncture is not the concern. Absence of papilloedema does not exclude raised pressure, and the contraindication is the mass, not papilloedema.`,
    },
    {
      id: 'q16',
      question: `A 47-year-old woman with breast cancer develops headache and right hemiparesis. MRI shows a single 3.5 cm left frontal metastasis with mass effect. Systemic disease is controlled and she is fully active. What is the most appropriate treatment?`,
      options: [
        `Whole-brain radiotherapy alone`,
        `Dexamethasone and best supportive care alone`,
        `Increase her systemic hormone therapy and observe`,
        `Lumbar puncture and intrathecal chemotherapy`,
        `Surgical resection followed by radiotherapy to the cavity or brain`,
      ],
      correctAnswer: 4,
      explanation: `A single large metastasis with mass effect, controlled systemic disease and good performance status is best treated by resection, which relieves mass effect quickly and confirms the diagnosis, followed by radiotherapy to reduce local recurrence. Patchell’s 1990 trial showed better survival and function than radiotherapy alone. Supportive care alone suits poor performance status. Hormone therapy acts slowly. Intrathecal therapy is for leptomeningeal disease.`,
    },
    {
      id: 'q17',
      question: `Two days after transsphenoidal surgery, a patient passes 400 mL of dilute urine per hour for three consecutive hours. Serum sodium has risen from 140 to 149 mmol/L and urine osmolality is low. What is the most likely diagnosis?`,
      options: [
        `Cranial diabetes insipidus`,
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Cerebral salt wasting`,
        `Osmotic diuresis from hyperglycaemia`,
        `Physiological diuresis of perioperative fluid`,
      ],
      correctAnswer: 0,
      explanation: `High-volume dilute urine with rising serum sodium after pituitary surgery is cranial diabetes insipidus from disturbance of the posterior pituitary or stalk; desmopressin and fluid balance are needed. SIADH causes low sodium and concentrated urine. Cerebral salt wasting causes hyponatraemia with volume depletion. Hyperglycaemia causes osmotic diuresis with high, not low, urine osmolality. A physiological diuresis does not raise serum sodium.`,
    },
    {
      id: 'q18',
      question: `A 52-year-old man with a known left temporal tumour is started on dexamethasone. Which measure is most appropriate while he remains on high-dose steroids?`,
      options: [
        `Stop dexamethasone abruptly once he improves`,
        `Add phenytoin to increase the steroid effect`,
        `Monitor blood glucose and give gastric protection, with a plan to taper`,
        `Restrict all fluids to 1 litre per day`,
        `Add fludrocortisone for mineralocorticoid cover`,
      ],
      correctAnswer: 2,
      explanation: `High-dose dexamethasone causes hyperglycaemia, gastric ulceration, myopathy and infection, so glucose monitoring, gastric protection and a tapering plan to the lowest effective dose are standard. Abrupt cessation after prolonged use risks adrenal insufficiency and rebound oedema. Phenytoin induces liver enzymes and reduces dexamethasone levels. Routine fluid restriction risks dehydration. Dexamethasone needs no mineralocorticoid supplement in this setting.`,
    },
    {
      id: 'q19',
      question: `A 41-year-old woman has a year of pain in a band around the right side of her chest, then progressive weakness of the right leg and numbness of the left leg. Examination shows right leg weakness with loss of joint position sense on the right, and loss of pain and temperature sensation in the left leg. What is the most likely lesion?`,
      options: [
        `Intramedullary astrocytoma of the conus`,
        `Right L5 disc prolapse`,
        `Multiple sclerosis plaque in the brainstem`,
        `Right-sided thoracic intradural extramedullary tumour, such as a meningioma`,
        `Cauda equina syndrome`,
      ],
      correctAnswer: 3,
      explanation: `Radicular band pain followed by a Brown-Séquard pattern (ipsilateral weakness and loss of joint position sense, contralateral loss of pain and temperature) indicates lateral compression of the thoracic cord, typical of an intradural extramedullary tumour; thoracic meningioma in a middle-aged woman fits well. An intramedullary conus lesion causes early sphincter disturbance. A disc prolapse causes radicular leg pain. Brainstem lesions cause cranial nerve signs. Cauda equina causes saddle anaesthesia.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old woman has sudden severe headache, vomiting and blurred vision. She is hypotensive (BP 85/50 mmHg), drowsy and has a right third nerve palsy. CT shows a sellar mass with haemorrhage. What is the most urgent treatment?`,
      options: [
        `Immediate lumbar puncture to exclude subarachnoid haemorrhage`,
        `Intravenous hydrocortisone 100 mg and fluids`,
        `Oral cabergoline`,
        `Mannitol infusion`,
        `Stereotactic radiosurgery`,
      ],
      correctAnswer: 1,
      explanation: `This is pituitary apoplexy with likely acute adrenal insufficiency, shown by hypotension and drowsiness. Intravenous hydrocortisone 100 mg should be given immediately, after drawing cortisol if possible, with fluids, followed by urgent neurosurgical assessment for decompression. Lumbar puncture adds nothing once CT shows the cause. Cabergoline is too slow and not indicated. Mannitol does not treat adrenal crisis. Radiosurgery has no place in the emergency.`,
    },
    {
      id: 'q21',
      question: `A 12-year-old boy has short stature, polyuria and progressive loss of vision. CT shows a suprasellar mass with cystic and solid components and calcification. What is the most likely diagnosis?`,
      options: [
        `Adamantinomatous craniopharyngioma`,
        `Prolactinoma`,
        `Pilocytic astrocytoma of the cerebellum`,
        `Meningioma of the tuberculum sellae`,
        `Medulloblastoma`,
      ],
      correctAnswer: 0,
      explanation: `A calcified, cystic and solid suprasellar mass in a child with growth failure, diabetes insipidus and visual loss is typical of adamantinomatous craniopharyngioma, which arises from Rathke pouch remnants. Prolactinomas are rare before puberty, are not usually calcified, and seldom cause diabetes insipidus. Cerebellar astrocytoma and medulloblastoma are posterior fossa tumours. Tuberculum sellae meningioma occurs in adults and is solid and uniformly enhancing.`,
    },
    {
      id: 'q22',
      question: `A 35-year-old man from a rural community presents with seizures. Contrast CT shows three small ring-enhancing lesions, one with an eccentric dot inside a cyst. He is HIV-negative and has no fever. What is the most likely diagnosis?`,
      options: [
        `Glioblastoma`,
        `Brain metastases`,
        `Primary CNS lymphoma`,
        `Pyogenic brain abscess`,
        `Neurocysticercosis`,
      ],
      correctAnswer: 4,
      explanation: `Multiple small cystic or ring-enhancing lesions with an eccentric dot (the scolex) in a patient with seizures is characteristic of neurocysticercosis, an important mimic of tumour in our setting. Glioblastoma is usually a single large necrotic mass. Metastases occur in older patients, often with known cancer, and have no scolex. Lymphoma enhances homogeneously and is periventricular. Pyogenic abscess usually causes fever and has a source.`,
    },
    {
      id: 'q23',
      question: `A 76-year-old woman, independent but with diabetes, has a newly diagnosed glioblastoma after biopsy. The tumour is MGMT promoter methylated. Her family wants active treatment that is not too demanding. Which option is best supported by evidence?`,
      options: [
        `Six weeks of radiotherapy (60 Gy) with temozolomide`,
        `Whole-brain radiotherapy alone`,
        `Short-course radiotherapy with temozolomide, or temozolomide alone`,
        `High-dose methotrexate`,
        `Repeated craniotomy every three months`,
      ],
      correctAnswer: 2,
      explanation: `For fit elderly patients with glioblastoma, short-course radiotherapy (for example 40 Gy in 15 fractions) with temozolomide improves survival over radiotherapy alone, and temozolomide alone is reasonable for MGMT-methylated tumours. Six weeks of radiotherapy is more demanding with no clear extra benefit in this age group. Whole-brain radiotherapy is not used for glioma. Methotrexate treats lymphoma. Repeated surgery is not a standard strategy.`,
    },
    {
      id: 'q24',
      question: `A woman at 24 weeks of pregnancy has worsening headache and new right-sided weakness. Which is the most appropriate imaging investigation?`,
      options: [
        `No imaging until after delivery`,
        `MRI of the brain without gadolinium`,
        `Contrast CT of the abdomen and brain`,
        `Cerebral angiography`,
        `PET-CT`,
      ],
      correctAnswer: 1,
      explanation: `MRI without gadolinium is safe in pregnancy and gives the best images of brain tumours; gadolinium is avoided unless essential. Delaying imaging risks harm to both mother and fetus from an expanding lesion. CT of the head with abdominal shielding is acceptable in an emergency, but there is no reason to scan the abdomen. Angiography is not a first-line tumour test. PET-CT involves radiation and is not appropriate here.`,
    },
    {
      id: 'q25',
      question: `A 30-year-old man has back pain, a sensory level at T6 and progressive leg weakness. MRI shows destruction of two adjacent thoracic vertebral bodies with collapse of the intervening disc space and a large paravertebral collection. He has night sweats and weight loss. What is the most likely diagnosis?`,
      options: [
        `Vertebral haemangioma`,
        `Multiple myeloma`,
        `Spinal meningioma`,
        `Spinal tuberculosis (Pott disease)`,
        `Intramedullary ependymoma`,
      ],
      correctAnswer: 3,
      explanation: `Destruction of adjacent vertebrae with loss of the intervening disc and a paravertebral abscess, with night sweats and weight loss, strongly suggests spinal tuberculosis, a common mimic of spinal tumour in Nigeria. Metastases and myeloma usually spare the disc. Haemangioma is usually incidental and does not destroy the disc. Spinal meningioma is intradural and does not destroy bone. An intramedullary ependymoma lies within the cord.`,
    },
  ],
};

export default article;
