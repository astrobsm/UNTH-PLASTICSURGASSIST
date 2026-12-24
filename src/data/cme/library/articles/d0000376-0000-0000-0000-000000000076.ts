import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Skin Cancer Surgery: BCC, SCC and Melanoma',

  overview: `Skin cancer is the commonest group of malignancies in the world, and three tumours account for almost all of it: **basal cell carcinoma (BCC)**, **cutaneous squamous cell carcinoma (cSCC)** and **cutaneous melanoma**. The first two arise from keratinocytes and are grouped together as keratinocyte carcinomas or non-melanoma skin cancer (NMSC); melanoma arises from melanocytes, the pigment cells of the basal epidermis. In fair-skinned populations NMSC is so common that it is often excluded from cancer registries, while melanoma, though far less frequent, causes most skin cancer deaths.

The picture in Nigeria is different, and a surgeon trained only from Western textbooks will be caught out. In our patients, whose skin is protected by abundant eumelanin, sun-induced BCC is uncommon except in people with **oculocutaneous albinism**, who develop multiple keratinocyte cancers on the face, neck and forearms from early adult life. Squamous cell carcinoma is the skin cancer we see most often, and much of it arises not from sunlight but from **chronic scars and ulcers**: old burn scars, chronic leg ulcers, osteomyelitis sinuses and long-neglected wounds (the Marjolin ulcer). Melanoma in black Africans is predominantly **acral lentiginous melanoma** of the sole of the foot, the palm and the nail unit, and it is typically brought to hospital late, thick, ulcerated and often with palpable groin nodes, after months of treatment as a "wound that will not heal" or a "chronic foot infection".

The surgeon therefore needs three things. First, the diagnostic discipline to biopsy any non-healing ulcer, any changing pigmented lesion and any nodule in a scar. Second, a clear understanding of the biology of each tumour, because BCC almost never metastasises, cSCC metastasises to nodes in a minority, and melanoma can spread widely from a primary only a few millimetres thick. Third, a command of the surgical principles: correct biopsy, margins based on evidence, management of regional nodes, and reconstruction that does not compromise oncological clearance.

This lecture defines the three tumours and describes their epidemiology, the relevant anatomy of the skin and the biology of carcinogenesis. It then deals with BCC, cSCC and melanoma in turn, covering classification, clinical diagnosis, investigation, staging and surgical management, including sentinel lymph node biopsy and lymphadenectomy. It closes with systemic therapy for advanced melanoma, reconstruction after excision, special patient groups and the realities of practice in a resource-limited setting such as ours.`,

  learningObjectives: [
    'Define basal cell carcinoma, cutaneous squamous cell carcinoma and melanoma, and contrast their global epidemiology with the pattern seen in Nigeria and West Africa.',
    'Describe the risk factors and premalignant conditions for skin cancer, including albinism, xeroderma pigmentosum, chronic scars (Marjolin ulcer) and immunosuppression.',
    'Recognise the clinical subtypes of BCC, cSCC and melanoma, and apply the ABCDE criteria and the features of acral and subungual melanoma to clinical diagnosis.',
    'Plan the correct biopsy of a suspected skin cancer and interpret the key elements of a histopathology report, including Breslow thickness, ulceration, margins and perineural invasion.',
    'Stage melanoma using the AJCC 8th edition and stratify cSCC and BCC into low-risk and high-risk groups to choose treatment.',
    'State evidence-based surgical margins for BCC, cSCC and melanoma, and explain the indications for Mohs micrographic surgery.',
    'Explain the indications, technique and implications of sentinel lymph node biopsy, and the current place of completion and therapeutic lymph node dissection.',
    'Outline adjuvant and systemic therapy for high-risk and advanced melanoma and cSCC, and adapt management to resource-limited settings.',
  ],

  sections: [
    {
      title: 'Definitions and Epidemiology',
      content: `Skin cancers are classified by the cell of origin. The keratinocyte carcinomas (BCC and cSCC) arise from epidermal keratinocytes or adnexal stem cells; melanoma arises from melanocytes; and a long tail of rare tumours (Merkel cell carcinoma, dermatofibrosarcoma protuberans, adnexal carcinomas, cutaneous lymphoma, Kaposi sarcoma and angiosarcoma) make up the remainder. This lecture concentrates on the three common tumours, but every surgeon must remember the rare ones when a lesion does not behave as expected.

| Tumour | Cell of origin | Typical behaviour | Main route of spread |
|---|---|---|---|
| Basal cell carcinoma | Basal keratinocytes and follicular stem cells | Slow, locally destructive | Local invasion; metastasis is very rare |
| Squamous cell carcinoma | Suprabasal keratinocytes | Locally invasive, can metastasise | Lymphatic to regional nodes; perineural |
| Melanoma | Melanocytes | Unpredictable, can metastasise early | Lymphatic and haematogenous |`,
      subsections: [
        {
          title: 'Global burden',
          content: `- BCC is the most common cancer in humans worldwide, followed by cSCC; together they far outnumber all other cancers in fair-skinned populations, with the highest rates in Australia and New Zealand.
- The ratio of BCC to cSCC in white populations is roughly 4 to 1, and both rise steeply with age and cumulative ultraviolet (UV) exposure.
- Melanoma is much less common but causes the majority of skin cancer deaths. Its incidence rose for decades in white populations, although rates in younger cohorts in Australia have begun to fall after sustained public health campaigns.
- In fair-skinned people the commonest melanoma subtype is superficial spreading melanoma on the trunk and limbs, driven by intermittent intense sun exposure and sunburn.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `The hospital-based literature from Nigerian centres, including Enugu, Ibadan, Lagos, Zaria and Jos, is consistent in its pattern, even though population-based registries remain incomplete:

- **Skin cancer is less common** in dark-skinned Africans than in white populations, because epidermal eumelanin absorbs and scatters UV radiation.
- **Squamous cell carcinoma is the commonest skin cancer** in most Nigerian series. A large proportion arises in chronic scars and ulcers rather than on sun-exposed skin, and the lower limb is a frequent site.
- **People with albinism** are the important exception. Lacking melanin in a tropical climate, they develop actinic damage in childhood and multiple cSCC and BCC on the head, neck and upper limbs from the second and third decades of life. Skin cancer is a major cause of premature death in this group.
- **Melanoma** is uncommon but carries a poor outcome. The acral lentiginous subtype predominates, most often on the sole and heel, and patients typically present with thick, ulcerated primaries and nodal or distant disease.
- **Late presentation** is the rule: the lesion has often been treated with herbal applications, caustics or repeated dressings for months, and the delay is driven by cost, distance, fear of amputation and the belief that a foot wound is an infection.
- Kaposi sarcoma, common in the HIV era, is an important differential diagnosis of pigmented or vascular nodules of the lower limb.`,
        },
      ],
    },
    {
      title: 'Skin Anatomy, Carcinogenesis, Risk and Precursors',
      content: `A working knowledge of skin structure explains how these tumours look, how they spread and how deep an excision must go. Many skin cancers are also preceded by a recognisable precursor, and many benign lesions mimic cancer; accurate recognition prevents both missed cancer and unnecessary surgery.`,
      subsections: [
        {
          title: 'Relevant anatomy of the skin',
          content: `- **Epidermis**: stratified squamous epithelium with five layers (basale, spinosum, granulosum, lucidum on palms and soles, and corneum). Melanocytes sit in the stratum basale, roughly one for every 4–10 basal keratinocytes depending on body site, and pass melanosomes to surrounding keratinocytes.
- **Melanin**: the number of melanocytes is similar in all races. Dark skin differs in the size, number and distribution of melanosomes and in the predominance of eumelanin, which is photoprotective.
- **Dermis**: the papillary dermis lies between the rete ridges, and the thicker reticular dermis contains the adnexa, vessels and nerves. The dermal lymphatic plexus drains to regional nodes and is the highway for nodal metastasis.
- **Subcutaneous fat and deep fascia**: excision of melanoma and high-risk cSCC usually goes down to, but not through, the deep fascia unless the tumour involves it.
- **Breslow thickness** is measured from the top of the granular layer (or the base of an ulcer) to the deepest invasive melanoma cell, which is why the granular layer is the reference point.
- **Clark levels** describe anatomical depth: level I in situ, II into the papillary dermis, III filling the papillary dermis to its junction with the reticular dermis, IV into the reticular dermis, and V into subcutaneous fat. Clark level is no longer used in AJCC staging.`,
        },
        {
          title: 'Mechanisms of carcinogenesis',
          content: `- **UV radiation**: UVB causes direct DNA damage (cyclobutane pyrimidine dimers producing characteristic C to T transitions), while UVA generates reactive oxygen species and is immunosuppressive. Cumulative chronic exposure drives cSCC and lentigo maligna; intermittent intense exposure in childhood is linked to BCC and superficial spreading melanoma.
- **BCC**: almost all have activation of the **Hedgehog signalling pathway**, usually through loss of function of PTCH1 or activating mutation of SMO. This is the target of the drugs vismodegib and sonidegib.
- **cSCC**: develops through a stepwise sequence from actinic keratosis to SCC in situ to invasive SCC, with early TP53 mutation and later NOTCH and CDKN2A changes.
- **Melanoma**: about half of cutaneous melanomas in white populations carry a BRAF V600 mutation, and a smaller proportion an NRAS mutation. Acral melanomas have a different genetic profile, with fewer BRAF mutations, more frequent KIT and NRAS changes, and more copy number alterations, which matters because BRAF inhibitors help only the BRAF-mutant group.
- **Chronic scar carcinogenesis (Marjolin ulcer)**: repeated cycles of breakdown and repair, poor vascularity, chronic inflammation and the relative immune privilege of avascular scar tissue (which lacks lymphatics) are thought to allow malignant change.`,
        },
        {
          title: 'Risk factors',
          content: `| Risk factor | BCC | cSCC | Melanoma |
|---|---|---|---|
| Cumulative UV exposure | Yes | Strong | Lentigo maligna type |
| Intermittent sunburn, especially in childhood | Yes | Weak | Strong |
| Fair skin, albinism | Strong | Strong | Present but less than for cSCC |
| Chronic scars, ulcers, sinuses | Rare | Strong | Rare |
| Immunosuppression (transplant, HIV) | Increased | Greatly increased | Increased |
| Ionising radiation, arsenic | Yes | Yes | Weak |
| HPV infection | No | Periungual and genital sites | No |
| Many or atypical naevi, family history | No | No | Strong |
| Genetic syndromes | Gorlin syndrome, XP | XP, albinism, epidermolysis bullosa | XP, familial CDKN2A mutation |

Two genetic conditions deserve emphasis. **Xeroderma pigmentosum (XP)** is an autosomal recessive defect of nucleotide excision repair: children develop freckling and photosensitivity early and all three cancers from the first decade. **Basal cell naevus (Gorlin) syndrome** is autosomal dominant, caused by germline PTCH1 mutation, and produces multiple BCCs, odontogenic keratocysts of the jaw, palmar pits, calcification of the falx and skeletal anomalies; radiotherapy is avoided because it induces new BCCs in the field.`,
        },
        {
          title: 'Precursor lesions',
          content: `- **Actinic (solar) keratosis**: rough scaly patches on chronically sun-exposed skin, very common in albinos. The risk of an individual lesion progressing to cSCC is low, but a patient with many has a high cumulative risk. Treat with cryotherapy, topical 5-fluorouracil or imiquimod, or photodynamic therapy.
- **SCC in situ (Bowen disease)**: a well-demarcated, red, scaly plaque with full-thickness epidermal atypia. A small proportion progresses to invasive SCC. Treatment options include excision, curettage, cryotherapy, topical 5-fluorouracil and photodynamic therapy.
- **Keratoacanthoma**: a rapidly growing dome-shaped nodule with a central keratin plug that may regress spontaneously. Histologically it can be indistinguishable from well-differentiated SCC, so in practice it is **excised and treated as SCC**.
- **Congenital melanocytic naevi**: risk of melanoma rises with size; the risk is concentrated in large and giant naevi (projected adult size above 20 cm), especially those on the trunk with many satellite naevi.
- **Dysplastic (atypical) naevi**: markers of increased melanoma risk rather than obligatory precursors; most melanomas arise de novo.
- **Lentigo maligna**: melanoma in situ on chronically sun-damaged facial skin of the elderly; it becomes lentigo maligna melanoma when it invades.`,
        },
        {
          title: 'Differential diagnosis of a skin cancer',
          content: `| Presentation | Consider | Distinguishing points |
|---|---|---|
| Pearly nodule on the face | Nodular BCC, intradermal naevus, sebaceous hyperplasia | Telangiectasia and rolled edge favour BCC |
| Pigmented papule in dark skin | Pigmented BCC, seborrhoeic keratosis, naevus, melanoma | Dermoscopy and biopsy |
| Rapidly growing keratotic nodule | Keratoacanthoma, well-differentiated SCC | Excise; histology often cannot separate them |
| Chronic non-healing leg ulcer | Venous ulcer, tropical ulcer, Marjolin SCC, amelanotic melanoma | Everted edge, exuberant base, bleeding, nodes: biopsy |
| Black lesion on the sole | Acral melanoma, plantar haematoma, plantar wart, pigmented macule of acral skin | Asymmetry, irregular border, growth, ulceration |
| Dark nail streak | Subungual melanoma, racial melanonychia, subungual haematoma, fungal infection | Width over 3 mm, widening, Hutchinson sign |
| Purple nodules on lower limb | Kaposi sarcoma, pyogenic granuloma, amelanotic melanoma | HIV status, multiplicity, biopsy |

The rule that saves lives is simple: **any ulcer that has failed to heal after appropriate treatment for about 6 weeks, any nodule in a scar and any changing pigmented lesion must be biopsied**.`,
        },
      ],
    },
    {
      title: 'Basal Cell Carcinoma',
      content: `BCC is a slow-growing, locally invasive malignant epithelial tumour. Untreated, it erodes through skin, cartilage and bone, which earned it the name **rodent ulcer**; it can destroy the nose, the eyelids and the orbit. Metastasis is exceptionally rare, so the aim of treatment is complete local clearance with the best possible function and appearance.`,
      subsections: [
        {
          title: 'Clinical and histological subtypes',
          content: `| Subtype | Clinical appearance | Behaviour |
|---|---|---|
| Nodular | Pearly, translucent papule or nodule with telangiectasia and rolled edge; may ulcerate centrally | Commonest; well defined; low risk if small |
| Superficial | Pink or red scaly patch with a thread-like raised edge, usually on the trunk | Low risk; suitable for non-surgical treatment |
| Pigmented | Nodular BCC with brown or black pigment | Common in darker skin and albinos; mimics melanoma |
| Morphoeic (sclerosing, infiltrative) | Pale, scar-like, ill-defined plaque | High risk; extensive subclinical spread |
| Micronodular | Often looks nodular | High risk; subclinical extension |
| Basosquamous | Features of BCC and SCC | Aggressive; can metastasise |

The classic histology is nests of basaloid cells with **peripheral palisading** and retraction artefact (clefting) from the surrounding stroma.`,
        },
        {
          title: 'Risk stratification of BCC',
          content: `Treatment choice depends on the risk of recurrence, which is determined by site, size, histology and previous treatment.

- **High-risk sites (the H zone of the face)**: central face, eyelids, eyebrows, nose, lips, chin, the periauricular and auricular region, and the temples. Here embryological fusion planes allow deep spread and tissue for margins is scarce.
- **Size**: larger tumours recur more often, with greater tolerance on the trunk than on the face.
- **Histology**: morphoeic, infiltrative, micronodular and basosquamous subtypes are high risk, as is perineural invasion.
- **Ill-defined clinical borders.**
- **Recurrent tumour**, especially after radiotherapy.
- **Immunosuppression** and genetic syndromes.`,
        },
        {
          title: 'Surgical management of BCC',
          content: `Surgery is the treatment of choice for most BCCs, offering histological confirmation of clearance.

1. **Standard surgical excision**: for small, well-defined, primary nodular BCC under 2 cm, a peripheral clinical margin of **4 mm** clears the tumour in about 95% of cases (Wolf and Zitelli). For high-risk tumours wider margins are needed; guidance generally recommends at least 5–6 mm, or Mohs surgery.
2. **Depth**: excise into subcutaneous fat; over the nose or ear the plane is the perichondrium or periosteum, which must be taken if involved.
3. **Mohs micrographic surgery**: the tumour is excised in layers, the complete peripheral and deep margin is examined in horizontal frozen sections, and residual tumour is mapped and re-excised until clear. It gives the highest cure rates for high-risk and recurrent BCC while conserving tissue, and is the treatment of choice for high-risk facial BCC where available. The usual indications are: high-risk facial sites, recurrent tumour, ill-defined borders, aggressive histology (morphoeic, infiltrative, micronodular, basosquamous), perineural invasion, large tumours, and sites where tissue conservation is critical (eyelid, nasal ala, lip, ear).
4. **Excision with delayed reconstruction** (slow Mohs or staged excision with formal paraffin margins): where Mohs is unavailable, excise, dress the wound and reconstruct only when histology confirms clear margins. This is the practical alternative in most Nigerian hospitals.
5. **Incomplete excision**: re-excision is recommended for high-risk tumours, especially on the face or with a positive deep margin; a positive peripheral margin in a low-risk tumour may be observed in selected elderly patients, with clear documentation.`,
        },
        {
          title: 'Non-surgical treatment of BCC',
          content: `- **Curettage and cautery (electrodesiccation)**: for small, well-defined, low-risk nodular or superficial BCC on the trunk and limbs; not for the face or high-risk histology.
- **Topical imiquimod 5% cream**: for superficial BCC, applied once daily on 5 days a week for 6 weeks.
- **Topical 5-fluorouracil 5% cream**: for superficial BCC, applied twice daily for several weeks.
- **Photodynamic therapy**: for superficial and thin nodular BCC, with good cosmetic results.
- **Cryotherapy**: for small low-risk lesions, with no histological control.
- **Radiotherapy**: effective primary treatment for patients unfit for or declining surgery, particularly the elderly; avoided in patients under about 60 years where possible because of late radiation damage, and contraindicated in Gorlin syndrome and XP.
- **Hedgehog pathway inhibitors** (vismodegib, sonidegib): for locally advanced BCC not amenable to surgery or radiotherapy, and for the rare metastatic BCC. Muscle cramps, alopecia, dysgeusia and weight loss are common, and they are teratogenic.
- **Anti-PD-1 therapy** (cemiplimab) has been approved for advanced BCC after Hedgehog inhibitor failure.`,
        },
      ],
    },
    {
      title: 'Cutaneous Squamous Cell Carcinoma',
      content: `cSCC is a malignant tumour of keratinocytes that invades the dermis. Unlike BCC it has a real capacity to metastasise, first and usually to regional lymph nodes, and to spread along nerves. In Nigeria it is the commonest skin cancer, and its two characteristic settings are the albino patient with sun damage and the patient with a chronic scar or ulcer.`,
      subsections: [
        {
          title: 'Clinical features',
          content: `- A firm, keratotic, indurated papule, plaque or nodule that enlarges over weeks to months, often with central ulceration and crusting.
- The ulcer edge is typically **raised and everted**, the base friable and bleeding on contact, and the surrounding tissue indurated.
- Common sites: sun-exposed head and neck, ears, lower lip, dorsal hands and forearms in albinos; the lower limb in scar-related cSCC.
- Pain, paraesthesia or numbness in the distribution of a cutaneous nerve, or facial nerve weakness, suggests **perineural invasion**.
- Always examine the regional lymph nodes; in advanced Marjolin ulcer of the leg, inguinal nodes are frequently enlarged, though some enlargement is reactive to infection.
- Lip SCC: the lower lip vermilion is the commonest site; it behaves more aggressively than other cutaneous SCC.`,
        },
        {
          title: 'Marjolin ulcer',
          content: `Marjolin ulcer is the eponym for malignant change in a chronic wound or scar, most often a **burn scar**; it also arises in chronic venous or tropical ulcers, osteomyelitis sinuses, pressure sores and chronic discharging sinuses. The great majority are SCC; BCC and melanoma occur rarely.

- The latent interval between injury and malignancy is typically measured in decades, though an acute form occurs within a year or so.
- Warning signs: a change in a long-standing ulcer, with new pain, foul discharge, bleeding, rapid enlargement, exuberant granulation, everted edges or a nodule in the scar.
- Marjolin ulcers tend to be more aggressive than sun-induced cSCC and have a higher rate of nodal metastasis, partly because they present late.
- **Diagnosis** is by multiple biopsies from the edge and the base, because malignant change may be patchy; a single negative biopsy from a suspicious ulcer should not reassure.
- **Assess bone**: plain radiographs and, if available, MRI or CT, because tumours over the tibia or skull invade bone.
- **Treatment** is wide excision with a margin of about 2 cm or more (no trial defines the margin; many surgeons take 2–4 cm), with resection of involved periosteum or bone, or amputation when the tumour invades the joint or bone extensively, involves major neurovascular structures, or the limb would not be functional after excision. Clinically involved nodes need therapeutic dissection.
- **Prevention** is the real cure: early excision and grafting of deep burns, release and resurfacing of unstable scars, and prompt treatment of chronic ulcers.`,
        },
        {
          title: 'Risk stratification and staging',
          content: `cSCC is stratified into low and high risk to guide margins, imaging and adjuvant treatment. The commonly used high-risk features are:

| Domain | High-risk features |
|---|---|
| Clinical | Diameter 2 cm or more; ill-defined borders; recurrent tumour; rapid growth; arising in a scar or chronic wound; site on ear, lip, temple or other H zone; immunosuppression |
| Pathological | Thickness over 4–6 mm or invasion beyond subcutaneous fat; poor differentiation; desmoplastic, acantholytic or adenosquamous subtype; perineural invasion of a named or large-calibre nerve; lymphovascular invasion; bone invasion |

The **AJCC 8th edition** staging for cSCC of the head and neck uses the following T categories:

| T category | Criteria |
|---|---|
| T1 | Tumour smaller than 2 cm |
| T2 | Tumour 2 cm or more but smaller than 4 cm |
| T3 | Tumour 4 cm or more, or minor bone erosion, or perineural invasion (a named nerve, a nerve 0.1 mm or more in calibre, or a nerve deeper than the dermis), or deep invasion (beyond subcutaneous fat or over 6 mm) |
| T4a | Gross cortical bone or marrow invasion |
| T4b | Skull base invasion or skull base foramen involvement |

The **Brigham and Women's Hospital** system is an alternative that stratifies T2 tumours by the number of high-risk factors and predicts nodal metastasis well. Overall, nodal metastasis occurs in only a small percentage of cSCC, but the risk rises sharply with these high-risk features.`,
        },
        {
          title: 'Surgical management of cSCC',
          content: `1. **Confirm the diagnosis** with an incisional or punch biopsy of the edge for large lesions, or excisional biopsy for small ones.
2. **Stage the patient**: palpate the nodes; ultrasound of the nodal basin with fine-needle aspiration if nodes are suspicious; CT or MRI for high-risk tumours, bone invasion or suspected perineural spread.
3. **Excise with margins**: about **4 mm** for small low-risk tumours, and **6 mm or more** for high-risk tumours (Brodland and Zitelli); British Association of Dermatologists guidance suggests 10 mm for very high-risk tumours. Marjolin ulcers need wider margins as above. Mohs surgery is an alternative for high-risk facial cSCC.
4. **Depth**: into subcutaneous fat for small tumours, and down to fascia, perichondrium or periosteum for deep or high-risk tumours, taking these layers if involved.
5. **Nodes**: clinically or radiologically involved nodes need therapeutic lymph node dissection (neck dissection, superficial parotidectomy for parotid nodes, axillary or inguinal dissection). Sentinel node biopsy in high-risk cSCC is investigational and not standard practice.
6. **Adjuvant radiotherapy** is considered for positive margins that cannot be re-excised, extensive perineural invasion, multiple involved nodes or extracapsular spread, and very high-risk primaries.
7. **Advanced disease**: cemiplimab and pembrolizumab (anti-PD-1 antibodies) produce durable responses in locally advanced or metastatic cSCC not curable by surgery or radiotherapy; platinum chemotherapy and cetuximab are older alternatives with modest benefit. In the adjuvant setting, the C-POST trial reported improved disease-free survival with cemiplimab after surgery and radiotherapy for selected very high-risk cSCC; access and guideline adoption vary.
8. **Follow-up**: most recurrences and nodal metastases of cSCC appear within 2 years, so high-risk patients are reviewed every 3–6 months in that period, with examination of the scar and the draining nodes.`,
        },
      ],
    },
    {
      title: 'Melanoma: Pathology and Clinical Diagnosis',
      content: `Melanoma is a malignant tumour of melanocytes. It most often arises in the skin, but also on mucosal surfaces (oral cavity, nasal sinuses, anorectum, vulva and vagina) and in the eye (uveal melanoma). Cutaneous melanoma grows in two phases: a **radial growth phase**, in which malignant cells spread horizontally within the epidermis and superficial papillary dermis with little metastatic potential, and a **vertical growth phase**, in which an expanding dermal nodule develops the capacity to metastasise. The clinical subtypes differ chiefly in the length of the radial phase.`,
      subsections: [
        {
          title: 'Clinical subtypes of melanoma',
          content: `| Subtype | Proportion and setting | Features |
|---|---|---|
| Superficial spreading | Commonest in white populations; trunk in men, legs in women | Long radial phase; flat irregular pigmented lesion that later develops a nodule |
| Nodular | Second commonest in white populations | Vertical growth from the outset; dark raised nodule, often ulcerated, may be amelanotic; presents thick |
| Lentigo maligna melanoma | Elderly, chronically sun-damaged face | Very long radial phase as lentigo maligna |
| Acral lentiginous | Small proportion in white populations; the commonest subtype in black Africans and many Asian populations | Palms, soles and nail unit; not related to UV exposure |
| Desmoplastic | Rare; head and neck of elderly | Often amelanotic, scar-like, neurotropic |
| Amelanotic (any subtype) | Uncommon | Pink or skin-coloured; frequently misdiagnosed as a granuloma or ulcer |

**Acral lentiginous melanoma** is the type a Nigerian surgeon will see most. It appears as an irregular brown-black macule on the sole, heel or palm that later becomes a raised, often ulcerated, fungating mass, sometimes with satellite nodules and in-transit deposits up the leg. Because acral skin is thick and the patient may regard dark plantar marks as normal, diagnosis is usually late.`,
        },
        {
          title: 'The ABCDE criteria and other aids',
          content: `The **ABCDE** criteria help identify suspicious pigmented lesions:

- **A, Asymmetry**: one half does not mirror the other.
- **B, Border irregularity**: notched, ragged or blurred edges.
- **C, Colour variation**: several shades of brown and black, with red, white or blue areas.
- **D, Diameter**: greater than 6 mm, although melanomas can be smaller.
- **E, Evolution**: change in size, shape, colour, elevation, or new symptoms such as itching or bleeding.

The **Glasgow 7-point checklist**, used in the UK, gives two points each to the major features (change in size, irregular shape, irregular colour) and one point each to minor features (diameter 7 mm or more, inflammation, oozing or crusting, change in sensation); a score of 3 or more prompts urgent referral. The **"ugly duckling" sign** describes a naevus that looks different from the patient's other naevi. Nodular melanoma often fails the ABCDE test, so the additional **EFG** rule (elevated, firm and growing for more than a month) is useful.

**Dermoscopy** improves diagnostic accuracy in trained hands. On acral skin, a **parallel ridge pattern** (pigment on the ridges of the dermatoglyphics) favours melanoma, whereas benign acral naevi show pigment in the furrows.`,
        },
        {
          title: 'Subungual melanoma',
          content: `Subungual melanoma, a form of acral melanoma, most often affects the thumb and the great toe.

- It presents as a **longitudinal pigmented band (melanonychia)** that widens, darkens or becomes irregular, or as nail dystrophy, splitting, a non-healing nail bed lesion or a mass lifting the nail.
- **Hutchinson sign**: extension of pigment onto the proximal or lateral nail fold, a strong clue to melanoma.
- A band wider than 3 mm, a band that widens proximally, variegated colour and involvement of a single digit in an adult are suspicious.
- In dark-skinned people, multiple thin, uniform pigmented bands on several nails are common and usually benign (racial or ethnic melanonychia).
- Differential diagnosis includes subungual haematoma (which grows out with the nail), onychomycosis, paronychia and pyogenic granuloma. Subungual melanoma is often mistaken for chronic paronychia or an ingrown toenail, so a non-healing nail lesion must be biopsied.
- **Diagnosis** requires nail avulsion and a biopsy of the **nail matrix**, the origin of the pigment, ideally by a surgeon familiar with the nail unit.`,
        },
      ],
    },
    {
      title: 'Biopsy and Histopathology of Pigmented Lesions',
      content: `A correct biopsy is the most important step in managing a suspected melanoma. A poorly planned biopsy can make the pathology impossible to interpret, prevent accurate measurement of thickness, distort lymphatic drainage for sentinel node mapping, and force a larger excision than necessary.`,
      subsections: [
        {
          title: 'Principles of biopsy',
          content: `1. **Excisional biopsy is preferred**: an elliptical excision of the whole lesion with a **1–3 mm clinical margin** of normal skin and a cuff of subcutaneous fat. This gives the pathologist the entire lesion and allows accurate Breslow thickness.
2. **Orient the ellipse** so that a later wide local excision can be closed easily: on the limbs, along the long axis of the limb (parallel to the lymphatics); on the head and neck, in the relaxed skin tension lines.
3. **Avoid wide margins and flaps at the biopsy stage**. A flap or graft moves tissue and alters lymphatic drainage, making re-excision and sentinel node mapping unreliable.
4. **Incisional or punch biopsy** of the thickest or most raised part is acceptable for large lesions, lesions on the face, palm, sole, ear or digit, and when excision would be disfiguring. It does not worsen prognosis, but it may underestimate thickness, so sample the most suspicious area.
5. **Never shave or curette a suspected melanoma** with a superficial shave that transects the base; thickness cannot then be measured.
6. **Never destroy a pigmented lesion** (cryotherapy, laser, caustics) without histology.
7. Send the specimen in formalin with a full clinical history, site, size and the clinical question.`,
        },
        {
          title: 'The melanoma pathology report',
          content: `A minimum dataset, as recommended by international pathology bodies, includes:

| Feature | Why it matters |
|---|---|
| Breslow thickness (mm, to 0.1 mm) | The strongest predictor of outcome in localised melanoma; determines T stage, margin and SLNB |
| Ulceration | Upstages the tumour (T a to T b) and worsens prognosis at every thickness |
| Mitotic rate (per mm squared) | Prognostic; no longer used to define T1b in the AJCC 8th edition but still reported |
| Microsatellites | Define N1c or higher disease |
| Lymphovascular and perineural invasion | Adverse features |
| Subtype and growth phase | Descriptive |
| Regression and tumour-infiltrating lymphocytes | Reported; prognostic value debated |
| Peripheral and deep margins | Guide further excision |

**Immunohistochemistry** confirms melanocytic origin in poorly differentiated or amelanotic tumours: S100 (sensitive but not specific), SOX10, and the more specific HMB-45 and Melan-A (MART-1). PRAME is increasingly used to help separate melanoma from a naevus and to assess margins in lentigo maligna. Desmoplastic melanoma is often negative for HMB-45 and Melan-A but positive for S100 and SOX10. Molecular testing for **BRAF V600** mutation is required when the patient may need adjuvant or systemic targeted therapy.`,
        },
      ],
    },
    {
      title: 'Staging and Investigation of Melanoma',
      content: `Melanoma is staged with the **AJCC 8th edition** TNM system, which was based on an international database of more than 46,000 patients. Stages I and II are localised disease, stage III is regional (nodal, satellite, microsatellite or in-transit) disease, and stage IV is distant metastasis.`,
      subsections: [
        {
          title: 'T category (AJCC 8th edition)',
          content: `| T category | Breslow thickness | Ulceration |
|---|---|---|
| Tis | Melanoma in situ | Not applicable |
| T1a | Less than 0.8 mm | Without ulceration |
| T1b | Less than 0.8 mm with ulceration, or 0.8–1.0 mm | With or without ulceration |
| T2a / T2b | More than 1.0 mm to 2.0 mm | a = absent, b = present |
| T3a / T3b | More than 2.0 mm to 4.0 mm | a = absent, b = present |
| T4a / T4b | More than 4.0 mm | a = absent, b = present |

Key changes from the 7th edition: thickness is recorded to the nearest 0.1 mm, the T1 threshold moved to 0.8 mm, and mitotic rate was removed as a T1 criterion.`,
        },
        {
          title: 'N and M categories',
          content: `| N category | Number of nodes | In-transit, satellite or microsatellite metastases |
|---|---|---|
| N1a | One clinically occult node (found by SLNB) | Absent |
| N1b | One clinically detected node | Absent |
| N1c | No nodes | Present |
| N2a | Two or three clinically occult nodes | Absent |
| N2b | Two or three nodes, at least one clinically detected | Absent |
| N2c | One node, occult or detected | Present |
| N3a | Four or more clinically occult nodes | Absent |
| N3b | Four or more nodes with at least one clinically detected, or matted nodes | Absent |
| N3c | Two or more nodes, or matted nodes | Present |

| M category | Site of distant metastasis |
|---|---|
| M1a | Distant skin, soft tissue (including muscle) or non-regional lymph nodes |
| M1b | Lung, with or without M1a sites |
| M1c | Non-central nervous system visceral sites, with or without M1a or M1b sites |
| M1d | Central nervous system, with or without other sites |

Each M category carries a suffix (0) for normal or (1) for raised serum **lactate dehydrogenase (LDH)**, which is an independent adverse prognostic factor in stage IV disease.`,
        },
        {
          title: 'Investigation by stage',
          content: `- **Stage 0 to IIA**: full skin and nodal examination; no routine imaging or blood tests in asymptomatic patients, because the yield is very low and false positives lead to harm.
- **Stage IIB and IIC**: imaging is considered (CT of chest, abdomen and pelvis, or PET-CT, and brain MRI), particularly where adjuvant therapy is an option.
- **Stage III**: CT or PET-CT of the body, MRI of the brain, LDH, and **BRAF mutation testing** on the primary or nodal tissue.
- **Clinically suspicious nodes**: ultrasound with **fine-needle aspiration cytology** (FNAC) or core biopsy; open biopsy is avoided where possible because it contaminates the field.
- **Stage IV**: full staging imaging, LDH, BRAF testing and multidisciplinary review.
- **Ultrasound of the nodal basin** is an important surveillance tool, particularly after a positive sentinel node managed without completion dissection.`,
        },
        {
          title: 'Prognosis',
          content: `Prognosis of localised melanoma depends mainly on **Breslow thickness** and **ulceration**. Thin melanomas (T1) have an excellent outlook after adequate excision, while survival falls progressively with thickness and with ulceration at every thickness level. Stage II tumours that are thick and ulcerated (stage IIC) have a worse prognosis than some stage IIIA tumours, a paradox that explains why adjuvant therapy is now offered to selected stage II patients.

In stage III disease, the number of involved nodes, whether they were clinically detected or occult, and the presence of in-transit or microsatellite disease determine outcome. Sentinel node status is the single most powerful prognostic factor in clinically node-negative patients. In stage IV disease the site of metastasis and LDH matter most, although outcomes have improved dramatically with immunotherapy.

The poor results reported from African series reflect the stage at presentation (thick, ulcerated acral tumours with nodal disease) and limited access to modern systemic therapy. Acral melanoma may also carry less favourable biology and responds less well to immunotherapy than sun-related melanoma, but late presentation remains the dominant, and the correctable, cause.`,
        },
      ],
    },
    {
      title: 'Surgical Management of Primary Melanoma',
      content: `Once the diagnosis is confirmed on biopsy, the definitive treatment of the primary tumour is **wide local excision (WLE)** with a margin determined by Breslow thickness, combined in appropriate patients with sentinel lymph node biopsy performed at the same operation.`,
      subsections: [
        {
          title: 'Recommended excision margins',
          content: `| Breslow thickness | Recommended clinical margin |
|---|---|
| In situ | 0.5–1 cm (lentigo maligna may need more, or staged excision) |
| 1.0 mm or less | 1 cm |
| More than 1.0 mm to 2.0 mm | 1–2 cm |
| More than 2.0 mm | 2 cm |

These margins are measured clinically from the edge of the lesion or biopsy scar and are based on randomised trials:

- The **WHO Melanoma Group trial** (Veronesi) showed that 1 cm was as safe as 3 cm for melanoma 2 mm thick or less, in terms of survival.
- The **Intergroup Melanoma Surgical Trial** (Balch) showed that 2 cm was as safe as 4 cm for intermediate-thickness melanoma of 1–4 mm, with less need for skin grafting.
- The **Swedish Melanoma Study Group trial** (Cohn-Cedermark and colleagues, 2000) and a French trial showed 2 cm equal to 5 cm for melanoma of about 0.8–2.0 mm.
- The **Scandinavian and European trial** (Gillgren and colleagues, 2011) showed 2 cm equal to 4 cm for melanoma thicker than 2 mm.
- The **UK Melanoma Study Group trial** (Thomas and colleagues, 2004) showed that a 1 cm margin for melanoma of 2 mm or more led to more locoregional recurrence than 3 cm, and longer follow-up suggested worse melanoma-specific survival, which is why 1 cm is not used for thick melanoma.

No trial has shown that margins wider than 2 cm improve survival. Whether 1 cm is enough for tumours over 1 mm is being tested in the MelMarT-II trial (1 cm versus 2 cm). The margin guidelines differ slightly between NCCN, UK and Australian guidance, particularly for tumours of 1–2 mm, so follow your multidisciplinary team's agreed protocol.`,
        },
        {
          title: 'Operative technique of wide local excision',
          content: `1. Mark the margin around the lesion or biopsy scar with a ruler before infiltration, then design an ellipse with a length about three times its width, oriented along the limb axis or relaxed skin tension lines.
2. If SLNB is planned, inject the radiotracer and blue dye before the WLE, because excision first disrupts the lymphatics.
3. Excise full thickness of skin and subcutaneous fat **down to, but not including, the deep fascia**. Removing the fascia has not been shown to improve outcome and adds morbidity. Include fascia only if the tumour is close to or involves it.
4. Mark the specimen orientation with sutures for the pathologist.
5. Change gloves and instruments between the WLE and node procedures where there is any risk of seeding.
6. Close directly when possible; otherwise use a skin graft or local flap. Defer complex flaps on the face until clear margins are confirmed, or use a graft that allows inspection of the bed.`,
        },
        {
          title: 'Special sites',
          content: `- **Sole and heel**: wide excision often leaves a defect over a weight-bearing area. Full-thickness skin grafts or split-thickness grafts are acceptable on non-weight-bearing instep skin; the heel is better resurfaced with a **medial plantar artery flap** or other durable local flap, or a free flap, to provide sensate glabrous skin that withstands walking.
- **Subungual melanoma of a finger or toe**: invasive subungual melanoma has traditionally been treated by amputation proximal to the nail apparatus, usually at the **distal interphalangeal joint for fingers** and the **interphalangeal joint for the thumb**, preserving length where possible. There is no evidence that more proximal amputation (for example ray amputation) improves survival. For in situ or very thin lesions, digit-preserving wide excision of the whole nail unit down to bone with skin grafting is increasingly used.
- **Great toe**: amputation at the metatarsophalangeal level or through the proximal phalanx is commonly used for invasive subungual melanoma.
- **Face**: anatomical constraints (eyelid, nose, lip) may force narrower margins; staged excision with paraffin margins is used for lentigo maligna.
- **Lentigo maligna**: subclinical spread along the atypical junction is common, so a 5 mm margin often fails. Staged (square or perimeter) excision with permanent sections before reconstruction is preferred. Topical imiquimod (off-label) or radiotherapy is reserved for patients unfit for or declining surgery, and needs biopsy-confirmed absence of invasion and long follow-up.
- **Ear**: wedge excision or partial auriculectomy as determined by the margin.`,
        },
        {
          title: 'Locoregional recurrence and in-transit disease',
          content: `In-transit metastases are deposits in the dermal and subcutaneous lymphatics between the primary and the regional node basin. They are common in thick acral melanomas of the lower limb.

- **Few lesions**: surgical excision with clear margins.
- **Multiple limb lesions**: **isolated limb perfusion** or **isolated limb infusion** with melphalan, which deliver high-dose chemotherapy to the isolated limb circulation.
- **Intralesional therapy**: talimogene laherparepvec (T-VEC), an oncolytic herpes virus, for injectable lesions.
- **Systemic immunotherapy** is now commonly used for in-transit disease, because it is a marker of systemic risk.
- **Major amputation** for melanoma is rarely indicated and rarely curative; it is reserved for palliation of a fungating, bleeding, infected or painful limb when other options are exhausted.`,
        },
      ],
    },
    {
      title: 'Regional Lymph Nodes in Melanoma',
      content: `Melanoma spreads first to the regional lymph nodes in most patients, and nodal status is the most powerful prognostic factor in localised disease. Management depends on whether the nodes are **clinically negative** (staged by sentinel lymph node biopsy) or **clinically positive** (treated by therapeutic dissection or neoadjuvant systemic therapy).`,
      subsections: [
        {
          title: 'Sentinel lymph node biopsy: concept and indications',
          content: `The sentinel lymph node (SLN) is the first node to receive lymphatic drainage from the primary tumour, and its status predicts the status of the rest of the basin.

**Indications** (NCCN and similar guidance) in patients with **clinically and radiologically node-negative** disease:

- **T1a (under 0.8 mm, not ulcerated)**: SLNB is generally not recommended, because the yield is very low.
- **T1b (0.8–1.0 mm, or under 0.8 mm with ulceration)**: discuss and consider SLNB.
- **T2 and above (over 1.0 mm)**: discuss and offer SLNB.
- SLNB is **not** indicated for melanoma in situ, or when nodes are clinically involved (in which case FNAC is used).

**Value of SLNB**:

- Accurate staging and prognosis: it is the strongest prognostic factor in clinical stage I and II.
- Selection for adjuvant systemic therapy.
- Regional disease control.
- The **MSLT-I trial** (Morton and colleagues, 2014) found no melanoma-specific survival benefit for the whole population from SLNB with completion dissection compared with observation, but showed improved disease-free survival and, in patients with intermediate-thickness tumours and nodal metastases, better distant disease-free and melanoma-specific survival when nodes were treated early.`,
        },
        {
          title: 'Technique of sentinel node biopsy',
          content: `1. **Preoperative lymphoscintigraphy**: technetium-99m labelled colloid is injected intradermally around the primary or biopsy scar, and imaging shows the draining basin(s) and the SLN. Drainage can be unpredictable, especially from the trunk and head and neck, and may go to more than one basin or to interval nodes.
2. **Blue dye**: patent blue or isosulfan blue (or methylene blue) is injected intradermally at the start of surgery.
3. A handheld gamma probe localises the hot node through the skin; a small incision is made, and the blue and/or radioactive nodes are removed. All nodes with counts above about 10% of the hottest node are usually taken.
4. The **combination of radiotracer and blue dye** has the highest identification rate. Blue dye alone performs worse and is not recommended as the standard where radiotracer is available.
5. The nodes are examined by serial sectioning and immunohistochemistry.
6. **Complications**: seroma, wound infection, lymphoedema (much less than after full dissection), and allergic or anaphylactic reactions to blue dye. Blue dye also stains the skin for months and causes a false low reading on pulse oximetry.`,
        },
        {
          title: 'The positive sentinel node',
          content: `Historically, a positive SLN led to **completion lymph node dissection (CLND)**. Two randomised trials changed practice:

- **MSLT-II** (Faries and colleagues, 2017): immediate CLND did not improve melanoma-specific survival compared with ultrasound surveillance of the basin, though it improved regional control and staging information, at the cost of more lymphoedema.
- **DeCOG-SLT** (Leiter and colleagues, 2016): similarly, no survival benefit from CLND.

**Current practice**: most patients with a positive SLN are managed with **nodal ultrasound surveillance** (every 4–6 months for the first 2–3 years) and considered for **adjuvant systemic therapy**, with CLND reserved for selected cases. Surveillance requires reliable access to skilled ultrasound and close follow-up; where these are not available, CLND remains a reasonable choice after discussion.`,
        },
        {
          title: 'Therapeutic lymph node dissection',
          content: `For **clinically or radiologically involved nodes** confirmed by FNAC or core biopsy, the standard surgical treatment is therapeutic lymph node dissection, increasingly preceded by **neoadjuvant immunotherapy** in centres with access to it (the SWOG S1801 trial with pembrolizumab and the NADINA trial with ipilimumab plus nivolumab showed improved event-free survival with neoadjuvant immunotherapy compared with upfront surgery followed by adjuvant therapy).

| Basin | Operation | Key points |
|---|---|---|
| Groin | Superficial inguinal (inguinofemoral) dissection, with deep ilio-obturator dissection when pelvic nodes are involved on imaging, Cloquet node is positive, or many superficial nodes are involved | Sartorius transposition to cover the femoral vessels; high rates of wound breakdown, seroma and lymphoedema |
| Axilla | Complete dissection of levels I–III | Preserve long thoracic and thoracodorsal nerves and the axillary vein |
| Neck | Comprehensive or selective neck dissection guided by drainage pattern; parotidectomy if parotid nodes involved | Drainage from scalp and face is unpredictable |

Groin dissection is the operation most often needed in Nigerian practice, because acral melanoma of the foot drains to the inguinal nodes. **Complications** include wound infection and flap necrosis (common), seroma, lymphocele, lymphoedema of the leg, femoral nerve injury and, rarely, femoral vessel blow-out. Careful skin flap handling, closed suction drainage, early mobilisation with compression and limb elevation reduce morbidity.`,
        },
      ],
    },
    {
      title: 'Systemic Therapy, Adjuvant Treatment and Follow-up',
      content: `The past fifteen years have transformed the outlook for advanced melanoma. Before 2011, metastatic melanoma was treated with dacarbazine, which produced responses in a small minority and no survival benefit. **Immune checkpoint inhibitors** and **BRAF/MEK targeted therapy** now give long-term survival to a large proportion of patients with stage IV disease, and have been moved into the adjuvant and neoadjuvant settings.`,
      subsections: [
        {
          title: 'Systemic agents for melanoma',
          content: `| Class | Drugs | Key points |
|---|---|---|
| Anti-PD-1 antibodies | Pembrolizumab, nivolumab | Backbone of adjuvant and advanced treatment |
| Anti-CTLA-4 antibody | Ipilimumab | Combined with nivolumab for advanced disease; more toxicity |
| Anti-LAG-3 combination | Nivolumab with relatlimab | Option for advanced disease |
| BRAF and MEK inhibitors | Dabrafenib with trametinib; vemurafenib with cobimetinib; encorafenib with binimetinib | Only for BRAF V600-mutant melanoma; rapid responses, but resistance often develops |
| Adoptive cell therapy | Tumour-infiltrating lymphocytes (lifileucel) | After failure of anti-PD-1 therapy in specialist centres; needs surgical harvest of a tumour deposit |
| KIT inhibitors | Imatinib | Selected KIT-mutant acral or mucosal melanoma |
| Cytotoxic chemotherapy | Dacarbazine, temozolomide | Low response rates; used when nothing else is accessible |

**Immune-related adverse events** can affect any organ: colitis, hepatitis, pneumonitis, thyroiditis and hypophysitis are the most common, and the surgeon may be the first to see them, for example as diarrhoea mistaken for infection or adrenal crisis at induction of anaesthesia. Management depends on grade: mild events are monitored with the drug continued, while moderate to severe events need the drug withheld and corticosteroids (with other immunosuppressants for refractory cases), under oncology guidance. Endocrine deficits such as hypophysitis and adrenal insufficiency are often permanent and need lifelong replacement, including stress-dose steroid cover for surgery.`,
        },
        {
          title: 'Adjuvant and neoadjuvant therapy',
          content: `- **Resected stage III melanoma**: one year of adjuvant **anti-PD-1 therapy** (pembrolizumab, KEYNOTE-054; nivolumab, CheckMate 238) or, for BRAF V600-mutant tumours, **dabrafenib plus trametinib** (COMBI-AD), each of which reduces the risk of recurrence substantially.
- **Resected stage IIB and IIC melanoma**: adjuvant pembrolizumab or nivolumab reduces recurrence and is now offered in many countries.
- **Resected stage IV**: adjuvant nivolumab is an option.
- **Neoadjuvant immunotherapy** for clinically detected, resectable stage III disease is increasingly the standard in well-resourced centres, with surgery after a short course.
- **Interferon alfa**, once used as adjuvant therapy, has been abandoned because of toxicity and marginal benefit.
- **Adjuvant radiotherapy** to the nodal basin improves regional control after dissection of extensive nodal disease, but does not improve survival; it is now used selectively.`,
        },
        {
          title: 'Follow-up after treatment',
          content: `Follow-up aims to detect recurrence and new primary melanomas, and to educate the patient.

- **Self-examination**: teach patients to examine their skin, scar and nodal basins every month.
- **Clinical review**: for stage I, every 3–6 months for a few years and then annually; for stage II and III, more often, typically every 3 months for the first 2–3 years, with imaging according to local protocol.
- **Nodal ultrasound** for patients with a positive SLN not treated by CLND.
- **Second primary**: patients with one melanoma have an increased lifetime risk of another, and keratinocyte cancer patients frequently develop new tumours, especially albinos and transplant recipients.
- **Sun protection** for all patients, particularly those with albinism.`,
        },
      ],
    },
    {
      title: 'Reconstruction After Skin Cancer Excision',
      content: `The guiding principle is **oncological clearance first, reconstruction second**. A beautiful flap that hides residual tumour is a failure. Reconstruction follows the reconstructive ladder (or elevator), choosing the simplest method that gives a durable and acceptable result.`,
      subsections: [
        {
          title: 'Options and principles',
          content: `| Option | Best use | Cautions |
|---|---|---|
| Direct closure | Most small excisions; elliptical designs along relaxed skin tension lines | Avoid tension that distorts eyelid or lip |
| Healing by secondary intention | Concave sites (medial canthus, conchal bowl, scalp) in elderly patients | Slow; contracture near free margins |
| Split-thickness skin graft | Large defects, defects after melanoma WLE, cases where recurrence must be visible | Poor colour and contour match; needs a vascular bed |
| Full-thickness skin graft | Nasal tip, eyelid, ear; colour-matched from pre-auricular or supraclavicular skin | Needs a well-vascularised bed |
| Local flaps (advancement, rotation, transposition such as rhomboid and bilobed) | Facial defects; like tissue with best match | Only after clear margins; flaps move tissue and obscure recurrence |
| Regional and free flaps | Large or complex defects, exposed bone, the heel, scalp with calvarial exposure | Specialist expertise and longer operation |

**Practical rules**:

- When margin status is uncertain, use a **delayed reconstruction** or a temporary graft or dressing until histology is back.
- Exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium and exposed hardware will not take a graft; they need a flap or a dermal substitute.
- Lower limb defects in patients with venous disease or after Marjolin excision may need flaps; ensure good vascularity before grafting.
- In albinos with multiple tumours, preserve tissue and plan for future excisions; small grafts and direct closures are preferred over large flaps that use up donor sites.`,
        },
        {
          title: 'Complications of skin cancer surgery',
          content: `- **Incomplete excision and recurrence**: the most important complication; prevented by correct margins and histological control, and managed by re-excision or Mohs.
- **Graft or flap failure**: from haematoma, infection, shear or tension; prevented by meticulous haemostasis, bolster dressings and immobilisation.
- **Wound infection and dehiscence**, especially in the groin.
- **Functional deformity**: ectropion of the lower eyelid, lip eversion, alar notching; anticipate by choosing vector of closure and using grafts or flaps.
- **Lymphoedema** after nodal dissection: compression garments, elevation, physiotherapy and skin care.
- **Nerve injury**: facial nerve branches in facial and parotid surgery, the spinal accessory nerve in neck dissection, and the femoral nerve in groin dissection.`,
        },
      ],
    },
    {
      title: 'Special Patient Groups',
      content: `Skin cancer presents particular problems in certain groups of patients, several of which are common in our practice.`,
      subsections: [
        {
          title: 'People with albinism',
          content: `- Oculocutaneous albinism is relatively common in Nigeria, and its holders lack protective melanin in a high-UV environment.
- Actinic damage begins in childhood; keratinocyte cancers (predominantly SCC, and BCC) appear from adolescence and early adult life and are often multiple. Melanoma is uncommon.
- Management requires **lifelong surveillance**, early treatment of actinic keratoses, excision of each tumour with appropriate margins, and reconstruction that conserves tissue.
- **Prevention** is paramount: broad-brimmed hats, long sleeves, broad-spectrum sunscreen, shade and work that avoids outdoor sun exposure. Community programmes and support organisations for persons with albinism are valuable partners.
- Social issues (stigma, discrimination and physical danger in some communities) and low vision affect education, employment and health-seeking, and must be addressed.`,
        },
        {
          title: 'Children',
          content: `- Melanoma in children is rare. Many pigmented lesions in children are **Spitz naevi**, which can be histologically difficult to distinguish from melanoma; atypical Spitz tumours need expert dermatopathology.
- Large and giant congenital melanocytic naevi carry an increased risk of melanoma and of neurocutaneous melanosis; management is individualised and excision is not always necessary.
- Children with **xeroderma pigmentosum** develop all three skin cancers in the first decade; strict sun avoidance, frequent examinations and early excision are essential.
- Skin cancer in a child with albinism is a sign that sun protection has failed.`,
        },
        {
          title: 'Pregnancy',
          content: `- Melanoma is among the cancers most often diagnosed in pregnancy. Pigmented lesions may darken during pregnancy, but a changing lesion still needs biopsy, which can be performed safely under local anaesthesia.
- Stage for stage, pregnancy does not appear to worsen the prognosis of melanoma, although some studies suggest thicker tumours at diagnosis.
- **Wide local excision** can be performed under local anaesthesia during pregnancy.
- **SLNB**: low-dose technetium-99m lymphoscintigraphy gives a very low fetal dose and is considered acceptable; **isosulfan blue is avoided** because of the risk of anaphylaxis and methylene blue is avoided because of possible fetal harm. Many surgeons defer SLNB until after delivery when timing allows.
- Systemic immunotherapy and BRAF/MEK inhibitors are generally avoided in pregnancy; decisions need multidisciplinary review.
- Melanoma is one of the few tumours that can metastasise to the placenta and fetus, so the placenta should be examined histologically in women with metastatic disease.`,
        },
        {
          title: 'The elderly and the immunosuppressed',
          content: `- **Elderly patients** often have large neglected facial BCC or cSCC. Comorbidity and frailty favour treatment under local anaesthesia, healing by secondary intention or skin grafts, and primary radiotherapy when surgery is unsuitable. Age alone is not a contraindication to curative surgery.
- **Organ transplant recipients** have a many-fold increase in cSCC, which is often multiple, aggressive and metastatic. Management includes intensive surveillance, sun protection, early treatment and, with the transplant team, reduction of immunosuppression or a switch to mTOR inhibitors. Chemoprevention with oral acitretin may be considered for patients developing many tumours; oral nicotinamide reduced new keratinocyte cancers in high-risk immunocompetent patients, but its benefit in transplant recipients is unproven.
- **HIV infection**: cSCC (particularly HPV-associated anogenital and periungual tumours) and Kaposi sarcoma are more common, and keratinocyte carcinoma may behave more aggressively. Optimise antiretroviral therapy alongside cancer treatment.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `In Nigeria and much of West Africa, the major barriers to good outcomes are late presentation, cost and the limited availability of diagnostic and therapeutic resources. The principles of evidence-based surgery still apply; what changes is the means by which they are met.`,
      subsections: [
        {
          title: 'Common challenges',
          content: `- **Late presentation** with fungating tumours, bone invasion, nodal disease and infection, after treatment by traditional healers, chemists or repeated dressings.
- **Histopathology**: delayed reports and limited immunohistochemistry make it difficult to separate amelanotic melanoma from SCC or sarcoma; frozen section and Mohs surgery are rarely available.
- **Staging**: CT and MRI are costly, PET-CT is scarce, and lymphoscintigraphy with a gamma probe is not available in most centres, so standard SLNB cannot be performed.
- **Systemic therapy**: immune checkpoint inhibitors and BRAF/MEK inhibitors are very expensive and usually beyond the reach of patients paying out of pocket; BRAF testing may be unavailable.
- **Radiotherapy**: few functioning centres, long waiting lists and machine breakdowns.
- **Follow-up**: patients may not return because of distance and cost.`,
        },
        {
          title: 'Adapted management strategies',
          content: `1. **Make the diagnosis early**: train primary care workers, nurses and dressing clinics to refer chronic ulcers, scar nodules and changing pigmented lesions; biopsy any ulcer that has not healed in 6 weeks.
2. **Biopsy before major surgery**: never amputate or perform major excision for presumed cancer without tissue diagnosis, except in rare emergencies.
3. **Use paraffin margins**: where Mohs is unavailable, perform excision with delayed reconstruction (dressing or temporary graft) until clear margins are confirmed.
4. **Stage clinically and with affordable tools**: careful nodal examination, ultrasound with FNAC, chest radiograph and abdominal ultrasound where CT is unaffordable.
5. **Regional nodes without SLNB facilities**: clinically node-negative patients may be managed by careful clinical and ultrasound surveillance of the basin, with therapeutic dissection for nodal recurrence. Blue-dye-only SLNB has a lower identification rate and should be undertaken only with audit of results. Elective dissection of clinically negative nodes is not recommended as routine, because trials have not shown a survival benefit.
6. **Clinically positive nodes**: confirm by FNAC and perform a well-executed therapeutic dissection, the treatment most likely to provide regional control when neoadjuvant therapy is not accessible.
7. **Advanced disease**: palliative surgery (toilet excision or amputation for fungating, bleeding or infected tumours), palliative radiotherapy and, where nothing else is available, dacarbazine; support patients to access patient assistance programmes for immunotherapy where these exist.
8. **Multidisciplinary review**: involve dermatology, pathology, radiology, oncology and palliative care, even if informally.
9. **Prevention and education**: albinism support programmes, burn care that avoids unstable scars, and public education about foot lesions in adults.`,
        },
        {
          title: 'Communication and consent',
          content: `- Discuss the diagnosis honestly, in the patient's language, with family present if the patient wishes.
- Explain the rationale for wide excision, grafting or amputation, the possibility of further surgery if margins are positive, and the need for follow-up.
- Fear of amputation is a major reason for delay and default. Explain that early surgery on a small lesion often preserves the limb, and that delay may force a larger operation or make cure impossible.
- Document consent carefully, including the risks of lymphoedema after groin dissection and of graft loss.`,
        },
      ],
    },
    {
      title: 'Summary Algorithms',
      content: `The following algorithms summarise the approach to the three tumours. They are a framework for clinical decision-making and should be adapted to the individual patient and to local multidisciplinary protocols.`,
      subsections: [
        {
          title: 'Approach to a suspected BCC or cSCC',
          content: `1. Take a history of duration, growth, previous treatment, sun exposure, scars, immunosuppression and albinism.
2. Examine the lesion (size, borders, fixity, nerve function) and the regional nodes.
3. Biopsy: excisional for small lesions, incisional or punch for large or facial lesions, multiple biopsies for chronic ulcers.
4. Stratify risk by site, size, histology, recurrence and patient factors.
5. Low risk: excision with 4 mm margins, or curettage, topical therapy or radiotherapy in selected cases.
6. High risk: Mohs surgery or excision with wider margins (6 mm or more for cSCC, at least 5–6 mm for BCC) and delayed reconstruction if margins are uncertain; image the nodes and bone where indicated.
7. Treat involved nodes by therapeutic dissection; consider adjuvant radiotherapy for adverse features.
8. Follow up for recurrence and new primaries.`,
        },
        {
          title: 'Approach to a suspected melanoma',
          content: `1. Assess with ABCDE, the 7-point checklist and dermoscopy; examine the entire skin and all nodal basins.
2. Excisional biopsy with 1–3 mm margins, oriented for later WLE; incisional biopsy for large, facial, acral or subungual lesions.
3. Obtain the pathology report with Breslow thickness, ulceration and margins; stage using AJCC 8th edition.
4. Clinically node-negative: WLE with margin by thickness, plus SLNB for T1b and above where available.
5. Clinically node-positive: confirm by FNAC, stage with imaging, then neoadjuvant immunotherapy or therapeutic lymph node dissection.
6. Positive SLN: ultrasound surveillance or CLND, and consider adjuvant therapy.
7. Stage IV: multidisciplinary review for systemic therapy, with surgery for selected oligometastases and palliation.
8. Follow up with skin and nodal examination, patient self-examination and imaging according to stage.`,
        },
      ],
    },
  ],

  keyPoints: [
    'BCC is the commonest cancer worldwide, is locally destructive and very rarely metastasises; cSCC can metastasise to regional nodes; melanoma causes most skin cancer deaths.',
    'In Nigeria, SCC is the commonest skin cancer, often arising in chronic scars and ulcers (Marjolin ulcer) or in sun-damaged skin of people with albinism.',
    'Melanoma in black Africans is mainly acral lentiginous, on the sole, palm and nail unit, and usually presents late, thick and ulcerated.',
    'Any ulcer that has not healed after about 6 weeks of appropriate treatment, any nodule in a scar and any changing pigmented lesion must be biopsied.',
    'The preferred biopsy of a suspected melanoma is excisional with 1–3 mm margins, oriented to allow later wide excision, without flaps.',
    'Breslow thickness and ulceration are the key determinants of T stage, margins, SLNB indication and prognosis in localised melanoma (AJCC 8th edition).',
    'Melanoma excision margins: in situ 0.5–1 cm, 1 mm or less 1 cm, 1–2 mm 1–2 cm, over 2 mm 2 cm, down to but not including the deep fascia.',
    'Low-risk BCC and cSCC need about 4 mm margins; high-risk tumours need wider margins (6 mm or more for cSCC) or Mohs micrographic surgery.',
    'SLNB is offered for clinically node-negative melanoma thicker than 1 mm and considered for T1b disease; it is the strongest prognostic factor in stage I–II melanoma.',
    'After a positive sentinel node, MSLT-II and DeCOG-SLT showed no survival benefit from completion dissection; ultrasound surveillance and adjuvant therapy are now standard.',
    'Adjuvant anti-PD-1 therapy or dabrafenib plus trametinib (for BRAF V600-mutant disease) reduces recurrence after resection of stage III melanoma.',
    'Reconstruction follows clearance: when margins are uncertain, delay flap reconstruction until histology confirms complete excision.',
  ],

  examTips: [
    'Know the AJCC 8th edition T categories for melanoma, especially the 0.8 mm threshold and the effect of ulceration; examiners frequently ask you to stage a described lesion.',
    'Be able to state and justify melanoma excision margins by citing the randomised trials (WHO, Intergroup, Swedish, Scandinavian, UK MSG), and explain why wider margins do not improve survival.',
    'In a clinical case of a chronic leg ulcer or burn scar, always mention Marjolin ulcer, multiple edge biopsies, bone imaging, inguinal node assessment and wide excision or amputation.',
    'Explain the difference between sentinel node biopsy (staging of clinically negative nodes), completion dissection (after a positive SLN) and therapeutic dissection (for clinically involved nodes).',
    'For the short case of a pigmented sole lesion in a Nigerian adult, describe acral lentiginous melanoma, examine the groin and the whole limb for in-transit disease, and describe excisional or incisional biopsy.',
    'List the indications for Mohs micrographic surgery and the alternative of excision with delayed reconstruction when Mohs is unavailable.',
    'Describe the features of albinism-related skin cancer and the preventive measures, which are favourite topics in West African examinations.',
  ],

  clinicalPearls: [
    'A "chronic foot infection" or "non-healing wound" on the sole of an adult Nigerian is acral melanoma until a biopsy proves otherwise.',
    'Hutchinson sign (pigment spreading onto the nail fold) is a strong clue to subungual melanoma; biopsy the nail matrix, not just the nail plate.',
    'A single negative biopsy from a suspicious chronic ulcer does not exclude Marjolin SCC; take several biopsies from the edge and the base.',
    'Inject radiotracer and blue dye before the wide local excision, because excision first disrupts the lymphatic pathway to the sentinel node.',
    'Never close a facial defect with a local flap until you are sure the margins are clear; a flap moves tissue and hides residual tumour.',
    'Inguinal lymphadenopathy in Marjolin ulcer may be reactive to infection; treat infection and confirm with FNAC before deciding on dissection.',
    'Thick ulcerated stage IIC melanoma may have a worse prognosis than some stage IIIA disease, which is why adjuvant therapy is offered for selected stage II tumours.',
    'In albinos, preserve tissue at every excision; they will need many more operations over a lifetime.',
  ],

  commonMistakes: [
    'Treating a non-healing ulcer with dressings and antibiotics for months without biopsy, delaying the diagnosis of SCC or amelanotic melanoma.',
    'Performing a shave biopsy or cauterising a suspected melanoma, making accurate measurement of Breslow thickness impossible.',
    'Excising a suspected melanoma with wide margins and a flap closure at the first operation, before the diagnosis and thickness are known.',
    'Taking 5 cm margins for melanoma or removing deep fascia routinely, adding morbidity without improving survival.',
    'Performing elective lymph node dissection for clinically negative nodes as routine, or open biopsy of a palpable node instead of FNAC.',
    'Assuming that multiple uniform pigmented nail bands in a dark-skinned adult are melanoma, or that a single widening band is benign racial pigmentation.',
    'Offering radiotherapy for BCC in patients with Gorlin syndrome or xeroderma pigmentosum, in whom it induces new tumours.',
    'Amputating a limb for presumed cancer without tissue diagnosis.',
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018. Chapter on skin and subcutaneous tissue.`,
    `Neligan PC, editor. Plastic Surgery. 4th ed. Philadelphia: Elsevier; 2018. Chapters on non-melanoma skin cancer and melanoma.`,
    `Gillgren P, Drzewiecki KT, Niin M, et al. 2-cm versus 4-cm surgical excision margins for primary cutaneous melanoma thicker than 2 mm: a randomised, multicentre trial. Lancet. 2011;378(9803):1635–1642.`,
    `Gershenwald JE, Scolyer RA, Hess KR, et al. Melanoma staging: evidence-based changes in the American Joint Committee on Cancer eighth edition cancer staging manual. CA Cancer J Clin. 2017;67(6):472–492.`,
    `Thomas JM, Newton-Bishop J, A'Hern R, et al. Excision margins in high-risk malignant melanoma. N Engl J Med. 2004;350(8):757–766.`,
    `Morton DL, Thompson JF, Cochran AJ, et al. Final trial report of sentinel-node biopsy versus nodal observation in melanoma. N Engl J Med. 2014;370(7):599–609.`,
    `Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med. 2017;376(23):2211–2222.`,
    `Leiter U, Stadler R, Mauch C, et al. Complete lymph node dissection versus no dissection in patients with sentinel lymph node biopsy positive melanoma (DeCOG-SLT): a multicentre, randomised, phase 3 trial. Lancet Oncol. 2016;17(6):757–767.`,
    `Eggermont AMM, Blank CU, Mandala M, et al. Adjuvant pembrolizumab versus placebo in resected stage III melanoma. N Engl J Med. 2018;378(19):1789–1801.`,
    `Long GV, Hauschild A, Santinami M, et al. Adjuvant dabrafenib plus trametinib in stage III BRAF-mutated melanoma. N Engl J Med. 2017;377(19):1813–1823.`,
    `Wolf DJ, Zitelli JA. Surgical margins for basal cell carcinoma. Arch Dermatol. 1987;123(3):340–344.`,
    `Brodland DG, Zitelli JA. Surgical margins for excision of primary cutaneous squamous cell carcinoma. J Am Acad Dermatol. 1992;27(2):241–248.`,
    `Nasr I, McGrath EJ, Harwood CA, et al. British Association of Dermatologists guidelines for the management of adults with basal cell carcinoma 2021. Br J Dermatol. 2021;185(5):899–920.`,
    `Keohane SG, Botting J, Budny PG, et al. British Association of Dermatologists guidelines for the management of people with cutaneous squamous cell carcinoma 2020. Br J Dermatol. 2021;184(3):401–414.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Melanoma: Cutaneous. Current version. Plymouth Meeting, PA: NCCN.`,
    `National Institute for Health and Care Excellence. Melanoma: assessment and management. NICE guideline NG14. London: NICE; 2015 (updated 2022).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 52-year-old farmer from Enugu presents with a 4-month history of a "wound" on the right heel that has not healed despite dressings and two courses of antibiotics. It is a 3 cm black, irregular, ulcerated lesion with an adjacent flat brown area. There is a firm 2 cm right inguinal node. What is the most likely diagnosis?`,
      options: [
        `Chronic plantar abscess with reactive lymphadenitis`,
        `Marjolin ulcer arising in a previous injury`,
        `Acral lentiginous melanoma with nodal metastasis`,
        `Kaposi sarcoma of the foot`,
        `Pigmented basal cell carcinoma`,
      ],
      correctAnswer: 2,
      explanation: `A black, irregular, ulcerated heel lesion with a flat brown component in an adult African is acral lentiginous melanoma until proven otherwise, and a firm inguinal node suggests regional metastasis. The radial brown area is typical of the lentiginous growth phase. A Marjolin ulcer arises in a pre-existing scar or chronic wound, which is not described, and is rarely pigmented. Kaposi sarcoma produces purplish nodules, often multiple. BCC is very rare on the sole, and an abscess would not account for the irregular pigmentation.`,
    },
    {
      id: 'q2',
      question: `A 41-year-old woman has a 9 mm changing pigmented lesion on her thigh with irregular borders and several colours. The nodes are not palpable. What is the most appropriate next step?`,
      options: [
        `Excisional biopsy with a 2 mm margin, ellipse oriented along the long axis of the thigh`,
        `Wide local excision with a 2 cm margin and rotation flap closure`,
        `Shave biopsy flush with the skin surface`,
        `Punch biopsy of the flattest, palest part of the lesion`,
        `Cryotherapy, followed by review in three months`,
      ],
      correctAnswer: 0,
      explanation: `Excisional biopsy with a 1–3 mm margin gives the pathologist the whole lesion for accurate Breslow thickness, and orientation along the limb axis allows straightforward later wide excision and preserves lymphatic drainage for sentinel node mapping. Wide excision with a flap before diagnosis over-treats benign lesions and disrupts lymphatics. A shave biopsy may transect the base. A punch from the flattest area samples the least representative part, and cryotherapy destroys tissue without histology.`,
    },
    {
      id: 'q3',
      question: `The histology of an excised trunk melanoma reports Breslow thickness 0.7 mm with ulceration, no microsatellites and clear margins. Nodes are clinically and sonographically normal. According to the AJCC 8th edition, what is the T category?`,
      options: [
        `T1a`,
        `T2a`,
        `Tis`,
        `T1b`,
        `T2b`,
      ],
      correctAnswer: 3,
      explanation: `In the AJCC 8th edition, T1a is a melanoma under 0.8 mm without ulceration, and T1b is either under 0.8 mm with ulceration or 0.8–1.0 mm regardless of ulceration. This 0.7 mm ulcerated tumour is therefore T1b. T2 categories begin above 1.0 mm, so T2a and T2b are wrong, and Tis means melanoma in situ with no dermal invasion. Mitotic rate no longer defines T1b in the 8th edition, although it is still reported.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man has a 2.6 mm thick, non-ulcerated melanoma on the forearm diagnosed by excisional biopsy. Staging shows no nodal or distant disease. What radial margin should the wide local excision achieve?`,
      options: [
        `0.5 cm`,
        `2 cm`,
        `1 cm`,
        `3 cm`,
        `5 cm`,
      ],
      correctAnswer: 1,
      explanation: `For melanoma thicker than 2 mm, a 2 cm clinical margin is recommended. The UK Melanoma Study Group trial showed that 1 cm for melanomas of 2 mm or more increased locoregional recurrence compared with 3 cm, while the Intergroup and Swedish trials showed 2 cm was as safe as 4 cm or 5 cm for survival. Margins of 3–5 cm add morbidity, grafting and cost without benefit, and 0.5 cm is appropriate only for melanoma in situ.`,
    },
    {
      id: 'q5',
      question: `A 30-year-old woman had a 1.6 mm non-ulcerated melanoma of the calf excised with narrow margins. The popliteal and inguinal nodes are impalpable and normal on ultrasound. Lymphoscintigraphy and a gamma probe are available. What should be offered with the wide local excision?`,
      options: [
        `Elective superficial and deep groin dissection`,
        `PET-CT and observation without any nodal procedure`,
        `Fine-needle aspiration of the largest inguinal node on ultrasound`,
        `Adjuvant dacarbazine chemotherapy`,
        `Sentinel lymph node biopsy`,
      ],
      correctAnswer: 4,
      explanation: `Sentinel lymph node biopsy is recommended for clinically node-negative melanoma thicker than 1 mm. It provides the most powerful prognostic information in stage I–II disease and selects patients for adjuvant therapy. Elective dissection of clinically negative nodes has not been shown to improve survival and carries much greater morbidity. Fine-needle aspiration is used for clinically suspicious nodes, not normal ones. Imaging is not required in stage IB, and dacarbazine has no adjuvant role.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old man had wide local excision and sentinel node biopsy for a 2.2 mm melanoma of the back. One axillary sentinel node contains a 0.6 mm deposit. Staging CT and brain MRI are clear, and reliable nodal ultrasound surveillance is available. What is the most appropriate management?`,
      options: [
        `Immediate completion axillary dissection as the only acceptable option`,
        `Nodal ultrasound surveillance and consideration of adjuvant systemic therapy`,
        `Adjuvant axillary radiotherapy without further assessment`,
        `Discharge with annual clinical review only`,
        `Repeat sentinel node biopsy at three months`,
      ],
      correctAnswer: 1,
      explanation: `MSLT-II and DeCOG-SLT showed no melanoma-specific survival benefit from immediate completion dissection after a positive sentinel node compared with ultrasound surveillance, and dissection increased lymphoedema. Current practice is surveillance of the basin by ultrasound with consideration of adjuvant anti-PD-1 or BRAF/MEK therapy for stage III disease. Completion dissection remains an option but not the only one. Radiotherapy is not standard here, annual review is inadequate for stage III, and repeat SLNB is not done.`,
    },
    {
      id: 'q7',
      question: `A 23-year-old woman with oculocutaneous albinism has a 1.5 cm ulcerated, keratotic nodule on the dorsum of the left hand which has grown over three months. She also has several rough scaly patches on both forearms. What is the most likely diagnosis of the nodule?`,
      options: [
        `Nodular melanoma`,
        `Basal cell carcinoma`,
        `Keratoacanthoma that should be observed for regression`,
        `Cutaneous squamous cell carcinoma`,
        `Pyogenic granuloma`,
      ],
      correctAnswer: 3,
      explanation: `People with albinism in a tropical climate develop actinic keratoses (the rough scaly patches) and keratinocyte cancers from early adult life, with squamous cell carcinoma the commonest. A growing ulcerated keratotic nodule on sun-exposed skin fits cSCC. BCC also occurs but is typically pearly rather than keratotic and is less common on the dorsal hand. Melanoma is uncommon in albinism. A lesion resembling keratoacanthoma should be excised and treated as SCC, not observed, and pyogenic granuloma is a vascular, non-keratotic lesion.`,
    },
    {
      id: 'q8',
      question: `A 58-year-old man has a 6 cm ulcer within a burn scar on the leg, sustained in childhood. The ulcer recently became painful, with everted edges and contact bleeding. A single punch biopsy from the centre shows granulation tissue only. What is the most appropriate next step?`,
      options: [
        `Repeat multiple biopsies from the edge and base of the ulcer`,
        `Reassure the patient and continue dressings`,
        `Split-thickness skin grafting of the ulcer`,
        `Above-knee amputation`,
        `Start a long course of oral antibiotics and review in two months`,
      ],
      correctAnswer: 0,
      explanation: `A changing ulcer in a long-standing burn scar, with pain, everted edges and contact bleeding, is a Marjolin ulcer until proven otherwise. Malignant change may be patchy, and a single central biopsy of granulation tissue does not exclude it; several biopsies from the edge and base are needed. Grafting or prolonged dressings without a diagnosis risks progression, and antibiotics will not treat cancer. Amputation must never be performed without tissue diagnosis and staging.`,
    },
    {
      id: 'q9',
      question: `A 64-year-old man has a 1.2 cm morphoeic basal cell carcinoma on the ala of the nose, with ill-defined borders. Which treatment offers the highest cure rate with best tissue preservation?`,
      options: [
        `Curettage and cautery`,
        `Topical imiquimod 5% cream for 6 weeks`,
        `Cryotherapy`,
        `Excision with a 2 mm margin and immediate local flap`,
        `Mohs micrographic surgery`,
      ],
      correctAnswer: 4,
      explanation: `Morphoeic BCC on the nose is high risk because of its aggressive histology, ill-defined borders and an H zone site with extensive subclinical spread. Mohs micrographic surgery examines the complete peripheral and deep margin and gives the highest cure rate while sparing tissue. Curettage, imiquimod and cryotherapy are for low-risk superficial or small nodular tumours. A 2 mm margin is inadequate, and an immediate flap would hide residual tumour; where Mohs is unavailable, wider excision with delayed reconstruction is the alternative.`,
    },
    {
      id: 'q10',
      question: `A 34-year-old man has a single 4 mm wide pigmented longitudinal band in the right thumbnail that has widened over a year, with pigment extending onto the proximal nail fold. His other nails are normal. What is the most appropriate investigation?`,
      options: [
        `Clipping of the distal nail plate for histology`,
        `Fungal microscopy and culture, then review`,
        `Nail avulsion and biopsy of the nail matrix`,
        `Plain radiograph of the thumb`,
        `Observation and photography in six months`,
      ],
      correctAnswer: 2,
      explanation: `A single widening band wider than 3 mm with Hutchinson sign in an adult is suspicious for subungual melanoma. The pigment originates in the nail matrix, so diagnosis requires nail avulsion and matrix biopsy. Clipping the distal nail plate samples only the pigment, not the melanocytes. Fungal infection rarely produces this pattern, and treating it would delay diagnosis. A radiograph adds little in early disease, and observation is inappropriate given the high-risk features.`,
    },
    {
      id: 'q11',
      question: `A 38-year-old woman with a palpable 3 cm left inguinal node has a history of excision of an "infected toe lesion" a year ago, without histology. Which is the best first step to establish the diagnosis of the node?`,
      options: [
        `Ultrasound-guided fine-needle aspiration cytology`,
        `Excision biopsy of the node through a small groin incision`,
        `Immediate superficial and deep groin dissection`,
        `Serum lactate dehydrogenase`,
        `Course of antibiotics and review in four weeks`,
      ],
      correctAnswer: 0,
      explanation: `Ultrasound-guided FNAC (or core biopsy) is the preferred first step for a clinically suspicious node in suspected melanoma. It is accurate, minimally invasive and does not contaminate the groin, which matters if a therapeutic dissection follows. Open excision biopsy disturbs the field and should be avoided where possible. Dissection without a diagnosis is unjustified. LDH is a prognostic marker in stage IV disease, not a diagnostic test, and antibiotics would delay diagnosis.`,
    },
    {
      id: 'q12',
      question: `A 27-year-old woman, 20 weeks pregnant, has a 1.4 mm non-ulcerated melanoma on the arm confirmed by excisional biopsy. Nodes are normal. Which statement best guides her management?`,
      options: [
        `Termination of pregnancy is recommended because pregnancy greatly worsens prognosis`,
        `All surgery must be deferred until after delivery`,
        `Wide local excision under local anaesthesia can proceed now; avoid isosulfan blue if SLNB is done`,
        `Adjuvant BRAF and MEK inhibitors should be started immediately`,
        `Methylene blue dye is the preferred agent for sentinel node mapping`,
      ],
      correctAnswer: 2,
      explanation: `Stage for stage, pregnancy does not appear to worsen melanoma prognosis, so termination is not recommended for this reason. Wide local excision under local anaesthesia is safe during pregnancy. If SLNB is performed, low-dose technetium is acceptable, while isosulfan blue is avoided because of anaphylaxis and methylene blue because of possible fetal harm. Deferring all surgery delays treatment unnecessarily, and targeted therapy is not indicated for stage IB melanoma and is generally avoided in pregnancy.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old woman has a 1.2 cm nodular basal cell carcinoma on the upper back with well-defined borders. It is a primary tumour and she is otherwise well. What is the most appropriate surgical margin?`,
      options: [
        `1 mm`,
        `2 cm`,
        `1 cm`,
        `10 mm with deep fascia`,
        `4 mm`,
      ],
      correctAnswer: 4,
      explanation: `For small (under 2 cm), well-defined, primary nodular BCC, a 4 mm clinical margin clears the tumour in about 95% of cases, as shown by Wolf and Zitelli. This tumour on the trunk is low risk. A 1 mm margin would leave residual tumour in many cases. Margins of 1–2 cm are appropriate for melanoma, not low-risk BCC, and would add unnecessary morbidity. Excision of deep fascia is needed only if it is involved.`,
    },
    {
      id: 'q14',
      question: `A 55-year-old man has a 3 cm squamous cell carcinoma of the temple. Histology shows poor differentiation, 7 mm depth and perineural invasion of a large nerve. Margins are clear. Nodes are clinically normal. Which adjuvant treatment should be considered?`,
      options: [
        `Topical 5-fluorouracil to the scar`,
        `Adjuvant dacarbazine`,
        `Elective radical neck dissection`,
        `Adjuvant radiotherapy to the primary site and nerve pathway`,
        `No further treatment because the margins are clear`,
      ],
      correctAnswer: 3,
      explanation: `This is a very high-risk cSCC: diameter over 2 cm, poor differentiation, deep invasion and large-nerve perineural invasion on the temple (an H zone site). Adjuvant radiotherapy to the primary site and the course of the involved nerve is recommended for extensive perineural invasion. Clear margins alone do not remove the risk of perineural recurrence. Topical therapy treats only superficial disease, dacarbazine has no role in cSCC, and elective neck dissection is not standard for clinically node-negative cSCC.`,
    },
    {
      id: 'q15',
      question: `During planning for a 1.8 mm melanoma of the calf, a resident proposes to perform the wide local excision first and then inject radiotracer and blue dye for sentinel node biopsy. What is the main problem with this plan?`,
      options: [
        `The blue dye will stain the excision specimen and spoil histology`,
        `Excision first disrupts the lymphatic drainage, making sentinel node mapping unreliable`,
        `Radiotracer cannot be used after general anaesthesia`,
        `Sentinel node biopsy is not indicated for calf melanoma`,
        `Wide excision should always be performed at a separate operation`,
      ],
      correctAnswer: 1,
      explanation: `Sentinel node mapping depends on intact lymphatic channels from the primary site to the basin. Performing wide excision first removes the injection site and disrupts these channels, so tracer and dye should be injected before the excision, ideally at the same operation. Blue dye in the specimen does not prevent histology. Radiotracer is usually injected preoperatively for lymphoscintigraphy and works under anaesthesia. SLNB is indicated for a 1.8 mm melanoma, and WLE and SLNB are usually combined.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old man with BRAF V600E-mutant melanoma has undergone therapeutic groin dissection for stage IIIC disease. Staging is otherwise clear. Which adjuvant therapy has evidence of reducing recurrence?`,
      options: [
        `High-dose interferon alfa for one year`,
        `Dacarbazine for six cycles`,
        `Vemurafenib monotherapy for six months`,
        `Dabrafenib plus trametinib for one year`,
        `Imatinib for one year`,
      ],
      correctAnswer: 3,
      explanation: `The COMBI-AD trial showed that one year of dabrafenib plus trametinib reduces recurrence after resection of stage III BRAF V600-mutant melanoma; adjuvant anti-PD-1 therapy is an equally valid alternative. Interferon has been abandoned because of toxicity and marginal benefit. Dacarbazine has no adjuvant benefit. BRAF inhibitor monotherapy is inferior to combined BRAF/MEK inhibition and is not the adjuvant standard. Imatinib targets KIT mutations, not BRAF.`,
    },
    {
      id: 'q17',
      question: `A 70-year-old woman has a 2 cm invasive subungual melanoma (Breslow 2.5 mm) of the left index finger. Nodes are clinically normal. Which surgical treatment of the primary is most appropriate?`,
      options: [
        `Ray amputation of the index finger`,
        `Amputation at the distal interphalangeal joint with sentinel node biopsy`,
        `Nail avulsion and cryotherapy to the nail bed`,
        `Forearm amputation`,
        `Wide excision of the nail plate only with a 1 cm margin`,
      ],
      correctAnswer: 1,
      explanation: `Invasive subungual melanoma of a finger is usually treated by amputation proximal to the nail apparatus, commonly at the distal interphalangeal joint, which achieves clearance while preserving function. More proximal amputations, such as ray or forearm amputation, add disability without improving survival. Cryotherapy is never adequate treatment for melanoma. Excising only the nail plate leaves the matrix and bed, where the tumour lies. Sentinel node biopsy is indicated for a 2.5 mm tumour.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old man has multiple basal cell carcinomas, a history of jaw cysts excised in adolescence, and small pits on his palms. A colleague proposes radiotherapy for a new BCC on the forehead. Why is this inappropriate?`,
      options: [
        `Radiotherapy induces new BCCs in the irradiated field in this syndrome`,
        `BCC is radioresistant in all patients`,
        `Radiotherapy causes melanoma in this syndrome`,
        `The forehead cannot receive radiotherapy because of the brain`,
        `Radiotherapy is contraindicated for all patients under 40`,
      ],
      correctAnswer: 0,
      explanation: `Multiple BCCs, odontogenic keratocysts and palmar pits indicate Gorlin (basal cell naevus) syndrome, caused by germline PTCH1 mutation. Patients are exquisitely sensitive to radiation, which induces numerous new BCCs in the field, so radiotherapy is avoided. BCC is generally radiosensitive, so radioresistance is wrong. Melanoma is not a feature of the syndrome. Forehead lesions can be irradiated safely in other patients, and radiotherapy is avoided in young patients for late effects rather than an absolute age cut-off.`,
    },
    {
      id: 'q19',
      question: `A 66-year-old woman has a slowly enlarging, flat, irregular brown-black macule on the cheek, measuring 4 cm, present for many years. A punch biopsy shows atypical melanocytes confined to the epidermis along the basal layer on sun-damaged skin. What is the diagnosis?`,
      options: [
        `Superficial spreading melanoma, invasive`,
        `Seborrhoeic keratosis`,
        `Pigmented actinic keratosis`,
        `Nodular melanoma`,
        `Lentigo maligna`,
      ],
      correctAnswer: 4,
      explanation: `A slowly enlarging, flat, irregular pigmented macule on chronically sun-damaged facial skin of an elderly patient, with atypical melanocytes confined to the epidermis, is lentigo maligna, a form of melanoma in situ. A punch may miss a focus of invasion, so staged excision of the whole lesion follows. Invasive superficial spreading and nodular melanomas show dermal invasion. Seborrhoeic keratosis is a benign keratinocyte lesion with a stuck-on appearance, and actinic keratosis shows keratinocyte, not melanocytic, atypia.`,
    },
    {
      id: 'q20',
      question: `A 50-year-old man underwent superficial inguinal dissection for melanoma. On the eighth postoperative day the wound edges are dusky with a seroma and early breakdown over the femoral vessels. Which intraoperative measure would most likely have protected the vessels from exposure?`,
      options: [
        `Ligation of the long saphenous vein`,
        `Division of the inguinal ligament`,
        `Sartorius muscle transposition over the femoral vessels`,
        `Primary closure without drains`,
        `Excision of the deep fascia of the thigh`,
      ],
      correctAnswer: 2,
      explanation: `Wound breakdown, flap necrosis and seroma are common after groin dissection. Transposing the sartorius muscle from its origin to cover the femoral vessels protects them if the skin flaps break down and is a standard part of the operation. Ligating the saphenous vein does not protect the vessels and may increase lymphoedema. Dividing the inguinal ligament is part of deep dissection, not a protective measure. Closure without drains increases seroma, and excising the fascia lata is not protective.`,
    },
    {
      id: 'q21',
      question: `A 59-year-old kidney transplant recipient on tacrolimus and mycophenolate presents with three new keratotic nodules on the scalp and hands over six months, two of which are confirmed as cSCC. Besides excision of each tumour, which measure is most important to reduce further tumours?`,
      options: [
        `Prophylactic neck dissection`,
        `Routine PET-CT every three months`,
        `Systemic dacarbazine`,
        `Weekly topical steroid to the scalp`,
        `Liaise with the transplant team to reduce or modify immunosuppression`,
      ],
      correctAnswer: 4,
      explanation: `Organ transplant recipients have a many-fold increased risk of cSCC, often multiple and aggressive, driven by immunosuppression. With the transplant team, reducing immunosuppression or switching to an mTOR inhibitor can reduce new tumours, alongside surveillance and sun protection. Prophylactic neck dissection is not indicated for clinically node-negative disease. Routine PET-CT is not standard surveillance, dacarbazine is a melanoma drug with no role here, and topical steroids would increase local immunosuppression.`,
    },
    {
      id: 'q22',
      question: `A 44-year-old man has stage IV melanoma with lung and liver metastases. Serum LDH is twice the upper limit of normal. Which AJCC 8th edition M category applies?`,
      options: [
        `M1c(1)`,
        `M1a(0)`,
        `M1b(1)`,
        `M1d(1)`,
        `M1c(0)`,
      ],
      correctAnswer: 0,
      explanation: `In the AJCC 8th edition, M1c is distant metastasis to non-central nervous system visceral sites (such as liver) with or without lung or skin involvement. The suffix (1) indicates raised LDH, which is an independent adverse prognostic factor. M1b is lung only, M1a is distant skin, soft tissue or nodes, and M1d indicates central nervous system metastasis. M1c(0) would require a normal LDH, which is not the case here.`,
    },
    {
      id: 'q23',
      question: `A 74-year-old frail man with heart failure has a 2.5 cm nodular BCC on the cheek. He declines surgery after discussion. Which treatment offers a good chance of cure for him?`,
      options: [
        `Topical imiquimod 5% cream`,
        `Curettage and cautery`,
        `Primary radiotherapy`,
        `Oral vismodegib as first-line treatment`,
        `Observation only, as BCC is benign`,
      ],
      correctAnswer: 2,
      explanation: `Primary radiotherapy is an effective curative option for BCC in elderly patients unfit for or declining surgery, particularly on the face. Imiquimod is licensed for superficial, not nodular, BCC. Curettage and cautery is not suitable for a 2.5 cm facial tumour. Vismodegib is reserved for locally advanced or metastatic BCC not amenable to surgery or radiotherapy. BCC is malignant and locally destructive, so observation is inappropriate in a patient who can tolerate radiotherapy.`,
    },
    {
      id: 'q24',
      question: `A 39-year-old woman's melanoma excision specimen reports Breslow thickness 3.2 mm with ulceration. In counselling her, which statement about ulceration is most accurate?`,
      options: [
        `Ulceration has no prognostic significance once thickness is known`,
        `Ulceration upstages the tumour within its thickness category and indicates worse prognosis`,
        `Ulceration means the tumour has metastasised`,
        `Ulceration is caused by trauma and should be ignored`,
        `Ulceration reduces the recommended excision margin`,
      ],
      correctAnswer: 1,
      explanation: `Ulceration is an independent adverse prognostic factor in localised melanoma and moves the tumour from the a to the b subcategory at each thickness level; this 3.2 mm ulcerated tumour is T3b. It reflects aggressive biology and worsens survival at every thickness. It does not by itself mean metastasis, which requires staging. It must not be ignored as traumatic, and margins are determined by thickness, not reduced by ulceration.`,
    },
    {
      id: 'q25',
      question: `In a Nigerian teaching hospital without lymphoscintigraphy, a 46-year-old man has a 3.5 mm acral melanoma of the sole excised by biopsy. The inguinal nodes are clinically and sonographically normal. Which approach to the groin is most appropriate?`,
      options: [
        `Routine elective superficial and deep groin dissection`,
        `Bilateral groin dissection`,
        `Adjuvant groin radiotherapy`,
        `Clinical and ultrasound surveillance, with therapeutic dissection if nodes become involved`,
        `No follow-up of the groin because the primary has been excised`,
      ],
      correctAnswer: 3,
      explanation: `Without facilities for sentinel node biopsy, careful clinical and ultrasound surveillance of the groin, with FNAC and therapeutic dissection if nodal disease appears, is a reasonable approach. Elective dissection of clinically negative nodes has not been shown to improve survival and carries significant morbidity, so it is not routine. Bilateral dissection has no basis. Radiotherapy to a negative groin is not indicated, and discharging the patient without nodal follow-up would miss recurrence in a high-risk tumour.`,
    },
  ],
};

export default article;
