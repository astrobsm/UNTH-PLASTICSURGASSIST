import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Skin Cancer: Diagnosis and Management of BCC, SCC and Melanoma',
  overview: `Skin cancer is the commonest group of malignancies in the world, yet in Nigerian surgical practice it presents in a very different way from the textbooks written in Europe, North America and Australia. In fair-skinned populations the typical patient is an elderly outdoor worker with a small pearly nodule on the nose or a scaly plaque on the back of the hand, discovered early and cured by a simple excision. In our clinics the typical patient is a farmer with a fungating ulcer arising in a burn scar he has carried for thirty years, a young person with albinism whose face, ears and neck are covered with actinic damage and several invasive squamous cell carcinomas, or a woman with a black, bleeding, ulcerated mass on the sole of her foot and a hard lump in her groin. Late presentation, traditional treatment before hospital, loss to follow-up and limited access to histopathology, radiotherapy and modern systemic drugs shape almost every decision we make.

The three tumours that every surgeon must know well are basal cell carcinoma (BCC), cutaneous squamous cell carcinoma (cSCC) and melanoma. BCC and cSCC arise from keratinocytes and are grouped as keratinocyte carcinomas, the modern term for what used to be called non-melanoma skin cancer. Melanoma arises from melanocytes and, although far less common than the keratinocyte carcinomas in white populations, causes most skin cancer deaths. Beyond these three lie a group of rarer tumours that the surgeon must recognise because their management differs: Merkel cell carcinoma, dermatofibrosarcoma protuberans, Kaposi sarcoma, adnexal carcinomas and cutaneous lymphomas.

The principles of management are the same everywhere. Make a tissue diagnosis before definitive treatment whenever the diagnosis is uncertain. Stage the disease clinically and, where indicated, with imaging and sentinel node biopsy. Remove the tumour with an adequate margin, confirm clearance histologically before committing to a reconstruction that would hide the margins, reconstruct form and function, treat the regional nodes when they are involved, and follow the patient for recurrence and new primaries. What changes from setting to setting is how we achieve these goals with the resources available.

This lecture covers definitions and classification, epidemiology with particular attention to Africa, applied anatomy and carcinogenesis, risk factors and premalignant lesions, the assessment and biopsy of a suspicious lesion, BCC, cSCC, Marjolin ulcer and skin cancer in albinism, the pathology, staging and management of melanoma, the rarer skin malignancies, operative and reconstructive principles, special groups, prognosis and follow-up, and practice in resource-limited settings. It is written for the junior resident preparing for the WACS and NPMCN Part I examinations, who must be able to examine a skin lesion, choose and perform the right biopsy, plan an excision with correct margins, and explain the reasoning behind each step.`,
  learningObjectives: [
    'Classify skin malignancies by cell of origin and describe the clinical and histological subtypes of BCC, cSCC and melanoma',
    'Describe the epidemiology of skin cancer globally and in black African populations, including the roles of chronic scars, albinism and acral melanoma',
    'Explain the molecular and environmental basis of skin carcinogenesis, including ultraviolet radiation, Hedgehog signalling, TP53 and BRAF',
    'Assess a pigmented or non-pigmented skin lesion using history, ABCDE, the ugly duckling sign and regional node examination, and choose the correct biopsy',
    'Stage melanoma with the AJCC 8th edition system and cSCC with the AJCC and Brigham and Women\'s systems, and relate stage to prognosis',
    'Plan surgical excision margins for BCC, cSCC, Marjolin ulcer and melanoma, and state the indications for Mohs surgery, sentinel lymph node biopsy and lymph node dissection',
    'Outline the roles of radiotherapy, topical therapy, immunotherapy and targeted therapy, and adapt management to resource-limited settings',
    'Describe the management of skin cancer in special groups: children, pregnant women, the elderly, people with albinism and immunosuppressed patients'
  ],
  sections: [
    {
      title: 'Definitions and Classification',
      content: `A skin cancer is a malignant neoplasm arising from a cell normally resident in the skin: the keratinocyte of the epidermis and its appendages, the melanocyte, the Merkel cell, the cells of the dermis (fibroblasts, endothelium, smooth muscle) or the lymphoid cells that home to the skin. The cell of origin determines behaviour, and the simplest useful classification is by that cell.

| Cell of origin | Tumours | Typical behaviour |
| --- | --- | --- |
| Basal keratinocyte | Basal cell carcinoma | Locally invasive, metastasis very rare |
| Keratinocyte with squamous differentiation | Squamous cell carcinoma, keratoacanthoma | Locally invasive, nodal metastasis in a minority |
| Melanocyte | Melanoma | Early lymphatic and blood spread |
| Merkel cell | Merkel cell carcinoma | Aggressive, early nodal spread |
| Dermal fibroblast | Dermatofibrosarcoma protuberans | Locally aggressive, rarely metastasises |
| Endothelium | Kaposi sarcoma, angiosarcoma | Variable, angiosarcoma highly lethal |
| Adnexal epithelium | Sebaceous, eccrine and other adnexal carcinomas | Variable, often locally aggressive |
| Lymphocyte | Cutaneous T-cell lymphoma (mycosis fungoides) | Usually indolent early, systemic later |

**Keratinocyte carcinoma** is the preferred term for BCC and cSCC together. The older label "non-melanoma skin cancer" is still widely used in registries and guidelines and means the same thing in practice.

**Carcinoma in situ** means full-thickness epidermal atypia without breach of the basement membrane. Squamous cell carcinoma in situ is called Bowen disease; melanoma in situ includes lentigo maligna on sun-damaged skin. In situ lesions do not metastasise, but they progress to invasive disease if untreated.

**Premalignant lesions** are lesions with an increased risk of becoming invasive cancer: actinic keratosis, Bowen disease, chronic ulcers and unstable scars, dysplastic naevi and large congenital melanocytic naevi. The concept matters because removing or treating them is the cheapest form of cancer control available to us.

**Marjolin ulcer** is a malignant change, almost always squamous cell carcinoma, arising in a chronic wound or scar, classically a burn scar. It is not a distinct histological tumour but a clinical setting with its own behaviour, and it is so common in African practice that it deserves separate consideration later in this lecture.`
    },
    {
      title: 'Epidemiology: Global and African Patterns',
      content: `Globally, keratinocyte carcinomas are the commonest cancers in humans, but they are poorly counted because many are treated in clinics without registration. BCC outnumbers cSCC by roughly three or four to one in white populations. Melanoma is less common but more lethal; a GLOBOCAN-based analysis by Arnold and colleagues estimated about 325,000 new melanoma cases and about 57,000 melanoma deaths worldwide in 2020, with the highest incidence in Australia, New Zealand, North America and Northern Europe. The overwhelming driver of these figures is ultraviolet exposure of lightly pigmented skin.`,
      subsections: [
        {
          title: 'Why the pattern differs in dark skin',
          content: `Melanin in deeply pigmented skin absorbs and scatters ultraviolet radiation and neutralises free radicals, giving black skin a natural sun protection many times that of white skin. Ultraviolet-driven keratinocyte cancer on sun-exposed sites is therefore uncommon in black Africans with normal pigmentation. The cancers that do occur arise mainly through other routes:

- Chronic injury and inflammation: burn scars, chronic leg ulcers, osteomyelitis sinuses, tropical ulcers, chronic discoid lupus scars and long-standing pressure sores.
- Loss of pigment protection: oculocutaneous albinism, vitiligo-affected skin and scars.
- Immunosuppression: HIV infection and, less commonly in our setting, organ transplantation.
- Viral oncogenesis: human herpesvirus 8 in Kaposi sarcoma and human papillomavirus in some genital and periungual squamous cancers.
- Acral melanocytic disease: melanoma of the sole, palm and nail apparatus, which arises on non-sun-exposed skin and shows no clear protective effect of pigmentation.`
        },
        {
          title: 'What Nigerian and West African series show',
          content: `Hospital-based series from Nigeria and other West African countries have been broadly consistent for decades, although they are single-centre, retrospective and biased towards patients who reach a tertiary hospital:

- Squamous cell carcinoma is usually the commonest cutaneous malignancy reported, in contrast to white populations where BCC dominates. A large proportion of these tumours arise in chronic ulcers and scars, most often on the lower limb.
- Kaposi sarcoma became a leading skin malignancy in several centres after the HIV epidemic, alongside the endemic African form that predates HIV.
- Melanoma in black Africans is predominantly acral lentiginous, sited on the sole of the foot far more than anywhere else, and most patients present with thick, ulcerated primaries and often with nodal or distant disease.
- BCC is reported less often and is concentrated in people with albinism and in the head and neck.
- People with albinism develop actinic damage in childhood and invasive skin cancers, predominantly cSCC of the head and neck, from early adult life.

The honest summary for the examination is that the pattern is well described qualitatively, but reliable population-based incidence figures for Nigeria do not exist because cancer registration coverage is incomplete. Do not quote precise national rates that you cannot source.`
        },
        {
          title: 'Consequences for practice',
          content: `Late presentation is the single most important feature of skin cancer in our setting. Reasons include the painless early course of most skin cancers, low awareness that a non-healing ulcer may be malignant, initial treatment by traditional healers, patent medicine vendors and herbal applications, the cost of hospital care, and fear of amputation. The surgeon therefore deals with larger primaries, more nodal disease, more bone invasion and more fungating, infected tumours than the textbooks describe. The commonest operations are wide excision with skin grafting or flap cover, groin and axillary dissections, and amputations, rather than the small elliptical excisions of temperate practice.`
        }
      ]
    },
    {
      title: 'Applied Anatomy and Carcinogenesis',
      content: `The epidermis is a stratified squamous epithelium of four layers in thin skin (basal, spinous, granular and cornified) and five in the thick skin of the palm and sole, where a stratum lucidum lies beneath the cornified layer. Basal keratinocytes divide and mature upwards; melanocytes sit in the basal layer at roughly one to every ten basal cells and transfer melanin in melanosomes to surrounding keratinocytes. Skin colour depends on the size, number and distribution of melanosomes rather than on the number of melanocytes, which is similar in all races. Merkel cells are mechanoreceptor cells in the basal layer. The dermis contains the papillary and reticular layers, the adnexa (hair follicles, sebaceous, eccrine and apocrine glands), vessels, nerves and lymphatics.`,
      subsections: [
        {
          title: 'Lymphatic drainage and why it matters',
          content: `Dermal lymphatics drain to regional basins in patterns that are usually, but not always, predictable. Lower limb skin drains to the inguinal nodes, with the popliteal nodes receiving some drainage from the heel and lateral foot. Upper limb skin drains to the axilla, with occasional epitrochlear nodes. The trunk drains to the axilla above the umbilicus and to the groin below it, but skin near the midline or the line of Sappey, which runs horizontally at about the level of the umbilicus and the second lumbar vertebra, may drain to both sides or both basins. Head and neck skin drains to parotid, submandibular, cervical, preauricular, postauricular and occipital nodes with great variability. This variability is why lymphoscintigraphy rather than anatomical prediction is used to find the sentinel node, especially for trunk and head and neck primaries.`
        },
        {
          title: 'Ultraviolet radiation and DNA damage',
          content: `Ultraviolet B (280–315 nm) is absorbed directly by DNA and produces cyclobutane pyrimidine dimers and 6–4 photoproducts; unrepaired, these cause the characteristic C to T and CC to TT signature mutations found in ultraviolet-induced cancers. Ultraviolet A (315–400 nm) penetrates deeper and damages DNA indirectly through reactive oxygen species. Ultraviolet radiation also suppresses cutaneous immunity by depleting Langerhans cells and inducing regulatory T cells, which allows mutated clones to escape surveillance. Nucleotide excision repair removes these lesions; in xeroderma pigmentosum, an autosomal recessive defect of this pathway, skin cancers appear in childhood.

Chronic cumulative exposure is associated with cSCC and lentigo maligna melanoma, whereas intermittent intense exposure with sunburn, particularly in childhood, is associated with BCC and superficial spreading melanoma. Acral melanoma does not follow either pattern.`
        },
        {
          title: 'Molecular pathways of the three main tumours',
          content: `| Tumour | Key pathway or gene | Clinical relevance |
| --- | --- | --- |
| BCC | Hedgehog pathway: PTCH1 loss or SMO activation | Basis of vismodegib and sonidegib; PTCH1 germline mutation causes Gorlin syndrome |
| cSCC | TP53, NOTCH1, CDKN2A; very high mutational burden | High burden explains response to PD-1 inhibitors such as cemiplimab |
| Melanoma (sun-exposed skin) | BRAF V600 in about half, NRAS in a smaller group | BRAF and MEK inhibitors for BRAF-mutant disease |
| Melanoma (acral and mucosal) | Fewer BRAF mutations; KIT mutations and copy-number changes more frequent | Fewer patients eligible for BRAF inhibitors; test before assuming |
| Merkel cell carcinoma | Merkel cell polyomavirus integration, or ultraviolet mutations | Responds to PD-L1 and PD-1 blockade |
| DFSP | COL1A1–PDGFB fusion from t(17;22) | Responds to imatinib when unresectable |

The practical point for an African surgeon is that the BRAF mutation rate in acral melanoma is lower than in melanoma of sun-exposed skin, so the targeted therapy option is available to fewer of our patients, and mutation testing must be requested rather than assumed.`
        },
        {
          title: 'Chronic inflammation and scar carcinogenesis',
          content: `In chronic ulcers and unstable scars, repeated cycles of breakdown and repair drive continuous keratinocyte proliferation in a field of chronic inflammation, with reactive oxygen species and growth factors that favour mutation. Scar tissue is poorly vascularised and has disrupted lymphatics, which is thought to delay immune recognition early on; once a tumour breaches the scar and reaches normal tissue it can spread rapidly. These mechanisms explain the long latent period and aggressive late behaviour of Marjolin ulcer.`
        }
      ]
    },
    {
      title: 'Risk Factors and Premalignant Lesions',
      content: `Risk factors fall into environmental exposures, host susceptibility and premalignant lesions. A good history covers all three, because they change both the likely diagnosis and the follow-up plan.

| Category | Risk factor | Main tumour association |
| --- | --- | --- |
| Environmental | Chronic ultraviolet exposure, outdoor occupation | cSCC, lentigo maligna |
| Environmental | Intermittent intense exposure, childhood sunburn | BCC, superficial spreading melanoma |
| Environmental | Ionising radiation | BCC, cSCC, angiosarcoma |
| Environmental | Arsenic, coal tar, mineral oils | cSCC, multiple BCC |
| Chronic injury | Burn scars, chronic ulcers, sinuses, osteomyelitis | cSCC (Marjolin ulcer) |
| Host | Fair skin, albinism | cSCC, BCC, melanoma (less often) |
| Host | Xeroderma pigmentosum | All three, in childhood |
| Host | Gorlin syndrome (naevoid BCC syndrome) | Multiple BCC |
| Host | Immunosuppression: transplant, HIV, chronic steroids | cSCC (very marked in transplant recipients), Kaposi sarcoma, Merkel cell carcinoma |
| Host | Many naevi, dysplastic naevi, family history | Melanoma |
| Viral | HPV, HHV-8, Merkel cell polyomavirus | Genital and periungual cSCC, Kaposi sarcoma, Merkel cell carcinoma |`,
      subsections: [
        {
          title: 'Actinic keratosis and Bowen disease',
          content: `Actinic keratosis is a rough, scaly, often better felt than seen papule on chronically sun-exposed skin, consisting of partial-thickness keratinocyte atypia. The risk of an individual lesion becoming invasive is low, but patients with many lesions have a field of damage and a substantial lifetime risk of cSCC. Treatments include cryotherapy, curettage, topical 5-fluorouracil 5% cream (commonly twice daily for about 3–4 weeks), imiquimod 5% cream and photodynamic therapy; regimens vary between products and guidelines.

Bowen disease is squamous cell carcinoma in situ: a well-demarcated, erythematous, scaly plaque, often on the lower leg in elderly women in white populations. Pigmented Bowen disease occurs in dark skin and may be mistaken for melanoma or seborrhoeic keratosis. Options include excision, curettage, cryotherapy, topical 5-fluorouracil, imiquimod and photodynamic therapy. Bowen disease of the genitalia (erythroplasia of Queyrat) and periungual lesions are often HPV related.`
        },
        {
          title: 'Keratoacanthoma',
          content: `Keratoacanthoma is a rapidly growing, dome-shaped nodule with a central keratin-filled crater, appearing over weeks and often regressing spontaneously over months. Histologically it is very difficult to separate from well-differentiated cSCC, and many pathologists now regard it as a variant of cSCC. The safe rule is to treat a lesion that looks like a keratoacanthoma as a cSCC and excise it with an appropriate margin; do not wait for it to regress.`
        },
        {
          title: 'Naevi and melanoma risk',
          content: `Most melanomas arise de novo rather than in a pre-existing naevus, but the number of naevi is a strong marker of risk. Dysplastic (atypical) naevi are larger than 5 mm, have irregular borders and variegated colour; they are risk markers and only rarely the actual precursor. Congenital melanocytic naevi are classified by their projected adult size: small (under 1.5 cm), medium (1.5–20 cm), large (over 20 cm) and giant (over 40 cm). The melanoma risk is concentrated in the large and giant group, particularly those on the trunk with multiple satellite naevi, which are also associated with neurocutaneous melanosis. Small and medium congenital naevi carry a low risk, and prophylactic excision of every one is not justified on cancer grounds alone.`
        },
        {
          title: 'Unstable scars and chronic ulcers',
          content: `Any scar that repeatedly breaks down, any chronic ulcer that fails to heal in spite of correct treatment, and any sinus that has discharged for years is a potential site of squamous cell carcinoma. The most effective cancer prevention in Nigerian plastic surgery is not a drug or a screening test; it is the early excision and stable resurfacing of unstable burn scars, adequate initial management of burns so that they heal without contracture and recurrent breakdown, and definitive treatment of chronic osteomyelitis.`
        }
      ]
    },
    {
      title: 'Assessing a Suspicious Lesion and Biopsy',
      content: `Every skin lesion referred as possibly malignant deserves a structured assessment. The aims are to make a working diagnosis, judge the urgency, choose the correct biopsy and stage the disease clinically before any treatment is given.`,
      subsections: [
        {
          title: 'History',
          content: `- Duration and evolution: a lesion that is new in adult life, changing in size, shape or colour, bleeding, itching or ulcerating is suspicious.
- Origin: did it arise in a scar, an old ulcer, a sinus or a pre-existing mole?
- Symptoms of spread: lumps in the groin, axilla or neck, weight loss, bone pain, cough, headache, jaundice.
- Prior treatment: herbal applications, caustic agents, cauterisation or incomplete excision elsewhere, which may distort the lesion and seed tumour.
- Risk factors: albinism, sun exposure, previous skin cancer, family history of melanoma, HIV status, immunosuppressive drugs, radiation, arsenic.
- Fitness and social context: comorbidity, mobility, occupation and the patient's ability to return for follow-up.`
        },
        {
          title: 'Examination and the pigmented lesion rules',
          content: `Examine the lesion in good light, measure it, palpate its depth and fixation, and look for satellite and in-transit nodules between the primary and the regional nodes. Examine the whole skin surface, including the soles, palms, nails, scalp and genitalia, because a second primary is common in high-risk patients. Examine all regional node basins and the liver, and for melanoma look for anaemia and signs of distant spread.

The ABCDE rule for pigmented lesions:

- **A**symmetry of shape or colour.
- **B**order that is irregular, notched or blurred.
- **C**olour variation: several shades of brown, black, blue, grey, red or white.
- **D**iameter over 6 mm (small melanomas exist, so this is the weakest criterion).
- **E**volution: any change in size, shape, colour or symptoms.

The ugly duckling sign identifies a naevus that looks different from the patient's other naevi. The Glasgow seven-point checklist gives two points each to the major features (change in size, shape and colour) and one point each to the minor features (diameter 7 mm or more, inflammation, oozing or crusting, change in sensation); a score of three or more warrants referral.

For acral and nail lesions, ABCDE performs less well. Features that should raise concern include a pigmented lesion on the sole that is enlarging, a longitudinal nail band (melanonychia) that is broad, dark or widening, especially in a single digit, and the **Hutchinson sign**, which is extension of pigment onto the nail fold. In our patients acral melanoma is commonly first treated as a wound, a fungal infection or a "jigger" lesion.`
        },
        {
          title: 'Dermoscopy',
          content: `Dermoscopy is surface microscopy with a hand-held magnifier and a light source. In trained hands it improves the diagnostic accuracy for melanoma compared with the naked eye, and it is cheap enough to be used in any clinic. Useful patterns include arborising vessels and blue-grey ovoid nests in BCC, and on acral skin the parallel ridge pattern (pigment on the ridges of the skin markings) which suggests acral melanoma, whereas benign acral naevi show a parallel furrow pattern. Dermoscopy supplements but does not replace histology.`
        },
        {
          title: 'Choosing the right biopsy',
          content: `| Biopsy | Technique | Best used for |
| --- | --- | --- |
| Excisional | Whole lesion with a 1–3 mm margin and a cuff of fat | Suspected melanoma when it can be closed directly; small lesions of any type |
| Incisional | Ellipse through the most representative or thickest part, including normal edge | Large lesions, facial or acral lesions where excision would need reconstruction, suspected Marjolin ulcer |
| Punch | 3–6 mm cylindrical core through the full dermis | Suspected BCC or cSCC; thickest area of a large pigmented lesion when excision is impractical |
| Shave | Horizontal slice | Superficial lesions only; avoid when melanoma is suspected because depth may be lost |
| Fine needle aspiration | 21–23 G needle into a palpable node | Confirming nodal metastasis before dissection |

Key rules for the suspected melanoma:

1. Excise the whole lesion with a narrow margin of 1–3 mm when this is practical, so that the pathologist can measure the true Breslow thickness.
2. Orient the ellipse along the axis of lymphatic drainage, which on a limb is longitudinal, so that a later wide excision can be closed directly and the sentinel node mapping is not disturbed.
3. Never perform a wide excision or a flap reconstruction before the diagnosis is known; a flap moves tissue and destroys the anatomical basis for re-excision and sentinel mapping.
4. When the lesion is too large to excise, take an incisional or punch biopsy from the most raised or darkest area; this does not worsen prognosis.

For a chronic ulcer suspected of malignant change, take several biopsies from the edge and from different areas, including the raised or everted edge, because a single biopsy from granulation tissue or the centre may be falsely benign. Send all tissue in formalin in adequate volume and give the pathologist a full clinical history.`
        },
        {
          title: 'Differential diagnosis of common presentations',
          content: `| Presentation | Malignant possibilities | Benign mimics |
| --- | --- | --- |
| Pearly nodule on the face | Nodular BCC, amelanotic melanoma | Intradermal naevus, sebaceous hyperplasia |
| Rapidly growing crateriform nodule | Keratoacanthoma, cSCC, Merkel cell carcinoma | Pyogenic granuloma |
| Pigmented lesion on the sole | Acral melanoma | Acral naevus, haematoma, plantar wart with haemorrhage |
| Nail band or nail destruction | Subungual melanoma, subungual cSCC | Fungal infection, subungual haematoma, trauma |
| Ulcer in an old burn scar | Marjolin ulcer (cSCC), rarely BCC | Recurrent scar breakdown, infection |
| Purple plaques on the foot | Kaposi sarcoma | Stasis dermatitis, haemangioma, pyogenic granuloma |
| Slow-growing firm plaque on the trunk | DFSP | Keloid, dermatofibroma |
| Pigmented papule in dark skin | Pigmented BCC, melanoma | Seborrhoeic keratosis, dermatosis papulosa nigra |`
        }
      ]
    },
    {
      title: 'Basal Cell Carcinoma',
      content: `BCC is a slow-growing, locally invasive tumour of basaloid cells that resemble the basal layer of the epidermis and the hair follicle. Metastasis is so rare that it can be ignored in routine decision-making, but neglected BCC can destroy the nose, eyelid, ear or orbit and, rarely, invade the skull base. The "rodent ulcer" of older texts captures this behaviour.`,
      subsections: [
        {
          title: 'Clinical and histological subtypes',
          content: `| Subtype | Clinical appearance | Behaviour |
| --- | --- | --- |
| Nodular | Pearly, translucent nodule with rolled edge and telangiectasia; may ulcerate centrally | Commonest; well defined; low risk if small |
| Superficial | Scaly, pink or red patch with a fine thread-like edge, usually on the trunk | Low risk; suitable for topical treatment |
| Pigmented | Nodular BCC with brown or black pigment | Commoner in pigmented skin; mimics melanoma |
| Morphoeic (infiltrative, sclerosing) | Waxy, pale, scar-like plaque with poorly defined edges | High risk; clinical edge underestimates the tumour |
| Micronodular and infiltrative | Histological patterns with subclinical extension | High risk of incomplete excision and recurrence |
| Basosquamous | Features of BCC and cSCC | More aggressive; can metastasise; treat like high-risk cSCC |

Classic examination features of a nodular BCC are a pearly rolled edge, telangiectatic vessels over the surface, central ulceration and slow growth over months to years. Stretching the skin makes the pearly edge easier to see.`
        },
        {
          title: 'Defining high-risk BCC',
          content: `Recurrence risk guides the choice of treatment. Features commonly used in guidelines (for example the British Association of Dermatologists 2021 guideline and the NCCN guideline) include:

- Site: the central face ("mask" area: nose, eyelids, inner canthus, lips, nasolabial folds, ears and periauricular skin), where subclinical spread follows embryonic fusion planes and tissue is scarce.
- Size: larger tumours, with lower size thresholds on high-risk sites.
- Poorly defined clinical borders.
- Aggressive histology: morphoeic, infiltrative, micronodular, basosquamous.
- Perineural invasion.
- Recurrent tumour.
- Immunosuppression and previous radiotherapy to the site.

The exact size thresholds differ between guidelines, so learn the principle rather than a single number: small, well-defined, nodular or superficial BCC away from the central face is low risk; anything else needs a more careful approach.`
        },
        {
          title: 'Treatment options',
          content: `**Standard surgical excision** is the mainstay. For a well-defined primary BCC under 2 cm, Wolf and Zitelli showed that a 4 mm clinical margin cleared the tumour in about 95% of cases, and a 4 mm margin is the standard recommendation for low-risk BCC. High-risk tumours need wider margins (5 mm or more is commonly advised when margin control is not available) or, preferably, margin-controlled surgery; the exact figure varies between guidelines. Deep margin is to the subcutaneous fat for most lesions, and to the perichondrium or periosteum where the tumour approaches them.

**Mohs micrographic surgery** removes the tumour in thin layers with immediate frozen-section examination of 100% of the peripheral and deep margin, repeating until clear. It gives the lowest recurrence rates and the greatest tissue preservation, and it is the treatment of choice for high-risk BCC of the face, recurrent BCC and morphoeic tumours. Where Mohs is unavailable, which is the case in most of West Africa, the alternatives are excision with frozen-section margin control, or excision with delayed reconstruction until paraffin sections confirm clear margins (the "slow Mohs" approach).

**Radiotherapy** is effective for patients unfit for or unwilling to have surgery, and for some central facial tumours in elderly patients. It is generally avoided in young patients because of late radiation damage and new cancers in the field. It is contraindicated in Gorlin syndrome, where irradiated skin goes on to develop numerous new BCCs. In xeroderma pigmentosum the repair defect is for ultraviolet damage rather than ionising radiation, and radiotherapy has been used, but only with caution and specialist discussion; surgery remains the first choice.

**Destructive and topical treatments** are suitable only for low-risk superficial BCC: curettage and cautery, cryotherapy, imiquimod 5% cream (licensed regimen five times a week for six weeks for superficial BCC), topical 5-fluorouracil and photodynamic therapy. They do not provide a histological margin.

**Hedgehog pathway inhibitors** (vismodegib 150 mg orally once daily, or sonidegib) are used for locally advanced BCC not suitable for surgery or radiotherapy and for the rare metastatic case. Muscle cramps, alopecia, taste loss and weight loss are common, and both drugs are teratogenic.`
        },
        {
          title: 'Incomplete excision of BCC',
          content: `An incompletely excised BCC does not always recur, but a substantial proportion do, and recurrent BCC is harder to cure than primary disease. A positive deep margin, a high-risk site, aggressive histology or a flap reconstruction that has hidden the original bed all favour re-treatment. Options are re-excision, Mohs surgery where available, or radiotherapy. Watchful waiting is acceptable only for a low-risk lesion with a narrowly involved peripheral margin in a patient who can be followed reliably.`
        }
      ]
    },
    {
      title: 'Cutaneous SCC, Marjolin Ulcer and Albinism',
      content: `cSCC is a malignant tumour of keratinocytes that shows squamous differentiation and keratin production. It arises from sun-damaged skin and actinic keratosis or Bowen disease in fair-skinned people, and from chronic scars and ulcers, albinism, HPV infection and immunosuppression in our population. Unlike BCC it metastasises, first and mainly to regional lymph nodes; the overall risk is low for small tumours in white populations but much higher for the large, neglected and scar-related tumours we commonly see.`,
      subsections: [
        {
          title: 'Clinical features',
          content: `The typical cSCC is an indurated, keratotic nodule or plaque that enlarges over weeks to months and ulcerates, producing an ulcer with a raised, everted edge, a necrotic base and a tendency to bleed. Large tumours become fungating and infected, with a foul odour. Pain, numbness or facial weakness suggest perineural invasion, which is particularly important in the head and neck. Fixation to bone, chronic discharge from a sinus over bone or a pathological fracture suggests bone invasion. Always examine the regional nodes; enlarged nodes may be inflammatory from an infected tumour, so confirm with fine needle aspiration before dissection when possible.

Histological grade is still reported by degree of differentiation, the modern form of the Broders grading that is popular in vivas:

| Grade | Differentiation | Features |
| --- | --- | --- |
| Well differentiated | Broders grade 1 | Abundant keratin pearls, little atypia |
| Moderately differentiated | Broders grades 2–3 | Less keratinisation, more atypia and mitoses |
| Poorly differentiated | Broders grade 4 | Little or no keratin; may need immunohistochemistry to confirm squamous origin |

Poor differentiation is one of the risk factors counted in the Brigham and Women's staging system. Verrucous carcinoma, a very well-differentiated variant on the sole, genitalia or oral mucosa, grows locally and rarely metastasises but is often under-called on a superficial biopsy.`
        },
        {
          title: 'High-risk features and staging',
          content: `Recurrence and metastasis depend on the tumour more than on any single number. Features consistently associated with poor outcome include:

- Diameter of 2 cm or more.
- Thickness over 6 mm or invasion beyond the subcutaneous fat.
- Poor differentiation and desmoplastic or acantholytic subtypes.
- Perineural invasion, especially of named nerves or nerves of 0.1 mm or more in calibre.
- Lymphovascular invasion and bone invasion.
- Site: lip, ear, temple, genitalia, and cSCC arising in scars or chronic wounds.
- Recurrent tumour and immunosuppression.

The AJCC 8th edition staging of cSCC applies formally to the head and neck:

| T category | Definition |
| --- | --- |
| T1 | Tumour under 2 cm in greatest dimension |
| T2 | Tumour 2 cm or more but under 4 cm |
| T3 | Tumour 4 cm or more, or minor bone erosion, or perineural invasion (named nerve, nerve 0.1 mm or more, or nerve deeper than the dermis), or deep invasion (beyond subcutaneous fat or over 6 mm) |
| T4a | Gross cortical bone or marrow invasion |
| T4b | Skull base invasion or skull base foramen involvement |

The Brigham and Women's Hospital system counts four risk factors (diameter 2 cm or more, poor differentiation, perineural invasion of nerves 0.1 mm or larger, invasion beyond the subcutaneous fat other than bone): T1 has none, T2a one, T2b two or three, and T3 four or bone invasion. It separates patients into groups with clearly different risks of nodal metastasis and death, and the T2b and T3 groups account for most of the bad outcomes. Either system may be asked in the examination; know what each counts.`
        },
        {
          title: 'Surgical management',
          content: `Excision with a histologically clear margin is the standard treatment. Brodland and Zitelli found that a 4 mm margin cleared about 95% of low-risk cSCC under 2 cm, whereas larger or high-risk tumours needed 6 mm or more. The BAD 2020 guideline recommends a clinical margin of 4 mm for low-risk tumours, 6 mm for high-risk and 10 mm for very high-risk tumours, with excision down to the next anatomical plane. Margin-controlled surgery is preferred for high-risk facial lesions where available.

For the large, neglected tumours common in our practice, a margin of at least 1–2 cm is often needed to achieve clearance, and the deep margin may require fascia, periosteum, bone or amputation. Plan the excision on the tumour, not on the reconstruction: take the margin first, confirm it, then reconstruct.

**Regional nodes.** Clinically or radiologically involved nodes, confirmed by cytology or biopsy, are treated by therapeutic lymph node dissection of the basin: inguinal (with or without pelvic) for the lower limb, axillary levels I to III for the upper limb, and neck dissection with or without superficial parotidectomy for the head and neck. Elective dissection of clinically normal nodes is not routine. Sentinel node biopsy for high-risk cSCC is under study and is not yet standard practice.`
        },
        {
          title: 'Radiotherapy and systemic therapy',
          content: `Primary radiotherapy is an alternative for patients unfit for surgery or where surgery would be disfiguring. Adjuvant radiotherapy is recommended after excision when margins cannot be cleared, for extensive perineural invasion and for nodal disease with multiple nodes or extranodal extension. Radiotherapy should be avoided on unstable scars of the lower limb where possible because of poor healing.

For locally advanced or metastatic cSCC not curable by surgery or radiotherapy, the PD-1 inhibitor cemiplimab (350 mg intravenously every three weeks) produced durable responses in about half of patients in the pivotal trial by Migden and colleagues; pembrolizumab is also approved. Platinum-based chemotherapy and cetuximab have lower response rates and are used where immunotherapy is unavailable. More recently, a placebo-controlled trial (C-POST) reported that adjuvant cemiplimab after surgery and radiotherapy reduced recurrence in selected very high-risk cSCC; this is a specialist oncology decision and is not yet available to most of our patients. Immunotherapy in solid organ transplant recipients risks graft rejection and needs specialist discussion.`
        },
        {
          title: 'Marjolin ulcer: clinical picture',
          content: `Marjolin ulcer is named after Jean-Nicolas Marjolin, who described ulcers arising in scars in the nineteenth century, although the recognition that they were carcinomas came later. The classic history is a burn sustained in childhood, healed by secondary intention with an unstable scar, often over a joint flexure, the scalp or the lower limb, which broke down repeatedly for years and then became an ulcer that would not heal. The latent period is usually long, measured in decades, and an acute form within a year of injury is rare.

Features that should prompt biopsy of any chronic ulcer or scar:

- An ulcer that has failed to heal for three months in spite of correct wound care.
- Raised, rolled or everted edges, exophytic or cauliflower-like growth.
- Increasing size, contact bleeding, new pain or a foul smell.
- Excessive granulation tissue that recurs after curettage.
- Regional lymphadenopathy.

The histology is usually well-differentiated squamous cell carcinoma; BCC, melanoma and sarcomas are rare in this setting. In spite of the favourable grade, Marjolin ulcer behaves aggressively, with a higher rate of nodal metastasis and local recurrence than ordinary cSCC, partly because of late presentation and large size.`
        },
        {
          title: 'Marjolin ulcer: management',
          content: `1. Confirm the diagnosis with multiple edge biopsies.
2. Assess the depth with examination and plain radiographs; use CT or MRI when bone or joint involvement is suspected and the result will change the operation.
3. Examine the regional nodes and confirm suspicious nodes with fine needle aspiration.
4. Treat infection and anaemia, and optimise nutrition before surgery.
5. Perform wide local excision with a margin of at least 2 cm, recommended by most authors, including the underlying fascia; excise periosteum or bone when involved.
6. Consider amputation when the tumour invades bone or a joint extensively, encases major neurovascular structures, or when limb salvage would leave a useless limb.
7. Reconstruct after confirmed clearance, most often with a split-thickness skin graft, which also allows easy surveillance of the bed; use flaps when bone, tendon or neurovascular structures are exposed.
8. Perform therapeutic lymph node dissection for confirmed nodal disease; routine prophylactic dissection of clinically normal nodes is controversial and not standard.
9. Offer adjuvant radiotherapy for close or involved margins and extensive nodal disease, where available.

Prevention is the true treatment: proper management of burns and early excision and grafting of unstable scars.`
        },
        {
          title: 'Albinism and skin cancer',
          content: `Oculocutaneous albinism is an autosomal recessive group of disorders of melanin synthesis; OCA2 is the commonest form in sub-Saharan Africa. People with albinism in the tropics have intense ultraviolet exposure with no melanin protection. Actinic damage, solar lentigines and actinic keratoses appear in childhood, and invasive skin cancers, predominantly cSCC with fewer BCC and only occasional melanoma, appear from adolescence and early adult life, mostly on the head, neck and other exposed sites. Skin cancer is a major cause of premature death in this group in Africa.

A complete programme for people with albinism includes:

- Education from early childhood on shade, wide-brimmed hats, long sleeves, ultraviolet-protective clothing and broad-spectrum sunscreen.
- Regular skin examinations, ideally every few months, with a low threshold for biopsy.
- Early treatment of actinic keratoses with cryotherapy or topical agents.
- Prompt excision of invasive cancers with appropriate margins and reconstruction.
- Attention to social needs: stigma, school and job choices that limit sun exposure, and personal safety, because people with albinism face violence in parts of Africa.

Most of the large, mutilating tumours that reach our theatres in people with albinism could have been treated with a simple excision years earlier.`
        }
      ]
    },
    {
      title: 'Melanoma: Pathology, Subtypes and Staging',
      content: `Melanoma is a malignant tumour of melanocytes. It most commonly arises in the skin but also occurs in mucosa (oral, nasal, anorectal, vulvovaginal), the eye (uvea and conjunctiva) and the meninges. Cutaneous melanoma grows first in a radial phase within the epidermis and superficial dermis, during which metastasis is unlikely, and then develops a vertical growth phase into the dermis, which gives it access to lymphatics and blood vessels.`,
      subsections: [
        {
          title: 'Clinicopathological subtypes',
          content: `| Subtype | Typical patient and site | Features |
| --- | --- | --- |
| Superficial spreading | Commonest in white populations; trunk in men, legs in women | Long radial phase; irregular pigmented macule or plaque |
| Nodular | Any site | Rapid vertical growth; raised, often ulcerated or amelanotic; no radial phase |
| Lentigo maligna melanoma | Elderly, chronically sun-damaged face | Arises in lentigo maligna (melanoma in situ) after a long radial phase |
| Acral lentiginous | Palms, soles, nail apparatus; commonest subtype in black Africans and Asians | Often diagnosed late; parallel ridge pattern on dermoscopy |
| Desmoplastic | Head and neck of elderly patients | Scar-like, often amelanotic; neurotropic; lower nodal spread |
| Amelanotic | Any subtype | Pink or skin-coloured; easily mistaken for BCC, pyogenic granuloma or cSCC |

In white populations superficial spreading melanoma accounts for the majority of cases. In Nigerian and other black African series the acral lentiginous type predominates, most often on the sole of the foot, followed by mucosal sites.`
        },
        {
          title: 'Breslow thickness and other prognostic factors',
          content: `**Breslow thickness** is measured in millimetres with an ocular micrometer from the top of the granular layer of the epidermis (or the base of an ulcer) to the deepest invasive tumour cell. It is the single most important prognostic factor for a localised primary melanoma and drives the excision margin, the indication for sentinel node biopsy and the T category.

**Ulceration** (full-thickness loss of epidermis over the tumour, judged histologically) is the second major factor and upgrades the T category from "a" to "b".

**Clark level** described the anatomical level of invasion (epidermis, papillary dermis, papillary-reticular interface, reticular dermis, subcutaneous fat). It has been dropped from AJCC staging because it is less reproducible and less predictive than Breslow thickness, although pathologists may still report it.

**Mitotic rate** remains an important prognostic factor and should be reported, but since the AJCC 8th edition it no longer defines T1b.

Other adverse features include microsatellites, lymphovascular invasion, regression, male sex, older age and axial (trunk, head and neck) site. The strongest prognostic factor of all is the status of the regional lymph nodes.`
        },
        {
          title: 'AJCC 8th edition T category',
          content: `| T category | Breslow thickness | Ulceration |
| --- | --- | --- |
| Tis | Melanoma in situ | Not applicable |
| T1a | Under 0.8 mm | Without ulceration |
| T1b | Under 0.8 mm with ulceration, or 0.8–1.0 mm | With or without ulceration |
| T2a / T2b | Over 1.0 mm to 2.0 mm | a: without, b: with |
| T3a / T3b | Over 2.0 mm to 4.0 mm | a: without, b: with |
| T4a / T4b | Over 4.0 mm | a: without, b: with |

The 0.8 mm threshold was introduced in the 8th edition because the risk of a positive sentinel node rises meaningfully above it. Thickness is recorded to the nearest 0.1 mm.`
        },
        {
          title: 'N and M categories and stage groups',
          content: `N category depends on the number of tumour-involved regional nodes, whether they were clinically occult (found by sentinel node biopsy) or clinically detected, and the presence of in-transit, satellite or microsatellite metastases. N1 is one node or in-transit disease without nodes; N2 is two or three nodes or in-transit disease with one node; N3 is four or more nodes, matted nodes, or in-transit disease with two or more nodes.

M category is by site: M1a distant skin, soft tissue or non-regional nodes; M1b lung; M1c other visceral sites excluding the central nervous system; M1d central nervous system. A suffix (0) or (1) records whether serum lactate dehydrogenase is normal or raised, because a raised LDH carries a worse prognosis.

| Stage | Broad meaning |
| --- | --- |
| 0 | Melanoma in situ |
| I | Thin primary (T1a to T2a), nodes negative |
| II | Thicker or ulcerated primary (T2b to T4b), nodes negative |
| III | Regional nodal, in-transit, satellite or microsatellite disease (subgroups IIIA to IIID) |
| IV | Distant metastasis |

Survival falls steeply from stage I, where most patients are cured, through stage II, where thick ulcerated T4b tumours carry a prognosis worse than some stage IIIA disease, to stage IV, where survival was historically measured in months before modern immunotherapy and targeted drugs.`
        }
      ]
    },
    {
      title: 'Melanoma: Surgical and Systemic Management',
      content: `Management follows a sequence: excisional biopsy and histology, clinical staging, wide local excision with sentinel node biopsy where indicated, treatment of the regional nodes when involved, adjuvant systemic therapy for high-risk resected disease where available, and treatment of advanced disease.`,
      subsections: [
        {
          title: 'Step-by-step algorithm',
          content: `1. Suspicious pigmented lesion: excisional biopsy with a 1–3 mm margin, oriented along the lymphatic axis.
2. Histology confirms melanoma: record Breslow thickness, ulceration, mitotic rate, margins, microsatellites and subtype.
3. Clinical staging: full skin and node examination. Imaging is not needed for thin melanoma with no symptoms; for stage IIB and above, and for any clinical nodal or distant suspicion, CT of chest, abdomen and pelvis (or PET-CT), with brain MRI in higher stages, is recommended or considered in most guidelines; the exact stage thresholds differ between NCCN, European and UK guidance.
4. Wide local excision with a margin based on Breslow thickness.
5. Sentinel lymph node biopsy at the same operation as the wide excision for T1b and thicker tumours, after discussion with the patient.
6. Positive sentinel node: in most patients, nodal ultrasound surveillance rather than completion dissection, and consideration of adjuvant therapy.
7. Clinically or radiologically involved nodes confirmed by cytology: staging imaging, then therapeutic lymph node dissection, with neoadjuvant immunotherapy now an option in well-resourced centres.
8. Stage III or high-risk stage II after surgery: consider adjuvant anti-PD-1 therapy, or BRAF plus MEK inhibitors for BRAF V600-mutant stage III disease.
9. Stage IV or unresectable disease: systemic therapy, with surgery or radiotherapy for selected oligometastatic or symptomatic disease.
10. Follow-up at intervals based on stage, with patient education on self-examination of the skin and nodes.`
        },
        {
          title: 'Wide local excision margins',
          content: `| Breslow thickness | Recommended clinical margin |
| --- | --- |
| In situ | 0.5–1 cm (lentigo maligna may need more or margin-controlled surgery) |
| 1.0 mm or less | 1 cm |
| Over 1.0 mm to 2.0 mm | 1–2 cm |
| Over 2.0 mm to 4.0 mm | 2 cm |
| Over 4.0 mm | 2 cm |

These margins, summarised from the NCCN and European guidelines, are clinical margins measured from the edge of the scar or residual lesion, and the excision extends down to, but usually not through, the deep fascia. Randomised trials showed that margins wider than 2 cm do not improve survival and increase the need for grafts and flaps. Guidelines differ slightly; older UK guidance (2010), for example, allowed 2–3 cm for tumours over 2 mm, whereas most current guidelines settle on 2 cm. Whether 1 cm is enough for thicker tumours is being tested in an ongoing randomised trial (MelMarT-II), so expect this area to change.

Where anatomy prevents the full margin, as on the face, ear or digits, a smaller margin with histological confirmation is acceptable, and for subungual and many digital melanomas amputation is the appropriate operation (see the special operative section).`
        },
        {
          title: 'Sentinel lymph node biopsy',
          content: `The sentinel node is the first node in the regional basin to receive lymph from the primary. It is identified by preoperative lymphoscintigraphy with technetium-99m-labelled colloid, intraoperative gamma probe detection and, often, injection of patent blue or isosulfan blue dye around the biopsy scar. The node is examined with serial sections and immunohistochemistry.

Indications in current guidelines:

- Discuss and offer for T1b melanoma (0.8–1.0 mm, or under 0.8 mm with ulceration), where the risk of a positive node is about 5–10%.
- Offer for T2 to T4 melanoma with clinically negative nodes.
- Generally not indicated for T1a melanoma without other adverse features.

Sentinel node biopsy is primarily a **staging** procedure. MSLT-I (Morton and colleagues, final report in 2014) showed that it gave accurate staging and improved disease-free survival but did not improve melanoma-specific survival in the whole population; it identifies patients who may benefit from adjuvant therapy and from close nodal surveillance. Complications include seroma, infection, lymphoedema (much less than after full dissection) and allergic reaction to blue dye.

In much of Nigeria, lymphoscintigraphy and gamma probes are not available. Blue dye alone has a lower identification rate and should be used with an understanding of that limitation. Most of our patients present with clinically involved nodes, for whom sentinel node biopsy is irrelevant.`
        },
        {
          title: 'Completion and therapeutic node dissection',
          content: `For many years a positive sentinel node was followed by completion lymph node dissection of the basin. Two randomised trials changed this. DeCOG-SLT (Leiter and colleagues, 2016) and MSLT-II (Faries and colleagues, 2017) both found no melanoma-specific survival benefit from immediate completion dissection compared with nodal observation with regular ultrasound, although dissection improved regional control. Most sentinel-positive patients are now managed with ultrasound surveillance, and completion dissection is reserved for selected cases or patients who cannot be followed reliably. This last caveat is important in our setting: where serial specialist ultrasound and reliable follow-up are not available, completion dissection may still be the safer choice, and the decision should be individualised.

**Therapeutic lymph node dissection** remains standard for clinically detected nodal disease confirmed by cytology or biopsy, after staging imaging has excluded distant disease. A groin dissection for melanoma removes the superficial inguinal nodes, and the deep (iliac and obturator) nodes are added when imaging shows pelvic disease or Cloquet node is involved. An axillary dissection for melanoma clears levels I to III. Complications include wound infection, flap necrosis, seroma, lymphocoele, nerve injury and lymphoedema, which is commonest after groin dissection.`
        },
        {
          title: 'Adjuvant and systemic therapy',
          content: `Modern systemic therapy has transformed melanoma outcomes in well-resourced settings:

- **Adjuvant anti-PD-1 therapy** after resection of stage III disease reduces recurrence: nivolumab (CheckMate 238) and pembrolizumab (KEYNOTE-054), typically for one year. Pembrolizumab and nivolumab are also used for resected stage IIB and IIC disease. Usual regimens are pembrolizumab 200 mg intravenously every three weeks or 400 mg every six weeks, and nivolumab 240 mg every two weeks or 480 mg every four weeks.
- **Adjuvant dabrafenib plus trametinib** for one year reduces recurrence in resected BRAF V600-mutant stage III melanoma (COMBI-AD).
- **Neoadjuvant immunotherapy** before therapeutic dissection of clinically involved nodes improved event-free survival over adjuvant therapy alone in recent trials and is entering practice in specialist centres.
- **Advanced disease**: combination nivolumab plus ipilimumab, single-agent anti-PD-1 therapy, or BRAF plus MEK inhibitors for BRAF-mutant disease, have produced long-term survival in a proportion of patients who would previously have died within a year.

Immune checkpoint inhibitors cause immune-related adverse events (colitis, hepatitis, pneumonitis, endocrinopathies including hypophysitis and thyroiditis, and dermatitis) that may be severe and need prompt corticosteroids. These drugs are expensive and not widely available in Nigeria, which is one more reason why early diagnosis and adequate surgery matter so much here. Dacarbazine chemotherapy, which has a low response rate and no proven survival benefit, is still used where newer drugs cannot be obtained, mainly for palliation.

**Radiotherapy** has a role for brain metastases (stereotactic radiosurgery), symptomatic bone metastases, desmoplastic melanoma with close margins and, selectively, after nodal dissection with a high risk of regional relapse. **In-transit disease** may be treated with excision, intralesional therapy, isolated limb infusion or perfusion in specialist centres, or systemic therapy.`
        }
      ]
    },
    {
      title: 'Other Skin Malignancies the Surgeon Must Know',
      content: `Rarer tumours are examined because their management differs sharply from that of BCC, cSCC and melanoma, and because missing them costs patients their lives or their limbs.

| Tumour | Key features | Principles of management |
| --- | --- | --- |
| Merkel cell carcinoma | Rapidly growing painless red or violaceous nodule on sun-exposed skin of elderly or immunosuppressed patients; CK20 positive in a perinuclear dot pattern; Merkel cell polyomavirus in many | Excision with 1–2 cm margins, sentinel node biopsy, radiotherapy to the bed and nodes; anti-PD-L1 or anti-PD-1 therapy (avelumab, pembrolizumab) for advanced disease |
| Dermatofibrosarcoma protuberans | Slow-growing firm, often protuberant plaque on the trunk of young adults; CD34 positive; COL1A1–PDGFB fusion | Mohs or wide excision with 2–3 cm margins including fascia; imatinib for unresectable or metastatic disease; very high local recurrence after inadequate excision |
| Kaposi sarcoma | Purple macules, plaques and nodules, often on the feet and legs; HHV-8 driven; classic, endemic African, iatrogenic and AIDS-associated forms | Antiretroviral therapy for AIDS-associated disease; radiotherapy, intralesional or systemic chemotherapy (liposomal doxorubicin, paclitaxel) for extensive disease; surgery only for selected small lesions or biopsy |
| Cutaneous angiosarcoma | Bruise-like purple patch on the scalp or face of the elderly, or in irradiated or lymphoedematous skin (Stewart–Treves syndrome) | Wide excision is difficult because margins are indistinct; radiotherapy and chemotherapy; poor prognosis |
| Sebaceous carcinoma | Eyelid nodule mistaken for chalazion; association with Muir–Torre syndrome | Wide or margin-controlled excision; investigate for Lynch-related cancers |
| Mycosis fungoides | Patches and plaques that persist for years, often diagnosed as eczema | Dermatology and haematology led: skin-directed therapy, phototherapy, radiotherapy |`,
      subsections: [
        {
          title: 'Merkel cell carcinoma mnemonic',
          content: `The AEIOU features described by Heath and colleagues help recall the typical patient: **A**symptomatic (non-tender), **E**xpanding rapidly, **I**mmunosuppressed, **O**lder than 50 years, and **U**ltraviolet-exposed site on fair skin. Merkel cell carcinoma is uncommon in black Africans, but HIV-associated cases occur. The behaviour is closer to small cell carcinoma of the lung than to BCC: early nodal spread, high recurrence and sensitivity to radiotherapy.`
        },
        {
          title: 'Kaposi sarcoma in Nigerian practice',
          content: `Kaposi sarcoma is the skin malignancy the surgical resident is most often asked to biopsy in an HIV clinic. Every patient with suspected Kaposi sarcoma needs an HIV test, a CD4 count and viral load where available, and examination of the oral cavity, because palatal lesions suggest visceral involvement. Gastrointestinal and pulmonary disease may cause bleeding or respiratory failure. Antiretroviral therapy alone causes regression of many lesions; chemotherapy is indicated for extensive skin disease, oedema, visceral disease or rapid progression. Lesions on the foot may ulcerate and bleed and be mistaken for pyogenic granuloma or acral melanoma, so histology is required.`
        }
      ]
    },
    {
      title: 'Operative and Reconstructive Principles',
      content: `Skin cancer surgery has two separate goals that must never be confused: complete removal of the tumour, and restoration of form and function. The oncological goal always comes first.`,
      subsections: [
        {
          title: 'Planning and marking the excision',
          content: `1. Mark the visible and palpable edge of the tumour under good light, with magnification if available, before infiltrating local anaesthetic, which distorts the edge.
2. Mark the chosen margin around it with a ruler.
3. Design the ellipse with a length about three times its width and angles of about 30 degrees to avoid dog-ears, oriented along relaxed skin tension lines on the face and trunk and along the long axis on limbs.
4. Excise to the planned depth, keeping the scalpel perpendicular to the skin, and handle the specimen gently.
5. Orient the specimen with marking sutures (for example a long suture at 12 o'clock and a short suture at 3 o'clock) and draw a diagram on the request form.
6. Record the size, site, margin, depth and orientation in the operation note.`
        },
        {
          title: 'Margin control before reconstruction',
          content: `Direct closure and skin grafts allow later re-excision with little difficulty, because the original tumour bed stays where it was. Local flaps rotate, advance or transpose tissue over the defect, so that if the margins turn out to be involved, the surgeon no longer knows where the residual tumour lies. For high-risk tumours, therefore:

- Use frozen-section margin assessment where a reliable pathology service exists.
- Otherwise, excise, dress the wound or apply a temporary graft, wait for paraffin histology, and reconstruct definitively when margins are confirmed clear (delayed reconstruction).
- Avoid flap reconstruction after excision of a recurrent, morphoeic or poorly defined tumour until clearance is known.

A small wait of a few days to a fortnight for definitive histology costs the patient far less than a recurrence hidden under a flap.`
        },
        {
          title: 'The reconstructive options',
          content: `| Option | Best used for | Comments |
| --- | --- | --- |
| Healing by secondary intention | Small defects on concave sites (inner canthus, conchal bowl, alar groove) | Good results on concavities; contracture near free margins |
| Direct closure | Most defects up to about one third of the local skin laxity | Simplest and best when tension-free |
| Split-thickness skin graft | Large defects, scalp, limbs, Marjolin ulcer beds, sole defects after wide excision | Allows surveillance; poor colour and contour on the face |
| Full-thickness skin graft | Nose, eyelids, ears, face | Donor sites: postauricular, preauricular, supraclavicular |
| Local flaps | Face, digits, exposed structures | Rhomboid, bilobed, nasolabial, forehead and advancement flaps; only after margins are clear |
| Regional and free flaps | Large defects, exposed bone, joints, vessels; scalp and lower limb | Need expertise and resources; reserve for selected patients |

Specific sites have their own demands. Eyelid defects need reconstruction of both lamellae and protection of the cornea. Lip defects of up to about one third can usually be closed directly with a full-thickness wedge. Nasal defects follow the subunit principle. Wide excision of an acral melanoma of the sole leaves a weight-bearing defect that is usually grafted, with a local or instep flap for the heel where expertise exists.`
        },
        {
          title: 'Amputation for digital and subungual tumours',
          content: `Subungual melanoma of the thumb or great toe and invasive subungual cSCC that involves bone are treated by amputation. The traditional teaching of amputation one joint proximal to the tumour has given way to functional amputation at the most distal level that achieves clearance, because more proximal amputation has not been shown to improve survival. For thumb melanoma this often means amputation through or just proximal to the interphalangeal joint, and for the hallux through the metatarsophalangeal joint, but the level must be individualised to the extent of the tumour. Melanoma in situ of the nail unit may be treated by excision of the whole nail apparatus with a skin graft, preserving the digit.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `Age, pregnancy and the immune state change the likely diagnosis, the safety of investigations and the balance of benefit and harm of treatment.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `Skin cancer in children is rare except in xeroderma pigmentosum, albinism, Gorlin syndrome and large congenital melanocytic naevi. Spitz naevi, which present as pink or pigmented, rapidly growing papules in children, are benign but can look histologically worrying; atypical Spitz tumours are best excised and reviewed by an experienced dermatopathologist. Large and giant congenital naevi need lifelong surveillance and examination of any new nodule, with MRI of the brain and spine in selected infants to look for neurocutaneous melanosis. Childhood is also the time to begin sun protection for children with albinism, through parents and schools.`
        },
        {
          title: 'The elderly',
          content: `Elderly patients have most of the BCC, cSCC, lentigo maligna and Merkel cell carcinoma in white populations, and many have comorbidity, anticoagulants and limited mobility. Most skin cancer surgery can be done under local anaesthesia, which is safe even in the very old. Decisions should consider life expectancy, the expected growth rate of the tumour and the patient's wishes: a small, low-risk BCC in a frail ninety-year-old may reasonably be observed or treated with radiotherapy, whereas a growing cSCC on the ear should still be excised. Stopping anticoagulants is rarely necessary for simple excisions; follow local protocols.`
        },
        {
          title: 'Pregnancy',
          content: `Melanoma is one of the commoner cancers diagnosed in pregnancy because it affects young women. Stage for stage, the prognosis of melanoma diagnosed in pregnancy is broadly similar to that outside pregnancy, although some studies suggest a modestly worse outcome. Practical points:

- Do not delay biopsy of a changing pigmented lesion because the patient is pregnant; naevi may darken in pregnancy, but a changing lesion still needs histology.
- Excisional biopsy and wide local excision can be done under local anaesthesia at any stage of pregnancy.
- Sentinel node biopsy with technetium-99m is considered acceptable because the fetal radiation dose is very low; blue dye is usually avoided because of the risk of maternal anaphylaxis.
- Avoid CT where possible; use ultrasound and MRI without gadolinium for staging.
- Systemic therapy decisions require multidisciplinary discussion with the obstetric team; immune checkpoint and BRAF inhibitors are generally avoided in pregnancy.
- Advise on timing of future pregnancies according to stage and recurrence risk.`
        },
        {
          title: 'Immunosuppressed patients and HIV',
          content: `Solid organ transplant recipients have a very greatly increased risk of cSCC, and their tumours are more aggressive and more often multiple. Management includes regular skin surveillance, aggressive treatment of actinic keratoses, discussion with the transplant team about reducing immunosuppression or switching to an mTOR inhibitor, and caution with immune checkpoint inhibitors because of rejection. People living with HIV have increased risks of Kaposi sarcoma, HPV-related anogenital and periungual squamous cancer and, to a lesser extent, other keratinocyte cancers. Effective antiretroviral therapy reduces the risk of Kaposi sarcoma and should accompany any surgical or oncological treatment.`
        }
      ]
    },
    {
      title: 'Complications, Prognosis and Follow-Up',
      content: `Complications arise from the disease and from its treatment, and both are more frequent when patients present late.

| Complication | Typical setting | Prevention and management |
| --- | --- | --- |
| Incomplete excision | Poorly defined BCC, large cSCC, flap before histology | Margin control; re-excision, Mohs or radiotherapy |
| Local recurrence | Inadequate margins, aggressive histology, scar carcinoma | Adequate primary excision; surveillance; re-excision |
| Graft loss | Infected tumour beds, shear on limbs | Debride and treat infection first; tie-over dressing, splintage |
| Seroma and lymphocoele | Groin and axillary dissection, sentinel node biopsy | Suction drains, aspiration, compression |
| Wound breakdown and flap necrosis | Groin dissection, irradiated tissue | Careful flap design; sartorius transposition to cover femoral vessels |
| Lymphoedema | Groin dissection more than axillary | Limb elevation, compression, physiotherapy, skin care |
| Ectropion and lip deformity | Eyelid, cheek and lip excisions | Vertical tension avoidance, full-thickness grafts, canthal support |
| Haemorrhage from fungating tumour | Neglected cSCC or melanoma near major vessels | Pressure, haemostatic dressings, palliative radiotherapy, urgent surgery |`,
      subsections: [
        {
          title: 'Prognosis',
          content: `- **BCC**: cure rates exceed 95% for primary low-risk tumours treated surgically, and Mohs surgery achieves the lowest recurrence for high-risk and recurrent tumours. Death is exceptional and follows neglected destructive or metastatic disease.
- **cSCC**: most small, low-risk tumours are cured. Risk of nodal metastasis and death rises with the high-risk features above, especially in the Brigham and Women's T2b and T3 groups, in Marjolin ulcer and in immunosuppressed patients.
- **Melanoma**: prognosis is determined by stage. Thin, node-negative melanoma has an excellent outlook; ulcerated thick primaries and nodal disease reduce survival markedly; distant metastasis was usually fatal before immunotherapy and targeted therapy, which now achieve long-term survival in a proportion of patients. Acral melanoma in black Africans has a poor reported outcome, largely because of late stage at diagnosis. Whether acral melanoma is also intrinsically worse stage for stage is debated; some series suggest a modestly worse outcome even after allowing for stage.`
        },
        {
          title: 'Follow-up',
          content: `The aims of follow-up are to detect local recurrence, nodal recurrence, new primary cancers and treatment complications, and to reinforce sun protection and self-examination.

- Low-risk BCC: one review after treatment with education, then discharge with advice to return if a new lesion appears, unless there are multiple tumours or a syndrome.
- cSCC: more frequent review, for example every 3–6 months for the first two years for high-risk tumours, with node examination at each visit, and longer follow-up for immunosuppressed patients.
- Melanoma: intervals depend on stage; guidelines differ, but stage I disease is commonly reviewed every 3–6 months for some years, and stage IIB and above may include periodic imaging. Teach every patient to examine the scar, the skin between the scar and the nodes, and the node basin.

In practice, because many of our patients cannot travel easily, every visit should be treated as possibly the last: examine thoroughly, educate carefully, and give the patient written instructions on what changes should bring them back.`
        }
      ]
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Most of the advances described above, Mohs surgery, lymphoscintigraphy, molecular testing and checkpoint inhibitors, are unavailable or unaffordable to most Nigerian patients. Good outcomes still depend mainly on things that are available: a careful examination, an early biopsy, an adequate excision and honest follow-up.`,
      subsections: [
        {
          title: 'What can be done everywhere',
          content: `- Biopsy every chronic ulcer that fails to heal after three months of proper care, and every changing pigmented lesion of the sole or nail.
- Examine the whole skin and every node basin at the first visit.
- Use excision with standard margins and delayed reconstruction when histology is slow, instead of risking a flap over an unknown margin.
- Use split-thickness skin grafts liberally for large defects; they are reliable, cheap and allow surveillance.
- Confirm nodal disease with fine needle aspiration cytology, which is inexpensive and widely available.
- Use plain chest radiography and abdominal ultrasound for basic staging when CT is unavailable or unaffordable, recognising their lower sensitivity.
- Provide early excision and resurfacing of unstable burn scars and sun protection programmes for people with albinism; these are the most cost-effective cancer prevention in our practice.
- Discuss patients in a multidisciplinary meeting with pathology, radiotherapy and oncology when these exist, and refer early when they do not.`
        },
        {
          title: 'Barriers and how to reduce them',
          content: `| Barrier | Effect | Practical response |
| --- | --- | --- |
| Late presentation and traditional treatment | Large, infected, metastatic tumours | Community education through primary care, churches, mosques and albinism associations |
| Pathology delays | Uncertain margins and delayed reconstruction | Good request forms, oriented specimens, direct liaison with the pathologist |
| Cost of surgery and drugs | Default from treatment | Staged care, social welfare referral, health insurance enrolment |
| Fear of amputation | Refusal of curative surgery | Early, honest counselling with images of outcomes; involve family; offer limb-sparing options where oncologically safe |
| Limited radiotherapy | Margin-positive and nodal disease undertreated | Early referral, wider initial excision where safe |
| Loss to follow-up | Late detection of recurrence | Telephone contact, written self-examination instructions |

A realistic aim for a Nigerian surgical unit is that every patient with skin cancer leaves with a histological diagnosis, a documented stage, an operation done to accepted oncological standards, and a follow-up plan they understand.`
        },
        {
          title: 'Palliative care',
          content: `Many patients present with incurable disease. Palliation still has much to offer: simple or palliative excision of a fungating, bleeding or foul-smelling tumour, topical metronidazole and charcoal dressings for odour, haemostatic dressings and tranexamic acid for bleeding, single-fraction radiotherapy for pain and bleeding where available, amputation of a painful, useless, infected limb, adequate analgesia following the WHO analgesic ladder with oral morphine, and early involvement of palliative care and the family. Relief of odour and pain restores dignity and social contact, which patients and families value greatly.`
        }
      ]
    }
  ],
  keyPoints: [
    'Skin cancers are classified by cell of origin: keratinocyte carcinomas (BCC and cSCC), melanoma from melanocytes, and rarer tumours such as Merkel cell carcinoma, DFSP and Kaposi sarcoma',
    'In black Africans cSCC is usually the commonest reported skin cancer, mostly arising in chronic ulcers and burn scars, while melanoma is mainly acral lentiginous on the sole',
    'Any chronic ulcer that fails to heal after three months of proper care should be biopsied from several sites at its edge',
    'Suspected melanoma needs excisional biopsy with a 1–3 mm margin, oriented along the lymphatic axis, never a shave biopsy or a flap before diagnosis',
    'Breslow thickness, ulceration and nodal status are the main prognostic factors in melanoma; the AJCC 8th edition T1b threshold is 0.8 mm',
    'Melanoma excision margins: in situ 0.5–1 cm, up to 1 mm 1 cm, 1–2 mm 1–2 cm, over 2 mm 2 cm; wider margins do not improve survival',
    'Sentinel node biopsy is a staging operation offered from T1b upwards; MSLT-II and DeCOG-SLT showed no survival benefit from routine completion dissection after a positive sentinel node',
    'Low-risk BCC and cSCC are excised with about 4 mm margins; high-risk tumours need wider margins or margin-controlled (Mohs) surgery',
    'Confirm clear margins before using a flap; where frozen section is not available, use delayed reconstruction',
    'Marjolin ulcer is usually well-differentiated SCC but behaves aggressively; treat with wide excision of at least 2 cm, therapeutic node dissection when nodes are involved, and amputation for extensive bone invasion',
    'People with albinism in Africa develop cSCC from early adult life; sun protection and regular skin checks from childhood prevent most of these cancers',
    'Immunotherapy and targeted therapy have transformed advanced melanoma and cSCC, but in Nigeria outcomes depend mainly on early diagnosis and adequate surgery'
  ],
  examTips: [
    'When asked to examine a skin lesion, describe site, size, shape, colour, surface, edge, base, depth and fixation, then always examine the regional lymph nodes and say you would look for satellite and in-transit lesions',
    'Know the AJCC 8th edition melanoma T categories by heart, especially the 0.8 mm threshold and ulceration as the a/b modifier, and state that Clark level is no longer used for staging',
    'Be ready to define Breslow thickness precisely: from the top of the granular layer, or the base of an ulcer, to the deepest invasive cell',
    'For any question on Marjolin ulcer, mention the long latent period, the need for multiple edge biopsies, wide excision, nodal assessment and prevention by early treatment of unstable scars',
    'When asked about sentinel node biopsy, say it is a staging procedure and quote MSLT-I and MSLT-II correctly: staging and disease-free survival benefit, but no survival benefit from completion dissection',
    'Draw the edge of a BCC (rolled, pearly), cSCC (everted) and benign ulcer (sloping) in viva answers; examiners like clear comparisons',
    'Always relate your answer to the Nigerian setting: late presentation, acral melanoma, albinism and limited resources are expected in WACS and NPMCN discussions'
  ],
  clinicalPearls: [
    'A "jigger" lesion, fungal nail or non-healing wound on the sole of an adult that does not respond to treatment is acral melanoma until histology says otherwise',
    'The Hutchinson sign, pigment spreading onto the proximal or lateral nail fold, is a strong clue to subungual melanoma',
    'Biopsy the edge of a chronic ulcer, not the centre: granulation tissue in the centre may give a falsely benign result',
    'Mark the tumour edge and the margin before injecting local anaesthetic, because the infiltration blurs the edge and makes the lesion look smaller',
    'An enlarged node next to an infected fungating tumour may be reactive; confirm with fine needle aspiration before committing the patient to a dissection',
    'A split-thickness skin graft on a Marjolin ulcer bed is not a poor reconstruction; it is often the best one because recurrence can be seen early',
    'Amelanotic melanoma looks pink and is easily called a pyogenic granuloma; send every excised "pyogenic granuloma" in an adult for histology',
    'Morphoeic BCC extends well beyond what you can see; plan a wider margin or margin control, and never close it with a flap before histology'
  ],
  commonMistakes: [
    'Performing a shave or partial biopsy of a suspected melanoma when excision was possible, so that the true Breslow thickness cannot be measured',
    'Closing a skin cancer defect with a local flap before histological confirmation of clear margins, making re-excision of residual tumour impossible to target',
    'Treating a chronic ulcer or unstable burn scar for months with dressings without a biopsy',
    'Orienting a limb biopsy horizontally, which makes later wide excision and direct closure difficult and may disturb lymphatic mapping',
    'Using excision margins wider than 2 cm for melanoma in the belief that this improves survival, causing unnecessary morbidity',
    'Forgetting to examine the regional nodes, the whole skin, and the path between the primary and the nodes for in-transit metastases',
    'Labelling every enlarged node next to a fungating tumour as metastasis and performing a dissection without cytological confirmation',
    'Assuming that all melanomas are BRAF mutant and eligible for targeted therapy; acral melanomas in African patients are less often BRAF mutant'
  ],
  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Thorne CH, Chung KC, Gosain AK, et al., eds. Grabb and Smith\'s Plastic Surgery. 7th ed. Philadelphia: Lippincott Williams & Wilkins; 2014.',
    'Gershenwald JE, Scolyer RA, Hess KR, et al. Melanoma staging: evidence-based changes in the American Joint Committee on Cancer eighth edition cancer staging manual. CA Cancer J Clin. 2017;67(6):472–492.',
    'Morton DL, Thompson JF, Cochran AJ, et al. Final trial report of sentinel-node biopsy versus nodal observation in melanoma. N Engl J Med. 2014;370(7):599–609.',
    'Faries MB, Thompson JF, Cochran AJ, et al. Completion dissection or observation for sentinel-node metastasis in melanoma. N Engl J Med. 2017;376(23):2211–2222.',
    'Leiter U, Stadler R, Mauch C, et al. Complete lymph node dissection versus no dissection in patients with sentinel lymph node biopsy positive melanoma (DeCOG-SLT): a multicentre, randomised, phase 3 trial. Lancet Oncol. 2016;17(6):757–767.',
    'Eggermont AMM, Blank CU, Mandala M, et al. Adjuvant pembrolizumab versus placebo in resected stage III melanoma. N Engl J Med. 2018;378(19):1789–1801.',
    'Keohane SG, Botting J, Budny PG, et al. British Association of Dermatologists guidelines for the management of people with cutaneous squamous cell carcinoma 2020. Br J Dermatol. 2021;184(3):401–414.',
    'Nasr I, McGrath EJ, Harwood CA, et al. British Association of Dermatologists guidelines for the management of adults with basal cell carcinoma 2021. Br J Dermatol. 2021;185(5):899–920.',
    'Wolf DJ, Zitelli JA. Surgical margins for basal cell carcinoma. Arch Dermatol. 1987;123(3):340–344.',
    'Brodland DG, Zitelli JA. Surgical margins for excision of primary cutaneous squamous cell carcinoma. J Am Acad Dermatol. 1992;27(2):241–248.',
    'Migden MR, Rischin D, Schmults CD, et al. PD-1 blockade with cemiplimab in advanced cutaneous squamous-cell carcinoma. N Engl J Med. 2018;379(4):341–351.',
    'Arnold M, Singh D, Laversanne M, et al. Global burden of cutaneous melanoma in 2020 and projections to 2040. JAMA Dermatol. 2022;158(5):495–503.',
    'National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Melanoma: Cutaneous; Basal Cell Skin Cancer; Squamous Cell Skin Cancer. Current versions, available at nccn.org.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 52-year-old farmer presents with a 6 cm ulcer on the lateral leg arising in a burn scar he sustained at the age of eight. The scar has broken down repeatedly for years, and over the last four months the ulcer has enlarged, bled on contact and developed a raised edge. What is the most appropriate next step?`,
      options: [
        `Daily saline dressings and oral antibiotics for six weeks, then review`,
        `Multiple incisional biopsies from different parts of the ulcer edge`,
        `Wide local excision with 2 cm margins and immediate split-skin grafting`,
        `Single punch biopsy from the centre of the ulcer base`,
        `Below-knee amputation because the ulcer is longer than 5 cm`
      ],
      correctAnswer: 1,
      explanation: `This is a likely Marjolin ulcer, and diagnosis must precede definitive surgery. Several biopsies from the edge sample the tumour reliably, whereas a single central biopsy may show only granulation tissue and falsely reassure. Prolonged dressings delay diagnosis in an ulcer that already has malignant features. Wide excision with grafting is the probable treatment, but it should follow histological confirmation and staging. Amputation is reserved for extensive bone or joint invasion or an unsalvageable limb, not decided by ulcer length.`
    },
    {
      id: 'q2',
      question: `A 34-year-old woman has a changing 9 mm pigmented lesion on the back of her calf with irregular border and several colours. The nodes are clinically normal. The lesion can be removed and closed directly. Which initial procedure is most appropriate?`,
      options: [
        `Shave biopsy of the most raised area for rapid diagnosis`,
        `Wide local excision with 2 cm margins and split-skin graft`,
        `Punch biopsy from the edge of the lesion`,
        `Excisional biopsy with a 2 mm margin, oriented longitudinally on the leg`,
        `Excision with a 1 cm margin closed with a transposition flap`
      ],
      correctAnswer: 3,
      explanation: `Suspected melanoma that can be closed directly should be excised completely with a 1–3 mm margin so that the pathologist can measure Breslow thickness accurately; longitudinal orientation on a limb eases later wide excision and avoids disturbing lymphatic mapping. A shave biopsy may transect the lesion and lose depth. A punch biopsy samples only part of a small, excisable lesion. Wide excision with a graft, or a flap, before diagnosis risks overtreatment and destroys the anatomy needed for re-excision and sentinel mapping.`
    },
    {
      id: 'q3',
      question: `Histology of an excised pigmented lesion from the forearm shows melanoma with a Breslow thickness of 0.9 mm, no ulceration and a mitotic rate of 1 per square millimetre. Nodes are clinically normal. Under the AJCC 8th edition, what is the T category?`,
      options: [
        `T1b`,
        `T1a`,
        `T2a`,
        `Tis`,
        `T2b`
      ],
      correctAnswer: 0,
      explanation: `In the AJCC 8th edition, T1 includes melanomas up to 1.0 mm. T1a is under 0.8 mm without ulceration; T1b is under 0.8 mm with ulceration or 0.8–1.0 mm with or without ulceration. At 0.9 mm this is T1b irrespective of ulceration or mitoses, because mitotic rate was removed from T1 subcategorisation. T2 begins above 1.0 mm, so T2a and T2b are wrong. Tis is melanoma in situ without dermal invasion. The T1b designation matters because it brings sentinel node biopsy into discussion.`
    },
    {
      id: 'q4',
      question: `A 47-year-old man has had wide local excision for a 2.6 mm non-ulcerated melanoma of the thigh. Sentinel node biopsy showed a 0.4 mm deposit in one inguinal node. CT staging is clear. He lives near the hospital, can attend for regular nodal ultrasound, and adjuvant therapy is available. What is the most appropriate management of the groin?`,
      options: [
        `Immediate completion superficial and deep groin dissection`,
        `Radiotherapy to the inguinal basin`,
        `No further groin assessment because the deposit is small`,
        `Elective dissection of the contralateral groin`,
        `Regular nodal ultrasound surveillance with discussion of adjuvant therapy`
      ],
      correctAnswer: 4,
      explanation: `MSLT-II and DeCOG-SLT showed no melanoma-specific survival benefit from immediate completion dissection after a positive sentinel node compared with ultrasound surveillance, while dissection added morbidity such as lymphoedema. A reliable patient with access to surveillance and adjuvant therapy should therefore be observed with nodal ultrasound and considered for adjuvant anti-PD-1 therapy for stage III disease. Completion dissection remains an option when surveillance is impractical. Radiotherapy is not standard here, ignoring the node is unsafe, and contralateral dissection has no basis.`
    },
    {
      id: 'q5',
      question: `A 68-year-old fair-skinned expatriate engineer has a 1.2 cm well-defined pearly nodule with telangiectasia on the upper back. Biopsy confirms nodular basal cell carcinoma. What is the most appropriate treatment?`,
      options: [
        `Mohs micrographic surgery`,
        `Topical imiquimod 5% cream for six weeks`,
        `Surgical excision with a 4 mm clinical margin and direct closure`,
        `Wide excision with a 2 cm margin and split-skin graft`,
        `Oral vismodegib 150 mg daily`
      ],
      correctAnswer: 2,
      explanation: `A small, well-defined nodular BCC on the trunk is low risk. Excision with a 4 mm margin clears about 95% of such tumours (Wolf and Zitelli) and gives histological confirmation. Mohs surgery is reserved for high-risk sites, aggressive histology and recurrent tumours, so it is unnecessary here. Imiquimod is suitable for superficial, not nodular, BCC. A 2 cm margin is a melanoma margin and causes needless morbidity. Vismodegib is for locally advanced or metastatic BCC unsuitable for surgery or radiotherapy.`
    },
    {
      id: 'q6',
      question: `A 63-year-old woman has a 1.5 cm poorly defined, waxy, scar-like plaque on the nasal ala. Biopsy shows morphoeic basal cell carcinoma. Which management offers the best combination of cure and tissue preservation?`,
      options: [
        `Curettage and cautery`,
        `Cryotherapy with two freeze-thaw cycles`,
        `Margin-controlled excision such as Mohs surgery, with reconstruction after clearance`,
        `Excision with a 2 mm margin and immediate nasolabial flap`,
        `Topical 5-fluorouracil for twelve weeks`
      ],
      correctAnswer: 2,
      explanation: `Morphoeic BCC on the central face is high risk because of poorly defined borders and subclinical extension, and nasal tissue is scarce. Margin-controlled surgery examines the entire margin and gives the lowest recurrence with maximal tissue preservation; where Mohs is unavailable, frozen section or delayed reconstruction achieves similar control. Curettage, cryotherapy and topical 5-fluorouracil are for low-risk superficial lesions and give no margin. A 2 mm margin is inadequate, and an immediate flap would hide any residual tumour.`
    },
    {
      id: 'q7',
      question: `A 25-year-old man with oculocutaneous albinism attends the plastic surgery clinic with a 2.5 cm ulcerated, everted-edged lesion on the ear and multiple rough scaly papules on his face and forearms. What is the most likely diagnosis of the ear lesion?`,
      options: [
        `Cutaneous squamous cell carcinoma`,
        `Nodular basal cell carcinoma`,
        `Acral lentiginous melanoma`,
        `Merkel cell carcinoma`,
        `Kaposi sarcoma`
      ],
      correctAnswer: 0,
      explanation: `People with albinism in Africa accumulate actinic damage from childhood, shown here by multiple actinic keratoses, and develop invasive cancers from early adult life, predominantly cSCC of the head and neck. The everted, ulcerated edge also favours SCC. BCC occurs in albinism but is less frequent and typically has a pearly rolled edge. Acral melanoma affects palms, soles and nails. Merkel cell carcinoma is a disease of older immunosuppressed patients and is rare in Africans. Kaposi sarcoma presents as purple plaques or nodules.`
    },
    {
      id: 'q8',
      question: `A 58-year-old woman presents with a 3 cm black, ulcerated mass on the heel which she has treated with herbal preparations for a year. There is a 3 cm firm mobile node in the ipsilateral groin. Incisional biopsy of the heel shows melanoma. What should be done next?`,
      options: [
        `Sentinel lymph node biopsy of the groin`,
        `Below-knee amputation`,
        `Wide local excision of the heel and grafting only`,
        `Radiotherapy to the heel lesion`,
        `Fine needle aspiration of the node and staging imaging before planning surgery`
      ],
      correctAnswer: 4,
      explanation: `With a clinically palpable node, the next step is to confirm nodal metastasis by fine needle aspiration and to stage for distant disease, because finding metastases would change the operation from curative dissection to palliation. Sentinel node biopsy applies only to clinically negative basins. Amputation is not the standard treatment for heel melanoma when wide excision is possible. Wide excision alone ignores the nodal disease. Radiotherapy is not primary treatment for a resectable cutaneous melanoma.`
    },
    {
      id: 'q9',
      question: `A pathologist reports Breslow thickness on a melanoma specimen. From which point is the measurement taken in a non-ulcerated tumour?`,
      options: [
        `From the basement membrane to the deepest invasive cell`,
        `From the top of the granular layer to the deepest invasive cell`,
        `From the skin surface including the stratum corneum to the deepest cell`,
        `From the papillary dermis to the reticular dermis`,
        `From the deepest invasive cell to the subcutaneous fat`
      ],
      correctAnswer: 1,
      explanation: `Breslow thickness is measured with an ocular micrometer from the top of the granular layer of the epidermis to the deepest invasive tumour cell; in an ulcerated tumour it is measured from the base of the ulcer. Measuring from the basement membrane would underestimate thickness, while including the stratum corneum would add variable keratin and overestimate it. Papillary and reticular dermis relate to Clark levels, which are anatomical rather than metric. The distance from the tumour to fat is not a standard measurement.`
    },
    {
      id: 'q10',
      question: `A 40-year-old man has a melanoma of the trunk with Breslow thickness of 3.1 mm. Clinically and radiologically there is no nodal or distant disease. Which wide local excision margin is recommended?`,
      options: [
        `0.5 cm`,
        `1 cm`,
        `3 cm`,
        `2 cm`,
        `5 cm`
      ],
      correctAnswer: 3,
      explanation: `Current guidelines recommend a 2 cm clinical margin for melanoma thicker than 2 mm, including tumours over 4 mm. Randomised trials showed that wider margins such as 3 or 5 cm do not improve survival but increase the need for grafts and flaps. A margin of 0.5–1 cm is for melanoma in situ, and 1 cm is for tumours up to 1 mm. For a 3.1 mm melanoma, a 1 cm margin would be inadequate and increase the risk of local recurrence.`
    },
    {
      id: 'q11',
      question: `A 70-year-old man has a 2.8 cm poorly differentiated squamous cell carcinoma on the scalp with perineural invasion of a 0.2 mm nerve, confined to the dermis and subcutis. Using the Brigham and Women's Hospital system, what is the tumour stage?`,
      options: [
        `T1`,
        `T2a`,
        `T3`,
        `T2b`,
        `T4`
      ],
      correctAnswer: 3,
      explanation: `The Brigham and Women's system counts four risk factors: diameter 2 cm or more, poor differentiation, perineural invasion of nerves 0.1 mm or larger, and invasion beyond the subcutaneous fat. This tumour has three: size, poor differentiation and perineural invasion, but no deep invasion. Two or three factors define T2b. T1 has none and T2a has one. T3 requires all four or bone invasion. There is no T4 category in this system, which ends at T3.`
    },
    {
      id: 'q12',
      question: `A 55-year-old man has excision of a 3 cm squamous cell carcinoma of the cheek. Histology shows extensive perineural invasion and the deep margin is involved, and further excision would require sacrifice of the facial nerve. What is the most appropriate next step?`,
      options: [
        `Observation with six-monthly review`,
        `Adjuvant radiotherapy to the primary site after multidisciplinary discussion`,
        `Topical imiquimod to the scar`,
        `Elective radical neck dissection`,
        `Oral vismodegib`
      ],
      correctAnswer: 1,
      explanation: `An involved margin with extensive perineural invasion that cannot be cleared without unacceptable morbidity is a standard indication for adjuvant radiotherapy, which improves local control. Observation leaves known residual high-risk disease. Imiquimod is for superficial lesions such as Bowen disease or superficial BCC and cannot treat deep invasive tumour. Elective neck dissection without clinical or radiological nodal disease is not routine. Vismodegib targets the Hedgehog pathway of BCC and has no role in cSCC.`
    },
    {
      id: 'q13',
      question: `A 45-year-old woman with a 1.8 mm melanoma of the arm is to have wide local excision. Which statement about sentinel lymph node biopsy is most accurate when counselling her?`,
      options: [
        `It is curative for nodal disease and avoids the need for further treatment`,
        `It should be performed only after the wide local excision wound has healed`,
        `It provides prognostic staging information and guides adjuvant therapy, but did not improve melanoma-specific survival overall in MSLT-I`,
        `It is not indicated because her tumour is under 2 mm`,
        `It carries the same lymphoedema risk as a complete axillary dissection`
      ],
      correctAnswer: 2,
      explanation: `Sentinel node biopsy is primarily a staging procedure. MSLT-I showed accurate staging and improved disease-free survival but no overall melanoma-specific survival benefit. It is offered for T1b and thicker tumours, so a 1.8 mm melanoma qualifies. It is ideally done at the same operation as wide excision, before lymphatics are disrupted. A positive node is not necessarily cured by removing it, and the lymphoedema risk is much lower than after full dissection.`
    },
    {
      id: 'q14',
      question: `A 38-year-old woman has a broad dark longitudinal band in the nail of her right thumb that has widened over a year, with pigment spreading onto the proximal nail fold. What is the most appropriate next step?`,
      options: [
        `Biopsy of the nail matrix after nail plate avulsion`,
        `Reassurance; this is ethnic melanonychia`,
        `Topical antifungal treatment for three months and review`,
        `Amputation of the thumb at the metacarpophalangeal joint`,
        `Clipping of the nail for fungal microscopy only`
      ],
      correctAnswer: 0,
      explanation: `A widening band in a single digit with pigment on the nail fold (Hutchinson sign) is suspicious for subungual melanoma and needs a matrix biopsy, which requires avulsing the plate to reach the origin of the pigment. Ethnic melanonychia is usually multiple, stable and without nail fold pigment. Antifungal treatment or nail clippings delay diagnosis. Amputation must never be performed without histological proof, and even with melanoma the level is chosen by tumour extent, usually more distal than the metacarpophalangeal joint.`
    },
    {
      id: 'q15',
      question: `A 33-year-old man with HIV infection, not on antiretroviral therapy, has multiple purple plaques and nodules on both feet and a violaceous lesion on the hard palate. Biopsy shows a spindle cell vascular tumour positive for HHV-8. What is the most important first step in management?`,
      options: [
        `Wide excision of the foot lesions with skin grafting`,
        `Bilateral below-knee amputation`,
        `Radiotherapy to the palate only`,
        `Sentinel lymph node biopsy of both groins`,
        `Start antiretroviral therapy and assess for visceral involvement`
      ],
      correctAnswer: 4,
      explanation: `AIDS-associated Kaposi sarcoma often regresses with effective antiretroviral therapy, which is the cornerstone of treatment. A palatal lesion suggests visceral, especially gastrointestinal, involvement and warrants assessment. Systemic chemotherapy is added for extensive or visceral disease. Excision of multifocal disease is futile, and amputation is not indicated. Radiotherapy is useful for symptomatic local lesions but does not address the systemic disease. Sentinel node biopsy has no role in Kaposi sarcoma.`
    },
    {
      id: 'q16',
      question: `A 29-year-old woman, 20 weeks pregnant, has a changing pigmented lesion on her thigh. Excisional biopsy shows a 1.5 mm non-ulcerated melanoma. Which statement best guides her management?`,
      options: [
        `Termination of pregnancy is required before definitive surgery`,
        `Surgery must be deferred until after delivery`,
        `Wide excision and sentinel node biopsy with technetium-99m can proceed, avoiding blue dye`,
        `CT of chest, abdomen and pelvis is mandatory before wide excision`,
        `Adjuvant BRAF inhibitors should be started during pregnancy`
      ],
      correctAnswer: 2,
      explanation: `Melanoma in pregnancy is managed largely as outside pregnancy. Wide excision under local anaesthesia and sentinel node biopsy with technetium-99m are considered safe because the fetal radiation dose is very low; blue dye is avoided because of maternal anaphylaxis. Termination does not improve outcome and is not required. Deferring surgery risks progression. Routine CT is not needed for a node-negative 1.5 mm melanoma and should be avoided in pregnancy. BRAF inhibitors are not given during pregnancy.`
    },
    {
      id: 'q17',
      question: `A 60-year-old man has a 7 cm fungating squamous cell carcinoma in a burn scar over the distal third of the anterior tibia. Radiographs show cortical destruction and a lytic area extending into the medullary cavity; MRI shows marrow involvement confined to the distal third, and nodes are clinically normal. He is otherwise fit. What is the most appropriate definitive surgery?`,
      options: [
        `Wide excision with periosteal stripping and split-skin graft`,
        `Curettage of the bone and local flap cover`,
        `Above-knee amputation with prophylactic inguinal dissection`,
        `Below-knee amputation`,
        `Palliative dressings only`
      ],
      correctAnswer: 3,
      explanation: `Marjolin ulcer with extensive invasion of the tibia cannot be cleared by soft tissue excision or curettage, so limb salvage would leave residual tumour. Amputation proximal to the tumour with a clear bony margin, here at below-knee level, is the appropriate curative procedure in a fit patient. Above-knee amputation sacrifices the knee without oncological gain, and prophylactic dissection of clinically normal nodes is not standard. Palliation alone would deny potentially curative treatment.`
    },
    {
      id: 'q18',
      question: `A 64-year-old man has excision of a 2 cm infiltrative basal cell carcinoma on the cheek with immediate rhomboid flap closure. Histology shows an involved deep margin. Why is this situation particularly difficult to manage?`,
      options: [
        `BCC with an involved margin always metastasises to the parotid`,
        `Radiotherapy cannot be given to flaps`,
        `Re-excision is unnecessary because BCC never recurs after flap closure`,
        `The flap has moved tissue so that the location of residual tumour is uncertain`,
        `Infiltrative BCC does not respond to any treatment`
      ],
      correctAnswer: 3,
      explanation: `A local flap rotates and transposes tissue, so after closure the surgeon cannot tell exactly where the original tumour bed lies, making targeted re-excision difficult and often requiring removal of the whole flap. This is why high-risk tumours should have margins confirmed before flap reconstruction. BCC metastasis is very rare. Radiotherapy can be delivered to flaps. Involved margins in infiltrative BCC commonly recur. Infiltrative BCC responds to further surgery or radiotherapy.`
    },
    {
      id: 'q19',
      question: `A 72-year-old man with chronic lymphocytic leukaemia presents with a rapidly enlarging, painless, red-violet nodule on his cheek. Biopsy shows a small round blue cell tumour with CK20 positivity in a perinuclear dot pattern. What is the diagnosis?`,
      options: [
        `Merkel cell carcinoma`,
        `Amelanotic melanoma`,
        `Cutaneous B-cell lymphoma`,
        `Metastatic small cell lung carcinoma`,
        `Nodular basal cell carcinoma`
      ],
      correctAnswer: 0,
      explanation: `Merkel cell carcinoma typically presents as a rapidly growing, painless red or violaceous nodule on sun-exposed skin of an older, immunosuppressed patient, fitting the AEIOU features. Perinuclear dot CK20 staining is characteristic. Metastatic small cell lung carcinoma is also a small round blue cell tumour but is usually CK20 negative and TTF-1 positive. Melanoma stains with S100 and SOX10 rather than CK20. Lymphoma is cytokeratin negative. BCC has basaloid palisading, not this immunoprofile.`
    },
    {
      id: 'q20',
      question: `A 31-year-old woman has a slowly enlarging firm, protuberant plaque on the anterior chest present for six years. Biopsy shows spindle cells in a storiform pattern infiltrating fat, strongly CD34 positive. What is the key principle of surgical treatment?`,
      options: [
        `Excision with a 2 mm margin because the tumour is benign`,
        `Wide excision with 2–3 cm margins including fascia, or margin-controlled surgery`,
        `Intralesional triamcinolone injections`,
        `Radiotherapy alone as the first-line treatment`,
        `Observation because metastasis is rare`
      ],
      correctAnswer: 1,
      explanation: `This is dermatofibrosarcoma protuberans, a locally aggressive sarcoma with finger-like extensions far beyond the clinical edge. Recurrence is high after narrow excision, so wide excision with margins of 2–3 cm including the deep fascia, or Mohs surgery, is required. It is not benign. Triamcinolone is a treatment for keloid, a common misdiagnosis. Radiotherapy is reserved for close margins or unresectable disease, and observation allows destructive local growth despite the low metastatic rate.`
    },
    {
      id: 'q21',
      question: `A 42-year-old woman had a 3.5 mm ulcerated melanoma excised from the shoulder with a positive sentinel node. She asks which treatment after surgery has been shown to reduce the risk of recurrence for stage III melanoma regardless of BRAF status. Which is the best answer?`,
      options: [
        `Adjuvant pembrolizumab for one year`,
        `Adjuvant dacarbazine for six cycles`,
        `Adjuvant vismodegib for one year`,
        `Adjuvant dabrafenib plus trametinib for one year`,
        `Adjuvant cemiplimab for six months`
      ],
      correctAnswer: 0,
      explanation: `KEYNOTE-054 showed that adjuvant pembrolizumab for one year significantly improved recurrence-free survival in resected stage III melanoma, irrespective of BRAF status; nivolumab has similar evidence. Dabrafenib plus trametinib is effective but only for BRAF V600-mutant disease. Dacarbazine has no proven adjuvant benefit. Vismodegib is a Hedgehog inhibitor for BCC. Cemiplimab is approved for advanced cSCC and BCC, not as adjuvant therapy for melanoma.`
    },
    {
      id: 'q22',
      question: `A 50-year-old man had a groin dissection for metastatic melanoma two weeks ago. He now has a soft, fluctuant, non-tender swelling under the flaps after drain removal, with no fever or erythema. What is the most appropriate management?`,
      options: [
        `Immediate return to theatre for exploration`,
        `Intravenous antibiotics for ten days`,
        `Urgent CT angiography for a femoral pseudoaneurysm`,
        `Ligation of the great saphenous vein`,
        `Aseptic aspiration and compression, repeated as needed`
      ],
      correctAnswer: 4,
      explanation: `A soft, fluctuant, non-tender collection after drain removal in a well patient is a seroma or lymphocoele, the commonest complication of groin dissection. It is managed by aseptic aspiration and compression, repeated if it recurs, with re-insertion of a drain or sclerotherapy for persistent collections. Exploration is reserved for infection, flap necrosis or failure of conservative care. Antibiotics are not needed without infection. A non-pulsatile collection does not suggest pseudoaneurysm, and vein ligation has no role.`
    },
    {
      id: 'q23',
      question: `A newborn has a dark, hairy pigmented lesion covering most of the back, with a projected adult size over 40 cm, and many smaller satellite naevi. Which complication is most specifically associated with this presentation, apart from melanoma?`,
      options: [
        `Basal cell carcinoma in early childhood`,
        `Neurocutaneous melanosis`,
        `Kaposi sarcoma`,
        `Xeroderma pigmentosum`,
        `Hypertrophic pyloric stenosis`
      ],
      correctAnswer: 1,
      explanation: `Giant congenital melanocytic naevi, especially on the posterior trunk with many satellite naevi, are associated with neurocutaneous melanosis, a proliferation of melanocytes in the leptomeninges that can cause hydrocephalus, seizures and developmental problems; MRI is used in selected infants. These naevi also carry an increased melanoma risk. BCC in childhood suggests Gorlin syndrome or xeroderma pigmentosum. Xeroderma pigmentosum is an inherited DNA repair disorder, not a consequence of naevi. Kaposi sarcoma and pyloric stenosis are unrelated.`
    },
    {
      id: 'q24',
      question: `A 46-year-old woman has a 0.6 mm non-ulcerated superficial spreading melanoma excised from the arm with clear narrow margins. There are no other adverse features and the nodes are clinically normal. What is the best plan?`,
      options: [
        `Wide excision with 2 cm margins and sentinel node biopsy`,
        `Wide excision with 1 cm margins and sentinel node biopsy`,
        `Wide excision with 1 cm margins without sentinel node biopsy`,
        `No further surgery because the biopsy margins are clear`,
        `Axillary dissection and wide excision with 1 cm margins`
      ],
      correctAnswer: 2,
      explanation: `A 0.6 mm non-ulcerated melanoma is T1a. The recommended wide excision margin for melanoma up to 1 mm is 1 cm. Sentinel node biopsy is generally not indicated for T1a without other adverse features because the risk of nodal involvement is low. A 2 cm margin is for tumours over 2 mm. The narrow margins of an excisional biopsy are not therapeutic, so further excision is needed. Axillary dissection without nodal disease is not indicated.`
    },
    {
      id: 'q25',
      question: `A 26-year-old man with jaw keratocysts, palmar pits and a confirmed PTCH1 mutation has a fourth basal cell carcinoma, 8 mm across, on the nose. A colleague suggests radiotherapy to avoid further facial surgery. What is the best response?`,
      options: [
        `Radiotherapy is preferred because it avoids scarring in young patients`,
        `Radiotherapy is preferred because recurrent BCC responds better to it`,
        `Radiotherapy should be combined with vismodegib as first line`,
        `Radiotherapy is avoided because irradiated skin in this syndrome develops numerous new BCCs`,
        `Radiotherapy is acceptable if the dose is halved`
      ],
      correctAnswer: 3,
      explanation: `This is Gorlin (naevoid BCC) syndrome. Irradiated skin in these patients develops numerous new BCCs, often years later, so radiotherapy is contraindicated. Surgery, ideally margin-controlled and tissue-sparing, with sun protection and lifelong surveillance is preferred. Radiotherapy is also generally avoided in young patients because of late effects, so option A is wrong. Recurrent BCC is not more radiosensitive. Halving the dose does not remove the risk, and vismodegib is for locally advanced disease, not first line for a small resectable lesion.`
    }
  ]
};

export default article;
