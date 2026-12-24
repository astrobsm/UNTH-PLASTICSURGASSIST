import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Principles of Radiotherapy in Surgery: Radiobiology, Integration and Surgical Consequences`,

  overview: `Radiotherapy is the treatment of disease, almost always cancer, with ionising radiation. Together with surgery and systemic therapy it forms one of the three pillars of cancer treatment, and it is the pillar surgeons most often understand least. That is a problem, because the surgeon is usually the first specialist to see the patient, decides whether an operation is done before or after radiation, leaves the tumour bed in a state that the radiation oncologist must then treat, and is the one who later operates through irradiated tissue that heals badly, leaks and breaks down.

Analyses of evidence-based indications suggest that roughly half of all patients with cancer would benefit from radiotherapy at some point in their illness, either as part of curative treatment or for palliation. In high-income countries most of those patients receive it. In sub-Saharan Africa, including Nigeria, a large proportion do not, because megavoltage machines, physicists and radiation oncologists are scarce and treatment queues are long. The Lancet Oncology Commission on global access to radiotherapy (2015) described this gap as one of the largest inequities in cancer care. For the Nigerian surgeon this has direct consequences: it changes which operation is safest to offer (for example mastectomy rather than breast conservation when post-operative radiotherapy cannot be guaranteed), and it means that referrals must be made early and deliberately.

This lecture is written for students on the Surgery 2 posting, house officers and junior residents preparing for the WACS and NPMCN Part I examinations. It starts with definitions and the essential physics, then the radiobiology that explains why radiation is given in small daily fractions, and how dose is compared between schedules. It then follows the patient through the radiotherapy pathway, from multidisciplinary decision and simulation to delivery, and covers brachytherapy, intra-operative radiotherapy and radionuclide therapy. The central part of the lecture is the integration of radiotherapy with surgery: neoadjuvant, adjuvant, definitive and palliative roles, and how the evidence applies to breast, rectal, oesophageal, head and neck, soft-tissue sarcoma, skin and thyroid disease. The final sections deal with toxicity and normal-tissue tolerance, operating in an irradiated field, emergency and palliative radiotherapy, special groups (children, the elderly, pregnancy), radiation protection, and practice in a resource-limited setting. Doses and fractionation schedules quoted are widely used examples; actual prescriptions are the responsibility of the radiation oncologist and vary between guidelines and centres.`,

  learningObjectives: [
    `Define radiotherapy, the gray and the sievert, and distinguish curative, neoadjuvant, adjuvant, definitive, concurrent chemoradiotherapy and palliative intent`,
    `Explain the physical basis of photon, electron and proton beams, including skin sparing, depth dose and the Bragg peak, and compare cobalt-60 with a linear accelerator`,
    `Describe the radiobiology of radiation injury (direct and indirect action, the 5 Rs, the oxygen effect and the linear-quadratic model) and use BED and EQD2 to compare schedules`,
    `Outline the radiotherapy pathway, including target volumes (GTV, CTV, PTV), organs at risk, and the information the surgeon must provide for planning`,
    `Choose appropriately between pre-operative and post-operative radiotherapy for rectal cancer, soft-tissue sarcoma, breast cancer, oesophageal cancer and head and neck cancer, citing the landmark trials`,
    `Recognise, grade and manage acute and late radiation toxicities, and know the approximate tolerance doses of key organs at risk`,
    `Plan safe surgery in an irradiated field, including timing, incision placement, the use of vascularised non-irradiated flaps and the prevention of osteoradionecrosis`,
    `Apply radiotherapy principles to emergencies (spinal cord compression, superior vena cava obstruction, haemorrhage) and to special groups and resource-limited practice in Nigeria`,
  ],

  sections: [
    {
      title: `Definitions, History and the Role of Radiotherapy`,
      content: `Radiotherapy (radiation therapy, radiation oncology) uses ionising radiation, energy high enough to eject electrons from atoms, to kill or sterilise cells. It is a **local and locoregional** treatment: like surgery, and unlike chemotherapy, it acts only where the radiation is aimed. A tumour cell is considered killed by radiation when it has lost its capacity for unlimited division (**reproductive or clonogenic death**), even if it survives as an intact cell for some days. This is why tumours often continue to shrink for weeks or months after treatment ends, and why the response should not be judged too early.`,
      subsections: [
        {
          title: `Units and terminology`,
          content: `- **Gray (Gy)**: the unit of absorbed dose, one joule of energy absorbed per kilogram of tissue. One gray equals 100 rad (the old unit) and 1 centigray (cGy) equals 1 rad.
- **Sievert (Sv)**: the unit of equivalent and effective dose used in radiation protection; it weights absorbed dose for radiation type and tissue sensitivity. Treatment doses are prescribed in Gy; occupational and diagnostic doses are expressed in millisieverts (mSv).
- **Fraction**: a single treatment. A prescription states total dose, number of fractions and overall time, for example 50 Gy in 25 fractions over 5 weeks.
- **Teletherapy (external beam radiotherapy, EBRT)**: the source is at a distance from the patient, usually a linear accelerator or a cobalt-60 unit.
- **Brachytherapy**: a sealed radioactive source is placed inside or against the tumour.
- **Unsealed source (radionuclide) therapy**: a radioactive drug is swallowed or injected, for example radioiodine for thyroid cancer.
- **Radiosensitiser**: a drug that increases the effect of radiation, for example cisplatin, 5-fluorouracil or capecitabine given concurrently.`
        },
        {
          title: `Intent of treatment`,
          content: `| Intent | Meaning | Surgical examples |
|---|---|---|
| Radical or definitive | Radiotherapy (often with chemotherapy) is the main curative treatment, avoiding surgery | Early laryngeal cancer, anal canal squamous cancer, cervical cancer, prostate cancer |
| Neoadjuvant (pre-operative) | Given before surgery to shrink the tumour, sterilise margins or allow organ preservation | Locally advanced rectal cancer, oesophageal cancer, extremity soft-tissue sarcoma |
| Adjuvant (post-operative) | Given after resection to reduce local recurrence from residual microscopic disease | Breast after conservation, high-risk head and neck cancer, sarcoma with close margins |
| Concurrent chemoradiotherapy | Radiation and a radiosensitising drug given together | Anal cancer, head and neck cancer, rectal and oesophageal cancer |
| Palliative | Relief of symptoms with short, low-toxicity courses; cure not expected | Bone pain, spinal cord compression, bleeding tumours, superior vena cava obstruction |
| Benign disease | Low doses for non-malignant conditions | Keloid prevention after excision, heterotopic ossification prophylaxis, Graves ophthalmopathy |

The intent matters more than the technique. A radical course accepts some late toxicity in exchange for cure; a palliative course must not cause more suffering than the disease it treats, so it is short and its dose is modest.`
        },
        {
          title: `A brief history`,
          content: `Roentgen described X-rays in 1895, Becquerel discovered natural radioactivity in 1896, and the Curies isolated radium in 1898. Within a few years X-rays and radium were being used to treat skin cancers. The early pioneers learned, often at the cost of their own skin and lives, that large single doses caused severe burns and that splitting the dose into many smaller daily treatments (**fractionation**) could sterilise a tumour while allowing the skin to recover; the classic demonstrations were the ram testis experiments in Paris in the 1920s. Megavoltage cobalt-60 units became widespread after the 1950s, linear accelerators then replaced most of them in high-income countries, and the last three decades have brought CT-based planning, intensity modulation, on-board imaging and stereotactic treatment. The principles taught here, however, were laid down by the early radiobiologists and remain unchanged.`
        }
      ]
    },
    {
      title: `Epidemiology and Access to Radiotherapy`,
      content: `Two numbers frame the subject. First, modelling of evidence-based indications (Delaney and colleagues, 2005) estimated that about 52% of patients with cancer have an indication for radiotherapy at least once during their illness. Second, radiotherapy is often quoted as contributing to roughly 40% of cancer cures, alone or combined with surgery. These are estimates from high-income health systems and should be quoted as approximations, but they show that radiotherapy is not a minor adjunct.

Access is grossly unequal. The Lancet Oncology Commission (Atun and colleagues, 2015) and the International Atomic Energy Agency (IAEA) Directory of Radiotherapy Centres (DIRAC) both document that many low-income countries have no radiotherapy at all, and that most of sub-Saharan Africa has far fewer machines than its population needs. Nigeria, with over 200 million people, has a small number of radiotherapy centres, mostly in tertiary teaching hospitals, and these have historically suffered prolonged machine downtime, long waiting lists and out-of-pocket costs that many patients cannot meet. Exact machine counts change year to year and should be checked in DIRAC rather than quoted from memory.`,
      subsections: [
        {
          title: `Why this matters to the surgeon`,
          content: `- **Late presentation**: in Nigeria most patients with breast, head and neck, rectal and cervical cancer present with locally advanced disease, which is exactly the stage where radiotherapy is most needed.
- **Choice of operation**: breast-conserving surgery is only an oncologically sound alternative to mastectomy when whole-breast radiotherapy follows it. If the patient cannot realistically complete radiotherapy, mastectomy may be the safer operation.
- **Waiting times**: a delay of many weeks between surgery and adjuvant radiotherapy is associated with more local recurrence in several tumour types. The surgeon should refer at the time of the decision to operate, not when the wound has healed.
- **Palliation**: where curative treatment is impossible, single-fraction palliative radiotherapy can relieve bone pain or bleeding with one visit, which matters when patients travel long distances.
- **Benign disease**: post-excision radiotherapy for keloids, common in African patients, is a frequent request from plastic surgeons, and requires coordination so that radiation starts within a day or two of surgery.`
        },
        {
          title: `Global cancer burden in brief`,
          content: `GLOBOCAN estimates published by the International Agency for Research on Cancer show that breast and cervical cancer are the commonest cancers in Nigerian women, and prostate cancer the commonest in men, with liver and colorectal cancers also important. Each of these has a major radiotherapy indication. Childhood cancers such as Wilms tumour, rhabdomyosarcoma and Burkitt lymphoma (in which radiotherapy now has little role) are common paediatric surgical problems in Nigeria. The surgeon should therefore expect to work with radiation oncologists in most of the cancers seen on a general surgical, breast, colorectal or head and neck service.`
        }
      ]
    },
    {
      title: `Physics Essentials for the Surgeon`,
      content: `Surgeons do not plan radiotherapy, but they need enough physics to understand why the skin is spared, why some tumours are treated with electrons, why a scar may need bolus, and why protons are attractive for children.`,
      subsections: [
        {
          title: `Types of radiation used`,
          content: `| Radiation | Nature | Depth behaviour | Typical use |
|---|---|---|---|
| Megavoltage photons (X-rays from a linear accelerator, gamma rays from cobalt-60) | Uncharged electromagnetic energy | Dose builds up below the skin to a maximum, then falls off slowly with depth; exits the patient | Most deep-seated tumours |
| Kilovoltage (orthovoltage, superficial) X-rays | Low-energy photons | Maximum dose at the skin surface; falls quickly | Skin cancers, keloids in some centres |
| Electrons | Charged particles from a linear accelerator | Near-uniform dose to a set depth, then a sharp fall; little exit dose | Skin, chest wall, scar boosts, superficial nodes |
| Protons and heavier ions | Charged heavy particles | Low entrance dose, a sharp peak of dose at a set depth (Bragg peak), almost no exit dose | Paediatric tumours, skull base, spinal tumours, re-irradiation |
| Gamma rays from sealed sources (iridium-192, iodine-125, caesium-137) | Photons | Very steep fall-off with distance (inverse square law) | Brachytherapy |
| Beta particles from radionuclides (iodine-131, lutetium-177) | Electrons emitted by decay | Range of millimetres in tissue | Thyroid cancer, neuroendocrine tumours |`
        },
        {
          title: `Skin sparing and build-up`,
          content: `A megavoltage photon beam sets electrons in motion as it enters tissue, and these electrons travel some distance before depositing their energy. The dose therefore rises from a relatively low value at the skin surface to a maximum a short distance below it (about 0.5 cm for cobalt-60, about 1.5 cm for a 6 MV beam and about 3 cm for a 15 MV beam). This **skin-sparing effect** explains why modern megavoltage treatment causes much less skin reaction than the old kilovoltage machines.

Skin sparing is sometimes not wanted. After mastectomy the skin flaps and scar can harbour tumour, and in a fungating tumour the disease is at the surface. A layer of tissue-equivalent material called **bolus** is placed on the skin to move the build-up region outward so that the skin receives full dose. The surgeon should know that a patient receiving chest wall radiotherapy with bolus will have a brisker skin reaction, which affects the timing of any delayed reconstruction.`
        },
        {
          title: `Cobalt-60 versus linear accelerator`,
          content: `| Feature | Cobalt-60 unit | Linear accelerator (LINAC) |
|---|---|---|
| Source | Radioactive cobalt-60, average photon energy about 1.25 MeV, half-life about 5.3 years | Electrons accelerated by microwaves and striking a target to produce X-rays; no radioactive source |
| Beam energies | One fixed energy | Several photon energies (for example 6 and 15 MV) plus a range of electron energies |
| Penumbra (blurring of field edge) | Wider, because the source has a physical size | Sharper |
| Modern techniques | Limited; IMRT and stereotactic treatment largely unavailable | IMRT, VMAT, image guidance, stereotactic treatment |
| Maintenance | Simple and robust; source must be replaced every few years and securely disposed of | Complex electronics, needs stable power, engineers and spare parts |
| Security | Radioactive source is a security and disposal concern | No source; switched off when not in use |

In resource-limited settings cobalt units remain valuable because they are robust and tolerant of unreliable power, but the global trend, supported by the IAEA, is towards linear accelerators.`
        },
        {
          title: `Inverse square law and electrons`,
          content: `The intensity of radiation from a point source falls with the square of the distance: doubling the distance reduces the dose rate to a quarter. This is the physical basis of brachytherapy (very high dose close to the source, rapid fall-off a few centimetres away) and of radiation protection (distance is a powerful shield).

