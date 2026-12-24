import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Breast Reconstruction: Principles, Techniques and Practice',
  overview: `Breast reconstruction is the restoration of the form, and as far as possible the feel and symmetry, of a breast that has been removed or deformed, most often by surgery for breast cancer. It is not a cosmetic afterthought. For many women the loss of a breast is experienced as a mutilation that affects body image, sexuality, relationships, choice of clothing and willingness to return to work and social life. Reconstruction that is planned with the oncological team, offered at the right time and performed safely improves quality of life without compromising cancer control. Modern guidelines in high-income countries state that every woman facing mastectomy should be told about reconstruction and, where appropriate, referred to a reconstructive surgeon before her cancer operation.

The reconstructive surgeon must think in three dimensions at once. The first is oncological: the type of mastectomy, the need for radiotherapy and chemotherapy, the stage and biology of the tumour, and the importance of never delaying adjuvant treatment. The second is the patient: her body habitus, comorbidities, smoking, previous surgery, the size and shape of the opposite breast, her expectations and her family and financial circumstances. The third is technical: the choice between implants and the patient's own tissue, between pedicled and free flaps, between immediate and delayed surgery, and the management of the opposite breast and the nipple-areola complex.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, breast reconstruction is examined as a judgement topic. Examiners want to hear a structured assessment, a clear reconstructive plan justified by oncological and patient factors, sound knowledge of the blood supply of the common flaps, an honest account of complications and their management, and an appreciation of what is achievable in a Nigerian teaching hospital where radiotherapy queues are long, tissue expanders are expensive and many women present with locally advanced disease. This lecture moves from definitions and epidemiology through anatomy, oncological principles and patient assessment to timing, implant-based and autologous techniques, oncoplastic and partial breast reconstruction, the nipple-areola complex, fat grafting and symmetrisation, complications, special groups and practice in resource-limited settings.`,
  learningObjectives: [
    'Define the aims of breast reconstruction and describe the reconstructive options from external prosthesis to free tissue transfer',
    'Describe the surgical anatomy of the breast, chest wall and the vascular pedicles of the latissimus dorsi, TRAM and DIEP flaps',
    'Explain how mastectomy type, radiotherapy, chemotherapy and genetic risk shape the timing and method of reconstruction',
    'Assess a woman for reconstruction, classify ptosis and risk factors, and select an appropriate technique with justification',
    'Outline the operative principles of expander-implant, latissimus dorsi, pedicled TRAM and DIEP reconstruction, and of oncoplastic partial breast reconstruction',
    'Recognise and manage complications including mastectomy flap necrosis, implant infection and exposure, capsular contracture, flap compromise and BIA-ALCL',
    'Plan nipple-areola reconstruction, fat grafting and symmetrisation procedures',
    'Adapt breast reconstruction to resource-limited practice in Nigeria and West Africa',
  ],
  sections: [
    {
      title: 'Definitions, Aims and the Reconstructive Ladder',
      content: `Breast reconstruction includes every procedure that restores a breast mound, corrects a partial breast deformity after breast-conserving surgery, reconstructs the nipple-areola complex, or adjusts the opposite breast to achieve symmetry. It is therefore a programme of operations rather than a single procedure, and the woman must understand from the first consultation that two or three stages are usual.

The aims, in order of priority, are: oncological safety (no delay or compromise of cancer treatment); a stable, healed reconstruction; a natural breast shape with an appropriately positioned inframammary fold; symmetry with the opposite side in clothing and, ideally, when undressed; acceptable donor-site morbidity; and a durable result that ages with the patient.`,
      subsections: [
        {
          title: 'Key terms',
          content: `- **Immediate reconstruction**: reconstruction performed under the same anaesthetic as the mastectomy.
- **Delayed reconstruction**: reconstruction performed months or years after mastectomy, usually after adjuvant therapy is complete.
- **Delayed-immediate reconstruction**: a tissue expander is placed at mastectomy to preserve the skin envelope, and definitive reconstruction is performed after radiotherapy or once pathology is known.
- **Total breast reconstruction**: reconstruction of the whole breast mound after mastectomy.
- **Partial breast reconstruction**: correction of a defect after wide local excision, usually as part of oncoplastic breast-conserving surgery.
- **Autologous reconstruction**: reconstruction with the patient's own tissue as a pedicled or free flap, or as fat grafts.
- **Implant-based (prosthetic) reconstruction**: reconstruction with a tissue expander, a permanent implant or both, with or without a mesh or acellular dermal matrix.
- **Symmetrisation**: surgery on the opposite breast (reduction, mastopexy or augmentation) to match the reconstruction.`,
        },
        {
          title: 'The reconstructive ladder for the breast',
          content: `The options range from no surgery to complex microsurgery, and a woman can rightly choose any rung. Choosing not to reconstruct is a legitimate decision and must be respected without pressure.

| Rung | Option | Typical candidate |
| --- | --- | --- |
| 1 | No reconstruction, external prosthesis in a bra | Patient choice, frail patient, advanced disease |
| 2 | Aesthetic flat closure | Woman who wants a smooth flat chest without a mound |
| 3 | Implant alone (direct-to-implant) | Small to moderate breasts, good skin flaps, no radiotherapy |
| 4 | Two-stage expander then implant | Most implant reconstructions, delayed-immediate pathway |
| 5 | Latissimus dorsi flap with or without implant | Irradiated chest, failed implant, partial defects |
| 6 | Pedicled TRAM flap | Autologous reconstruction where microsurgery is unavailable |
| 7 | Free abdominal flap (free TRAM, MS-TRAM, DIEP, SIEA) | Gold standard autologous reconstruction |
| 8 | Alternative free flaps (TUG, PAP, SGAP, IGAP, LAP) | Inadequate or unavailable abdominal tissue |

The best option is not always the highest rung; it is the one that best matches the oncological plan, the patient's anatomy and wishes, and the resources and skills available.`,
        },
      ],
    },
    {
      title: 'Epidemiology and the Nigerian Context',
      content: `Breast cancer is the most commonly diagnosed cancer in the world. The GLOBOCAN 2020 estimates recorded about 2.3 million new cases and close to 685,000 deaths in that year, overtaking lung cancer as the commonest cancer diagnosed worldwide. In Nigeria, as in most of sub-Saharan Africa, breast cancer is the commonest cancer in women and a leading cause of cancer death in women.

Several features of breast cancer in Nigeria and West Africa affect reconstructive practice and are frequently examined.`,
      subsections: [
        {
          title: 'Features of breast cancer in Nigeria',
          content: `- **Late presentation**: a large proportion of Nigerian women present with locally advanced (stage III) or metastatic disease. Large tumours, skin involvement and fungation frequently make skin-sparing mastectomy and immediate reconstruction inappropriate.
- **Younger age at diagnosis**: the median age at diagnosis in Nigerian series is about a decade younger than in Europe and North America, partly reflecting the population age structure. Many patients are premenopausal women with young children and many years of survivorship ahead of them.
- **Aggressive biology**: Nigerian and other West African series report a higher proportion of triple-negative and high-grade tumours than in white populations, and germline mutations in BRCA1, BRCA2 and other genes are found in a meaningful minority of unselected Nigerian patients.
- **Mastectomy predominates**: breast-conserving surgery requires reliable radiotherapy, and radiotherapy capacity in Nigeria is limited, with few functioning machines and long waiting times. Modified radical mastectomy therefore remains the commonest operation.
- **Neoadjuvant chemotherapy is common** because of large tumours, so reconstructive planning often happens after downstaging.
- **Low uptake of reconstruction**: published Nigerian experience of breast reconstruction is small. Barriers include cost (expanders, implants and matrices are imported and paid for out of pocket), limited microsurgical capacity, fear that reconstruction will hide recurrence, cultural and religious attitudes, and lack of awareness among patients and referring surgeons.`,
        },
        {
          title: 'Why the numbers matter for the surgeon',
          content: `The surgeon in Enugu must plan for a population in which most mastectomy patients will receive postmastectomy radiotherapy, many will have had neoadjuvant chemotherapy, a substantial proportion will have skin that cannot be preserved, and the patient or her family will pay for any device. These realities make autologous tissue, especially the latissimus dorsi and pedicled TRAM flaps, and delayed reconstruction after completion of radiotherapy relatively more important than in high-income settings, while implant-based immediate reconstruction is suitable for a smaller, carefully selected group. Precise local figures for reconstruction uptake in Nigeria are not well documented, and candidates should avoid quoting numbers they cannot support.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Breast and Chest Wall',
      content: `Sound anatomy underpins every reconstructive decision: preserving the inframammary fold, planning the pocket for an implant, choosing a recipient vessel and raising a flap safely.`,
      subsections: [
        {
          title: 'The breast footprint and envelope',
          content: `The adult breast lies on the anterior chest wall from about the second to the sixth rib, and from the lateral sternal border to the anterior or mid-axillary line, with the axillary tail of Spence extending into the axilla. The footprint, the inframammary fold, the skin envelope and the volume together define the breast. The inframammary fold is a zone of adherence of the superficial fascial system to the chest wall; it is the single most important landmark in reconstruction, and its loss or displacement produces an obviously artificial result.

The breast parenchyma lies within the superficial fascia, which splits into superficial and deep layers. The suspensory ligaments of Cooper run from the deep fascia through the gland to the dermis. The mastectomy plane lies between the subcutaneous fat and the superficial layer of the superficial fascia; dissection that is too superficial thins the flaps and risks necrosis, while dissection that is too deep leaves breast tissue behind.`,
        },
        {
          title: 'Blood supply and innervation',
          content: `- **Internal mammary (internal thoracic) artery perforators**, chiefly from the second and third intercostal spaces, supply the medial breast and are the dominant supply to the skin and nipple. The internal mammary vessels are also the commonest recipient vessels for free flaps.
- **Lateral thoracic artery** and lateral perforators of the intercostal arteries supply the lateral breast.
- **Thoracoacromial artery** (pectoral branches) supplies the upper pole and pectoralis major.
- **Anterior and posterior intercostal perforators** contribute segmentally; the lateral intercostal artery perforators form the basis of the LICAP flap.
- **Venous drainage** follows the arteries, with a superficial subdermal plexus that is important for nipple viability.
- **Innervation**: sensation to the nipple comes mainly from the lateral cutaneous branch of the fourth intercostal nerve, with contributions from the third and fifth and from anterior cutaneous branches. Sensation is almost always reduced after mastectomy, and sensory nerve coaptation in free flaps is an area of development.`,
        },
        {
          title: 'Muscles and the pocket for an implant',
          content: `The pectoralis major arises from the clavicle, sternum, upper costal cartilages and external oblique aponeurosis, and inserts into the lateral lip of the bicipital groove. It is supplied by the medial and lateral pectoral nerves and its blood supply is mainly the thoracoacromial artery with internal mammary perforators medially. In subpectoral reconstruction the inferior and inferomedial origins are released so the muscle covers the upper implant while a matrix or mesh supports the lower pole (dual-plane). Excessive medial release causes window-shading and animation deformity. Serratus anterior lies laterally and may be raised with the pectoralis for total submuscular cover in older techniques.`,
        },
        {
          title: 'Donor-site anatomy in brief',
          content: `| Flap | Pedicle | Key anatomical point |
| --- | --- | --- |
| Latissimus dorsi | Thoracodorsal artery and vein from subscapular | Serratus branch allows retrograde flow if the thoracodorsal is divided above it |
| Pedicled TRAM | Superior epigastric from internal mammary | Choke vessels connect to the dominant deep inferior system around the umbilicus |
| Free TRAM, DIEP | Deep inferior epigastric from external iliac | Perforators pass through rectus; medial and lateral rows |
| SIEA | Superficial inferior epigastric from femoral | Present and of adequate size in a minority of patients |
| TUG, TMG | Medial circumflex femoral (gracilis branch) | Short pedicle; useful for small breasts |
| PAP | Profunda artery perforator | Posterior medial thigh tissue |
| SGAP, IGAP | Superior or inferior gluteal artery perforators | Short pedicle, difficult positioning |

The deep inferior epigastric artery is the dominant blood supply of the lower abdominal skin and fat. This is why the free TRAM and DIEP flaps are better perfused than the pedicled TRAM, which relies on the superior epigastric system through small choke vessels.`,
        },
      ],
    },
    {
      title: 'Oncological Principles That Govern Reconstruction',
      content: `Reconstruction must fit the cancer plan, never the reverse. The reconstructive surgeon should attend the multidisciplinary team meeting, know the stage, receptor status and planned adjuvant treatment, and agree the sequence of operations with the breast surgeon, oncologist and radiotherapist.`,
      subsections: [
        {
          title: 'Types of mastectomy',
          content: `| Type | What is removed | Relevance to reconstruction |
| --- | --- | --- |
| Halsted radical mastectomy | Breast, pectoralis major and minor, axillary nodes | Rarely performed now; leaves a hollow infraclavicular defect needing a flap |
| Modified radical mastectomy | Breast, pectoral fascia, axillary nodes; pectoral muscles preserved | Commonest in Nigeria; skin often removed widely, delayed reconstruction usual |
| Simple (total) mastectomy | Breast with skin ellipse, no axillary clearance | Delayed or immediate reconstruction |
| Skin-sparing mastectomy | Breast and nipple-areola complex; most skin preserved | Ideal for immediate reconstruction |
| Nipple-sparing mastectomy | Breast only; skin and nipple-areola preserved | Best aesthetic results; strict selection |
| Skin-reducing mastectomy | Skin-sparing with Wise-pattern reduction of the envelope | Large ptotic breasts; uses a dermal sling to cover the lower pole |

Skin-sparing mastectomy has local recurrence rates comparable with conventional mastectomy in appropriately selected patients. Nipple-sparing mastectomy is suitable for tumours away from the nipple without clinical nipple involvement, Paget disease or bloody discharge; the retroareolar tissue is sent separately for frozen or paraffin section, and the nipple is excised if it contains tumour.`,
        },
        {
          title: 'Radiotherapy',
          content: `Postmastectomy radiotherapy (PMRT) improves locoregional control and breast cancer mortality in node-positive and locally advanced disease, as shown by the Early Breast Cancer Trialists' Collaborative Group meta-analysis of randomised trials. It is indicated in most Nigerian mastectomy patients because of their stage. Radiotherapy causes endarteritis, fibrosis, loss of skin elasticity and poor wound healing, and it is the single most important factor in reconstructive planning.

- **Irradiated implants**: radiotherapy over an expander or implant substantially increases capsular contracture, infection, exposure and reconstructive failure. Rates vary widely between series, and some women nonetheless achieve acceptable results, but patients must be counselled about the higher risk.
- **Irradiated flaps**: autologous flaps tolerate radiotherapy better than implants, but irradiation of an immediate flap can cause fat necrosis, volume loss and contracture. Many surgeons therefore prefer to delay autologous reconstruction until 6–12 months after radiotherapy, when the acute reaction has settled.
- **Delayed reconstruction after radiotherapy**: replacing irradiated skin with well-vascularised flap skin is the most reliable approach. Placing an implant alone under irradiated skin carries the highest failure rate and is generally avoided unless a latissimus dorsi flap is used to provide cover.
- **Radiotherapy planning**: a fully inflated expander may interfere with planning of the internal mammary chain field; communication with the radiotherapist about expander volume and timing is essential.`,
        },
        {
          title: 'Chemotherapy, endocrine and targeted therapy',
          content: `Neoadjuvant chemotherapy does not by itself contraindicate immediate reconstruction, but surgery should be performed after count recovery, usually 3–6 weeks after the last cycle. In the adjuvant setting, any complication of reconstruction that delays chemotherapy beyond about 8–12 weeks after surgery may compromise survival, and this is the main argument for caution with immediate reconstruction in high-risk patients. Tamoxifen increases the risk of venous thromboembolism and has been associated with microvascular flap thrombosis in some series; practice varies, and some surgeons pause it perioperatively in consultation with the oncologist. Trastuzumab and endocrine therapy are generally continued.`,
        },
        {
          title: 'Reconstruction and recurrence',
          content: `There is no good evidence that reconstruction, either implant-based or autologous, increases local recurrence or delays its detection. Most local recurrences after mastectomy occur in the skin or subcutaneous tissue and are detected clinically, because they lie superficial to the flap or implant. Recurrence after reconstruction is managed by excision and radiotherapy as appropriate, and the reconstruction can often be preserved. This reassurance is important in counselling Nigerian patients and referring surgeons who fear that reconstruction will hide recurrence.`,
        },
        {
          title: 'Genetic risk and risk-reducing mastectomy',
          content: `Women with pathogenic variants in BRCA1 or BRCA2, and some with variants in PALB2, TP53 and other genes, may choose bilateral risk-reducing mastectomy. These patients are usually unirradiated, well and highly motivated, and are excellent candidates for nipple-sparing or skin-sparing mastectomy with immediate reconstruction. Genetic testing is becoming more available in Nigeria, and the reconstructive surgeon should be prepared to counsel such women and their families alongside a geneticist or trained counsellor.`,
        },
      ],
    },
    {
      title: 'Patient Assessment and Selection',
      content: `Assessment follows the usual structure of history, examination and investigations, but every finding is interpreted against three questions: is reconstruction oncologically appropriate now, what tissue is available, and what does this woman want?`,
      subsections: [
        {
          title: 'History',
          content: `- **Cancer details**: side, size, stage, histology, grade, receptor status, nodal status, neoadjuvant treatment, planned radiotherapy, and the breast surgeon's planned incision and mastectomy type.
- **Previous surgery**: abdominal operations (abdominoplasty, open cholecystectomy with a Kocher incision, liposuction, multiple caesarean sections) affect abdominal flaps; thoracotomy may have divided the latissimus dorsi or thoracodorsal vessels; axillary clearance may have injured the thoracodorsal pedicle.
- **Comorbidity**: diabetes, hypertension, sickle cell disease, connective tissue disease, previous venous thromboembolism and thrombophilia.
- **Smoking** (including second-hand and cannabis) and nicotine replacement.
- **Body mass index**: obesity increases mastectomy flap necrosis, infection, donor-site complications and implant failure.
- **Reproductive plans**: a woman who wishes to become pregnant may prefer to avoid an abdominal flap or to delay it.
- **Expectations, occupation, social support, finance and ability to attend follow-up**.`,
        },
        {
          title: 'Examination',
          content: `Examine both breasts standing and sitting: size, shape, base width, ptosis, position of the inframammary fold, nipple position, skin quality and scars. After mastectomy, examine the skin envelope, radiation changes, tethering and the pectoralis major. Examine the donor sites: abdominal pannus, scars and hernias with the patient sitting and pinching the tissue; the back for the latissimus dorsi (ask the patient to press her hands on her hips to contract the muscle and confirm it is functioning); and the thighs and buttocks when alternative flaps are considered.

The Regnault classification of ptosis guides the need for symmetrisation and the choice of mastectomy incision:

| Grade | Nipple position relative to the fold | Comment |
| --- | --- | --- |
| Grade I (mild) | At the level of the inframammary fold | May suit nipple-sparing mastectomy |
| Grade II (moderate) | Below the fold but above the lowest part of the breast | Often needs contralateral mastopexy |
| Grade III (severe) | Below the fold and at the lowest part of the breast | Skin-reducing mastectomy or nipple sacrifice |
| Pseudoptosis | Nipple at or above the fold, gland below it | Common after pregnancy |`,
        },
        {
          title: 'Risk factors and how they modify the plan',
          content: `| Factor | Effect | Practical response |
| --- | --- | --- |
| Active smoking | Mastectomy flap necrosis, wound breakdown, flap failure, abdominal wound dehiscence | Stop at least 4 weeks before and after surgery; consider delaying reconstruction |
| Obesity (BMI above 30–35) | Infection, seroma, implant loss, donor complications | Weight reduction, autologous rather than implant, staged approach |
| Diabetes | Infection, poor healing | Optimise glycaemic control before surgery |
| Previous or planned radiotherapy | Capsular contracture, implant failure, flap fat necrosis | Autologous or LD-assisted reconstruction, delayed or delayed-immediate |
| Large ptotic breasts | Mastectomy flap ischaemia with nipple-sparing | Skin-reducing pattern, staged nipple-sparing, autologous reconstruction |
| Thin patient | Insufficient abdominal tissue | Implant, LD with implant, alternative free flaps, stacked flaps |
| Sickle cell disease | Microvascular thrombosis, vaso-occlusive crisis | Haematology input, avoid hypothermia, dehydration and hypoxia |`,
        },
        {
          title: 'Investigations and their interpretation',
          content: `- **Full blood count, electrolytes, urea, creatinine, blood glucose or HbA1c, clotting profile and group and save**: anaemia and thrombocytopenia after chemotherapy must have recovered.
- **Haemoglobin electrophoresis** where sickle cell status is unknown.
- **Staging investigations** as directed by the oncology team: chest imaging, abdominal ultrasound, bone scan or CT as indicated. Reconstruction in a patient with untreated metastatic disease is rarely appropriate, though palliative chest wall cover is a separate indication.
- **Mammography of the opposite breast** before symmetrisation surgery in women of screening age.
- **CT angiography of the abdominal wall** before DIEP planning, where available, identifies the dominant perforators, their intramuscular course and the SIEA; it shortens operating time and aids perforator selection. It is not mandatory and a handheld Doppler is an acceptable alternative where CT angiography is unavailable.
- **Echocardiography** in women who received anthracyclines or trastuzumab and are undergoing major surgery, if there are cardiac symptoms or concerns.
- **Clinical photographs** with consent, standardised for audit and planning.`,
        },
        {
          title: 'Counselling and shared decision-making',
          content: `Explain every reasonable option, including no reconstruction, with its stages, scars, recovery time, risks and cost. Show photographs of typical results. Discuss the effect of radiotherapy, the likelihood of revision surgery, loss of breast and nipple sensation, and the need for long-term implant surveillance. Record the discussion. Introduce the patient to a breast care nurse or to women who have had reconstruction if possible. Patient-reported outcome tools such as the BREAST-Q measure satisfaction with breasts, psychosocial, sexual and physical wellbeing, and are increasingly used to audit services.`,
        },
      ],
    },
    {
      title: 'Timing of Reconstruction',
      content: `The timing decision is driven chiefly by the need for and timing of radiotherapy, the stage of disease, the patient's fitness and wishes, and the availability of the reconstructive team at the time of mastectomy.`,
      subsections: [
        {
          title: 'Comparison of timing options',
          content: `| Feature | Immediate | Delayed-immediate | Delayed |
| --- | --- | --- | --- |
| Skin envelope | Preserved | Preserved by expander | Lost; must be replaced or expanded |
| Inframammary fold | Preserved | Preserved | Often lost, must be reconstructed |
| Psychological benefit | Greatest; patient never without a breast mound | Good | Period without a breast |
| Number of anaesthetics | Fewest | At least two | At least two |
| Interaction with radiotherapy | Reconstruction is irradiated | Expander irradiated, definitive reconstruction after | Radiotherapy completed first |
| Risk of delaying adjuvant therapy | Present if complications occur | Lower | None |
| Oncological picture | Final pathology unknown at surgery | Pathology known before definitive surgery | Fully known |
| Best for | Early disease, risk-reducing surgery, no PMRT expected | Uncertain need for PMRT | Locally advanced disease, PMRT, late presenters |`,
        },
        {
          title: 'Choosing the timing in practice',
          content: `1. Early-stage disease with radiotherapy not expected, or risk-reducing mastectomy: immediate reconstruction with implant or autologous tissue.
2. Radiotherapy uncertain until final pathology: delayed-immediate approach with an expander, deflated if necessary for radiotherapy, then exchange or flap reconstruction after radiotherapy.
3. Radiotherapy certain and autologous reconstruction planned: either delay the flap until at least 6 months after radiotherapy, or perform immediate autologous reconstruction accepting some risk of radiation change; practice varies between units.
4. Locally advanced or inflammatory breast cancer: delayed reconstruction after completion of multimodal treatment. Immediate reconstruction is generally contraindicated in inflammatory breast cancer.
5. Patients unfit for long surgery, or uncertain about their wishes: delay. Reconstruction can be offered years after mastectomy.

In the Nigerian setting, where most patients present with locally advanced disease and will receive PMRT, delayed reconstruction is the common pathway, and the delay should be used to stop smoking, optimise weight and glycaemic control, and plan finance.`,
        },
      ],
    },
    {
      title: 'Implant-Based Reconstruction',
      content: `Implant-based reconstruction is the most common method in most high-income countries. It avoids a donor site, has a shorter operation and recovery, and suits women with small to moderate breasts, good quality skin and no radiotherapy. Its disadvantages are the need for further operations over a lifetime, the risk of capsular contracture and infection, poorer results with radiotherapy, a less natural ptosis and feel, cost, and the small but real risks of BIA-ALCL.`,
      subsections: [
        {
          title: 'Two-stage expander-implant reconstruction',
          content: `1. At the first stage a tissue expander is placed beneath the mastectomy skin, in a subpectoral, dual-plane or prepectoral pocket, and partially inflated intraoperatively with saline to fill the pocket without tension on the skin flaps.
2. Expansion begins about 2–3 weeks later, once the wounds are healed, through an integrated or remote port, by percutaneous injection of sterile saline at intervals of 1–2 weeks. Each fill stops when the patient feels tightness or the skin blanches.
3. Overexpansion of about 10–20 percent beyond the planned final volume is often used to create ptosis and a softer lower pole.
4. The expanded tissue is left to settle for several weeks after the final fill, or for about 6 months after radiotherapy if PMRT is given.
5. At the second stage the expander is exchanged for a permanent implant, with capsulotomy or capsulectomy, adjustment of the inframammary fold and contralateral symmetrisation as needed.

Most expanders contain a magnetic port, so MRI is contraindicated while they are in place; this must be documented in the patient's records and on any radiology request.`,
        },
        {
          title: 'Direct-to-implant reconstruction',
          content: `In a single stage, a permanent implant is placed at the time of mastectomy, usually with an acellular dermal matrix or synthetic mesh to support the lower pole or wrap the implant in a prepectoral pocket. It requires well-perfused skin flaps, a small to moderate breast, no planned radiotherapy and an experienced team. Intraoperative assessment of mastectomy flap perfusion, clinically or with indocyanine green angiography where available, guides the decision; if the flaps look compromised, an expander or delayed reconstruction is safer.`,
        },
        {
          title: 'Pocket choice: subpectoral and prepectoral',
          content: `| Feature | Subpectoral or dual-plane | Prepectoral |
| --- | --- | --- |
| Implant cover | Pectoralis major superiorly, matrix or serratus inferiorly | Mastectomy skin flap with matrix or mesh wrap |
| Animation deformity | Common | Absent |
| Postoperative pain | More | Less |
| Upper-pole rippling | Less visible | More visible; fat grafting often needed |
| Dependence on flap thickness | Less | Requires good, well-perfused flaps |
| Behaviour with radiotherapy | Contracture common | Reported to be at least comparable, data still maturing |

The choice depends on flap thickness and perfusion, patient body habitus and surgeon experience. In thin patients with very thin flaps, the subpectoral plane provides safer cover.`,
        },
        {
          title: 'Acellular dermal matrix and meshes',
          content: `Acellular dermal matrices (derived from human, porcine or bovine dermis) and synthetic or biological meshes extend the lower pole of the pocket, define the inframammary fold and lateral border, allow greater initial fill and enable prepectoral reconstruction. They add considerable cost and are associated in some series with higher rates of seroma and infection, and of a red breast syndrome that must be distinguished from cellulitis. In resource-limited settings a de-epithelialised inferior dermal flap in a skin-reducing mastectomy, or a serratus anterior fascial flap, provides autologous lower-pole support at no device cost.`,
        },
        {
          title: 'Implant characteristics',
          content: `| Characteristic | Options | Comment |
| --- | --- | --- |
| Filling | Saline, silicone gel, cohesive (form-stable) silicone gel | Silicone feels more natural; saline rupture is obvious, silicone rupture often silent |
| Shell surface | Smooth, microtextured, macrotextured | Macrotextured implants are strongly associated with BIA-ALCL |
| Shape | Round, anatomical (teardrop) | Anatomical implants need textured shells to prevent rotation |
| Profile | Low, moderate, high, extra-high projection | Chosen to fit base width and desired projection |

Implants should be chosen by base width first, then projection and volume. Since the worldwide recall of a macrotextured implant range in 2019 because of BIA-ALCL, many surgeons have moved to smooth or microtextured implants. Silicone implants do not cause cancer or established connective tissue disease, but some patients report systemic symptoms described as breast implant illness; this is not a recognised diagnosis, and explantation may be requested and should be discussed honestly.`,
        },
        {
          title: 'Selecting patients for implants',
          content: `- **Good candidates**: small to moderate non-ptotic breasts, bilateral reconstruction (symmetry is easier), thin women without donor tissue, no radiotherapy, women who do not want donor-site scars or a long recovery.
- **Poor candidates**: previous chest wall radiotherapy without flap cover, planned PMRT (relative), active smoking, obesity, very large or ptotic contralateral breasts in unilateral cases, thin or ischaemic mastectomy flaps.
- **Cost** must be discussed in Nigeria, where the expander, implant and any matrix are paid for by the patient, and where unplanned revision costs fall on the same family.`,
        },
      ],
    },
    {
      title: 'Latissimus Dorsi Flap Reconstruction',
      content: `The latissimus dorsi (LD) myocutaneous flap was popularised for breast reconstruction in the late 1970s and remains a workhorse, especially in units without routine microsurgery. It is reliable, technically straightforward, brings well-vascularised skin and muscle to an irradiated chest, and can be combined with an implant or expander.`,
      subsections: [
        {
          title: 'Anatomy and blood supply',
          content: `The latissimus dorsi arises from the spinous processes of the lower six thoracic vertebrae, the thoracolumbar fascia, the posterior iliac crest and the lower ribs, and inserts into the floor of the bicipital groove. It is a type V muscle in the Mathes and Nahai classification, with a dominant thoracodorsal pedicle and secondary segmental perforators from the posterior intercostal and lumbar arteries. The thoracodorsal artery, a branch of the subscapular artery, enters the deep surface of the muscle about 8–10 cm below the insertion, accompanied by the thoracodorsal nerve. The serratus branch provides retrograde flow if the thoracodorsal artery has been divided proximally during axillary clearance, which is why the flap may still be usable after axillary surgery provided the serratus branch is intact.`,
        },
        {
          title: 'Operative principles',
          content: `1. Mark the skin paddle with the patient standing, oriented horizontally within the bra line or obliquely along relaxed skin tension lines, sized so the donor site closes primarily (usually up to about 8–10 cm wide depending on laxity).
2. Position the patient laterally, with the arm prepped free, or raise the flap through the mastectomy wound and a back incision with repositioning.
3. Raise skin flaps over the muscle, then elevate the muscle from distal to proximal, ligating the posterior perforators, identifying the anterior border and the pedicle.
4. Tunnel the flap high in the axilla to the chest. Some surgeons divide the humeral insertion partially or completely, or divide the thoracodorsal nerve to reduce animation, though nerve division causes atrophy which may be desirable or not.
5. Inset the flap to recreate the lower pole and inframammary fold, with or without an expander or implant beneath it.
6. Close the donor site over drains, with quilting sutures to reduce seroma.`,
        },
        {
          title: 'Extended LD and autologous LD',
          content: `The extended or autologous LD harvests the muscle with the adjacent fat layers (the scapular and parascapular fat, the lumbar fat and the fat over the anterior border) to provide enough volume to avoid an implant in women with small or moderate breasts and adequate back fat. It is particularly valuable in resource-limited practice where implants are unaffordable. Donor-site seroma is more frequent, and quilting sutures and drains are essential.`,
        },
        {
          title: 'Indications, morbidity and limitations',
          content: `- **Indications**: delayed reconstruction after radiotherapy (often with an implant), salvage of a failed implant reconstruction, partial breast defects of the lateral and central breast, cover of chest wall defects, and patients unsuitable for abdominal flaps.
- **Donor morbidity**: seroma (the commonest complication, frequent enough that it should be expected and aspirated), a visible back scar, contour deformity, and a modest reduction in shoulder strength for extension and adduction that rarely matters in daily life but may for athletes, swimmers and women who use crutches or wheelchairs.
- **Limitations**: limited volume in thin patients, animation of the reconstructed breast, skin colour mismatch from back skin, and muscle atrophy over time.`,
        },
      ],
    },
    {
      title: 'Abdominal-Based Flaps: TRAM, DIEP and SIEA',
      content: `The lower abdomen provides the most natural material for breast reconstruction: soft, warm fat and skin of good volume, with the bonus of an abdominoplasty-type donor closure. Abdominal flaps are widely regarded as the gold standard autologous reconstruction and give the most durable long-term results, which change with weight and ageing as a natural breast does.`,
      subsections: [
        {
          title: 'The pedicled TRAM flap',
          content: `The transverse rectus abdominis myocutaneous (TRAM) flap described by Hartrampf in 1982 is transferred on the rectus abdominis muscle, based on the superior epigastric vessels, through a subcutaneous tunnel to the chest. It does not require microsurgery and remains important where microsurgical services are unavailable.

Its drawbacks are a relatively poor blood supply, because the skin island is supplied by the non-dominant superior system through choke vessels; a higher rate of partial flap loss and fat necrosis, particularly in smokers and obese women; and sacrifice of the whole rectus muscle with a risk of abdominal bulge and hernia, so that the anterior rectus sheath is usually repaired with mesh. A bipedicled TRAM, using both recti, increases the perfused volume at the cost of greater abdominal morbidity. Surgical delay, by ligating the deep inferior epigastric vessels 1–2 weeks before transfer, improves reliability in high-risk patients.`,
        },
        {
          title: 'Perfusion zones',
          content: `Zones of perfusion describe how the blood supply decreases with distance from the pedicle. Two numbering systems exist, and candidates should state which they are using.

| Zone (Hartrampf) | Location | Perfusion |
| --- | --- | --- |
| I | Directly over the pedicled rectus muscle | Best |
| II | Over the contralateral rectus, across the midline | Good |
| III | Lateral to the ipsilateral rectus | Moderate |
| IV | Lateral to the contralateral rectus | Poorest; usually discarded |

Holm and colleagues (2006), using indocyanine green videoangiography of DIEP flaps, showed that the ipsilateral lateral zone is better perfused than the tissue across the midline, so in the Holm system zones II and III are swapped. Zone IV is unreliable in both systems and is excised unless a second pedicle is anastomosed.`,
        },
        {
          title: 'Free TRAM, muscle-sparing TRAM and DIEP',
          content: `Free abdominal flaps are based on the dominant deep inferior epigastric artery and vein, giving better perfusion than the pedicled TRAM.

| Flap | Muscle harvested | Comment |
| --- | --- | --- |
| Free TRAM | Full width of a segment of rectus | Robust perfusion; greater abdominal wall morbidity |
| MS-TRAM 1 | Medial or lateral rectus preserved | Intermediate |
| MS-TRAM 2 | Small cuff of muscle around perforators | Close to a DIEP |
| DIEP | No muscle; perforators dissected through the muscle | Least abdominal morbidity; more demanding dissection |
| SIEA | None; fascia not opened | Least morbidity; vessel absent or small in many patients |

The deep inferior epigastric perforator (DIEP) flap, described by Koshima and Soeda in 1989 and popularised for the breast by Allen and Treece in 1994, harvests the skin and fat on one or more perforators dissected through the rectus muscle, preserving the muscle and its motor nerves. It is the preferred abdominal flap in most specialist units. Medial row perforators perfuse across the midline better, lateral row perforators have a shorter intramuscular course; one large perforator with a visible pulse and a good vein is often sufficient for a hemiabdominal flap.`,
        },
        {
          title: 'Operative sequence of a DIEP flap',
          content: `1. Mark the flap preoperatively with the patient standing, usually from just above the umbilicus to the suprapubic crease, and mark the perforators located on CT angiography or Doppler.
2. Prepare the recipient vessels at the chest, most often the internal mammary artery and vein, exposed by removing a segment of the third costal cartilage or through the intercostal space with rib preservation.
3. Raise the flap from lateral to medial, preserving the superficial inferior epigastric vein as a lifeboat for venous congestion.
4. Select the perforators, incise the anterior rectus sheath, dissect the perforators through the muscle preserving intercostal motor nerves, and follow the pedicle to its origin from the external iliac vessels.
5. Divide the pedicle after the recipient vessels are ready, transfer the flap, and perform the arterial and venous anastomoses under the microscope (the vein is often coupled with a ring coupler).
6. Discard poorly perfused zones, shape and inset the flap to recreate the breast and inframammary fold, preserving a monitoring skin paddle.
7. Close the fascia, transpose the umbilicus and close the abdomen as an abdominoplasty over drains.`,
        },
        {
          title: 'Contraindications and cautions',
          content: `- Previous abdominoplasty (absolute for flaps based on the abdominal perforators).
- Insufficient abdominal tissue for the desired volume (consider stacked or bilateral pedicled hemiabdominal flaps, or alternative donor sites).
- Previous abdominal liposuction or scars that divide the perforators or vessels (relative; imaging helps).
- Active smoking, poorly controlled diabetes and severe obesity, which increase both flap and donor complications.
- Future pregnancy plans (relative; pregnancy after DIEP is possible, but many surgeons prefer women to complete their families first).
- Patients unfit for a prolonged anaesthetic.`,
        },
        {
          title: 'Donor-site outcomes',
          content: `Abdominal wall complications include bulge, hernia, wound dehiscence at the T-junction of the abdominal closure, seroma and umbilical necrosis. Hernia and bulge are more frequent after pedicled and free TRAM flaps than after DIEP flaps, and are most frequent after bilateral TRAM. Mesh reinforcement of the anterior rectus sheath is commonly used after TRAM harvest. Women should be told that sit-up strength may be reduced after muscle-harvesting flaps.`,
        },
      ],
    },
    {
      title: 'Microsurgical Principles, Other Flaps and Monitoring',
      content: `Free tissue transfer gives the best autologous results but depends on reliable microsurgical skills, appropriate instruments and an operating microscope, nursing staff trained in flap monitoring, and a team able to return a failing flap to theatre at any hour. A free flap programme in a Nigerian hospital must be planned as a service rather than performed as an occasional operation.`,
      subsections: [
        {
          title: 'Recipient vessels',
          content: `| Recipient | Advantages | Disadvantages |
| --- | --- | --- |
| Internal mammary artery and vein | Central position allows medial fill; good flow; not affected by axillary surgery; convenient for surgeon positioning | Costal cartilage resection or intercostal dissection; vein may be thin or small, especially on the left; sacrifices a future coronary bypass conduit |
| Internal mammary perforators | No cartilage removal; preserves the internal mammary system | Variable size; not always usable |
| Thoracodorsal artery and vein | Familiar anatomy; spares internal mammary | Lateralises the flap; may be scarred after axillary clearance or radiotherapy; sacrifices the LD as a lifeboat |`,
        },
        {
          title: 'Alternative free flap donor sites',
          content: `When the abdomen is unavailable, alternative flaps include the transverse upper gracilis (TUG) or transverse musculocutaneous gracilis (TMG) flap from the medial thigh, the profunda artery perforator (PAP) flap from the posterior medial thigh, the superior and inferior gluteal artery perforator (SGAP and IGAP) flaps from the buttock, and the lumbar artery perforator (LAP) flap. They are generally suited to small to moderate breast volumes and often require bilateral or stacked flaps. These are advanced techniques performed in specialist centres.`,
        },
        {
          title: 'Perioperative care of a free flap',
          content: `- **Antibiotic prophylaxis**: a first-generation cephalosporin such as cefazolin 2 g intravenously within 60 minutes before incision (3 g for patients weighing 120 kg or more), repeated for long operations according to local policy. Prolonged postoperative antibiotics are not supported by strong evidence, and practice varies, particularly with implants.
- **Thromboprophylaxis**: mechanical prophylaxis and low molecular weight heparin, for example enoxaparin 40 mg subcutaneously once daily, starting postoperatively according to local protocol; risk assessment tools such as the Caprini score guide duration.
- **Haemodynamics**: keep the patient warm, well filled and well oxygenated; avoid hypotension. Routine vasopressors were historically avoided, but judicious use to maintain perfusion pressure is now considered acceptable by many units.
- **Analgesia**: multimodal, with regional blocks such as pectoral nerve blocks or paravertebral block for the chest and transversus abdominis plane block for the abdomen, which reduce opioid requirements.
- **Enhanced recovery** protocols reduce length of stay after DIEP reconstruction.`,
        },
        {
          title: 'Flap monitoring and the failing flap',
          content: `Most anastomotic thromboses occur within the first 24–72 hours, so monitoring is most intense in this period, typically hourly for the first day.

| Sign | Arterial insufficiency | Venous congestion |
| --- | --- | --- |
| Colour | Pale or white | Purple, blue or dusky |
| Temperature | Cool | Often warm initially, then cool |
| Capillary refill | Slow or absent | Brisk (under about 1 second) |
| Turgor | Soft, flat | Tense, swollen |
| Pinprick | Little or no bleeding | Rapid dark blood |
| Doppler | Loss of arterial signal | Loss of venous hum, arterial signal may persist |

Pigmented skin makes colour assessment harder in Nigerian patients, so greater weight is placed on capillary refill, turgor, temperature, pinprick bleeding and Doppler signals. Any suspicion of compromise requires immediate return to theatre: exploration within a few hours salvages most flaps, while delayed exploration rarely succeeds. Venous congestion may be relieved by anastomosing the superficial inferior epigastric vein to a second recipient vein. Medicinal leeches and systemic heparin are adjuncts when re-anastomosis is not possible. Total flap loss in experienced centres is uncommon, in the low single figures percent.`,
        },
        {
          title: 'Lymphoedema and combined procedures',
          content: `Arm lymphoedema follows axillary clearance in a substantial minority of women and is worsened by axillary radiotherapy. It should be looked for at every reconstructive consultation, measured and documented, because it changes the plan: venepuncture, blood pressure cuffs and intravenous lines are avoided in the affected arm, and axillary scar release during delayed reconstruction may ease symptoms. In specialist centres a vascularised groin lymph node transfer can be harvested with a DIEP flap and placed in the axilla, and lymphovenous bypass is offered for early lymphoedema. The evidence for these procedures is growing but still largely observational, and they should be presented to patients as options under evaluation rather than as cures.`,
        },
      ],
    },
    {
      title: 'Partial Breast Reconstruction and Oncoplastic Surgery',
      content: `Breast-conserving surgery followed by radiotherapy gives survival equivalent to mastectomy for suitable early cancers, as established by the long-term follow-up of the Milan and NSABP B-06 trials. However, excision of more than about 20 percent of breast volume, or of tumours in the lower pole, central breast or medial quadrants, often leaves deformity. Oncoplastic breast surgery combines oncological excision with plastic surgical techniques so that wider margins can be taken without deformity.`,
      subsections: [
        {
          title: 'Classification of oncoplastic surgery',
          content: `Clough and colleagues described two levels of oncoplastic surgery according to the volume excised:

| Level | Volume excised | Techniques |
| --- | --- | --- |
| Level I | Less than about 20 percent | Glandular advancement, simple reshaping, nipple recentralisation; no skin excision |
| Level II | About 20–50 percent | Therapeutic mammoplasty with skin excision: Wise pattern, vertical, round block, batwing, J or L patterns |

An alternative framework divides techniques into **volume displacement**, in which remaining breast tissue is rearranged (therapeutic mammoplasty), and **volume replacement**, in which tissue is imported from outside the breast (local perforator flaps or the LD miniflap). Volume displacement suits moderate to large breasts with ptosis; volume replacement suits small breasts where there is not enough remaining tissue.`,
        },
        {
          title: 'Volume replacement flaps',
          content: `- **Lateral intercostal artery perforator (LICAP) flap**: lateral chest wall tissue on lateral intercostal perforators; for lateral and central defects.
- **Thoracodorsal artery perforator (TDAP) flap**: back tissue on a thoracodorsal perforator, sparing the muscle.
- **Anterior intercostal artery perforator (AICAP) flap**: tissue from the inframammary region for inferior defects.
- **Superior epigastric artery perforator (SEAP) flap**: upper abdominal tissue for inferior and medial defects.
- **Latissimus dorsi miniflap**: part of the muscle with or without skin, for large lateral or central defects.`,
        },
        {
          title: 'Principles of safe oncoplastic surgery',
          content: `1. Agree tumour position, margins and technique with the breast surgeon preoperatively.
2. Mark the tumour bed with surgical clips before rearrangement, so that the radiotherapy boost and any re-excision can be targeted.
3. Orient the specimen and send cavity shaves if margins are uncertain.
4. Perform contralateral symmetrisation at the same time or later, after radiotherapy changes have settled.
5. If margins are involved after extensive rearrangement, re-excision is difficult and mastectomy is often required; the patient must know this in advance.

Partial breast reconstruction after radiotherapy (delayed) is harder, because irradiated tissue heals poorly and volume displacement carries more complications; volume replacement with an LD or perforator flap is usually preferred. In Nigeria the use of breast-conserving surgery, and therefore oncoplastic surgery, depends on reliable radiotherapy access.`,
        },
      ],
    },
    {
      title: 'Nipple-Areola Reconstruction, Fat Grafting and Symmetry',
      content: `The final stages of reconstruction often contribute most to the patient's sense that her breast has been restored. They are usually performed 3–6 months after mound reconstruction, when shape and position have stabilised.`,
      subsections: [
        {
          title: 'Nipple reconstruction',
          content: `The nipple is positioned to match the opposite side when the patient is sitting or standing, in line with the breast meridian and at the point of maximum projection. Options include:

- **Local flaps**: the skate flap, C-V flap, star flap, arrow flap and modified flaps raise skin and fat to create projection. All lose a proportion of their projection over time, so they are made larger than the opposite nipple, often by about a quarter to a half.
- **Nipple sharing**: a composite graft from a large contralateral nipple.
- **Augmentation of projection**: cartilage, dermal matrix or fat under flaps that flatten.
- **Prosthetic nipples**: adhesive silicone nipples for women who prefer no surgery.

Flaps raised in irradiated skin or thin mastectomy skin over an implant have a higher risk of necrosis and extrusion.`,
        },
        {
          title: 'Areola reconstruction',
          content: `Medical tattooing is the standard technique for colouring the areola and can also create a three-dimensional illusion of a nipple without surgery. Colour matching in darker skin requires experience, and pigments fade, so repeat tattooing is common. Full-thickness skin grafts from the groin or inner thigh were used historically and may still be used where tattooing services are unavailable, but donor sites can be hyperpigmented unpredictably.`,
        },
        {
          title: 'Autologous fat grafting',
          content: `Fat grafting (lipofilling, lipomodelling) transfers fat harvested by low-pressure liposuction, processed by centrifugation, decantation or filtration, and injected in small aliquots in multiple tunnels and planes, following the principles described by Coleman. Uses include correcting contour irregularities and rippling after implant reconstruction, filling upper-pole defects, improving the quality of irradiated skin before implant placement, correcting partial defects after breast-conserving surgery, and occasionally total breast reconstruction by serial grafting with or without external expansion.

Graft retention is variable, and several sessions are often needed. Complications include fat necrosis, oil cysts and calcifications, which may require imaging or biopsy to distinguish from recurrence. Observational studies have not shown increased locoregional recurrence after fat grafting in reconstruction, and it is widely regarded as oncologically safe, but caution is advised soon after breast-conserving surgery and long-term follow-up continues.`,
        },
        {
          title: 'Symmetrisation and revision',
          content: `The opposite breast may need reduction, mastopexy or augmentation to match the reconstruction, especially after unilateral implant reconstruction, which tends to be round, high and non-ptotic. Symmetrisation may be performed at the time of the mound reconstruction or at a second stage. Revision procedures include repositioning or redefining the inframammary fold, capsulotomy, implant exchange, liposuction or excision of excess flap tissue, fat grafting and scar revision. Many women having reconstruction, and most of those with implants over the long term, undergo at least one further operation, and counselling should state this clearly.`,
        },
      ],
    },
    {
      title: 'Complications and Their Management',
      content: `Complications in breast reconstruction are common, and the large prospective Mastectomy Reconstruction Outcomes Consortium (MROC) study reported complications in roughly a quarter to a third of patients within the first year, varying by technique. The surgeon must anticipate, recognise and manage them promptly, while protecting the timing of adjuvant oncological treatment.`,
      subsections: [
        {
          title: 'Complications by category',
          content: `| Category | Complications |
| --- | --- |
| General | Haematoma, seroma, infection, venous thromboembolism, anaesthetic complications |
| Mastectomy skin | Flap ischaemia and necrosis, nipple necrosis, wound dehiscence |
| Implant-specific | Infection, exposure, extrusion, capsular contracture, malposition, rippling, rupture, animation deformity, BIA-ALCL, red breast syndrome with matrix |
| Flap-specific | Total or partial flap loss, fat necrosis, venous congestion |
| Donor site | Seroma (LD), abdominal bulge and hernia, umbilical necrosis, wound dehiscence, shoulder weakness |
| Late and psychological | Asymmetry, dissatisfaction, loss of sensation, chronic pain |`,
        },
        {
          title: 'Mastectomy skin flap necrosis',
          content: `Risk factors are smoking, obesity, large ptotic breasts, periareolar and inframammary incisions in nipple-sparing mastectomy, thin flaps, excessive expander fill and previous radiotherapy. Prevention depends on a careful mastectomy plane, conservative intraoperative fill, and assessment of perfusion. Superficial epidermolysis is managed with dressings. Full-thickness necrosis over an implant threatens exposure and should be excised early, with closure by advancement or a local flap, deflation of the expander if needed, or conversion to a flap. Small areas over an autologous flap can be allowed to demarcate or excised and closed.`,
        },
        {
          title: 'Implant infection and exposure',
          content: `Infection presents with erythema, swelling, pain, fever and fluid around the implant, usually in the first weeks; late infection may follow dental or other procedures, or arise from biofilm. Erythema confined to the area over a matrix without systemic features may be red breast syndrome, a sterile inflammatory reaction.

1. Mild cellulitis without fluid: intravenous or oral antibiotics covering staphylococci and streptococci, with close review.
2. Periprosthetic fluid: ultrasound-guided aspiration for culture, and consider washout.
3. Failure to respond, systemic sepsis, purulent collection or exposure: return to theatre for washout. Salvage with capsulectomy, pocket irrigation and implant exchange may succeed in selected patients without severe infection or exposure; otherwise the implant is removed and reconstruction delayed for at least 3–6 months.

An exposed implant is almost always contaminated, and salvage by simple re-closure frequently fails; removal and later reconstruction, often with autologous tissue, is the safer course. The priority remains that infection must not delay chemotherapy or radiotherapy.`,
        },
        {
          title: 'Capsular contracture',
          content: `Every implant becomes surrounded by a fibrous capsule. Pathological contracture tightens it, distorting and hardening the breast and causing pain. Risk factors include radiotherapy (the strongest), subclinical infection and biofilm, haematoma, seroma and silicone rupture. The Baker classification, modified by Spear and Baker for reconstructed breasts, is used:

| Grade | Original Baker (augmentation) | Spear and Baker (reconstruction) |
| --- | --- | --- |
| I | Soft, natural; implant not palpable | IA: absolutely natural; IB: soft but implant palpable or visible |
| II | Slightly firm; implant palpable but not visible | Mildly firm, no symptoms |
| III | Firm; implant easily palpable with visible distortion | Moderately firm, with symptoms |
| IV | Hard, painful, cold and markedly distorted | Severe contracture with severe symptoms |

Grades III and IV are clinically significant. Treatment is capsulectomy (total or anterior) or capsulotomy with implant exchange, a change of pocket, use of a matrix, or conversion to autologous reconstruction such as an LD flap with or without an implant, or a free abdominal flap. In an irradiated breast, autologous conversion gives the most durable result. Closed capsulotomy by external pressure is obsolete because it ruptures implants and causes bleeding.`,
        },
        {
          title: 'BIA-ALCL and other implant concerns',
          content: `Breast implant-associated anaplastic large cell lymphoma is a T-cell lymphoma arising in the capsule or effusion around a textured implant. It typically presents years after implantation (median interval about 8–10 years, with a wide range) as a late seroma, and less often as a mass or lymphadenopathy. It has not been convincingly reported with smooth-only implant histories.

1. Investigate a late seroma (beyond a year) with ultrasound and ultrasound-guided aspiration of the fluid.
2. Send the fluid for cytology, CD30 immunohistochemistry and flow cytometry; BIA-ALCL is CD30 positive and ALK negative.
3. Stage with PET-CT if the diagnosis is confirmed, and refer to a lymphoma multidisciplinary team.
4. Treat localised disease by complete surgical removal: explantation with total en bloc capsulectomy and excision of any mass. Chemotherapy or radiotherapy is reserved for advanced disease.

Most patients with disease confined to the capsule are cured by complete surgery. Breast implant-associated squamous cell carcinoma and other lymphomas in the capsule have also been reported, and regulators advise awareness of late swelling, mass or pain. Silicone rupture is detected by MRI or ultrasound; the US Food and Drug Administration recommends imaging of silicone gel implants at 5–6 years after placement and every 2–3 years thereafter, even without symptoms, although other regulators differ and cost limits this in Nigeria.`,
        },
        {
          title: 'Flap complications and fat necrosis',
          content: `Partial flap loss usually affects the most distal, poorly perfused zones and is more common in pedicled TRAM flaps, smokers and obese women. Fat necrosis presents as firm palpable nodules, which may mimic recurrence; ultrasound usually confirms the diagnosis, and biopsy is needed if imaging is indeterminate. Symptomatic or large areas are excised, with fat grafting or local rearrangement to restore contour. Total flap loss requires debridement and a new plan, often an LD flap, an alternative free flap or an implant beneath healthy tissue.`,
        },
      ],
    },
    {
      title: 'Special Groups, Resource-Limited Practice and Outcomes',
      content: `Breast reconstruction must be adapted to the patient in front of us and to the hospital in which we work. The principles are constant, but the choices differ.`,
      subsections: [
        {
          title: 'The elderly woman',
          content: `Age alone is not a contraindication. Older women who are fit and wish to have reconstruction have satisfaction comparable with younger women, but comorbidity, frailty and the burden of multiple stages must be weighed carefully. Simpler, shorter options, such as an LD flap, a single-stage implant, a well-performed flat closure or an external prosthesis, are often appropriate. The decision should rest on fitness and wishes rather than on the surgeon's assumptions.`,
        },
        {
          title: 'Pregnancy and young women',
          content: `Breast cancer during pregnancy is managed by the oncology team; mastectomy can be performed in any trimester, but reconstruction is generally deferred until after delivery because of anaesthetic time, altered breast size and the risks to the pregnancy. After treatment, women wishing to have children should be counselled about the effects of pregnancy on an abdominal flap donor site and on the opposite breast, which will change in size and shape and may need later symmetrisation. Young women with BRCA variants considering risk-reducing surgery should be counselled about the interaction of mastectomy with breastfeeding plans.`,
        },
        {
          title: 'Children and adolescents',
          content: `Breast cancer is very rare in children, but plastic surgeons reconstruct the developing breast in Poland syndrome (absent sternocostal pectoralis major with breast and chest wall hypoplasia), tuberous breast deformity, amastia and hypoplasia, and in girls whose breast buds were injured by burns, chest drains, abscess drainage or incision of a breast bud mistaken for an abscess. Definitive reconstruction is usually deferred until breast development is complete, often with tissue expansion during adolescence to maintain symmetry in clothing, followed by implant, LD flap or fat grafting. Survivors of childhood cancer who received chest radiotherapy, for example for Hodgkin lymphoma, have a raised risk of breast cancer in adulthood and need surveillance.`,
        },
        {
          title: 'The male patient and other indications',
          content: `Male breast cancer is uncommon but is often diagnosed at an advanced stage, and the nipple-areola is frequently involved. Reconstruction is usually limited to wound closure and chest contouring, sometimes with local flaps or skin grafts. Breast reconstruction techniques are also used for chest wall defects after excision of large phyllodes tumours, recurrent cancer, radionecrosis and trauma, where the LD, TRAM, omentum and fasciocutaneous flaps provide cover.`,
        },
        {
          title: 'Breast reconstruction in resource-limited settings',
          content: `In many Nigerian and West African hospitals the following practical approach works:

1. Raise awareness: tell every mastectomy patient that reconstruction is possible, including later, and refer early. Engage general surgeons so that incisions and skin preservation are planned with reconstruction in mind where oncologically safe.
2. Favour autologous, device-free options: the LD flap (including the extended LD) and the pedicled TRAM flap need no microsurgery, no implant and no matrix, tolerate radiotherapy and are well suited to delayed reconstruction after PMRT.
3. Use implants selectively: in patients who can afford devices, have early disease, will not need radiotherapy, can attend for serial expansion and understand the possibility of revision.
4. Develop microsurgery as a team service, with an operating microscope, trained nurses for monitoring and a theatre available for urgent re-exploration. Begin with straightforward cases in healthy non-smoking patients.
5. Use oncoplastic principles wherever breast-conserving surgery is offered with assured radiotherapy, even with simple level I techniques and local perforator flaps.
6. Offer non-surgical options: well-fitted external prostheses, which can be made locally at low cost, and tattooing services.
7. Address finance and logistics: national health insurance coverage is limited; discuss costs openly, group procedures to reduce anaesthetic episodes, and coordinate with radiotherapy waiting lists.
8. Audit: record complications, flap outcomes and patient-reported satisfaction, ideally with validated tools, to build local evidence where little exists.`,
        },
        {
          title: 'Outcomes and prognosis',
          content: `Prognosis after breast reconstruction is determined by the cancer, not by the reconstruction. Reconstruction does not worsen survival or local control when adjuvant treatment is delivered on time. Patient-reported outcomes show high satisfaction with most methods, and in comparative cohort studies, including MROC, autologous reconstruction has generally been associated with higher long-term satisfaction with the breasts than implant-based reconstruction, at the cost of a longer operation and recovery and a donor site. Implant reconstructions tend to deteriorate over time with contracture and the need for exchange, while autologous reconstructions age with the patient. Long-term follow-up should include oncological surveillance, implant surveillance where relevant and attention to the opposite breast.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Every woman facing mastectomy should be told about reconstruction, including the option to delay it or decline it',
    'Reconstruction must never delay adjuvant chemotherapy or radiotherapy; oncological safety is the first aim',
    'Radiotherapy is the most important factor in reconstructive planning and markedly worsens implant outcomes',
    'Reconstruction does not increase local recurrence or hinder its detection, as most recurrences are superficial',
    'Most Nigerian patients present with locally advanced disease needing PMRT, so delayed autologous reconstruction is often the most reliable pathway',
    'The internal mammary perforators of the second and third interspaces dominate the breast skin supply; the inframammary fold is the key landmark to preserve',
    'The latissimus dorsi is a Mathes and Nahai type V muscle on the thoracodorsal pedicle; the serratus branch allows retrograde flow after proximal division',
    'The pedicled TRAM relies on the non-dominant superior epigastric system; free TRAM and DIEP flaps use the dominant deep inferior epigastric system',
    'Zone IV of an abdominal flap is the least reliable and is usually discarded; state whether you use Hartrampf or Holm numbering',
    'Venous congestion shows a purple, tense flap with brisk refill and dark bleeding; any flap compromise requires immediate re-exploration',
    'Capsular contracture is graded by Baker (Spear and Baker for reconstruction); grades III and IV need surgery, and autologous conversion is most durable after radiotherapy',
    'A late seroma around a textured implant must be aspirated and tested for CD30 to exclude BIA-ALCL, treated by explantation and total en bloc capsulectomy',
    'Oncoplastic surgery uses volume displacement or volume replacement; clip the tumour bed before rearrangement',
  ],
  examTips: [
    'Structure any reconstruction answer around three headings: oncological factors, patient factors and technical options, and then justify the timing before the technique',
    'Always state the effect of radiotherapy on your plan; examiners will ask what you would do if the patient later needs PMRT',
    'Know the blood supply and Mathes and Nahai classification of the LD and rectus abdominis, and draw the TRAM perfusion zones with both numbering systems',
    'In a flap monitoring question, list the clinical signs of arterial versus venous compromise and state that the answer is urgent return to theatre, not observation',
    'Mention the resource-limited context: device costs, radiotherapy access, late presentation and the value of the LD and pedicled TRAM flaps where microsurgery is not available',
    'Quote evidence carefully: name landmark sources such as Hartrampf for TRAM, Allen and Treece for DIEP, Clough for oncoplastic classification and MROC for outcomes, without inventing numbers',
    'Include the option of no reconstruction and external prosthesis; it shows patient-centred judgement',
  ],
  clinicalPearls: [
    'Mark the inframammary folds and breast meridians with the patient standing before every breast operation; they cannot be reliably marked supine',
    'Ask the patient to press her hands on her hips: a latissimus that does not contract may have a divided thoracodorsal nerve, but the flap may still survive on the serratus branch',
    'Preserve the superficial inferior epigastric vein when raising a DIEP flap; it is the lifeboat for venous congestion',
    'In pigmented skin, rely on capillary refill, turgor, pinprick bleeding and Doppler rather than colour alone when monitoring a flap',
    'Underfill the expander at the first operation; tight skin flaps over a full expander are a common cause of necrosis and implant loss',
    'A red breast over an acellular dermal matrix without fever or fluid may be red breast syndrome rather than infection, but treat as infection if in doubt',
    'In the irradiated chest, bring in new vascularised skin; an implant alone under irradiated skin is the reconstruction most likely to fail',
    'Make the reconstructed nipple larger than the opposite side; every local nipple flap loses projection with time',
  ],
  commonMistakes: [
    'Planning immediate implant reconstruction without first establishing whether postmastectomy radiotherapy will be needed',
    'Allowing a reconstructive complication to delay chemotherapy or radiotherapy in a high-risk patient',
    'Attempting to salvage an exposed, infected implant by simple re-closure rather than washout or removal',
    'Observing a congested or pale free flap for hours instead of returning promptly to theatre',
    'Assuming that the thoracodorsal pedicle is unusable after axillary clearance without assessing the serratus branch',
    'Performing an abdominal flap in a woman with a previous abdominoplasty, or without examining the abdomen for scars and hernias',
    'Failing to aspirate and send for CD30 a late seroma around a textured implant',
    'Neglecting the opposite breast, leading to asymmetry that the patient sees every day',
  ],
  references: [
    'Neligan PC, editor. Plastic Surgery. 4th ed. Volume 5: Breast (Nahabedian MY, volume editor). Elsevier; 2018.',
    'Chung KC, editor. Grabb and Smith\'s Plastic Surgery. 8th ed. Wolters Kluwer; 2020.',
    'Hartrampf CR, Scheflan M, Black PW. Breast reconstruction with a transverse abdominal island flap. Plast Reconstr Surg. 1982;69(2):216–225.',
    'Koshima I, Soeda S. Inferior epigastric artery skin flaps without rectus abdominis muscle. Br J Plast Surg. 1989;42(6):645–648.',
    'Allen RJ, Treece P. Deep inferior epigastric perforator flap for breast reconstruction. Ann Plast Surg. 1994;32(1):32–38.',
    'Spear SL, Baker JL Jr. Classification of capsular contracture after prosthetic breast reconstruction. Plast Reconstr Surg. 1995;96(5):1119–1123.',
    'Clough KB, Kaufman GJ, Nos C, Buccimazza I, Sarfati IM. Improving breast cancer surgery: a classification and quadrant per quadrant atlas for oncoplastic surgery. Ann Surg Oncol. 2010;17(5):1375–1391.',
    'Wilkins EG, Hamill JB, Kim HM, et al. Complications in postmastectomy breast reconstruction: one-year outcomes of the Mastectomy Reconstruction Outcomes Consortium (MROC) study. Ann Surg. 2018;267(1):164–170.',
    'Clemens MW, Jacobsen ED, Horwitz SM. 2019 NCCN consensus guidelines on the diagnosis and treatment of breast implant-associated anaplastic large cell lymphoma (BIA-ALCL). Aesthet Surg J. 2019;39(Suppl 1):S3–S13.',
    'Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.',
    'National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Breast Cancer (current version), including the principles of breast reconstruction following surgery.',
    'Coleman SR, Saboeiro AP. Fat grafting to the breast revisited: safety and efficacy. Plast Reconstr Surg. 2007;119(3):775–785.',
    'Holm C, Mayr M, Höfter E, Ninkovic M. Perfusion zones of the DIEP flap revisited: a clinical study. Plast Reconstr Surg. 2006;117(1):37–43.',
    'EBCTCG (Early Breast Cancer Trialists\' Collaborative Group). Effect of radiotherapy after mastectomy and axillary surgery on 10-year recurrence and 20-year breast cancer mortality: meta-analysis of individual patient data for 8135 women in 22 randomised trials. Lancet. 2014;383(9935):2127–2135.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 44-year-old woman in Enugu has a 6 cm left breast cancer with matted axillary nodes after neoadjuvant chemotherapy. A modified radical mastectomy is planned and postmastectomy radiotherapy is certain. She asks about reconstruction. What is the most appropriate advice?',
      options: [
        'Immediate direct-to-implant reconstruction under the pectoralis major',
        'Delayed reconstruction with autologous tissue after radiotherapy is complete',
        'Immediate tissue expander inflated fully before radiotherapy',
        'Reconstruction is contraindicated because of nodal disease',
        'Immediate prepectoral implant with acellular dermal matrix',
      ],
      correctAnswer: 1,
      explanation: 'With certain PMRT and locally advanced disease, delayed autologous reconstruction after radiotherapy gives the most reliable result and avoids any delay to treatment. Immediate implants, whether subpectoral or prepectoral, have high rates of contracture, infection and failure when irradiated. A fully inflated expander may interfere with radiotherapy planning and still suffers radiation damage. Nodal disease does not contraindicate reconstruction; it determines timing, and reconstruction does not worsen survival when adjuvant treatment is delivered on time.',
    },
    {
      id: 'q2',
      question: 'A 38-year-old BRCA1 carrier with small, non-ptotic breasts and no history of radiotherapy requests bilateral risk-reducing mastectomy. She is a slim non-smoker with little abdominal fat. Which reconstruction is most appropriate?',
      options: [
        'Bilateral pedicled TRAM flaps',
        'Delayed reconstruction a year after mastectomy',
        'Bilateral extended latissimus dorsi flaps without implants',
        'Nipple-sparing mastectomy with immediate implant-based reconstruction',
        'Bilateral free DIEP flaps',
      ],
      correctAnswer: 3,
      explanation: 'A slim, unirradiated woman with small non-ptotic breasts having risk-reducing surgery is an ideal candidate for nipple-sparing mastectomy and immediate implant-based reconstruction, and bilateral cases make symmetry easier. Little abdominal fat makes TRAM and DIEP flaps unsuitable and bilateral TRAM adds major abdominal morbidity. Extended LD flaps need adequate back fat and cause bilateral donor morbidity. Delaying adds no oncological benefit in risk-reducing surgery and loses the preserved skin envelope.',
    },
    {
      id: 'q3',
      question: 'Eighteen hours after a free DIEP flap, the nurse reports that the flap is purple, tense and swollen, with brisk capillary refill and rapid dark bleeding on pinprick. What is the most appropriate next step?',
      options: [
        'Immediate return to theatre for exploration of the anastomoses',
        'Apply medicinal leeches and review in the morning',
        'Elevate the bed and recheck in 4 hours',
        'Start a therapeutic heparin infusion and continue observation',
        'Remove some sutures at the bedside and observe',
      ],
      correctAnswer: 0,
      explanation: 'These are classic signs of venous congestion, most often from venous anastomotic thrombosis or pedicle kinking, and the treatment is immediate re-exploration, which salvages most flaps if done early. Leeches and heparin are adjuncts when re-anastomosis is impossible, not first-line treatment. Elevation and delayed reassessment waste the salvage window. Releasing sutures may help a tight closure but does not address an anastomotic problem, and observation is inappropriate once compromise is suspected.',
    },
    {
      id: 'q4',
      question: 'A latissimus dorsi flap is planned for delayed reconstruction in a woman who had axillary clearance. Examination shows no contraction of the latissimus when she presses her hands on her hips. On exploration the thoracodorsal artery has been ligated proximal to the serratus branch. What is the best interpretation?',
      options: [
        'The flap cannot be used and an abdominal flap is required',
        'The flap can be used only as a free flap',
        'The flap will survive only if the posterior intercostal perforators are preserved',
        'The flap may survive on retrograde flow through the serratus branch if it is intact',
        'The flap will survive but the skin paddle must be discarded',
      ],
      correctAnswer: 3,
      explanation: 'When the thoracodorsal artery is divided proximal to the serratus branch, the latissimus can be perfused by retrograde flow from the lateral thoracic and serratus system through the intact serratus branch, so the pedicled flap remains usable. A non-contracting muscle suggests nerve injury, not inevitable flap failure. Abdominal or free transfer are alternatives only if the serratus branch is also lost. Posterior perforators are divided during elevation, and the skin paddle is perfused through the muscle and need not be discarded.',
    },
    {
      id: 'q5',
      question: 'In a pedicled TRAM flap based on the right superior epigastric vessels, which part of the transverse lower abdominal ellipse is most likely to undergo necrosis and should usually be discarded?',
      options: [
        'The tissue directly over the right rectus muscle',
        'The tissue over the left rectus muscle',
        'The tissue lateral to the right rectus muscle',
        'The periumbilical tissue',
        'The tissue lateral to the left rectus muscle',
      ],
      correctAnswer: 4,
      explanation: 'Zone IV, lateral to the contralateral rectus, is furthest from the pedicle and the least perfused in both Hartrampf and Holm numbering, so it is usually discarded. The tissue over the pedicled right rectus (zone I) is best perfused and the periumbilical area contains the major perforators. The tissue over the left rectus and lateral to the right rectus are zones II and III, whose order differs between the two systems, but both are better perfused than zone IV.',
    },
    {
      id: 'q6',
      question: 'A 52-year-old woman had a textured silicone implant reconstruction 9 years ago. She now has a painless, progressive swelling of the reconstructed breast with no trauma or infection. Ultrasound shows a large periprosthetic fluid collection. What is the most appropriate next step?',
      options: [
        'Ultrasound-guided aspiration with fluid cytology, CD30 immunohistochemistry and flow cytometry',
        'Course of oral antibiotics and review in two weeks',
        'Immediate implant exchange for a new textured implant',
        'Reassurance, as late seromas are common and benign',
        'Open drainage and placement of a drain without sending fluid',
      ],
      correctAnswer: 0,
      explanation: 'A late seroma more than a year after textured implant placement must be investigated for BIA-ALCL by aspirating the fluid and sending it for cytology, CD30 immunohistochemistry and flow cytometry. Antibiotics are not indicated without infection. Exchanging for another textured implant ignores the diagnosis and repeats the risk. Reassurance misses a treatable lymphoma. Drainage without analysis loses the diagnostic material, and any definitive surgery for confirmed disease should be a planned en bloc capsulectomy.',
    },
    {
      id: 'q7',
      question: 'A diagnosis of BIA-ALCL confined to the effusion and capsule is confirmed and PET-CT shows no distant disease. What is the definitive treatment?',
      options: [
        'Systemic CHOP chemotherapy alone, leaving the implant in place',
        'Radiotherapy to the reconstructed breast',
        'Removal of the implant with total en bloc capsulectomy',
        'Aspiration of the seroma and exchange to a smooth implant without capsulectomy',
        'Observation with serial ultrasound',
      ],
      correctAnswer: 2,
      explanation: 'Localised BIA-ALCL is cured in most patients by complete surgical excision, meaning explantation with total en bloc capsulectomy and removal of any mass, guided by the NCCN consensus. Chemotherapy and radiotherapy are reserved for advanced or incompletely excised disease. Aspiration and exchange without capsulectomy leaves disease behind. Observation is inappropriate for a confirmed lymphoma even when it is localised.',
    },
    {
      id: 'q8',
      question: 'Two years after an expander-implant reconstruction followed by radiotherapy, a woman has a hard, painful, cold and visibly distorted reconstructed breast. Which management offers the most durable result?',
      options: [
        'Closed capsulotomy by external compression',
        'Exchange to a larger implant in the same pocket',
        'Long-term oral antibiotics',
        'Fat grafting alone over the existing implant',
        'Capsulectomy and conversion to an autologous reconstruction such as an LD flap or free abdominal flap',
      ],
      correctAnswer: 4,
      explanation: 'This is Baker grade IV contracture in an irradiated breast. Replacing or covering the irradiated tissue with vascularised autologous tissue, through an LD flap with or without an implant or a free abdominal flap, gives the most durable correction. Closed capsulotomy is obsolete and ruptures implants. A larger implant in the same irradiated pocket is likely to contract again. Antibiotics do not treat established contracture, and fat grafting alone cannot release a grade IV capsule.',
    },
    {
      id: 'q9',
      question: 'Ten days after immediate subpectoral expander reconstruction, a 46-year-old diabetic woman has a 2 cm area of full-thickness skin necrosis at the inferior wound edge with the expander visible beneath. She is afebrile. What is the most appropriate management?',
      options: [
        'Silver dressings and wait for healing by secondary intention over the expander',
        'Excision of the necrosis, deflation of the expander as needed and tension-free closure or flap cover',
        'Further inflation of the expander to stretch the skin',
        'Oral antibiotics alone and review in a month',
        'Topical negative pressure therapy directly over the exposed expander',
      ],
      correctAnswer: 1,
      explanation: 'Full-thickness necrosis threatening an implant should be excised early and closed without tension, deflating the expander if needed, or covered with a flap. Waiting for secondary healing or using negative pressure over an exposed device leads to contamination and loss. Further inflation increases tension and worsens ischaemia. Antibiotics alone do not deal with dead skin over the device and delay definitive management, which also risks delaying adjuvant therapy.',
    },
    {
      id: 'q10',
      question: 'A 49-year-old woman who had an abdominoplasty 8 years ago requests autologous reconstruction after mastectomy and radiotherapy. She has moderate back fat and declines implants. Which option is most appropriate?',
      options: [
        'Free DIEP flap',
        'Pedicled TRAM flap',
        'SIEA flap',
        'Extended latissimus dorsi flap',
        'Free muscle-sparing TRAM flap',
      ],
      correctAnswer: 3,
      explanation: 'A previous abdominoplasty divides the abdominal perforators and removes the lower abdominal tissue, making DIEP, SIEA, free TRAM and pedicled TRAM flaps unavailable. With moderate back fat and a refusal of implants, the extended LD flap can provide autologous volume and vascularised skin to replace irradiated tissue. Alternative thigh or buttock free flaps exist, but among the options given the extended LD is the most appropriate.',
    },
    {
      id: 'q11',
      question: 'A 41-year-old woman has a 2 cm cancer in the lower inner quadrant of a large, ptotic breast. Radiotherapy is available and she wishes to conserve her breast. The breast surgeon estimates that about 25 percent of the volume will need excision. Which approach is most appropriate?',
      options: [
        'Wide local excision with simple skin closure',
        'Mastectomy with immediate implant reconstruction',
        'Therapeutic mammoplasty with contralateral symmetrising reduction',
        'Latissimus dorsi miniflap to fill the defect',
        'Wide local excision followed by delayed fat grafting after radiotherapy',
      ],
      correctAnswer: 2,
      explanation: 'A large ptotic breast with a lower pole tumour and about a quarter of the volume excised is ideal for a level II volume displacement technique such as a Wise-pattern therapeutic mammoplasty, with contralateral reduction for symmetry. Simple closure risks a significant deformity. Mastectomy is unnecessary when conservation is possible. An LD miniflap is a volume replacement technique better suited to small breasts with insufficient tissue. Delayed correction after radiotherapy is harder than immediate oncoplastic surgery.',
    },
    {
      id: 'q12',
      question: 'During oncoplastic breast-conserving surgery with extensive glandular rearrangement, which step is most important to ensure safe adjuvant treatment?',
      options: [
        'Placing surgical clips in the tumour bed before rearrangement',
        'Placing a closed suction drain in the cavity',
        'Performing the contralateral reduction at the same sitting',
        'Using absorbable sutures for glandular flaps',
        'Infiltrating the cavity with local anaesthetic',
      ],
      correctAnswer: 0,
      explanation: 'After rearrangement the original tumour bed is no longer under the scar, so surgical clips placed before reshaping allow accurate targeting of the radiotherapy boost and any re-excision. Drains, contralateral symmetrisation timing, suture choice and local anaesthetic infiltration may all be reasonable, but none affects the accuracy of adjuvant treatment. Failure to clip the bed is a recognised oncological error in oncoplastic surgery.',
    },
    {
      id: 'q13',
      question: 'A Nigerian teaching hospital has no operating microscope and no microsurgeon. A 45-year-old woman with ample abdominal tissue, who stopped smoking a year ago, requests delayed reconstruction after radiotherapy and cannot afford implants. Which option is most appropriate?',
      options: [
        'Free DIEP flap performed by a visiting general surgeon',
        'Tissue expander placed under the irradiated skin',
        'Direct-to-implant reconstruction with acellular dermal matrix',
        'Unipedicled TRAM flap based on the contralateral superior epigastric vessels',
        'Serial fat grafting alone',
      ],
      correctAnswer: 3,
      explanation: 'The pedicled TRAM flap brings abundant vascularised abdominal tissue to an irradiated chest without microsurgery or devices, matching both her anatomy and the resources available. A free DIEP needs a microsurgical team and monitoring. Expanders and implants under irradiated skin have high failure rates and she cannot afford them. Fat grafting alone rarely achieves a full mound in an irradiated chest without many sessions and specialised expansion devices.',
    },
    {
      id: 'q14',
      question: 'A patient asks whether reconstruction at the time of mastectomy will make it harder to detect a recurrence of her cancer. Which statement is most accurate?',
      options: [
        'Recurrence is usually deep to the reconstruction and detected only by MRI',
        'Most local recurrences after mastectomy are in the skin or subcutaneous tissue and remain clinically detectable',
        'Autologous flaps hide recurrence, but implants do not',
        'Reconstruction increases the rate of local recurrence',
        'Reconstruction must be delayed for 5 years to allow surveillance',
      ],
      correctAnswer: 1,
      explanation: 'Most local recurrences after mastectomy arise in the skin and subcutaneous tissue superficial to an implant or flap and are detected clinically, and there is no good evidence that reconstruction increases recurrence or delays its detection. Recurrence deep to the reconstruction is uncommon. Neither autologous nor implant reconstruction has been shown to hide recurrence. A mandatory 5-year delay has no basis and denies women the benefits of reconstruction.',
    },
    {
      id: 'q15',
      question: 'During a DIEP flap harvest, which structure should be deliberately preserved for use if venous congestion develops after transfer?',
      options: [
        'The inferior epigastric lymphatics',
        'The intercostal motor nerves',
        'The superficial inferior epigastric artery',
        'The umbilical stalk',
        'The superficial inferior epigastric vein',
      ],
      correctAnswer: 4,
      explanation: 'The superficial inferior epigastric vein drains the superficial system of the lower abdominal flap; a length is preserved so that it can be anastomosed to a second recipient vein if the flap becomes congested. Intercostal motor nerves are preserved to protect rectus function, not flap drainage. The superficial inferior epigastric artery is the basis of the SIEA flap but does not relieve congestion. The umbilical stalk and lymphatics have no role in salvaging venous outflow.',
    },
    {
      id: 'q16',
      question: 'Three weeks after prepectoral direct-to-implant reconstruction with acellular dermal matrix, a woman has fever of 38.9 °C, a hot tender red breast, and a periprosthetic collection on ultrasound. She has not responded to 48 hours of intravenous antibiotics. What is the most appropriate management?',
      options: [
        'Continue the same antibiotics for another week',
        'Diagnose red breast syndrome and observe',
        'Aspirate the fluid and continue oral antibiotics at home',
        'Change to oral antibiotics and expedite chemotherapy',
        'Return to theatre for washout, with implant removal if salvage is not feasible',
      ],
      correctAnswer: 4,
      explanation: 'A febrile patient with a periprosthetic collection unresponsive to intravenous antibiotics has an established implant infection requiring operative washout, with explantation if salvage is not appropriate, and delayed reconstruction later. Red breast syndrome is a sterile reaction without fever or collection. Continuing or narrowing antibiotics, or aspiration alone, risks sepsis and prolonged delay to adjuvant therapy. Chemotherapy should not start in the presence of uncontrolled infection.',
    },
    {
      id: 'q17',
      question: 'Which statement correctly contrasts the blood supply of the pedicled TRAM flap with that of the free DIEP flap?',
      options: [
        'Both flaps are perfused by the superficial inferior epigastric artery',
        'The pedicled TRAM relies on the superior epigastric system through choke vessels, while the DIEP uses the dominant deep inferior epigastric system',
        'The pedicled TRAM is based on the deep inferior epigastric artery and the DIEP on the superior epigastric artery',
        'Both are based on the internal mammary artery after transfer and are therefore equally perfused',
        'The DIEP is perfused by intercostal perforators preserved during harvest',
      ],
      correctAnswer: 1,
      explanation: 'The lower abdominal skin is dominantly supplied by the deep inferior epigastric system. The pedicled TRAM is carried on the superior epigastric vessels and perfuses the lower abdomen through choke vessels, which explains its higher fat necrosis and partial loss rates. The DIEP is harvested on the deep inferior epigastric perforators and anastomosed to recipient vessels. The superficial inferior epigastric artery supplies the SIEA flap. Intercostal nerves, not vessels, are preserved during DIEP harvest.',
    },
    {
      id: 'q18',
      question: 'A 35-year-old woman with early breast cancer is about to undergo skin-sparing mastectomy and wants a breast mound. Nodal status will be known only from final pathology, so radiotherapy may or may not be required. Which strategy best preserves her options?',
      options: [
        'Delayed-immediate reconstruction with an expander, then definitive reconstruction once the need for radiotherapy is known',
        'Immediate free DIEP flap regardless of the pathology',
        'Mastectomy with flat closure and no further plans',
        'Immediate permanent implant with acellular dermal matrix',
        'Pedicled TRAM flap at the time of mastectomy',
      ],
      correctAnswer: 0,
      explanation: 'When the need for radiotherapy is uncertain, a delayed-immediate approach preserves the skin envelope and inframammary fold with an expander, which can be deflated for radiotherapy if needed, and definitive reconstruction follows once the oncological picture is clear. An immediate flap risks radiation injury if PMRT proves necessary. A permanent implant fares worst with radiotherapy. Flat closure is legitimate only if she chooses it, and should not be imposed.',
    },
    {
      id: 'q19',
      question: 'A 24-year-old woman has a hypoplastic right breast, absent sternocostal head of the right pectoralis major and a short right anterior axillary fold. Her left breast is normal. What is the diagnosis?',
      options: [
        'Tuberous breast deformity',
        'Juvenile breast hypertrophy',
        'Poland syndrome',
        'Iatrogenic breast bud injury',
        'Amastia',
      ],
      correctAnswer: 2,
      explanation: 'Absence of the sternocostal head of pectoralis major with ipsilateral breast hypoplasia and a deficient anterior axillary fold is Poland syndrome, often associated with hand anomalies. Tuberous breast has a constricted base and herniated areola but a normal pectoralis. Juvenile hypertrophy causes enlargement, not hypoplasia. Iatrogenic bud injury follows a chest drain or incision and does not affect the pectoralis. Amastia is complete absence of the breast and nipple.',
    },
    {
      id: 'q20',
      question: 'An obese 50-year-old woman (BMI 36) who smokes 15 cigarettes a day requests immediate reconstruction at mastectomy for early breast cancer. Which advice is most appropriate?',
      options: [
        'Proceed with immediate bilateral pedicled TRAM flaps',
        'Proceed with immediate direct-to-implant reconstruction',
        'Refuse reconstruction permanently',
        'Advise smoking cessation and weight reduction, with delayed reconstruction once risk factors are optimised',
        'Proceed with immediate nipple-sparing mastectomy',
      ],
      correctAnswer: 3,
      explanation: 'Active smoking and obesity sharply increase mastectomy flap necrosis, infection, implant loss and flap complications, and a complication could delay adjuvant treatment. The safest plan is to proceed with the cancer operation, support smoking cessation and weight loss, and offer delayed reconstruction. Pedicled TRAM flaps in a smoker have high partial loss and fat necrosis rates. Immediate implants and nipple-sparing mastectomy carry high ischaemic risks here. Permanent refusal is not justified.',
    },
    {
      id: 'q21',
      question: 'A firm 2 cm nodule develops in a DIEP flap reconstruction 8 months after surgery in a woman treated for invasive ductal carcinoma. Ultrasound features are indeterminate. What is the most appropriate next step?',
      options: [
        'Reassure her that it is fat necrosis',
        'Excise the whole flap',
        'Start empirical antibiotics',
        'Arrange image-guided core biopsy',
        'Fat graft the area to soften it',
      ],
      correctAnswer: 3,
      explanation: 'Fat necrosis is the commonest cause of a firm nodule in an autologous reconstruction, but it can mimic recurrence; when imaging is indeterminate, tissue diagnosis by image-guided core biopsy is required. Reassurance without diagnosis risks missing recurrence. Excising the whole flap is disproportionate. Antibiotics have no role without infection. Fat grafting over an undiagnosed mass would confuse future assessment and delay diagnosis.',
    },
    {
      id: 'q22',
      question: 'Which recipient vessels are most commonly used for free abdominal flap breast reconstruction, and what is a recognised disadvantage of using them?',
      options: [
        'Thoracodorsal vessels; they are never scarred by axillary surgery',
        'Lateral thoracic vessels; they lateralise the flap',
        'Thoracoacromial vessels; they are too large to match the flap pedicle',
        'Circumflex scapular vessels; they need the patient to be prone',
        'Internal mammary vessels; the vein may be small or thin, especially on the left',
      ],
      correctAnswer: 4,
      explanation: 'The internal mammary vessels are the most commonly used recipients because their central position allows medial fill, flow is good and they are unaffected by axillary surgery. Disadvantages include costal cartilage removal or intercostal dissection, a sometimes small or thin vein particularly on the left, and loss of a coronary bypass conduit. Thoracodorsal vessels are often scarred after axillary clearance and lateralise the flap. The other vessels are not standard first-choice recipients.',
    },
    {
      id: 'q23',
      question: 'Three months after a skate flap nipple reconstruction over a well-healed autologous reconstruction, the patient is unhappy that her new nipple has flattened. What explains this and how should it be prevented at future operations?',
      options: [
        'Infection of the flap; give prophylactic antibiotics',
        'Excessive tattoo pigment; tattoo before flap elevation',
        'Expected loss of projection with time; make the reconstructed nipple larger than the opposite side',
        'Rejection of the flap; use a skin graft from the groin',
        'Lymphoedema of the flap; apply compression',
      ],
      correctAnswer: 2,
      explanation: 'All local nipple flaps lose a substantial proportion of their projection over time as the tissue contracts and flattens, so the reconstructed nipple is made larger than the contralateral nipple, often by about a quarter to a half, and may be augmented with cartilage, matrix or fat. Infection would cause necrosis rather than gradual flattening. Tattooing affects colour, not projection. Autologous tissue does not reject. Lymphoedema would enlarge rather than flatten the nipple.',
    },
    {
      id: 'q24',
      question: 'When monitoring a free flap in a woman with darkly pigmented skin, which combination of signs is most reliable for detecting arterial insufficiency?',
      options: [
        'A cool, soft flap with slow or absent capillary refill, minimal pinprick bleeding and loss of arterial Doppler signal',
        'A warm, tense flap with brisk capillary refill and dark pinprick bleeding',
        'Change of skin colour alone',
        'Increased drain output alone',
        'Patient-reported pain at the flap site',
      ],
      correctAnswer: 0,
      explanation: 'Arterial insufficiency produces a cool, soft or flat flap with slow or absent refill, little bleeding on pinprick and loss of the arterial Doppler signal; in pigmented skin these signs are more reliable than colour. A warm, tense flap with brisk refill and dark bleeding indicates venous congestion. Colour change alone is easily missed in dark skin. Drain output and pain are nonspecific and may reflect haematoma or normal postoperative changes.',
    },
    {
      id: 'q25',
      question: 'A 39-year-old woman with a small left breast has a lateral quadrant cancer. She wishes to conserve the breast. Excision of about 30 percent of the breast volume is planned and there is too little remaining tissue for rearrangement. Which reconstruction is most appropriate?',
      options: [
        'Wise-pattern therapeutic mammoplasty',
        'Lateral intercostal artery perforator flap or latissimus dorsi miniflap',
        'Simple glandular advancement',
        'Round block mammoplasty',
        'Immediate contralateral augmentation only',
      ],
      correctAnswer: 1,
      explanation: 'A large lateral defect in a small breast lacks the tissue for volume displacement, so volume replacement is needed. A LICAP flap from the lateral chest wall, or an LD miniflap, fills lateral and central defects well. Wise-pattern and round block mammoplasties are displacement techniques that suit larger breasts. Simple glandular advancement suits excisions of less than about 20 percent. Contralateral augmentation does not address the ipsilateral defect.',
    },
  ],
};

export default article;
