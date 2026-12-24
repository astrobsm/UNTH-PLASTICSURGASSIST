import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Brain Tumours: A Surgical Perspective on Classification, Diagnosis and Management`,

  overview: `An intracranial tumour is a space-occupying lesion inside a rigid box. Whatever its histology, it threatens the patient in two ways: locally, by destroying or compressing eloquent brain, cranial nerves and blood vessels, and globally, by raising intracranial pressure until the brain herniates. The surgeon's task is to recognise the tumour early, to protect the patient from the consequences of raised pressure and seizures, to obtain tissue for a precise diagnosis, and to remove as much tumour as can be removed without leaving the patient worse off than the tumour would have. Almost every brain tumour is now managed by a multidisciplinary team in which surgery is one step among several: neuroradiology, neuropathology with molecular testing, radiotherapy, chemotherapy, endocrinology, rehabilitation and palliative care.

Brain tumours fall into two broad groups. Metastases from cancers elsewhere (lung, breast, melanoma, kidney and colorectal) are the commonest intracranial tumours in adults. Primary tumours arise from the brain, its coverings, the cranial nerves, the pituitary region and embryonal remnants. Among primary tumours, meningiomas are the commonest overall and glioblastoma is the commonest and most lethal malignant tumour of adults. In children, brain tumours are the commonest solid tumours, they arise more often in the posterior fossa, and the commonest types (pilocytic astrocytoma, medulloblastoma, ependymoma and craniopharyngioma) differ from those of adults.

The classification of these tumours changed fundamentally with the fifth edition of the World Health Organization (WHO) Classification of Tumours of the Central Nervous System, published in 2021 and usually called WHO CNS5. Diagnosis is now "integrated": histology plus molecular markers such as IDH mutation, 1p/19q codeletion, H3 K27 alteration and MGMT promoter methylation. A final-year student must understand the principles; a senior resident sitting the fellowship examination must be able to apply them, explain how they change treatment and prognosis, and discuss them in a setting where molecular testing is often not available.

In Enugu and across West Africa the clinical picture is coloured by late presentation. Patients frequently arrive with blindness from long-standing papilloedema or optic chiasm compression, with gross hydrocephalus, or in a coma after months of headache treated as malaria, sinusitis or a spiritual affliction. MRI, neuronavigation, intraoperative monitoring, neuropathology, radiotherapy and temozolomide may be scarce or expensive and largely paid for out of pocket. This lecture covers definitions and epidemiology, applied anatomy and the pathophysiology of raised intracranial pressure, classification, clinical features, investigations, emergency medical management, principles of neurosurgery, the major tumour groups (gliomas, meningiomas, sellar and skull base tumours, metastases and paediatric tumours), complications and prognosis, and practice in resource-limited settings.`,

  learningObjectives: [
    `Define primary and secondary intracranial tumours and describe their global and West African epidemiology, including established risk factors and hereditary tumour syndromes.`,
    `Explain the Monro–Kellie doctrine, the mechanisms of cerebral oedema and hydrocephalus caused by tumours, and the clinical features of the main herniation syndromes.`,
    `Classify brain tumours using the WHO CNS5 integrated (histological and molecular) approach and by anatomical location and age group.`,
    `Recognise the clinical presentations of brain tumours, distinguishing raised intracranial pressure, seizures, focal deficits, false localising signs and endocrine syndromes.`,
    `Choose and interpret the appropriate imaging and laboratory investigations, and construct a differential diagnosis for a ring-enhancing or extra-axial lesion, including infective mimics common in Nigeria.`,
    `Outline the emergency medical management of raised intracranial pressure, peritumoural oedema, seizures and obstructive hydrocephalus, with standard drug doses.`,
    `Describe the goals, approaches, adjuncts and complications of neurosurgical procedures for brain tumours, including biopsy, resection, transsphenoidal surgery and CSF diversion.`,
    `Summarise the multimodal management and prognosis of gliomas, meningiomas, pituitary adenomas, vestibular schwannomas, brain metastases and the common paediatric tumours.`,
    `Adapt the management of brain tumours to resource-limited settings and plan appropriate palliative care.`,
  ],

  sections: [
    {
      title: `Definitions, scope and epidemiology`,
      content: `A brain tumour, in clinical use, is any neoplasm inside the cranial cavity, whether it arises from the brain parenchyma itself (intra-axial) or from the structures around it (extra-axial: meninges, cranial nerves, pituitary and skull base). Primary tumours arise within the cranial cavity; secondary tumours (metastases) arrive by the bloodstream or, less often, by direct extension from the skull, scalp, sinuses or nasopharynx. "Benign" and "malignant" are less useful terms than elsewhere in the body: a histologically benign meningioma at the foramen magnum can kill by compression, while metastasis of a primary brain tumour outside the nervous system is rare.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Registry data, of which the Central Brain Tumor Registry of the United States (CBTRUS) is the best known, report an incidence of all primary brain and other CNS tumours in the region of 20–25 per 100 000 per year, of which roughly a third are malignant. Key patterns are consistent across high-income registries:

