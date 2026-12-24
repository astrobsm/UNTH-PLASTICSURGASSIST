import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Intracranial Suppurations: Brain Abscess, Subdural Empyema and Extradural Abscess`,

  overview: `Intracranial suppuration means pus inside the skull. It is one of the few neurosurgical conditions in which a fit young person can be dead within a day or two of the first convulsion, and also one of the few in which prompt, simple treatment (a burr hole, a drained sinus, the right antibiotic in the right dose for long enough) returns the same person to full health. The difference between those two outcomes is usually decided not in the operating theatre but much earlier: by the doctor in the emergency room or the ear, nose and throat clinic who recognises that a patient with a discharging ear, a recent sinus infection, a congenital heart disease or a penetrating head wound now has a headache, fever, vomiting or a seizure, and who arranges imaging the same day.

The three classical collections are the brain abscess (pus within the brain substance), the subdural empyema (pus between the dura and the arachnoid) and the extradural or epidural abscess (pus between the dura and the bone). They share sources, organisms and principles of treatment, but they behave very differently. A subdural empyema spreads freely over the hemisphere and down the interhemispheric fissure, causes cortical venous thrombosis and kills quickly, and so it is a neurosurgical emergency. A brain abscess is walled off by a capsule and evolves over days to weeks, so there is usually time to plan, though rupture into the ventricle can turn it into a catastrophe in hours. An extradural abscess is contained by the tight attachment of the dura to the skull and is often the most indolent of the three.

In Nigeria and much of West Africa these infections remain common and present late. Chronic suppurative otitis media that has discharged for years, untreated or partially treated sinusitis, uncorrected cyanotic congenital heart disease in children, head injuries from road traffic crashes and assaults, and the immunosuppression of advanced HIV infection supply a steady stream of patients. Many have already received several courses of oral antibiotics, which mask the fever and sterilise the pus, so cultures are often negative. Computed tomography (CT) is now available in most tertiary centres, including ours, but cost, distance and power supply still delay scanning, and magnetic resonance imaging (MRI) is a luxury for many families.

This lecture builds the subject from first principles. It defines the terms and summarises what is known of the epidemiology, revises the anatomy of the meninges, sinuses and venous drainage that explains how infection reaches the brain, and describes the stages through which an abscess matures. It then covers each collection in turn: the clinical picture, the investigations and how to read them, the differential diagnosis of a ring-enhancing lesion, empirical and targeted antimicrobial therapy, the management of raised intracranial pressure and seizures, and the operative choices (aspiration, excision, burr holes and craniotomy), with source control by the ENT, maxillofacial or cardiac teams. It closes with complications, prognosis, special groups (neonates, children with cyanotic heart disease, the elderly, pregnant women and the immunocompromised) and the practical realities of managing these patients in a resource-limited setting. The core is pitched at the final MBBS examination; the detail on microbiology, imaging and operative technique is what a junior resident preparing for the WACS or NPMCN Part I examinations should know.`,

  learningObjectives: [
    `Define brain abscess, subdural empyema, extradural abscess and the related conditions (cerebritis, ventriculitis, septic venous sinus thrombosis) and classify intracranial suppurations by compartment and by source.`,
    `Explain the routes by which infection reaches the intracranial cavity, using the anatomy of the paranasal sinuses, middle ear, emissary and diploic veins and the meningeal spaces.`,
    `Describe the stages of brain abscess formation and relate them to the CT and MRI appearances and to the timing of surgery.`,
    `Recognise the clinical features of each type of collection, including the limits of the classical triad, and identify the patients in whom intracranial suppuration must be excluded urgently.`,
    `Choose and interpret investigations, explain why lumbar puncture is dangerous, and distinguish abscess from tumour, tuberculoma, toxoplasmosis and other ring-enhancing lesions.`,
    `Select empirical antimicrobial regimens by likely source, state standard doses and durations, and plan the switch to targeted therapy.`,
    `State the indications for aspiration, excision, burr holes and craniotomy, outline the steps of burr-hole aspiration, and explain why source control is part of the operation.`,
    `Anticipate and manage complications (intraventricular rupture, hydrocephalus, venous sinus thrombosis, seizures, recurrence) and adapt management for children, pregnant women, the immunocompromised and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Classification`,
      content: `The word suppuration means the formation of pus. Intracranial suppuration is therefore a collective term for any collection of pus inside the cranial cavity, whatever its position. In surgical teaching the collections are named by the compartment they occupy, because the compartment decides how the pus spreads, how fast the patient deteriorates and which operation is needed.

The skull contains, from outside in, the bone, the dura mater (closely applied to the inner table and forming the venous sinuses where its layers separate), the arachnoid mater, the subarachnoid space filled with cerebrospinal fluid (CSF), the pia mater on the surface of the brain, and the brain parenchyma with its ventricles. A collection can form in each of the potential or real spaces between these layers.`,
      subsections: [
        {
          title: `The main terms`,
          content: `- **Brain abscess (cerebral abscess)**: a focal collection of pus within the brain parenchyma, surrounded by a vascularised collagen capsule once mature. When it lies in the cerebellum it is called a cerebellar abscess.
- **Cerebritis**: the early, poorly demarcated stage of focal brain infection before a capsule forms. It is treated with antibiotics alone and is not drainable.
- **Subdural empyema (SDE)**: pus in the potential space between the inner surface of the dura and the arachnoid. Empyema is used rather than abscess because the pus lies in a pre-existing space, not in tissue it has destroyed.
- **Extradural (epidural) abscess**: pus between the inner table of the skull and the dura. Spinal epidural abscess is a separate condition and is not covered here.
- **Ventriculitis (pyocephalus)**: infection and pus within the ventricular system, most often associated with shunts or external drains, as a complication of meningitis, or after rupture of an abscess into a ventricle.
- **Septic intracranial venous thrombosis**: infected thrombus in a dural venous sinus (lateral, sigmoid, cavernous, superior sagittal) or in the cortical veins.
- **Pott's puffy tumour**: frontal bone osteomyelitis with a subperiosteal abscess producing a soft forehead swelling, usually from frontal sinusitis, and often accompanied by an extradural or subdural collection.

Meningitis is a diffuse infection of the leptomeninges and is not usually counted among the suppurations, but it may precede, accompany or follow any of them.`,
        },
        {
          title: `Classification by compartment`,
          content: `| Collection | Space | Spread | Usual tempo | Main operation |
|---|---|---|---|---|
| Extradural abscess | Between bone and dura | Limited by dural adhesion to bone | Indolent, days to weeks | Burr hole or craniectomy with removal of infected bone |
| Subdural empyema | Between dura and arachnoid | Free over hemisphere, falx and tentorium | Fulminant, hours to days | Urgent craniotomy or multiple burr holes |
| Brain abscess | Within parenchyma | Contained by capsule once mature | Subacute, days to weeks | Aspiration or excision, or antibiotics alone if small |
| Ventriculitis | Within ventricles | Throughout CSF pathways | Acute, often fatal | External ventricular drainage, intraventricular and systemic antibiotics |`,
        },
        {
          title: `Classification by source`,
          content: `Classifying by source is more useful for choosing antibiotics and for planning source control.

| Source | Mechanism | Typical site of collection |
|---|---|---|
| Contiguous (otogenic) | Spread from middle ear and mastoid | Temporal lobe, cerebellum, extradural, sigmoid sinus |
| Contiguous (sinogenic) | Spread from frontal, ethmoid or sphenoid sinus | Frontal lobe, subdural, extradural, cavernous sinus |
| Contiguous (odontogenic) | Spread from dental sepsis | Frontal or temporal lobe |
| Haematogenous | Septic emboli from distant infection | Multiple, at grey–white junction in middle cerebral artery territory |
| Post-traumatic | Penetrating injury, compound depressed fracture, retained fragments | Along the wound track |
| Postoperative | After craniotomy, shunt or drain | Operative site, subdural, ventricles |
| Cryptogenic | No source found | Any; probably haematogenous or dental |

About a fifth to a quarter of brain abscesses remain cryptogenic in modern series (about 19% in the Brouwer meta-analysis), and a careful dental and cardiac examination often explains some of them.`,
        },
      ],
    },
    {
      title: `Epidemiology`,
      content: `Intracranial suppuration is uncommon in high-income countries but remains a regular part of neurosurgical practice in sub-Saharan Africa and South Asia, where ear and sinus infections are treated late and congenital heart disease is corrected late or not at all.`,
      subsections: [
        {
          title: `Global picture`,
          content: `- Brain abscess has an estimated incidence of roughly 0.4–0.9 cases per 100,000 population per year in high-income countries, with higher rates among immunocompromised people.
- Men are affected about two to three times as often as women, and the median age in adult series is in the fourth decade, though there are peaks in childhood (cyanotic heart disease, otitis) and in later life (dental, haematogenous and postoperative infection).
- The systematic review and meta-analysis by Brouwer and colleagues, which pooled more than 9,000 patients over six decades, showed that case fatality fell from about 40% before the CT era to about 10% in the most recent decade, and that the proportion of patients making a full recovery rose to roughly 70%.
- Subdural empyema is less common than brain abscess; it is usually quoted as making up about a fifth of focal intracranial infections. It is a disease of older children, adolescents and young men, mostly from sinusitis, and the large Durban series of Nathoo and colleagues described almost 700 cases, largely in young males with sinogenic or otogenic infection.
- The pattern of sources has changed in high-income countries: otogenic abscess has declined with early antibiotic treatment of otitis, while postoperative, post-traumatic and immunosuppression-related abscesses have increased.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Published Nigerian and other West African neurosurgical series are small and hospital based, so precise incidence figures are not available. Their consistent messages, however, are worth knowing:

- Otogenic and sinogenic sources are prominent, reflecting the burden of chronic suppurative otitis media and untreated sinusitis.
- Children with uncorrected cyanotic congenital heart disease, especially tetralogy of Fallot, make up a significant share of paediatric brain abscesses.
- Presentation is late, often after weeks of symptoms and several courses of antibiotics, so patients arrive with large collections, depressed consciousness and sterile pus.
- Post-traumatic abscesses follow penetrating injuries, including gunshot and machete wounds and compound depressed fractures that were closed without proper debridement.
- Advanced HIV infection adds cerebral toxoplasmosis and tuberculous lesions to the differential diagnosis.

In our own practice the commonest scenario is still the teenager or young adult with a long history of a discharging ear who now has headache and vomiting, and the adolescent with a recent sinus infection who develops fever, seizures and hemiparesis.`,
        },
        {
          title: `Risk factors`,
          content: `| Group | Risk factor |