Electron beams deliver a fairly uniform dose to a depth that depends on their energy, then fall off sharply. A rough rule is that the useful treatment depth in centimetres is about one third of the beam energy in MeV, so a 9 MeV beam treats to about 3 cm. Electrons are therefore ideal for superficial targets such as skin cancers, the post-mastectomy chest wall in thin patients, scar boosts and superficial nodes, while sparing deeper lung or brain.`
        }
      ]
    },
    {
      title: `Radiobiology and Fractionation`,
      content: `Radiation deposits energy along tracks of ionisation. The critical target is nuclear DNA. Damage to proteins, membranes and mitochondria occurs but is far less important for cell killing.

- **Direct action**: the radiation, or a secondary electron, ionises the DNA molecule itself. This dominates for densely ionising (high linear energy transfer, LET) radiation such as neutrons and heavy ions.
- **Indirect action**: the radiation ionises water, producing highly reactive free radicals, chiefly the hydroxyl radical, which diffuse a short distance and damage DNA. About two thirds of the DNA damage from X-rays is indirect.

Single-strand breaks are numerous and are repaired efficiently. **Double-strand breaks** are the lethal lesion. If unrepaired or misrepaired they produce chromosome aberrations such as dicentrics and rings, and the cell dies when it next attempts mitosis (**mitotic catastrophe**). Some cells, notably lymphocytes and some lymphomas, die by apoptosis within hours, which is why lymphocyte counts fall quickly after irradiation. Others enter permanent arrest (senescence). Double-strand breaks are repaired by non-homologous end joining throughout the cell cycle and by homologous recombination in S and G2 phases; tumours with defective repair, such as BRCA-mutated cancers, can be unusually sensitive.`,
      subsections: [
        {
          title: `Cell survival curves and the LQ model`,
          content: `When the surviving fraction of a cell population is plotted on a logarithmic scale against dose, the curve for X-rays has an initial shoulder followed by a steeper, curving portion. The **linear-quadratic (LQ) model** describes this: the log of cell kill has one component proportional to dose (alpha, representing lethal damage from a single track) and one proportional to the square of the dose (beta, representing interaction of two separate sublethal lesions).

The ratio **alpha/beta (α/β)**, expressed in Gy, is the dose at which the two components contribute equally. It describes how sensitive a tissue is to the size of each fraction.

| Tissue type | Typical α/β | Sensitivity to fraction size | Examples |
|---|---|---|---|
| Early-responding normal tissues and most tumours | About 10 Gy | Relatively insensitive to fraction size | Skin epidermis, mucosa, bowel epithelium, bone marrow, squamous carcinomas |
| Late-responding normal tissues | About 2–4 Gy | Very sensitive to fraction size; large fractions cause more late damage | Spinal cord, kidney, lung, connective tissue, bowel wall fibrosis |
| Some slowly growing tumours | Low, about 1.5–4 Gy | Behave like late tissues; may benefit from hypofractionation | Prostate cancer, breast cancer (estimated about 3–4 Gy), some sarcomas and melanoma |

The practical consequence is the central principle of fractionation: giving many small fractions spares late-responding normal tissues more than it spares a tumour with a high α/β, widening the therapeutic window. Where the tumour itself has a low α/β, larger fractions lose this advantage and can be used safely, which is the basis of modern hypofractionated breast and prostate schedules.`
        },
        {
          title: `The 5 Rs of radiobiology`,
          content: `Classically there were four Rs; a fifth, intrinsic radiosensitivity, is now usually added.

1. **Repair** of sublethal damage occurs within hours between fractions. Normal tissues with a low α/β repair particularly well, so fractionation spares them. Fractions given on the same day should be separated by at least about 6 hours to allow repair.
2. **Redistribution (reassortment)**: cells are most sensitive in the G2 and M phases and most resistant in late S phase. A fraction kills preferentially the sensitive cells; survivors then move on through the cycle into sensitive phases before the next fraction.
3. **Repopulation**: surviving tumour clonogens divide during treatment, and in many squamous carcinomas this accelerates after about 3–4 weeks of treatment. Prolonging overall treatment time, for example by unplanned gaps, therefore reduces local control. Repopulation of normal mucosa and skin is also what allows acute reactions to heal.
4. **Reoxygenation**: tumours contain hypoxic, radioresistant cells. As well-oxygenated cells are killed, the tumour shrinks, oxygen consumption falls and previously hypoxic cells become oxygenated and sensitive before the next fraction.
5. **Radiosensitivity (intrinsic)**: tumours differ inherently in how easily their cells are killed, as set out in the table below.`
        },
        {
          title: `The oxygen effect`,
          content: `Oxygen "fixes" radiation damage: the free radical damage to DNA becomes permanent when it reacts with molecular oxygen, whereas in hypoxia it can be chemically restored. The **oxygen enhancement ratio (OER)**, the dose needed to produce a given effect in hypoxic cells divided by the dose needed in well-oxygenated cells, is about 2.5–3 for X-rays. In other words, fully hypoxic cells need roughly three times the dose. High-LET radiation (neutrons, heavy ions) has a much lower OER because its damage is mostly direct.

Clinical consequences for surgeons and physicians:

- **Anaemia** worsens tumour hypoxia; in head and neck and cervical cancer low haemoglobin during radiotherapy is associated with poorer local control. Many centres aim to keep haemoglobin above about 10–12 g/dL, although transfusion targets differ between guidelines and erythropoietin is not recommended for this purpose.
- **Smoking** during radiotherapy raises carboxyhaemoglobin and worsens outcomes and toxicity; patients should be helped to stop.
- **Post-operative tumour beds** are scarred and relatively hypoxic, one reason why post-operative radiotherapy needs higher doses than pre-operative radiotherapy for the same tumour (for example in soft-tissue sarcoma).`
        },
        {
          title: `Intrinsic radiosensitivity of tumours`,
          content: `| Radiosensitivity | Tumours | Clinical implication |
|---|---|---|
| Very high | Lymphomas, seminoma, myeloma and plasmacytoma, small cell lung cancer, Wilms tumour, neuroblastoma | Modest doses (often 20–40 Gy) control disease; rapid symptom relief in emergencies |
| Moderate | Squamous cell carcinomas (skin, head and neck, cervix, anus, oesophagus), adenocarcinomas of breast and rectum, basal cell carcinoma | Curative doses of about 60–70 Gy for gross disease, about 45–60 Gy for microscopic disease |
| Relatively resistant | Melanoma, renal cell carcinoma, soft-tissue and bone sarcomas, glioblastoma | High doses needed; often used adjuvantly or with stereotactic techniques; palliation still worthwhile |

Radioresistance is relative, not absolute. Painful bone metastases from renal cell carcinoma or melanoma still respond to palliative radiotherapy, and stereotactic high-dose treatment can control so-called resistant metastases.`
        },
        {
          title: `Radiosensitivity of normal tissues`,
          content: `The law of Bergonie and Tribondeau (1906) stated that tissues are more radiosensitive when their cells divide frequently and are less differentiated. This explains the pattern of **acute** reactions: bone marrow, lymphoid tissue, gonads, small bowel crypts, skin basal layer and oral mucosa react quickly. It does not explain **late** reactions, which arise in slowly dividing tissues such as the spinal cord, kidney, lung, liver and connective tissue through damage to vasculature, parenchymal stem cells and fibroblasts, and through chronic cytokine signalling (for example transforming growth factor beta driving fibrosis).

The distinction is fundamental: acute reactions are usually temporary and heal, whereas late reactions are progressive and largely irreversible, and it is late reactions that limit the total dose that can be given.`
        },
        {
          title: `Fractionation schedules`,
          content: `Conventional fractionation uses 1.8–2 Gy per fraction, one fraction a day, five days a week. A radical course for gross squamous carcinoma is typically 66–70 Gy in 33–35 fractions over about 6.5–7 weeks; post-operative courses for microscopic disease are typically 50–60 Gy. Departures from conventional fractionation are summarised below.

| Schedule | Principle | Examples |
|---|---|---|
| Hyperfractionation | Smaller fractions (about 1.1–1.2 Gy) twice daily to a higher total dose; spares late tissues | Some head and neck protocols |
| Accelerated fractionation | Same or similar total dose in a shorter overall time to beat repopulation | Six fractions a week in head and neck cancer; twice-daily treatment in small cell lung cancer |
| Moderate hypofractionation | Fewer, larger fractions (about 2.5–3 Gy) | Whole breast 40 Gy in 15 fractions over 3 weeks; prostate 60 Gy in 20 fractions |
| Ultra-hypofractionation | Five or fewer large fractions | Whole breast 26 Gy in 5 fractions over 1 week; short-course rectal 25 Gy in 5 fractions |
| Stereotactic ablative radiotherapy (SABR or SBRT) | Very large fractions (for example 10–20 Gy) to small volumes with steep dose fall-off | Early lung cancer in unfit patients, oligometastases in lung, liver, spine |
| Single-fraction palliation | One fraction | 8 Gy for painful bone metastases |`
        },
        {
          title: `BED and EQD2`,
          content: `Because a gray given in large fractions is not biologically the same as a gray given in small ones, schedules are compared using the LQ model.

- **Biologically effective dose (BED)** = n × d × (1 + d ÷ (α/β)), where n is the number of fractions and d is the dose per fraction.
- **Equivalent dose in 2 Gy fractions (EQD2)** = BED ÷ (1 + 2 ÷ (α/β)). It converts any schedule into the total dose that would have the same effect if given in conventional 2 Gy fractions.

**Worked example one: short-course rectal radiotherapy, 25 Gy in 5 fractions of 5 Gy.**
- For tumour (α/β 10): BED = 25 × (1 + 0.5) = 37.5 Gy, giving an EQD2 of 37.5 ÷ 1.2, about 31 Gy.
- For late-responding tissue (α/β 3): BED = 25 × (1 + 5/3), about 67 Gy, giving an EQD2 of about 40 Gy.

The same physical dose of 25 Gy therefore behaves like about 31 Gy for the tumour but about 40 Gy for late tissues: large fractions cost proportionally more late toxicity. This is why short-course schedules are used where the late tissues at risk are acceptable and why surgery follows quickly, before acute reactions peak, or after a long delay.

**Worked example two: whole-breast 40 Gy in 15 fractions (2.67 Gy each), α/β 3.**
- BED = 40 × (1 + 2.67/3), about 75.6 Gy, giving an EQD2 of 75.6 ÷ 1.67, about 45 Gy.

The UK START trials showed that 40 Gy in 15 fractions was at least as effective and safe as the older 50 Gy in 25 fractions, and the FAST-Forward trial (2020) showed that 26 Gy in 5 fractions over one week was non-inferior for local control at five years with similar normal-tissue effects. Hypofractionation is particularly valuable in Nigeria, where it reduces machine time, travel and cost.`
        },
        {
          title: `Overall treatment time and gaps`,
          content: `For rapidly proliferating tumours such as head and neck and cervical squamous carcinomas, prolonging overall treatment time allows accelerated repopulation, and each extra day of prolongation is associated with a measurable loss of local control. Unplanned gaps (machine breakdown, public holidays, transport failure, admission for a surgical complication) should therefore be avoided or compensated, for example by treating twice on one day with at least a 6-hour interval or by treating at weekends.

For the surgeon this has two practical messages. Avoid scheduling elective procedures that will interrupt a radical course if they can wait, and when a patient on radiotherapy is admitted under surgery, tell the radiotherapy department at once so that the gap can be managed.`
        }
      ]
    },
    {
      title: `The Radiotherapy Pathway`,
      content: `Every radiotherapy course follows a sequence of steps, and errors at the early steps cannot be corrected by sophisticated delivery later.`,
      subsections: [
        {
          title: `Step-by-step pathway`,
          content: `1. **Multidisciplinary team (MDT) decision**: surgeon, radiation oncologist, medical oncologist, radiologist and pathologist agree the intent, sequence and modality based on stage, histology and patient fitness.
2. **Consultation and consent**: the radiation oncologist explains the benefits, acute and late effects, and the number of visits. Performance status, comorbidities, pregnancy status, implanted devices and previous radiotherapy are recorded.
3. **Simulation and immobilisation**: the patient is positioned reproducibly (thermoplastic masks for head and neck, breast boards, vacuum bags, knee and foot supports) and a planning CT scan is performed in the treatment position, with small skin tattoos as reference marks.
4. **Target and organ delineation**: tumour volumes and organs at risk are contoured on the planning CT, using diagnostic MRI, PET and surgical and pathology findings.
5. **Treatment planning**: physicists and dosimetrists design beams to cover the target and respect organ-at-risk limits; the radiation oncologist approves the plan.
6. **Quality assurance**: the plan and machine output are checked independently before the first fraction.
7. **Treatment delivery with verification**: images are taken on the machine (portal images or cone-beam CT) to confirm position.
8. **On-treatment review**: weekly review of toxicity, weight, blood counts if on chemotherapy, and nutrition.
9. **Follow-up**: assessment of response, late effects and recurrence, coordinated with the surgical team.`
        },
        {
          title: `Target volumes (ICRU concepts)`,
          content: `The International Commission on Radiation Units and Measurements (ICRU, reports 50, 62 and 83) defines the volumes used worldwide.

| Volume | Definition | Comment |
|---|---|---|
| GTV (gross tumour volume) | Visible or palpable tumour on examination and imaging | Absent after complete resection |
| CTV (clinical target volume) | GTV plus a margin for microscopic spread, or the tumour bed and nodal regions at risk | A biological concept; the surgeon's description of the operation defines it after surgery |
| ITV (internal target volume) | CTV plus a margin for internal movement, for example breathing | Used for lung and upper abdominal tumours |
| PTV (planning target volume) | CTV or ITV plus a margin for set-up uncertainty | A geometric concept; ensures the CTV gets the dose each day |
| OAR (organs at risk) | Normal structures whose tolerance may limit dose | For example spinal cord, rectum, bladder, lungs, heart, parotids |
| PRV (planning organ-at-risk volume) | OAR plus a safety margin | Used for serial organs such as the cord |