- Meningioma is the commonest primary intracranial tumour overall, and it is commoner in women.
- Glioblastoma is the commonest malignant primary brain tumour in adults, with a peak in the sixth and seventh decades, and is slightly commoner in men.
- Pituitary tumours and nerve sheath tumours (mainly vestibular schwannoma) are the next commonest benign groups.
- In children and adolescents, CNS tumours are the commonest solid neoplasms and the leading cause of cancer death in many high-income series.
- Brain metastases occur in a substantial proportion of adults with systemic cancer (estimates commonly quoted range from 10–30%) and outnumber primary tumours. Their recorded incidence is rising as systemic cancers are controlled for longer and as MRI surveillance becomes routine.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `There is no national population-based brain tumour registry in Nigeria, and published figures come from hospital-based series in teaching hospitals (including Ibadan, Lagos, Enugu, Zaria and others). These series should be read with caution because they reflect who reaches a neurosurgeon and who can afford imaging and histology. With that caveat, they consistently show:

- Meningiomas, gliomas and pituitary adenomas as the commonest histological diagnoses in adults, with meningioma often the most frequent.
- A younger median age at presentation than in high-income registries, partly reflecting the younger population.
- Late presentation with large tumours, visual failure and hydrocephalus.
- Under-recognition of brain metastases, because many patients with advanced systemic cancer are never imaged.
- Infective space-occupying lesions (tuberculoma, brain abscess and, in people living with HIV, toxoplasmosis) as important mimics.

Any figure quoted for Nigerian incidence should be identified as hospital-based; do not present such numbers as population rates in an examination.`,
        },
        {
          title: `Risk factors and hereditary syndromes`,
          content: `For most brain tumours no cause is found. The only well-established environmental risk factor is **ionising radiation**, classically cranial irradiation in childhood (for leukaemia or, historically, tinea capitis), which increases the later risk of meningioma, glioma and sarcoma. Mobile telephone use has not been shown convincingly to cause brain tumours. Immunosuppression, including HIV infection, is associated with primary CNS lymphoma.

| Syndrome | Gene | Characteristic CNS tumours |
|---|---|---|
| Neurofibromatosis type 1 | NF1 | Optic pathway glioma, pilocytic astrocytoma, neurofibroma |
| NF2-related schwannomatosis | NF2 | Bilateral vestibular schwannomas, meningiomas, spinal ependymoma |
| Von Hippel–Lindau disease | VHL | Cerebellar and spinal haemangioblastoma |
| Tuberous sclerosis complex | TSC1, TSC2 | Subependymal giant cell astrocytoma |
| Li–Fraumeni syndrome | TP53 | Gliomas, choroid plexus carcinoma, SHH medulloblastoma |
| Gorlin (naevoid basal cell carcinoma) syndrome | PTCH1, SUFU | Desmoplastic SHH medulloblastoma in infants |
| Constitutional mismatch repair deficiency / Lynch | MMR genes | Gliomas |
| Familial adenomatous polyposis | APC | Medulloblastoma (WNT-related) |
| Multiple endocrine neoplasia type 1 | MEN1 | Pituitary adenoma |`,
        },
      ],
    },
    {
      title: `Applied anatomy and pathophysiology`,
      content: `Brain tumours produce symptoms by four mechanisms: mass effect and raised intracranial pressure (ICP), local destruction or irritation of brain (focal deficits and seizures), obstruction of cerebrospinal fluid (CSF) pathways (hydrocephalus), and endocrine effects (pituitary and hypothalamic tumours). Understanding these is the basis of both diagnosis and emergency care.`,
      subsections: [
        {
          title: `The Monro–Kellie doctrine`,
          content: `In an adult the skull is a closed, rigid box containing brain (about 80% of the volume), blood (about 10%) and CSF (about 10%). Because the total volume is fixed, any increase in one component, or the addition of a tumour, must be compensated by a decrease in another. Early compensation is by displacement of CSF into the spinal theca and compression of venous blood out of the cranium. While compensation lasts, ICP stays near normal (roughly 5–15 mmHg in an adult lying down). Once it is exhausted, the pressure–volume curve becomes steep and a small further increase in volume (a haemorrhage into the tumour, worsening oedema, a blocked ventricle) produces a large rise in ICP and sudden clinical deterioration. This is why slow-growing meningiomas can reach a huge size with few symptoms, while a small, fast-growing metastasis with surrounding oedema presents acutely.

Cerebral perfusion pressure (CPP) equals mean arterial pressure minus ICP. As ICP rises, CPP falls and the brain becomes ischaemic. The Cushing response (hypertension, bradycardia and irregular respiration) is a brainstem reflex to critical pressure and is a late, pre-terminal sign; it should never be awaited before acting.`,
        },
        {
          title: `Peritumoural oedema`,
          content: `Tumours, especially metastases and high-grade gliomas, cause **vasogenic oedema**: tumour vessels lack a normal blood–brain barrier, partly because tumours secrete vascular endothelial growth factor (VEGF), and plasma leaks into the white matter. The oedema spreads along white matter tracts in finger-like projections and spares the cortex. It often contributes more mass effect than the tumour itself, and it responds to corticosteroids, which restore barrier function. Cytotoxic oedema (cell swelling from energy failure, as in infarction) affects grey and white matter and does not respond to steroids. Meningiomas also cause oedema, particularly large ones with pial blood supply, and it may persist for months after removal.`,
        },
        {
          title: `Hydrocephalus from tumours`,
          content: `Tumours obstruct CSF flow at its narrow points: the foramina of Monro (colloid cyst, subependymal giant cell astrocytoma, central neurocytoma), the third ventricle (craniopharyngioma, hypothalamic glioma), the cerebral aqueduct (pineal region tumours, tectal glioma) and the fourth ventricle (medulloblastoma, ependymoma, pilocytic astrocytoma, metastases and haemangioblastoma of the cerebellum). The result is obstructive (non-communicating) hydrocephalus, which can kill quickly. A colloid cyst of the third ventricle is notorious for sudden death after acute obstruction. Some tumours, such as vestibular schwannomas with high CSF protein, cause communicating hydrocephalus.`,
        },
        {
          title: `Herniation syndromes`,
          content: `| Herniation | What moves | Clinical features |
|---|---|---|
| Subfalcine | Cingulate gyrus under the falx | Often silent; anterior cerebral artery compression may cause contralateral leg weakness |
| Transtentorial (uncal) | Medial temporal lobe through the tentorial notch | Ipsilateral dilated pupil (third nerve), falling consciousness, contralateral hemiparesis; Kernohan notch phenomenon may cause ipsilateral weakness |
| Central (diencephalic) | Diencephalon and midbrain downward | Small then mid-position pupils, decorticate then decerebrate posturing, Cheyne–Stokes respiration |
| Tonsillar | Cerebellar tonsils through the foramen magnum | Neck stiffness, head tilt, apnoea, cardiovascular collapse |
| Upward | Cerebellum through the tentorial notch from below | Posterior fossa mass; may be provoked by rapid supratentorial CSF drainage |

Two practical consequences follow. First, lumbar puncture is contraindicated in a patient with a suspected intracranial mass until imaging has excluded significant mass effect, because removing CSF from below can precipitate tonsillar herniation. Second, when an external ventricular drain is placed for a posterior fossa tumour, CSF should be released slowly and at a controlled height to avoid upward herniation.`,
        },
        {
          title: `False localising signs`,
          content: `Raised ICP can produce signs that point to the wrong place. The classic one is **sixth nerve palsy** (unilateral or bilateral), because the abducens nerve has a long intracranial course and is stretched over the petrous apex. A third nerve palsy from uncal herniation, hemiparesis ipsilateral to the tumour (Kernohan notch), and bilateral extensor plantar responses are others. In an examination, a sixth nerve palsy in a patient with headache and papilloedema means raised ICP, not a lesion in the pons.`,
        },
      ],
    },
    {
      title: `Classification of brain tumours`,
      content: `Brain tumours can be classified by histology and molecular profile (the WHO system), by location (supratentorial or infratentorial; intra-axial or extra-axial), and by age group. All three are used in practice: location and age generate the differential diagnosis on imaging; the WHO integrated diagnosis determines treatment and prognosis.`,
      subsections: [
        {
          title: `Principles of WHO CNS5 (2021)`,
          content: `The fifth edition of the WHO classification made molecular features central to diagnosis. The key principles are:

- **Integrated diagnosis.** The report combines histological type, CNS WHO grade and molecular information, for example "astrocytoma, IDH-mutant, CNS WHO grade 3".
- **Grading within types.** Grades are given in Arabic numerals (1–4) and apply within a tumour type rather than across all tumours.
- **Molecular markers can override histology.** An IDH-wildtype diffuse astrocytic glioma in an adult with TERT promoter mutation, EGFR amplification or gain of chromosome 7 with loss of chromosome 10 is called glioblastoma, CNS WHO grade 4, even if it lacks necrosis or microvascular proliferation under the microscope.
- **Adult-type and paediatric-type gliomas are separated**, because their biology differs even when they look alike.
- **NOS and NEC.** "Not otherwise specified" means the molecular testing needed could not be done; "not elsewhere classified" means testing was done but the result does not fit a defined type. In much of Nigeria, NOS diagnoses are common and should prompt referral of tissue for testing where possible.`,
        },
        {
          title: `Main tumour families in WHO CNS5`,
          content: `| Family | Important types (with CNS WHO grade) |
|---|---|
| Adult-type diffuse gliomas | Astrocytoma, IDH-mutant (2, 3 or 4); oligodendroglioma, IDH-mutant and 1p/19q-codeleted (2 or 3); glioblastoma, IDH-wildtype (4) |
| Paediatric-type diffuse gliomas | Diffuse midline glioma, H3 K27-altered (4); diffuse hemispheric glioma, H3 G34-mutant (4); low-grade types driven by MAPK pathway |
| Circumscribed astrocytic gliomas | Pilocytic astrocytoma (1); pleomorphic xanthoastrocytoma (2 or 3); subependymal giant cell astrocytoma (1) |
| Ependymal tumours | Classified by site and molecular group, for example supratentorial ZFTA fusion-positive, posterior fossa group A and B |
| Embryonal tumours | Medulloblastoma (molecular groups: WNT, SHH, non-WNT/non-SHH); atypical teratoid/rhabdoid tumour |
| Glioneuronal and neuronal tumours | Ganglioglioma (1); dysembryoplastic neuroepithelial tumour (1); central neurocytoma (2) |
| Meningiomas | One type with many subtypes, graded 1, 2 or 3 |
| Cranial and paraspinal nerve tumours | Schwannoma; neurofibroma; malignant peripheral nerve sheath tumour |
| Tumours of the sellar region | Pituitary adenoma (now also called pituitary neuroendocrine tumour, PitNET); adamantinomatous and papillary craniopharyngioma |
| Haematolymphoid tumours | Primary CNS lymphoma, mostly diffuse large B-cell lymphoma |
| Germ cell tumours | Germinoma; non-germinomatous germ cell tumours |
| Metastases | Parenchymal and leptomeningeal metastases |`,
        },
        {
          title: `Classification by location and age`,
          content: `| Site | Adults | Children |
|---|---|---|
| Cerebral hemispheres (intra-axial) | Metastasis, glioblastoma, other diffuse gliomas, lymphoma | Supratentorial ependymoma, embryonal tumours, low-grade glioneuronal tumours |
| Extra-axial, convexity and skull base | Meningioma | Rare; consider meningioma with NF2 or previous radiotherapy |
| Sella and suprasellar region | Pituitary adenoma, craniopharyngioma (papillary), meningioma | Craniopharyngioma (adamantinomatous), optic pathway glioma, germinoma |
| Pineal region | Germ cell tumours, pineal parenchymal tumours, metastasis | Germinoma, pineoblastoma |
| Cerebellopontine angle | Vestibular schwannoma, meningioma, epidermoid | Rare |
| Cerebellum and fourth ventricle | Metastasis, haemangioblastoma | Pilocytic astrocytoma, medulloblastoma, ependymoma |
| Brainstem | Glioma, metastasis | Diffuse midline glioma (pontine), focal low-grade gliomas |

A useful rule of thumb: in adults the large majority of primary tumours are supratentorial, whereas in children a large proportion (often quoted as around half or more) are infratentorial. "A solitary cerebellar mass in an adult is a metastasis until proved otherwise" is another rule worth remembering.`,
        },
      ],
    },
    {
      title: `Clinical features`,
      content: `Presentation depends on the site, size and speed of growth of the tumour rather than its histology. Slowly growing tumours (meningioma, low-grade glioma, schwannoma) allow the brain to adapt and present with seizures, slowly progressive deficits or visual loss. Rapidly growing tumours (glioblastoma, metastases, medulloblastoma) present over weeks with raised ICP and progressive deficits. A sudden deterioration suggests haemorrhage into the tumour, acute hydrocephalus or a seizure.`,
      subsections: [
        {
          title: `Raised intracranial pressure`,
          content: `- **Headache** is common but non-specific. The "classic" tumour headache is worse on waking or wakes the patient from sleep, is aggravated by coughing, straining or bending, and is accompanied by vomiting; in fact most tumour headaches resemble tension-type headache, and the classic pattern is seen in a minority. New headache in a person over 50, headache with focal signs, seizures, papilloedema or a change in personality, and a progressive headache in a child are red flags that demand imaging.
- **Vomiting**, often early in the morning and sometimes without nausea, is particularly prominent with posterior fossa tumours in children.
- **Papilloedema** is swelling of the optic discs from raised ICP. It may be absent early. Prolonged papilloedema causes enlargement of the blind spot, transient visual obscurations and finally optic atrophy and permanent blindness, a tragically common presentation in Nigerian clinics.
- **Altered consciousness**, slowing and apathy.
- **False localising signs**, especially sixth nerve palsy.
- **Cushing response** (hypertension, bradycardia, irregular breathing), a late sign of impending herniation.
- In infants with open sutures: enlarging head circumference, a bulging fontanelle, sunset eyes, irritability and failure to thrive, rather than papilloedema.`,
        },
        {
          title: `Seizures`,
          content: `Seizures are the presenting feature in a large proportion of patients with brain tumours. They are commonest with slow-growing cortical tumours: glioneuronal tumours (ganglioglioma and dysembryoplastic neuroepithelial tumour, frequent causes of drug-resistant epilepsy), low-grade gliomas (especially oligodendroglioma and IDH-mutant astrocytoma), and meningiomas over the convexity. Seizures are usually focal, with or without spread to a bilateral tonic-clonic seizure; the focal onset (for example jerking of one hand, an epigastric rising sensation or déjà vu) localises the tumour. A first seizure in an adult requires brain imaging, and adult-onset focal epilepsy should be assumed to be structural until MRI says otherwise.`,
        },
        {
          title: `Focal features by location`,
          content: `| Location | Typical features |
|---|---|
| Frontal lobe | Personality change, disinhibition, apathy, poor judgement, urinary incontinence, contralateral weakness, expressive dysphasia (dominant), anosmia with subfrontal tumours (olfactory groove meningioma, Foster Kennedy syndrome) |
| Temporal lobe | Focal seizures with aura (smell, déjà vu), memory impairment, receptive dysphasia (dominant), contralateral superior quadrantanopia |
| Parietal lobe | Contralateral sensory loss, astereognosis, neglect (non-dominant), dyspraxia, inferior quadrantanopia; Gerstmann syndrome (dominant angular gyrus) |
| Occipital lobe | Contralateral homonymous hemianopia, visual seizures |
| Corpus callosum ("butterfly" glioma, lymphoma) | Early cognitive decline, apraxia |
| Sella and chiasm | Bitemporal hemianopia, optic atrophy, endocrine failure or hypersecretion |
| Cerebellopontine angle | Unilateral sensorineural hearing loss, tinnitus, imbalance, facial numbness, late facial weakness |
| Cerebellar hemisphere | Ipsilateral limb ataxia, intention tremor, dysdiadochokinesia, nystagmus |
| Cerebellar vermis and fourth ventricle | Truncal ataxia, early hydrocephalus, vomiting |
| Brainstem | Multiple cranial nerve palsies with long tract signs, often with little raised ICP early |
| Pineal region | Parinaud syndrome (failure of upgaze, convergence-retraction nystagmus, light-near dissociation), hydrocephalus |`,
        },
        {
          title: `Endocrine presentations`,
          content: `Pituitary and hypothalamic tumours present with hormone excess or deficiency as well as visual failure. Prolactinoma causes amenorrhoea, galactorrhoea and infertility in women and loss of libido and erectile dysfunction in men (who therefore often present late with large tumours). Growth hormone excess causes acromegaly or gigantism; ACTH excess causes Cushing disease. Compression of the normal gland causes hypopituitarism, and craniopharyngiomas in children cause growth failure, delayed puberty and diabetes insipidus. Every patient with a sellar or suprasellar mass needs an endocrine assessment before surgery.`,
        },
      ],
    },
    {
      title: `Investigations and their interpretation`,
      content: `The aims of investigation are to confirm a mass and define its relationship to surrounding structures, to generate a reliable differential diagnosis, to look for a primary cancer or other lesions, to assess fitness for treatment, and eventually to obtain tissue for an integrated diagnosis.`,
      subsections: [
        {
          title: `Computed tomography`,
          content: `CT is fast, widely available (including in many Nigerian tertiary centres) and is the first test in an emergency. A non-contrast scan shows mass effect, midline shift, hydrocephalus, haemorrhage, calcification and bone changes. Contrast improves detection of enhancing tumours. Characteristic CT findings include:

- Meningioma: a well-defined, homogeneously enhancing, dural-based extra-axial mass, often hyperdense before contrast, sometimes calcified, with adjacent hyperostosis.
- Glioblastoma: an irregular, ring-enhancing intra-axial mass with central necrosis and extensive surrounding oedema, sometimes crossing the corpus callosum.
- Metastases: one or several rounded enhancing lesions at the grey–white junction with oedema out of proportion to their size.
- Oligodendroglioma and craniopharyngioma: calcification.

CT is inferior to MRI for the posterior fossa, small lesions, low-grade gliomas and leptomeningeal disease, and a normal CT does not exclude a tumour in a patient with persistent symptoms.`,
        },
        {
          title: `Magnetic resonance imaging`,
          content: `MRI with gadolinium is the investigation of choice for characterising brain tumours and planning surgery. Standard sequences and their use:

| Sequence | What it shows |
|---|---|
| T1 before and after gadolinium | Anatomy; enhancement indicates breakdown of the blood–brain barrier (high-grade glioma, metastasis, meningioma, schwannoma, lymphoma) |
| T2 and FLAIR | Oedema and non-enhancing tumour; low-grade gliomas are bright on T2/FLAIR and usually do not enhance |
| Diffusion-weighted imaging (DWI/ADC) | Restricted diffusion in abscess cavities and in highly cellular tumours such as lymphoma and medulloblastoma |
| Susceptibility-weighted imaging | Haemorrhage and calcification |
| Perfusion imaging | Raised relative cerebral blood volume in high-grade tumours; helps separate tumour recurrence from radiation necrosis |
| MR spectroscopy | Raised choline and reduced N-acetylaspartate in tumour; lipid–lactate in necrosis; amino acid peaks in abscess |
| Functional MRI and tractography | Relationship of the tumour to language and motor areas and to tracts, for surgical planning |

The **T2–FLAIR mismatch sign** (a lesion homogeneously bright on T2 but darker centrally on FLAIR with a bright rim) is highly specific for IDH-mutant, 1p/19q-non-codeleted astrocytoma. A **dural tail** suggests meningioma but is not specific.`,
        },
        {
          title: `Differential diagnosis of a ring-enhancing lesion`,
          content: `The mnemonic "MAGIC DR" (metastasis, abscess, glioblastoma, infarct, contusion, demyelination, radiation necrosis) is a starting point. In Nigerian practice the infective causes deserve special weight.

| Feature | Glioblastoma | Metastasis | Pyogenic abscess | Tuberculoma | Toxoplasmosis (HIV) |
|---|---|---|---|---|---|
| Number | Usually single | Often multiple | Single or few | Single or multiple | Often multiple |
| Wall | Thick, irregular, nodular | Variable | Thin, smooth, thinner on ventricular side | Thick; may be conglomerate | Thin; "eccentric target" sign |
| Diffusion in core | Not restricted | Not restricted | Markedly restricted | Variable | Variable |
| Site | Deep white matter, corpus callosum | Grey–white junction | Near a source (sinus, ear, teeth) | Basal, often with basal meningitis | Basal ganglia, grey–white junction |
| Clinical clue | Older adult, progressive | Known or occult cancer | Fever, source of sepsis, heart disease | TB contact, chest disease, HIV | Low CD4 count |

Primary CNS lymphoma typically enhances homogeneously, lies around the ventricles or crosses the corpus callosum and shows restricted diffusion; in people with HIV it may ring-enhance. Steroids can make lymphoma shrink or vanish and make biopsy non-diagnostic, so withhold them before biopsy when lymphoma is suspected unless herniation threatens.`,
        },
        {
          title: `Systemic and laboratory workup`,
          content: `- **Search for a primary cancer** when the lesion could be a metastasis: history (smoking, breast lump, pigmented lesion, haematuria, bowel change), full examination including breasts, skin, thyroid and lymph nodes, chest radiograph or preferably CT of chest, abdomen and pelvis.
- **Retroviral screening** with consent, and CD4 count if positive, because it changes the differential diagnosis.
- **Endocrine tests** for sellar lesions: prolactin (with dilution to avoid the "hook effect" in very large tumours), IGF-1, morning cortisol, thyroid function (free T4 and TSH), LH, FSH and sex steroids, and serum and urine osmolality with sodium if diabetes insipidus is suspected.
- **Tumour markers** for pineal and suprasellar tumours in young people: serum and CSF alpha-fetoprotein and beta-hCG (secreting germ cell tumours can be diagnosed without biopsy).
- **Ophthalmology**: visual acuity, formal visual fields and fundoscopy, both for diagnosis and as a baseline.
- **Audiology** (pure tone audiogram) for cerebellopontine angle lesions.
- **Spinal MRI and CSF cytology** (once safe) for tumours that seed the CSF: medulloblastoma, ependymoma, germ cell tumours and lymphoma.
- **Routine pre-operative tests**: full blood count, clotting screen, electrolytes, glucose, renal function, grouping and cross-matching.`,
        },
        {
          title: `Histology and molecular testing`,
          content: `Tissue is the gold standard. Intraoperative smear or frozen section confirms that diagnostic tissue has been obtained. Formal histology is followed, where available, by immunohistochemistry (IDH1 R132H, ATRX, p53, H3 K27M, Ki-67) and molecular testing (1p/19q codeletion, MGMT promoter methylation, TERT promoter, EGFR, CDKN2A/B, BRAF). Molecular results inform grade, prognosis and treatment, for example:

- IDH mutation confers a much better prognosis than IDH-wildtype status for a diffuse glioma of similar appearance.
- 1p/19q codeletion defines oligodendroglioma and predicts sensitivity to chemotherapy.
- MGMT promoter methylation predicts benefit from temozolomide in glioblastoma.
- BRAF V600E alteration identifies tumours (some gliomas and papillary craniopharyngioma) that may respond to targeted therapy.`,
        },
      ],
    },
    {
      title: `Emergency and medical management`,
      content: `Many patients with brain tumours present as emergencies. Initial care follows the airway, breathing, circulation and disability sequence, then specific measures for raised ICP, oedema, hydrocephalus and seizures. Surgery is often the definitive treatment of mass effect, but medical measures buy time and make surgery safer.`,
      subsections: [
        {
          title: `General measures for raised ICP`,
          content: `1. Secure the airway; intubate if the GCS is 8 or less or the airway is unprotected, with careful induction to avoid hypotension and coughing.
2. Nurse with the head elevated about 30 degrees, head in the midline and the neck free of tight collars or ties that obstruct venous drainage.
3. Maintain normal oxygenation and normocapnia; brief hyperventilation is a temporising measure only for impending herniation.
4. Maintain normal blood pressure and isotonic fluids (0.9% saline); avoid hypotonic fluids such as 5% dextrose, which worsen oedema.
5. Treat fever, hypoglycaemia, hyperglycaemia and seizures, all of which raise ICP or worsen outcome.
6. Give osmotherapy for clinical herniation: **mannitol 0.25–1 g/kg IV** over 15–20 minutes, or hypertonic saline according to local protocol, while arranging definitive treatment (surgery or CSF diversion).
7. Start corticosteroids for symptomatic vasogenic oedema.
8. Get an urgent neurosurgical opinion and imaging.`,
        },
        {
          title: `Corticosteroids`,
          content: `Dexamethasone is the steroid of choice because of its high glucocorticoid potency and minimal mineralocorticoid effect. It reduces vasogenic oedema around metastases, gliomas and meningiomas, often producing striking clinical improvement within 24–72 hours. It has no effect on cytotoxic oedema or on hydrocephalus itself.

- **Dose.** Practice varies. A common regimen for significant symptoms is a 10 mg IV loading dose followed by 4 mg every 6 hours (16 mg/day). Guidelines for brain metastases (for example ASCO–SNO–ASTRO) recommend the lowest effective dose, often 4–8 mg/day for mild to moderate symptoms, reserving 16 mg/day for severe symptoms. Patients without symptoms from oedema usually do not need steroids.
- **Taper** as soon as definitive treatment allows, to the lowest dose that controls symptoms, because side effects are dose and duration dependent.
- **Side effects:** hyperglycaemia, gastrointestinal bleeding (use a proton pump inhibitor or H2 antagonist when risk factors exist), infection including oral candidiasis and Pneumocystis pneumonia with prolonged use, proximal myopathy, psychiatric disturbance, insomnia, weight gain, osteoporosis and adrenal suppression.
- **Caution in suspected lymphoma**, as discussed above, and in suspected infection (abscess, tuberculoma, toxoplasmosis) where steroids alone may be harmful.`,
        },
        {
          title: `Seizure management`,
          content: `- Patients who have had a seizure need an antiseizure medication. **Levetiracetam** is widely preferred because it has few interactions; a typical adult regimen starts at 500 mg orally or IV every 12 hours, increased as needed to a maximum of 1,500 mg every 12 hours. Watch for mood change and irritability. Lamotrigine and valproate are alternatives.
- Enzyme-inducing drugs (phenytoin, carbamazepine, phenobarbital) are less suitable for long-term use because they accelerate the metabolism of dexamethasone and of many chemotherapy drugs. Phenytoin remains in use in many Nigerian hospitals because of cost and availability; if used, the interaction must be remembered.
- **Prophylaxis in seizure-naive patients** is not recommended by most guidelines (for example the American Academy of Neurology, and the joint Society for Neuro-Oncology and European Association of Neuro-Oncology guidance). Perioperative prophylaxis is a matter of surgeon preference and is often given for a short period around supratentorial surgery, then stopped if no seizures occur; practice varies and the evidence is limited.
- Status epilepticus is managed by the standard benzodiazepine-first algorithm, then a second-line drug.`,
        },
        {
          title: `Obstructive hydrocephalus`,
          content: `Acute obstructive hydrocephalus with falling consciousness is a neurosurgical emergency. Options are an **external ventricular drain** (EVD) as a temporising measure, an **endoscopic third ventriculostomy** (ETV) for aqueductal or fourth ventricular obstruction, or a **ventriculoperitoneal (VP) shunt**. For posterior fossa tumours in children, many surgeons remove the tumour early and manage hydrocephalus perioperatively, because tumour removal relieves obstruction in a majority and avoids a lifelong shunt. A shunt also carries a theoretical risk of peritoneal seeding from malignant tumours. When hydrocephalus persists after tumour removal, ETV or a shunt is needed.`,
        },
        {
          title: `Venous thromboembolism and general care`,
          content: `Patients with brain tumours, particularly high-grade gliomas, have a high risk of venous thromboembolism, increased further by immobility, surgery and paralysis. Use mechanical prophylaxis from admission and add pharmacological prophylaxis (for example low molecular weight heparin) after surgery once the neurosurgeon judges the haemorrhage risk acceptable, often within 24–48 hours. Established deep vein thrombosis or pulmonary embolism is usually treated with full anticoagulation despite a brain tumour, except in tumours with a high bleeding tendency or after recent haemorrhage, where an inferior vena cava filter may be considered. Nutrition, glucose control (especially on steroids), pressure-area care, bladder care and early physiotherapy complete the care plan.`,
        },
      ],
    },
    {
      title: `Principles of neurosurgical management`,
      content: `Surgery for a brain tumour has up to five goals: to establish the diagnosis, to relieve mass effect and raised ICP, to remove tumour to the maximum safe extent (cytoreduction), to restore CSF flow, and occasionally to cure (for many meningiomas, schwannomas, pituitary adenomas and pilocytic astrocytomas). The guiding principle is **maximal safe resection**: remove as much tumour as possible without causing a new permanent neurological deficit, because a deficit shortens survival, worsens quality of life and may disqualify the patient from adjuvant treatment.`,
      subsections: [
        {
          title: `Choosing between biopsy and resection`,
          content: `| Favours resection | Favours biopsy only |
|---|---|
| Accessible, non-eloquent location | Deep or eloquent location (thalamus, basal ganglia, brainstem, motor or language cortex) |
| Significant mass effect or hydrocephalus | Multifocal or bilateral disease, "butterfly" glioma |
| Suspected meningioma, schwannoma, pilocytic astrocytoma (potentially curable) | Suspected lymphoma or germinoma (treated without resection) |
| Good performance status | Poor performance status, severe comorbidity, limited life expectancy |
| Single metastasis with controlled systemic disease | Widespread systemic cancer |

Biopsy may be **stereotactic** (frame-based or frameless navigation), **endoscopic** (intraventricular and pineal tumours, often combined with ETV) or **open**. The diagnostic yield of stereotactic biopsy is high, with a small risk of haemorrhage and of sampling error, because gliomas are heterogeneous and a biopsy may miss the highest-grade area.`,
        },
        {
          title: `Tumours treated without resection`,
          content: `Two tumours are classic traps for the surgeon who removes first and thinks later, because their primary treatment is not surgical and tissue (or markers) is all that is needed.

- **Primary CNS lymphoma.** Almost always a diffuse large B-cell lymphoma, it is multifocal or diffusely infiltrative and exquisitely sensitive to chemotherapy. The surgeon's role is a stereotactic biopsy, ideally before any steroid. Treatment is induction with a **high-dose methotrexate-based regimen** (commonly combined with rituximab and other agents), followed in fit patients by consolidation with high-dose chemotherapy and autologous stem cell rescue or by whole brain radiotherapy. Resection has traditionally been discouraged; a secondary analysis of a large trial suggested that resection of a single accessible lesion may not be harmful, but debulking is not standard. Staging includes HIV testing, ophthalmological slit-lamp examination for ocular involvement, CSF cytology when safe, and body imaging to exclude systemic lymphoma.
- **Germinoma.** Pineal or suprasellar (sometimes both, "bifocal"), in adolescents and young adults. Serum and CSF alpha-fetoprotein and beta-hCG are measured first: a markedly raised AFP or beta-hCG establishes a non-germinomatous germ cell tumour without biopsy, whereas a pure germinoma has normal AFP and normal or only mildly raised beta-hCG and needs tissue, usually by endoscopic biopsy combined with ETV for the associated hydrocephalus. Pure germinoma is highly curable with chemotherapy and reduced-dose radiotherapy, and radical resection adds nothing but risk. Non-germinomatous tumours need chemotherapy, radiotherapy and sometimes resection of residual disease.

Other lesions in which the diagnosis may be made without resection include toxoplasmosis (empirical treatment), tuberculoma (often treated medically after diagnosis by imaging, clinical context and, if needed, biopsy) and secreting pituitary tumours (prolactinoma).`,
        },
        {
          title: `Extent of resection and why it matters`,
          content: `Extent of resection is judged on early postoperative MRI (ideally within 48–72 hours, before postoperative enhancement confuses the picture). In glioblastoma, observational evidence and secondary analyses consistently associate gross total resection of the enhancing tumour with longer survival than subtotal resection or biopsy, and the randomised trial using 5-aminolevulinic acid (5-ALA) fluorescence guidance (Stummer and colleagues, 2006) showed more complete resections and better six-month progression-free survival. In low-grade gliomas, greater extent of resection is associated with longer time to malignant transformation and longer survival. For meningiomas, the extent of resection is described by the Simpson grade (see the meningioma section).`,
        },
        {
          title: `Surgical approaches and adjuncts`,
          content: `- **Craniotomy** (a bone flap that is replaced) is the standard approach to supratentorial and many infratentorial tumours: pterional, frontal, bifrontal, temporal, parietal, suboccipital (midline or retrosigmoid) and skull base approaches.
- **Transsphenoidal surgery**, microscopic or endoscopic, through the nose and sphenoid sinus, for most pituitary adenomas and selected craniopharyngiomas and skull base tumours.
- **Neuronavigation** links preoperative imaging to the patient's head for planning the incision and finding small or deep tumours; brain shift reduces accuracy as surgery proceeds.
- **Intraoperative ultrasound** is cheap, real-time and particularly valuable where navigation and intraoperative MRI are unavailable.
- **5-ALA fluorescence** makes high-grade glioma tissue glow under blue light.
- **Intraoperative neurophysiological monitoring and mapping**: motor evoked potentials, direct cortical and subcortical stimulation, and cranial nerve monitoring (facial nerve in vestibular schwannoma surgery).
- **Awake craniotomy** allows mapping of language and motor function during resection of tumours in eloquent areas; it is feasible with modest equipment and has been performed in Nigerian centres.
- **Ultrasonic aspirator and operating microscope** are standard tools for safe tumour removal.`,
        },
        {
          title: `Perioperative care`,
          content: `1. Before surgery: consent that discusses the specific risks (deficit, seizures, infection, haemorrhage, death, need for further treatment), steroids if there is oedema, antiseizure medication if indicated, cross-matched blood (meningiomas and vascular tumours can bleed heavily), and stress-dose hydrocortisone for sellar tumours with hypocortisolism.
2. Anaesthesia: smooth induction, avoidance of rises in ICP, controlled ventilation, and antibiotic prophylaxis at induction (for example a first-generation cephalosporin).
3. Positioning that keeps the head above the heart without obstructing the jugular veins; the sitting position for posterior fossa surgery carries a risk of venous air embolism.
4. After surgery: a high-dependency or intensive care bed, hourly neurological observations, early CT if the patient fails to wake as expected or deteriorates, and attention to sodium and urine output after sellar and hypothalamic surgery.
5. Early mobilisation and VTE prophylaxis, steroid taper and multidisciplinary planning of adjuvant therapy once histology is back.`,
        },
        {
          title: `Complications of brain tumour surgery`,
          content: `| Complication | Recognition and management |
|---|---|
| Postoperative haematoma (extradural, subdural or in the tumour bed) | Failure to wake, falling GCS, new deficit; urgent CT and evacuation |
| New neurological deficit | Distinguish transient (oedema, supplementary motor area syndrome) from permanent (vascular injury, direct damage); rehabilitation |
| Cerebral oedema and venous infarction | Steroids, osmotherapy; avoid sacrificing draining veins |
| Seizures | Antiseizure medication, correction of sodium and glucose |
| CSF leak and pseudomeningocele | Watertight dural closure; lumbar drain or repair; higher risk after posterior fossa and transsphenoidal surgery |
| Meningitis and wound infection, bone flap infection | Cultures, antibiotics, flap removal if osteomyelitis |
| Hydrocephalus | EVD, ETV or shunt |
| Posterior fossa syndrome (cerebellar mutism) | Children after vermian tumour resection; mutism, emotional lability; usually improves slowly |
| Endocrine disturbance | Diabetes insipidus, SIADH, cerebral salt wasting, hypopituitarism after sellar surgery |
| Venous thromboembolism | Prophylaxis; treat with anticoagulation when safe |`,
        },
      ],
    },
    {
      title: `Gliomas`,
      content: `Gliomas are tumours that share features with glial cells. Adult-type diffuse gliomas infiltrate the brain widely beyond the visible tumour, so surgery alone can never cure them; circumscribed gliomas such as pilocytic astrocytoma can be cured by complete resection. In adults the three adult-type diffuse gliomas of WHO CNS5 have very different behaviour.`,
      subsections: [
        {
          title: `Adult-type diffuse gliomas compared`,
          content: `| Feature | Astrocytoma, IDH-mutant | Oligodendroglioma, IDH-mutant, 1p/19q-codeleted | Glioblastoma, IDH-wildtype |
|---|---|---|---|
| Typical age | Young adults (third and fourth decades) | Young and middle-aged adults | Older adults, peak around 55–75 years |
| Grades | 2, 3 or 4 | 2 or 3 | 4 |
| Typical presentation | Seizures | Seizures | Weeks of headache, deficit, cognitive change |
| Imaging | Non-enhancing T2/FLAIR bright lesion; T2–FLAIR mismatch; enhancement in higher grades | Frontal, cortical, calcified, may enhance faintly | Ring enhancement, necrosis, oedema, may cross corpus callosum |
| Key molecular markers | IDH1/2 mutation, ATRX loss, TP53 mutation; CDKN2A/B deletion makes it grade 4 | IDH mutation plus 1p/19q codeletion, TERT promoter mutation | IDH-wildtype; TERT promoter, EGFR amplification, chromosome 7 gain and 10 loss; MGMT status for prognosis |
| Prognosis | Median survival measured in many years for lower grades | Best of the diffuse gliomas; median survival often beyond a decade in modern series | Median survival around 15 months with standard treatment |`,
        },
        {
          title: `Glioblastoma: standard treatment`,
          content: `Standard treatment for a fit adult (good performance status, usually up to about 70 years) is the **Stupp protocol**, established by the EORTC–NCIC randomised trial published in 2005:

1. Maximal safe resection (or biopsy when resection is not safe).
2. Radiotherapy 60 Gy in 30 fractions over six weeks with concurrent **temozolomide 75 mg/m² orally daily** throughout radiotherapy.
3. A four-week break, then **adjuvant temozolomide 150–200 mg/m² orally on days 1–5 of each 28-day cycle for six cycles**.

In that trial, adding temozolomide increased median survival from 12.1 to 14.6 months and two-year survival from about 10% to about 26%. A companion analysis (Hegi and colleagues) showed that patients with **MGMT promoter methylation** benefited most, because MGMT is a DNA repair enzyme that undoes the damage temozolomide causes. Pneumocystis prophylaxis is usually given during concurrent therapy because of lymphopenia; blood counts are monitored weekly.

For older or frail patients, options include a short course of radiotherapy (for example 40 Gy in 15 fractions) with temozolomide, temozolomide alone for MGMT-methylated tumours, radiotherapy alone, or best supportive care. Tumour-treating fields, bevacizumab and re-operation have roles at recurrence in well-resourced settings; none is curative.`,
        },
        {
          title: `Lower-grade diffuse gliomas`,
          content: `IDH-mutant astrocytomas and oligodendrogliomas of grade 2 or 3 behave more slowly but inevitably progress. Management principles:

- **Maximal safe resection** at diagnosis is favoured over "watch and wait" in most current guidance, because extent of resection correlates with survival and resection provides tissue for molecular diagnosis.
- **High-risk patients** benefit from radiotherapy followed by chemotherapy. In the RTOG 9802 trial "high risk" meant age 40 years or more, or subtotal resection or biopsy at any age; other schemes add tumour size, crossing the midline and neurological deficit. Adding six cycles of PCV chemotherapy (procarbazine, lomustine and vincristine) after radiotherapy lengthened median overall survival from about 7.8 to 13.3 years. Temozolomide is often substituted for PCV in practice, particularly for astrocytomas, although the randomised evidence is strongest for PCV.
- **Oligodendrogliomas** are particularly chemosensitive.
- **IDH inhibitors** (vorasidenib, studied in the INDIGO trial) have been shown to delay progression in residual or recurrent grade 2 IDH-mutant gliomas after surgery; availability is limited.
- Seizure control is often the main determinant of quality of life.`,
        },
        {
          title: `Pilocytic astrocytoma and paediatric gliomas`,
          content: `Pilocytic astrocytoma (CNS WHO grade 1) is the commonest glioma of childhood. It typically appears as a cyst with an enhancing mural nodule in the cerebellum, but also occurs in the optic pathway (often with NF1), hypothalamus and brainstem. The commonest alteration is a KIAA1549–BRAF fusion. Complete resection of the nodule (the cyst wall usually need not be removed unless it enhances) is curative in most cerebellar cases. Optic pathway gliomas are generally managed with observation or chemotherapy rather than surgery.

**Diffuse midline glioma, H3 K27-altered** (which includes most tumours formerly called diffuse intrinsic pontine glioma) is a grade 4 tumour of children and young adults. It presents with a short history of cranial nerve palsies, long tract signs and ataxia, and MRI shows an expansile pontine lesion. Resection is not possible; radiotherapy gives temporary improvement, and median survival is around a year or less. Biopsy is increasingly performed in specialist centres for molecular characterisation and trials.`,
        },
      ],
    },
    {
      title: `Meningiomas`,
      content: `Meningiomas arise from arachnoid cap cells. They are the commonest primary intracranial tumour, commoner in women (roughly twice as common, more so for spinal meningiomas) and in middle and older age, and associated with ionising radiation and NF2. Many express progesterone receptors and may enlarge in pregnancy. They are extra-axial and compress rather than invade the brain, although they may invade dura, venous sinuses and bone.`,
      subsections: [
        {
          title: `Sites and presentation`,
          content: `| Site | Characteristic presentation |
|---|---|
| Convexity and parasagittal or falcine | Seizures, contralateral weakness (leg weakness with parasagittal tumours at the motor strip) |
| Olfactory groove | Anosmia, frontal personality change; Foster Kennedy syndrome (ipsilateral optic atrophy, contralateral papilloedema) |
| Tuberculum sellae and planum | Asymmetric visual loss, bitemporal field defects |
| Sphenoid wing and spheno-orbital | Proptosis, visual loss, cranial nerve palsies, hyperostosis |
| Cavernous sinus | Ophthalmoplegia, facial numbness |
| Petroclival and cerebellopontine angle | Cranial nerve deficits, ataxia, hydrocephalus |
| Foramen magnum | Neck pain, progressive quadriparesis, often misdiagnosed as cervical spondylosis |
| Optic nerve sheath | Slowly progressive painless monocular visual loss |

In Nigerian practice large frontal and skull base meningiomas presenting with blindness and personality change are common, and the size at presentation increases operative difficulty and blood loss.`,
        },
        {
          title: `Grading of meningiomas`,
          content: `| CNS WHO grade | Defining features (any one is sufficient for grades 2 and 3) | Behaviour |
|---|---|---|
| Grade 1 | Does not meet criteria for higher grade | Majority of meningiomas; low recurrence after complete removal |
| Grade 2 (atypical) | 4–19 mitoses per 10 high-power fields; brain invasion; chordoid or clear cell subtype; or three or more of: sheeting, small cell change, prominent nucleoli, hypercellularity, spontaneous necrosis | Higher recurrence; adjuvant radiotherapy often considered |
| Grade 3 (anaplastic) | 20 or more mitoses per 10 high-power fields; frank anaplasia; TERT promoter mutation; or homozygous CDKN2A/B deletion | Aggressive, high recurrence and mortality |`,
        },
        {
          title: `Management and the Simpson grade`,
          content: `Small asymptomatic meningiomas, often found incidentally, can be observed with serial imaging, especially in older patients; many never grow significantly. Symptomatic or growing meningiomas are treated by surgery, with the aim of complete removal including the involved dura and bone. Large vascular tumours may benefit from preoperative embolisation where available. Stereotactic radiosurgery or fractionated radiotherapy is used for small tumours, residual tumour in high-risk sites (cavernous sinus, petroclival), and after resection of grade 2 and 3 tumours.

The Simpson grading (1957) describes the completeness of removal and predicts recurrence:

| Simpson grade | Extent of removal |
|---|---|
| I | Macroscopically complete removal including dural attachment and abnormal bone |
| II | Macroscopically complete removal with coagulation of the dural attachment |
| III | Macroscopically complete removal without resection or coagulation of the dura or extradural extensions |
| IV | Subtotal (partial) removal |
| V | Simple decompression, with or without biopsy |

Recurrence rises with Simpson grade. In skull base sites, a planned Simpson grade IV resection followed by radiosurgery is often safer than a radical removal that sacrifices cranial nerves or arteries.`,
        },
      ],
    },
    {
      title: `Sellar and skull base tumours`,
      content: `The sellar region and the skull base contain the pituitary gland, optic chiasm, hypothalamus, cavernous sinuses and cranial nerves. Tumours here present with visual failure, endocrine disturbance and cranial nerve palsies more often than with raised ICP, and their management requires close collaboration between neurosurgeons, endocrinologists, ophthalmologists and ENT surgeons.`,
      subsections: [
        {
          title: `Pituitary adenomas (PitNETs)`,
          content: `Pituitary adenomas are classified by size (microadenoma less than 10 mm; macroadenoma 10 mm or more; giant adenoma 40 mm or more) and by function (by hormone and transcription factor lineage: PIT1, TPIT, SF1). Non-functioning macroadenomas present with visual failure (classically bitemporal hemianopia from chiasm compression), headache and hypopituitarism. The Knosp grade describes invasion of the cavernous sinus, which limits complete removal.

| Tumour | Clinical picture | First-line treatment |
|---|---|---|
| Prolactinoma | Amenorrhoea, galactorrhoea, infertility; hypogonadism in men | Dopamine agonist (cabergoline), even for macroadenomas with visual loss; surgery for intolerance or resistance |
| Somatotroph (GH) adenoma | Acromegaly or gigantism, diabetes, hypertension, cardiomyopathy, sleep apnoea | Transsphenoidal surgery; somatostatin analogues or radiotherapy for residual disease |
| Corticotroph (ACTH) adenoma | Cushing disease | Transsphenoidal surgery |
| Thyrotroph (TSH) adenoma | Hyperthyroidism with non-suppressed TSH | Surgery |
| Non-functioning adenoma | Visual failure, hypopituitarism | Transsphenoidal surgery if visual compromise or growth; observation for small asymptomatic lesions |

Prolactin must be measured in every sellar mass, because prolactinoma is the one pituitary tumour treated primarily with drugs. A prolactin level that is only mildly raised in the presence of a large macroadenoma usually reflects **stalk compression** (loss of dopamine inhibition) rather than a prolactinoma; the laboratory should also be asked to dilute the sample to exclude the hook effect.`,
        },
        {
          title: `Pituitary apoplexy and postoperative care`,
          content: `**Pituitary apoplexy** is sudden haemorrhage or infarction of a pituitary tumour: thunderclap headache, vomiting, visual loss, ophthalmoplegia and impaired consciousness, sometimes mimicking subarachnoid haemorrhage or meningitis. Acute adrenal insufficiency can be fatal; give **hydrocortisone 100 mg IV** immediately after taking blood for cortisol, followed by regular dosing (commonly 50 mg every 6 hours, or an infusion, according to local protocol). Urgent decompression is generally recommended for severe or deteriorating visual acuity or fields or reduced consciousness; patients with isolated ocular palsies may be managed conservatively.

After transsphenoidal surgery, watch for:

- **Diabetes insipidus**: polyuria with dilute urine and rising serum sodium; treat with desmopressin and fluid balance.
- A **triphasic response**: diabetes insipidus, then a phase of SIADH with hyponatraemia (often around the end of the first week), then permanent diabetes insipidus in some.
- **CSF rhinorrhoea**, which risks meningitis.
- **Hypopituitarism**: test the adrenal axis before discharge and replace hormones as needed; cortisol must be replaced before thyroxine.
- Visual improvement is common after chiasm decompression, but long-standing optic atrophy recovers poorly.`,
        },
        {
          title: `Craniopharyngioma`,
          content: `Craniopharyngiomas arise from remnants of Rathke's pouch. They are histologically benign (CNS WHO grade 1) but clinically difficult because they adhere to the hypothalamus, optic apparatus and vessels.

| Feature | Adamantinomatous | Papillary |
|---|---|---|
| Age | Children and a second adult peak | Adults |
| Molecular driver | CTNNB1 (beta-catenin) mutation | BRAF V600E mutation |
| Imaging | Cystic, calcified ("machine-oil" fluid), suprasellar | Solid or mixed, rarely calcified, often in the third ventricle |

Presentation is with visual failure, raised ICP from hydrocephalus, growth failure and diabetes insipidus. Radical resection can cure but risks hypothalamic damage (hyperphagia and severe obesity, memory loss, temperature and sleep disturbance). Many centres now favour hypothalamus-sparing subtotal resection followed by radiotherapy. Cyst drainage via an Ommaya reservoir is a useful option for large cysts. BRAF and MEK inhibitors can shrink papillary tumours. Lifelong hormone replacement is often needed.`,
        },
        {
          title: `Vestibular schwannoma`,
          content: `Vestibular schwannoma (often called acoustic neuroma, although it arises from the vestibular division of the eighth nerve) is the commonest cerebellopontine angle tumour. Bilateral tumours are diagnostic of NF2-related schwannomatosis. Presentation is with unilateral progressive sensorineural hearing loss and tinnitus, then imbalance, facial numbness (trigeminal compression, with an early loss of the corneal reflex) and, when large, hydrocephalus and brainstem compression; facial weakness is usually a late sign. **Any unexplained asymmetric sensorineural hearing loss needs an MRI of the internal auditory meatus.**

The Koos classification grades size: I intracanalicular; II extending into the cerebellopontine angle without reaching the brainstem; III reaching the brainstem without compression; IV compressing the brainstem.

Management options:

- **Observation** with serial MRI for small tumours, especially in older patients; many do not grow.
- **Stereotactic radiosurgery** for small to medium growing tumours.
- **Microsurgery** (translabyrinthine, retrosigmoid or middle fossa approach) for large tumours causing brainstem compression or hydrocephalus, or by preference. Facial nerve preservation is the key outcome, recorded with the House–Brackmann scale, and is aided by intraoperative facial nerve monitoring.`,
        },
      ],
    },
    {
      title: `Brain metastases`,
      content: `Metastases are the commonest intracranial tumours in adults. The commonest primary sources are lung cancer, breast cancer, melanoma, renal cell carcinoma and colorectal cancer. Metastases lodge at the grey–white matter junction and in arterial watershed areas, where vessels narrow, and their distribution roughly follows cerebral blood flow, so most are supratentorial. Melanoma, renal cell carcinoma, choriocarcinoma and thyroid carcinoma are particularly prone to haemorrhage. In about a fifth of cases or fewer (estimates vary), the brain lesion is the first manifestation of the cancer; lung cancer is the commonest occult primary.`,
      subsections: [
        {
          title: `Assessment and prognostic scores`,
          content: `Decisions depend on the number, size and site of the lesions, the patient's performance status, the activity of the systemic cancer and the treatments available for it. The Karnofsky Performance Status (KPS) is central.

- The **RTOG recursive partitioning analysis (RPA)** placed patients in three classes: class I (KPS 70 or more, age under 65, controlled primary and no extracranial metastases) with the best survival; class III (KPS below 70) with the worst; and class II for everyone else.
- The **Graded Prognostic Assessment (GPA)**, developed by Sperduto and colleagues, and its diagnosis-specific versions incorporate age, KPS, number of metastases, extracranial disease and tumour molecular features (for example EGFR or ALK status in lung cancer, HER2 status in breast cancer) and are now preferred.

Brain metastases from tumours with effective targeted therapies (EGFR-mutant or ALK-rearranged lung cancer, HER2-positive breast cancer) or immunotherapy (melanoma) may respond to systemic treatment, which has changed prognosis for some patients.`,
        },
        {
          title: `Treatment options`,
          content: `| Situation | Usual approach |
|---|---|
| Single accessible metastasis, good performance status, controlled or controllable systemic disease | Surgical resection followed by stereotactic radiosurgery (or radiotherapy) to the cavity |
| Large metastasis (more than about 3 cm) with mass effect or hydrocephalus | Surgery for decompression, especially in the posterior fossa |
| Small metastases (limited number) | Stereotactic radiosurgery alone, increasingly up to several lesions |
| Multiple metastases, radiosurgery unavailable | Whole brain radiotherapy, with hippocampal avoidance and memantine where possible to reduce cognitive harm |
| Unknown primary with a single lesion | Resection or biopsy provides the diagnosis |
| Poor performance status, uncontrolled systemic disease | Steroids and best supportive care; whole brain radiotherapy adds little in many such patients |

The evidence base includes Patchell and colleagues (1990), who showed that resection plus whole brain radiotherapy for a single metastasis gave longer survival and better functional independence than whole brain radiotherapy alone, and a later trial by the same group (1998) showing that postoperative whole brain radiotherapy reduced intracranial recurrence without improving overall survival. The QUARTZ trial in non-small cell lung cancer patients unsuitable for surgery or radiosurgery found that whole brain radiotherapy added little to optimal supportive care with dexamethasone. Subsequent trials established radiosurgery to the cavity as an alternative to whole brain radiotherapy after resection, with less cognitive decline. In Nigeria, where radiosurgery is scarce, whole brain radiotherapy and surgery remain the main tools, and honest discussion of prognosis is essential.`,
        },
        {
          title: `Leptomeningeal metastases`,
          content: `Spread of cancer through the CSF (carcinomatous meningitis), most often from breast cancer, lung cancer, melanoma and haematological malignancies, presents with multifocal symptoms: headache, multiple cranial nerve palsies, radicular pain, cauda equina symptoms and hydrocephalus. Diagnosis is by gadolinium MRI of the brain and whole spine (linear or nodular leptomeningeal enhancement) and CSF cytology, which may need to be repeated. Prognosis is poor, usually measured in weeks to a few months, although targeted therapy may extend survival in selected patients. Treatment includes focal radiotherapy to symptomatic sites, systemic and occasionally intrathecal chemotherapy, and CSF diversion for hydrocephalus.`,
        },
      ],
    },
    {
      title: `Paediatric tumours and special groups`,
      content: `Children are not small adults in neuro-oncology. Their tumours have different types, sites and molecular biology, and their developing brains are especially vulnerable to radiotherapy. Pregnancy and old age raise their own problems.`,
      subsections: [
        {
          title: `Common paediatric brain tumours`,
          content: `| Tumour | Typical age and site | Imaging | Key management points |
|---|---|---|---|
| Pilocytic astrocytoma | School age; cerebellar hemisphere, optic pathway | Cyst with enhancing mural nodule | Complete resection is often curative |
| Medulloblastoma | Peak in early childhood; cerebellar vermis, fourth ventricle | Solid, enhancing, restricted diffusion, hydrocephalus | Maximal safe resection, craniospinal radiotherapy (age-dependent) and chemotherapy; staging of the neuraxis |
| Ependymoma | Young children; fourth ventricle, extending through the foramina | Heterogeneous, "plastic" growth through foramina of Luschka and Magendie | Extent of resection is the strongest prognostic factor; focal radiotherapy |
| Diffuse midline glioma, H3 K27-altered | Mid-childhood; pons | Expansile, poorly enhancing pontine lesion | Radiotherapy; very poor prognosis |
| Craniopharyngioma | Children; suprasellar | Cystic, calcified | Hypothalamus-sparing surgery, radiotherapy, endocrine care |
| Atypical teratoid/rhabdoid tumour | Infants | Large, heterogeneous | Intensive multimodal therapy; poor prognosis |
| Germ cell tumours | Adolescents; pineal and suprasellar | Midline masses, may be synchronous | Germinoma is highly radiosensitive and chemosensitive; markers guide diagnosis |`,
        },
        {
          title: `Medulloblastoma in more detail`,
          content: `Medulloblastoma is the commonest malignant brain tumour of childhood. It is an embryonal tumour (CNS WHO grade 4) of the cerebellum that seeds through the CSF. A child typically presents with weeks of morning headache and vomiting, truncal ataxia and papilloedema from obstructive hydrocephalus.

WHO CNS5 recognises molecular groups that strongly predict outcome: **WNT-activated** (best prognosis, often in older children), **SHH-activated** (TP53-wildtype or TP53-mutant; the latter has a poor prognosis and may be associated with Li–Fraumeni syndrome), and **non-WNT/non-SHH** (groups 3 and 4; group 3 often with MYC amplification and the worst prognosis).

Management:

1. Control hydrocephalus (often by early tumour removal, with temporary EVD if needed).
2. Maximal safe resection; residual tumour of more than 1.5 cm² on postoperative MRI places the child in the high-risk group, although heroic resection of tumour adherent to the brainstem is not justified.
3. Staging: spinal MRI and lumbar CSF cytology (lumbar CSF is usually taken about two weeks after surgery to avoid false positives), using the Chang M stage.
4. Craniospinal irradiation with a boost to the posterior fossa, followed by chemotherapy, in children over about 3 years; very young children receive intensified chemotherapy to delay or avoid radiotherapy.
5. Long-term follow-up for neurocognitive, endocrine, hearing (cisplatin ototoxicity), growth and second cancer effects.

In high-income settings, five-year survival for standard-risk disease is well above half; survival in many low- and middle-income countries is much lower because of late presentation, abandonment of treatment and limited access to radiotherapy.`,
        },
        {
          title: `Pregnancy`,
          content: `Brain tumours in pregnancy are uncommon but challenging. Meningiomas, which carry progesterone receptors, and vascular tumours may enlarge, and pregnancy-related physiological changes can worsen oedema. Headache, vomiting and seizures may be wrongly attributed to pregnancy or eclampsia. Key principles:

- MRI without gadolinium is safe and is the imaging of choice; gadolinium is generally avoided unless essential. CT of the head involves minimal fetal radiation with abdominal shielding.
- Dexamethasone and levetiracetam can be used when indicated; valproate should be avoided because of its teratogenicity.
- Timing of surgery is individualised by a team including neurosurgeon, obstetrician and anaesthetist: urgent surgery for life-threatening mass effect at any gestation; for stable, slow-growing tumours, surgery may be deferred until after delivery.
- Vaginal delivery is often possible for stable patients; caesarean section with regional or general anaesthesia may be preferred when ICP is raised, to avoid the pressure surges of pushing.`,
        },
        {
          title: `Elderly patients`,
          content: `Brain tumours, especially glioblastoma and metastases, are common in older adults, and age is a strong adverse prognostic factor. Decisions should rest on physiological fitness, performance status, cognitive function and the patient's wishes rather than chronological age alone. Incidental meningiomas are frequent and usually need only observation. Hypofractionated radiotherapy (fewer, larger fractions) reduces the burden of treatment in older patients with glioblastoma, and the MGMT status helps choose between temozolomide and radiotherapy alone in the frail.`,
        },
      ],
    },
    {
      title: `Complications, follow-up and prognosis`,
      content: `Beyond the complications of surgery described earlier, patients with brain tumours face complications of the disease and of adjuvant treatment, and follow-up must look for recurrence while supporting function and quality of life.`,
      subsections: [
        {
          title: `Complications of radiotherapy and chemotherapy`,
          content: `- **Acute radiotherapy effects**: fatigue, alopecia, scalp erythema, worsening oedema.
- **Early-delayed effects** (weeks to a few months): somnolence, and **pseudoprogression**, a transient increase in enhancement after chemoradiotherapy for glioblastoma that mimics progression, particularly in MGMT-methylated tumours.
- **Late effects** (months to years): radiation necrosis, leukoencephalopathy and cognitive decline, hypopituitarism, cerebrovascular disease, cataract and second tumours (meningiomas, gliomas). In children, growth failure and learning difficulties.
- **Temozolomide**: myelosuppression (thrombocytopenia and lymphopenia in particular), nausea, constipation, and the risk of Pneumocystis infection when combined with steroids and radiotherapy.
- **Steroid toxicity** as described earlier.

Distinguishing tumour recurrence from pseudoprogression or radiation necrosis uses perfusion MRI, MR spectroscopy, amino acid PET where available, interval imaging and occasionally re-operation. Response is assessed with the RANO (Response Assessment in Neuro-Oncology) criteria.`,
        },
        {
          title: `Follow-up`,
          content: `| Tumour | Typical imaging follow-up |
|---|---|
| Glioblastoma | MRI after surgery, before and after chemoradiotherapy, then every 2–3 months |
| Lower-grade glioma | MRI every 3–6 months initially, then less often if stable |
| Grade 1 meningioma, completely removed | MRI at about 3 months, then at increasing intervals for many years |
| Pituitary adenoma | MRI, visual fields and hormone profile at intervals; lifelong endocrine review |
| Vestibular schwannoma under observation | MRI at about 6 months, then annually if stable |
| Brain metastases after radiosurgery | MRI every 2–3 months in the first year |

Follow-up must also cover seizures, driving (local regulations vary, but patients with seizures should not drive until seizure-free for the period specified), return to work or school, psychological support, endocrine function and the needs of carers.`,
        },
        {
          title: `Prognostic factors`,
          content: `The main prognostic factors across brain tumours are:

- **Histology and molecular profile**: IDH mutation, 1p/19q codeletion and MGMT methylation are favourable in gliomas; WNT activation is favourable in medulloblastoma; TERT mutation and CDKN2A/B deletion are unfavourable in meningioma.
- **Age**: younger patients do better.
- **Performance status** (KPS) at diagnosis.
- **Extent of resection**.
- **Access to complete multimodal treatment**, which in many low-income settings is the single biggest modifiable factor.

| Tumour | Approximate outlook with standard treatment |
|---|---|
| Pilocytic astrocytoma, completely resected | Usually cured |
| Grade 1 meningioma, Simpson grade I | Low recurrence; long-term cure common |
| Oligodendroglioma | Median survival often more than a decade |
| IDH-mutant astrocytoma, grade 2 | Median survival many years |
| Glioblastoma, IDH-wildtype | Median survival around 15 months; few survive five years |
| Diffuse midline glioma, H3 K27-altered | Median survival around a year or less |
| Brain metastases | Highly variable; months to years depending on GPA and systemic treatment |`,
        },
      ],
    },
    {
      title: `Brain tumour care in resource-limited settings`,
      content: `Most of the world's neurosurgical burden falls on countries with the fewest neurosurgeons, neuropathologists and radiotherapy machines. Nigeria has made great progress in training neurosurgeons through the WACS and NPMCN programmes, but services remain concentrated in teaching hospitals, MRI and radiotherapy are expensive and unevenly available, and most patients pay out of pocket. Good care in this setting depends on making the best of what is available and being honest about what is not.`,
      subsections: [
        {
          title: `Common barriers`,
          content: `- **Late presentation**: symptoms attributed to malaria, typhoid, sinusitis, "migraine" or spiritual causes; visits to traditional and faith healers; cost of transport and imaging.
- **Imaging**: CT is often the only available scan; MRI may be distant, expensive or broken down.
- **Neuropathology**: few neuropathologists, limited immunohistochemistry, and molecular testing largely unavailable locally, leading to NOS diagnoses.
- **Radiotherapy**: few functioning centres, long waiting lists, frequent machine breakdowns, and travel for six weeks of daily treatment.
- **Chemotherapy**: temozolomide is expensive.
- **Perioperative support**: scarce intensive care beds, blood shortages, and limited rehabilitation.
- **Abandonment of treatment**, particularly in children, because of cost and distance.`,
        },
        {
          title: `Practical adaptations`,
          content: `1. **Image early and well.** Request contrast CT when MRI is not available; insist on MRI for posterior fossa, sellar and low-grade lesions when it can be obtained, and plan the scan so it is useful to the surgeon (contrast, thin slices, navigation protocol).
2. **Think of mimics.** Exclude tuberculoma, abscess and toxoplasmosis (HIV test, chest radiograph, inflammatory markers) before committing to a tumour diagnosis, and consider a trial of anti-toxoplasma therapy in an HIV-positive patient with typical lesions.
3. **Maximise surgery safely.** Intraoperative ultrasound, a good microscope and careful technique achieve much without expensive adjuncts; awake craniotomy needs mainly a cooperative patient and a trained team.
4. **Get the tissue diagnosed.** Fix tissue properly, send adequate samples, and use regional or international partnerships for immunohistochemistry and molecular testing where the result will change management.
5. **Prioritise radiotherapy.** Refer early, use hypofractionated schedules where evidence supports them, and coordinate with the oncologist before surgery so there is no long gap.
6. **Use the multidisciplinary meeting**, including virtual meetings with partner centres.
7. **Support the family**: social welfare, health insurance (including the National Health Insurance Authority scheme where applicable), charitable funds and clear written plans reduce abandonment.`,
        },
        {
          title: `Palliative and end-of-life care`,
          content: `Many patients with glioblastoma, diffuse midline glioma or widespread metastases cannot be cured, and some cannot reach any oncological treatment. Good palliative care is therefore central, not an afterthought:

- Introduce palliative care early, alongside active treatment, and discuss goals, prognosis and preferences honestly with the patient (while capacity remains) and family.
- Control headache with steroids at the lowest effective dose and with analgesics including oral morphine; control vomiting, seizures (buccal or intranasal midazolam for breakthrough seizures at home where available) and agitation.
- Plan for the loss of swallowing: continuing dexamethasone and antiseizure drugs may need other routes or may appropriately be stopped at the end of life.
- Support carers, who often bear personality change and loss of independence as heavily as the patient.
- Respect cultural and religious practices concerning death and dying, and document decisions about resuscitation.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Metastases are the commonest intracranial tumours in adults; meningioma is the commonest primary intracranial tumour, and glioblastoma the commonest malignant primary brain tumour of adults.`,
    `In children brain tumours are the commonest solid tumours, many are infratentorial, and the commonest types are pilocytic astrocytoma, medulloblastoma, ependymoma and craniopharyngioma.`,
    `Brain tumours cause symptoms through raised ICP, seizures, focal deficits, hydrocephalus and endocrine disturbance; presentation reflects site and speed of growth more than histology.`,
    `The Monro–Kellie doctrine explains why compensation fails suddenly: once CSF and venous blood are displaced, small increases in volume cause steep rises in ICP and herniation.`,
    `A sixth nerve palsy with papilloedema is a false localising sign of raised ICP; lumbar puncture is contraindicated until imaging excludes significant mass effect.`,
    `MRI with gadolinium is the imaging of choice; CT is the first test in an emergency and in many Nigerian hospitals the only one.`,
    `WHO CNS5 (2021) requires an integrated histological and molecular diagnosis; IDH status, 1p/19q codeletion and MGMT methylation determine grade, prognosis and treatment in gliomas.`,
    `Dexamethasone reduces vasogenic oedema and should be used at the lowest effective dose; withhold it before biopsy when lymphoma is suspected unless herniation threatens.`,
    `Antiseizure prophylaxis is not recommended in seizure-naive patients; levetiracetam is preferred for those who have had seizures because it does not interact with steroids or chemotherapy.`,
    `Maximal safe resection is the surgical principle: remove as much tumour as possible without causing a new permanent deficit.`,
    `Standard treatment of glioblastoma in fit adults is maximal safe resection followed by 60 Gy radiotherapy with concurrent and adjuvant temozolomide (the Stupp protocol); median survival is still only around 15 months.`,
    `Prolactinoma is treated first with a dopamine agonist, even when it is large and threatens vision; every sellar mass needs a prolactin level and endocrine assessment.`,
    `A single brain metastasis in a fit patient with controlled systemic disease is best treated by resection with radiosurgery or radiotherapy; prognosis depends on performance status and systemic disease (RPA and GPA).`,
    `Late presentation, limited imaging and pathology, and scarce radiotherapy dominate outcomes in Nigeria; early imaging of red-flag headaches and honest palliative care save more lives and suffering than any single technology.`,
  ],

  examTips: [
    `When asked to classify brain tumours, give three axes: primary versus secondary, WHO CNS5 integrated diagnosis with grade, and location (supratentorial versus infratentorial, intra-axial versus extra-axial) with age group.`,
    `Always name the molecular markers that define the adult diffuse gliomas: IDH mutation for astrocytoma and oligodendroglioma, plus 1p/19q codeletion for oligodendroglioma; IDH-wildtype with TERT, EGFR or chromosome 7 gain and 10 loss for glioblastoma.`,
    `Quote the Stupp regimen precisely: 60 Gy in 30 fractions with temozolomide 75 mg/m² daily, then six cycles of 150–200 mg/m² on days 1–5 every 28 days; and state that MGMT methylation predicts benefit.`,
    `In a viva on a patient with headache and a mass, start with resuscitation and raised ICP management before discussing histology, and explicitly state that lumbar puncture is contraindicated.`,
    `For a ring-enhancing lesion in a Nigerian patient, include tuberculoma, pyogenic abscess and toxoplasmosis (with HIV status) in the differential, and say how diffusion-weighted MRI helps.`,
    `Know the Simpson grades of meningioma resection, the Koos grades of vestibular schwannoma, the Knosp grade of pituitary adenoma and the RPA classes for metastases; examiners like named classifications with their clinical meaning.`,
    `For pituitary tumours, remember the triad of answers: prolactin first (and dilution for the hook effect), visual fields, and hydrocortisone cover; and recall the triphasic sodium response after surgery.`,
  ],

  clinicalPearls: [
    `A headache that wakes the patient, worsens with coughing or straining, or comes with vomiting, seizures, personality change or a focal sign needs brain imaging, whatever the malaria film shows.`,
    `Bilateral sixth nerve palsy with papilloedema localises nothing except raised pressure; do not chase a pontine lesion.`,
    `Steroids can make primary CNS lymphoma disappear on imaging and from the biopsy specimen; if the lesion is periventricular, homogeneously enhancing and diffusion-restricted, hold the dexamethasone and biopsy first if the patient is safe.`,
    `A mildly raised prolactin with a large pituitary mass is usually stalk effect, not a prolactinoma; a very large tumour with a "normal" prolactin needs a diluted assay to exclude the hook effect.`,
    `A slowly progressive spastic quadriparesis with neck pain in a middle-aged woman may be a foramen magnum meningioma, not cervical spondylosis: image the craniocervical junction.`,
    `Unexplained asymmetric sensorineural hearing loss needs MRI of the internal auditory meatus to exclude a vestibular schwannoma.`,
    `A solitary cerebellar mass in an adult is a metastasis until proved otherwise, and its hydrocephalus can kill before its histology is known.`,
    `In an HIV-positive patient with multiple ring-enhancing lesions in the basal ganglia, treat for toxoplasmosis and re-image in about two weeks before considering biopsy.`,
  ],

  commonMistakes: [
    `Performing a lumbar puncture in a patient with headache and papilloedema before brain imaging, precipitating tonsillar herniation.`,
    `Starting high-dose dexamethasone in a patient with a suspected lymphoma before biopsy, making the specimen non-diagnostic.`,
    `Prescribing prophylactic antiseizure medication indefinitely to patients who have never had a seizure, or using enzyme-inducing drugs that reduce the effect of dexamethasone and chemotherapy without adjusting for it.`,
    `Operating on a prolactinoma that would have shrunk with cabergoline, or operating on a sellar mass without checking cortisol and covering with hydrocortisone.`,
    `Treating weeks of morning headache and vomiting in a child as gastroenteritis or malaria without fundoscopy and imaging, so that a posterior fossa tumour presents in coma.`,
    `Equating radiological "benign" with harmless: delaying surgery for a large skull base meningioma until vision is lost.`,
    `Pursuing aggressive resection that leaves a new permanent hemiparesis or aphasia, which shortens survival and may preclude adjuvant therapy.`,
    `Continuing high-dose steroids for weeks without a taper plan, causing myopathy, hyperglycaemia, infection and psychosis.`,
  ],

  references: [
    `Louis DN, Perry A, Wesseling P, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology. 2021;23(8):1231–1251.`,
    `WHO Classification of Tumours Editorial Board. Central Nervous System Tumours. WHO Classification of Tumours, 5th ed., Vol. 6. Lyon: International Agency for Research on Cancer; 2021.`,
    `Stupp R, Mason WP, van den Bent MJ, et al. Radiotherapy plus concomitant and adjuvant temozolomide for glioblastoma. N Engl J Med. 2005;352(10):987–996.`,
    `Hegi ME, Diserens AC, Gorlia T, et al. MGMT gene silencing and benefit from temozolomide in glioblastoma. N Engl J Med. 2005;352(10):997–1003.`,
    `Patchell RA, Tibbs PA, Walsh JW, et al. A randomized trial of surgery in the treatment of single metastases to the brain. N Engl J Med. 1990;322(8):494–500.`,
    `Patchell RA, Tibbs PA, Regine WF, et al. Postoperative radiotherapy in the treatment of single metastases to the brain: a randomized trial. JAMA. 1998;280(17):1485–1489.`,
    `Buckner JC, Shaw EG, Pugh SL, et al. Radiation plus procarbazine, CCNU, and vincristine in low-grade glioma. N Engl J Med. 2016;374(14):1344–1355.`,
    `Stummer W, Pichlmeier U, Meinel T, et al. Fluorescence-guided surgery with 5-aminolevulinic acid for resection of malignant glioma: a randomised controlled multicentre phase III trial. Lancet Oncol. 2006;7(5):392–401.`,
    `Simpson D. The recurrence of intracranial meningiomas after surgical treatment. J Neurol Neurosurg Psychiatry. 1957;20(1):22–39.`,
    `Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021;18(3):170–186.`,
    `Vogelbaum MA, Brown PD, Messersmith H, et al. Treatment for brain metastases: ASCO-SNO-ASTRO guideline. J Clin Oncol. 2022;40(5):492–516.`,
    `Mulvenna P, Nankivell M, Barton R, et al. Dexamethasone and supportive care with or without whole brain radiotherapy in treating patients with non-small cell lung cancer with brain metastases unsuitable for resection or stereotactic radiotherapy (QUARTZ). Lancet. 2016;388(10055):2004–2014.`,
    `Greenberg MS. Handbook of Neurosurgery. 10th ed. New York: Thieme; 2023.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapter on elective neurosurgery).`,
    `Walbert T, Harrison RA, Schiff D, et al. SNO and EANO practice guideline update: anticonvulsant prophylaxis in patients with newly diagnosed brain tumors. Neuro-Oncology. 2021;23(11):1835–1844.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man who smokes 30 cigarettes a day presents with two weeks of headache and left hand clumsiness. Contrast CT shows a single 2.5 cm ring-enhancing lesion at the right frontoparietal grey–white junction with marked surrounding oedema. CT of chest shows a 4 cm right upper lobe mass and no other metastases. His Karnofsky score is 80. Which is the most appropriate management of the brain lesion?`,
      options: [
        `Whole brain radiotherapy alone`,
        `Surgical resection followed by radiosurgery or radiotherapy to the cavity`,
        `Dexamethasone and best supportive care only`,
        `Stereotactic biopsy followed by temozolomide`,
        `Observation with repeat imaging in three months`,
      ],
      correctAnswer: 1,
      explanation: `A single accessible metastasis in a fit patient (KPS 80) whose systemic disease is limited and treatable is best managed by resection plus focal radiotherapy, as shown by Patchell and colleagues, who found longer survival and better independence than with whole brain radiotherapy alone. Resection also confirms the diagnosis. Supportive care alone suits poor performance status. Temozolomide is for glioblastoma, not lung metastases, and observation of a symptomatic enlarging metastasis is inappropriate.`,
    },
    {
      id: 'q2',
      question: `A 34-year-old woman is referred with a three-week history of severe headache, vomiting and blurred vision. She has bilateral papilloedema and a left lateral rectus palsy; there is no other focal sign. The house officer plans a lumbar puncture to exclude meningitis. What is the most appropriate next step?`,
      options: [
        `Lumbar puncture with opening pressure measurement`,
        `MRI of the brainstem to look for a pontine lesion`,
        `Empirical antimalarial treatment and review in 48 hours`,
        `Urgent CT or MRI of the brain before any lumbar puncture`,
        `Start high-dose dexamethasone and discharge with follow-up`,
      ],
      correctAnswer: 3,
      explanation: `Papilloedema with a sixth nerve palsy indicates raised intracranial pressure; the sixth nerve palsy is a false localising sign from stretching of the nerve over the petrous apex. Brain imaging must precede lumbar puncture, which could precipitate tonsillar herniation if there is a mass. A pontine lesion is not implied by an isolated sixth nerve palsy in this context. Antimalarials delay diagnosis, and discharge on steroids without a diagnosis is unsafe.`,
    },
    {
      id: 'q3',
      question: `A 63-year-old man has a six-week history of progressive confusion and right-sided weakness. MRI shows an irregular ring-enhancing left frontal mass with central necrosis that crosses the corpus callosum. Stereotactic biopsy confirms glioblastoma, IDH-wildtype. His performance status is good. What is the standard next treatment?`,
      options: [
        `Radiotherapy 60 Gy in 30 fractions with concurrent daily temozolomide, followed by six cycles of adjuvant temozolomide`,
        `Whole brain radiotherapy 30 Gy in 10 fractions alone`,
        `PCV chemotherapy alone without radiotherapy`,
        `Observation with MRI every three months`,
        `Stereotactic radiosurgery to the enhancing rim only`,
      ],
      correctAnswer: 0,
      explanation: `For a fit adult with glioblastoma the Stupp protocol, radiotherapy 60 Gy in 30 fractions with concurrent temozolomide 75 mg/m² daily and then six adjuvant cycles, is standard, improving median and two-year survival over radiotherapy alone. Whole brain radiotherapy is a metastasis treatment. PCV is used with radiotherapy for lower-grade IDH-mutant gliomas. Observation is inappropriate for a rapidly progressive tumour, and radiosurgery cannot treat an infiltrative tumour that crosses the corpus callosum.`,
    },
    {
      id: 'q4',
      question: `A 29-year-old woman has her first focal-to-bilateral tonic-clonic seizure. MRI shows a non-enhancing right frontal lesion that is bright on T2, with a darker centre on FLAIR surrounded by a bright rim. Which tumour is most likely?`,
      options: [
        `Glioblastoma, IDH-wildtype`,
        `Primary CNS lymphoma`,
        `Grade 1 meningioma`,
        `Cerebral metastasis`,
        `Astrocytoma, IDH-mutant, 1p/19q non-codeleted`,
      ],
      correctAnswer: 4,
      explanation: `The T2–FLAIR mismatch sign in a non-enhancing lesion in a young adult presenting with seizures is highly specific for an IDH-mutant, 1p/19q non-codeleted astrocytoma. Glioblastoma usually enhances with necrosis in an older adult. Lymphoma typically enhances homogeneously and restricts diffusion. A meningioma is an extra-axial enhancing dural mass. Metastases usually enhance and sit at the grey–white junction with disproportionate oedema.`,
    },
    {
      id: 'q5',
      question: `A 36-year-old man living with HIV, not on antiretroviral therapy, presents with fever, headache and left hemiparesis. His CD4 count is 60 cells/µL. MRI shows three ring-enhancing lesions in the basal ganglia and at the grey–white junction. What is the most appropriate initial management?`,
      options: [
        `Urgent craniotomy and excision of the largest lesion`,
        `High-dose dexamethasone and whole brain radiotherapy`,
        `Empirical anti-toxoplasma therapy with repeat imaging in about two weeks`,
        `Stereotactic biopsy before any treatment`,
        `Lumbar puncture for cytology and toxoplasma PCR`,
      ],
      correctAnswer: 2,
      explanation: `Multiple ring-enhancing lesions in the basal ganglia in a patient with a low CD4 count are most likely cerebral toxoplasmosis; standard practice is empirical anti-toxoplasma therapy and repeat imaging after about two weeks, reserving biopsy for non-response (when lymphoma becomes likely). Craniotomy is unnecessary for a treatable infection. Steroids and radiotherapy would be wrong treatment and obscure lymphoma. Lumbar puncture risks herniation with multiple masses and oedema.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old woman has 18 months of amenorrhoea and galactorrhoea and recent bitemporal visual field loss. MRI shows a 2.8 cm pituitary macroadenoma compressing the chiasm. Serum prolactin is greatly raised, more than 50 times the upper limit of normal. Cortisol and thyroid function are normal. What is the best first-line treatment?`,
      options: [
        `Cabergoline with close monitoring of visual fields and prolactin`,
        `Urgent transsphenoidal resection`,
        `Fractionated radiotherapy to the sella`,
        `Octreotide injections`,
        `Craniotomy and resection via a pterional approach`,
      ],
      correctAnswer: 0,
      explanation: `A very high prolactin with a macroadenoma indicates a prolactinoma, which is treated first with a dopamine agonist even when vision is threatened; cabergoline usually shrinks the tumour quickly and vision often improves within days to weeks. Surgery is reserved for intolerance, resistance or deterioration despite treatment. Radiotherapy is a late option. Somatostatin analogues treat GH-secreting tumours. A transcranial approach is rarely needed for pituitary adenomas.`,
    },
    {
      id: 'q7',
      question: `A 52-year-old man with a known non-functioning pituitary macroadenoma presents with sudden severe headache, vomiting, drowsiness and new right third nerve palsy. His blood pressure is 85/50 mmHg and sodium 128 mmol/L. CT shows haemorrhage within the enlarged sella. Apart from resuscitation, what is the most urgent drug treatment?`,
      options: [
        `Mannitol 1 g/kg IV`,
        `Desmopressin 1 microgram IV`,
        `Hydrocortisone 100 mg IV`,
        `Levothyroxine 100 micrograms orally`,
        `Cabergoline 0.5 mg orally`,
      ],
      correctAnswer: 2,
      explanation: `This is pituitary apoplexy with likely acute adrenal insufficiency (hypotension, hyponatraemia, drowsiness), which can be fatal; hydrocortisone 100 mg IV should be given immediately after taking blood for cortisol. Mannitol does not treat the underlying problem and may worsen hypotension. Desmopressin treats diabetes insipidus, not hyponatraemia. Thyroxine before cortisol replacement can precipitate adrenal crisis. Cabergoline is for prolactinoma, not apoplexy of a non-functioning adenoma.`,
    },
    {
      id: 'q8',
      question: `Three days after transsphenoidal removal of a non-functioning macroadenoma, a 40-year-old woman passes 5 litres of urine daily. Serum sodium is 149 mmol/L and urine osmolality 150 mOsm/kg. She is alert and drinking. What is the most likely diagnosis?`,
      options: [
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Cerebral salt wasting`,
        `Osmotic diuresis from steroid-induced hyperglycaemia`,
        `Post-obstructive diuresis`,
        `Central diabetes insipidus`,
      ],
      correctAnswer: 4,
      explanation: `Polyuria with dilute urine and rising serum sodium after pituitary surgery is central diabetes insipidus from disturbance of the posterior pituitary or stalk; it is treated with fluid balance and desmopressin. SIADH and cerebral salt wasting cause hyponatraemia, not hypernatraemia. Hyperglycaemic osmotic diuresis produces urine of higher osmolality and would show raised glucose. Post-obstructive diuresis follows relief of urinary obstruction, which is not part of this picture.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old woman presents with anosmia, apathy and inappropriate behaviour over two years. Fundoscopy shows optic atrophy in the right eye and papilloedema in the left. Which lesion is most likely?`,
      options: [
        `Left temporal glioblastoma`,
        `Right olfactory groove meningioma`,
        `Pituitary macroadenoma`,
        `Vestibular schwannoma`,
        `Pineal germinoma`,
      ],
      correctAnswer: 1,
      explanation: `Anosmia with frontal personality change and the Foster Kennedy syndrome (ipsilateral optic atrophy from direct compression and contralateral papilloedema from raised pressure) points to a subfrontal mass such as a right olfactory groove meningioma. A temporal glioblastoma would present faster with seizures and field defects. Pituitary adenomas cause bitemporal field loss without anosmia. Vestibular schwannoma causes hearing loss, and pineal tumours cause Parinaud syndrome and hydrocephalus.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman undergoes craniotomy for a convexity meningioma. The surgeon removes the tumour completely and coagulates, but does not excise, the dural attachment. Which Simpson grade describes this resection?`,
      options: [
        `Grade I`,
        `Grade III`,
        `Grade IV`,
        `Grade II`,
        `Grade V`,
      ],
      correctAnswer: 3,
      explanation: `Simpson grade II is macroscopically complete removal with coagulation of the dural attachment. Grade I requires excision of the dural attachment and any abnormal bone. Grade III is complete tumour removal without resection or coagulation of the dura. Grade IV is subtotal removal and grade V simple decompression or biopsy. Recurrence risk rises with the Simpson grade, which is why the dural attachment is managed as completely as safety allows.`,
    },
    {
      id: 'q11',
      question: `A 6-year-old boy has a six-week history of morning headache, vomiting and an unsteady, wide-based gait. He has bilateral papilloedema. MRI shows a solid, enhancing midline cerebellar mass filling the fourth ventricle, with restricted diffusion and hydrocephalus. What is the most likely diagnosis?`,
      options: [
        `Pilocytic astrocytoma`,
        `Craniopharyngioma`,
        `Medulloblastoma`,
        `Diffuse midline glioma of the pons`,
        `Vestibular schwannoma`,
      ],
      correctAnswer: 2,
      explanation: `A solid, enhancing vermian mass with restricted diffusion (reflecting high cellularity) and hydrocephalus in a young child is typical of medulloblastoma, the commonest malignant brain tumour of childhood. Pilocytic astrocytoma is usually a cerebellar hemisphere cyst with a mural nodule and does not restrict diffusion. Craniopharyngioma is suprasellar. A pontine glioma expands the pons and causes cranial nerve palsies with little early hydrocephalus. Vestibular schwannoma is rare in children outside NF2.`,
    },
    {
      id: 'q12',
      question: `After resection of a medulloblastoma in a 7-year-old girl, the team is planning staging. Which investigation is essential to determine her risk group and radiotherapy plan?`,
      options: [
        `MRI of the whole spine and lumbar CSF cytology`,
        `Bone scan`,
        `Serum alpha-fetoprotein and beta-hCG`,
        `Bone marrow aspirate`,
        `CT of the chest, abdomen and pelvis`,
      ],
      correctAnswer: 0,
      explanation: `Medulloblastoma seeds through the CSF, so staging requires MRI of the spine and lumbar CSF cytology (usually about two weeks after surgery), giving the Chang M stage that, with residual tumour and molecular group, determines risk and the craniospinal radiotherapy dose. Bone and marrow spread are rare at diagnosis. Tumour markers are used for germ cell tumours. Body CT is for searching for a primary cancer in suspected metastases.`,
    },
    {
      id: 'q13',
      question: `A 48-year-old man has progressive right-sided hearing loss and tinnitus for two years, with recent imbalance and right facial numbness. The right corneal reflex is reduced; facial movement is normal. MRI shows a 3.5 cm enhancing right cerebellopontine angle mass extending into the internal auditory meatus and compressing the brainstem. What is the most appropriate management?`,
      options: [
        `Observation with MRI in six months`,
        `Stereotactic radiosurgery`,
        `Whole brain radiotherapy`,
        `Microsurgical resection with facial nerve monitoring`,
        `Hearing aid and vestibular rehabilitation only`,
      ],
      correctAnswer: 3,
      explanation: `This is a large (Koos IV) vestibular schwannoma compressing the brainstem with trigeminal involvement. Microsurgical resection, with intraoperative facial nerve monitoring to preserve facial function, is indicated for large tumours with brainstem compression. Observation suits small tumours, often in older patients. Radiosurgery is best for small to medium tumours and may cause swelling that worsens brainstem compression in large ones. Whole brain radiotherapy has no role, and hearing aids do not treat the mass.`,
    },
    {
      id: 'q14',
      question: `A 62-year-old man with suspected glioma has a 4 cm right temporal ring-enhancing lesion. He is alert with mild headache, no seizures ever, and no signs of herniation. The registrar asks about antiseizure medication before elective resection in a week. According to current guidelines, which is the most appropriate advice?`,
      options: [
        `Start phenytoin now and continue for life`,
        `Long-term prophylaxis is not indicated in a seizure-naive patient; any perioperative use should be brief`,
        `Start carbamazepine now because it does not interact with dexamethasone`,
        `Start levetiracetam now and continue for at least five years`,
        `Start sodium valproate and lamotrigine in combination`,
      ],
      correctAnswer: 1,
      explanation: `Guidelines, including SNO and EANO guidance, do not recommend antiseizure prophylaxis for patients with brain tumours who have never had a seizure; perioperative use is at the surgeon's discretion and should be stopped soon after surgery if no seizures occur. Lifelong phenytoin is inappropriate and enzyme-inducing. Carbamazepine does interact with dexamethasone and chemotherapy. Prolonged levetiracetam without seizures has no proven benefit, and dual therapy is unjustified.`,
    },
    {
      id: 'q15',
      question: `A 57-year-old woman has a periventricular mass crossing the corpus callosum. It enhances homogeneously and shows restricted diffusion. She is alert, with mild cognitive slowing and no signs of herniation. HIV test is negative. Stereotactic biopsy is booked for two days' time. What is the most appropriate plan for corticosteroids?`,
      options: [
        `Start dexamethasone 16 mg daily immediately to reduce oedema`,
        `Start prednisolone instead of dexamethasone to avoid interference`,
        `Give dexamethasone only on the morning of biopsy`,
        `Start dexamethasone and postpone the biopsy for two weeks`,
        `Withhold corticosteroids until after the biopsy if she remains stable`,
      ],
      correctAnswer: 4,
      explanation: `The imaging strongly suggests primary CNS lymphoma. Corticosteroids are lymphocytolytic and can shrink the lesion and make the biopsy non-diagnostic, so they should be withheld until tissue is obtained, provided the patient is clinically stable. Prednisolone has the same effect, so substituting it achieves nothing. A single pre-biopsy dose still risks a false-negative result. Starting steroids and delaying biopsy is the worst combination, because the tumour may vanish before tissue is taken.`,
    },
    {
      id: 'q16',
      question: `A 50-year-old woman with a large left frontal metastasis has been on dexamethasone 4 mg every 6 hours for five weeks while awaiting radiotherapy. She now complains of difficulty climbing stairs and rising from a chair; her hip flexors are weak bilaterally but tone and reflexes are normal. What is the most likely cause?`,
      options: [
        `Spinal cord compression from metastasis`,
        `Leptomeningeal metastases`,
        `Guillain–Barré syndrome`,
        `Steroid-induced proximal myopathy`,
        `Hypokalaemic periodic paralysis`,
      ],
      correctAnswer: 3,
      explanation: `Symmetrical proximal weakness with preserved reflexes after weeks of high-dose dexamethasone is typical of steroid myopathy, which improves as the dose is tapered to the lowest effective level. Cord compression would give upper motor neurone signs, a sensory level or sphincter disturbance. Leptomeningeal disease causes radicular pain, cranial nerve palsies and reduced reflexes. Guillain–Barré produces areflexia, and periodic paralysis causes episodic, often generalised, attacks with low potassium.`,
    },
    {
      id: 'q17',
      question: `A 59-year-old man is 24 hours after resection of a right parietal glioblastoma. He was talking normally after surgery but is now drowsy (GCS 11) with a new left hemiparesis and a dilating right pupil. What is the most appropriate immediate action?`,
      options: [
        `Increase dexamethasone and review in the morning`,
        `Urgent CT of the head and preparation for return to theatre`,
        `Start levetiracetam and observe`,
        `Lumbar puncture to exclude meningitis`,
        `MRI with perfusion to look for early tumour recurrence`,
      ],
      correctAnswer: 1,
      explanation: `Deterioration after a lucid interval, with a new deficit and a dilating ipsilateral pupil, suggests a postoperative haematoma causing uncal herniation. Urgent CT, osmotherapy as a bridge, and return to theatre for evacuation are required. Steroids do not treat a haematoma. A seizure is possible but should not delay imaging. Lumbar puncture is dangerous with a mass. Tumour recurrence does not occur within 24 hours, and MRI wastes critical time.`,
    },
    {
      id: 'q18',
      question: `A 4-year-old girl has a six-month history of a slowly worsening unsteady gait and occasional morning vomiting. MRI shows a large cyst in the right cerebellar hemisphere with an enhancing mural nodule; the cyst wall does not enhance. What is the most appropriate definitive treatment?`,
      options: [
        `Complete resection of the mural nodule`,
        `Craniospinal irradiation`,
        `Aspiration of the cyst alone`,
        `Temozolomide chemotherapy`,
        `Ventriculoperitoneal shunt alone`,
      ],
      correctAnswer: 0,
      explanation: `A cerebellar cyst with an enhancing mural nodule in a child is the classic picture of pilocytic astrocytoma (CNS WHO grade 1). Complete resection of the nodule is usually curative; a non-enhancing cyst wall is not tumour and need not be removed. Craniospinal irradiation is for medulloblastoma and other seeding tumours. Cyst aspiration alone leads to reaccumulation. Temozolomide has no first-line role, and a shunt treats hydrocephalus but leaves the tumour.`,
    },
    {
      id: 'q19',
      question: `A 7-year-old boy develops over six weeks double vision, a left facial weakness, difficulty swallowing and an unsteady gait. MRI shows a diffusely expanded pons with a poorly enhancing T2-bright lesion. Which statement best describes this tumour?`,
      options: [
        `It is usually a pilocytic astrocytoma curable by resection`,
        `Radical surgical resection is the standard treatment`,
        `It is a germ cell tumour diagnosed by serum markers`,
        `It carries an excellent prognosis with chemotherapy alone`,
        `It is usually a diffuse midline glioma, H3 K27-altered, with median survival around a year or less`,
      ],
      correctAnswer: 4,
      explanation: `A short history of multiple cranial nerve palsies, long tract and cerebellar signs with a diffusely expanded pons is the typical picture of diffuse midline glioma, H3 K27-altered (formerly DIPG), CNS WHO grade 4. Radiotherapy gives temporary benefit, and median survival is around a year or less. Pilocytic astrocytomas of the brainstem are focal, not diffuse. Resection of a diffuse pontine tumour is not possible. Germ cell tumours are pineal or suprasellar, and chemotherapy has no proven survival benefit here.`,
    },
    {
      id: 'q20',
      question: `A 70-year-old woman has an incidentally discovered 1.5 cm calcified convexity meningioma on CT done after a minor fall. She has no symptoms, no oedema on imaging and no neurological signs. What is the most appropriate management?`,
      options: [
        `Craniotomy and Simpson grade I resection`,
        `Whole brain radiotherapy`,
        `Observation with interval MRI`,
        `Long-term dexamethasone`,
        `Stereotactic biopsy`,
      ],
      correctAnswer: 2,
      explanation: `Small, asymptomatic, calcified meningiomas in older patients often grow slowly or not at all, so observation with interval imaging is appropriate; treatment is reserved for growth or symptoms. Surgery exposes her to risks without benefit at present. Whole brain radiotherapy has no role for meningioma. Steroids are for symptomatic oedema, which she does not have. Biopsy is unnecessary because the imaging diagnosis is reliable and the result would not change management.`,
    },
    {
      id: 'q21',
      question: `An 8-year-old boy has a two-year history of poor growth and excessive thirst, and now headaches and bitemporal field loss. CT shows a suprasellar mass with cystic and calcified components and hydrocephalus. Which molecular alteration is most characteristic of this tumour?`,
      options: [
        `BRAF V600E mutation`,
        `IDH1 R132H mutation`,
        `H3 K27M mutation`,
        `1p/19q codeletion`,
        `CTNNB1 (beta-catenin) mutation`,
      ],
      correctAnswer: 4,
      explanation: `A cystic, calcified suprasellar mass in a child with growth failure, diabetes insipidus and visual loss is an adamantinomatous craniopharyngioma, which is driven by CTNNB1 (beta-catenin) mutations. BRAF V600E characterises the papillary craniopharyngioma of adults. IDH mutations define adult-type diffuse gliomas. H3 K27 alteration defines diffuse midline glioma, and 1p/19q codeletion defines oligodendroglioma; none fits this location and picture.`,
    },
    {
      id: 'q22',
      question: `Six weeks after completing radiotherapy with concurrent temozolomide for an MGMT-methylated glioblastoma, a 49-year-old man is clinically well, but MRI shows increased enhancement around the resection cavity. What is the most likely explanation and appropriate response?`,
      options: [
        `True progression; start bevacizumab immediately`,
        `True progression; refer for palliative care only`,
        `Pseudoprogression; continue adjuvant temozolomide and repeat MRI, using perfusion imaging if available`,
        `Radiation necrosis; stop all treatment permanently`,
        `Postoperative abscess; start intravenous antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `Increased enhancement within about three months of chemoradiotherapy in a well patient, particularly with an MGMT-methylated tumour, is frequently pseudoprogression, a treatment effect that settles. The RANO criteria advise caution in declaring progression in this window; treatment continues with repeat imaging and perfusion MRI where available. Labelling it true progression risks abandoning effective treatment. Late radiation necrosis usually occurs later, and an abscess would usually present with fever and wound problems.`,
    },
    {
      id: 'q23',
      question: `A 52-year-old woman has a 4.5 cm non-functioning pituitary macroadenoma with visual loss. Her prolactin is 65 µg/L (mildly raised). The registrar suggests that she has a prolactinoma and should receive cabergoline instead of surgery. What is the best interpretation?`,
      options: [
        `The mild hyperprolactinaemia is probably stalk effect, and a diluted prolactin assay should be checked before deciding against surgery`,
        `The prolactin level confirms a prolactinoma, and cabergoline is first-line treatment`,
        `The tumour must be a growth hormone-secreting adenoma`,
        `Prolactin is irrelevant in macroadenomas and need not be checked`,
        `Radiotherapy should be given first to reduce prolactin`,
      ],
      correctAnswer: 0,
      explanation: `A mildly raised prolactin with a large macroadenoma usually reflects stalk compression interrupting dopamine inhibition, not a prolactinoma, which would give much higher levels for this size. Because very high prolactin can paradoxically read low (the hook effect), a diluted assay should be checked; if it remains modest, transsphenoidal surgery is indicated for visual loss. Calling it a prolactinoma risks delaying decompression. Prolactin is essential, and acromegaly needs clinical features and IGF-1.`,
    },
    {
      id: 'q24',
      question: `A 5-year-old boy with a fourth ventricular tumour arrives drowsy (GCS 10) with vomiting, bradycardia and gross hydrocephalus on CT. The operating theatre is unavailable for the next six hours for a definitive posterior fossa resection. What is the most appropriate immediate step?`,
      options: [
        `Lumbar puncture to relieve pressure`,
        `High-dose dexamethasone alone and wait for theatre`,
        `Ventriculoperitoneal shunt as definitive treatment, without tumour resection`,
        `Insertion of an external ventricular drain with controlled CSF release`,
        `Hyperventilation for six hours until surgery`,
      ],
      correctAnswer: 3,
      explanation: `Acute obstructive hydrocephalus with falling consciousness and bradycardia is life-threatening. An external ventricular drain relieves pressure quickly and is the usual temporising measure until tumour resection; CSF should be released slowly to avoid upward herniation. Lumbar puncture risks tonsillar herniation. Steroids act too slowly and do not relieve hydrocephalus. A shunt without resection leaves the tumour untreated. Prolonged hyperventilation causes cerebral ischaemia and is only a brief bridge.`,
    },
    {
      id: 'q25',
      question: `A 44-year-old woman with breast cancer has a single 2 cm right cerebellar metastasis causing ataxia and mild hydrocephalus. Her systemic disease is controlled and her performance status is good. She is being treated in a centre without radiosurgery. Which statement about her management is most accurate?`,
      options: [
        `Surgery is contraindicated for posterior fossa metastases`,
        `Resection is appropriate and should be followed by radiotherapy to reduce intracranial recurrence`,
        `Whole brain radiotherapy alone gives the same survival as resection plus radiotherapy for a single metastasis`,
        `Postoperative whole brain radiotherapy has been shown to prolong overall survival`,
        `Temozolomide is the standard adjuvant therapy`,
      ],
      correctAnswer: 1,
      explanation: `A single symptomatic posterior fossa metastasis with hydrocephalus in a fit patient with controlled disease should be resected, which relieves the mass effect and hydrocephalus. Patchell's 1998 trial showed postoperative whole brain radiotherapy reduces intracranial recurrence but does not improve overall survival, so option D is wrong. Patchell's 1990 trial showed resection plus radiotherapy outperforms radiotherapy alone. Surgery is not contraindicated in the posterior fossa, and temozolomide is not standard for breast metastases.`,
    },
  ],
};

export default article;
