import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Lymphoedema: Diagnosis and Management`,

  overview: `Lymphoedema is the chronic, progressive swelling of a body part caused by failure of the lymphatic system to return interstitial fluid, protein and cells to the circulation. It is not simply "a swollen leg". Stagnant protein-rich lymph drives inflammation, fat deposition and fibrosis, so that a soft, pitting limb that empties overnight becomes, over months to years, a hard, heavy, warty limb that no longer responds to elevation. Each attack of cellulitis damages the remaining lymphatics and accelerates the process. Once established, lymphoedema is rarely cured; the aims of treatment are to reduce the limb, keep it reduced, prevent infection and restore function.

The condition sits at the crossroads of several specialties. Plastic and reconstructive surgeons perform debulking and lymphatic microsurgery; breast and gynaecological oncology teams cause and try to prevent it; dermatologists, physiotherapists and specialist nurses deliver most of the day-to-day care; and public health programmes fight lymphatic filariasis, the commonest cause in the world. In Nigeria the clinician meets the full spectrum: the farmer with filarial elephantiasis of the leg and a hydrocele, the barefoot highland farmer with non-filarial (podoconiosis) swelling of both feet, the woman with an oedematous arm after mastectomy and axillary clearance, the girl with primary lymphoedema at puberty, and the man whose leg has swollen because a groin node is full of metastatic melanoma or squamous carcinoma.

This lecture covers the anatomy and physiology of lymph transport, the pathophysiology of lymphatic failure, the classification and staging systems examiners expect, clinical assessment and measurement, investigations and how to interpret them, the differential diagnosis of the swollen limb, complete decongestive therapy, the prevention and treatment of cellulitis, the medical and public health management of filarial and podoconiotic lymphoedema, the indications for and principles of excisional and physiological surgery, complications including lymphangiosarcoma, the care of special groups, and practice where compression garments, lymphoscintigraphy and supermicrosurgery are scarce. Throughout, the emphasis is on judgement: deciding what the swelling is, deciding what stage it has reached, and choosing a treatment the patient can actually sustain for life.`,

  learningObjectives: [
    `Describe the anatomy and physiology of lymph formation and transport, and explain how lymphatic failure progresses from fluid accumulation to adipose hypertrophy and fibrosis`,
    `Classify lymphoedema into primary and secondary forms, name the main genetic syndromes, and list the causes of secondary lymphoedema relevant to Nigerian practice`,
    `Stage a patient using the International Society of Lymphology system, and grade filarial and podoconiotic lymphoedema with the Dreyer and podoconiosis staging systems`,
    `Take a focused history, examine and measure a swollen limb, and distinguish lymphoedema from venous, lipoedema, systemic and malignant causes of swelling`,
    `Select and interpret investigations including lymphoscintigraphy, indocyanine green lymphography, duplex ultrasound, bioimpedance and filarial diagnostics`,
    `Plan and supervise complete decongestive therapy, compression and skin care, and manage and prevent acute cellulitis and dermatolymphangioadenitis`,
    `State the indications, principles and complications of lymphaticovenular anastomosis, vascularised lymph node transfer, liposuction and excisional operations such as the Charles procedure`,
    `Recognise late complications including lymphangiosarcoma, and adapt management to children, pregnant women, the elderly and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Lymphoedema is an accumulation of protein-rich interstitial fluid caused by a reduction in lymphatic transport capacity below the load presented to it. This simple definition contains the key idea examiners look for: lymphoedema is a **low-output failure** of the lymphatic system, in contrast to the **high-output failure** of states such as heart failure, hypoalbuminaemia or venous hypertension, in which a normal lymphatic system is overwhelmed by excessive capillary filtration.

Two terms are often confused. **Oedema** is any excess of interstitial fluid. **Lymphoedema** is the specific oedema of lymphatic failure, and once it is chronic it is no longer just fluid: the tissue contains excess fat, collagen and inflammatory cells. This explains why diuretics, which remove water, do little for it, and why long-standing limbs need mechanical or surgical removal of solid tissue.

**Elephantiasis** describes the end stage of any lymphoedema, with gross enlargement, skin thickening, deep folds, hyperkeratosis and papillomatosis. It is not a diagnosis in itself. Filarial elephantiasis, podoconiosis (non-filarial or "endemic" elephantiasis), long-standing primary lymphoedema and neglected post-surgical lymphoedema can all reach the same appearance.`,
      subsections: [
        {
          title: `Low-output versus high-output failure`,
          content: `| Feature | Low-output failure (lymphoedema) | High-output failure (dynamic insufficiency) |
|---|---|---|
| Lymphatic transport capacity | Reduced | Normal or increased |
| Lymphatic load | Normal | Greatly increased |
| Examples | Filariasis, node dissection, radiotherapy, primary lymphatic hypoplasia | Heart failure, nephrotic syndrome, cirrhosis, venous hypertension |
| Interstitial protein | High | Low |
| Response to diuretics | Poor | Usually good |
| Long-term tissue change | Fibrosis and fat deposition | Usually reversible when the cause is treated |
| Distribution | Often unilateral or asymmetric | Usually bilateral and symmetrical |

A third pattern, **safety-valve insufficiency**, occurs when a damaged lymphatic system also faces an increased load, for example chronic venous disease superimposed on lymphatic damage (phlebolymphoedema) or obesity in a patient who has had groin dissection. Many patients in clinic have mixed disease, and recognising both components changes management.`,
        },
        {
          title: `Why the distinction matters in practice`,
          content: `The commonest error in the referral letter is "lymphoedema" written for any swollen leg. Bilateral pitting oedema in an elderly patient with breathlessness is heart failure until proved otherwise; a swollen leg with a lump in the groin is malignant nodal obstruction until proved otherwise; a painful hot swollen calf is deep vein thrombosis until excluded. Treating these as lymphoedema with bandaging can be dangerous, because compression on an ischaemic limb causes necrosis and compression of an untreated heart failure patient can precipitate pulmonary oedema. The diagnosis of lymphoedema is therefore partly a diagnosis of exclusion, built on a careful history, a characteristic examination and targeted investigation.`,
        },
      ],
    },
    {
      title: `Epidemiology: Global and West African`,
      content: `Lymphoedema is common, under-recognised and under-treated. Its epidemiology differs sharply between high-income and tropical settings.

**Globally**, lymphatic filariasis remains the leading cause. The World Health Organization estimated, when its Global Programme to Eliminate Lymphatic Filariasis was launched in 2000, that well over 100 million people were infected and tens of millions had lymphoedema, elephantiasis or hydrocele. Mass drug administration has since greatly reduced transmission in many countries, but those already disabled by lymphoedema and hydrocele still need care, which is why the programme has two pillars: interrupting transmission and managing morbidity.

**In high-income countries**, cancer treatment is the leading cause. A widely quoted systematic review and meta-analysis (DiSipio and colleagues, 2013) found arm lymphoedema in roughly one in five women after breast cancer treatment, with the risk about four times higher after axillary lymph node dissection than after sentinel node biopsy alone. Lymphoedema also follows inguinal and pelvic dissection for melanoma, vulval, penile, cervical and endometrial cancer, and radiotherapy to nodal basins.

**Primary lymphoedema** is rare, with an often-cited incidence of about one per 100,000 people under the age of 20 years, and it is two to three times more common in females, largely because lymphoedema praecox presents around puberty in girls.`,
      subsections: [
        {
          title: `Nigeria and West Africa`,
          content: `Nigeria is one of the most heavily affected countries in Africa for lymphatic filariasis, with transmission documented in most states. In rural West Africa the parasite is **Wuchereria bancrofti**, transmitted mainly by Anopheles mosquitoes (the same vectors that transmit malaria), with Culex important in some urban areas. Hydrocele in men and lymphoedema of the leg are the main chronic manifestations. Exact national prevalence figures for lymphoedema are not reliably known, and programme surveys have concentrated on infection rather than morbidity, so the true burden is probably underestimated.

**Podoconiosis** is a non-infectious, non-filarial lymphoedema of the feet and lower legs caused by long-term barefoot contact with irritant red clay soils of volcanic origin. It is best described in the highlands of Ethiopia and Cameroon and in East Africa. It has been reported from parts of West Africa, but its distribution in Nigeria is poorly mapped and it is easily mislabelled as filarial disease.

**Cancer-related lymphoedema** is increasing in Nigerian practice as breast cancer becomes more common and more women undergo modified radical mastectomy with axillary clearance, often followed by radiotherapy. Because many patients present with node-positive disease, axillary dissection remains common and sentinel node biopsy is not available everywhere, so the proportion of survivors at risk is likely higher than in Western series.