Margins are larger with older techniques and less image guidance, which is one reason older equipment causes more toxicity.`
        },
        {
          title: `What the surgeon must provide`,
          content: `After surgery, the radiation oncologist cannot see the tumour; the target is defined almost entirely from the surgeon's and pathologist's records. Good practice includes:

- A clear **operation note** describing the tumour location, its relation to named structures, any spillage or tumour breach, the extent of node dissection, areas of concern and the reconstruction used.
- **Surgical clips** (titanium) to mark the tumour bed, for example at the walls of a breast lumpectomy cavity, especially after oncoplastic rearrangement where the cavity moves, and at the margins of a retroperitoneal sarcoma bed or at sites of close margin.
- An **orientated specimen** so the pathologist can report which margin is close or involved.
- A pathology report with tumour size, grade, margins (in millimetres), lymphovascular invasion, nodal count and extranodal extension.
- Timely referral, ideally from the MDT before surgery, so that simulation can be scheduled once the wound has healed.`
        },
        {
          title: `Performance status`,
          content: `Fitness for radiotherapy, and its intent, depends heavily on performance status. The ECOG (WHO) scale is used worldwide.

| ECOG grade | Description |
|---|---|
| 0 | Fully active, no restriction |
| 1 | Restricted in strenuous activity but ambulatory and able to do light work |
| 2 | Ambulatory and capable of self-care but unable to work; up and about more than half of waking hours |
| 3 | Capable of only limited self-care; confined to bed or chair more than half of waking hours |
| 4 | Completely disabled; totally confined to bed or chair |
| 5 | Dead |

Patients with ECOG 0–2 are usually candidates for radical treatment; ECOG 3–4 patients are generally offered short palliative courses or best supportive care.`
        }
      ]
    },
    {
      title: `Delivery Techniques and Other Radiation Modalities`,
      content: `Modern external beam radiotherapy is defined by how closely the high-dose region can be shaped to the target and how accurately the patient is positioned each day.

| Technique | Description | Advantage | Limitation |
|---|---|---|---|
| 2D conventional | Rectangular fields planned on plain films and bony landmarks | Simple, quick, widely available in resource-limited settings | Large margins, more normal tissue irradiated |
| 3D conformal (3D-CRT) | CT-based planning; beams shaped with multileaf collimators to the target outline | Better conformity, dose-volume data for organs at risk | Concave targets hard to cover |
| IMRT (intensity-modulated radiotherapy) | Intensity varied across each beam by moving leaves; plans optimised by computer (inverse planning) | Concave targets, spares parotids, cord, bowel; reduces xerostomia in head and neck cancer | Larger volumes of low dose; needs QA and image guidance |
| VMAT (volumetric arc therapy) | IMRT delivered while the gantry rotates | Fast delivery | Same as IMRT |
| IGRT (image-guided radiotherapy) | Imaging on the machine before each fraction | Smaller margins, safer dose escalation | Extra time and imaging dose |
| SRS and SABR (stereotactic) | Very precise, high-dose fractions to small targets | Ablative doses, few visits | Only for small targets; serious toxicity if organs at risk are close |
| Proton therapy | Bragg peak, no exit dose | Less integral dose, valuable in children | Very expensive; not available in West Africa |`,
      subsections: [
        {
          title: `Brachytherapy`,
          content: `Brachytherapy places a sealed source within or against the tumour. Because of the inverse square law, the dose is very high close to the source and falls off rapidly, so a high dose can be given to the tumour while nearby organs are relatively spared.

- **Intracavitary**: applicators in a body cavity, classically the uterus and vagina for cervical cancer, where brachytherapy is an essential component of curative chemoradiotherapy and cannot be replaced by external beam boosts without loss of cure.
- **Interstitial**: needles, catheters or seeds placed into tissue, for example prostate seed implants, breast, tongue and floor of mouth, and catheters laid in a sarcoma bed at operation.
- **Intraluminal**: within the oesophagus or bronchus, often for palliation of dysphagia or haemoptysis.
- **Surface (mould)**: applicators on skin or eye (plaques for ocular melanoma).

By dose rate, **low dose rate (LDR)** sources deliver treatment over hours to days or remain permanently (iodine-125 seeds), while **high dose rate (HDR)** remote afterloading machines deliver each fraction in minutes with an iridium-192 source, allowing outpatient treatment and protecting staff because the source is only out of its safe when the room is empty. HDR brachytherapy for cervical cancer is available in some Nigerian centres; because cervical cancer is so common and brachytherapy is essential to its cure, it is one of the highest-priority radiotherapy services in sub-Saharan Africa.`
        },
        {
          title: `Intra-operative radiotherapy (IORT)`,
          content: `IORT delivers a single large dose directly to the exposed tumour bed at operation, with normal organs moved out of the way. It is delivered with electrons from a mobile accelerator or with low-energy X-ray devices. It has been studied in breast cancer (TARGIT-A and ELIOT trials, which suggested it may be acceptable in carefully selected low-risk women, although interpretation remains debated), retroperitoneal sarcoma, locally recurrent rectal cancer and pancreatic cancer. It is not widely available in West Africa, but the principle (displacing organs at risk at operation) is useful to understand.`
        },
        {
          title: `Radionuclide therapy`,
          content: `- **Radioiodine (iodine-131)** is taken up by differentiated thyroid cancer cells that express the sodium iodide symporter, emitting beta particles with a range of up to about 2 mm in tissue. After total thyroidectomy it is used for remnant ablation and treatment of iodine-avid metastases in intermediate and high-risk patients. Activities differ by indication and guideline (for example the American Thyroid Association guidance uses lower activities for low-risk remnant ablation than for known metastatic disease). Preparation requires high TSH, achieved by thyroid hormone withdrawal or recombinant TSH, a low-iodine diet, and avoidance of iodinated contrast for some weeks. Pregnancy and breast-feeding must be excluded, and patients follow isolation instructions for some days.
- **Radioiodine for benign disease**: Graves disease and toxic nodular goitre, an alternative to surgery.
- **Lutetium-177 dotatate** for somatostatin-receptor-positive neuroendocrine tumours, and **lutetium-177 PSMA** for metastatic prostate cancer.
- **Radium-223** for bone metastases from castration-resistant prostate cancer; **strontium-89 and samarium-153** for diffuse painful bone metastases.`
        }
      ]
    },
    {
      title: `Integrating Radiotherapy with Surgery`,
      content: `Surgery removes gross disease but may leave microscopic tumour at the margins or in nodes; radiotherapy sterilises microscopic disease well but struggles with large hypoxic tumour masses. The two are therefore complementary: surgery deals with the bulk, radiation with the periphery. The timing of radiation relative to surgery is a key decision, and each sequence has advantages.`,
      subsections: [
        {
          title: `Pre-operative versus post-operative`,
          content: `| Consideration | Pre-operative (neoadjuvant) radiotherapy | Post-operative (adjuvant) radiotherapy |
|---|---|---|
| Target volume | Smaller; tumour visible and well defined | Larger; whole operative bed, drain sites and scars may be included |
| Dose required | Lower (for example 50 Gy in sarcoma) because tissue is well oxygenated | Higher (for example 60–66 Gy in sarcoma) because the bed is scarred and hypoxic |
| Effect on tumour | May shrink or downstage tumour, improving resectability and sphincter or limb preservation | None on resectability |
| Seeding at surgery | Reduced viability of cells shed at operation | Not prevented |
| Pathology | Treatment effect may alter staging; response itself is informative | Full pathological staging guides selection, avoiding over-treatment |
| Wound complications | Higher, because surgery is through irradiated tissue | Lower, but radiation may be delayed by wound problems |
| Late toxicity | Often less (smaller volumes, lower dose); e.g. less fibrosis and oedema in limb sarcoma | Often more fibrosis, joint stiffness and lymphoedema |
| Bowel in field | Unoperated pelvis; small bowel moves freely | Adhesions fix small bowel in the pelvis, increasing enteritis |
| Risk | Some patients treated who would not have needed radiotherapy | Delay to radiotherapy if complications occur |`
        },
        {
          title: `Timing of surgery after radiotherapy`,
          content: `- **Long-course chemoradiotherapy for rectal cancer** (about 45–50.4 Gy in 25–28 fractions with capecitabine or 5-fluorouracil): surgery is usually performed about 6–12 weeks after completion, allowing tumour regression and recovery of acute reactions. Longer intervals may increase complete response rates but can make dissection more fibrotic.