|---|---|
| Contiguous infection | Chronic suppurative otitis media (especially with cholesteatoma), mastoiditis, frontal and ethmoid sinusitis, dental abscess |
| Cardiopulmonary | Cyanotic congenital heart disease, pulmonary arteriovenous malformations (including hereditary haemorrhagic telangiectasia), infective endocarditis, lung abscess, bronchiectasis, empyema thoracis |
| Trauma and surgery | Penetrating head injury, compound depressed fracture, CSF leak, craniotomy, shunts and external drains |
| Immunosuppression | HIV infection, transplantation, chemotherapy, long-term steroids, diabetes mellitus |
| Other | Intravenous drug use, sickle cell disease (through infarction and infection), malnutrition |`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Pathophysiology`,
      content: `Every route by which pus enters the skull can be traced on the anatomy of the head. Understanding these pathways tells you where to look for the collection when you know the source, and where to look for the source when you have found the collection.`,
      subsections: [
        {
          title: `Pathways of contiguous spread`,
          content: `- **Direct extension through bone**: erosion of the tegmen tympani or tegmen antri carries middle ear infection to the middle cranial fossa and temporal lobe; erosion of Trautmann's triangle and the sinus plate carries mastoid infection to the posterior fossa, sigmoid sinus and cerebellum. The thin posterior wall of the frontal sinus is the route to the frontal extradural and subdural spaces.
- **Retrograde thrombophlebitis**: the veins of the face, sinuses, diploe and scalp have no valves and communicate with the dural sinuses through emissary and diploic veins. Infected thrombus can propagate along these veins into the subdural space and the brain without any visible bone defect. This is why subdural empyema often lies some distance from the infected sinus, and why sinogenic abscesses can form in the frontal lobe beneath intact bone.
- **Osteomyelitis**: infection of the frontal bone (Pott's puffy tumour) or the temporal bone produces extradural pus and may extend deeper.
- **Neural and perivascular routes**: the olfactory and other perineural pathways explain some ethmoid and sphenoid infections reaching the frontal lobe and cavernous sinus.

The location predicts the source. Otogenic abscesses lie in the temporal lobe or the cerebellum, sinogenic and dental abscesses in the frontal lobe, and haematogenous abscesses are often multiple and sit at the grey–white matter junction in the territory of the middle cerebral artery, where blood flow is high and the capillary bed changes calibre.`,
        },
        {
          title: `Haematogenous spread and right-to-left shunts`,
          content: `Normally the lungs filter bacteria and small emboli from the venous blood. In cyanotic congenital heart disease (tetralogy of Fallot, transposition, single ventricle) and in pulmonary arteriovenous malformations, venous blood bypasses this filter and reaches the brain directly. Chronic hypoxaemia and secondary polycythaemia raise blood viscosity and produce small areas of infarction, which provide a low-oxygen nidus where bacteria can establish themselves. Brain abscess is rare in such children before the age of two years, probably because the brain needs time to accumulate these microinfarcts.

Infective endocarditis produces septic emboli that more often cause infarcts, mycotic aneurysms and meningitis than true abscesses, but abscess does occur, especially with Staphylococcus aureus.`,
        },
        {
          title: `Stages of brain abscess formation`,
          content: `Experimental work by Britt, Enzmann and colleagues in the early 1980s, chiefly in a canine model, described four stages that correlate well with imaging in humans. Timings are approximate and are slower with less virulent organisms, in the immunocompromised and in patients given steroids or partial antibiotic treatment.

| Stage | Approximate timing | Pathology | CT appearance |
|---|---|---|---|
| Early cerebritis | Days 1–3 | Perivascular inflammation, oedema, necrotic centre begins | Ill-defined low density, patchy or no enhancement |
| Late cerebritis | Days 4–9 | Necrotic centre enlarges, fibroblasts appear at the margin | Ring of enhancement that fills in on delayed images |
| Early capsule | Days 10–13 | Collagen capsule forms, thinner on the ventricular side | Well-defined ring, central low density |
| Late capsule | Day 14 onwards | Thick collagen capsule, gliosis around it, oedema settles | Thick smooth ring, may be multiloculated with daughter abscesses |

Two features of the capsule matter clinically. First, the capsule is thinner on its medial (ventricular) side because the white matter there is less well vascularised, so abscesses tend to expand and rupture towards the ventricle. Second, a well-formed capsule allows aspiration without spilling pus into the surrounding brain, which is one reason surgery is easier and safer after the cerebritis stage.`,
        },
        {
          title: `Raised intracranial pressure and herniation`,
          content: `The Monro–Kellie doctrine states that the volume of the brain, blood and CSF within the rigid skull is fixed, so an expanding mass is first compensated by displacement of CSF and venous blood and then, once compensation is exhausted, causes a steep rise in intracranial pressure (ICP). In abscess the mass is the pus plus the surrounding vasogenic oedema, which is often larger than the cavity itself. In subdural empyema the collection may be thin, but the underlying cortical venous thrombosis, infarction and swelling of the hemisphere cause far more mass effect than its thickness suggests.

Rising ICP reduces cerebral perfusion pressure (mean arterial pressure minus ICP) and eventually displaces the brain: the uncus herniates through the tentorial hiatus, compressing the third nerve and midbrain (ipsilateral fixed dilated pupil, contralateral hemiparesis, falling consciousness), or the cerebellar tonsils herniate through the foramen magnum with respiratory arrest. A posterior fossa abscess is particularly dangerous because the space is small and it obstructs the fourth ventricle, causing acute hydrocephalus. Lumbar puncture in these patients removes the pressure support from below and can precipitate fatal coning.`,
        },
      ],
    },
    {
      title: `Microbiology`,
      content: `The organisms reflect the source. Brain abscesses and empyemas from contiguous infection are often polymicrobial and include anaerobes, which are easily missed if specimens are not sent anaerobically and promptly. In modern series streptococci (especially the Streptococcus anginosus or milleri group) account for roughly a third of isolates and staphylococci for about a fifth, with anaerobes, Gram-negative bacilli and mixed growth making up most of the rest. In many African series a large proportion of cultures are sterile because of prior antibiotics.`,
      subsections: [
        {
          title: `Organisms by source`,
          content: `| Source | Usual organisms |
|---|---|
| Otogenic (otitis, mastoiditis) | Streptococci, Bacteroides and other anaerobes, Proteus, Pseudomonas and other Enterobacterales |
| Sinogenic and dental | Streptococcus anginosus group, anaerobes (Fusobacterium, Prevotella, Bacteroides), Haemophilus |
| Cyanotic heart disease, endocarditis | Viridans and microaerophilic streptococci, Staphylococcus aureus, Haemophilus (HACEK) |
| Lung abscess, bronchiectasis | Streptococci, anaerobes, Nocardia, Actinomyces |
| Penetrating trauma | Staphylococcus aureus, Enterobacterales, Clostridium |
| Postoperative or shunt related | Staphylococcus aureus (including MRSA), coagulase-negative staphylococci, Pseudomonas, Enterobacterales |
| Neonates | Citrobacter koseri, Proteus, Serratia, Group B streptococcus |
| HIV and other immunosuppression | Toxoplasma gondii, Mycobacterium tuberculosis, Nocardia, Listeria, Cryptococcus, Aspergillus and other fungi |`,
        },
        {
          title: `Organisms worth special attention`,
          content: `- **Streptococcus anginosus group**: commensals of the mouth and gut with a particular tendency to form abscesses; a blood culture growing one of them in a patient with headache should prompt brain imaging.
- **Anaerobes**: present in up to a third or more of otogenic and sinogenic collections; metronidazole is essential in empirical regimens for these sources.
- **Staphylococcus aureus**: dominant after trauma and surgery and in haematogenous abscess from endocarditis; consider MRSA where local prevalence or prior hospital stay make it likely.
- **Mycobacterium tuberculosis**: tuberculoma and the rarer tuberculous abscess are important in Nigeria, with or without HIV infection. Tuberculous abscess contains pus with bacilli; tuberculoma is a granuloma with caseation.
- **Toxoplasma gondii**: the commonest cause of multiple ring-enhancing lesions in advanced HIV infection; treated medically and often diagnosed by response to empirical therapy.
- **Nocardia**: causes abscesses in the immunosuppressed, often with lung lesions; needs prolonged co-trimoxazole and is easily overlooked unless the laboratory is warned.`,
        },
        {
          title: `Getting a useful specimen`,
          content: `Because the choice and duration of antibiotics rests on the organism, every effort should be made to obtain pus. Practical rules:

1. Take blood cultures (at least two sets) before antibiotics whenever this will not delay treatment in a deteriorating patient.
2. Send aspirated pus in a sterile container, and inoculate an anaerobic bottle or transport medium at the bedside or in theatre.
3. Ask for Gram stain, aerobic and anaerobic culture, Ziehl–Neelsen stain and mycobacterial culture (and GeneXpert where available), fungal stains and culture in the immunocompromised.
4. Send a portion of the capsule or wall for histology when tumour, tuberculosis or fungal infection is possible.
5. Where cultures are sterile and resources allow, 16S ribosomal RNA polymerase chain reaction (PCR) on pus can identify organisms, often revealing more anaerobes than culture does.
6. Culture pus from the source (ear, sinus, dental abscess) as well, since it often grows the same organisms.`,
        },
      ],
    },
    {
      title: `Brain Abscess: Clinical Features`,
      content: `The clinical picture is that of an expanding intracranial mass with or without features of infection. The key teaching point is that the classical triad of headache, fever and focal neurological deficit is present in only about a fifth of patients. In the Brouwer meta-analysis headache occurred in about 70%, fever in about half and a focal deficit in about half. Fever is often absent in patients with a mature capsule and in those already given antibiotics, so its absence should never be used to exclude an abscess.`,
      subsections: [
        {
          title: `Symptoms and signs`,
          content: `- **Headache**: the commonest symptom, often localised to the side of the abscess, progressive and worse in the morning or on straining.
- **Features of raised ICP**: vomiting, drowsiness, papilloedema (in roughly a third of patients in pooled series, more often in long-standing lesions), bradycardia with hypertension late.
- **Altered consciousness**: from confusion to coma; the level of consciousness at presentation is the strongest clinical predictor of outcome.
- **Seizures**: focal or generalised, in about a quarter to a third of patients at presentation; more common with frontal and temporal abscesses.
- **Focal signs by location**: hemiparesis, dysphasia (dominant temporal or frontal), contralateral upper quadrantanopia (temporal), personality change and apathy (frontal), ataxia, nystagmus and incoordination on the side of the lesion (cerebellar).
- **Neck stiffness**: in about a third, from associated meningitis or impending tonsillar herniation; it is not reassuring.
- **Evidence of a source**: discharging ear, mastoid tenderness, sinus tenderness, dental sepsis, clubbing and cyanosis, cardiac murmur, a healed scalp wound.

A sudden worsening of headache with new meningism and rapid fall in consciousness suggests rupture into the ventricle, a grave event.`,
        },
        {
          title: `Features by location`,
          content: `| Location | Common source | Particular features |
|---|---|---|
| Frontal lobe | Frontal and ethmoid sinusitis, dental, haematogenous | Headache, personality change, apathy, seizures, contralateral weakness, expressive dysphasia if dominant |
| Temporal lobe | Otitis media, mastoiditis | Headache, receptive dysphasia, upper quadrantanopia, seizures; may coexist with sigmoid sinus thrombosis |
| Cerebellum | Mastoiditis | Occipital headache, vomiting, ipsilateral ataxia and nystagmus, early hydrocephalus, rapid deterioration |
| Parietal lobe and grey–white junction | Haematogenous, cyanotic heart disease | Sensory and motor deficits, often multiple lesions |
| Brainstem and thalamus | Haematogenous | Cranial nerve palsies, long tract signs; surgically difficult |`,
        },
        {
          title: `Who must be scanned today`,
          content: `Suspect intracranial suppuration and arrange urgent contrast CT in:

- Any patient with chronic or acute otitis media or sinusitis who develops severe or persistent headache, vomiting, drowsiness, seizures or focal signs.
- A child with cyanotic heart disease and new headache, vomiting, irritability, seizures or weakness, whether or not febrile.
- Any patient with a recent penetrating head wound or compound fracture who becomes febrile or neurologically worse.
- Any patient with a first seizure and fever, or a first seizure and an obvious source of sepsis.
- A patient with an apparent meningitis who has focal signs, papilloedema or a depressed level of consciousness (scan before lumbar puncture).
- A person living with HIV who has headache, focal signs or seizures.`,
        },
      ],
    },
    {
      title: `Subdural Empyema`,
      content: `Subdural empyema is the most dangerous of the intracranial suppurations. Because the subdural space has no internal barriers apart from the falx, tentorium and the attachments at the skull base, pus spreads rapidly over the convexity, into the interhemispheric fissure and under the temporal and occipital lobes. Thrombophlebitis of the bridging and cortical veins causes venous infarction and severe hemispheric swelling, and the patient can progress from headache to coma in a day or two.`,
      subsections: [
        {
          title: `Who gets it and why`,
          content: `- The typical patient is an adolescent or young man with frontal or ethmoid sinusitis. The frontal sinus develops and becomes most vascular in adolescence, and its diploic venous connections are richest at this age, which probably explains the age distribution.
- Other sources are otitis media and mastoiditis, infection after craniotomy, infected chronic subdural haematomas in the elderly, and, in infants, infection of a subdural effusion complicating meningitis.
- Most collections are supratentorial and over the convexity; a significant proportion extend into the interhemispheric fissure, and a few are infratentorial (posterior fossa SDE, usually otogenic, which is particularly lethal).`,
        },
        {
          title: `Clinical picture`,
          content: `- A preceding sinus or ear infection, often with a period of apparent improvement on oral antibiotics.
- Severe headache, high fever and vomiting, with marked meningism.
- Rapid deterioration in consciousness.
- Focal seizures, often frequent and difficult to control, and progressive contralateral hemiparesis; an interhemispheric collection classically produces weakness of the contralateral leg more than the arm (falx syndrome).
- Signs of the source: periorbital oedema, forehead swelling (Pott's puffy tumour), purulent nasal discharge, ear discharge.

The combination of sinusitis, fever, meningism and focal neurological signs in a teenager is subdural empyema until proved otherwise.`,
        },
        {
          title: `Imaging pitfalls`,
          content: `A subdural empyema can be thin, and on CT it appears as a crescentic or lentiform hypodense collection with an enhancing inner margin, often with disproportionate swelling of the underlying hemisphere. Early in the illness the CT may look nearly normal, especially without contrast or on an older scanner, and a thin interhemispheric collection is easily missed. MRI is far more sensitive: the pus is bright on diffusion-weighted imaging (DWI) with low apparent diffusion coefficient (ADC), which distinguishes it from a sterile effusion or chronic subdural haematoma.

If the clinical picture strongly suggests SDE and the CT is unconvincing, repeat the CT with contrast or obtain an MRI within hours rather than days. Do not perform a lumbar puncture; it adds nothing and can be fatal.`,
        },
      ],
    },
    {
      title: `Extradural Abscess and Associated Suppurations`,
      content: `The remaining suppurations are often found together with a brain abscess or subdural empyema and must be actively sought on imaging and at operation.`,
      subsections: [
        {
          title: `Extradural abscess`,
          content: `Extradural pus collects between the skull and the dura, usually adjacent to an infected frontal sinus, mastoid or a craniotomy flap. Because the dura is firmly adherent to bone, especially at the sutures, the collection spreads slowly and rarely becomes large, and the dura acts as a barrier to deeper spread for a time.

- Symptoms are often modest: local headache, fever, tenderness or swelling over the site, and discharge from a wound or sinus. Neurological signs are uncommon unless the collection is large or there is a deeper collection.
- On CT it is a lentiform (biconvex) hypodense collection with an enhancing dural margin, which, unlike subdural pus, can cross the midline (by stripping the dura and the superior sagittal sinus from the bone) but is usually limited by suture lines, where the dura is most firmly attached. Subdural pus does the opposite: it crosses sutures freely but is held back at the midline by the falx.
- Treatment is drainage through burr holes or a craniectomy with removal of infected bone (often a bone flap after craniotomy), plus treatment of the source and a prolonged course of antibiotics because of the associated osteomyelitis.`,
        },
        {
          title: `Pott's puffy tumour`,
          content: `Described by Percivall Pott in the eighteenth century, this is a subperiosteal abscess of the frontal bone with osteomyelitis, presenting as a tender, fluctuant swelling of the forehead in a child or adolescent with frontal sinusitis. Its importance is that it is frequently accompanied by an extradural abscess, subdural empyema or frontal brain abscess, so every patient needs contrast CT of the head and sinuses, not just of the forehead. Management combines drainage of the subperiosteal pus, debridement of necrotic bone, drainage of the frontal sinus (open or endoscopic), neurosurgical drainage of any intracranial collection, and six weeks or more of antibiotics.`,
        },
        {
          title: `Septic venous sinus thrombosis`,
          content: `- **Lateral and sigmoid sinus thrombosis** complicates mastoiditis: spiking (picket-fence) fever, rigors, headache, papilloedema, tenderness and oedema over the mastoid emissary vein (Griesinger's sign), and sometimes raised ICP without a mass (otitic hydrocephalus). It may coexist with a cerebellar or temporal abscess.
- **Cavernous sinus thrombosis** follows infection of the central face, sphenoid or ethmoid sinuses: proptosis, chemosis, ptosis and ophthalmoplegia (third, fourth and sixth nerves), reduced sensation in the ophthalmic division of the trigeminal nerve, often becoming bilateral through the intercavernous sinuses. It is usually staphylococcal.
- **Superior sagittal sinus and cortical vein thrombosis** complicates subdural empyema and meningitis, producing venous infarction, haemorrhage, seizures and bilateral leg weakness.

Treatment is high-dose antibiotics and drainage of the source (mastoidectomy, sinus surgery). Anticoagulation for septic sinus thrombosis is controversial: it is used by many for cavernous sinus thrombosis and extensive thrombosis, but practice varies and the decision should be made by a senior with neurosurgical input, especially if there is an abscess or haemorrhage.`,
        },
        {
          title: `Ventriculitis`,
          content: `Rupture of a brain abscess into a ventricle releases pus into the CSF, producing ventriculitis with sudden headache, meningism, high fever and deep coma. On imaging there is layering debris in the occipital horns, enhancement of the ependyma and often hydrocephalus. Mortality has been reported as very high in older series. Management includes external ventricular drainage, high-dose systemic antibiotics (sometimes supplemented with intraventricular antibiotics under specialist advice), drainage of the residual abscess and, later, shunting if hydrocephalus persists. The best treatment is prevention: drain deep periventricular abscesses before they rupture.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations have three aims: to confirm and localise the collection, to identify the organism, and to identify and assess the source. Imaging comes first; do not delay it for blood results.`,
      subsections: [
        {
          title: `Imaging`,
          content: `- **CT with intravenous contrast** is the workhorse investigation. A mature abscess appears as a round, low-density lesion with a thin, smooth, uniformly enhancing ring and surrounding oedema; the ring is classically thinnest on its medial side. Look also for multiple lesions, daughter abscesses, midline shift, effacement of cisterns, hydrocephalus, ventricular debris, subdural and extradural collections, and on bone windows the state of the sinuses, mastoids and skull.
- **MRI** is more sensitive, especially for cerebritis, small and posterior fossa lesions and subdural empyema. The pus restricts diffusion (bright on DWI, dark on the ADC map), which distinguishes abscess from necrotic tumour in most cases. A low-signal rim on T2-weighted images and, where available, raised amino acid peaks (such as valine, leucine and isoleucine) with lactate on MR spectroscopy add confidence.
- **Imaging of the source**: CT of the paranasal sinuses and temporal bones (often obtained with the head scan), dental panoramic radiograph, chest radiograph and, where indicated, chest CT.
- **Echocardiography**: in suspected endocarditis, in congenital heart disease and in multiple or cryptogenic abscesses; a bubble study can show a right-to-left shunt.
- **Follow-up imaging**: repeat CT or MRI after drainage, if the patient deteriorates or fails to improve, and at intervals (commonly every one to two weeks during therapy, then at the end of treatment). Enhancement can persist for months after cure and does not by itself mean treatment has failed.`,
        },
        {
          title: `Laboratory tests`,
          content: `- **Full blood count**: leucocytosis is present in roughly half to 60% of patients; a normal white cell count does not exclude abscess. Raised haematocrit in cyanotic heart disease.
- **C-reactive protein and erythrocyte sedimentation rate**: usually raised; useful to follow response, though a normal CRP does not exclude an encapsulated abscess.
- **Blood cultures**: positive in roughly a quarter of patients, more often in haematogenous abscess; take them before antibiotics.
- **Pus**: Gram stain, aerobic and anaerobic culture, acid-fast stain and mycobacterial testing, fungal studies, histology of the wall.
- **HIV test**: in every adult with intracranial suppuration; CD4 count and toxoplasma serology if positive.
- **Blood glucose, electrolytes, renal and liver function**: baseline for drugs, hyponatraemia is common.
- **Clotting profile and group and save**: before surgery.
- **Ear swab, nasal and sinus pus, dental pus**: culture the source.`,
        },
        {
          title: `Why lumbar puncture is contraindicated`,
          content: `Lumbar puncture (LP) is contraindicated when a brain abscess or subdural empyema is suspected or proven. It removes CSF from below a space-occupying lesion, creating a pressure gradient that can drive transtentorial or tonsillar herniation; deterioration after LP has been reported in a substantial minority of patients in older series. In addition, CSF findings are non-specific (raised protein, modest pleocytosis) and the culture is usually negative unless there is meningitis or ventricular rupture. If meningitis is suspected and LP is needed, scan first; if imaging shows a mass, do not perform the LP and treat empirically.`,
        },
        {
          title: `Differential diagnosis of a ring lesion`,
          content: `| Diagnosis | Clues |
|---|---|
| Pyogenic abscess | Source present, thin smooth ring thinner medially, central DWI restriction, daughter lesions |
| High-grade glioma | Older patient, thick irregular nodular ring, central necrosis without DWI restriction, infiltrative oedema, often crossing the corpus callosum |
| Metastasis | Known primary, multiple lesions at grey–white junction, oedema out of proportion, irregular ring |
| Tuberculoma or tuberculous abscess | Tuberculosis elsewhere, HIV, basal meningeal enhancement, target sign, conglomerate lesions |
| Cerebral toxoplasmosis | Advanced HIV (CD4 below 100 cells per microlitre), multiple lesions in basal ganglia and grey–white junction, eccentric target sign, response to therapy in 10–14 days |
| Neurocysticercosis | Small cyst with eccentric scolex, calcified lesions elsewhere, household tapeworm carrier or pig-rearing area |
| Primary CNS lymphoma | HIV, periventricular location, homogeneous enhancement in the immunocompetent, ring in HIV |
| Resolving haematoma or infarct | History of stroke or trauma, ring forms after 1–6 weeks |
| Tumefactive demyelination | Young adult, incomplete (open) ring facing the cortex |

When imaging cannot separate abscess from tumour, a stereotactic or freehand aspiration both diagnoses and treats an abscess, and a biopsy of the wall diagnoses a tumour.`,
        },
      ],
    },
    {
      title: `Medical Management`,
      content: `Medical management begins the moment the diagnosis is suspected. It has four components: resuscitation and protection of the brain, antimicrobial therapy, control of seizures, and supportive care. Antibiotics are usually started after blood cultures and, where surgery will happen within a few hours in a stable patient, some surgeons prefer to aspirate first to improve the culture yield. In a patient who is deteriorating, febrile and septic, or who has subdural empyema, antibiotics must not be withheld to wait for theatre.`,
      subsections: [
        {
          title: `Initial resuscitation`,
          content: `1. Assess airway, breathing and circulation; intubate if the Glasgow Coma Scale (GCS) score is 8 or less, the airway is at risk, or seizures cannot be controlled.
2. Nurse with the head up at about 30 degrees, keep the neck straight, avoid hypotension, hypoxia, hypercapnia and fever.
3. Record GCS and pupils hourly; deterioration is an indication for urgent rescanning or surgery.
4. Take blood cultures and baseline bloods, then start empirical antibiotics.
5. Treat seizures promptly and correct hyponatraemia and hypoglycaemia.
6. Inform the neurosurgeon and the team responsible for the source (ENT, maxillofacial, cardiology) on the day of admission.`,
        },
        {
          title: `Empirical antibiotic regimens`,
          content: `Regimens must penetrate the brain and pus and cover the likely organisms. Third-generation cephalosporins plus metronidazole remain the standard empirical choice for community-acquired abscess and empyema. The following adult doses are those commonly used in CNS infection; local guidelines and antibiograms differ and should be followed.

| Situation | Empirical regimen (adult) |
|---|---|
| Community-acquired, otogenic, sinogenic, dental or cryptogenic | Ceftriaxone 2 g IV 12-hourly (or cefotaxime 2 g IV 4–6-hourly) plus metronidazole 500 mg IV 8-hourly |
| Post-traumatic or postoperative | Add vancomycin 15–20 mg/kg IV 8–12-hourly (guided by levels) for staphylococci including MRSA; consider meropenem 2 g IV 8-hourly in place of ceftriaxone if Pseudomonas or resistant Gram-negatives are likely |
| Otogenic with chronic otitis and suspected Pseudomonas | Ceftazidime or cefepime 2 g IV 8-hourly, or meropenem, plus metronidazole |
| Endocarditis or haematogenous staphylococcal | Ceftriaxone plus vancomycin, adjusted when cultures return |
| Advanced HIV with multiple lesions | Treat toxoplasmosis empirically and add bacterial cover if there is a source or the picture is unclear |
| Immunosuppressed (transplant, chemotherapy) | Broad bacterial cover plus consider co-trimoxazole for Nocardia and antifungal therapy after specialist advice |

Paediatric doses commonly used are ceftriaxone 50 mg/kg IV 12-hourly (maximum 2 g per dose) and metronidazole 7.5 mg/kg IV 8-hourly, adjusted for age, weight and renal function. Penicillin-allergic patients may receive meropenem (with caution in true anaphylaxis) or, where available, other agents chosen with microbiological advice. Aminoglycosides and first-generation cephalosporins penetrate poorly and should not be relied on.`,
        },
        {
          title: `Targeted therapy and duration`,
          content: `- Narrow the regimen when culture results are available, but keep anaerobic cover in contiguous infections even if anaerobes are not grown, because they are often missed by culture.
- Traditional teaching is intravenous therapy for 6–8 weeks for a brain abscess. The 2024 European Society of Clinical Microbiology and Infectious Diseases (ESCMID) guideline suggests a total of about 6 weeks for drained abscesses, with longer courses for undrained or multiple lesions, and accepts an early switch to oral therapy (after about 2 weeks of intravenous treatment) in selected stable patients with susceptible organisms and oral drugs that reach the brain well. Practice varies between centres, and many in low-resource settings use a period of intravenous therapy followed by high-dose oral agents such as amoxicillin, metronidazole, ciprofloxacin, co-trimoxazole or linezolid according to sensitivity.
- Subdural empyema and extradural abscess with osteomyelitis are generally treated for at least 3–6 weeks after drainage, guided by clinical and radiological response.
- Stop treatment only when the patient is well, inflammatory markers have settled, and imaging shows resolution or a stable small residual enhancing area. Late recurrence is uncommon but does occur, so follow-up imaging after stopping is wise.`,
        },
        {
          title: `Antibiotics alone: who qualifies`,
          content: `Medical therapy without drainage is reasonable for:

- Abscesses in the cerebritis stage.
- Small abscesses, traditionally defined as less than about 2.5 cm in diameter (some units use 3 cm), in patients who are neurologically well. Note that the 2024 ESCMID guideline places more weight on obtaining pus: it favours aspiration or excision whenever this is feasible and safe, so that a microbiological diagnosis guides treatment, and reserves antibiotics alone mainly for very small, multiple or inaccessible lesions or when an organism is already known.
- Multiple small abscesses, deep abscesses in eloquent or inaccessible sites (brainstem, thalamus) where surgery carries high risk, and patients unfit for surgery.
- Cerebral toxoplasmosis in HIV.

Even then, try to identify the organism (blood cultures, pus from the source) and image the brain every one to two weeks. Drain if the abscess enlarges, the patient deteriorates or fails to improve after about 1–2 weeks, or there is mass effect. A large abscess treated with antibiotics alone carries a high risk of failure and of intraventricular rupture.`,
        },
        {
          title: `Steroids, seizures and raised ICP`,
          content: `- **Corticosteroids**: dexamethasone reduces vasogenic oedema and can be life-saving where there is severe mass effect or impending herniation, but it also reduces antibiotic penetration and capsule formation and may mask the response to therapy. It is therefore used only for significant oedema or deterioration, commonly 8–10 mg IV as a loading dose then 4 mg 6-hourly, and tapered over days once the mass effect is controlled. The ESCMID guideline supports adjunctive steroids in patients with severe oedema and herniation risk. In suspected primary CNS lymphoma, avoid steroids before biopsy when possible.
- **Seizures**: treat seizures with benzodiazepines then a loading dose of an antiseizure drug. Levetiracetam (for example 1–3 g daily in adults in two divided doses, after a loading dose in status) is now preferred in many centres because it has few interactions; phenytoin (15–20 mg/kg IV loading dose at a controlled rate with cardiac monitoring) remains widely used where levetiracetam is unavailable. Prophylactic antiseizure drugs are commonly given in subdural empyema and supratentorial abscess because the risk is high, though evidence for prophylaxis is limited and guidelines differ. Continue for at least several months and review with EEG and imaging before stopping.
- **Raised ICP**: osmotherapy with mannitol 0.25–1 g/kg IV over 15–30 minutes, or hypertonic saline, buys time for surgery but does not replace it. A patient who needs repeated osmotherapy needs drainage. Acute hydrocephalus from a posterior fossa abscess may need an external ventricular drain or urgent evacuation of the abscess.`,
        },
      ],
    },
    {
      title: `Surgical Management`,
      content: `Surgery for intracranial suppuration has three goals: to obtain pus for diagnosis, to reduce the mass and the risk of rupture, and to remove the source. The type of operation depends on the compartment, the size, depth and stage of the lesion, and the state of the patient.`,
      subsections: [
        {
          title: `Indications for drainage`,
          content: `| Collection | Indications for surgery |
|---|---|
| Brain abscess | Diameter above about 2.5 cm; significant mass effect or midline shift; depressed consciousness; deep periventricular abscess threatening rupture; posterior fossa abscess with hydrocephalus; uncertain diagnosis; failure to respond to antibiotics; need for a specimen |
| Subdural empyema | Almost always, and urgently; only very small collections in fully alert patients with prompt access to MRI and close observation are treated with antibiotics alone, and even then with a low threshold to operate |
| Extradural abscess | Most collections, together with removal of infected bone and source control |
| Ventriculitis or ventricular rupture | External ventricular drainage plus drainage of the residual abscess |`,
        },
        {
          title: `Aspiration versus excision`,
          content: `| Feature | Burr-hole aspiration | Excision by craniotomy |
|---|---|---|
| Anaesthesia and time | Short; can be done under local anaesthesia in a sick patient | General anaesthesia, longer operation |
| Suitable lesions | Most abscesses, including deep, eloquent and multiple lesions | Superficial, multiloculated or thick-walled abscesses; cerebellar abscesses (in many units); abscesses with a foreign body |
| Recurrence and need for repeat surgery | Higher; repeat aspiration needed in a significant minority | Lower; capsule removed |
| Neurological risk | Low | Higher in eloquent areas |
| Special uses | Diagnosis and treatment together; image-guided or stereotactic access | Post-traumatic abscess with bone or metal fragments; fungal abscess; abscess in a resolving tumour; failed repeated aspirations |

Aspiration has become the first-line operation in most centres because outcomes are similar and it is less invasive. Excision is chosen for the indications in the table. In large series such as that of Nathoo and colleagues both approaches were used, with excision favoured for selected lesions.`,
        },
        {
          title: `Burr-hole aspiration step by step`,
          content: `1. Confirm the diagnosis and side on the scan, consent the patient or family, cross-match blood if needed and give antibiotics if not already started (some surgeons delay the first dose until pus is obtained in a stable patient).
2. Position the patient so that the burr hole lies at the highest point over the abscess, choosing an entry point that avoids eloquent cortex, the motor strip, the Sylvian fissure and the venous sinuses; plan the shortest safe trajectory, using frameless navigation, a stereotactic frame or ultrasound where available, or careful measurement from the CT landmarks where not.
3. Shave, prepare and drape; make a short linear incision and place a burr hole.
4. Coagulate and open the dura in a cruciate manner; coagulate the pial surface.
5. Pass a blunt brain cannula (such as a Cone or Dandy cannula) along the planned trajectory; a change in resistance is felt as the capsule is entered.
6. Aspirate gently with a syringe, without force; send the first pus for Gram stain and aerobic and anaerobic culture, acid-fast and fungal studies.
7. Aspirate as much pus as comes freely; gentle irrigation with saline may help, but do not pressurise the cavity. Some surgeons leave a catheter in the cavity for repeat aspiration; others avoid this because of infection and haemorrhage risk.
8. Close the wound in layers. Scan within 24–48 hours or immediately if the patient deteriorates, and repeat aspiration if the cavity reaccumulates with mass effect.

Ultrasound through the burr hole is a valuable and inexpensive tool in centres without navigation, as it shows the abscess cavity and its collapse during aspiration.`,
        },
        {
          title: `Operations for subdural empyema`,
          content: `- **Craniotomy** gives wide exposure, allows complete evacuation of loculated and interhemispheric pus, irrigation of the subdural space and inspection of the cortex. Comparative series, including the large Durban experience, found lower mortality and fewer re-operations with craniotomy than with burr holes, and many surgeons now prefer it for most convexity and interhemispheric empyemas.
- **Multiple burr holes** with irrigation are quicker and suitable for very sick patients, infants (where the anterior fontanelle can also be tapped), early thin collections and in centres without the resources for craniotomy, but reaccumulation is more frequent.
- The bone flap may be replaced unless it is infected (for example with associated osteomyelitis), in which case it is discarded and a cranioplasty performed months later.
- Drains are sometimes left in the subdural space, though practice varies.
- The source, typically the frontal sinus, should be drained at the same anaesthetic or very soon afterwards by the ENT surgeons (endoscopic sinus surgery, external frontoethmoidectomy, or trephination), because a persistent source is a common cause of recurrence.`,
        },
        {
          title: `Source control`,
          content: `A drained abscess or empyema will recur if the source is left. Source control is therefore part of the operation, not an afterthought:

- **Otogenic**: mastoidectomy (cortical, modified radical or radical, depending on the extent of disease and the presence of cholesteatoma) by the ENT surgeon, usually after the intracranial collection has been dealt with or under the same anaesthetic when the patient is stable. Delay in otological surgery increases the risk of recurrence.
- **Sinogenic**: drainage of the frontal, ethmoid or sphenoid sinus; removal of infected bone in Pott's puffy tumour.
- **Dental**: extraction or drainage of the infected tooth.
- **Cardiac**: treat endocarditis, and plan corrective or palliative surgery for cyanotic congenital heart disease once the infection is controlled.
- **Pulmonary**: drain empyema thoracis or lung abscess; refer pulmonary arteriovenous malformations for embolisation.
- **Post-traumatic**: debride the wound, remove retained bone and foreign bodies, repair dural defects and CSF leaks.`,
        },
      ],
    },
    {
      title: `Special Situations and Organisms`,
      content: `Some causes of intracranial suppuration and its mimics need quite different treatment, and in Nigerian practice they are common enough that every junior resident should know the outline.`,
      subsections: [
        {
          title: `Cerebral toxoplasmosis in HIV`,
          content: `Toxoplasma gondii reactivates in people with advanced HIV infection, usually with CD4 counts below 100 cells per microlitre, producing multiple ring-enhancing lesions, characteristically in the basal ganglia and at the grey–white junction. Clinical features include headache, confusion, fever, seizures and focal deficits. Toxoplasma IgG is usually positive, and a negative result makes the diagnosis less likely.

Standard treatment is pyrimethamine (200 mg orally once as a loading dose, then 50–75 mg daily according to weight) with sulfadiazine (1–1.5 g orally 6-hourly according to weight) and folinic acid (10–25 mg daily) for at least 6 weeks, followed by maintenance therapy until immune recovery on antiretroviral therapy. Where these drugs are unavailable, high-dose co-trimoxazole is an accepted alternative used in many African programmes. Clinical and radiological improvement within 10–14 days supports the diagnosis; failure to improve should prompt biopsy or aspiration to exclude lymphoma, tuberculosis or pyogenic abscess.`,
        },
        {
          title: `Tuberculoma and tuberculous abscess`,
          content: `Tuberculosis can produce single or multiple tuberculomas (caseating granulomas, often with a target appearance), tuberculous abscess (true pus containing bacilli, usually larger and multiloculated) and tuberculous meningitis with basal exudate and hydrocephalus. Clues are tuberculosis elsewhere, HIV infection and a chest radiograph showing pulmonary disease. Tuberculoma is treated with antituberculous chemotherapy for 9–12 months (with steroids for oedema), and surgery is reserved for diagnosis, mass effect or hydrocephalus. Tuberculous abscess usually needs aspiration or excision as well as chemotherapy.`,
        },
        {
          title: `Fungal and nocardial abscess`,
          content: `Fungal abscesses (Aspergillus, Mucorales, Candida, Cryptococcus) occur in transplant recipients, patients with neutropenia or poorly controlled diabetes, and those with advanced HIV. Rhino-orbito-cerebral mucormycosis in diabetic ketoacidosis spreads from the nose and sinuses to the orbit and frontal lobe, with black necrotic tissue on the palate or turbinates; it needs urgent radical debridement and amphotericin B. Fungal abscesses carry a high mortality and usually need excision combined with prolonged antifungal therapy.

Nocardia causes abscesses, often multiloculated and associated with lung lesions, in the immunosuppressed. It requires excision or aspiration plus high-dose co-trimoxazole, often with a second agent, for many months.`,
        },
        {
          title: `Post-traumatic and postoperative abscess`,
          content: `Penetrating injuries from bullets, knives, machetes and splinters of bone carry hair, skin and debris into the brain. Infection may appear within days or months later. Prevention is the best treatment: thorough debridement of the wound and removal of accessible bone fragments, watertight dural closure, and antibiotic prophylaxis. Established abscesses often contain a foreign body or bone fragment and are better excised than aspirated. Postoperative abscesses and empyemas after craniotomy usually require removal of the infected bone flap, debridement and antibiotics covering staphylococci and Gram-negative bacilli.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `Despite modern imaging and antibiotics, intracranial suppuration still kills and disables. The complications fall into those of the disease itself and those of its treatment.`,
      subsections: [
        {
          title: `Complications of the disease`,
          content: `| Complication | Features | Management |
|---|---|---|
| Intraventricular rupture | Sudden deterioration, meningism, ventricular debris on CT | External ventricular drain, high-dose antibiotics, drain residual abscess |
| Herniation | Falling GCS, dilated pupil, Cushing response | Osmotherapy, intubation, urgent drainage or decompression |
| Hydrocephalus | Headache, vomiting, drowsiness, enlarged ventricles | Treat the cause; external drain; shunt later if persistent |
| Venous sinus and cortical vein thrombosis | Seizures, infarction, raised ICP | Antibiotics, source control, anticoagulation selectively |
| Meningitis | Neck stiffness, fever | Antibiotics already covering; review regimen |
| Seizures and epilepsy | Early seizures and later epilepsy in a substantial minority | Antiseizure drugs, long-term review |
| Recurrence | New symptoms or enlarging cavity, often with an untreated source | Re-aspiration or excision, source control, longer antibiotics |
| Permanent deficits | Hemiparesis, dysphasia, visual field defects, cognitive and behavioural change | Rehabilitation, physiotherapy, speech therapy, schooling support |`,
        },
        {
          title: `Complications of treatment`,
          content: `- Haemorrhage into the cavity or along the aspiration track.
- Spread of infection into the ventricle or subarachnoid space from a misplaced cannula.
- New deficits from brain injury, especially after excision in eloquent areas.
- Bone flap infection and CSF leak.
- Drug toxicity: vancomycin and aminoglycoside nephrotoxicity, metronidazole neuropathy and encephalopathy with long courses, beta-lactam seizures at high doses in renal failure, Clostridioides difficile infection, sulfadiazine crystalluria and pyrimethamine marrow suppression.
- Complications of prolonged hospital stay and intravenous lines: phlebitis, line sepsis, pressure sores and venous thromboembolism.`,
        },
        {
          title: `Prognostic factors`,
          content: `Mortality has fallen to around 10% for brain abscess in high-income settings, with roughly 70% making a good recovery. Outcomes in resource-limited settings are often worse because of late presentation. Factors associated with a poor outcome are:

- Depressed level of consciousness at presentation (the strongest predictor).
- Rapid progression and delay in diagnosis.
- Intraventricular rupture.
- Multiple, deep or posterior fossa abscesses.
- Subdural empyema with venous infarction, especially posterior fossa empyema.
- Immunosuppression, fungal and nocardial infection.
- Extremes of age and significant comorbidity.

Long-term sequelae are common. Seizures persist in a significant proportion of survivors, and cognitive or behavioural problems are under-recognised, particularly in children.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles are the same in all patients, but the sources, organisms and practical details differ in the following groups.`,
      subsections: [
        {
          title: `Neonates and infants`,
          content: `- Brain abscess in neonates usually complicates Gram-negative meningitis, classically with Citrobacter koseri, Proteus, Serratia or Enterobacter, which produce large, often multiple abscesses with extensive destruction of white matter.
- Presentation is non-specific: poor feeding, irritability, vomiting, seizures, a bulging fontanelle and increasing head circumference.
- Cranial ultrasound through the open fontanelle is a useful first test, followed by CT or MRI.
- Subdural effusions are common after meningitis in infants; most are sterile and resolve, but infected effusions (subdural empyema) need drainage, which can be done by tapping through the lateral corner of the anterior fontanelle or by burr holes.
- Doses are calculated by weight, and drugs are chosen for neonatal safety (ceftriaxone is avoided in neonates with hyperbilirubinaemia or receiving calcium-containing infusions; cefotaxime is preferred).`,
        },
        {
          title: `Children with cyanotic heart disease`,
          content: `- These children are usually over two years of age, often with tetralogy of Fallot, and present with headache, vomiting, seizures or new weakness. Fever is often absent.
- A cyanotic child with a new headache or seizure must be scanned, not simply assumed to have a hypercyanotic spell or febrile convulsion.
- Anaesthesia is hazardous because of right-to-left shunting, polycythaemia and the risk of hypercyanotic spells; aspiration under local anaesthesia with sedation, or a carefully planned general anaesthetic with an experienced paediatric anaesthetist, is preferred.
- Maintain hydration to reduce viscosity; avoid dehydration from vomiting or fasting.
- After recovery, refer for definitive cardiac surgery, since the risk of further abscesses persists while the shunt remains.`,
        },
        {
          title: `The elderly`,
          content: `Older patients are more likely to have haematogenous, dental and postoperative abscesses and infected chronic subdural haematomas. They often present with confusion or a stroke-like picture without fever, and the main differential diagnoses are metastasis and glioblastoma. Comorbidity, renal impairment (which affects drug choice and dosing) and frailty increase the risk of treatment complications, and the threshold for aspiration rather than excision is lower.`,
        },
        {
          title: `Pregnancy`,
          content: `Intracranial suppuration in pregnancy is rare but serious. The approach follows the same principles: urgent imaging (MRI without gadolinium where possible; CT with abdominal shielding is acceptable when MRI is unavailable or would delay care), drainage when indicated, and antibiotics. Cephalosporins and metronidazole are generally considered acceptable in pregnancy; avoid drugs with known fetal toxicity where alternatives exist, such as aminoglycosides, tetracyclines and, near term, high-dose co-trimoxazole. Levetiracetam is preferred to valproate for seizures. Joint care with obstetricians and an anaesthetist is essential; mannitol and steroids can be used for life-threatening raised ICP, and the timing of delivery depends on gestation and the mother's condition, with the mother's life taking priority.`,
        },
        {
          title: `The immunocompromised`,
          content: `In people with HIV, transplant recipients, those on chemotherapy and long-term steroids, the range of organisms is wider (Toxoplasma, tuberculosis, Nocardia, Listeria, fungi), fever and enhancement may be blunted, and multiple lesions are common. A tissue or pus diagnosis is more important, treatment is longer, and outcomes are worse. In advanced HIV infection, start or optimise antiretroviral therapy in coordination with the HIV team, with attention to immune reconstitution inflammatory syndrome.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the deaths from intracranial suppuration in our setting are not due to lack of sophisticated equipment but to delay: delay in recognising the danger signs, in getting a scan, in starting the right antibiotics, and in getting the patient to a neurosurgeon. Each step can be shortened with simple measures.`,
      subsections: [
        {
          title: `Prevention and early recognition`,
          content: `- Treat acute otitis media and sinusitis adequately and refer chronic suppurative otitis media, especially with cholesteatoma or foul discharge, for ENT assessment and mastoid surgery before complications occur.
- Teach primary care workers and families the danger signs: headache, vomiting, drowsiness, seizures, weakness, neck stiffness or facial and forehead swelling in a patient with an ear, sinus or dental infection.
- Refer children with cyanotic heart disease for early correction where possible, and ensure that new neurological symptoms in such a child lead to urgent imaging.
- Debride penetrating head wounds properly and close the dura; do not simply suture the scalp over contaminated brain.
- Avoid repeated short courses of oral antibiotics in a patient with neurological symptoms, which mask the illness without curing it.`,
        },
        {
          title: `When imaging is delayed or unavailable`,
          content: `- Where CT is not immediately available, the clinical diagnosis must drive treatment: start empirical ceftriaxone and metronidazole, treat seizures, and arrange urgent transfer to a centre with CT and neurosurgery.
- In infants with an open fontanelle, cranial ultrasound can show abscesses, ventricular size and subdural collections at the bedside.
- Exploratory burr holes guided by clinical localisation (and by the side of the ear or sinus infection) were the standard before CT and may still be life-saving in a deteriorating patient where transfer is impossible, but they should be performed by a surgeon trained in the technique.
- Do not perform a lumbar puncture to look for meningitis in a patient with focal signs, papilloedema or depressed consciousness when imaging cannot be done; treat empirically.`,
        },
        {
          title: `Making antibiotics last six weeks`,
          content: `Long intravenous courses are expensive and families may struggle to pay. Practical measures include once-daily or twice-daily regimens where pharmacologically acceptable, consolidating cannulation, early discussion with the pharmacy and social welfare unit, and planned switching to well-absorbed oral drugs with good brain penetration (such as metronidazole, high-dose amoxicillin, ciprofloxacin, co-trimoxazole, or linezolid where affordable and sensitivity allows) in stable patients after an initial intravenous period, in line with current guidance. Document the plan clearly so that the course is not stopped at discharge.`,
        },
        {
          title: `A practical management algorithm`,
          content: `1. Suspect intracranial suppuration in any patient with an ear, sinus, dental, cardiac or post-traumatic risk factor and headache, vomiting, seizures, focal signs or reduced consciousness.
2. Resuscitate, protect the airway, record GCS and pupils, and avoid lumbar puncture.
3. Take blood cultures and start empirical ceftriaxone plus metronidazole (adding staphylococcal and Gram-negative cover after trauma or surgery).
4. Obtain contrast CT (or MRI) of the brain, with sinuses and temporal bones, the same day.
5. If there is subdural empyema, arrange urgent drainage, usually by craniotomy, and source control.
6. If there is a brain abscess above about 2.5 cm, with mass effect, depressed consciousness, deep periventricular or posterior fossa location, or diagnostic doubt, arrange aspiration (or excision when indicated) and send pus for full microbiology.
7. If the abscess is small or in cerebritis and the patient is well, treat with antibiotics and rescan every one to two weeks.
8. Control the source with the ENT, maxillofacial, cardiac or chest team.
9. Treat seizures, use steroids only for dangerous oedema, and treat raised ICP while surgery is arranged.
10. Narrow antibiotics by culture, continue for about 6 weeks or longer, rescan before stopping, and follow up for recurrence, epilepsy and rehabilitation needs.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Intracranial suppuration includes brain abscess, subdural empyema and extradural abscess, with associated ventriculitis and septic venous sinus thrombosis; the compartment determines the tempo and the operation.`,
    `Otogenic abscesses lie in the temporal lobe or cerebellum, sinogenic and dental abscesses in the frontal lobe, and haematogenous abscesses are often multiple at the grey–white junction.`,
    `The classical triad of headache, fever and focal deficit is present in only about a fifth of patients; the absence of fever does not exclude an abscess.`,
    `Subdural empyema in an adolescent with sinusitis is a neurosurgical emergency because of rapid spread and cortical venous thrombosis.`,
    `Contrast CT is the first investigation; MRI with diffusion-weighted imaging is more sensitive and helps distinguish abscess (restricted diffusion) from necrotic tumour.`,
    `Lumbar puncture is contraindicated when an intracranial mass or empyema is suspected, because it can precipitate herniation and rarely helps the diagnosis.`,
    `Empirical therapy for community-acquired suppuration is a third-generation cephalosporin plus metronidazole, with vancomycin and anti-pseudomonal cover after trauma or surgery.`,
    `Abscesses larger than about 2.5 cm, with mass effect, depressed consciousness, deep periventricular or posterior fossa position, or diagnostic doubt should be drained; aspiration is first line for most.`,
    `Source control (mastoidectomy, sinus drainage, dental treatment, cardiac correction, wound debridement) is part of the treatment and prevents recurrence.`,
    `Antibiotics are usually given for about 6 weeks for brain abscess, with an early oral switch accepted in selected patients by current European guidance.`,
    `Steroids are reserved for dangerous oedema and impending herniation, and seizures are common enough that many units give antiseizure drugs routinely in empyema and supratentorial abscess.`,
    `In advanced HIV infection, multiple ring-enhancing lesions are most often toxoplasmosis, treated medically, with biopsy if there is no response in about two weeks.`,
  ],

  examTips: [
    `When asked about routes of spread, always mention both direct extension through bone and retrograde thrombophlebitis through valveless emissary and diploic veins, and link each source to its typical site.`,
    `Learn the four stages of abscess formation (early cerebritis, late cerebritis, early capsule, late capsule) with approximate timings, and explain why the capsule is thinner on the ventricular side.`,
    `In a short case or viva about a child with tetralogy of Fallot and seizures or headache, say brain abscess first and explain the loss of pulmonary filtering and the role of polycythaemia.`,
    `Be ready to state the contraindication to lumbar puncture and why, and the empirical antibiotic regimen with doses, as these are classic viva questions.`,
    `Give a structured list of indications for surgery in brain abscess, and compare aspiration with excision in a table; examiners like a clear answer on when excision is preferred.`,
    `For subdural empyema, emphasise urgency, the adolescent male with frontal sinusitis, the falx syndrome, and the preference for craniotomy in most cases plus sinus drainage.`,
    `Know the differential diagnosis of a ring-enhancing lesion, including tuberculoma and toxoplasmosis, which are particularly relevant to Nigerian practice.`,
  ],

  clinicalPearls: [
    `A patient with a long-standing discharging ear who now complains of headache has an intracranial complication until a contrast scan says otherwise; the ear often stops discharging as the pus finds its way inward.`,
    `A thin subdural collection with a swollen hemisphere is more dangerous than it looks: the mass effect comes from venous infarction, not the thickness of the pus.`,
    `Apparent improvement of sinusitis on oral antibiotics followed by fever, meningism and focal seizures in a teenager is the classic story of subdural empyema.`,
    `Send pus anaerobically and early; many cultures reported as sterile are anaerobic infections that died in transit.`,
    `A sudden severe headache with collapse in a patient with a known periventricular abscess suggests ventricular rupture; rescan immediately and prepare an external ventricular drain.`,
    `In a cyanotic child, keep the child well hydrated before and after surgery, because dehydration worsens viscosity and the risk of further infarction.`,
    `Persistent ring enhancement at the end of a successful course of antibiotics is common; judge cure by the patient, the inflammatory markers and a shrinking cavity, not by the disappearance of enhancement.`,
    `If a frontal swelling appears in a child with sinusitis, scan the brain as well as the forehead; Pott's puffy tumour often hides an intracranial collection.`,
  ],

  commonMistakes: [
    `Excluding brain abscess because the patient has no fever or a normal white cell count.`,
    `Performing a lumbar puncture in a drowsy patient with focal signs or papilloedema before imaging.`,
    `Accepting a non-contrast CT as normal in a patient with a strong clinical picture of subdural empyema, instead of repeating with contrast or arranging MRI.`,
    `Omitting metronidazole from the empirical regimen in otogenic, sinogenic or dental infection.`,
    `Draining the intracranial pus but forgetting the source, so that the ear, sinus or tooth reseeds the brain.`,
    `Stopping antibiotics at discharge after two weeks without a plan for a full course and follow-up imaging.`,
    `Giving dexamethasone routinely to every patient, which reduces antibiotic penetration and masks the response, or giving it before biopsy when lymphoma is possible.`,
    `Attributing new seizures or headache in a child with cyanotic heart disease to a febrile convulsion or hypercyanotic spell without imaging.`,
  ],

  references: [
    `O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapters on elective neurosurgery and on the ear, nose and sinuses.)`,
    `Winn HR (ed). Youmans and Winn Neurological Surgery. 8th ed. Philadelphia: Elsevier; 2022. (Chapters on brain abscess and cranial epidural and subdural empyema.)`,
    `Greenberg MS. Handbook of Neurosurgery. 10th ed. New York: Thieme; 2023.`,
    `Brouwer MC, Tunkel AR, McKhann GM, van de Beek D. Brain abscess. N Engl J Med. 2014;371(5):447–456.`,
    `Brouwer MC, Coutinho JM, van de Beek D. Clinical characteristics and outcome of brain abscess: systematic review and meta-analysis. Neurology. 2014;82(9):806–813.`,
    `Bodilsen J, D’Alessandris QG, Humphreys H, et al. European Society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults. Clin Microbiol Infect. 2024;30(1):66–89.`,
    `Nathoo N, Nadvi SS, van Dellen JR, Gouws E. Intracranial subdural empyemas in the era of computed tomography: a review of 699 cases. Neurosurgery. 1999;44(3):529–535.`,
    `Nathoo N, Nadvi SS, Narotam PK, van Dellen JR. Brain abscess: management and outcome analysis of a computed tomography era experience with 973 patients. World Neurosurg. 2011;75(5–6):716–726.`,
    `Arlotti M, Grossi P, Pea F, et al. Consensus document on controversial issues for the treatment of infections of the central nervous system: bacterial brain abscesses. Int J Infect Dis. 2010;14(Suppl 4):S79–S92.`,
    `Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents with HIV. Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents with HIV: Toxoplasma gondii encephalitis. National Institutes of Health, Centers for Disease Control and Prevention and HIV Medicine Association of the Infectious Diseases Society of America (current online edition).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 17-year-old boy has had a foul-smelling discharge from his right ear for six years. Over two weeks he has developed right-sided occipital headache and vomiting. He is afebrile. Examination shows nystagmus and past-pointing on the right and a broad-based gait. Which is the most likely diagnosis?`,
      options: [
        `Right cerebellar abscess`,
        `Right temporal lobe abscess`,
        `Right sigmoid sinus thrombosis without abscess`,
        `Tuberculous meningitis`,
        `Right frontal subdural empyema`,
      ],
      correctAnswer: 0,
      explanation: `Chronic suppurative otitis media spreads through the mastoid and Trautmann's triangle to the posterior fossa, and ipsilateral nystagmus, incoordination and ataxia localise the lesion to the right cerebellar hemisphere. A temporal abscess is also otogenic but produces dysphasia, field defects or hemiparesis rather than cerebellar signs. Sigmoid sinus thrombosis causes spiking fever and raised pressure but not lateralised cerebellar signs. Absence of fever is common in a mature abscess and does not argue against it. A frontal empyema is sinogenic, not otogenic.`,
    },
    {
      id: 'q2',
      question: `A 15-year-old boy was treated with oral amoxicillin for frontal sinusitis ten days ago and improved. He now presents with high fever, severe headache, neck stiffness, recurrent focal seizures of the left leg and weakness of the left leg more than the arm. GCS is 12. Which is the most likely diagnosis?`,
      options: [
        `Bacterial meningitis`,
        `Right frontal brain abscess in the late capsule stage`,
        `Interhemispheric subdural empyema`,
        `Frontal extradural abscess`,
        `Herpes simplex encephalitis`,
      ],
      correctAnswer: 2,
      explanation: `The adolescent male with recent frontal sinusitis, apparent improvement on oral antibiotics, then fever, meningism, focal seizures and contralateral leg-predominant weakness (falx syndrome) is the classic picture of an interhemispheric subdural empyema. Meningitis does not usually produce focal seizures and leg-predominant weakness. A mature frontal abscess evolves more slowly and is less meningitic. Extradural abscess is usually indolent with few neurological signs. Herpes encephalitis favours the temporal lobes and is not linked to sinusitis.`,
    },
    {
      id: 'q3',
      question: `A 6-year-old girl with uncorrected tetralogy of Fallot presents with three days of headache, vomiting and a focal seizure of the right arm. She is afebrile, with haemoglobin 19 g/dL and a normal white cell count. Which is the most appropriate next step?`,
      options: [
        `Lumbar puncture to exclude meningitis`,
        `Treat as a febrile convulsion and observe`,
        `Propranolol for a hypercyanotic spell`,
        `Venesection to reduce the haematocrit, then review`,
        `Contrast CT of the brain the same day`,
      ],
      correctAnswer: 4,
      explanation: `A child over two years with cyanotic heart disease and new headache, vomiting or focal seizure has a brain abscess until proved otherwise, because right-to-left shunting bypasses pulmonary filtering and polycythaemia causes microinfarcts. Fever and leucocytosis are often absent. Urgent contrast imaging is required. Lumbar puncture is dangerous with a possible mass. A febrile convulsion requires fever and is not focal at this age. Hypercyanotic spells do not cause focal seizures. Venesection does not address the probable diagnosis.`,
    },
    {
      id: 'q4',
      question: `Contrast CT in a 30-year-old man with a 3-week history of headache shows a 4 cm round lesion in the left temporal lobe with a thin, smooth enhancing ring that is thinner on its medial side, and surrounding oedema. Why is the medial thinning of the capsule clinically important?`,
      options: [
        `It indicates that the abscess is fungal rather than bacterial`,
        `It explains the tendency of abscesses to rupture into the ventricle`,
        `It shows the abscess is still in the cerebritis stage`,
        `It means that aspiration should be performed through the medial wall`,
        `It indicates that the abscess is a necrotic metastasis`,
      ],
      correctAnswer: 1,
      explanation: `The capsule forms more slowly on the ventricular side, where the white matter is less vascular, so it is thinner medially and abscesses tend to expand and rupture towards the ventricle, causing ventriculitis with high mortality. This is a reason to drain large periventricular abscesses. A thin smooth ring is typical of pyogenic abscess, not fungal disease or metastasis, which usually show thick irregular walls. A defined ring means a capsule has formed, so this is not cerebritis. Aspiration trajectories avoid the ventricle rather than target it.`,
    },
    {
      id: 'q5',
      question: `A 24-year-old woman presents with headache, drowsiness (GCS 13) and left hemiparesis. Her family says she had an ear infection. The admitting doctor plans a lumbar puncture before imaging to exclude meningitis. What is the main reason this is unsafe?`,
      options: [
        `The CSF culture is always positive and adds nothing`,
        `It will introduce infection into the subarachnoid space`,
        `It causes post-dural puncture headache that masks neurological signs`,
        `Removing CSF below a mass can precipitate transtentorial or tonsillar herniation`,
        `It delays antibiotics by at least 24 hours`,
      ],
      correctAnswer: 3,
      explanation: `Drowsiness and a focal deficit suggest an intracranial mass. Lumbar puncture creates a pressure gradient between the cranial and spinal compartments and can drive the uncus or cerebellar tonsils through the dural openings, causing fatal coning. CSF findings in abscess are non-specific and culture is usually negative, so the risk is not justified. Iatrogenic meningitis from LP is rare. Post-puncture headache is not the main concern, and LP need not delay antibiotics, which should be started empirically anyway.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man has a 3.5 cm frontal abscess with a dental source. He is alert. Which empirical antibiotic regimen is most appropriate while awaiting aspiration and culture?`,
      options: [
        `Oral amoxicillin 500 mg 8-hourly`,
        `Ceftriaxone 2 g IV 12-hourly plus metronidazole 500 mg IV 8-hourly`,
        `Gentamicin 5 mg/kg IV daily plus cloxacillin`,
        `Ciprofloxacin 400 mg IV 12-hourly alone`,
        `Cefuroxime 750 mg IV 8-hourly`,
      ],
      correctAnswer: 1,
      explanation: `Dental and sinogenic abscesses are usually caused by Streptococcus anginosus group organisms and anaerobes. A third-generation cephalosporin at meningitic doses plus metronidazole penetrates brain and pus and covers both, and is the standard empirical regimen. Oral amoxicillin at this dose is inadequate. Gentamicin penetrates the brain poorly and misses anaerobes. Ciprofloxacin alone misses streptococci and anaerobes. Cefuroxime is a second-generation cephalosporin with inadequate CNS penetration at this dose and no anaerobic cover.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man has a single 1.8 cm left parietal ring-enhancing lesion, with DWI restriction, two weeks after a dental extraction. He is alert with mild headache and no deficit. Blood cultures grow Streptococcus intermedius. What is the most appropriate management?`,
      options: [
        `Intravenous antibiotics alone with repeat imaging every one to two weeks`,
        `Urgent craniotomy and excision of the abscess`,
        `Stereotactic biopsy to exclude glioma before any antibiotics`,
        `Oral antibiotics for two weeks and discharge`,
        `Dexamethasone and observation without antibiotics`,
      ],
      correctAnswer: 0,
      explanation: `A small abscess (under about 2.5 cm) in an alert patient, with an organism already identified from blood cultures, can be treated with intravenous antibiotics alone, with serial imaging and a low threshold to drain if it enlarges or the patient deteriorates. Excision is unnecessary for a small lesion. The organism and DWI restriction make glioma unlikely, and delaying antibiotics is wrong. Two weeks of oral therapy is far too short. Steroids without antibiotics would allow the infection to progress.`,
    },
    {
      id: 'q8',
      question: `A 19-year-old with a large right temporal abscess under antibiotic treatment suddenly develops a severe headache, neck stiffness, fever of 40 °C and falls to GCS 7. CT shows debris layering in the occipital horns and ependymal enhancement. Which management step is most urgent in addition to resuscitation?`,
      options: [
        `Lumbar puncture and intrathecal antibiotics`,
        `Increase dexamethasone and continue observation`,
        `Change to oral antibiotics`,
        `Ventriculoperitoneal shunt insertion`,
        `External ventricular drainage with drainage of the residual abscess`,
      ],
      correctAnswer: 4,
      explanation: `The picture is intraventricular rupture with ventriculitis, which has a high mortality. Management is airway protection, high-dose intravenous antibiotics, external ventricular drainage to control hydrocephalus and remove infected CSF (allowing intraventricular antibiotics if advised), and drainage of the residual abscess. Lumbar puncture remains dangerous with mass effect. Steroids do not treat the problem. Oral antibiotics are inappropriate. A shunt must not be placed into infected CSF; it may be needed later once the CSF is sterile.`,
    },
    {
      id: 'q9',
      question: `A 32-year-old woman with advanced HIV infection (CD4 count 40 cells per microlitre, not on antiretroviral therapy) presents with confusion, fever and right hemiparesis. MRI shows multiple ring-enhancing lesions in the basal ganglia and at the grey–white junction. Toxoplasma IgG is positive. What is the most appropriate initial management?`,
      options: [
        `Burr-hole aspiration of the largest lesion before any treatment`,
        `Antituberculous therapy for 12 months`,
        `Pyrimethamine, sulfadiazine and folinic acid, with repeat imaging in about two weeks`,
        `Whole-brain radiotherapy for presumed lymphoma`,
        `Ceftriaxone and metronidazole alone`,
      ],
      correctAnswer: 2,
      explanation: `Multiple basal ganglia and grey–white junction ring lesions in a patient with a CD4 count below 100 and positive toxoplasma serology are most likely cerebral toxoplasmosis. Empirical anti-toxoplasma therapy is standard, and clinical and radiological improvement within 10–14 days confirms the diagnosis. Biopsy is reserved for non-responders. Tuberculosis and lymphoma are differentials but are less likely here. Pyogenic antibiotics alone would leave toxoplasmosis untreated. Co-trimoxazole is an accepted alternative where pyrimethamine is unavailable.`,
    },
    {
      id: 'q10',
      question: `Which statement about the stages of brain abscess formation is correct?`,
      options: [
        `A thick collagen capsule is present within the first three days`,
        `The early cerebritis stage is the best time for aspiration`,
        `Steroids accelerate capsule formation`,
        `In late cerebritis a ring of enhancement may fill in on delayed images`,
        `The capsule is thickest on the ventricular side`,
      ],
      correctAnswer: 3,
      explanation: `In late cerebritis (roughly days 4–9) the necrotic centre enlarges and contrast diffuses into it, so a ring that fills in on delayed images is characteristic. A mature capsule takes about two weeks, not three days. Cerebritis is not drainable and is treated with antibiotics; aspiration is safer once a capsule has formed. Steroids slow capsule formation and reduce antibiotic penetration. The capsule is thinnest, not thickest, on the ventricular side, which explains ventricular rupture.`,
    },
    {
      id: 'q11',
      question: `A 14-year-old boy has a soft, tender swelling of the forehead, fever and purulent nasal discharge for two weeks. He is alert with no neurological deficit. What is the most important next investigation?`,
      options: [
        `Plain skull radiograph of the frontal bone`,
        `Ultrasound of the forehead swelling`,
        `Contrast CT of the brain and paranasal sinuses`,
        `Needle aspiration of the swelling for culture alone`,
        `Lumbar puncture`,
      ],
      correctAnswer: 2,
      explanation: `This is Pott's puffy tumour: frontal osteomyelitis with a subperiosteal abscess from frontal sinusitis. It is frequently accompanied by an extradural abscess, subdural empyema or frontal brain abscess, even in an alert patient, so contrast CT of the brain and sinuses is essential. A plain radiograph or ultrasound shows only the local lesion. Aspiration alone may help identify organisms but will miss intracranial pus. Lumbar puncture is not indicated and is dangerous if there is an intracranial collection.`,
    },
    {
      id: 'q12',
      question: `A 16-year-old boy has a 7 mm left convexity and interhemispheric subdural empyema from frontal sinusitis. GCS is 11 with right hemiparesis and frequent seizures. Which surgical approach is most appropriate?`,
      options: [
        `Craniotomy with evacuation and irrigation of the empyema, and drainage of the frontal sinus`,
        `Antibiotics alone with MRI in two weeks`,
        `Single burr hole over the frontal convexity and observation`,
        `Lumbar drain to reduce intracranial pressure`,
        `Endoscopic sinus surgery alone`,
      ],
      correctAnswer: 0,
      explanation: `Subdural empyema with depressed consciousness, deficit and seizures is a neurosurgical emergency. Craniotomy allows evacuation of loculated convexity and interhemispheric pus and irrigation, and large series found lower mortality and re-operation rates than with burr holes. The source must be drained too. Antibiotics alone are reserved for tiny collections in alert patients. A single burr hole cannot reach interhemispheric pus. A lumbar drain is contraindicated with mass effect. Sinus surgery alone leaves the empyema.`,
    },
    {
      id: 'q13',
      question: `A 35-year-old man has a 4 cm right frontal abscess with 6 mm midline shift. He is drowsy (GCS 13). There is no foreign body and the abscess is unilocular. What is the most appropriate first operation?`,
      options: [
        `Craniotomy and total excision of the abscess and capsule`,
        `Decompressive hemicraniectomy`,
        `Insertion of an external ventricular drain only`,
        `Burr-hole aspiration of the abscess, sending pus for full microbiology`,
        `No surgery; double the antibiotic dose`,
      ],
      correctAnswer: 3,
      explanation: `A large abscess with mass effect and reduced consciousness needs drainage. For a unilocular abscess without a foreign body, burr-hole aspiration is the first-line operation in most centres: it is quick, safe, diagnostic and therapeutic, with outcomes similar to excision. Excision is preferred for multiloculated or thick-walled abscesses, those with foreign bodies, or after failed aspiration. Hemicraniectomy is not the standard treatment. A ventricular drain alone leaves the mass. Antibiotics alone will not relieve mass effect and risk rupture.`,
    },
    {
      id: 'q14',
      question: `Six months after a machete wound to the right frontal region that was sutured without debridement, a 26-year-old man presents with seizures. CT shows a thick-walled multiloculated right frontal abscess containing a bone fragment. What is the most appropriate surgical treatment?`,
      options: [
        `Repeated burr-hole aspirations`,
        `Craniotomy with excision of the abscess and removal of the bone fragment`,
        `Antibiotics alone for 12 weeks`,
        `Stereotactic radiotherapy`,
        `Placement of a subdural drain`,
      ],
      correctAnswer: 1,
      explanation: `A post-traumatic abscess containing a retained bone fragment, with a thick multiloculated capsule, is a classic indication for excision. The fragment acts as a persistent nidus, so aspiration alone is likely to fail and recur, and antibiotics alone cannot sterilise a foreign body. Radiotherapy has no role in abscess. A subdural drain does not address an intraparenchymal abscess. This case also illustrates that proper debridement of penetrating head wounds is the best prevention.`,
    },
    {
      id: 'q15',
      question: `A brain abscess has been successfully aspirated and the patient has completed 6 weeks of antibiotics. He is well and his CRP is normal, but MRI shows a 1 cm residual enhancing ring in the old cavity. What is the most appropriate next step?`,
      options: [
        `Re-aspirate the residual ring`,
        `Extend intravenous antibiotics for another 6 weeks`,
        `Excise the residual capsule`,
        `Start dexamethasone to reduce enhancement`,
        `Stop antibiotics and arrange clinical and imaging follow-up`,
      ],
      correctAnswer: 4,
      explanation: `Contrast enhancement often persists for weeks to months after cure and does not alone mean active infection. With the patient well, inflammatory markers normal and the cavity small and shrinking, antibiotics can be stopped, with follow-up imaging to detect the uncommon recurrence. Re-aspiration or excision of a small residual ring is unnecessary surgery. Extending antibiotics adds toxicity and cost without benefit. Steroids would mask true recurrence and have no role in treating enhancement.`,
    },
    {
      id: 'q16',
      question: `Which organism is most characteristically associated with brain abscess complicating neonatal meningitis?`,
      options: [
        `Streptococcus pneumoniae`,
        `Neisseria meningitidis`,
        `Haemophilus influenzae type b`,
        `Citrobacter koseri`,
        `Listeria monocytogenes`,
      ],
      correctAnswer: 3,
      explanation: `Citrobacter koseri (formerly diversus) is notorious for causing large, often multiple abscesses with extensive white matter destruction after neonatal meningitis, and its isolation from CSF should prompt imaging. Proteus and Serratia behave similarly. Pneumococcus and meningococcus cause meningitis in older infants and children but rarely abscesses. Haemophilus type b is now uncommon with vaccination and rarely forms abscesses. Listeria causes neonatal meningitis and occasionally rhombencephalitis, but abscess is far less characteristic than with Citrobacter.`,
    },
    {
      id: 'q17',
      question: `A 45-year-old man has a 3 cm left frontal abscess with severe oedema, 8 mm midline shift and a GCS that has fallen from 14 to 11 overnight. He is awaiting theatre in two hours. Which adjunctive treatment is most appropriate now?`,
      options: [
        `Prophylactic hyperventilation to a PaCO2 of 3 kPa for 24 hours`,
        `Dexamethasone and osmotherapy while surgery is arranged`,
        `Lumbar puncture to reduce pressure`,
        `Withholding antibiotics until pus is obtained`,
        `Intravenous hypotonic fluids to maintain hydration`,
      ],
      correctAnswer: 1,
      explanation: `With deterioration from mass effect, dexamethasone (to reduce vasogenic oedema) and osmotherapy with mannitol or hypertonic saline are appropriate bridges to urgent drainage. Steroids are reserved for such situations because they impair antibiotic penetration. Prolonged aggressive hyperventilation causes cerebral ischaemia and is only a brief rescue measure. Lumbar puncture risks herniation. In a deteriorating patient antibiotics must not be withheld to await pus. Hypotonic fluids worsen cerebral oedema; isotonic fluids should be used.`,
    },
    {
      id: 'q18',
      question: `A 22-year-old man has right mastoiditis, spiking fevers with rigors, headache and papilloedema. There is oedema and tenderness over the posterior mastoid. CT shows a filling defect in the right sigmoid sinus but no abscess. Which sign is being described over the mastoid?`,
      options: [
        `Griesinger's sign`,
        `Battle's sign`,
        `Kernig's sign`,
        `Brudzinski's sign`,
        `Gradenigo's syndrome`,
      ],
      correctAnswer: 0,
      explanation: `Griesinger's sign is oedema and tenderness over the mastoid emissary vein, caused by thrombosis of the sigmoid and lateral sinus extending along the emissary vein, and is a feature of otogenic sinus thrombosis with picket-fence fever. Battle's sign is bruising over the mastoid after a basal skull fracture. Kernig's and Brudzinski's are signs of meningeal irritation. Gradenigo's syndrome is petrous apicitis with sixth nerve palsy, retro-orbital pain and otorrhoea, a different otogenic complication.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old man has a single ring-enhancing lesion in the right parietal lobe. He has no fever, no source of infection and no known cancer. Which MRI finding most strongly favours pyogenic abscess over necrotic high-grade glioma?`,
      options: [
        `Surrounding vasogenic oedema`,
        `Mass effect with midline shift`,
        `Enhancement after gadolinium`,
        `Location at the grey–white junction`,
        `Marked restricted diffusion of the central contents on DWI`,
      ],
      correctAnswer: 4,
      explanation: `Pus is viscous and full of cells and protein, so it restricts diffusion and appears bright on DWI with low ADC. The necrotic centre of a glioma or metastasis usually does not restrict. This is the most useful single imaging discriminator. Oedema, mass effect and ring enhancement occur in both abscess and tumour. Grey–white junction location suggests haematogenous spread, whether of infection or metastasis, and does not separate abscess from tumour reliably.`,
    },
    {
      id: 'q20',
      question: `After aspiration of an otogenic temporal lobe abscess, a 20-year-old woman recovers well. The ENT team plans to delay mastoid surgery for several months. What is the main risk of this plan?`,
      options: [
        `Development of a cholesteatoma de novo`,
        `Antibiotic resistance from prolonged therapy`,
        `Recurrence of the abscess from the untreated source`,
        `Hydrocephalus from the aspiration track`,
        `Facial nerve palsy from the abscess`,
      ],
      correctAnswer: 2,
      explanation: `Source control is part of treatment. An untreated chronic otitis media or mastoiditis, especially with cholesteatoma, continues to seed the temporal lobe and posterior fossa, so recurrence of abscess or empyema is the main risk of delaying mastoidectomy. Surgery should be done as soon as the patient is stable, often at the same admission. Cholesteatoma is usually already present rather than arising de novo. Resistance, hydrocephalus and facial palsy are not the principal consequences of delaying source control.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old man has a postoperative abscess at a craniotomy site four weeks after tumour surgery. Which empirical regimen best covers the likely organisms?`,
      options: [
        `Vancomycin plus meropenem`,
        `Ceftriaxone plus metronidazole`,
        `Benzylpenicillin alone`,
        `Amoxicillin plus clavulanate orally`,
        `Metronidazole alone`,
      ],
      correctAnswer: 0,
      explanation: `Postoperative and post-traumatic intracranial infections are most often caused by Staphylococcus aureus (including MRSA), coagulase-negative staphylococci and hospital Gram-negative bacilli including Pseudomonas. Vancomycin with an anti-pseudomonal agent such as meropenem (or ceftazidime or cefepime) is appropriate. Ceftriaxone plus metronidazole is the community-acquired regimen and misses MRSA and Pseudomonas. Penicillin alone and oral co-amoxiclav are inadequate. Metronidazole alone covers only anaerobes.`,
    },
    {
      id: 'q22',
      question: `A 29-year-old woman at 24 weeks of gestation presents with headache, fever and a focal seizure. She has chronic sinusitis. MRI is available. Which approach is most appropriate?`,
      options: [
        `Avoid all imaging until after delivery`,
        `Treat as eclampsia with magnesium sulfate alone`,
        `Defer surgery until after delivery regardless of findings`,
        `Gentamicin plus doxycycline as empirical therapy`,
        `Urgent MRI without gadolinium, drainage if indicated, and ceftriaxone plus metronidazole`,
      ],
      correctAnswer: 4,
      explanation: `Pregnancy does not change the principle that suspected intracranial suppuration needs urgent imaging and treatment; maternal survival comes first. MRI without gadolinium is preferred, drainage is performed when indicated, and cephalosporins with metronidazole are generally acceptable. Delaying imaging or surgery risks the lives of mother and fetus. Eclampsia is a differential at this gestation but fever and sinusitis point to infection. Gentamicin and doxycycline carry fetal toxicity and poor brain penetration and are inappropriate.`,
    },
    {
      id: 'q23',
      question: `Regarding the antibiotic duration for a surgically drained single bacterial brain abscess in a stable adult, which statement best reflects current European (ESCMID 2024) guidance?`,
      options: [
        `Two weeks of intravenous antibiotics in total is sufficient`,
        `Antibiotics should continue until all enhancement disappears on MRI`,
        `Around 6 weeks in total, with an early switch to suitable oral drugs possible in selected patients`,
        `Lifelong oral antibiotic prophylaxis is required`,
        `Antibiotics are unnecessary after complete drainage`,
      ],
      correctAnswer: 2,
      explanation: `The ESCMID guideline suggests about 6 weeks of therapy for drained abscesses, with longer courses for undrained or multiple lesions, and accepts switching to oral drugs with good CNS penetration after about two weeks in selected stable patients. Two weeks in total is too short. Enhancement can persist for months after cure, so it is not a stopping rule. Lifelong prophylaxis is not required. Drainage does not sterilise the surrounding brain, so antibiotics remain essential.`,
    },
    {
      id: 'q24',
      question: `A 60-year-old diabetic man in ketoacidosis develops facial pain, proptosis, a black necrotic area on the palate and then confusion. CT shows sinus opacification with bone erosion and a frontal lobe lesion. What is the most likely diagnosis?`,
      options: [
        `Cavernous sinus thrombosis from staphylococcal facial infection`,
        `Rhino-orbito-cerebral mucormycosis`,
        `Nocardial brain abscess`,
        `Tuberculous abscess`,
        `Streptococcal frontal subdural empyema`,
      ],
      correctAnswer: 1,
      explanation: `Black necrotic tissue on the palate or turbinates with sinus and orbital involvement in a patient with diabetic ketoacidosis is the hallmark of rhino-orbito-cerebral mucormycosis, which invades vessels and spreads into the frontal lobe. It needs urgent radical debridement and amphotericin B. Cavernous sinus thrombosis causes proptosis and ophthalmoplegia but not palatal necrosis. Nocardia and tuberculosis do not produce this rapid rhinocerebral necrosis. A streptococcal empyema would not explain the necrotic eschar.`,
    },
    {
      id: 'q25',
      question: `A 13-year-old boy in a district hospital without CT has frontal sinusitis, high fever, neck stiffness, a left focal seizure and left hemiparesis. GCS is 12. The nearest neurosurgical unit with CT is four hours away. What is the most appropriate immediate action?`,
      options: [
        `Lumbar puncture to confirm meningitis before antibiotics`,
        `Oral antibiotics and review in 48 hours`,
        `Dexamethasone alone and observation`,
        `Start IV ceftriaxone and metronidazole, control seizures, and arrange urgent transfer`,
        `Await a skull radiograph before deciding on transfer`,
      ],
      correctAnswer: 3,
      explanation: `The picture strongly suggests subdural empyema. Where imaging is unavailable, the clinical diagnosis must drive treatment: start high-dose IV ceftriaxone and metronidazole after blood cultures, protect the airway, control seizures and transfer urgently for imaging and drainage. Lumbar puncture is dangerous with focal signs and depressed consciousness. Oral antibiotics and delay are inadequate for a rapidly fatal condition. Steroids alone do not treat infection. A skull radiograph wastes time and cannot show the empyema.`,
    },
  ],
};

export default article;