Other locally important causes include post-traumatic lymphoedema after degloving injuries and circumferential burns, lymphoedema after repeated cellulitis or tropical ulcers, and nodal obstruction by metastatic squamous carcinoma (for example from Marjolin's ulcers) and by Kaposi sarcoma in people living with HIV.`,
        },
        {
          title: `The social burden`,
          content: `Lymphoedema of the leg and genitals carries heavy stigma in many West African communities, where it may be attributed to curses or sexual misconduct. Affected people lose income because they cannot farm or trade, women may be abandoned by their husbands, and men with large hydroceles or genital lymphoedema may be unable to work or marry. Depression and anxiety are common in every population studied. Repeated acute attacks of dermatolymphangioadenitis confine patients to bed for several days at a time, several times a year. Any management plan that ignores the social and psychological burden will fail, and a short talk with the patient and family about the cause and the fact that it is not contagious is part of treatment.`,
        },
      ],
    },
    {
      title: `Anatomy, Physiology and Pathophysiology`,
      content: `The lymphatic system returns to the blood the fluid and protein that leak out of blood capillaries, transports immune cells and antigen to lymph nodes, and absorbs dietary fat from the intestine as chyle. In an adult, of the order of two to four litres of lymph return to the circulation each day.

**Initial lymphatics** (lymphatic capillaries) are blind-ended tubes of a single layer of oak-leaf-shaped endothelial cells with overlapping "button" junctions and no continuous basement membrane. Anchoring filaments tie the endothelium to the surrounding matrix, so that when the interstitium swells the filaments pull the vessels open and the flaps act as primary valves admitting fluid.

**Pre-collectors and collecting lymphatics** have smooth muscle in their walls and bicuspid valves at intervals. The segment between two valves is a **lymphangion**, which contracts rhythmically several times a minute, pumping lymph forwards. This intrinsic pump is aided by skeletal muscle contraction, arterial pulsation, respiration and external compression, which is the physiological basis of exercise and compression therapy.

Collecting vessels pass through regional lymph nodes and drain into **lymphatic trunks** (lumbar, intestinal, bronchomediastinal, subclavian and jugular), and then into the **thoracic duct** and right lymphatic duct, which open into the venous angles at the junction of the internal jugular and subclavian veins.`,
      subsections: [
        {
          title: `Superficial and deep systems of the limbs`,
          content: `In the limbs there is a **superficial (epifascial) system** draining skin and subcutaneous tissue, and a **deep (subfascial) system** accompanying the deep vessels and draining muscle, bone and joints. In the lower limb, the superficial vessels follow the great saphenous vein in a ventromedial bundle to the superficial inguinal nodes, with a smaller dorsolateral bundle following the small saphenous vein to the popliteal nodes. In the upper limb they run with the cephalic and basilic veins to the axillary nodes, some passing directly to the supraclavicular nodes along the cephalic route.

The skin is divided into **lymphatic territories** separated by watersheds, across which flow is minimal in health but can be encouraged. Manual lymphatic drainage exploits this by moving fluid across watersheds from an obstructed territory into a functioning one, for example from the arm across the anterior chest wall to the opposite axilla after axillary clearance.

The superficial lymphatics lie in and just beneath the dermis. This is why lymphaticovenular anastomosis targets vessels 0.3–0.8 mm in diameter in the subdermal fat, and why the dermis thickens early in lymphoedema.`,
        },
        {
          title: `Starling forces and the lymphatic load`,
          content: `Classically, fluid filtration was described by the Starling equation, with filtration at the arterial end and reabsorption at the venous end of capillaries. The **revised Starling principle** (Levick and Michel) shows that in most tissues there is little sustained reabsorption: the endothelial glycocalyx determines the effective oncotic gradient, and in steady state almost all filtered fluid leaves the interstitium by the lymphatics rather than by venous reabsorption.

The practical message is that the lymphatic system is the main, not the reserve, route of interstitial fluid drainage. The **lymphatic load** is the volume of fluid and protein that must be removed; the **transport capacity** is the maximum the system can move. Oedema appears whenever load exceeds capacity. In the healthy limb there is a large functional reserve, which is why lymphoedema may take months or years to appear after nodal dissection, and why a latent (stage 0) period exists in which capacity is reduced but still adequate until an extra load, such as cellulitis, weight gain, a long flight or an injury, tips the balance.`,
        },
        {
          title: `Pathophysiology of lymphatic failure`,
          content: `When lymphatic transport fails, protein-rich fluid accumulates in the interstitium. What follows is a chronic inflammatory disease of the soft tissues, not a passive plumbing problem.

1. **Fluid phase.** Interstitial fluid and protein accumulate. The limb pits on pressure and reduces with elevation. Collecting vessels distal to the obstruction dilate, their valves become incompetent and lymph flows backwards into the dermal lymphatics (dermal backflow).
2. **Inflammatory phase.** Stagnant lymph contains protein, hyaluronan, lipids and antigen. CD4 T helper type 2 cells, macrophages and cytokines including transforming growth factor beta accumulate; lymphatic smooth muscle becomes fibrotic and loses its pumping ability, so failure becomes self-perpetuating.
3. **Adipose phase.** Lymph stasis stimulates adipocyte differentiation and hypertrophy. In established lymphoedema much of the excess volume is fat, which does not pit and cannot be removed by compression alone. This is the rationale for liposuction in non-pitting disease.
4. **Fibrotic phase.** Collagen is laid down in the dermis and subcutis, the skin thickens, and keratinocyte proliferation produces hyperkeratosis, papillomatosis and warty change.

Immune function in the affected limb is impaired because antigen and dendritic cells cannot reach the regional nodes. Bacteria entering through fissures, interdigital fungal infection or minor wounds therefore cause recurrent cellulitis, and each episode damages more lymphatics, creating a vicious cycle of infection, lymphatic destruction and further swelling.`,
        },
        {
          title: `Filarial pathology`,
          content: `Adult Wuchereria bancrofti worms live in the afferent lymphatics and lymph nodes, most commonly of the lower limbs, spermatic cord and scrotum. Living worms produce lymphangiectasia (dilatation of lymphatics) even in asymptomatic carriers, which can be seen on ultrasound as the "filarial dance sign" of moving worms in the scrotal lymphatics. Death of adult worms, spontaneously or after treatment, provokes acute filarial lymphangitis that spreads distally from the node.

Most of the progression of established filarial lymphoedema, however, is driven by **secondary bacterial infection** rather than by the parasite. Acute dermatolymphangioadenitis (ADLA) is a bacterial cellulitis entering through interdigital "entry lesions", and its frequency predicts the rate of progression. This finding underpins the WHO hygiene-based approach: washing, drying, treating entry lesions and elevating the limb reduce acute attacks and slow progression even when no antifilarial drug can reverse the damage.`,
        },
        {
          title: `Podoconiosis and post-surgical pathology`,
          content: `In **podoconiosis**, microparticles of silicates and aluminosilicates in irritant clay soils penetrate the bare skin of the foot, are taken up by macrophages in the lymphatics and cause an inflammatory obliteration of the lumen. There is a genetic susceptibility (associations with HLA class II loci have been reported), which explains familial clustering. The disease begins in the feet, is bilateral but often asymmetric, and rarely extends above the knee, in contrast to filarial lymphoedema, which is usually unilateral and may involve the whole leg and genitals.

In **post-surgical and radiotherapy-induced** lymphoedema, collecting vessels are divided and nodal tissue removed; radiotherapy then causes fibrosis that prevents regeneration and blocks collateral pathways. Risk factors include the number of nodes removed, axillary or groin radiotherapy, obesity, postoperative seroma or infection, and taxane chemotherapy. The onset is most often within the first two to three years but can be delayed for many years.`,
        },
      ],
    },
    {
      title: `Aetiology, Classification and Staging`,
      content: `Lymphoedema is classified by cause into **primary** (an intrinsic developmental abnormality of the lymphatic system, often genetic) and **secondary** (acquired damage to a previously normal system). Secondary lymphoedema is far more common everywhere.

| Primary lymphoedema | Secondary lymphoedema |
|---|---|
| Developmental abnormality of lymphatics | Acquired damage to normal lymphatics |
| Often familial or syndromic | Cause usually identifiable in the history |
| Commonly both legs, may be any site | Usually the limb drained by the damaged nodal basin |
| Presents at birth, puberty or adulthood | Presents after the insult, sometimes years later |
| Lymphoscintigraphy: hypoplasia, aplasia or hyperplasia | Lymphoscintigraphy: obstruction with dermal backflow and collaterals |
| Rare | Common |`,
      subsections: [
        {
          title: `Primary lymphoedema: Kinmonth and genetics`,
          content: `The traditional **Kinmonth classification** by age at onset remains popular in examinations:

| Type | Age at onset | Notes |
|---|---|---|
| Congenital | At birth or within the first two years | Includes Milroy disease; may be familial |
| Lymphoedema praecox | Puberty to 35 years | Commonest primary type; mostly girls; often unilateral foot and ankle at first |
| Lymphoedema tarda | After 35 years | Always exclude secondary causes, especially pelvic malignancy |

Modern practice classifies primary lymphoedema by phenotype and gene, as in the **St George's classification**, because the age-based scheme does not predict behaviour or associated problems. Important conditions include:

- **Milroy disease**: congenital bilateral lower-limb lymphoedema, autosomal dominant, due to mutations in FLT4 (VEGFR3); lymphatics are present but non-functional (initial lymphatic aplasia).
- **Lymphoedema-distichiasis syndrome**: onset around puberty, with an extra row of eyelashes, due to FOXC2 mutations; lymphatics show valve failure and reflux.
- **Meige disease**: familial lymphoedema praecox, usually of the legs; the genetic basis is not fully defined.
- **Syndromic lymphoedema**: Turner syndrome (congenital lymphoedema of hands and feet, nuchal fold), Noonan syndrome, Hennekam syndrome (CCBE1, with intestinal lymphangiectasia), Emberger syndrome (GATA2, with myelodysplasia and warts), and overgrowth syndromes with vascular malformations.

Primary lymphoedema with systemic involvement (pleural or pericardial effusions, protein-losing enteropathy, chylous reflux) needs a geneticist and a multidisciplinary team.`,
        },
        {
          title: `Secondary lymphoedema: causes`,
          content: `| Category | Examples |
|---|---|
| Parasitic infection | Lymphatic filariasis (Wuchereria bancrofti, Brugia species in Asia) |
| Environmental | Podoconiosis from irritant volcanic soils |
| Cancer treatment | Axillary, inguinal or pelvic node dissection; radiotherapy to nodal basins |
| Malignant infiltration | Metastatic nodes, lymphoma, Kaposi sarcoma, pelvic tumours |
| Recurrent infection | Recurrent cellulitis, tropical ulcer, tuberculous lymphadenitis |
| Trauma and surgery | Degloving, circumferential scars and burns, vein harvesting, varicose vein surgery |
| Venous disease | Chronic venous insufficiency, post-thrombotic syndrome (phlebolymphoedema) |
| Obesity | Obesity-induced lymphoedema, massive localised lymphoedema |
| Immobility and dependency | Paralysis, chair-bound elderly (dependency oedema) |
| Inflammatory | Rheumatoid arthritis, psoriatic arthritis, rosacea (facial), Crohn disease (genital) |
| Self-inflicted | Tourniquet application (factitious lymphoedema) |

New-onset lymphoedema in an adult without an obvious cause, particularly unilateral leg swelling after the age of 35 years, must be investigated for pelvic or abdominal malignancy, including prostate, cervical, ovarian and lymphoma, before it is accepted as lymphoedema tarda.`,
        },
        {
          title: `ISL staging and severity grading`,
          content: `Staging describes the condition of the tissue, which determines prognosis and treatment. Grading describes the volume excess. Examiners expect the International Society of Lymphology (ISL) staging and, in West Africa, the filarial staging used by national programmes.

| ISL stage | Description | Clinical findings | Response to elevation |
|---|---|---|---|
| Stage 0 (latent) | Impaired lymph transport without visible swelling | Heaviness, abnormal lymphoscintigraphy or bioimpedance | Not applicable |
| Stage I | Early accumulation of protein-rich fluid | Pitting may be present, soft tissue | Subsides with elevation |
| Stage II | Established swelling with tissue change | Pitting early, later non-pitting as fat and fibrosis develop | Elevation alone rarely reduces it |
| Late stage II | Fibrosis predominates | Firm, non-pitting | No response to elevation |
| Stage III | Lymphostatic elephantiasis | Acanthosis, fat deposits, warty overgrowth, deep folds | None |

Within each stage the ISL grades severity by the excess volume compared with the opposite limb: **minimal** less than 20%, **moderate** 20–40%, and **severe** more than 40%.`,
        },
        {
          title: `Dreyer staging of filarial lymphoedema`,
          content: `Dreyer and colleagues described a seven-stage system for filarial lymphoedema that is practical in the field and widely used in morbidity management programmes:

| Dreyer stage | Key feature |
|---|---|
| Stage 1 | Swelling reversible overnight |
| Stage 2 | Swelling not reversible overnight |
| Stage 3 | Shallow skin folds |
| Stage 4 | Knobs or bumps on the skin |
| Stage 5 | Deep skin folds |
| Stage 6 | Mossy lesions (papillomatosis) |
| Stage 7 | Patient unable to perform daily activities independently |

The value of the system is that each stage carries a teaching message. Deep folds (stage 5 and above) trap moisture and bacteria and must be opened and cleaned daily; mossy lesions are entry points for infection; and inability to perform daily activities means the patient needs a carer to deliver hygiene.`,
        },
        {
          title: `Podoconiosis and imaging-based staging`,
          content: `A five-stage clinical system is used for podoconiosis, progressing from swelling below the ankle that reverses overnight, through persistent swelling below and then above the ankle, to knobs, bumps and fixed joint deformity. The early sign is often a "mossy" or thickened skin of the forefoot with a widened forefoot and splayed toes, and patients report burning and itching of the feet.

For microsurgical planning, indocyanine green (ICG) lymphography is used to stage the dermal backflow pattern. Yamamoto's dermal backflow staging and the MD Anderson ICG staging both describe a progression from normal linear channels, through linear channels with splash pattern, to stardust and finally diffuse patterns with no visible linear channels. A limb with surviving linear channels is a candidate for lymphaticovenular anastomosis; a limb with only diffuse pattern is not, and needs lymph node transfer or excisional treatment.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `A good history and examination establish the diagnosis in most patients and identify the causes that must not be missed.

**History** should cover:

- Onset, site, progression and whether swelling began distally (typical of lymphoedema) or proximally (suspicious of proximal obstruction such as a pelvic mass or iliac vein thrombosis).
- Whether the swelling reduces overnight or with elevation.
- Heaviness, aching, tightness, reduced mobility, clothing or shoes no longer fitting. Lymphoedema is usually not very painful; significant pain suggests cellulitis, deep vein thrombosis, lipoedema or malignancy.
- Episodes of acute redness, fever and pain (cellulitis or ADLA): number per year and treatment received.
- Cancer history, surgery, radiotherapy, node dissection, trauma, burns.
- Residence in or travel to filarial areas, mosquito exposure, barefoot farming, hydrocele.
- Family history of leg swelling, and features of syndromes (eyelashes, short stature, cardiac disease).
- Cardiac, renal, hepatic and thyroid symptoms, drugs causing oedema (calcium-channel blockers such as amlodipine, pioglitazone, corticosteroids, NSAIDs, gabapentinoids).
- Function, work, footwear, carers, and the patient's understanding and expectations.

**Examination** should include the whole patient (heart, abdomen, nodal basins, pelvis and rectum where indicated, breasts), both limbs side by side, the skin, and the feet between the toes.`,
      subsections: [
        {
          title: `Signs on examination`,
          content: `- **Stemmer sign**: inability to pinch and lift a fold of skin at the base of the second toe (or middle finger). A positive sign strongly supports lymphoedema, but it is not pathognomonic and it is often negative in early disease, so a negative sign does not exclude lymphoedema.
- **Pitting**: present in stage I and early stage II; absent as fat and fibrosis develop.
- **Squaring of the toes** and a "buffalo hump" over the dorsum of the foot.
- **Deepened skin creases** at the ankle and toes.
- **Skin changes**: hyperkeratosis, papillomatosis, lymphangiectasia (small fluid-filled vesicles), lymphorrhoea (leaking of lymph through the skin), peau d'orange, and warty overgrowth.
- **Entry lesions**: interdigital maceration and fungal infection, fissures, wounds, insect bites.
- **Nodes**: enlarged or fixed nodes in the draining basin; scars of previous dissection or radiotherapy.
- **Vascular status**: peripheral pulses and the ankle-brachial pressure index before any compression; varicose veins, haemosiderin staining and lipodermatosclerosis of venous disease.
- **Genitals**: hydrocele, scrotal or penile lymphoedema, vulval lymphoedema, which patients may not volunteer.`,
        },
        {
          title: `Measuring the limb`,
          content: `Measurement turns a clinical impression into a number that can stage severity and monitor treatment. It should be done the same way, at the same time of day, by the same person where possible.

- **Circumferential tape measurement** at fixed intervals (for example every 4 cm or every 10 cm from a bony landmark such as the ulnar styloid or medial malleolus). Limb volume is calculated by treating each segment as a truncated cone: volume equals h multiplied by (C1 squared plus C1 times C2 plus C2 squared), divided by 12 pi, where h is segment length and C1 and C2 are the circumferences at each end. Summing segments gives the limb volume.
- **Water displacement**: the reference method for volume, but cumbersome, unhygienic with open wounds and unsuitable for the thigh.
- **Perometry**: an infrared optoelectronic frame that calculates volume quickly and reproducibly.
- **Bioimpedance spectroscopy**: measures extracellular fluid by passing a low current at several frequencies, expressed as an L-Dex score. It detects subclinical (stage 0) arm lymphoedema and is used in breast cancer surveillance; in the PREVENT trial, a rise of 6.5 L-Dex units from baseline triggered early compression.
- **Tissue tonometry and dielectric constant**: research tools measuring tissue stiffness and water content.

**Excess volume** is calculated against the opposite limb (unilateral disease) and expressed as a percentage. A relative increase of 10% or more, or an absolute difference of 2 cm or more at any point, is commonly used to define arm lymphoedema in surveillance programmes, although thresholds vary between studies. Bilateral disease has no internal control and is monitored against the patient's own baseline.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Lymphoedema is primarily a clinical diagnosis. Investigations are used to confirm lymphatic dysfunction when the diagnosis is uncertain, to exclude other causes, to identify the cause of secondary disease, and to plan surgery.

**Baseline blood tests**: full blood count, urea, electrolytes and creatinine, liver function and albumin, thyroid function, glucose and HbA1c, and urine dipstick for protein. These exclude systemic oedema and identify diabetes, which increases infection risk. **HIV serology** is appropriate in Nigerian practice, both for Kaposi sarcoma and because it affects infection and treatment decisions.

**Filarial tests**:

- **Circulating filarial antigen** by rapid immunochromatographic card or filariasis test strip detects adult W. bancrofti antigen at any time of day and is the preferred test.
- **Night blood film**: microfilariae of W. bancrofti are nocturnally periodic, so a thick film is taken between about 10 pm and 2 am.
- **Ultrasound of the scrotum** may show the filarial dance sign.

Many patients with established filarial lymphoedema are antigen- and microfilaria-negative, because the adult worms have died; a negative test does not exclude filarial aetiology in a patient from an endemic area.`,
      subsections: [
        {
          title: `Lymphoscintigraphy`,
          content: `Lymphoscintigraphy is the established reference test for lymphatic function. A radiolabelled colloid (for example technetium-99m nanocolloid, sulfur colloid or albumin) is injected intradermally or subcutaneously into the web spaces of both hands or feet, and the patient is imaged with a gamma camera at intervals (typically early images and later images at about two hours), often with a standard exercise between.

Abnormal findings include:

- **Delayed or absent transit** of tracer to the regional nodes, and reduced nodal uptake compared with the normal side.
- **Dermal backflow**: diffuse tracer in the skin, indicating rerouting of lymph into dermal lymphatics because collecting vessels are obstructed or incompetent.
- **Collateral channels** bypassing the obstruction.
- **Absent or few vessels** (aplasia or hypoplasia) in primary lymphoedema, or **numerous dilated vessels** (hyperplasia) with reflux.
- **Retained tracer at the injection site**.

Semi-quantitative scoring such as the transport index improves reproducibility. Lymphoscintigraphy is sensitive and specific, but it is not universally available in Nigeria and it rarely changes management in an obvious case. Its main uses are uncertain diagnosis, primary lymphoedema, mixed oedema, and selection for surgery.`,
        },
        {
          title: `ICG lymphography, MRI and ultrasound`,
          content: `**Indocyanine green lymphography**: ICG is injected intradermally and its near-infrared fluorescence imaged with a camera in real time. It shows superficial lymphatic channels to a depth of about 1–2 cm and the dermal backflow patterns (linear, splash, stardust, diffuse). It is the key tool for planning lymphaticovenular anastomosis, mapping which channels remain functional and where to place incisions, and for detecting early lymphoedema. It uses no radiation but needs a dedicated camera.

**Magnetic resonance lymphangiography** with intradermal gadolinium shows lymphatic vessels, dermal backflow and nodes, and non-contrast MRI shows the characteristic **honeycomb pattern** of subcutaneous fluid and fat. MRI also distinguishes fluid-predominant from fat-predominant disease, which helps decide between microsurgery and liposuction, and it excludes masses.

**Duplex ultrasound** is the most useful widely available investigation. It excludes deep vein thrombosis, assesses venous reflux, measures skin and subcutaneous thickness and shows anechoic fluid tracking between fat lobules. It also examines groin, axillary and pelvic nodes and the scrotum.

**CT or MRI of the abdomen and pelvis** is mandatory when malignancy is suspected, particularly unilateral leg lymphoedema beginning after 35 years, rapid progression, pain, or swelling starting proximally. **Biopsy** of any suspicious skin lesion is essential: purple nodules or a non-healing ulcer in a chronic lymphoedematous limb may be angiosarcoma or squamous carcinoma.`,
        },
        {
          title: `Choosing tests in a Nigerian unit`,
          content: `| Clinical question | First-line test where resources are limited | Additional test where available |
|---|---|---|
| Is there a DVT? | Duplex ultrasound | D-dimer when pre-test probability is low |
| Is this systemic oedema? | Urinalysis, albumin, renal and liver function, chest X-ray, ECG | Echocardiography, BNP |
| Is there malignant obstruction? | Examination including pelvic and rectal, ultrasound of abdomen and nodes | CT or MRI, image-guided biopsy |
| Is this filarial? | Rapid antigen test | Night blood film, scrotal ultrasound |
| Is it lymphatic at all? | Clinical diagnosis, Stemmer sign, ultrasound | Lymphoscintigraphy |
| Is the patient a candidate for microsurgery? | Not applicable without equipment | ICG lymphography, MR lymphangiography |`,
        },
      ],
    },
    {
      title: `Differential Diagnosis of the Swollen Limb`,
      content: `The differential diagnosis is wide, and many patients have more than one cause. A structured approach separates bilateral from unilateral swelling and acute from chronic.

| Condition | Distribution | Distinguishing features | Key test |
|---|---|---|---|
| Lymphoedema | Often unilateral or asymmetric; includes foot | Stemmer positive, squared toes, skin thickening, recurrent cellulitis | Clinical, lymphoscintigraphy |
| Lipoedema | Bilateral, symmetrical; spares feet and hands | Women, onset at puberty, painful, easy bruising, "cuff" at ankle, Stemmer negative | Clinical; ultrasound shows fat without fluid |
| Chronic venous insufficiency | Unilateral or bilateral; gaiter area | Varicose veins, haemosiderin, lipodermatosclerosis, medial ulcers, improves with elevation | Duplex ultrasound |
| Deep vein thrombosis | Unilateral, acute | Pain, calf tenderness, warmth, risk factors | Duplex ultrasound, D-dimer |
| Heart failure | Bilateral, dependent | Raised JVP, breathlessness, pitting to sacrum | Echocardiography, BNP |
| Nephrotic syndrome or hypoalbuminaemia | Bilateral, periorbital and generalised | Proteinuria, low albumin | Urinalysis, albumin |
| Drug-induced oedema | Bilateral ankles | Calcium-channel blocker, steroids, NSAIDs | Withdrawal trial |
| Malignant obstruction | Unilateral, proximal onset | Mass, nodes, weight loss, pain | CT or MRI, biopsy |
| Myxoedema | Bilateral, pretibial | Hypothyroid features, non-pitting | Thyroid function |
| Dependency oedema | Bilateral | Immobile, chair-bound, paralysed | Clinical |
| Vascular malformation or overgrowth | Unilateral, from birth | Port-wine stain, limb length discrepancy, varicosities | Duplex, MRI |`,
      subsections: [
        {
          title: `Lipoedema: the commonest mimic`,
          content: `Lipoedema is a disorder of symmetrical subcutaneous fat deposition in women, beginning at puberty, pregnancy or menopause, affecting the hips, thighs and legs (and sometimes the arms) and characteristically **sparing the feet and hands**, so that a "cuff" or "bracelet" of fat stops at the ankle. The tissue is tender, bruises easily and does not respond to dieting. Stemmer sign is negative and the swelling does not pit in early disease.

Lipoedema matters because it is often mislabelled as obesity or lymphoedema, and because long-standing lipoedema can impair lymphatic function, producing **lipo-lymphoedema** in which the feet finally swell and Stemmer sign becomes positive. Management involves compression, exercise, weight management to prevent coexisting obesity, psychological support and, in selected patients, tumescent liposuction.`,
        },
        {
          title: `Phlebolymphoedema and mixed disease`,
          content: `Chronic venous hypertension increases capillary filtration, raising the lymphatic load, and eventually damages lymphatics as well. The result is phlebolymphoedema, with features of both: venous skin changes and ulceration together with a positive Stemmer sign and foot swelling. Obesity compounds both. In practice this mixed picture is very common in older patients with leg ulcers. Management treats both components, with compression as the shared cornerstone, correction of superficial venous reflux where appropriate, and attention to weight and mobility.`,
        },
      ],
    },
    {
      title: `Complete Decongestive Therapy and Compression`,
      content: `**Complete (or combined) decongestive therapy (CDT)** is the cornerstone of treatment for all stages, recommended by the International Society of Lymphology consensus and by international best-practice documents. It has two phases.

**Phase 1, intensive (reductive) phase.** Daily treatment, usually five days a week for about two to four weeks, until volume reduction plateaus. It has four components:

1. Manual lymphatic drainage (MLD) by a trained therapist.
2. Multilayer short-stretch compression bandaging, worn day and night and reapplied daily.
3. Remedial exercise performed while bandaged.
4. Meticulous skin and nail care.

**Phase 2, maintenance (self-management) phase.** Lifelong. The patient wears a fitted compression garment during the day, performs simple lymphatic drainage and exercises, cares for the skin, and may use bandages at night. Garments are replaced about every six months because they lose elasticity.

The phases are a sequence: fitting a garment to a large, misshapen, pitting limb is futile, because the garment will not fit and will cause tourniquet effects. Reduce first, then maintain.`,
      subsections: [
        {
          title: `Manual lymphatic drainage`,
          content: `MLD is a gentle, rhythmic skin-stretching massage, quite different from deep therapeutic massage. The therapist first clears the central and proximal regions (neck, trunk, healthy nodal basins), then works on the affected limb from proximal to distal, directing lymph across watersheds into functioning territories. The pressure is light because the target lymphatics lie in the superficial tissues and heavy pressure collapses them.

The independent contribution of MLD to volume reduction is modest in trials when good compression is used, and compression is the more important component. MLD is nevertheless valuable for truncal, breast, head and neck and genital lymphoedema, where bandaging is difficult, and for softening fibrosis. **Simple lymphatic drainage** is a simplified version taught to patients and carers for daily self-care.

MLD should be avoided during acute cellulitis, over an untreated deep vein thrombosis, and with decompensated heart failure. Active cancer is no longer considered an absolute contraindication when the goal is palliation of symptoms.`,
        },
        {
          title: `Compression bandaging`,
          content: `**Short-stretch (inelastic) bandages** are preferred for lymphoedema. They give a **low resting pressure** that is comfortable at rest and overnight, and a **high working pressure** when the calf muscle contracts against the rigid shell, which pumps lymph. Long-stretch elastic bandages, by contrast, give a sustained high resting pressure that is poorly tolerated at night and less effective during exercise.

Principles of multilayer lymphoedema bandaging:

- Protect the skin with a tubular stockinette and emollient.
- Bandage fingers or toes with narrow conforming bandages to prevent distal swelling.
- Pad with orthopaedic wool or foam to even out the contour, protect bony prominences and fill skin folds, so that pressure is evenly distributed (Laplace's law: pressure is inversely related to the radius, so a narrow ankle receives more pressure than a broad calf under the same bandage).
- Apply short-stretch bandages with a graduated pressure, highest distally, overlapping by about 50%.
- Check daily for pain, numbness, colour change and slippage; reapply each day as the limb shrinks.

**Before compression, check arterial supply.** Measure the ankle-brachial pressure index. Full compression is generally safe when the index is 0.8 or more; reduced, carefully supervised compression may be used between about 0.5 and 0.8; compression is contraindicated below about 0.5 and in critical limb ischaemia. Other contraindications or cautions include acute DVT before anticoagulation, uncontrolled heart failure, severe peripheral neuropathy and acute cellulitis (bandage only when pain allows, often within a few days of starting antibiotics).`,
        },
        {
          title: `Compression garments and other adjuncts`,
          content: `Garments are made to measure or off the shelf. **Flat-knit** garments, which have a seam and are firmer, are preferred for lymphoedema with shape distortion and deep folds; **round-knit** seamless garments suit mild, well-shaped limbs. Compression classes are defined differently by national standards, which is a frequent source of confusion:

| Class | British standard (ankle, mmHg) | German RAL standard (ankle, mmHg) |
|---|---|---|
| Class 1 | 14–17 | 18–21 |
| Class 2 | 18–24 | 23–32 |
| Class 3 | 25–35 | 34–46 |
| Class 4 | Not defined | 49 or more |

Most leg lymphoedema needs RAL class 2 or 3; arm lymphoedema usually needs lower pressures. The best garment is the one the patient will actually wear; a lower-class garment worn every day beats a higher-class garment left in the drawer.

**Adjustable wrap (Velcro) compression systems** are easy for patients and carers to apply and adjust as the limb shrinks, and are useful for the elderly and those with arthritis. **Intermittent pneumatic compression** may be used as an adjunct at home but should be combined with drainage of proximal regions to avoid fluid accumulating at the root of the limb or genitals. **Kinesiology taping** has limited evidence.

**Exercise** is safe and beneficial. The PAL trial (Schmitz and colleagues) showed that slowly progressive weight training did not worsen breast cancer-related lymphoedema and reduced flare-ups, overturning the old advice to avoid using the arm. Walking, swimming, cycling and breathing exercises all help. **Weight reduction** is important because obesity increases lymphatic load and is a risk factor for onset and progression.`,
        },
        {
          title: `Drugs: what does and does not work`,
          content: `- **Diuretics** are not effective for lymphoedema and may cause dehydration and electrolyte disturbance; they concentrate interstitial protein. They are used only for coexisting conditions such as heart failure.
- **Benzopyrones** (coumarin) were once used, but coumarin was withdrawn in some countries because of hepatotoxicity, and trials did not show consistent benefit. They are not recommended.
- **Selenium**, flavonoids and other supplements lack robust evidence.
- **Doxycycline** improved early filarial lymphoedema in a randomised trial in Ghana (Mand and colleagues, 2012), given as 200 mg orally once daily for six weeks, apparently through anti-inflammatory and anti-lymphangiogenic effects rather than antifilarial action. Later multicentre trials have not consistently confirmed the benefit, and it is not part of the standard WHO morbidity package; regard it as an option under evaluation.
- **Antibiotics** treat and prevent cellulitis, discussed below.
- Anti-inflammatory therapies targeting the T helper type 2 pathway are under investigation and should not be used outside trials.`,
        },
      ],
    },
    {
      title: `Cellulitis and Acute Attacks`,
      content: `Cellulitis is the commonest complication of lymphoedema and the main driver of its progression. In filarial areas the acute attack is called **acute dermatolymphangioadenitis (ADLA)**; clinically it is the same bacterial infection, usually streptococcal.

**Presentation**: sudden onset of pain, redness, warmth and increased swelling of the limb, often with fever, rigors, malaise, nausea and tender regional nodes. Red streaks of lymphangitis may be seen. The rash may be blotchy or diffuse rather than sharply demarcated. Patients with recurrent attacks often recognise early symptoms, such as flu-like malaise, before the skin changes appear.

**Assessment**: look for the entry lesion (interdigital maceration, tinea pedis, fissures, wounds), sepsis, necrotising soft tissue infection (pain out of proportion, crepitus, bullae, skin necrosis, rapid spread) and abscess. Blood cultures are taken if systemically unwell, but most cultures are negative.`,
      subsections: [
        {
          title: `Treatment of the acute episode`,
          content: `The British Lymphology Society and Lymphoedema Support Network consensus is the most widely used guidance; local antibiotic policies and Nigerian availability may require substitutions.

- **Oral treatment** when not septic: amoxicillin 500 mg orally 8-hourly (higher doses are advised in heavier patients in recent revisions) is the usual first choice because streptococci are the main pathogens; add or substitute flucloxacillin 500 mg 6-hourly if Staphylococcus aureus is suspected (folliculitis, pus, crusted dermatitis). In penicillin allergy, clindamycin 300 mg orally 6-hourly is commonly used.
- **Intravenous treatment** when systemically unwell or failing oral therapy: for example benzylpenicillin or intravenous amoxicillin, or intravenous flucloxacillin, with clindamycin in penicillin allergy, switching to oral when the fever settles and inflammation is receding.
- **Duration**: longer than for ordinary cellulitis; the consensus recommends at least 14 days and continuing until all signs of acute inflammation have resolved, because short courses are followed by early relapse in lymphoedematous tissue.
- **Supportive care**: rest with the limb elevated, analgesia, fluids, treatment of the entry lesion (topical antifungal for tinea pedis).
- **Compression and MLD** are stopped while the limb is very painful and restarted as soon as tolerated, usually within days, otherwise the swelling worsens.

Surgical review is urgent if there is an abscess or any suspicion of necrotising fasciitis.`,
        },
        {
          title: `Preventing recurrent cellulitis`,
          content: `Prevention rests on skin care and, for recurrent attacks, antibiotic prophylaxis.

**Skin care**: wash daily with soap and clean water, dry carefully especially between the toes, apply a bland emollient, treat fungal infection promptly, keep nails short and clean, protect the skin from injury, wear footwear, and avoid insect bites. In the WHO programme for lymphatic filariasis this hygiene package alone reduces the frequency of acute attacks substantially.

**Antibiotic prophylaxis** is considered for patients with two or more attacks a year despite good skin care and good control of swelling. Options include:

- Phenoxymethylpenicillin (penicillin V) 250 mg orally twice daily, the regimen shown in the PATCH I trial (Thomas and colleagues, 2013) to reduce recurrent leg cellulitis, with benefit fading after prophylaxis stopped.
- The British consensus also starts with phenoxymethylpenicillin 250 mg orally twice daily, increasing to 500 mg twice daily if attacks recur on prophylaxis or in heavier patients; check the current edition, as doses have been revised over time.
- Erythromycin 250 mg twice daily or clarithromycin 250 mg once daily in penicillin allergy.
- Benzathine penicillin (for example 1.2 million units by deep intramuscular injection every three to four weeks) is used in some settings, including filarial areas, where adherence to daily tablets is poor.

Prophylaxis is usually continued for one to two years and then reviewed; guidance on the duration varies, and attacks often return after it stops. Patients with frequent attacks should be given a "standby" supply of antibiotics to start at the first symptoms, which is particularly valuable for those living far from a clinic.`,
        },
      ],
    },
    {
      title: `Filarial and Podoconiotic Lymphoedema in Practice`,
      content: `In Nigeria, a large share of lymphoedema seen in rural practice is filarial or podoconiotic. Both are managed primarily with hygiene-based self-care, which is cheap, effective and deliverable by community health workers.

**The WHO essential package of care** for lymphatic filariasis morbidity includes:

1. Treatment of episodes of ADLA.
2. Management of lymphoedema by limb hygiene to prevent progression.
3. Surgery for hydrocele.
4. Treatment for infection (antifilarial medicines) for those with active infection.
5. Access to care for those with other filarial morbidity.

**Limb hygiene programme**:

- Wash the limb daily with soap and clean water at room temperature; dry gently, especially between toes and in skin folds.
- Treat entry lesions: antifungal cream between the toes, antiseptic for wounds.
- Elevate the leg at night and whenever sitting.
- Exercise: ankle movements and walking to activate the calf pump.
- Wear comfortable, protective footwear.
- Use bandaging or stockings where available and appropriate.

**Antifilarial drugs** kill microfilariae and some adult worms, interrupting transmission, but they do not reverse established lymphoedema. In Nigeria, as in much of Africa where onchocerciasis is co-endemic, mass drug administration uses **ivermectin plus albendazole**; diethylcarbamazine (DEC) is avoided where onchocerciasis is present because it can provoke severe reactions (the Mazzotti reaction) and eye damage, and ivermectin needs care where Loa loa is highly endemic because of the risk of encephalopathy in people with high Loa microfilarial loads. The triple regimen of ivermectin, DEC and albendazole (IDA) is recommended by WHO in selected settings without onchocerciasis.`,
      subsections: [
        {
          title: `Hydrocele and genital disease in filariasis`,
          content: `Filarial hydrocele is the commonest chronic manifestation in men and is a surgical condition. Hydrocelectomy by excision of the sac (rather than plication or eversion alone, which tend to recur in thick-walled filarial sacs) is recommended, with meticulous haemostasis and drainage where needed. Chylocele (milky fluid) indicates lymphatic communication and may need more extensive dissection.

**Scrotal and penile elephantiasis** requires excision of the lymphoedematous tissue with preservation of the testes, cords and urethra, and reconstruction with local flaps of normal skin (often posterior scrotal or perineal) or split-thickness skin grafts for the penile shaft. Vulval lymphoedema may need excision and reconstruction. These operations transform quality of life and are among the most rewarding in tropical plastic surgery, but recurrence is possible because the underlying lymphatic failure remains.`,
        },
        {
          title: `Podoconiosis: prevention and care`,
          content: `Podoconiosis is entirely preventable. Consistent use of shoes and socks from early childhood, washing the feet after work, and floor coverings in the home prevent exposure to the irritant soil. Once established, the same hygiene, emollient, bandaging and elevation programme used for filarial lymphoedema reduces swelling and acute attacks, and shoes must be wide enough to fit the swollen foot, which often requires custom footwear. Nodulectomy (removal of large knobs) may help selected patients. Recognising podoconiosis matters because antifilarial drugs do nothing for it, and because family members, especially children, can be protected by footwear.`,
        },
      ],
    },
    {
      title: `Surgical Management`,
      content: `Surgery is an adjunct to conservative therapy, never a replacement for it. Almost every operation requires the patient to continue compression and skin care afterwards. Indications are failure of a well-conducted course of CDT, recurrent cellulitis despite prophylaxis, functional disability, lymphorrhoea, and gross deformity.

Operations fall into two groups:

| Physiological (reconstructive) | Ablative (reductive) |
|---|---|
| Restore lymphatic drainage | Remove excess tissue |
| Lymphaticovenular anastomosis (LVA) | Suction-assisted lipectomy (liposuction) |
| Vascularised lymph node transfer (VLNT) | Charles procedure (radical excision and skin grafting) |
| Lymphatic grafting | Staged subcutaneous excision (Homans, Sistrunk) |
| Best in early, fluid-predominant disease | Best in late, fat- or fibrosis-predominant disease |
| Requires supermicrosurgery and ICG imaging | Achievable with standard plastic surgical skills (except liposuction expertise) |

Choosing the right operation depends on the stage, the composition of the excess (fluid, fat or fibrosis), the status of the lymphatic channels on ICG or MR lymphangiography, the patient's commitment to compression, and the resources available.`,
      subsections: [
        {
          title: `Lymphaticovenular anastomosis`,
          content: `LVA, popularised by Koshima, connects functioning superficial lymphatic vessels (0.3–0.8 mm) to adjacent subdermal venules end-to-end or end-to-side, allowing lymph to bypass the obstruction and drain into the venous system. It is performed through small incisions, often under local anaesthesia, using a high-magnification microscope and 11/0 or 12/0 sutures.

Principles:

- Preoperative ICG lymphography identifies linear channels; incisions are placed where linear channels approach the dermal backflow zone.
- Recipient venules should have low pressure and competent valves to avoid venous reflux into the lymphatic, which thromboses the anastomosis.
- Several anastomoses are usually made along the limb.
- Patency is confirmed intraoperatively by watching ICG or isosulfan blue cross into the vein.

LVA works best in early disease (ISL stage I and early II), with linear channels still present. Many patients achieve reduced volume, fewer cellulitis episodes and less reliance on compression, but results vary and few patients become free of compression.`,
        },
        {
          title: `Vascularised lymph node transfer`,
          content: `VLNT transfers a flap containing lymph nodes with their artery and vein to the affected limb, either to the original nodal basin (orthotopic, such as the axilla after scar release) or to a distal site (heterotopic, such as the wrist or ankle). The transplanted nodes are thought to act as a "pump", absorbing lymph and draining it into the flap veins, and to induce lymphangiogenesis by secreting VEGF-C.

**Donor sites** include the groin (superficial circumflex iliac nodes), submental, supraclavicular (transverse cervical), lateral thoracic and intra-abdominal (gastroepiploic, omental or jejunal mesenteric) nodes. The main risk is **iatrogenic donor-site lymphoedema**, especially from the groin and axilla; reverse lymphatic mapping, which identifies and spares the nodes draining the limb, reduces this risk. Intra-abdominal donor sites avoid limb lymphoedema but require laparoscopy or laparotomy.

VLNT is used for more advanced disease with few functioning channels, and is often combined with release of axillary scar and, in breast reconstruction, with an abdominal free flap carrying groin nodes.`,
        },
        {
          title: `Liposuction for fat-dominant disease`,
          content: `In late stage II lymphoedema, most of the excess volume is hypertrophied fat that compression cannot remove. Circumferential **suction-assisted lipectomy**, developed by Brorson, removes this fat through multiple small incisions using power-assisted cannulas, under a tourniquet where one can be applied, with tumescent infiltration for proximal areas such as the upper thigh. In carefully selected patients it can normalise limb volume.

The essential condition is that the patient must wear **compression garments 24 hours a day for life** after the procedure; stopping causes the swelling to recur. Liposuction does not improve lymphatic transport and does not treat pitting fluid, which must be removed by CDT beforehand. Patients unwilling or unable to wear compression permanently are not candidates. Blood loss, skin sensory change and, in the leg, the extent of fibrosis limit its use.`,
        },
        {
          title: `Excisional operations and the Charles procedure`,
          content: `**The Charles procedure** (described by Sir Richard Havelock Charles, originally for scrotal elephantiasis, and later applied to the leg) excises all skin and subcutaneous tissue of the affected limb down to the deep fascia, from below the knee to the malleoli or onto the foot, and covers the fascia with split-thickness skin grafts harvested from the excised skin (if healthy) or from the thigh. It produces a dramatic reduction in size and is still used for stage III elephantiasis with gross papillomatosis and recurrent sepsis, particularly in tropical practice.

Its drawbacks must be explained: a poor cosmetic result, graft breakdown, hyperkeratosis, chronic ulceration, scarring and contracture, dermatitis, and swelling of the foot if it is not included. Negative pressure wound therapy over the grafts improves take. Lifelong compression is still required.

**Staged subcutaneous excision** (Homans, Miller) raises thick skin flaps, excises the underlying subcutaneous tissue and redrapes the flaps, usually in two stages, medial then lateral, at least three months apart. It suits moderate disease with reasonable skin. **Sistrunk** described wedge excision of skin and fat. The **Thompson buried dermal flap**, which buried a de-epithelialised dermal flap beneath the deep fascia to create new drainage, has been abandoned because of complications including pilonidal sinus formation and poor results. Kondoleon's fascial excision is of historical interest only.

**Lymphorrhoea, papillomatosis and nodules** may be treated with local excision, cautery or carbon dioxide laser, combined with compression.`,
        },
        {
          title: `Prevention at the time of cancer surgery`,
          content: `Reducing iatrogenic lymphoedema is part of good oncological surgery:

- **Sentinel lymph node biopsy** instead of routine axillary or groin dissection where indicated.
- **Omitting completion dissection** after breast-conserving surgery and whole-breast radiotherapy in women with one or two positive sentinel nodes, as in the ACOSOG Z0011 trial, which showed no loss of survival or regional control.
- **Axillary radiotherapy instead of dissection** in selected sentinel node-positive breast cancer, including after mastectomy; the AMAROS trial found similar regional control with about half the rate of clinical lymphoedema at five years after radiotherapy compared with axillary dissection.
- **Axillary reverse mapping**: injecting blue dye into the arm to identify and preserve arm-draining lymphatics during axillary dissection, where oncologically safe.
- **Immediate lymphatic reconstruction (LYMPHA)**: anastomosis of divided arm lymphatics to a vein branch at the time of axillary dissection, which has shown promise in observational studies and trials.
- **Early surveillance** with bioimpedance or measurement, and early compression for subclinical change.

Patients at risk should be taught to recognise early symptoms and to seek care for any infection of the at-risk limb. Advice to avoid blood pressure measurement and venepuncture in the at-risk arm is widely given, but the evidence that these cause lymphoedema is weak; it is reasonable to use the other arm when possible but not to deny essential care.`,
        },
      ],
    },
    {
      title: `Complications of Lymphoedema`,
      content: `| Complication | Features | Management |
|---|---|---|
| Cellulitis and ADLA | Recurrent painful red swelling with fever | Antibiotics for at least 14 days; prophylaxis if two or more a year |
| Fungal infection | Interdigital maceration, tinea pedis, onychomycosis | Topical or oral antifungals, drying between toes |
| Lymphorrhoea | Clear fluid leaking through the skin | Compression, skin protection with emollient and absorbent dressings |
| Lymphangiectasia and lymphatic cysts | Fluid-filled vesicles that leak | Compression, excision or laser |
| Hyperkeratosis and papillomatosis | Warty, mossy skin | Keratolytics (salicylic acid, urea creams), compression, excision |
| Ulceration | Usually mixed venous or traumatic | Wound care, compression, treat infection |
| Joint stiffness and contracture | Reduced range of movement | Physiotherapy, exercise |
| Psychological and social harm | Depression, stigma, loss of income | Counselling, support groups, rehabilitation |
| Lymphangiosarcoma (Stewart–Treves syndrome) | Purple nodules or bruise-like lesions | Urgent biopsy, wide excision or amputation, oncology referral |
| Squamous cell carcinoma | Non-healing ulcer in chronic disease | Biopsy, excision |`,
      subsections: [
        {
          title: `Lymphangiosarcoma (Stewart–Treves syndrome)`,
          content: `Stewart and Treves described in 1948 an angiosarcoma arising in the chronically lymphoedematous arm after radical mastectomy. It is now recognised in any long-standing lymphoedema, primary or secondary, including filarial. It is rare, occurring in well under one per cent of patients, typically after a latent period of about ten years.

**Presentation**: one or more purple-red or bluish macules, papules or nodules that may look like a bruise, often multifocal, which enlarge, ulcerate and bleed. Any new purple lesion or "bruise" that does not fade in a chronic lymphoedematous limb must be biopsied.

**Pathology**: a high-grade angiosarcoma; endothelial markers (CD31, ERG) are positive and MYC amplification is common in lymphoedema- and radiation-associated angiosarcoma.

**Management and prognosis**: staging CT of the chest, then radical surgery with wide margins, which may require forequarter or hindquarter amputation, with chemotherapy (for example paclitaxel) and radiotherapy in a sarcoma multidisciplinary team. Prognosis is poor, with high rates of local recurrence and pulmonary metastasis, and early diagnosis is the only chance of cure.

In the differential, consider Kaposi sarcoma in people living with HIV, which also presents with purple nodules and lymphoedema and is common in West Africa.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Lymphoedema care must be adapted to age, physiology and circumstances.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Lymphoedema in a child is usually primary. Congenital lymphoedema of the feet in a newborn girl should prompt consideration of **Turner syndrome** (karyotype, echocardiography for coarctation and bicuspid aortic valve); in a boy or girl with a family history, **Milroy disease**. Lymphoedema at puberty with distichiasis suggests FOXC2 mutation, which also carries risks of varicose veins and congenital heart disease. Facial, genital or systemic involvement, intestinal lymphangiectasia (hypoalbuminaemia, diarrhoea) and effusions require a specialist paediatric and genetic assessment.

Management is conservative: skin care, prevention of cellulitis, appropriately sized compression garments that must be replaced frequently as the child grows, and support for school and activity. Children tolerate bandaging less well, and parents need to be taught. Surgery is rarely indicated in childhood; debulking is avoided in growing limbs, and microsurgery is reserved for selected adolescents in specialist centres. In filarial areas, older boys may develop hydrocele and need hydrocelectomy, and children benefit from footwear to prevent podoconiosis.`,
        },
        {
          title: `Pregnancy`,
          content: `Physiological oedema of pregnancy is bilateral, pitting and worse in late pregnancy; pre-eclampsia, deep vein thrombosis and peripartum cardiomyopathy must be excluded before any new swelling is attributed to lymphoedema. Women with existing lymphoedema often worsen in pregnancy as blood volume and venous pressure rise. Compression garments, MLD and skin care are safe and should be continued, with garments refitted as needed. Diuretics are not used. Cellulitis is treated with penicillins, which are safe in pregnancy; clarithromycin, and tetracyclines including doxycycline, should be avoided. Pregnant women are excluded from ivermectin and DEC in mass drug administration, and albendazole is avoided in the first trimester. Antenatal ultrasound features such as fetal hydrops or increased nuchal translucency may indicate a primary lymphatic disorder in the baby.`,
        },
        {
          title: `The elderly and obese`,
          content: `In the elderly, swelling is usually multifactorial: heart failure, venous disease, immobility, drugs, hypoalbuminaemia and obesity combine with lymphatic failure. Arterial disease is common, so ankle-brachial pressure index must be measured before compression, and diabetes or calcified arteries may give falsely high readings, so toe pressures or a Doppler waveform help. Frailty, arthritis and poor eyesight make applying compression hard; adjustable wraps and carer training are practical solutions. Reducing calcium-channel blockers and encouraging walking and sleeping in bed rather than in a chair improve dependency oedema.

**Obesity-induced lymphoedema** occurs when body mass index is very high (it is reported mainly above a body mass index of about 50 kg/m²); lymphoscintigraphy confirms lymphatic dysfunction. **Massive localised lymphoedema**, a large pendulous mass of the thigh or abdominal wall in morbid obesity, can mimic a liposarcoma (it is sometimes called pseudosarcoma) and is treated by excision. Weight loss, including bariatric surgery, can improve both conditions.`,
        },
        {
          title: `Head, neck, trunk and breast lymphoedema`,
          content: `Lymphoedema after head and neck cancer surgery and radiotherapy affects the face, submental region and neck, causing disfigurement, difficulty with speech and swallowing, and airway concerns. It is treated with MLD, specialised compression garments and exercise. Truncal and breast lymphoedema after breast surgery is common and often missed; it responds to MLD, supportive bras and compression vests. Genital lymphoedema after groin or pelvic surgery is distressing and needs specialist compression garments and sometimes surgery.`,
        },
      ],
    },
    {
      title: `Resource-Limited Practice, Prognosis and Follow-up`,
      content: `Most of the world's lymphoedema patients live where specialist therapists, lymphoscintigraphy, made-to-measure garments and supermicrosurgery are unavailable or unaffordable. Good care is still possible, because the most effective interventions are simple.

**Priorities for a Nigerian teaching hospital or district service:**

1. **Get the diagnosis right.** Exclude DVT, heart failure, renal and liver disease, and malignancy with history, examination, urinalysis, basic blood tests and ultrasound. Test for filarial antigen where available.
2. **Teach self-care from the first visit.** Daily washing, drying, emollient, interdigital antifungal treatment, elevation and exercise. Involve family members and give written or pictorial instructions in the local language.
3. **Treat and prevent infection.** Provide a standby course of antibiotics and consider long-acting benzathine penicillin prophylaxis where adherence to daily tablets is difficult.
4. **Use affordable compression.** Short-stretch bandages can be washed and reused for weeks; nurses and family members can be trained to apply them. Off-the-shelf stockings or adjustable wraps are an alternative to made-to-measure garments. Avoid elastic crepe bandages wound tightly by untrained hands, which can act as tourniquets.
5. **Link with the national programme.** Refer patients to the state lymphatic filariasis and neglected tropical disease programme for morbidity management and hydrocele surgery, and report cases.
6. **Offer surgery where it will help.** Hydrocelectomy, genital reconstruction, Charles procedure or staged excision for stage III disease with recurrent sepsis and disability, followed by lifelong compression and hygiene.
7. **Refer selected patients for microsurgery** where expertise exists, particularly young women with early breast cancer-related lymphoedema who have failed CDT.

**Heat and humidity** make compression uncomfortable and increase fungal infection; lighter garments, night bandaging and attention to drying are practical adaptations. **Cost** is the main barrier, and garments must be replaced regularly, so involve the social welfare unit and plan for what the patient can sustain.`,
      subsections: [
        {
          title: `A practical management algorithm`,
          content: `1. Confirm that the swelling is lymphoedema and identify its cause; exclude systemic, venous, thrombotic, arterial and malignant causes.
2. Stage the limb (ISL or Dreyer), measure it, and document skin condition, entry lesions and cellulitis history.
3. Treat any active infection first.
4. Start skin care, exercise, elevation and weight management for all patients.
5. For stage I and early stage II: CDT (intensive phase) followed by garments; consider LVA if the response is poor and expertise is available.
6. For late stage II: CDT to remove the fluid component; then consider liposuction (with lifelong 24-hour compression) or VLNT in specialist centres.
7. For stage III with deformity, papillomatosis and recurrent sepsis: CDT and hygiene, then excisional surgery such as the Charles procedure or staged excision.
8. Give prophylaxis for recurrent cellulitis, a standby antibiotic supply, and psychosocial support.
9. Review regularly, re-measure, replace garments, and biopsy any suspicious lesion.`,
        },
        {
          title: `Prognosis and follow-up`,
          content: `Lymphoedema is a chronic condition with no cure for most patients, but its course is strongly influenced by treatment. Early disease treated with compression and good skin care can remain stable for decades, and subclinical breast cancer-related lymphoedema detected by surveillance may regress with early compression. Neglected disease progresses through fibrosis and elephantiasis, with recurrent cellulitis as the main accelerator.

Factors associated with a poorer outcome include late presentation, frequent cellulitis, obesity, poor adherence to compression, inability to afford garments, coexisting venous disease, and immobility. Microsurgical outcomes are best in early disease with functioning channels, which is one of the strongest arguments for early referral.

**Follow-up** should include:

- Measurement at each visit, using the same method.
- Assessment of skin, entry lesions and cellulitis frequency.
- Garment fit and condition, with replacement about every six months.
- Review of prophylactic antibiotics and standby supplies.
- Screening for new lesions, with a low threshold for biopsy.
- Attention to weight, mobility, mood and work.

The goal is a patient who understands the condition, manages it confidently day to day, and knows when to seek help.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Lymphoedema is low-output lymphatic failure: protein-rich fluid accumulates because transport capacity falls below the lymphatic load, unlike the high-output failure of heart, renal or liver disease.`,
    `Chronic lymphoedema is an inflammatory disease in which fluid is progressively replaced by fat and fibrosis, which is why diuretics fail and why late disease needs liposuction or excision.`,
    `Secondary lymphoedema is far commoner than primary; lymphatic filariasis is the leading cause worldwide and in Nigeria, and cancer treatment is the leading cause in high-income countries.`,
    `Podoconiosis is a preventable non-filarial lymphoedema of barefoot farmers on irritant volcanic soils; it starts in the feet, is bilateral and rarely passes the knee.`,
    `ISL staging runs from stage 0 (latent) through stage I (reversible with elevation) and stage II (fibrosis, not reversed by elevation) to stage III (elephantiasis); severity is graded by excess volume of less than 20%, 20–40% or more than 40%.`,
    `A positive Stemmer sign strongly supports lymphoedema but a negative sign does not exclude early disease; lipoedema spares the feet and is Stemmer negative.`,
    `Unilateral leg lymphoedema starting after 35 years, starting proximally or progressing rapidly must be investigated for pelvic or abdominal malignancy.`,
    `Lymphoscintigraphy is the reference test for lymphatic function; ICG lymphography maps superficial channels and dermal backflow for microsurgical planning; duplex ultrasound is the most useful widely available test.`,
    `Complete decongestive therapy (MLD, short-stretch multilayer bandaging, exercise and skin care) reduces the limb first; garments then maintain the reduction for life.`,
    `Check the ankle-brachial pressure index before compression: full compression is generally safe at 0.8 or above and contraindicated below about 0.5.`,
    `Cellulitis in lymphoedema needs at least 14 days of antibiotics; two or more attacks a year justify penicillin prophylaxis, and hygiene alone markedly reduces filarial acute attacks.`,
    `Physiological surgery (LVA, VLNT) suits early fluid-predominant disease; ablative surgery (liposuction, Charles procedure, staged excision) suits late disease; almost all patients still need compression afterwards.`,
    `Any new purple nodule or non-fading "bruise" in a chronic lymphoedematous limb must be biopsied to exclude lymphangiosarcoma (Stewart–Treves syndrome).`,
  ],

  examTips: [
    `When asked to classify lymphoedema, give primary versus secondary first, then the Kinmonth age groups (congenital, praecox, tarda) and named genes (FLT4 in Milroy, FOXC2 in lymphoedema-distichiasis), then the causes of secondary disease with filariasis first in a West African answer.`,
    `Always describe ISL staging with what happens on elevation and whether the limb pits; examiners use this to test understanding of the transition from fluid to fat and fibrosis.`,
    `In a viva on the swollen leg, start by separating unilateral from bilateral and acute from chronic, and say early that you would exclude DVT, heart failure, hypoalbuminaemia and malignancy before accepting lymphoedema.`,
    `Know the four components and two phases of complete decongestive therapy, and explain why short-stretch bandages (low resting, high working pressure) are preferred to long-stretch elastic bandages.`,
    `For surgical questions, sort operations into physiological and ablative, match each to the stage of disease, and always state that compression continues after surgery; describe the Charles procedure step by step, because it remains relevant in tropical practice.`,
    `In clinical long cases from filarial areas, examine the scrotum, ask about acute attacks and entry lesions, and mention the WHO morbidity management package and mass drug administration with ivermectin and albendazole.`,
    `Mention lymphangiosarcoma and squamous carcinoma as late complications, and say you would biopsy any suspicious lesion; it is a common discriminating point between pass and good-pass answers.`,
  ],

  clinicalPearls: [
    `Swelling that starts in the thigh and spreads down the leg, rather than starting at the foot, suggests proximal obstruction such as a pelvic tumour or iliac vein compression until proved otherwise.`,
    `A swollen leg that does not involve the foot is unlikely to be lymphoedema; think lipoedema, or venous or proximal causes.`,
    `In established filarial lymphoedema, negative antigen and night blood film tests are expected because the adult worms have died; they do not exclude a filarial cause.`,
    `Look between the toes at every visit; interdigital maceration and tinea are the usual entry points for the bacteria that drive progression.`,
    `Patients with recurrent cellulitis often feel flu-like malaise hours before the skin turns red; a standby antibiotic supply started at that point can abort the attack.`,
    `Under the same bandage, the narrow ankle receives more pressure than the wide calf (Laplace's law), which is why padding to even out the contour prevents both tourniquet effects and pressure damage.`,
    `A lymphoedematous limb that suddenly enlarges, becomes painful or develops purple patches needs re-evaluation for DVT, recurrent cancer or angiosarcoma, not simply more bandaging.`,
    `Liposuction without lifelong 24-hour compression simply resets the clock; ask whether the patient will wear garments before offering it.`,
  ],

  commonMistakes: [
    `Labelling every swollen leg as lymphoedema and bandaging it without excluding DVT, heart failure, arterial disease or a pelvic mass.`,
    `Prescribing diuretics for lymphoedema; they do not remove protein, fat or fibrosis and can cause dehydration and electrolyte upset.`,
    `Fitting a compression garment to an unreduced, misshapen limb instead of completing the intensive phase of decongestive therapy first.`,
    `Applying compression without measuring the ankle-brachial pressure index, risking skin necrosis in a patient with peripheral arterial disease.`,
    `Treating cellulitis in lymphoedema with a five-day course, leading to early relapse; at least 14 days and resolution of all inflammation are needed.`,
    `Giving diethylcarbamazine in areas where onchocerciasis is co-endemic, which can provoke severe reactions; Nigerian mass drug administration uses ivermectin plus albendazole.`,
    `Calling the Stemmer sign pathognomonic and excluding lymphoedema because it is negative in early disease.`,
    `Dismissing a purple bruise-like lesion on a chronic lymphoedematous arm without biopsy and missing lymphangiosarcoma.`,
  ],

  references: [
    `Executive Committee of the International Society of Lymphology. The diagnosis and treatment of peripheral lymphedema: 2020 Consensus Document of the International Society of Lymphology. Lymphology. 2020;53(1):3–19.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Lymphoedema Framework. Best Practice for the Management of Lymphoedema. International consensus. London: MEP Ltd; 2006.`,
    `World Health Organization. Lymphatic filariasis: managing morbidity and preventing disability. An aide-mémoire for national programme managers. Geneva: World Health Organization; 2013.`,
    `Dreyer G, Addiss D, Dreyer P, Norões J. Basic Lymphoedema Management: Treatment and Prevention of Problems Associated with Lymphatic Filariasis. Hollis, NH: Hollis Publishing Company; 2002.`,
    `Davey G, Tekola F, Newport MJ. Podoconiosis: non-infectious geochemical elephantiasis. Trans R Soc Trop Med Hyg. 2007;101(12):1175–1180.`,
    `DiSipio T, Rye S, Newman B, Hayes S. Incidence of unilateral arm lymphoedema after breast cancer: a systematic review and meta-analysis. Lancet Oncol. 2013;14(6):500–515.`,
    `Levick JR, Michel CC. Microvascular fluid exchange and the revised Starling principle. Cardiovasc Res. 2010;87(2):198–210.`,
    `Grada AA, Phillips TJ. Lymphedema: pathophysiology and clinical manifestations. J Am Acad Dermatol. 2017;77(6):1009–1020.`,
    `Schmitz KH, Ahmed RL, Troxel A, et al. Weight lifting in women with breast-cancer-related lymphedema. N Engl J Med. 2009;361(7):664–673.`,
    `Thomas KS, Crook AM, Nunn AJ, et al. Penicillin to prevent recurrent leg cellulitis. N Engl J Med. 2013;368(18):1695–1703.`,
    `Giuliano AE, Ballman KV, McCall L, et al. Effect of axillary dissection vs no axillary dissection on 10-year overall survival among women with invasive breast cancer and sentinel node metastasis: the ACOSOG Z0011 (Alliance) randomized clinical trial. JAMA. 2017;318(10):918–926.`,
    `Mand S, Debrah AY, Klarmann U, et al. Doxycycline improves filarial lymphedema independent of active filarial infection: a randomized controlled trial. Clin Infect Dis. 2012;55(5):621–630.`,
    `Donker M, van Tienhoven G, Straver ME, et al. Radiotherapy or surgery of the axilla after a positive sentinel node in breast cancer (EORTC 10981-22023 AMAROS): a randomised, multicentre, open-label, phase 3 non-inferiority trial. Lancet Oncol. 2014;15(12):1303–1310.`,
    `Koshima I, Inagawa K, Urushibara K, Moriguchi T. Supermicrosurgical lymphaticovenular anastomosis for the treatment of lymphedema in the upper extremities. J Reconstr Microsurg. 2000;16(6):437–442.`,
    `Brorson H. Liposuction in lymphedema treatment. J Reconstr Microsurg. 2016;32(1):56–65.`,
    `Stewart FW, Treves N. Lymphangiosarcoma in postmastectomy lymphedema: a report of six cases in elephantiasis chirurgica. Cancer. 1948;1(1):64–81.`,
    `British Lymphology Society and Lymphoedema Support Network. Consensus document on the management of cellulitis in lymphoedema. Revised edition. British Lymphology Society.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old farmer from a rural community in Ebonyi State presents with a progressively enlarging right leg over eight years, with three episodes a year of painful red swelling and fever. The leg is firm and non-pitting with deep skin folds and knobs on the dorsum of the foot. He also has a large right hydrocele. A rapid filarial antigen test is negative. What is the most likely cause of his lymphoedema?`,
      options: [
        `Podoconiosis`,
        `Lymphoedema tarda`,
        `Lymphatic filariasis with the adult worms now dead`,
        `Chronic venous insufficiency`,
        `Lipoedema`,
      ],
      correctAnswer: 2,
      explanation: `Unilateral whole-leg lymphoedema with a hydrocele in a man from an endemic area is classical filarial disease. Antigen tests detect living adult worms, and in established lymphoedema the worms have often died, so a negative result does not exclude a filarial cause. Podoconiosis is bilateral, starts in the feet, rarely passes the knee and does not cause hydrocele. Lymphoedema tarda is a diagnosis of exclusion. Venous disease would show varicosities and gaiter changes, and lipoedema spares the feet and affects women.`,
    },
    {
      id: 'q2',
      question: `A 52-year-old woman had a modified radical mastectomy with level I–III axillary clearance and chest wall radiotherapy three years ago. Her right arm has felt heavy for six months. The arm is 14% larger in volume than the left, soft and pitting, and the swelling goes down almost completely after a night's sleep. What is her International Society of Lymphology stage?`,
      options: [
        `Stage I`,
        `Stage 0`,
        `Stage II`,
        `Late stage II`,
        `Stage III`,
      ],
      correctAnswer: 0,
      explanation: `ISL stage I is early accumulation of protein-rich fluid that pits and subsides with elevation, as here; with a 14% excess it is also minimal in severity (under 20%). Stage 0 is latent disease with no visible swelling. Stage II describes swelling that elevation alone rarely reduces, with pitting giving way to non-pitting change as fat and fibrosis develop; late stage II is firm and non-pitting. Stage III is lymphostatic elephantiasis with skin changes such as acanthosis and warty overgrowth.`,
    },
    {
      id: 'q3',
      question: `A 59-year-old man presents with swelling of the left leg for four months. It began in the thigh and has spread down to the ankle. He has lost 6 kg in weight and has nocturia and a poor urinary stream. There is no history of travel, surgery or infection. Which investigation is the most important next step?`,
      options: [
        `Lymphoscintigraphy of both legs`,
        `Rapid filarial antigen test`,
        `Indocyanine green lymphography`,
        `Bioimpedance spectroscopy`,
        `CT of the abdomen and pelvis with serum PSA`,
      ],
      correctAnswer: 4,
      explanation: `Unilateral leg swelling beginning proximally after the age of 35 years with weight loss and urinary symptoms suggests malignant pelvic nodal obstruction, here possibly from prostate cancer. Cross-sectional imaging of the abdomen and pelvis with PSA is the priority. Lymphoscintigraphy would confirm lymphatic dysfunction but not its cause. A filarial test is less relevant without exposure history and with these red flags. ICG lymphography and bioimpedance are tools for surgical planning and early detection, not for finding the underlying cause.`,
    },
    {
      id: 'q4',
      question: `A 30-year-old woman complains of painful, heavy legs since adolescence. Both legs are symmetrically enlarged from the hips to the ankles, with a sharp "cuff" above the ankles; the feet are normal. She bruises easily. Stemmer sign is negative. Dieting has reduced her face and waist but not her legs. What is the most likely diagnosis?`,
      options: [
        `Primary lymphoedema praecox`,
        `Lipoedema`,
        `Obesity-induced lymphoedema`,
        `Bilateral deep vein thrombosis`,
        `Milroy disease`,
      ],
      correctAnswer: 1,
      explanation: `Symmetrical, painful, easily bruised fat from hips to ankles sparing the feet, beginning at puberty in a woman, resistant to dieting and with a negative Stemmer sign is lipoedema. Lymphoedema praecox typically starts in the foot and ankle and is often unilateral with a positive Stemmer sign. Obesity-induced lymphoedema occurs at very high BMI and involves the feet. Bilateral DVT is acute. Milroy disease is congenital lymphoedema of the feet.`,
    },
    {
      id: 'q5',
      question: `A 64-year-old diabetic woman with long-standing lymphoedema of both legs is to start multilayer compression bandaging. Her pedal pulses are difficult to feel. Her ankle-brachial pressure index is 0.45 on the right and 0.9 on the left. What is the most appropriate plan for the right leg?`,
      options: [
        `Full multilayer short-stretch bandaging as for the left leg`,
        `Long-stretch elastic bandage at moderate tension`,
        `Class 3 made-to-measure stocking`,
        `Avoid compression and refer for vascular assessment`,
        `Intermittent pneumatic compression at high pressure`,
      ],
      correctAnswer: 3,
      explanation: `An ankle-brachial pressure index below about 0.5 indicates significant arterial disease, and compression is contraindicated because it can cause skin necrosis and limb loss; she needs vascular assessment first. Full compression is generally safe at 0.8 or above, so the left leg can be treated. Long-stretch bandages, high-class stockings and high-pressure pneumatic compression all apply significant pressure and are equally unsafe. In diabetes, calcified arteries may falsely raise the index, so a low value is especially significant.`,
    },
    {
      id: 'q6',
      question: `A physiotherapist asks why short-stretch bandages rather than long-stretch elastic bandages are used in the intensive phase of decongestive therapy for leg lymphoedema. Which statement best explains the choice?`,
      options: [
        `They give low resting pressure and high working pressure during muscle contraction`,
        `They give high sustained resting pressure that empties the limb at night`,
        `They are easier for patients to apply without padding`,
        `They need to be changed only once a week`,
        `They remove protein from the interstitium by osmotic effect`,
      ],
      correctAnswer: 0,
      explanation: `Short-stretch bandages form a relatively rigid shell. At rest they exert low pressure, which is comfortable and safe overnight; when the calf muscle contracts against them the pressure rises sharply, pumping lymph and venous blood. Long-stretch elastic bandages maintain high resting pressure that is poorly tolerated at night. Short-stretch bandaging needs padding to even the contour and must be reapplied daily as the limb shrinks. Bandages work mechanically, not by osmosis.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old woman with breast cancer-related arm lymphoedema has had cellulitis of the arm three times in the past year, each treated with a five-day antibiotic course. She now presents with the fourth episode: fever 38.4 °C, a red, warm, tender forearm, and no abscess. She is not allergic to penicillin and is haemodynamically stable. What is the best management of this episode?`,
      options: [
        `Oral amoxicillin for five days and continue compression`,
        `Oral ciprofloxacin for seven days`,
        `Oral amoxicillin for at least 14 days until inflammation resolves, then consider penicillin prophylaxis`,
        `Diuretic therapy and elevation without antibiotics`,
        `Immediate liposuction to reduce the risk of further infection`,
      ],
      correctAnswer: 2,
      explanation: `Cellulitis in lymphoedema is usually streptococcal and relapses after short courses, so consensus advice is a penicillin such as amoxicillin for at least 14 days, continued until all inflammation settles. With frequent attacks she qualifies for prophylaxis after recovery. A five-day course explains her repeated relapses. Ciprofloxacin covers streptococci poorly. Diuretics have no role. Surgery is not performed during acute infection and is not the treatment for cellulitis.`,
    },
    {
      id: 'q8',
      question: `Lymphoscintigraphy is performed on a woman with unilateral leg swelling. Tracer injected into the foot web spaces shows delayed transit, poor uptake in the ipsilateral inguinal nodes at two hours, and diffuse tracer activity in the skin of the calf. What does the diffuse cutaneous activity represent?`,
      options: [
        `Venous reflux of tracer`,
        `Normal superficial lymphatic channels`,
        `Extravasation at the injection site`,
        `Hyperplastic deep lymphatic vessels`,
        `Dermal backflow from obstructed or incompetent collecting lymphatics`,
      ],
      correctAnswer: 4,
      explanation: `Dermal backflow is the hallmark of lymphatic obstruction or valve failure: lymph is rerouted retrogradely into dermal lymphatics, producing diffuse skin activity. Combined with delayed transit and reduced nodal uptake it confirms lymphoedema. Normal channels appear as discrete linear tracks reaching the nodes promptly. Injection-site retention is confined to the foot. Tracer does not enter veins in this pattern, and hyperplastic vessels appear as multiple dilated channels rather than diffuse skin uptake.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old woman has ISL stage I arm lymphoedema after axillary dissection, with only partial response to a well-conducted course of decongestive therapy. ICG lymphography shows several linear lymphatic channels in the forearm with a splash pattern in the upper arm. She wishes to reduce dependence on compression. Which operation is most appropriate?`,
      options: [
        `Charles procedure`,
        `Lymphaticovenular anastomosis`,
        `Suction-assisted lipectomy`,
        `Staged subcutaneous excision`,
        `Thompson buried dermal flap`,
      ],
      correctAnswer: 1,
      explanation: `LVA is best suited to early, fluid-predominant lymphoedema with surviving linear channels on ICG lymphography, as here. Anastomosing these channels to subdermal venules bypasses the obstruction. The Charles procedure and staged excision are ablative operations for late fibrotic disease and elephantiasis. Liposuction treats fat-dominant, non-pitting late stage II disease and requires lifelong 24-hour compression. The Thompson buried dermal flap has been abandoned because of poor results and complications.`,
    },
    {
      id: 'q10',
      question: `A 48-year-old woman has had arm lymphoedema for nine years. The arm is 45% larger than the other, firm and non-pitting; repeated decongestive therapy no longer reduces it. MRI shows excess subcutaneous fat with little free fluid. She is willing to wear compression for life. Which treatment is most likely to normalise the arm volume?`,
      options: [
        `Lymphaticovenular anastomosis`,
        `Oral furosemide`,
        `Further manual lymphatic drainage`,
        `Circumferential suction-assisted lipectomy followed by lifelong compression`,
        `Vascularised groin lymph node transfer alone`,
      ],
      correctAnswer: 3,
      explanation: `In late, non-pitting, fat-predominant disease, the excess is hypertrophied adipose tissue that compression cannot remove. Liposuction, as described by Brorson, removes this fat and can normalise volume, but continuous compression is essential to prevent recurrence. LVA and VLNT target the fluid component and work best in earlier disease; VLNT alone does not remove established fat. Furosemide removes water, not fat or protein. Further MLD has already failed.`,
    },
    {
      id: 'q11',
      question: `A 60-year-old woman who had a mastectomy and axillary clearance 11 years ago, with long-standing arm lymphoedema, notices several purple, bruise-like patches on the upper arm that have been enlarging for six weeks. One has bled. She is HIV negative. What is the most appropriate next step?`,
      options: [
        `Reassure her that bruising is common in lymphoedema`,
        `Urgent biopsy of a lesion`,
        `Start a course of oral antibiotics`,
        `Increase the compression class`,
        `Apply a potent topical corticosteroid`,
      ],
      correctAnswer: 1,
      explanation: `Enlarging purple, bruise-like lesions that bleed in a chronically lymphoedematous arm about a decade after mastectomy are typical of lymphangiosarcoma (Stewart–Treves syndrome). Early biopsy is essential because radical surgery offers the only chance of cure. Reassurance, more compression or steroids delays the diagnosis of an aggressive sarcoma. Antibiotics are for cellulitis, which presents acutely with warmth, pain and fever rather than enlarging nodules over weeks.`,
    },
    {
      id: 'q12',
      question: `A 26-year-old farmer from a highland area presents with swelling of both feet and lower legs, worse on the left, that began with itching and burning of the soles. He has always worked barefoot on red clay soil. The swelling stops below the knees, the forefoot is broad with a mossy skin surface, and there is no hydrocele. Filarial antigen tests are negative. What is the most effective measure to protect his younger siblings?`,
      options: [
        `Annual ivermectin and albendazole`,
        `Insecticide-treated bed nets`,
        `Doxycycline 200 mg daily for six weeks`,
        `Long-term penicillin prophylaxis`,
        `Consistent use of shoes and socks and washing the feet`,
      ],
      correctAnswer: 4,
      explanation: `This is podoconiosis, a non-filarial lymphoedema caused by mineral particles from irritant volcanic soils penetrating bare feet, with a genetic susceptibility that clusters in families. It is preventable by footwear, socks and foot hygiene from childhood. Antifilarial drugs and bed nets prevent lymphatic filariasis, not podoconiosis. Doxycycline has been studied in filarial lymphoedema, not as prevention. Penicillin prophylaxis prevents recurrent cellulitis but not the disease.`,
    },
    {
      id: 'q13',
      question: `A newborn girl has puffy swelling of the dorsum of both hands and feet. She has a webbed neck appearance and widely spaced nipples. What is the most appropriate next step?`,
      options: [
        `Karyotype and echocardiography`,
        `Lymphoscintigraphy of all four limbs`,
        `Start furosemide`,
        `Urgent surgical debulking of the feet`,
        `Filarial antigen test of the mother`,
      ],
      correctAnswer: 0,
      explanation: `Congenital lymphoedema of the hands and feet with neck webbing and widely spaced nipples in a girl suggests Turner syndrome. Karyotype confirms it, and echocardiography looks for coarctation and bicuspid aortic valve, which carry the major risk. Lymphoscintigraphy does not change immediate management. Diuretics do not help lymphoedema. Surgery is avoided in growing children with primary lymphoedema. Filariasis does not cause congenital lymphoedema.`,
    },
    {
      id: 'q14',
      question: `A state neglected tropical disease programme in an area of Nigeria where onchocerciasis is co-endemic with lymphatic filariasis plans mass drug administration. Loa loa is not highly endemic. Which regimen is most appropriate?`,
      options: [
        `Diethylcarbamazine and albendazole`,
        `Ivermectin, diethylcarbamazine and albendazole`,
        `Doxycycline for six weeks`,
        `Ivermectin and albendazole`,
        `Diethylcarbamazine alone`,
      ],
      correctAnswer: 3,
      explanation: `Where onchocerciasis is co-endemic, diethylcarbamazine is avoided because it can provoke severe Mazzotti reactions and ocular damage in people with onchocerciasis. Ivermectin plus albendazole is therefore the standard African regimen. The triple IDA regimen includes DEC and is recommended only where onchocerciasis is absent. Doxycycline is not used for mass drug administration because a six-week course is impractical at population level. Where Loa loa is highly endemic, ivermectin itself needs special precautions.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man has stage III filarial elephantiasis of the left leg below the knee, with deep folds, extensive papillomatosis, foul-smelling lymphorrhoea and six attacks of dermatolymphangioadenitis a year despite hygiene and prophylaxis. He cannot work. Microsurgery is not available. What is the most appropriate surgical option?`,
      options: [
        `Lymphaticovenular anastomosis`,
        `Vascularised lymph node transfer`,
        `Excision of skin and subcutaneous tissue to deep fascia with split-thickness skin grafting`,
        `Thompson buried dermal flap`,
        `Above-knee amputation`,
      ],
      correctAnswer: 2,
      explanation: `The Charles procedure, radical excision of all lymphoedematous skin and subcutaneous tissue down to the deep fascia with split-thickness skin grafting, is indicated for stage III elephantiasis with gross skin change and recurrent sepsis, and is achievable without microsurgery. Physiological operations need functioning lymphatics and expertise that are absent here. The Thompson procedure has been abandoned. Amputation is not justified for benign disease that can be reduced with limb-preserving surgery.`,
    },
    {
      id: 'q16',
      question: `A 35-year-old woman with primary leg lymphoedema is 28 weeks pregnant and notices that her lymphoedematous leg has become heavier. Blood pressure and urinalysis are normal and duplex ultrasound shows no thrombosis. She asks what she should do. Which advice is most appropriate?`,
      options: [
        `Stop compression garments until after delivery`,
        `Start oral furosemide`,
        `Begin doxycycline 200 mg daily`,
        `Request lymphaticovenular anastomosis before delivery`,
        `Continue skin care and refitted compression garments, with elevation and exercise`,
      ],
      correctAnswer: 4,
      explanation: `Lymphoedema often worsens in pregnancy as blood volume and venous pressure rise. Once pre-eclampsia and DVT are excluded, compression, skin care, elevation and exercise are safe and should continue, with garments refitted as needed. Stopping compression lets the swelling progress. Diuretics are ineffective and undesirable in pregnancy. Doxycycline is contraindicated in pregnancy. Elective lymphatic surgery is deferred until after delivery.`,
    },
    {
      id: 'q17',
      question: `A 23-year-old woman presents with swelling of the left foot and ankle that began at age 16. Her father and an aunt had similar leg swelling. On examination she has an extra row of eyelashes arising from the meibomian gland openings. Mutation in which gene is most likely?`,
      options: [
        `FLT4 (VEGFR3)`,
        `CCBE1`,
        `FOXC2`,
        `GATA2`,
        `PTPN11`,
      ],
      correctAnswer: 2,
      explanation: `Lymphoedema beginning around puberty with distichiasis and autosomal dominant inheritance is lymphoedema-distichiasis syndrome, caused by FOXC2 mutations; it is associated with lymphatic valve failure, varicose veins and congenital heart disease. FLT4 mutations cause Milroy disease, which is congenital. CCBE1 causes Hennekam syndrome with intestinal lymphangiectasia. GATA2 causes Emberger syndrome with myelodysplasia. PTPN11 is the commonest Noonan syndrome gene.`,
    },
    {
      id: 'q18',
      question: `A 50-year-old woman with leg lymphoedema has had four episodes of leg cellulitis in the past 12 months despite good skin care and well-fitting compression. She has no drug allergies. What is the most appropriate long-term preventive measure?`,
      options: [
        `Phenoxymethylpenicillin 250 mg orally twice daily`,
        `Ciprofloxacin 500 mg orally once daily`,
        `Topical mupirocin to the whole leg daily`,
        `Furosemide 40 mg orally daily`,
        `Avoid compression to reduce skin injury`,
      ],
      correctAnswer: 0,
      explanation: `Recurrent cellulitis in lymphoedema is mostly streptococcal. With two or more attacks a year despite good skin care, penicillin prophylaxis is indicated; phenoxymethylpenicillin 250 mg twice daily reduced recurrence of leg cellulitis in the PATCH I trial. Ciprofloxacin covers streptococci poorly and promotes resistance. Topical mupirocin is not an evidence-based prophylactic. Diuretics do not reduce infection. Stopping compression worsens swelling and increases infection risk.`,
    },
    {
      id: 'q19',
      question: `A surgical resident is asked which statement about the Stemmer sign is correct. Which one is it?`,
      options: [
        `A negative sign excludes lymphoedema`,
        `It is typically positive in lipoedema`,
        `It is tested by pressing on the medial malleolus for 30 seconds`,
        `It is the inability to pinch a fold of skin at the base of the second toe, and is often negative early`,
        `It indicates deep vein thrombosis when positive`,
      ],
      correctAnswer: 3,
      explanation: `The Stemmer sign is positive when a fold of dorsal skin at the base of the second toe (or middle finger) cannot be pinched and lifted, reflecting skin thickening and fibrosis. It strongly supports lymphoedema but is often negative in early disease, so a negative sign does not exclude it. Lipoedema spares the feet and is Stemmer negative. Pressing over a bony area tests pitting, not the Stemmer sign. It has no role in diagnosing DVT.`,
    },
    {
      id: 'q20',
      question: `A 42-year-old woman with a 2.5 cm breast cancer undergoes mastectomy, and sentinel node biopsy shows macrometastases in two nodes; the axilla was clinically negative before surgery. The multidisciplinary team wishes to reduce her risk of arm lymphoedema without compromising regional control. Based on trial evidence, which axillary strategy best meets this aim?`,
      options: [
        `Completion level I–III axillary dissection`,
        `Axillary radiotherapy instead of completion dissection`,
        `Completion dissection with postoperative arm elevation for six weeks`,
        `Omit further axillary treatment and rely on clinical follow-up`,
        `Completion dissection followed by prophylactic diuretics`,
      ],
      correctAnswer: 1,
      explanation: `The AMAROS trial compared axillary radiotherapy with axillary dissection in sentinel node-positive early breast cancer and found similar regional control with about half the rate of clinical lymphoedema at five years after radiotherapy. Completion dissection carries the highest lymphoedema risk. Elevation and diuretics do not prevent lymphoedema. Omitting further axillary treatment is supported by the Z0011 trial only after breast-conserving surgery with whole-breast radiotherapy, not after mastectomy.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old man from a filarial area has stage 2 (Dreyer) lymphoedema of the right leg. He has interdigital maceration and scaling between the fourth and fifth toes. He cannot afford compression garments. Which intervention is most likely to reduce his frequency of acute attacks?`,
      options: [
        `Annual ivermectin and albendazole alone`,
        `Oral furosemide`,
        `Referral for lymphaticovenular anastomosis`,
        `Daily washing and drying of the leg and toes with antifungal treatment of entry lesions`,
        `Immobilisation with strict bed rest`,
      ],
      correctAnswer: 3,
      explanation: `Acute dermatolymphangioadenitis is driven by bacteria entering through lesions such as interdigital fungal maceration. WHO's hygiene-based self-care (daily washing, careful drying, treating entry lesions, elevation and exercise) significantly reduces acute attacks and slows progression, at minimal cost. Antifilarial drugs interrupt transmission but do not prevent attacks in established lymphoedema. Diuretics are ineffective. Microsurgery is not a first-line measure. Bed rest removes the calf-pump effect and worsens function.`,
    },
    {
      id: 'q22',
      question: `A 46-year-old woman is scheduled for groin vascularised lymph node transfer to treat arm lymphoedema. The surgeon plans reverse lymphatic mapping before harvesting the flap. What is the main purpose of this step?`,
      options: [
        `To identify the vein for anastomosis`,
        `To identify and spare the nodes that drain the lower limb, preventing donor-site lymphoedema`,
        `To confirm that the arm lymphatics are patent`,
        `To detect metastatic disease in the groin`,
        `To measure arm volume before surgery`,
      ],
      correctAnswer: 1,
      explanation: `Harvesting groin nodes risks iatrogenic lymphoedema of the donor leg. Reverse lymphatic mapping uses a tracer injected into the leg to identify the nodes draining it, so the surgeon can harvest only nodes draining the lower abdominal wall and spare the leg-draining nodes. It does not locate vessels for anastomosis, assess arm lymphatics, stage cancer or measure volume, although each of those may be done by other means during planning.`,
    },
    {
      id: 'q23',
      question: `A 71-year-old man is referred with "lymphoedema" of both legs. He has bilateral pitting oedema to the sacrum, orthopnoea, a raised jugular venous pressure and bibasal crackles. He takes amlodipine 10 mg daily. The referring doctor asks whether to start multilayer compression bandaging. What is the best response?`,
      options: [
        `Start full compression bandaging of both legs immediately`,
        `Request lymphoscintigraphy before any treatment`,
        `Start manual lymphatic drainage of both legs`,
        `Prescribe penicillin prophylaxis`,
        `Treat the heart failure first and review the amlodipine before considering compression`,
      ],
      correctAnswer: 4,
      explanation: `Bilateral pitting oedema to the sacrum with orthopnoea, raised JVP and crackles indicates heart failure, a high-output cause of oedema, compounded by amlodipine. Compression or MLD can mobilise fluid centrally and precipitate pulmonary oedema in uncompensated heart failure, so the cardiac failure must be treated first and the calcium-channel blocker reviewed. Lymphoscintigraphy does not address the urgent problem. Penicillin prophylaxis is for recurrent cellulitis, which he does not have.`,
    },
    {
      id: 'q24',
      question: `During the intensive phase of decongestive therapy for leg lymphoedema, a nurse applies short-stretch bandages directly over the narrow ankle and the wide calf without padding. The patient develops pain and a pressure blister over the ankle. Which principle explains this?`,
      options: [
        `Under equal bandage tension, pressure is inversely related to limb radius, so the narrow ankle receives more pressure`,
        `Short-stretch bandages always cause blistering`,
        `Pressure is directly proportional to limb radius, so the calf receives more pressure`,
        `Blistering indicates that the bandage is too loose`,
        `The bandages were reapplied daily, which caused friction`,
      ],
      correctAnswer: 0,
      explanation: `Laplace's law states that sub-bandage pressure is directly related to tension and number of layers and inversely related to the radius of curvature. A narrow ankle or bony prominence therefore receives much higher pressure than the wide calf. Padding evens out the contour, protecting prominences and filling hollows. Short-stretch bandages are safe when properly applied. A loose bandage would slip rather than blister. Daily reapplication is standard practice, needed because the limb shrinks.`,
    },
    {
      id: 'q25',
      question: `A 39-year-old woman has stage II leg lymphoedema after radical hysterectomy and pelvic node dissection. She asks whether a "water tablet" will help. Which statement best explains why diuretics are not recommended for her lymphoedema?`,
      options: [
        `Diuretics increase lymphatic contractility and worsen swelling`,
        `Diuretics are contraindicated after pelvic surgery`,
        `Diuretics remove water but not the protein, fat and fibrosis of lymphoedematous tissue, and can cause dehydration`,
        `Diuretics are effective only in primary lymphoedema`,
        `Diuretics cause lymphangiosarcoma`,
      ],
      correctAnswer: 2,
      explanation: `Lymphoedema is low-output lymphatic failure with protein-rich fluid that, over time, is replaced by fat and fibrosis. Diuretics remove water, concentrating interstitial protein, and do not address fat or fibrosis, so the effect is minimal and they risk dehydration and electrolyte disturbance. They are used only for coexisting conditions such as heart failure. They do not alter lymphatic contractility, are not specifically contraindicated after pelvic surgery, do not help primary disease, and do not cause angiosarcoma.`,
    },
  ],
};

export default article;