- **Short-course radiotherapy for rectal cancer** (25 Gy in 5 fractions): either immediate surgery within about a week of the last fraction (in the Dutch TME trial, within 10 days of starting radiotherapy), before the acute inflammatory reaction peaks, or delayed surgery after several weeks, sometimes with chemotherapy in between (total neoadjuvant therapy, as in the RAPIDO trial).
- **Pre-operative radiotherapy for soft-tissue sarcoma** (commonly 50 Gy in 25 fractions): surgery about 3–6 weeks later. For **retroperitoneal sarcoma** the EORTC STRASS trial (Lancet Oncology, 2020) found no overall improvement in abdominal recurrence-free survival with pre-operative radiotherapy, so it is not routine, and post-operative radiotherapy to the retroperitoneum is generally avoided because of bowel toxicity.
- **Oesophageal chemoradiotherapy** (CROSS regimen, 41.4 Gy in 23 fractions with weekly carboplatin and paclitaxel): surgery about 4–8 weeks later.
- **Post-operative radiotherapy**: generally starts once the wound has healed, ideally within about 6 weeks of surgery in head and neck cancer (so that the total time from surgery to the end of radiotherapy, the "package time", stays within about 11 weeks), and after adjuvant chemotherapy in breast cancer.`
        },
        {
          title: `Concurrent chemoradiotherapy`,
          content: `Chemotherapy given at the same time as radiation acts as a radiosensitiser (inhibiting repair, synchronising cells in sensitive phases, killing hypoxic cells) and treats micrometastases. Standard examples include cisplatin with head and neck and cervical radiotherapy, capecitabine or 5-fluorouracil with rectal radiotherapy, mitomycin C and 5-fluorouracil (or capecitabine) with anal cancer radiotherapy, and carboplatin with paclitaxel for oesophageal cancer. The gain in tumour control comes at the cost of more acute toxicity, especially mucositis, diarrhoea and myelosuppression, so patients need good nutritional and haematological support. Drug doses and schedules should be taken from the treating oncologist's protocol.`
        },
        {
          title: `Organ preservation`,
          content: `One of the most important contributions of radiotherapy is allowing an organ to be kept. Examples include breast conservation (lumpectomy and radiotherapy instead of mastectomy), laryngeal preservation with chemoradiotherapy in suitable patients (the VA Larynx trial, 1991), anal sphincter preservation with chemoradiotherapy for anal canal squamous cancer (the Nigro regimen and its successors), limb salvage in extremity sarcoma, and the "watch and wait" strategy for rectal cancer with a clinical complete response after chemoradiotherapy. Organ preservation always depends on reliable follow-up and salvage surgery for recurrence. Where follow-up cannot be assured, as can happen when patients live far away and cannot afford repeated imaging, the surgeon should be cautious about strategies that rely on intensive surveillance.`
        }
      ]
    },
    {
      title: `Site-Specific Applications in Surgical Practice`,
      content: `The table summarises the commonest situations in which the general, breast, head and neck and plastic surgeon works with radiotherapy. Details for each cancer are covered in the site-specific CME articles; here the emphasis is on the principles and landmark evidence.

| Site | Main radiotherapy role | Key evidence or principle |
|---|---|---|
| Breast | Whole-breast radiotherapy after conservation; post-mastectomy radiotherapy (PMRT) for high-risk disease; regional nodal radiotherapy | EBCTCG meta-analyses (2011, 2014); START and FAST-Forward hypofractionation trials |
| Rectum | Pre-operative short-course or long-course (chemo)radiotherapy for locally advanced or threatened-margin tumours | Swedish Rectal Cancer Trial (1997); Dutch TME trial (2001); German CAO/ARO/AIO-94 (2004); RAPIDO (2021) |
| Anal canal | Definitive chemoradiotherapy; surgery reserved for salvage | Nigro regimen; ACT I and ACT II trials |
| Oesophagus | Neoadjuvant chemoradiotherapy before oesophagectomy, or definitive chemoradiotherapy | CROSS trial (2012) |
| Head and neck | Definitive (chemo)radiotherapy; post-operative radiotherapy, with cisplatin for positive margins or extranodal extension | EORTC 22931 and RTOG 9501 (2004), pooled analysis (2005) |
| Soft-tissue sarcoma | Pre-operative or post-operative radiotherapy with limb-sparing surgery | O'Sullivan (2002) wound complication trial |
| Skin | Definitive radiotherapy for BCC and SCC where surgery is difficult; adjuvant after incomplete excision or perineural spread; keloid prophylaxis | Choice based on site, age, cosmesis |
| Thyroid | Radioiodine after total thyroidectomy; external beam rarely, for unresectable or anaplastic disease | ATA guidelines |
| Pancreas and stomach | Limited and debated roles; occasionally adjuvant chemoradiotherapy after gastrectomy with less than D2 lymphadenectomy | Intergroup 0116 (2001); role reduced by perioperative chemotherapy |
| Paediatric | Flank radiotherapy in higher-stage Wilms tumour; rhabdomyosarcoma; neuroblastoma | International collaborative group protocols |`,
      subsections: [
        {
          title: `Breast cancer`,
          content: `After breast-conserving surgery, whole-breast radiotherapy approximately halves the risk of any first recurrence and reduces breast cancer mortality, as shown by the Early Breast Cancer Trialists' Collaborative Group (EBCTCG) meta-analysis of individual patient data (Lancet, 2011). A tumour-bed boost further reduces local recurrence, particularly in younger women. Omission of radiotherapy may be considered only in carefully selected older women with small, node-negative, hormone-receptor-positive tumours who will take endocrine therapy, based on trials such as CALGB 9343 and PRIME II.

Post-mastectomy radiotherapy to the chest wall and regional nodes is indicated for tumours larger than 5 cm (T3) or involving the skin or chest wall (T4), for four or more positive axillary nodes, and is increasingly recommended for one to three positive nodes, following the EBCTCG 2014 meta-analysis which showed reduced recurrence and breast cancer mortality in that group. Positive margins after mastectomy are another indication.

Practical points for the surgeon:
- Place clips in the lumpectomy cavity, especially after oncoplastic surgery.
- Obtain clear margins; radiotherapy does not compensate for gross residual disease.
- When PMRT is likely, discuss reconstruction carefully: irradiated implants have higher rates of capsular contracture, infection and explantation, and many surgeons prefer delayed autologous reconstruction or a staged approach with a tissue expander.
- If radiotherapy access is uncertain, discuss this openly with the patient before choosing breast conservation.`
        },
        {
          title: `Rectal cancer`,
          content: `Rectal cancer is the best example of pre-operative radiotherapy in general surgery. Local recurrence in the pelvis is painful, difficult to treat and often fatal, and its risk depends heavily on the circumferential resection margin (CRM) and quality of total mesorectal excision (TME).

- The **Swedish Rectal Cancer Trial** (NEJM, 1997) showed that short-course pre-operative radiotherapy (25 Gy in 5 fractions) reduced local recurrence and improved overall survival in the era before standardised TME.
- The **Dutch TME trial** (NEJM, 2001) showed that even with high-quality TME, short-course radiotherapy significantly reduced local recurrence, although without an overall survival benefit.
- The **German CAO/ARO/AIO-94 trial** (Sauer and colleagues, NEJM, 2004) compared pre-operative with post-operative chemoradiotherapy and found that pre-operative treatment roughly halved local recurrence and caused less acute and long-term toxicity, establishing the pre-operative sequence.
- **Total neoadjuvant therapy** (radiotherapy and all chemotherapy before surgery, as in RAPIDO and PRODIGE 23) improves rates of disease-related treatment failure and complete response.

Selection is based on high-resolution pelvic MRI: tumours threatening or involving the mesorectal fascia, extramural venous invasion, bulky node-positive disease and low tumours are the usual indications. Early tumours with clear margins may go straight to TME. Radiotherapy does not rescue poor surgery; it complements a good TME.

Pelvic radiotherapy increases the risk of anastomotic leak, perineal wound breakdown after abdominoperineal excision (where vascularised flaps such as a vertical rectus abdominis myocutaneous or gracilis flap may be used), long-term bowel dysfunction (low anterior resection syndrome), sexual dysfunction and infertility. Young women should be counselled about ovarian failure and offered fertility discussion; ovarian transposition is an option in selected cases.`
        },
        {
          title: `Oesophageal and anal cancers`,
          content: `In the **CROSS trial** (van Hagen and colleagues, NEJM, 2012) neoadjuvant chemoradiotherapy (41.4 Gy with weekly carboplatin and paclitaxel) before oesophagectomy improved R0 resection rates and overall survival compared with surgery alone, with a pathological complete response in about one third of patients overall and about half of those with squamous cell carcinoma. Squamous carcinoma of the oesophagus, which predominates in much of Africa, is particularly radiosensitive, and definitive chemoradiotherapy is an alternative for patients unfit for surgery.

**Anal canal squamous cell carcinoma** is treated primarily with chemoradiotherapy, which cures most patients while preserving the sphincter. Abdominoperineal excision is reserved for persistent or recurrent disease. A surgeon who resects an anal canal tumour first, without an MDT decision, may deprive the patient of a sphincter-preserving cure. Biopsy and stage; do not excise. Anal cancer is associated with HPV and is more common in people living with HIV, which is relevant in Nigeria.`
        },
        {
          title: `Head and neck cancer`,
          content: `Early laryngeal, oropharyngeal and oral cancers can be cured by either surgery or radiotherapy, and the choice depends on function, cosmesis and local expertise. For locally advanced disease, treatment is either primary surgery followed by post-operative radiotherapy, or primary chemoradiotherapy with surgery for salvage.

Post-operative radiotherapy is indicated for T3 and T4 tumours, multiple positive nodes, perineural or lymphovascular invasion and close margins. The EORTC 22931 and RTOG 9501 trials (Bernier and colleagues and Cooper and colleagues, both NEJM, 2004) showed that concurrent cisplatin improved locoregional control after resection of high-risk tumours, and their pooled analysis (Bernier and colleagues, Head and Neck, 2005) showed that **positive margins and extranodal extension** are the two features for which adding concurrent cisplatin to post-operative radiotherapy gives a clear benefit.

Before head and neck radiotherapy every patient needs a **dental assessment**: teeth with poor prognosis should be extracted before treatment, ideally with about two weeks for healing, to reduce osteoradionecrosis. Nutritional support, often via a gastrostomy or nasogastric tube, is needed for many patients because mucositis prevents swallowing.`
        },
        {
          title: `Soft-tissue sarcoma`,
          content: `Limb-sparing surgery combined with radiotherapy achieves local control comparable to amputation for most extremity soft-tissue sarcomas. In the Canadian trial by O'Sullivan and colleagues (Lancet, 2002), pre-operative radiotherapy (50 Gy) and post-operative radiotherapy (66 Gy) gave similar local control, but major wound complications were roughly twice as common after pre-operative treatment (about 35% versus 17%), especially in the lower limb. Later reports from the same trial showed more fibrosis, joint stiffness and oedema after post-operative treatment, because of its larger fields and higher dose. Many centres therefore prefer pre-operative radiotherapy, with planned reconstruction by plastic surgeons (vascularised flaps) to deal with the wound problem, accepting a temporary wound risk in exchange for less permanent functional loss.

Principles for the surgeon: obtain a core biopsy along the line of the future incision, never "shell out" a suspected sarcoma, mark the tumour bed with clips, and discuss every case in a sarcoma MDT before definitive surgery. An unplanned excision with positive margins usually needs re-excision and radiotherapy and makes both larger.`
        },
        {
          title: `Skin cancer and keloids`,
          content: `Radiotherapy is an excellent alternative to surgery for basal cell and squamous cell carcinomas on the nose, eyelids, ears and lips in older patients, where excision would need complex reconstruction. It is avoided in young patients (late cosmetic deterioration and second cancers), in areas with poor blood supply such as the lower leg, in Gorlin syndrome, and in tumours arising in scars or chronic ulcers. Adjuvant radiotherapy is used after incomplete excision when re-excision is not possible, for perineural invasion of named nerves, and after nodal dissection for high-risk SCC. In Nigeria, cutaneous SCC in albinism and in chronic ulcers (Marjolin ulcer) is common; surgery is the mainstay, with radiotherapy for nodes and inoperable disease.

**Keloids** recur in a high proportion of patients after excision alone. Post-excision radiotherapy, starting within about 24–48 hours of surgery, considerably reduces recurrence. Regimens vary widely (for example totals of roughly 12–20 Gy in 2–4 fractions using electrons or superficial X-rays), and practice differs between centres. The radiation risk is low but not zero, so it is generally avoided in children and in sites near the thyroid or breast where possible. Close coordination between plastic surgeon and radiotherapy department is essential.`
        }
      ]
    },
    {
      title: `Palliative and Emergency Radiotherapy`,
      content: `Palliative radiotherapy relieves symptoms in a large proportion of patients with advanced cancer, usually with one to ten fractions. Its principles are to treat only symptomatic or threatening disease, to use the shortest effective schedule, and to avoid toxicity that outlasts the patient's remaining life.`,
      subsections: [
        {
          title: `Painful bone metastases`,
          content: `Randomised trials and meta-analyses show that a single fraction of 8 Gy gives the same pain relief as multi-fraction courses (such as 20 Gy in 5 or 30 Gy in 10 fractions), with partial or complete relief in roughly 60–70% of patients. Re-treatment is somewhat more often needed after a single fraction, but it is cheaper and needs only one visit, a decisive advantage where patients travel far and waiting lists are long. Pain relief usually begins within one to four weeks; a transient "pain flare" in the first days occurs in some patients and can be reduced with dexamethasone.

**Impending or actual pathological fracture** of a long bone needs surgical fixation first, followed by post-operative radiotherapy to the whole length of the implant to reduce progression and implant failure. Scoring systems such as the **Mirels score** (site, pain, lesion type and proportion of cortex involved) help decide when prophylactic fixation is indicated; a score of 9 or more generally favours fixation.`
        },
        {
          title: `Metastatic spinal cord compression`,
          content: `Metastatic spinal cord compression (MSCC) is an oncological emergency. The outcome depends mainly on neurological status at the start of treatment: patients who walk into treatment usually keep walking, while those already paraplegic rarely recover.

1. Suspect it in any patient with cancer and new back pain, especially thoracic, nocturnal or band-like pain, with or without leg weakness, sensory level or sphincter disturbance.
2. Give **dexamethasone** promptly (a common regimen is 16 mg daily orally or intravenously, with gastric protection and glucose monitoring, then tapered), unless lymphoma is suspected and tissue has not yet been obtained.
3. Obtain **MRI of the whole spine** urgently, ideally within 24 hours.
4. Refer immediately to the spinal surgical and oncology teams.
5. **Surgery** (decompression and stabilisation) followed by radiotherapy is preferred for suitable patients with a single level of compression, spinal instability, good performance status and a reasonable prognosis. The trial by Patchell and colleagues (Lancet, 2005) showed that direct decompressive surgery plus radiotherapy kept more patients ambulatory, for longer, than radiotherapy alone in selected patients.
6. **Radiotherapy alone** (for example 8 Gy single fraction or 20 Gy in 5 fractions) is used for patients unfit for surgery, with radiosensitive tumours such as myeloma and lymphoma, with multilevel disease or with poor prognosis.`
        },
        {
          title: `Other emergencies and haemostatic radiotherapy`,
          content: `- **Superior vena cava obstruction (SVCO)**: tissue diagnosis should be obtained first if possible, because the treatment of small cell lung cancer and lymphoma (chemotherapy) differs from that of non-small cell cancer. Endovascular stenting gives the fastest relief and is preferred for severe symptoms; radiotherapy is used for definitive or palliative tumour control. Steroids help in lymphoma and reduce oedema.
- **Haemorrhage** from fungating breast cancer, bladder, cervix, rectum, lung or head and neck tumours often stops after a few fractions of palliative radiotherapy (for example 8 Gy single fraction or short courses), sparing the patient emergency surgery.
- **Fungating breast tumours**, common in Nigerian practice, can be controlled with palliative radiotherapy, reducing bleeding, discharge and odour, often combined with toilet mastectomy where feasible.
- **Brain metastases**: stereotactic radiosurgery for a small number of lesions in fit patients; whole-brain radiotherapy is used less often now because of cognitive toxicity and limited benefit in poor-prognosis patients (QUARTZ trial, 2016). Surgical resection is considered for a large solitary symptomatic metastasis.
- **Airway or oesophageal obstruction**: external beam or intraluminal brachytherapy, often combined with stenting.`
        }
      ]
    },
    {
      title: `Radiation Toxicity and Normal-Tissue Tolerance`,
      content: `Radiation effects on normal tissue are divided by time of onset. **Acute effects** occur during treatment or within about 90 days of starting it, affect rapidly renewing tissues, and generally heal. **Late effects** occur months to years later, affect slowly renewing tissues and vasculature, are progressive and usually permanent. **Consequential late effects** are late effects that follow a severe acute reaction that failed to heal, for example a chronic ulcer after severe moist desquamation.

| Organ or site | Acute effects | Late effects |
|---|---|---|
| Skin | Erythema, dry and moist desquamation, epilation | Fibrosis, atrophy, telangiectasia, pigment change, ulceration, poor wound healing |
| Oral cavity and pharynx | Mucositis, loss of taste, candidiasis | Xerostomia, dental caries, trismus, osteoradionecrosis of the mandible |
| Lung | Pneumonitis (typically 1–3 months after treatment) | Pulmonary fibrosis |
| Heart | Rare | Coronary artery disease, pericarditis, valvular disease (after left breast or mediastinal radiotherapy) |
| Oesophagus | Oesophagitis, odynophagia | Stricture, fistula |
| Small bowel | Nausea, diarrhoea, cramps | Stricture, obstruction, fistula, malabsorption (chronic radiation enteropathy) |
| Rectum | Proctitis, tenesmus, diarrhoea | Bleeding from telangiectasia, ulcer, stricture, fistula |
| Bladder | Cystitis, frequency, dysuria | Contracted bladder, haemorrhagic cystitis, fistula |
| Bone and soft tissue | None significant | Osteoradionecrosis, pathological fracture, growth arrest in children, fibrosis, lymphoedema |
| Nervous system | Somnolence syndrome after cranial treatment in children | Radiation necrosis, myelopathy, brachial plexopathy, cognitive decline |
| Gonads | Temporary reduction in sperm count | Infertility, premature ovarian failure |
| Bone marrow | Cytopenias, particularly with large pelvic or spinal fields and chemotherapy | Reduced marrow reserve |
| Endocrine | None significant | Hypothyroidism after neck radiotherapy, hypopituitarism after cranial treatment |
| Whole body | Fatigue, anorexia | Second malignancies (sarcomas, angiosarcoma after breast radiotherapy, leukaemia, thyroid and breast cancers after childhood treatment) |`,
      subsections: [
        {
          title: `Radiation dermatitis and its management`,
          content: `Acute skin reactions are graded with the Radiation Therapy Oncology Group (RTOG) or Common Terminology Criteria for Adverse Events (CTCAE) scales.

| Grade | Clinical picture |
|---|---|
| 1 | Faint erythema, dry desquamation, epilation |
| 2 | Moderate to brisk erythema, patchy moist desquamation mostly in skin folds, moderate oedema |
| 3 | Confluent moist desquamation outside skin folds, pitting oedema |
| 4 | Skin necrosis or full-thickness ulceration, spontaneous bleeding |

Reactions start in the second or third week, peak at or shortly after the end of treatment, and heal over 2–4 weeks. In darker skin, erythema may be hard to see, and reactions present as darkening, itching and then desquamation, so careful inspection is needed. Management includes gentle washing with water and mild soap, moisturising creams, avoiding friction, tight clothing, shaving and sun, and for moist desquamation non-adherent dressings (hydrogels, foams or silicone dressings), with treatment of infection if present. Topical steroids may reduce itching and discomfort in dry reactions. Gentian violet and other staining agents are generally avoided during treatment because they can obscure assessment.`
        },
        {
          title: `Approximate tolerance doses`,
          content: `Tolerance depends on the volume irradiated, the dose per fraction and concurrent chemotherapy. The QUANTEC reviews (2010) summarised dose-volume data for conventional fractionation; selected commonly quoted values are shown, and these must not be used for planning without the full context.

| Organ at risk | Commonly used constraint (conventional fractionation) | Toxicity guarded against |
|---|---|---|
| Spinal cord | Maximum about 50 Gy (risk of myelopathy very low below this) | Radiation myelopathy |
| Brainstem | Maximum about 54 Gy | Necrosis, cranial nerve palsies |
| Optic nerves and chiasm | Maximum about 55 Gy | Blindness |
| Parotid glands | Mean below about 20 Gy to one gland, or below about 25 Gy to both glands | Severe xerostomia |
| Lungs (both) | V20 (volume receiving 20 Gy) below about 30–35%; mean lung dose about 20 Gy or less | Symptomatic pneumonitis |
| Heart | As low as achievable; V25 below about 10% for long-term cardiac mortality; mean below about 26 Gy for pericarditis | Cardiac death, pericarditis |
| Kidneys (both) | Mean below about 15–18 Gy | Radiation nephropathy, hypertension |
| Liver | Mean below about 30 Gy for whole-liver irradiation | Radiation-induced liver disease |
| Rectum | V50 below about 50%, V70 below about 20% | Proctitis, bleeding |
| Lens | Very low threshold; the ICRP now regards about 0.5 Gy as the threshold for cataract | Cataract |

Older texts quote whole-organ tolerance doses from Emami and colleagues (1991), for example about 45–50 Gy for the spinal cord, about 17–20 Gy for the whole lung and about 23 Gy for both kidneys, and these appear in examinations. Know both the concept (serial organs like the cord are limited by maximum dose; parallel organs like lung, liver and kidney by mean dose and volume) and a few typical numbers.`
        },
        {
          title: `Serial and parallel organs`,
          content: `Organs are arranged functionally either in series or in parallel.

- **Serial organs** (spinal cord, optic nerve, oesophagus, small bowel): damage to one short segment destroys the function of the whole, like a chain with a broken link. The critical parameter is the **maximum dose**, and even a small hot spot can cause paralysis or a stricture.
- **Parallel organs** (lung, liver, kidney, parotid): function is spread across many independent units, and a part can be destroyed without loss of overall function, provided enough remains. The critical parameter is the **mean dose** or the volume receiving a threshold dose.

This explains why small volumes of liver or lung can receive ablative stereotactic doses safely, while the spinal cord must never be overdosed anywhere.`
        },
        {
          title: `Managing late gastrointestinal injury`,
          content: `Chronic radiation proctitis presents months to years after pelvic radiotherapy with bleeding, urgency and mucus. Always exclude recurrence and a new primary by endoscopy and biopsy where appropriate, but avoid deep biopsies of the anterior rectal wall after prostate treatment because of the fistula risk. Treatment options include sucralfate enemas, argon plasma coagulation of telangiectasia, formalin application, and hyperbaric oxygen in refractory cases. Chronic radiation enteropathy causes strictures, obstruction and fistulas; surgery in these patients is hazardous, adhesions are dense, anastomoses between irradiated loops leak, and the principle is to resect the damaged bowel and anastomose healthy, non-irradiated bowel, or to bypass when resection is too dangerous. Nutritional support, including parenteral nutrition, is often needed.`
        }
      ]
    },
    {
      title: `Operating in an Irradiated Field`,
      content: `Irradiated tissue has been described by Marx as **hypocellular, hypovascular and hypoxic** (the "3 H" concept). Radiation damages endothelium, causing obliterative endarteritis and loss of small vessels, damages fibroblasts so that collagen synthesis is impaired, and drives progressive fibrosis through chronic inflammatory signalling. Clinically this means wounds heal slowly, infection is more likely, skin flaps necrose, anastomoses leak, bone fails to unite, and tissue planes are obliterated. These changes worsen with time after radiotherapy, unlike the acute inflammatory reaction, which subsides.`,
      subsections: [
        {
          title: `Pre-operative assessment`,
          content: `- Obtain the **radiotherapy details**: site, dose, fractionation, dates, and whether chemotherapy was given. A treatment summary from the radiotherapy centre is invaluable.
- **Examine the field**: skin colour change, induration, telangiectasia, atrophy, ulceration and limited mobility indicate significant late damage.
- **Exclude recurrence**: a non-healing ulcer or mass in an irradiated field is recurrence, a radiation-induced malignancy or osteoradionecrosis until proven otherwise; biopsy it.
- **Optimise the patient**: nutrition, glycaemic control, smoking cessation, anaemia correction and treatment of infection.
- **Plan reconstruction**: in heavily irradiated fields, plan from the outset to bring in well-vascularised, non-irradiated tissue.`
        },
        {
          title: `Operative principles`,
          content: `1. **Time the operation**: after pre-operative radiotherapy, operate once the acute reaction has settled but before late fibrosis becomes established (typically weeks, as described above). Late secondary operations can be performed at any time but are always more difficult.
2. **Plan incisions** away from the most damaged skin where possible, avoid long narrow flaps and undermining, and preserve perforators.
3. **Handle tissue gently**; use minimal diathermy on skin edges; avoid tension.
4. **Bring in healthy tissue**: pedicled or free flaps from outside the irradiated field (pectoralis major, latissimus dorsi, rectus abdominis, gracilis, omentum, free fibula or anterolateral thigh flaps) cover vital structures, fill dead space and improve healing. Free flap recipient vessels should ideally lie outside the field.
5. **Anastomoses**: at least one end of a bowel anastomosis should be non-irradiated where possible; consider a defunctioning stoma after low anterior resection following pelvic radiotherapy.
6. **Drain and close in layers** without tension; consider negative pressure wound therapy in high-risk wounds.
7. **Expect delayed healing**: keep sutures in longer and follow up closely.`
        },
        {
          title: `Osteoradionecrosis`,
          content: `Osteoradionecrosis (ORN) is exposed, devitalised irradiated bone that fails to heal over a period of about three months, without residual tumour. It is most common in the mandible after head and neck radiotherapy, especially after dental extraction in the irradiated field, and is also seen in the chest wall, pelvis and skull.

- **Prevention**: dental assessment and extraction of unsalvageable teeth before radiotherapy, lifelong fluoride and oral hygiene, and atraumatic technique if extraction is needed afterwards.
- **Early ORN**: conservative care with antiseptic mouthwashes, antibiotics for infection, removal of loose sequestra. The combination of pentoxifylline and tocopherol (with or without clodronate) has been used with reported benefit in observational studies.
- **Hyperbaric oxygen** has been widely used, but trials have given conflicting results for both prevention and treatment, and guidelines differ; it is not generally available in Nigeria.
- **Advanced ORN** (pathological fracture, orocutaneous fistula, extensive necrosis): resection of dead bone and reconstruction with vascularised bone, usually a free fibula flap.`
        },
        {
          title: `Reconstruction and radiotherapy`,
          content: `When radiotherapy is planned after reconstruction, the surgeon must consider the effect of radiation on the reconstruction and the effect of the reconstruction on radiotherapy planning. Implant-based breast reconstruction followed by radiotherapy has higher rates of capsular contracture, infection and implant loss. Autologous flaps tolerate radiotherapy better but may still shrink and become firm, so many units prefer to delay autologous reconstruction until after radiotherapy or to use a temporary expander. Skin grafts placed on an irradiated bed take poorly; flaps are preferred. Metal implants and plates create artefacts on planning CT and cause local dose perturbation, which the physicist should know about.`
        }
      ]
    },
    {
      title: `Special Groups and Radiation Protection`,
      content: `Some patients need particular care because they are more susceptible to radiation effects, because radiation may harm others, or because the balance of benefit and harm differs.`,
      subsections: [
        {
          title: `Children`,
          content: `Growing tissues are particularly vulnerable to late effects. Radiotherapy in childhood can cause growth arrest of irradiated bones and soft tissues (leading to asymmetry, short stature and scoliosis after flank or spinal treatment), neurocognitive decline and endocrine failure after cranial treatment, infertility, cardiac and pulmonary disease, and a substantially raised risk of second malignancies decades later. Treatment of whole vertebral bodies in children aims to avoid scoliosis by treating them symmetrically. Young children need sedation or general anaesthesia for daily treatment, which requires an anaesthetic service at the radiotherapy centre.

Modern paediatric protocols use radiotherapy only where it clearly improves cure, with the smallest effective volume and dose. In Wilms tumour, for example, flank radiotherapy is reserved for higher-stage disease and tumour spill, and modern regimens have reduced its use considerably; this is one reason why careful surgery that avoids rupture matters. Proton therapy is particularly valuable in children because it reduces the low-dose bath to normal tissue, but it is not available in West Africa.`
        },
        {
          title: `Older patients`,
          content: `Age alone is not a contraindication to radiotherapy. Older patients are often excellent candidates because radiotherapy avoids the risks of major surgery and anaesthesia. Performance status, cognition, comorbidities and social support (transport to daily treatment) matter more than chronological age. Hypofractionated and single-fraction schedules reduce the number of visits. In selected older women with low-risk breast cancer, radiotherapy can be omitted when endocrine therapy is taken, as the CALGB 9343 and PRIME II trials showed a small increase in local recurrence without an overall survival detriment. Skin cancers in elderly patients are often best treated with radiotherapy where surgery would require complex reconstruction.`
        },
        {
          title: `Pregnancy`,
          content: `The embryo and fetus are highly radiosensitive. Effects depend on gestational age and dose: very early exposure may cause death of the embryo (an all-or-nothing effect), exposure during organogenesis may cause malformations, and exposure in the fetal period may cause growth restriction, microcephaly and intellectual impairment, with a threshold for deterministic effects commonly quoted at about 100 mGy (0.1 Gy). There is also a small increase in childhood cancer risk at lower doses.

- Every woman of reproductive age must have pregnancy excluded before radiotherapy and radionuclide therapy.
- Radiotherapy for breast cancer diagnosed in pregnancy is usually **deferred until after delivery**; surgery and chemotherapy (after the first trimester) can be given during pregnancy. This influences the choice of operation: mastectomy may be preferred when delivery is distant.
- Treatment of sites far from the uterus (for example brain or head and neck) is sometimes possible with fetal dose measurement and shielding, after physicist assessment and MDT discussion.
- Radioiodine is absolutely contraindicated in pregnancy and breast-feeding; pregnancy should be avoided for some months after treatment.`
        },
        {
          title: `Other patients needing caution`,
          content: `- **Connective tissue diseases** (scleroderma, active systemic lupus erythematosus) are associated with severe late reactions and are relative contraindications; discuss with the radiation oncologist.
- **Inherited radiosensitivity syndromes** such as ataxia telangiectasia, and possibly some DNA repair disorders, may cause severe reactions. Patients with Li-Fraumeni syndrome (TP53) have a high risk of radiation-induced second cancers, so radiotherapy is avoided where reasonable alternatives exist.
- **Previous radiotherapy** to the same area limits re-irradiation; cumulative dose to the cord and other serial organs must be calculated.
- **Cardiac implantable electronic devices** (pacemakers and defibrillators) can malfunction if irradiated; the cardiology team must be informed and the device checked.
- **People living with HIV** tolerate radiotherapy but may have more mucositis and skin reactions and require attention to cytopenias and opportunistic infection.
- **Poorly controlled diabetes and smoking** worsen both acute reactions and wound healing.`
        },
        {
          title: `Deterministic and stochastic effects`,
          content: `Radiation protection and the counselling of patients rest on one distinction that examiners ask about often.

| Feature | Deterministic (tissue reaction) effects | Stochastic effects |
|---|---|---|
| Mechanism | Killing of many cells in a tissue | Mutation in one or a few surviving cells |
| Threshold | Yes; no effect below a threshold dose | Assumed to have no threshold (linear no-threshold model) |
| Relation to dose | Severity increases with dose | Probability increases with dose; severity does not |
| Examples | Skin erythema, cataract, infertility, fetal malformation, radiation pneumonitis, fibrosis | Radiation-induced cancers and heritable effects |
| Protection goal | Prevent them entirely by keeping doses below thresholds | Reduce their probability to an acceptable level (ALARA) |

All the toxicities in the previous section are deterministic. Second malignancies after radiotherapy are stochastic: they are uncommon, usually appear after a latent period of a decade or more, and arise in or at the edge of the irradiated field. The surgeon meets both kinds, deterministic effects in the operative field and stochastic effects in fluoroscopy-heavy theatre work.`
        },
        {
          title: `Radiation protection for staff and the public`,
          content: `Patients receiving external beam radiotherapy are **not radioactive** and pose no risk to others; this needs to be explained to families who fear contact. Patients with brachytherapy implants or radionuclides may be radioactive for a period and need specific precautions.

The principles of radiation protection, as set out by the International Commission on Radiological Protection (ICRP), are **justification** (every exposure must do more good than harm), **optimisation** (keep doses as low as reasonably achievable, ALARA) and **dose limitation** (for example an occupational effective dose limit of 20 mSv per year averaged over five years, and 1 mSv per year for the public). Practical protection relies on **time, distance and shielding**: spend the least time necessary near a source, keep as far away as practical (inverse square law), and use lead or concrete shielding. Surgeons encounter this in theatre when using fluoroscopy, when operating on patients with brachytherapy seeds, and when caring for patients after radioiodine. In Nigeria, radiation use is regulated by the Nigerian Nuclear Regulatory Authority (NNRA).`
        }
      ]
    },
    {
      title: `Radiotherapy in Resource-Limited Settings`,
      content: `In Nigeria and much of West Africa, the main obstacles are not knowledge of radiobiology but access: few centres, long distances, machine breakdown, power instability, staff shortages and cost. The surgeon can do a great deal to make the best use of the radiotherapy that is available.`,
      subsections: [
        {
          title: `Practical strategies`,
          content: `1. **Refer early and in writing**, preferably at the time of MDT discussion before surgery, so that the patient is placed on the waiting list in time. Include stage, histology, margins and the intended sequence.
2. **Choose operations that remain safe if radiotherapy is delayed or impossible**: for example, discuss the realistic availability of radiotherapy before offering breast conservation; in rectal cancer, where pre-operative radiotherapy is not accessible, perform the highest-quality TME possible and consider selective post-operative chemoradiotherapy for involved margins.
3. **Support hypofractionation**: schedules such as 40 Gy in 15 or 26 Gy in 5 fractions for breast, 25 Gy in 5 fractions for rectum and single-fraction palliation are evidence-based and reduce machine time and patient cost. Advocate for them in MDTs.
4. **Avoid unnecessary radiotherapy**: careful surgery with clear margins, accurate pathology and appropriate selection reduce demand on scarce machines.
5. **Prevent unplanned gaps** by coordinating surgical procedures with the radiotherapy schedule and by managing complications that would interrupt treatment.
6. **Prepare the patient**: dental review before head and neck treatment, nutrition, transport and accommodation planning, and honest discussion about cost.
7. **Use palliative radiotherapy wisely**: a single fraction for bone pain or bleeding gives maximum benefit for one journey.
8. **Maintain the follow-up chain**: organ-preserving strategies (watch and wait, breast conservation) need surveillance; arrange it before choosing them.`
        },
        {
          title: `When radiotherapy is unavailable`,
          content: `Sometimes radiotherapy that would ideally be given is simply not obtainable within a useful time. The surgeon must then adapt:

| Situation | Ideal | Adaptation when radiotherapy is unavailable |
|---|---|---|
| Early breast cancer, patient wishes conservation | Lumpectomy then whole-breast radiotherapy | Mastectomy, which does not depend on radiotherapy for local control in low-risk disease |
| Extremity soft-tissue sarcoma | Limb-sparing surgery with radiotherapy | Wider compartmental excision; amputation where wide margins cannot otherwise be achieved and the tumour is high grade |
| Painful bone metastasis | Single fraction 8 Gy | Analgesia ladder, bisphosphonates, surgical fixation for impending fracture |
| Locally advanced rectal cancer | Pre-operative (chemo)radiotherapy then TME | Neoadjuvant chemotherapy in selected cases (supported by trials such as PROSPECT in selected patients), meticulous TME, honest discussion of higher recurrence risk |
| Keloid excision | Post-excision radiotherapy | Intralesional triamcinolone, pressure therapy, silicone; accept higher recurrence |
| Bleeding fungating tumour | Haemostatic radiotherapy | Toilet excision, haemostatic dressings, tranexamic acid, embolisation where available |

These adaptations should be documented, discussed with the patient and, where possible, with a radiation oncologist at the nearest centre.`
        },
        {
          title: `Building capacity`,
          content: `The IAEA Programme of Action for Cancer Therapy (PACT), the Lancet Oncology Commission and national cancer control plans all emphasise that radiotherapy expansion is affordable and cost-effective compared with its benefits, especially using hypofractionation. Surgeons contribute by participating in tumour boards, keeping accurate cancer registries and audit data, training residents in multidisciplinary practice and advocating for equipment maintenance contracts, uninterrupted power and staff training, rather than for new machines alone.`
        }
      ]
    },
    {
      title: `Follow-Up, Response Assessment and Prognosis`,
      content: `Response to radiotherapy is gradual. Clinical and radiological assessment is usually made some weeks to months after treatment, and inflammation can mimic residual tumour on imaging. PET imaging soon after radiotherapy may show inflammatory uptake; in head and neck cancer, PET-CT at about 12 weeks after chemoradiotherapy is used to decide whether neck dissection is needed, based on the PET-NECK trial (2016), which showed that PET-CT surveillance gave similar survival to planned neck dissection with fewer operations.

After pre-operative treatment, the pathologist reports the **tumour regression grade** and whether there is a pathological complete response (no viable tumour), which carries a better prognosis in rectal and oesophageal cancer. After rectal chemoradiotherapy, high-resolution MRI and endoscopy identify patients with a clinical complete response who may be offered a watch-and-wait approach in experienced centres with intensive follow-up.

Prognosis after radiotherapy depends on tumour type, stage, response, completeness of the overall treatment plan and treatment time. Local control is generally higher for small tumours, well-oxygenated tumours, radiosensitive histologies and when overall treatment time is not prolonged. Follow-up must also watch for late toxicity (which may first appear years later), second malignancies, and endocrine and cardiac effects, especially after treatment in childhood or young adulthood.`,
      subsections: [
        {
          title: `Recognising recurrence versus radiation change`,
          content: `| Feature | Favours radiation change | Favours recurrence |
|---|---|---|
| Timing | Changes appear and then stabilise or regress | Progressive growth after an initial response |
| Clinical picture | Diffuse induration, telangiectasia, uniform fibrosis | Discrete enlarging nodule, new ulcer, new pain, nerve involvement |
| Imaging | Stable or decreasing enhancement; geographical match to the radiation field | Mass-like enhancement, new nodes, restricted diffusion on MRI, rising PET uptake on serial scans |
| Tumour markers | Stable or falling | Rising, for example CEA in colorectal cancer, thyroglobulin in thyroid cancer |
| Biopsy | Atypical fibroblasts, fibrosis, vascular changes | Viable malignant cells |

When in doubt, biopsy. Radiation-induced sarcomas, including angiosarcoma of the breast skin after breast conservation, typically appear many years after treatment within the field and must be recognised early.`
        }
      ]
    }
  ],

  keyPoints: [
    `Roughly half of all patients with cancer have an indication for radiotherapy; it is a locoregional treatment complementary to surgery`,
    `The gray is one joule per kilogram; treatment is prescribed in Gy with total dose, number of fractions and overall time`,
    `DNA double-strand breaks are the lethal lesion; about two thirds of X-ray damage is indirect, through hydroxyl radicals`,
    `The 5 Rs (repair, redistribution, repopulation, reoxygenation, radiosensitivity) explain why fractionation widens the therapeutic window`,
    `Oxygen fixes radiation damage; hypoxic cells need about 2.5–3 times the dose, so anaemia, smoking and scarred beds reduce efficacy`,
    `Late-responding tissues have a low α/β and are damaged disproportionately by large fractions; BED and EQD2 allow schedules to be compared`,
    `Prolonged overall treatment time allows tumour repopulation; avoid unplanned gaps in radical courses`,
    `Pre-operative radiotherapy uses smaller volumes and lower doses with less late toxicity but more wound complications; post-operative radiotherapy needs higher doses to a scarred bed`,
    `Pre-operative chemoradiotherapy for rectal cancer reduces local recurrence and toxicity compared with post-operative treatment (CAO/ARO/AIO-94)`,
    `Single-fraction 8 Gy gives the same pain relief as multi-fraction courses for bone metastases; fix impending fractures first`,
    `Irradiated tissue is hypocellular, hypovascular and hypoxic; bring in vascularised non-irradiated tissue when operating in the field`,
    `Serial organs (cord) are limited by maximum dose; parallel organs (lung, liver, kidney) by mean dose and volume`,
    `Where radiotherapy access is uncertain, choose operations that remain oncologically sound without it, and refer early`,
  ],

  examTips: [
    `When asked to compare pre-operative and post-operative radiotherapy, structure the answer around volume, dose, oxygenation, downstaging, pathology, wound complications and late toxicity, and quote the sarcoma (O'Sullivan 2002) and rectal (Sauer 2004) trials`,
    `Write the BED formula correctly: BED = nd(1 + d/(α/β)); examiners like a worked example showing that large fractions harm late tissues more`,
    `Distinguish acute from late effects by time (within about 90 days versus months to years) and by tissue (rapidly versus slowly renewing); fibrosis, stricture and osteoradionecrosis are late`,
    `For metastatic spinal cord compression, say: steroids, urgent whole-spine MRI, then surgery plus radiotherapy for selected patients (Patchell 2005), radiotherapy alone for others`,
    `Remember the ICRU volumes in order (GTV, CTV, ITV, PTV) and state that the CTV is a biological concept while the PTV is a geometric one`,
    `In viva questions on breast conservation in Nigeria, mention that it requires reliable access to radiotherapy, and discuss mastectomy as the alternative when access is uncertain`,
    `Know the classic radiosensitive tumours (lymphoma, seminoma, myeloma, small cell lung cancer) and relatively resistant ones (melanoma, renal cell carcinoma, sarcoma), but say that resistance is relative`,
  ],

  clinicalPearls: [
    `A non-healing ulcer in an irradiated field is recurrence or radiation-induced cancer until a biopsy proves otherwise`,
    `Patients receiving external beam radiotherapy are not radioactive; reassure relatives who avoid touching them`,
    `Clip the lumpectomy cavity, particularly after oncoplastic rearrangement; without clips the boost may miss the tumour bed`,
    `Before head and neck radiotherapy, send every patient for dental assessment: an extraction after radiotherapy can start osteoradionecrosis`,
    `Do not excise an anal canal squamous carcinoma before MDT discussion; chemoradiotherapy cures most patients and keeps the sphincter`,
    `In darker skin, radiation dermatitis appears as hyperpigmentation and itching rather than obvious redness; look carefully for moist desquamation in skin folds`,
    `When a patient on a radical course of radiotherapy is admitted under surgery, inform the radiotherapy department the same day so the gap can be compensated`,
    `For an impending pathological fracture, fix first and irradiate the whole length of the implant afterwards`,
    `In an irradiated perineum or pelvis, plan a flap (gracilis or rectus abdominis) at the outset rather than waiting for the wound to break down`,
  ],

  commonMistakes: [
    `Offering breast-conserving surgery without confirming that the patient can actually obtain whole-breast radiotherapy`,
    `Shelling out a suspected soft-tissue sarcoma without a pre-operative core biopsy, MRI and MDT plan, which enlarges the radiotherapy field and compromises limb salvage`,
    `Delaying referral for adjuvant radiotherapy until the patient is seen in clinic weeks after discharge, so that treatment starts far too late`,
    `Expecting radiotherapy to compensate for poor surgery, for example a coned TME or a positive margin that could have been avoided`,
    `Judging response too early and operating or re-irradiating because a tumour has not disappeared at the end of treatment`,
    `Giving long multi-fraction palliative courses to frail patients with short life expectancy when a single fraction would relieve pain equally well`,
    `Performing a skin graft or a primary anastomosis entirely within heavily irradiated tissue without bringing in a vascularised flap or healthy bowel`,
    `Failing to exclude pregnancy before radiotherapy or radioiodine in a woman of reproductive age`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery, 28th edition. Boca Raton: CRC Press; 2023.`,
    `Hall EJ, Giaccia AJ. Radiobiology for the Radiologist, 8th edition. Philadelphia: Wolters Kluwer; 2019.`,
    `Halperin EC, Wazer DE, Perez CA, Brady LW (eds). Perez and Brady's Principles and Practice of Radiation Oncology, 7th edition. Philadelphia: Wolters Kluwer; 2018.`,
    `Marks LB, Yorke ED, Jackson A, et al. Use of normal tissue complication probability models in the clinic (QUANTEC). Int J Radiat Oncol Biol Phys. 2010;76(3 Suppl):S10–S19.`,
    `Delaney G, Jacob S, Featherstone C, Barton M. The role of radiotherapy in cancer treatment: estimating optimal utilization from a review of evidence-based clinical guidelines. Cancer. 2005;104(6):1129–1137.`,
    `Atun R, Jaffray DA, Barton MB, et al. Expanding global access to radiotherapy. Lancet Oncol. 2015;16(10):1153–1186.`,
    `Early Breast Cancer Trialists' Collaborative Group. Effect of radiotherapy after breast-conserving surgery on 10-year recurrence and 15-year breast cancer death: meta-analysis of individual patient data for 10,801 women in 17 randomised trials. Lancet. 2011;378:1707–1716.`,
    `Sauer R, Becker H, Hohenberger W, et al. Preoperative versus postoperative chemoradiotherapy for rectal cancer. N Engl J Med. 2004;351:1731–1740.`,
    `Kapiteijn E, Marijnen CA, Nagtegaal ID, et al. Preoperative radiotherapy combined with total mesorectal excision for resectable rectal cancer. N Engl J Med. 2001;345:638–646.`,
    `O'Sullivan B, Davis AM, Turcotte R, et al. Preoperative versus postoperative radiotherapy in soft-tissue sarcoma of the limbs: a randomised trial. Lancet. 2002;359:2235–2241.`,
    `van Hagen P, Hulshof MC, van Lanschot JJ, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer (CROSS). N Engl J Med. 2012;366:2074–2084.`,
    `Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366:643–648.`,
    `Murray Brunt A, Haviland JS, Wheatley DA, et al. Hypofractionated breast radiotherapy for 1 week versus 3 weeks (FAST-Forward): 5-year efficacy and late normal tissue effects results from a multicentre, non-inferiority, randomised, phase 3 trial. Lancet. 2020;395:1613–1626.`,
    `Bernier J, Domenge C, Ozsahin M, et al. Postoperative irradiation with or without concomitant chemotherapy for locally advanced head and neck cancer. N Engl J Med. 2004;350:1945–1952.`,
    `Bernier J, Cooper JS, Pajak TF, et al. Defining risk levels in locally advanced head and neck cancers: a comparative analysis of concurrent postoperative radiation plus chemotherapy trials of the EORTC (#22931) and RTOG (#9501). Head Neck. 2005;27(10):843–850.`,
    `International Commission on Radiological Protection. The 2007 Recommendations of the ICRP. ICRP Publication 103. Ann ICRP. 2007;37(2–4).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman is told she will receive "40 Gy in 15 fractions" to the breast after lumpectomy. She asks what a gray measures. Which statement is correct?`,
      options: [
        `One gray is the dose that kills 37% of cells in a population`,
        `One gray is the absorption of one joule of radiation energy per kilogram of tissue`,
        `One gray is the dose equivalent weighted for tissue sensitivity`,
        `One gray is equal to 1 rad`,
        `One gray is the activity of a source producing one disintegration per second`,
      ],
      correctAnswer: 1,
      explanation: `The gray is the SI unit of absorbed dose: one joule of energy deposited per kilogram of tissue. One gray equals 100 rad, not 1 rad; one centigray equals 1 rad. The sievert, not the gray, is the protection unit weighted for radiation type and tissue sensitivity. One disintegration per second is the becquerel, a unit of activity of a source rather than dose. The dose reducing survival to 37% (D0) is a radiobiological parameter of cell survival curves, not a definition of the unit.`
    },
    {
      id: 'q2',
      question: `A student asks why X-ray radiotherapy kills tumour cells. Which event is the principal lethal lesion responsible for clonogenic cell death after megavoltage photon irradiation?`,
      options: [
        `Peroxidation of membrane lipids by free radicals`,
        `Denaturation of cytoplasmic enzymes`,
        `Single-strand DNA breaks produced by direct ionisation`,
        `Unrepaired or misrepaired DNA double-strand breaks`,
        `Destruction of mitochondria leading to energy failure`,
      ],
      correctAnswer: 3,
      explanation: `Double-strand breaks are the critical lesion: if unrepaired or misrepaired they cause chromosome aberrations and death at the next attempted mitosis. Single-strand breaks are far more numerous but are repaired efficiently using the intact complementary strand, so they rarely kill. Most photon damage is indirect, through hydroxyl radicals, not direct ionisation. Membrane lipid peroxidation, protein denaturation and mitochondrial injury occur but at clinical doses are much less important than DNA damage for reproductive death.`
    },
    {
      id: 'q3',
      question: `A 58-year-old man receiving radical chemoradiotherapy for laryngeal squamous carcinoma has a haemoglobin of 8.2 g/dL in week two and continues to smoke. Which radiobiological principle best explains why these factors may reduce tumour control?`,
      options: [
        `Hypoxic cells are more radioresistant because oxygen fixes radiation-induced DNA damage`,
        `Anaemia accelerates repair of sublethal damage in tumour cells`,
        `Smoking increases redistribution of cells into resistant phases of the cell cycle`,
        `Low haemoglobin increases the α/β ratio of the tumour`,
        `Carboxyhaemoglobin directly absorbs the photon beam`,
      ],
      correctAnswer: 0,
      explanation: `Oxygen reacts with radiation-induced DNA radicals and makes the damage permanent; without it the damage can be chemically restored. Hypoxic cells need about 2.5–3 times the dose (the oxygen enhancement ratio). Anaemia and carboxyhaemoglobin from smoking reduce oxygen delivery and so increase tumour hypoxia. They do not speed DNA repair, alter cell-cycle redistribution or change the tumour's α/β ratio. Carboxyhaemoglobin has no meaningful effect on beam attenuation; its harm is through reduced tissue oxygenation.`
    },
    {
      id: 'q4',
      question: `A radical course of radiotherapy for oropharyngeal squamous carcinoma is interrupted for 10 days because the linear accelerator breaks down in week five. Why is this gap clinically important?`,
      options: [
        `Normal tissues lose their capacity to repair sublethal damage during gaps`,
        `Tumour cells become permanently synchronised in the radioresistant late S phase`,
        `The gap increases the oxygen enhancement ratio of the tumour`,
        `Acute mucositis becomes a late complication if treatment is interrupted`,
        `Accelerated repopulation of surviving tumour clonogens during the gap reduces local control`,
      ],
      correctAnswer: 4,
      explanation: `Squamous carcinomas of the head and neck begin accelerated repopulation after about 3–4 weeks of treatment. Prolonging overall treatment time allows surviving clonogens to multiply, and local control falls with each day of prolongation, so gaps should be compensated (for example twice-daily fractions at least 6 hours apart). Normal tissue repair is not lost during a gap; it continues. Cells do not remain synchronised for days. The OER is a property of radiation type, not of a gap, and mucositis heals rather than becoming a late effect.`
    },
    {
      id: 'q5',
      question: `Using the linear-quadratic model, short-course rectal radiotherapy of 25 Gy in 5 fractions has an EQD2 of about 31 Gy for tumour (α/β 10) but about 40 Gy for late-responding tissue (α/β 3). What principle does this illustrate?`,
      options: [
        `Large fractions spare late-responding tissues relative to tumours`,
        `Tumours with a high α/β benefit most from large fractions`,
        `Large fractions cause disproportionately more damage to tissues with a low α/β`,
        `The EQD2 is independent of fraction size`,
        `Overall treatment time is the main determinant of late toxicity`,
      ],
      correctAnswer: 2,
      explanation: `Late-responding tissues have a low α/β, so the quadratic (dose squared) component of their injury rises steeply with fraction size. A schedule of large fractions therefore produces relatively more late damage than tumour effect, which is exactly what the two EQD2 values show. It is small fractions, not large ones, that spare late tissues. High-α/β tumours gain little from large fractions. EQD2 exists precisely because fraction size matters. Overall time mainly affects tumour repopulation and acute reactions, not late toxicity.`
    },
    {
      id: 'q6',
      question: `A 52-year-old man with an MRI-staged low rectal adenocarcinoma whose tumour lies 1 mm from the mesorectal fascia is discussed at MDT. Radiotherapy is available. Which approach is best supported by randomised evidence?`,
      options: [
        `Pre-operative long-course chemoradiotherapy followed by total mesorectal excision`,
        `Immediate total mesorectal excision with post-operative chemoradiotherapy for all patients`,
        `Total mesorectal excision alone because radiotherapy does not reduce local recurrence after good surgery`,
        `Local excision followed by brachytherapy`,
        `Palliative short-course radiotherapy alone`,
      ],
      correctAnswer: 0,
      explanation: `A threatened mesorectal fascia predicts an involved circumferential margin. The German CAO/ARO/AIO-94 trial showed that pre-operative chemoradiotherapy roughly halved local recurrence compared with post-operative treatment and caused less toxicity, while downstaging can achieve a clear margin. Post-operative chemoradiotherapy is inferior for this indication. The Dutch TME trial showed that radiotherapy still reduces recurrence after good TME, so surgery alone is not appropriate here. Local excision is unsuitable for this tumour, and there is no palliative indication in a curable patient.`
    },
    {
      id: 'q7',
      question: `A 40-year-old man has a 9 cm high-grade soft-tissue sarcoma of the thigh. He is to have limb-sparing surgery with radiotherapy and the team chooses pre-operative radiotherapy (50 Gy). Compared with post-operative radiotherapy, which outcome should he be warned is more likely?`,
      options: [
        `Higher local recurrence`,
        `More long-term limb fibrosis and joint stiffness`,
        `More major wound complications after surgery`,
        `Lower overall survival`,
        `Larger radiation fields`,
      ],
      correctAnswer: 2,
      explanation: `In the O'Sullivan trial (Lancet, 2002), major wound complications were roughly twice as frequent after pre-operative radiotherapy (about 35% versus 17%), particularly in the lower limb. Local control and survival were similar between arms, so higher recurrence and lower survival are wrong. Pre-operative treatment uses smaller fields and a lower dose (50 Gy rather than about 66 Gy), and later reports showed less, not more, fibrosis, oedema and stiffness than post-operative treatment. Planned flap reconstruction helps manage the wound risk.`
    },
    {
      id: 'q8',
      question: `A 47-year-old woman in a rural area has a 2 cm node-negative breast cancer suitable for breast conservation. The nearest radiotherapy centre has a waiting list of many months, and she cannot afford repeated travel. Which is the most appropriate surgical advice?`,
      options: [
        `Lumpectomy alone, since radiotherapy only improves cosmesis`,
        `Lumpectomy now and radiotherapy whenever it becomes available, however late`,
        `Neoadjuvant radiotherapy before lumpectomy`,
        `Lumpectomy followed by tamoxifen as a replacement for radiotherapy regardless of receptor status`,
        `Discuss mastectomy as the oncologically safer option because conservation depends on reliable radiotherapy`,
      ],
      correctAnswer: 4,
      explanation: `Breast conservation is equivalent to mastectomy only when whole-breast radiotherapy follows it; the EBCTCG meta-analysis showed that radiotherapy roughly halves recurrence and reduces breast cancer death. Lumpectomy alone in a 47-year-old leaves a substantial recurrence risk. Long delays to radiotherapy are associated with more local recurrence. Neoadjuvant radiotherapy is not standard for this situation, and endocrine therapy is not a substitute for radiotherapy in a younger woman, especially if receptor status is unknown or negative. Her informed choice should include mastectomy.`
    },
    {
      id: 'q9',
      question: `A 68-year-old man with prostate cancer and multiple bone metastases has severe pain localised to one thoracic vertebra, without neurological deficit or instability. He lives 300 km from the radiotherapy centre. Which treatment offers the best balance of pain relief and burden?`,
      options: [
        `30 Gy in 10 fractions, because longer courses give better pain relief`,
        `A single fraction of 8 Gy`,
        `Stereotactic radiosurgery as the routine first choice`,
        `Surgical decompression and stabilisation followed by radiotherapy`,
        `Hemibody irradiation`,
      ],
      correctAnswer: 1,
      explanation: `Randomised trials and meta-analyses show that a single 8 Gy fraction gives pain relief equivalent to multi-fraction courses, with retreatment somewhat more often needed. For a patient who must travel far it is clearly the best balance. Longer courses do not relieve pain better. Stereotactic treatment is reserved for selected situations such as oligometastases or re-irradiation and is not routinely needed. Surgery is for cord compression or instability, which he does not have. Hemibody irradiation is for widespread pain at many sites, not pain localised to one vertebra.`
    },
    {
      id: 'q10',
      question: `A 60-year-old woman with known breast cancer metastases develops thoracic back pain and, over 48 hours, leg weakness but can still walk with help. MRI shows single-level cord compression at T8 with vertebral collapse. She has good performance status. What is the best management after dexamethasone?`,
      options: [
        `Radiotherapy alone, 8 Gy single fraction`,
        `Bed rest and analgesia, then reassess in two weeks`,
        `Bisphosphonate infusion alone`,
        `Urgent decompressive surgery with stabilisation followed by radiotherapy`,
        `Chemotherapy alone`,
      ],
      correctAnswer: 3,
      explanation: `The Patchell trial (Lancet, 2005) showed that in selected patients with single-level metastatic spinal cord compression, direct decompressive surgery followed by radiotherapy kept more patients walking, for longer, than radiotherapy alone. Vertebral collapse suggests instability, which radiotherapy cannot correct. Radiotherapy alone suits patients unfit for surgery, with multilevel disease, radiosensitive tumours or poor prognosis. Delay is dangerous because neurological status at treatment determines outcome. Bisphosphonates and chemotherapy do not decompress the cord in an emergency.`
    },
    {
      id: 'q11',
      question: `A 55-year-old man is to receive radical radiotherapy for a tonsillar squamous carcinoma. Examination shows several carious molars with poor prognosis. What should be done before radiotherapy begins?`,
      options: [
        `Leave the teeth; extract them only if they become painful after treatment`,
        `Start prophylactic hyperbaric oxygen and extract the teeth after radiotherapy`,
        `Fill the cavities and start radiotherapy the next day`,
        `Extract the unsalvageable teeth before radiotherapy, allowing time for healing`,
        `Delay radiotherapy for six months to allow complete bone remodelling`,
      ],
      correctAnswer: 3,
      explanation: `Dental extraction after head and neck radiotherapy is a major cause of mandibular osteoradionecrosis, because irradiated bone is hypocellular, hypovascular and hypoxic. Teeth with poor prognosis are therefore extracted before treatment, ideally allowing about two weeks of healing. Leaving them invites extraction in irradiated bone later. Hyperbaric oxygen has conflicting evidence and does not replace pre-treatment dental care. Simply filling teeth with a poor prognosis is inadequate, and a six-month delay would allow tumour progression and is never justified.`
    },
    {
      id: 'q12',
      question: `A 63-year-old man treated with pelvic radiotherapy for prostate cancer three years ago presents with a non-healing, indurated ulcer in the perineal skin within the old radiation field. What is the most appropriate next step?`,
      options: [
        `Biopsy the ulcer to exclude recurrence or radiation-induced malignancy`,
        `Excise and close directly under tension`,
        `Apply a split-thickness skin graft`,
        `Treat with topical antibiotics for six months`,
        `Give further radiotherapy to promote healing`,
      ],
      correctAnswer: 0,
      explanation: `Any non-healing ulcer or mass in an irradiated field must be considered recurrence or a radiation-induced cancer until proven otherwise, so tissue diagnosis comes first. Primary closure under tension through irradiated skin is likely to break down, and a skin graft takes poorly on a hypovascular irradiated bed; both also ignore the possibility of malignancy. Prolonged topical antibiotics delay diagnosis. Further radiotherapy would worsen radiation damage and is never a treatment for a radiation ulcer.`
    },
    {
      id: 'q13',
      question: `A 50-year-old woman needs a perineal closure after abdominoperineal excision following long-course pelvic chemoradiotherapy. What is the most appropriate reconstructive principle?`,
      options: [
        `Primary closure under tension to minimise operating time`,
        `Leave the wound open to heal by secondary intention in all cases`,
        `Split-thickness skin graft to the perineal defect`,
        `Delay closure until after a further course of radiotherapy`,
        `Use a vascularised flap from outside the irradiated field, such as a rectus abdominis or gracilis flap`,
      ],
      correctAnswer: 4,
      explanation: `Irradiated perineal tissue is hypocellular, hypovascular and hypoxic, and perineal wound breakdown after abdominoperineal excision following radiotherapy is common. Bringing in well-vascularised, non-irradiated tissue such as a vertical rectus abdominis myocutaneous or gracilis flap fills dead space and improves healing. Primary closure under tension is the classic route to dehiscence. Secondary healing is slow and distressing in this setting. Skin grafts take poorly on irradiated beds and cannot fill pelvic dead space, and further radiotherapy is not indicated.`
    },
    {
      id: 'q14',
      question: `A radiation oncologist plans post-operative radiotherapy after limb-sparing excision of a thigh soft-tissue sarcoma with a close margin and asks the surgeon to help define the clinical target volume. What is the CTV?`,
      options: [
        `The visible tumour on the post-operative CT scan`,
        `The volume including a margin for daily set-up error`,
        `The tumour bed and regions at risk of microscopic disease, defined largely from operative and pathology findings`,
        `The volume of normal organs whose tolerance limits the dose`,
        `The volume including a margin for respiratory movement only`,
      ],
      correctAnswer: 2,
      explanation: `The clinical target volume is a biological concept: the gross tumour, if present, plus regions likely to contain microscopic disease. After complete resection there is no gross tumour, so the CTV is the tumour bed and at-risk regions, defined from the operation note, clips and pathology. Visible tumour is the GTV. The margin for set-up uncertainty creates the PTV, and the margin for internal motion creates the ITV. Normal structures limiting the dose are organs at risk, not targets.`
    },
    {
      id: 'q15',
      question: `A 34-year-old man with a 3 cm anal canal squamous cell carcinoma and palpable inguinal nodes is referred to the surgical outpatient clinic. Staging shows no distant disease. What is the standard first-line treatment?`,
      options: [
        `Abdominoperineal excision with bilateral groin dissection`,
        `Definitive chemoradiotherapy with mitomycin and a fluoropyrimidine, with surgery reserved for salvage`,
        `Wide local excision and observation`,
        `Neoadjuvant short-course radiotherapy followed by abdominoperineal excision`,
        `Palliative chemotherapy alone`,
      ],
      correctAnswer: 1,
      explanation: `Anal canal squamous carcinoma is highly sensitive to chemoradiotherapy, which cures most patients while preserving the sphincter; the Nigro regimen and the ACT trials established mitomycin with 5-fluorouracil or capecitabine. Abdominoperineal excision is reserved for persistent or recurrent disease. Local excision is inadequate for a 3 cm canal tumour and may compromise later treatment. Short-course radiotherapy followed by surgery is a rectal adenocarcinoma strategy, not anal squamous cancer, and with no metastases palliative chemotherapy alone is inappropriate.`
    },
    {
      id: 'q16',
      question: `After resection of an oral cavity squamous carcinoma with neck dissection, pathology shows a positive deep margin and extranodal extension in two nodes. Which adjuvant treatment is best supported by evidence?`,
      options: [
        `Observation with close follow-up`,
        `Post-operative radiotherapy alone`,
        `Adjuvant chemotherapy alone`,
        `Brachytherapy to the primary site only`,
        `Post-operative radiotherapy with concurrent cisplatin`,
      ],
      correctAnswer: 4,
      explanation: `The pooled analysis of the EORTC 22931 and RTOG 9501 trials showed that positive margins and extranodal extension are the two high-risk features for which adding concurrent cisplatin to post-operative radiotherapy clearly improves locoregional control and survival. Radiotherapy alone would be appropriate for intermediate-risk features but undertreats this patient. Chemotherapy alone does not provide locoregional control. Observation is unsafe, and brachytherapy to the primary alone ignores the involved neck. Re-excision may also be considered if the margin can be cleared.`
    },
    {
      id: 'q17',
      question: `A 29-year-old woman has a recurrent earlobe keloid excised by a plastic surgeon. Which plan best reduces the risk of recurrence using radiotherapy?`,
      options: [
        `Radiotherapy one week before excision`,
        `Post-excision radiotherapy starting within about 24–48 hours of surgery`,
        `Radiotherapy only if the keloid recurs, six months later`,
        `A single 20 Gy fraction to the keloid without excision as routine care`,
        `Radiotherapy combined with immediate skin grafting`,
      ],
      correctAnswer: 1,
      explanation: `Post-excision radiotherapy for keloids works by suppressing fibroblast proliferation during early wound healing, so it should start within about 24–48 hours of excision; regimens vary between centres. Pre-operative treatment does not target the healing wound. Waiting for recurrence misses the window, and recurrent keloids are harder to treat. Radiotherapy alone without excision is less effective than combined treatment and a single 20 Gy fraction is not standard. Earlobe keloids are usually closed directly, and grafting adds a donor site without benefit.`
    },
    {
      id: 'q18',
      question: `In an examination you are asked which normal tissue's tolerance is mainly determined by the maximum dose to any small segment rather than by the mean dose to the whole organ. Which organ is it?`,
      options: [
        `Liver`,
        `Lung`,
        `Spinal cord`,
        `Kidney`,
        `Parotid gland`,
      ],
      correctAnswer: 2,
      explanation: `The spinal cord is a serial organ: damage to a short segment causes loss of function below that level, like breaking one link of a chain, so a maximum dose constraint (about 50 Gy with conventional fractionation) is critical. Liver, lung, kidney and parotid are parallel organs made of many independent functional units, and part can be lost without overall failure. Their tolerance is therefore described by the mean dose or the volume receiving a threshold dose, which is why small volumes can receive ablative stereotactic doses.`
    },
    {
      id: 'q19',
      question: `A 44-year-old woman in week four of chest wall radiotherapy with bolus after mastectomy has confluent moist desquamation extending beyond the inframammary fold with pitting oedema. How is this reaction graded on the RTOG scale?`,
      options: [
        `Grade 3`,
        `Grade 1`,
        `Grade 2`,
        `Grade 4`,
        `It is a late reaction and is not graded this way`,
      ],
      correctAnswer: 0,
      explanation: `On the RTOG acute skin scale, grade 3 is confluent moist desquamation outside skin folds with pitting oedema. Grade 1 is faint erythema or dry desquamation, grade 2 is brisk erythema with patchy moist desquamation mostly in folds, and grade 4 is ulceration, haemorrhage or necrosis. This occurs during treatment, within 90 days of starting it, so it is an acute reaction. Bolus removes the skin-sparing effect, which explains a brisk reaction; she needs non-adherent dressings and review by the radiotherapy team.`
    },
    {
      id: 'q20',
      question: `A 31-year-old woman is diagnosed with breast cancer at 14 weeks of pregnancy and undergoes mastectomy. Radiotherapy to the chest wall is indicated. When should it usually be given?`,
      options: [
        `Immediately after surgery with abdominal shielding`,
        `In the third trimester, once organogenesis is complete`,
        `Never, because previous pregnancy is a contraindication to radiotherapy`,
        `After delivery, with chemotherapy given during pregnancy if indicated`,
        `Only if she chooses termination of pregnancy`,
      ],
      correctAnswer: 3,
      explanation: `Radiotherapy for breast cancer in pregnancy is usually deferred until after delivery because scattered dose can harm the fetus, with deterministic effects quoted above about 100 mGy. Surgery and, after the first trimester, chemotherapy can be given during pregnancy, so treatment is not compromised. Shielding reduces but does not eliminate fetal dose, and the third trimester still carries risk from scattered radiation to a fetus nearer the field. Pregnancy is not a permanent contraindication, and termination should not be required to deliver standard care.`
    },
    {
      id: 'q21',
      question: `A 37-year-old woman who had a lumpectomy with oncoplastic rearrangement is referred for radiotherapy including a tumour-bed boost. The radiation oncologist cannot identify the original tumour site on the planning CT. What surgical step would have prevented this?`,
      options: [
        `Closing the cavity with absorbable sutures`,
        `Leaving a seroma in the cavity`,
        `Placing titanium clips on the walls of the lumpectomy cavity before closure`,
        `Inserting a suction drain through the scar`,
        `Marking the skin incision with ink`,
      ],
      correctAnswer: 2,
      explanation: `After oncoplastic rearrangement the tissue around the tumour bed is moved, so neither the scar nor the cavity shape reliably indicates where the tumour was. Titanium clips placed on the cavity walls before closure are visible on planning CT and allow accurate delineation of the boost volume. Sutures are invisible on CT. A seroma is unpredictable and resolves, and drains are removed. Skin ink marks the scar, which after oncoplastic surgery may lie some distance from the true tumour bed.`
    },
    {
      id: 'q22',
      question: `A relative of a man receiving daily external beam radiotherapy for rectal cancer refuses to hug him or share a room, fearing radiation exposure. What is the correct advice?`,
      options: [
        `Keep at least 2 metres away for the whole course`,
        `Avoid contact only for 24 hours after each fraction`,
        `Children and pregnant women should avoid him until a month after treatment`,
        `Shared toilets must be avoided because his excreta are radioactive`,
        `He is not radioactive, and normal contact is completely safe`,
      ],
      correctAnswer: 4,
      explanation: `External beam radiotherapy does not make the patient radioactive; radiation is present only while the machine is switched on, and nothing remains in the body afterwards. Family contact, including with children and pregnant women, is safe. Precautions such as distance, time limits and care with excreta apply instead to patients with unsealed radionuclides such as iodine-131, or temporarily to those with some brachytherapy implants. Explaining this matters, because fear of contamination can isolate patients and reduce their support during treatment.`
    },
    {
      id: 'q23',
      question: `A 70-year-old man had CROSS-regimen chemoradiotherapy for a mid-oesophageal squamous carcinoma. What is the main rationale for giving chemoradiotherapy before oesophagectomy rather than proceeding directly to surgery?`,
      options: [
        `It improves R0 resection rates and overall survival compared with surgery alone`,
        `It removes the need for lymphadenectomy`,
        `It reduces the anastomotic leak rate to zero`,
        `It allows surgery to be done within 24 hours of the last fraction`,
        `It is used only for adenocarcinoma, not squamous carcinoma`,
      ],
      correctAnswer: 0,
      explanation: `The CROSS trial showed that neoadjuvant carboplatin and paclitaxel with 41.4 Gy before oesophagectomy improved R0 resection rates and overall survival compared with surgery alone, with pathological complete response in about half of squamous carcinomas. Squamous histology benefited particularly, so the statement that it is only for adenocarcinoma is wrong. Lymphadenectomy remains necessary for staging and control. Surgery is usually performed several weeks after chemoradiotherapy, not within a day, and radiotherapy does not abolish leaks.`
    },
    {
      id: 'q24',
      question: `A 6-year-old child with a Wilms tumour is discussed at a paediatric oncology MDT. A parent asks why the team tries hard to avoid or limit flank radiotherapy. What is the main reason?`,
      options: [
        `Wilms tumour is radioresistant`,
        `Late effects in growing tissue, including growth disturbance, scoliosis and second cancers`,
        `Children cannot be immobilised for radiotherapy under any circumstances`,
        `Radiotherapy is contraindicated after nephrectomy`,
        `Acute skin reactions are always severe in children`,
      ],
      correctAnswer: 1,
      explanation: `Growing tissues are especially vulnerable to late radiation effects: irradiated vertebrae and soft tissues grow less, causing asymmetry and scoliosis, and childhood radiotherapy carries a substantial lifetime risk of second malignancies and organ damage. Modern protocols therefore reserve flank radiotherapy for higher-stage disease or tumour spill. Wilms tumour is in fact radiosensitive. Young children can be treated reproducibly under sedation or general anaesthesia. Radiotherapy is used after nephrectomy when indicated, and acute reactions in children are not inevitably severe.`
    },
    {
      id: 'q25',
      question: `A plastic surgeon must explain to a resident why a free flap was chosen for a neck wound breakdown two years after radiotherapy. Which description best reflects the tissue biology of late radiation injury?`,
      options: [
        `Hypercellular, hypervascular and hyperoxic tissue that heals rapidly`,
        `Acute inflammation that resolves fully within three months of treatment`,
        `Normal tissue apart from loss of hair follicles`,
        `Hypocellular, hypovascular and hypoxic tissue with obliterative endarteritis and progressive fibrosis`,
        `Tissue whose damage is reversed by time, so delayed surgery is always safer`,
      ],
      correctAnswer: 3,
      explanation: `Late radiation injury damages endothelium and fibroblasts, causing obliterative endarteritis, loss of small vessels and progressive fibrosis; Marx summarised this as hypocellular, hypovascular and hypoxic tissue. Such tissue heals poorly, so well-vascularised tissue from outside the field, such as a free flap with recipient vessels outside the field, is chosen. The acute inflammatory reaction does resolve, but late changes are progressive and largely permanent, so time does not reverse them. The tissue is not normal and is far from hypervascular.`
    }
  ],
};

export default article;
