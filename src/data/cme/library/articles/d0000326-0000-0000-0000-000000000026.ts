import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Transplantation Surgery: Principles and Management of Organ Donation, Rejection and Immunosuppression`,

  overview: `A 34-year-old teacher with end-stage kidney disease from chronic glomerulonephritis has been on twice-weekly haemodialysis through a left radiocephalic fistula for two years. Each session costs his family money they no longer have, he has had two catheter infections, and he is tired all the time. His 38-year-old sister, who shares his blood group, offers to give him a kidney. The family asks the renal team three questions: will the kidney work, what is the risk to her, and how much will the drugs cost for the rest of his life? Answering them well requires nearly every principle in this lecture: immunological compatibility, donor evaluation and consent, the operation itself, immunosuppression, the recognition of rejection and infection, and the long-term care that keeps a graft working for decades.

**Transplantation** is the transfer of cells, tissues or organs from one site or individual to another. The surgeon who transplants an organ does a vascular operation, a visceral operation and an immunological experiment at the same time. The technical problems were largely solved early in the twentieth century, when Alexis Carrel described the triangulation technique of vascular anastomosis. The immunological problem took another fifty years: the first long-term success, Joseph Murray's 1954 kidney transplant between identical twins in Boston, worked precisely because there was no immunological barrier. The modern era began when azathioprine and steroids, and then cyclosporine in the late 1970s and tacrolimus in the 1990s, made it possible to suppress rejection between genetically different people.

Today transplantation is the treatment of choice for end-stage failure of the kidney, liver, heart and lungs, and for selected patients with diabetes and intestinal failure. For end-stage kidney disease it is not only better quality of life than dialysis but longer life: in the landmark analysis by Wolfe and colleagues, transplant recipients had substantially lower long-term mortality than comparable patients who stayed on the waiting list on dialysis. It is also cheaper than dialysis after the first year or two, which matters greatly in a country where most patients pay out of pocket.

For the Nigerian surgeon the subject has a particular shape. Kidney transplantation from living related donors is established in several Nigerian teaching and private hospitals, but deceased-donor programmes are essentially absent, histocompatibility laboratories are few, and the lifelong cost of immunosuppression is borne mainly by families. Liver, heart and lung transplantation are not routinely available, and patients who need them often travel abroad, with all the risks of fragmented follow-up and, at worst, organ trafficking. Every surgical trainee will therefore meet transplant recipients, whether as the team that performs the operation, the general surgeon who sees a recipient with an acute abdomen, or the plastic surgeon who treats skin cancer in a patient on long-term immunosuppression.

This lecture covers the principles that apply to all solid organs, then the practice of kidney transplantation in detail, followed by liver transplantation and briefer notes on the heart, lungs, pancreas, intestine and vascularised composite allografts. It closes with infection, malignancy, special groups, ethics and law, and the realities of practice in a resource-limited setting.`,

  learningObjectives: [
    `Define autograft, isograft, allograft and xenograft, and outline the historical milestones that made clinical transplantation possible`,
    `Explain the immunology of allograft rejection, including HLA antigens, direct and indirect allorecognition and the three-signal model of T-cell activation`,
    `Describe pre-transplant compatibility testing (ABO, HLA typing, antibody screening and crossmatching) and interpret a positive crossmatch`,
    `Outline the diagnosis of death by neurological criteria, the classification of donation after circulatory death, and the evaluation of a living kidney donor`,
    `Describe the principles of organ retrieval and preservation, including cold ischaemic tolerance of each organ and the role of machine perfusion`,
    `Classify rejection (hyperacute, acute cellular, antibody-mediated and chronic) and outline its diagnosis and treatment`,
    `Describe the mechanisms, standard regimens and principal toxicities of induction and maintenance immunosuppressive drugs`,
    `Describe the operation of kidney transplantation and recognise and manage its early surgical, urological and vascular complications`,
    `Outline the indications, selection criteria and principal complications of liver transplantation, including the MELD score, King's College criteria and Milan criteria`,
    `Recognise the timeline of infection and the spectrum of malignancy after transplantation, and plan prophylaxis and surveillance`,
    `Discuss the ethical, legal and economic issues that shape transplantation in Nigeria and other resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, History, Scope and Epidemiology`,
      content: `Transplantation vocabulary is examined often and used loosely. Precise terms matter because the immunological consequences differ.`,
      subsections: [
        {
          title: `Types of graft`,
          content: `| Term | Definition | Immunological barrier | Example |
| --- | --- | --- | --- |
| Autograft | Tissue moved within the same individual | None | Split-skin graft, saphenous vein bypass, free flap, parathyroid autotransplant |
| Isograft (syngeneic) | Between genetically identical individuals | None | Kidney between monozygotic twins |
| Allograft | Between genetically different members of the same species | Full alloimmune response | Living-related or deceased-donor kidney |
| Xenograft | Between species | Very strong, including preformed antibodies | Porcine heart valves (non-viable tissue), experimental gene-edited pig kidneys and hearts |

Grafts are also described by position. An **orthotopic** graft is placed in the anatomical position of the organ it replaces, after removing the native organ (liver, heart, lung). A **heterotopic** graft is placed elsewhere, usually leaving the native organ in place (kidney in the iliac fossa, pancreas in the pelvis).

A distinction is also drawn between **tissue** and **organ** transplantation. Corneas, bone, skin, heart valves and tendons are tissues: they are usually processed and stored, and many are non-viable scaffolds that provoke little rejection. **Haematopoietic stem cell transplantation** is a separate discipline in which the graft itself is immunocompetent and can attack the host as graft-versus-host disease. **Vascularised composite allotransplantation** (hand, face, abdominal wall, uterus) moves several tissue types on a vascular pedicle and is the meeting point of transplantation and reconstructive plastic surgery.`,
        },
        {
          title: `Historical milestones`,
          content: `- **1902–1912**: Alexis Carrel develops the triangulation method of vascular anastomosis and experimental organ grafting, earning the 1912 Nobel Prize.
- **1940s–1950s**: Peter Medawar's work on skin grafts in burned airmen and in animals shows that rejection is an immune response with memory, and describes acquired immunological tolerance.
- **1954**: Joseph Murray and colleagues in Boston perform the first successful kidney transplant, between identical twins.
- **1960s**: Azathioprine and corticosteroids allow allografts between non-identical people; Thomas Starzl performs the first liver transplants (first long-term success in 1967), and Christiaan Barnard performs the first human heart transplant in Cape Town in 1967.
- **1968**: The Harvard ad hoc committee defines irreversible coma, opening the way to brain-dead donation.
- **Late 1970s–1980s**: Cyclosporine, discovered by Jean Borel and introduced clinically by Roy Calne, transforms graft survival; University of Wisconsin preservation solution extends cold storage.
- **1990s–2000s**: Tacrolimus, mycophenolate, monoclonal induction agents, laparoscopic donor nephrectomy and living-donor liver transplantation.
- **Recent years**: Machine perfusion, donation after circulatory death expansion, desensitisation for highly sensitised and ABO-incompatible recipients, and the first clinical gene-edited pig organ xenotransplants.`,
        },
        {
          title: `Which organs are transplanted`,
          content: `Worldwide, well over 150,000 solid organ transplants are performed each year according to the Global Observatory on Donation and Transplantation, and roughly two-thirds of these are kidneys, followed by livers, hearts and lungs. Pancreas and intestinal transplants are far fewer. Living donors provide a large share of kidneys and, in Asia especially, livers. Activity is concentrated in high-income countries; sub-Saharan Africa contributes a very small fraction, almost all of it living-donor kidney transplantation.`,
        },
        {
          title: `Epidemiology and access in Nigeria and Africa`,
          content: `The burden of organ failure in Africa is heavy and young. Chronic kidney disease in sub-Saharan Africa is driven by hypertension, chronic glomerulonephritis, diabetes, HIV-associated nephropathy and, in people of West African ancestry, the APOL1 high-risk genotypes, which increase the risk of non-diabetic kidney disease. Patients typically present late, often already uraemic, and many never reach maintenance dialysis.

Sustained kidney transplantation in Nigeria began with living related donor transplants around the start of this century and is now offered by a number of teaching hospitals and private centres. Almost every graft comes from a living donor, usually a sibling, parent, spouse or other relative. There is no functioning national deceased-donor programme, no national waiting list and no national transplant registry from which reliable activity figures can be quoted, so trainees should be cautious of any precise local number they read without a source.

The main barriers are consistent across West Africa:

- **Cost**: the operation, donor work-up and particularly lifelong immunosuppression and drug-level monitoring are largely paid out of pocket; graft loss from stopping drugs for financial reasons is a recognised pattern.
- **Infrastructure**: few histocompatibility laboratories, limited access to tacrolimus level assays, flow cytometry crossmatch and single-antigen bead testing, and limited intensive care.
- **Workforce**: transplant surgeons, nephrologists, transplant coordinators and specialised nurses are few and concentrated in cities.
- **Legal and ethical gaps**: the National Health Act 2014 requires informed consent for tissue removal and prohibits commercial dealing in tissue, but detailed regulation of deceased donation and an independent oversight body are still developing.
- **Social factors**: cultural and religious attitudes to death and the body, low awareness of brain death, and fear of donor harm.

For liver, heart and lung failure, transplantation is not routinely available in Nigeria, and patients who can afford it travel abroad, most often to India, Egypt, Europe or North America. Surgeons at home must then manage their complications without the operating team's records, which is a strong argument for developing local capacity.`,
        },
      ],
    },
    {
      title: `Transplant Immunology`,
      content: `Rejection is the normal, appropriate response of an intact immune system to foreign tissue. Understanding it explains why matching matters, why drugs work and why they cause the side effects they do.`,
      subsections: [
        {
          title: `Antigens that matter`,
          content: `**ABO blood group antigens** are expressed on vascular endothelium, not only on red cells. Recipients have naturally occurring antibodies against the A or B antigens they lack, so an ABO-incompatible organ placed without preparation is destroyed within minutes by hyperacute rejection. The usual compatibility rules for red-cell transfusion apply: group O donors can give to anyone, group AB recipients can receive from anyone.

**Human leucocyte antigens (HLA)** are the human major histocompatibility complex, encoded on the short arm of chromosome 6 and inherited as a haplotype from each parent. Siblings therefore have a 25% chance of being HLA-identical, a 50% chance of sharing one haplotype and a 25% chance of sharing none.

| Class | Loci | Distribution | Presents to | Relevance |
| --- | --- | --- | --- | --- |
| Class I | HLA-A, HLA-B, HLA-C | Almost all nucleated cells | CD8 cytotoxic T cells | Targets of cytotoxic rejection and of many donor-specific antibodies |
| Class II | HLA-DR, HLA-DQ, HLA-DP | Antigen-presenting cells; inducible on endothelium | CD4 helper T cells | DR mismatch has the strongest effect on kidney graft survival; DQ antibodies are important in chronic antibody-mediated rejection |

HLA genes are the most polymorphic in the human genome, which is why a perfect match between unrelated people is rare. Kidney allocation traditionally counts mismatches at A, B and DR (0–6 mismatches).

**Minor histocompatibility antigens** are polymorphic peptides from other proteins. They explain why even HLA-identical sibling grafts need immunosuppression, unlike identical twin grafts.`,
        },
        {
          title: `How the recipient recognises the graft`,
          content: `T cells recognise donor antigen by three routes:

- **Direct allorecognition**: recipient T cells recognise intact donor HLA molecules on donor antigen-presenting cells (passenger leucocytes) that migrate from the graft to recipient lymph nodes. A very high proportion of T cells respond, which makes this the dominant driver of early acute cellular rejection.
- **Indirect allorecognition**: recipient antigen-presenting cells take up shed donor HLA, process it and present donor peptides on recipient HLA, as for any foreign protein. This route persists for the life of the graft and drives antibody production and chronic rejection.
- **Semi-direct allorecognition**: recipient antigen-presenting cells acquire intact donor HLA molecules on their surface by membrane transfer.`,
        },
        {
          title: `The three-signal model`,
          content: `Full T-cell activation requires three signals, and each is a drug target:

| Signal | Event | Drugs acting here |
| --- | --- | --- |
| Signal 1 | T-cell receptor engages HLA–peptide; calcineurin dephosphorylates NFAT, which drives IL-2 transcription | Calcineurin inhibitors (tacrolimus, cyclosporine); T-cell depleting antibodies |
| Signal 2 | Co-stimulation, chiefly CD28 on the T cell binding CD80/CD86 on the antigen-presenting cell | Belatacept (CTLA4-Ig) |
| Signal 3 | IL-2 binds the IL-2 receptor (CD25); mTOR signalling drives cell-cycle entry and proliferation | Basiliximab (anti-CD25); sirolimus and everolimus (mTOR inhibitors); mycophenolate and azathioprine block the DNA synthesis that follows |

Signal 1 without signal 2 tends to produce anergy rather than activation, which is the theoretical basis for co-stimulation blockade and for attempts at tolerance induction.`,
        },
        {
          title: `Humoral immunity and sensitisation`,
          content: `B cells, helped by CD4 T cells, mature into plasma cells that produce **donor-specific antibodies (DSA)** against donor HLA. These bind endothelium, fix complement (leaving the footprint C4d in peritubular capillaries) and recruit natural killer cells and macrophages, causing microvascular inflammation.

A recipient becomes **sensitised**, that is, carries preformed anti-HLA antibodies, through three exposures: **pregnancy** (exposure to paternal HLA on fetal cells), **blood transfusion** and a **previous transplant**. Multiparous women and patients who received many transfusions on dialysis are therefore harder to match. This is a practical reason to avoid unnecessary transfusion in patients likely to need a transplant, and to use erythropoiesis-stimulating agents for renal anaemia where affordable.`,
        },
      ],
    },
    {
      title: `Compatibility Testing Before Transplant`,
      content: `The histocompatibility laboratory answers one question: will the recipient's immune system immediately attack this donor? The tests are done in sequence.`,
      subsections: [
        {
          title: `ABO grouping and HLA typing`,
          content: `ABO grouping of donor and recipient is the first step; incompatibility is an absolute barrier unless a planned desensitisation protocol is used. HLA typing of both is then performed, now usually by DNA-based methods. The number of mismatches at A, B and DR is recorded. Better matching improves long-term graft survival and reduces future sensitisation, but in living-donor kidney transplantation even a full mismatch from an unrelated donor gives results that are better than a well-matched deceased-donor graft, so a poor match does not exclude a willing living donor.`,
        },
        {
          title: `Antibody screening and crossmatching`,
          content: `**Antibody screening** identifies anti-HLA antibodies in recipient serum. Solid-phase assays using HLA-coated beads (Luminex single-antigen beads) identify the specificity and give a mean fluorescence intensity that roughly indicates strength. Antibodies are expressed as a **calculated panel-reactive antibody (cPRA)**, the percentage of donors in a reference population against whom the recipient has antibodies. A cPRA above about 80–85% marks a highly sensitised recipient who will rarely find a compatible donor.

**Crossmatching** tests recipient serum directly against donor lymphocytes:

| Test | Principle | Interpretation |
| --- | --- | --- |
| Complement-dependent cytotoxicity (CDC) crossmatch | Recipient serum and complement added to donor T and B cells; cell death read under the microscope | A positive T-cell CDC crossmatch due to IgG donor-specific antibody is a contraindication: high risk of hyperacute rejection |
| Flow cytometry crossmatch | Detects antibody bound to donor cells, whether or not it kills them | More sensitive; a positive result with negative CDC indicates higher risk of antibody-mediated rejection and needs specialist judgement |
| Virtual crossmatch | Compares the recipient's antibody specificities with the donor's HLA type without mixing cells | Allows rapid decisions in deceased donation; requires reliable typing and antibody data |

False positives occur. Autoantibodies (common in lupus) and IgM antibodies give positive CDC results that are not clinically harmful, which is why serum is treated with dithiothreitol to remove IgM and why an autologous crossmatch is run. Rituximab given before transplant makes B-cell crossmatches falsely positive.`,
        },
        {
          title: `Options for incompatible pairs`,
          content: `When a willing living donor is ABO-incompatible or crossmatch-positive, options include:

- **Paired (kidney) exchange**: two or more incompatible pairs swap donors so each recipient receives a compatible kidney; chains can be started by an altruistic donor.
- **ABO-incompatible transplantation**: anti-A or anti-B titres are reduced by plasma exchange or immunoadsorption, often with rituximab and IVIG, to below a threshold before surgery.
- **HLA desensitisation**: plasma exchange, IVIG and B-cell or plasma-cell directed therapy to convert a positive crossmatch to negative; outcomes are inferior to compatible transplantation and cost is high.

In most Nigerian centres these programmes are not available, so the practical approach is to look for another compatible family donor.`,
        },
      ],
    },
    {
      title: `Organ Donation: Deceased and Living Donors`,
      content: `Organs come from three sources: donors who have died by neurological criteria (DBD, donation after brain death), donors who have died by circulatory criteria (DCD) and living donors. Each raises distinct clinical and ethical questions.`,
      subsections: [
        {
          title: `Death by neurological criteria`,
          content: `Brain death, or death confirmed by neurological criteria, is the irreversible loss of the capacity for consciousness together with the irreversible loss of the capacity to breathe, resulting from catastrophic brain injury. It is legally and medically death in most countries; the heart continues to beat only because ventilation is maintained. The diagnosis is made in three stages.

**Preconditions**

- A known cause of irreversible structural brain damage (trauma, intracranial haemorrhage, hypoxic brain injury), apnoeic coma on a ventilator.
- Exclusion of reversible causes of coma: sedative and neuromuscular blocking drugs, hypothermia (core temperature usually required above 34–36 °C depending on the code), severe electrolyte, metabolic or endocrine disturbance, and shock.

**Clinical examination** showing absence of all brainstem reflexes:

- Pupils fixed and unresponsive to light.
- No corneal reflex.
- No oculovestibular response to ice-cold water irrigation of each ear with the tympanic membrane visible.
- No motor response in the cranial nerve distribution to adequate central and peripheral painful stimuli (spinal reflexes may persist).
- No gag reflex to pharyngeal stimulation and no cough reflex to tracheal suction.

**Apnoea test**: after pre-oxygenation, the patient is disconnected from the ventilator with oxygen delivered into the trachea. Absence of any respiratory effort when the arterial carbon dioxide rises above the threshold confirms apnoea. Thresholds differ between codes: the American guideline requires a PaCO2 of at least 60 mmHg and at least 20 mmHg above baseline, whereas the UK code starts the test with a PaCO2 of at least 6.0 kPa and pH below 7.40 and requires a further rise of more than 0.5 kPa during at least 5 minutes of observation.

Codes differ between countries on the number of examiners, repetition and observation periods. Ancillary tests (cerebral angiography, radionuclide perfusion scan, transcranial Doppler, EEG in some codes) are used when the clinical examination cannot be completed, for example after high cervical cord injury or extensive facial trauma. Nigeria does not yet have a widely adopted national brain death code, and institutional protocols should be followed.`,
        },
        {
          title: `Physiology and care of the brain-dead donor`,
          content: `Brainstem death sets off a predictable physiological storm that damages organs if it is not managed. Coning produces a catecholamine surge with hypertension and tachycardia (the Cushing response), followed by loss of sympathetic tone, vasodilatation and hypotension. Posterior pituitary failure causes **diabetes insipidus** with massive dilute polyuria and hypernatraemia. Hypothermia, coagulopathy, hyperglycaemia and neurogenic pulmonary oedema follow.

Donor management aims to protect all potentially transplantable organs:

- Restore volume, but avoid fluid overload that ruins the lungs; target a mean arterial pressure of at least about 60–70 mmHg.
- Vasopressin is preferred as the first vasopressor in many protocols because it also treats diabetes insipidus; noradrenaline is added if needed.
- Desmopressin for diabetes insipidus; replace free water deficits to correct hypernatraemia, which is associated with liver graft dysfunction.
- Methylprednisolone and, in some protocols, thyroid hormone for haemodynamically unstable donors; insulin infusion for hyperglycaemia.
- Lung-protective ventilation, recruitment and bronchoscopic toilet.
- Active warming and correction of coagulopathy.`,
        },
        {
          title: `Donation after circulatory death`,
          content: `In DCD, organs are retrieved after death is confirmed by the cessation of circulation, usually after a mandatory "no-touch" observation period of about 5 minutes. The modified Maastricht classification describes the circumstances:

| Category | Circumstance | Controlled or uncontrolled |
| --- | --- | --- |
| I | Found dead outside hospital | Uncontrolled |
| II | Witnessed cardiac arrest with unsuccessful resuscitation | Uncontrolled |
| III | Planned withdrawal of life-sustaining treatment, awaiting cardiac arrest | Controlled |
| IV | Cardiac arrest in a patient already confirmed brain dead | Controlled or uncontrolled |
| V | Medically assisted death, in the few jurisdictions where it is lawful (added in some versions of the classification) | Controlled |

Category III is by far the commonest in practice. DCD organs suffer a period of **warm ischaemia** between withdrawal and cold perfusion, so kidneys have higher rates of delayed graft function and DCD livers have more ischaemic cholangiopathy. Normothermic regional perfusion and machine perfusion have improved results.`,
        },
        {
          title: `Contraindications to deceased donation`,
          content: `Absolute contraindications are few and shrink as experience grows. Most programmes exclude donors with active invasive cancer (except some primary brain tumours and treated low-risk skin cancers), untreated systemic infection with an unknown organism, prion disease and, in many programmes, HIV infection (although HIV-positive to HIV-positive transplantation is practised in South Africa and the United States). Hepatitis B core antibody positive and hepatitis C positive organs are increasingly used for selected recipients with prophylaxis or direct-acting antiviral treatment. Age alone is not a contraindication; organs from older donors are matched to older recipients.`,
        },
        {
          title: `The living kidney donor`,
          content: `Living donation is the backbone of transplantation in Nigeria. Its ethical basis is that a fully informed, competent adult may accept a small risk of harm to benefit another, provided the decision is voluntary and free of payment. The KDIGO guideline on living kidney donors sets out the evaluation, which is done by a team independent of the recipient's team where possible.

**Evaluation of the donor**

- **Consent and psychosocial assessment**: understanding of risks, freedom from coercion (family pressure is common), absence of payment, an independent donor advocate, and the right to withdraw at any time with a confidential medical excuse.
- **Kidney function**: measured or estimated GFR, urinalysis for proteinuria and haematuria, albumin-creatinine ratio.
- **Cardiovascular and metabolic risk**: blood pressure (including ambulatory monitoring where available), fasting glucose or HbA1c, body mass index, lipids.
- **Infection screening**: HIV, hepatitis B and C, syphilis, CMV and EBV serology, and tuberculosis assessment.
- **Cancer screening** appropriate to age and sex.
- **Anatomy**: CT angiography to define the renal arteries, veins and collecting systems; split function by DMSA scan if the kidneys differ in size.
- **Genetic and familial risk**: in donors of West African ancestry, APOL1 high-risk genotype may raise future kidney risk, and testing is being considered by some programmes; a donor related to a recipient with hereditary disease (for example polycystic kidney disease) must have that disease excluded.

**Risks to the donor**: perioperative mortality after donor nephrectomy is about 3 per 10,000 in the large United States series reported by Segev and colleagues. Long-term, donors have a small absolute increase in the risk of end-stage kidney disease compared with matched healthy non-donors, though their risk remains low; hypertension and, in women, pre-eclampsia in later pregnancy are somewhat more frequent.

**Donor nephrectomy** is now usually performed laparoscopically (pure or hand-assisted) or retroperitoneoscopically, with less pain and faster recovery than open surgery. The **left kidney** is preferred because its renal vein is longer, which makes the recipient venous anastomosis easier; the kidney with less function, or with simpler arterial anatomy, is taken if the two differ.`,
        },
      ],
    },
    {
      title: `Organ Retrieval and Preservation`,
      content: `Once blood flow stops, an organ begins to die. Preservation buys time to transport, crossmatch and prepare the recipient.`,
      subsections: [
        {
          title: `Ischaemia and reperfusion injury`,
          content: `**Warm ischaemia** (at body temperature, without perfusion) depletes ATP within minutes; anaerobic metabolism causes acidosis, failure of the sodium–potassium pump, cell swelling and calcium influx. **Cold ischaemia** at about 4 °C slows metabolism roughly ten-fold, which is why rapid cooling is the core of preservation, but it does not stop injury entirely.

**Reperfusion** paradoxically adds damage: reactive oxygen species from xanthine oxidase and mitochondria, neutrophil adhesion, complement activation and microvascular no-reflow. Ischaemia–reperfusion injury also makes the graft more immunogenic by upregulating HLA and danger signals, linking poor preservation to rejection. In kidneys the clinical result is **delayed graft function**, usually defined as the need for dialysis within the first week after transplant.`,
        },
        {
          title: `The retrieval operation`,
          content: `In a multi-organ retrieval from a brain-dead donor, a midline laparotomy and sternotomy expose all organs. The aorta is cannulated above the bifurcation and, for the liver, the portal venous system as well. The supracoeliac aorta is clamped, the venous system vented (usually at the IVC or right atrium) and cold preservation solution infused while the organs are packed with ice slush. The heart and lungs are removed first, then the liver and pancreas, then the kidneys, each with generous lengths of vessel (aortic patch for the renal arteries, coeliac and superior mesenteric arteries for liver and pancreas). Donor iliac arteries and veins are taken for vascular reconstruction. Lymph nodes and spleen are sent for crossmatching and typing.`,
        },
        {
          title: `Preservation solutions and tolerance`,
          content: `Preservation solutions are designed to prevent cell swelling (impermeants such as lactobionate and raffinose), buffer acidosis, and supply antioxidants and energy substrates. **University of Wisconsin (UW)** solution has a high potassium, intracellular-type composition with hydroxyethyl starch; **HTK (Custodiol)** is a low-viscosity solution based on histidine buffer; others include Celsior and IGL-1.

| Organ | Usual acceptable cold ischaemia | Comment |
| --- | --- | --- |
| Kidney | Ideally under 24 h; up to about 36 h accepted | Most tolerant; each additional hour increases delayed graft function |
| Liver | Ideally under 8–12 h | Long cold times increase primary non-function and biliary complications |
| Pancreas | Ideally under 12 h | Susceptible to graft pancreatitis and thrombosis |
| Heart | About 4–6 h | Must be transplanted almost immediately; normothermic perfusion devices extend this |
| Lung | About 6–8 h | Ex vivo lung perfusion allows assessment and reconditioning |

These limits are guides, not rules; programmes differ and machine perfusion is changing them.`,
        },
        {
          title: `Machine perfusion`,
          content: `**Static cold storage** in an icebox remains the cheapest and most widely used method. **Hypothermic machine perfusion** pumps cold solution through the kidney or liver; for deceased-donor kidneys it reduces delayed graft function compared with cold storage. **Normothermic machine perfusion** keeps the liver, heart or lung warm, oxygenated and metabolically active outside the body, allowing viability testing (lactate clearance, bile production) before implantation, and extends the safe preservation period. **Normothermic regional perfusion** restores oxygenated circulation to the abdominal organs within the DCD donor after death is declared. These techniques are costly but have widened the use of marginal organs in high-income countries.`,
        },
      ],
    },
    {
      title: `Rejection: Types, Diagnosis and Treatment`,
      content: `Rejection is classified by its timing and, more usefully, by its mechanism, because treatment follows mechanism.

| Type | Timing | Mechanism | Pathology | Outcome |
| --- | --- | --- | --- | --- |
| Hyperacute | Minutes to hours, often on the table | Preformed antibodies (ABO or anti-HLA) bind endothelium, activate complement | Thrombosis, neutrophil infiltration, haemorrhagic infarction | Irreversible; graft removed. Prevented by ABO matching and negative crossmatch |
| Accelerated acute | 2–5 days | Memory B and T cell response in a sensitised recipient | Mixed antibody and cellular injury | Often severe; needs aggressive therapy |
| Acute T-cell mediated (cellular) | Days to months, most within the first 3–6 months | Effector T cells infiltrate graft | Interstitial inflammation, tubulitis, endarteritis | Usually reversible with steroid pulses or T-cell depletion |
| Acute antibody-mediated | Days to months; may be late if de novo DSA form | Donor-specific antibodies | Microvascular inflammation, C4d deposition, thrombotic microangiopathy | Harder to treat; worse prognosis |
| Chronic (chronic active antibody-mediated and chronic vascular) | Months to years | Mainly antibody-mediated plus non-immune injury | Transplant glomerulopathy, arterial intimal fibrosis, interstitial fibrosis and tubular atrophy | Slow, largely irreversible decline |`,
      subsections: [
        {
          title: `Recognising acute rejection`,
          content: `With modern immunosuppression, acute rejection is usually silent. In a kidney recipient it typically presents only as a **rise in serum creatinine**, sometimes with reduced urine output, weight gain, hypertension or proteinuria. The classical picture of fever, graft swelling and tenderness belongs to the era before calcineurin inhibitors and to severe rejection. In the liver it appears as rising transaminases, bilirubin and alkaline phosphatase; in the heart as arrhythmia or heart failure, often detected only on surveillance endomyocardial biopsy; in the lung as falling spirometry.

Rejection is a diagnosis of exclusion until biopsy confirms it. Every rise in creatinine after kidney transplant must be investigated systematically, because the causes are many and the treatments opposite (see the kidney section).`,
        },
        {
          title: `Biopsy and the Banff classification`,
          content: `**Percutaneous ultrasound-guided core biopsy** of the graft is the gold standard for diagnosing rejection. The kidney lies superficially in the iliac fossa, so biopsy is straightforward; the main risk is bleeding. Two cores are taken, examined by light microscopy, immunohistochemistry for C4d and for SV40 (to exclude BK polyomavirus nephropathy), and sometimes electron microscopy.

Kidney biopsies are reported using the **Banff classification**, revised at regular meetings. In outline:

- **T-cell mediated rejection** is graded by interstitial inflammation and tubulitis (grade IA and IB) and by arterial involvement: intimal arteritis (grade IIA and IIB) or transmural arteritis with fibrinoid necrosis (grade III). Vascular grades carry a worse prognosis.
- **Antibody-mediated rejection** requires three elements: histological evidence of acute injury (microvascular inflammation in glomeruli or peritubular capillaries, arteritis, or thrombotic microangiopathy), evidence of antibody interaction with endothelium (C4d staining or significant microvascular inflammation), and serological evidence of donor-specific antibodies. Since the 2017 revision, linear C4d staining of peritubular capillaries can substitute for detectable donor-specific antibody when the other criteria are met.
- **Borderline changes** suspicious for T-cell mediated rejection are a recognised category that many units treat.
- Chronic lesions are scored separately, including transplant glomerulopathy and interstitial fibrosis with tubular atrophy (IF/TA).`,
        },
        {
          title: `Treatment of rejection`,
          content: `**Acute T-cell mediated rejection**

1. Confirm by biopsy where possible; exclude infection.
2. Pulsed intravenous methylprednisolone, commonly 250–500 mg daily for 3 days (protocols vary), then return to the maintenance steroid dose.
3. Check adherence and calcineurin inhibitor levels; optimise maintenance therapy (for example change cyclosporine to tacrolimus, add or increase mycophenolate).
4. For steroid-resistant or vascular (Banff grade II–III) rejection, give a T-cell depleting antibody such as rabbit anti-thymocyte globulin, with antiviral and Pneumocystis prophylaxis.

**Acute antibody-mediated rejection**

1. Steroid pulses.
2. Plasma exchange to remove donor-specific antibody, usually with intravenous immunoglobulin.
3. Additional agents in selected cases: rituximab (anti-CD20), bortezomib (proteasome inhibitor acting on plasma cells) or complement inhibition with eculizumab; evidence for each is limited and practice differs between centres.
4. Optimise maintenance immunosuppression with tacrolimus.

**Chronic rejection** has no reliably effective treatment. Management concentrates on adherence, adequate tacrolimus exposure, control of blood pressure, proteinuria and lipids, and preparation for dialysis or re-transplantation as function declines.`,
        },
      ],
    },
    {
      title: `Immunosuppression`,
      content: `Immunosuppression is given in three phases: **induction** around the time of transplant, when the risk of rejection is highest; **maintenance**, lifelong; and **treatment of rejection**. The aim is the least immunosuppression that prevents rejection, because every drug adds infection, malignancy and specific toxicity. Combination therapy uses drugs acting at different points of the three-signal pathway, allowing lower doses of each.`,
      subsections: [
        {
          title: `Induction agents`,
          content: `| Agent | Mechanism | Typical use | Notes |
| --- | --- | --- | --- |
| Basiliximab | Chimeric monoclonal antibody against CD25 (IL-2 receptor alpha chain); non-depleting | Standard and low immunological risk recipients | Usually 20 mg IV on the day of surgery and on day 4 in adults; very few side effects |
| Rabbit anti-thymocyte globulin | Polyclonal antibody causing profound T-cell depletion | High-risk recipients (sensitised, re-transplant, delayed graft function), steroid-resistant rejection | Dosing commonly about 1–1.5 mg/kg per dose for several doses; first-dose cytokine release, leucopenia, thrombocytopenia, higher CMV and PTLD risk |
| Alemtuzumab | Anti-CD52 monoclonal, depletes T and B cells | Steroid-minimisation protocols in some centres | Off-label in transplantation; prolonged lymphopenia |
| Methylprednisolone | Broad anti-inflammatory | Intraoperative bolus in almost all protocols | Given before reperfusion, doses vary by centre |`,
        },
        {
          title: `Maintenance drugs`,
          content: `The commonest maintenance regimen worldwide is **triple therapy: tacrolimus, mycophenolate and prednisolone**.

| Drug class and examples | Mechanism | Principal toxicities |
| --- | --- | --- |
| Calcineurin inhibitors: tacrolimus, cyclosporine | Bind FKBP12 (tacrolimus) or cyclophilin (cyclosporine); the complex inhibits calcineurin, blocking NFAT and IL-2 transcription | Nephrotoxicity (acute vasoconstriction and chronic arteriolar hyalinosis), hypertension, hyperkalaemia, hypomagnesaemia, tremor and neurotoxicity, post-transplant diabetes (more with tacrolimus), thrombotic microangiopathy; gum hypertrophy and hirsutism with cyclosporine |
| Antiproliferatives: mycophenolate mofetil or mycophenolic acid, azathioprine | Mycophenolate inhibits inosine monophosphate dehydrogenase, blocking de novo purine synthesis on which lymphocytes depend; azathioprine is a purine analogue | Mycophenolate: diarrhoea, nausea, leucopenia, anaemia, teratogenicity. Azathioprine: myelosuppression, hepatotoxicity, pancreatitis |
| Corticosteroids: prednisolone | Block cytokine gene transcription, broad anti-inflammatory action | Diabetes, hypertension, weight gain, osteoporosis, avascular necrosis of the femoral head, cataract, poor wound healing, growth retardation in children |
| mTOR inhibitors: sirolimus, everolimus | Inhibit mTOR, blocking signal 3 and cell-cycle progression | Impaired wound healing and lymphocele, proteinuria, mouth ulcers, hyperlipidaemia, pneumonitis; have anti-cancer properties and are used after skin cancer |
| Co-stimulation blocker: belatacept | CTLA4-Ig fusion protein blocks CD80/CD86–CD28 | Avoids CNI nephrotoxicity; higher early rejection; contraindicated in EBV-seronegative recipients because of PTLD risk; intravenous |

Typical starting doses in adults, to be adjusted to local protocol: tacrolimus about 0.1–0.2 mg/kg/day orally in two divided doses when combined with induction and mycophenolate (product labels allow up to 0.3 mg/kg/day), titrated to whole-blood trough levels (many protocols aim for roughly 8–12 ng/mL in the first three months and 5–8 ng/mL thereafter, while low-exposure regimens aim lower; targets differ between centres and assays); mycophenolate mofetil 500 mg–1 g orally twice daily; prednisolone tapering from about 20–30 mg daily to 5–10 mg daily over the first weeks to months, with some centres withdrawing steroids early.`,
        },
        {
          title: `Monitoring and drug interactions`,
          content: `Tacrolimus has a **narrow therapeutic index** and wide variation in absorption. Many people of African ancestry carry the CYP3A5 expresser genotype and metabolise tacrolimus faster, so they often need higher doses to reach target levels. Trough levels must be measured regularly, especially after any change of brand, since generic preparations are not always interchangeable.

Calcineurin and mTOR inhibitors are metabolised by **CYP3A4** and transported by P-glycoprotein, which produces dangerous interactions:

| Effect on tacrolimus level | Drugs |
| --- | --- |
| Increase (risk of toxicity) | Azole antifungals (fluconazole, ketoconazole, voriconazole), macrolides (clarithromycin, erythromycin), diltiazem and verapamil, some HIV protease inhibitors, grapefruit |
| Decrease (risk of rejection) | Rifampicin and rifabutin, carbamazepine, phenytoin, phenobarbital, St John's wort, efavirenz |

Rifampicin is the classic trap in Nigeria: a recipient started on standard antituberculous therapy can lose tacrolimus levels within days and reject the graft. Rifabutin is preferred where available, and levels must be monitored closely whichever regimen is used. Another classic interaction: **allopurinol or febuxostat with azathioprine** blocks its metabolism by xanthine oxidase and causes severe marrow suppression.`,
        },
        {
          title: `Adherence and cost`,
          content: `Non-adherence is a leading cause of late graft loss, particularly in adolescents and in patients who pay for their own drugs. Every clinic visit should include a frank conversation about missed doses, cost and side effects, and an assessment of whether the regimen can be simplified (once-daily prolonged-release tacrolimus, fewer tablets). Variability in tacrolimus levels between visits is a useful marker of erratic adherence.`,
        },
      ],
    },
    {
      title: `Kidney Transplantation`,
      content: `Kidney transplantation is the commonest transplant worldwide and the one most trainees in Nigeria will see. It offers patients with end-stage kidney disease better survival, quality of life and freedom from dialysis, and it is the most cost-effective long-term renal replacement therapy.`,
      subsections: [
        {
          title: `Recipient selection`,
          content: `Any patient with chronic kidney disease stage 5 (eGFR below 15 mL/min/1.73 m²) or approaching it should be considered. **Pre-emptive transplantation** before dialysis starts gives the best results, because time on dialysis independently worsens graft and patient survival.

**Contraindications**

- Active malignancy, or recent cancer without an adequate disease-free interval (which varies with tumour type).
- Active untreated infection, including active tuberculosis.
- Severe uncorrectable cardiac or pulmonary disease, or other illness that gives a short life expectancy.
- Persistent non-adherence or active substance misuse.
- Inability to undergo the operation, for example severe iliac atherosclerosis without a usable artery.

Treated, controlled HIV infection with an undetectable viral load and adequate CD4 count is no longer a contraindication in experienced centres, although interactions between antiretrovirals and immunosuppressants must be managed. Chronic hepatitis B is managed with antiviral therapy, and hepatitis C is now treated with direct-acting antivirals.

**Evaluation** includes cardiovascular risk assessment (ECG, echocardiography and stress testing in diabetics and older patients), screening for HIV, hepatitis B and C, CMV, EBV, VZV, syphilis and latent tuberculosis, dental review, age-appropriate cancer screening, assessment of the lower urinary tract (a voiding cystourethrogram or urodynamics if there is a history of urological disease, valves or neurogenic bladder), and imaging of the iliac vessels where there is peripheral vascular disease. Native nephrectomy is needed only for specific reasons such as recurrent infection, very large polycystic kidneys or uncontrolled hypertension.`,
        },
        {
          title: `The operation`,
          content: `The kidney is placed heterotopically in the iliac fossa, usually the right because the external iliac vein lies more superficially there.

1. **Back-table preparation**: under ice, the kidney is freed of excess fat, the vessels are prepared and tributaries ligated, multiple arteries are reconstructed onto a single patch or joined together, and the ureter is preserved with its periureteric tissue (the "golden triangle" between the lower pole and ureter carries its blood supply).
2. **Incision**: a curved lower quadrant (Rutherford Morison or hockey-stick) incision; the muscles are divided and the peritoneum swept medially to expose the external iliac vessels extraperitoneally. The inferior epigastric vessels may be divided; in women the round ligament is divided, in men the spermatic cord is preserved.
3. **Venous anastomosis**: renal vein end-to-side to the external iliac vein.
4. **Arterial anastomosis**: renal artery (with or without an aortic Carrel patch from a deceased donor) end-to-side to the external iliac artery; alternatively end-to-end to the internal iliac artery.
5. **Reperfusion**: clamps are released after methylprednisolone and adequate filling; the kidney should turn pink and firm, and often produces urine on the table.
6. **Ureteric implantation**: an extravesical ureteroneocystostomy (Lich–Gregoir technique) over a double-J stent, creating a short submucosal tunnel to reduce reflux. The stent is usually removed cystoscopically after about 4–6 weeks.
7. **Closure** with a drain in many centres.

Intraoperative care aims for good graft perfusion: adequate central filling, avoidance of hypotension, and a mean arterial pressure that keeps the new kidney perfused.`,
        },
        {
          title: `Early postoperative care`,
          content: `- **Fluids**: urine output in a living-donor graft may be several litres a day initially. Replacement is commonly hourly output plus a basal volume as crystalloid, with frequent electrolyte checks.
- **Graft monitoring**: hourly urine output, daily creatinine and electrolytes, early **Doppler ultrasound** to confirm arterial and venous flow and exclude collections and hydronephrosis.
- **A sudden fall in urine output** is first a catheter problem: flush the catheter. If output remains low, check volume status and perform urgent Doppler to exclude vascular thrombosis.
- **Immunosuppression** started as per protocol, with tacrolimus levels from the second or third day.
- **Prophylaxis**: co-trimoxazole against Pneumocystis and urinary infection, CMV prophylaxis according to donor and recipient serostatus, and antifungal prophylaxis in some units; thromboprophylaxis balanced against bleeding.`,
        },
        {
          title: `Surgical complications`,
          content: `| Complication | Timing | Clinical clues | Diagnosis | Management |
| --- | --- | --- | --- | --- |
| Haemorrhage | First 24–48 h | Tachycardia, falling haemoglobin, wound swelling, drain output | Ultrasound, clinical | Correct coagulopathy; re-explore if unstable |
| Renal artery thrombosis | Usually first week | Abrupt anuria, rising creatinine | Doppler: no arterial flow | Immediate exploration; graft usually lost |
| Renal vein thrombosis | Usually first week | Sudden pain and swelling over graft, haematuria, anuria | Doppler: absent venous flow, reversed diastolic arterial flow | Emergency thrombectomy rarely saves graft; nephrectomy often needed |
| Urine leak | First weeks | Falling urine output, rising drain output, pain, fluid collection | Drain fluid creatinine much higher than serum | Catheter drainage, nephrostomy and stent; surgical repair for large or distal leaks |
| Ureteric stenosis | Weeks to months | Rising creatinine, hydronephrosis | Ultrasound, nephrostogram | Nephrostomy, balloon dilatation and stent, or surgical reimplantation |
| Lymphocele | Weeks to months | Swelling, leg oedema, hydronephrosis from compression | Ultrasound; fluid creatinine equals serum | Observe if small; percutaneous drainage; laparoscopic peritoneal fenestration if recurrent |
| Transplant renal artery stenosis | Months | Refractory hypertension, rising creatinine, bruit, flash pulmonary oedema | Doppler (high peak systolic velocity), CT or MR angiography | Angioplasty and stenting |
| Wound infection and hernia | Any | Obesity, steroids and mTOR inhibitors increase risk | Clinical | Standard care; delay mTOR inhibitors after surgery |

Comparing the creatinine in drain fluid with serum creatinine is the simple bedside test that distinguishes a urine leak (drain fluid creatinine many times the serum level) from a lymphocele or serous fluid (equal to serum).`,
        },
        {
          title: `The rising creatinine`,
          content: `A rise in creatinine is the commonest problem in kidney transplant follow-up, and its differential diagnosis is a favourite examination question.

| Category | Causes | Clues and tests |
| --- | --- | --- |
| Prerenal | Dehydration, diarrhoea (often from mycophenolate), hypotension, overdiuresis | History, postural blood pressure, response to fluid |
| Drug toxicity | Calcineurin inhibitor toxicity; ACE inhibitors, NSAIDs, contrast | High tacrolimus trough level; tremor; biopsy shows arteriolar hyalinosis or isometric vacuolation |
| Rejection | T-cell mediated or antibody-mediated | Adherence history, DSA, biopsy |
| Obstruction | Ureteric stenosis, blocked stent, lymphocele compression, clot | Ultrasound shows hydronephrosis |
| Urine leak | Anastomotic leak or ureteric necrosis | Collection on ultrasound; drain fluid creatinine |
| Vascular | Arterial or venous thrombosis early; renal artery stenosis late | Doppler |
| Infection | Urinary tract infection, graft pyelonephritis, BK polyomavirus nephropathy, CMV | Urine culture; plasma BK PCR; biopsy SV40 staining |
| Recurrent or de novo disease | FSGS, IgA nephropathy, membranous nephropathy, diabetic nephropathy | Proteinuria, biopsy |

A practical sequence: check hydration and drug levels, examine and culture the urine, perform Doppler ultrasound, and then biopsy if the cause is still unclear. **Delayed graft function** in the first week is managed with dialysis as needed while ensuring that the arteries and veins are patent; persistent DGF beyond about a week warrants biopsy because rejection can hide behind it.`,
        },
        {
          title: `Outcomes`,
          content: `Short-term results are excellent in experienced centres: one-year kidney graft survival above 90% is now usual, with living-donor grafts doing better than deceased-donor grafts. Long-term graft survival has improved more slowly, because chronic antibody-mediated injury, non-adherence and death with a functioning graft (mainly from cardiovascular disease, infection and cancer) remain the main causes of loss. A graft that fails can be followed by re-transplantation, though the recipient is often sensitised.`,
        },
      ],
    },
    {
      title: `Liver Transplantation`,
      content: `Liver transplantation is the only definitive treatment for acute liver failure and decompensated end-stage chronic liver disease, and for selected liver tumours. It is not yet routinely performed in Nigeria, but surgeons must know when to refer, how patients are selected and what complications to expect in returning recipients.`,
      subsections: [
        {
          title: `Indications`,
          content: `| Group | Examples |
| --- | --- |
| Chronic liver disease | Cirrhosis from hepatitis B or C, alcohol-related liver disease, metabolic dysfunction-associated steatotic liver disease, autoimmune hepatitis, primary biliary cholangitis, primary sclerosing cholangitis |
| Acute liver failure | Paracetamol overdose, viral hepatitis (A, B, E), drug-induced liver injury, Wilson disease, acute fatty liver of pregnancy, seronegative hepatitis |
| Liver tumours | Hepatocellular carcinoma within selection criteria; hepatoblastoma in children; selected others in specialist centres |
| Metabolic disease | Wilson disease, primary hyperoxaluria (often with kidney), familial amyloid polyneuropathy, urea cycle defects |
| Children | Biliary atresia (commonest paediatric indication, usually after a failed Kasai portoenterostomy), metabolic disorders, acute liver failure |

Hepatitis B related cirrhosis and hepatocellular carcinoma are particularly relevant in West Africa, where hepatitis B infection is highly endemic. Post-transplant prophylaxis with nucleos(t)ide analogues, with or without hepatitis B immunoglobulin, prevents recurrence in most recipients.`,
        },
        {
          title: `Selection and scoring systems`,
          content: `**MELD (Model for End-stage Liver Disease)** uses serum bilirubin, INR and creatinine to predict three-month mortality in chronic liver disease; MELD-Na adds serum sodium, and newer versions add sex and albumin. It replaced the more subjective Child–Turcotte–Pugh score for organ allocation in many countries. Referral for assessment is generally recommended when MELD reaches about 15, or earlier if there is decompensation (ascites, variceal bleeding, encephalopathy, hepatorenal syndrome).

**King's College Hospital criteria** identify acute liver failure that will probably be fatal without transplantation:

| Paracetamol-induced | Non-paracetamol |
| --- | --- |
| Arterial pH below 7.30 after resuscitation, OR all three of: INR above 6.5, creatinine above 300 µmol/L, and grade III–IV encephalopathy | INR above 6.5 alone, OR any three of: age under 10 or over 40 years; unfavourable cause (seronegative hepatitis or drug reaction); jaundice for more than 7 days before encephalopathy; INR above 3.5; bilirubin above 300 µmol/L |

**Milan criteria** select patients with hepatocellular carcinoma who achieve survival comparable to non-cancer indications: a single tumour up to 5 cm in diameter, or up to three tumours each no larger than 3 cm, with no macrovascular invasion and no extrahepatic spread (Mazzaferro and colleagues, 1996). Expanded criteria such as the UCSF criteria are used in some programmes, sometimes after downstaging with locoregional therapy.

**Contraindications to liver transplantation** include extrahepatic malignancy, hepatocellular carcinoma with macrovascular invasion or extrahepatic spread, uncontrolled sepsis, severe cardiopulmonary disease, severe portopulmonary hypertension that does not respond to treatment, active alcohol or substance misuse without commitment to abstinence, and lack of social support to sustain lifelong follow-up. Hepatopulmonary syndrome, in contrast, is an indication rather than a contraindication, because it usually resolves after transplant.`,
        },
        {
          title: `The operation`,
          content: `Liver transplantation has three phases. The **hepatectomy** (dissection phase) removes the diseased liver in a patient with portal hypertension and coagulopathy, often the most haemorrhagic part. The **anhepatic phase** follows, in which the recipient has no liver; either the retrohepatic inferior vena cava is removed and replaced with the donor cava (classical technique, sometimes with veno-venous bypass), or the recipient cava is preserved and the donor cava joined to the recipient hepatic vein confluence (**piggyback** technique), which maintains venous return. **Implantation and reperfusion** involve the caval or hepatic vein anastomosis, the portal vein anastomosis, reperfusion of the graft (when hyperkalaemia, acidosis and post-reperfusion hypotension may occur), the hepatic artery anastomosis and finally the bile duct reconstruction, either duct-to-duct or by Roux-en-Y hepaticojejunostomy when the recipient duct is diseased or in small children.

**Split and living-donor liver transplantation** exploit the liver's segmental anatomy and capacity to regenerate. A deceased-donor liver may be split into a left lateral segment for a child and an extended right lobe for an adult. In living donation, an adult usually receives a right lobe and a child the left lateral segment. The graft must be large enough: a graft-to-recipient weight ratio of at least about 0.8% is the usual minimum to avoid **small-for-size syndrome** (cholestasis, ascites and coagulopathy from portal hyperperfusion). The donor operation carries a real risk of death, estimated at around 0.2% for right-lobe donation, and a substantial complication rate, which makes donor consent particularly important.`,
        },
        {
          title: `Complications`,
          content: `| Complication | Features | Management |
| --- | --- | --- |
| Primary non-function | Graft fails from the start: rising lactate, coagulopathy, encephalopathy, hypoglycaemia, very high transaminases | Urgent re-transplantation |
| Hepatic artery thrombosis | Most feared vascular complication; more common in children and with small arteries; causes biliary necrosis because the bile ducts depend on arterial supply | Doppler surveillance; early revascularisation or re-transplantation |
| Portal vein thrombosis or stenosis | Graft dysfunction, ascites, variceal bleeding | Thrombectomy, interventional radiology |
| Biliary leak and stricture | Commonest technical complications; anastomotic or ischaemic (non-anastomotic) strictures | ERCP and stenting; percutaneous drainage; surgical revision |
| Acute rejection | Rising liver enzymes in the first weeks | Biopsy; steroid pulse; liver allografts are relatively tolerant and rarely lost to rejection |
| Recurrent disease | Hepatitis B or C, autoimmune and cholestatic disease, alcohol relapse, HCC recurrence | Antiviral prophylaxis and treatment; surveillance |
| Renal impairment | From hepatorenal syndrome, perioperative injury and calcineurin inhibitors | CNI minimisation, often with everolimus or mycophenolate |`,
        },
      ],
    },
    {
      title: `Heart, Lung, Pancreas, Intestine and Composite Grafts`,
      content: `These transplants are performed in a limited number of specialist centres worldwide and not yet in Nigeria. Their principles are examined at Part II level, and recipients present at home with complications.`,
      subsections: [
        {
          title: `Heart and lung transplantation`,
          content: `**Heart transplantation** is offered for end-stage heart failure despite optimal medical and device therapy, typically with severe symptoms and poor exercise capacity, in patients without fixed pulmonary hypertension (which would cause acute right ventricular failure of the donor heart), active infection or major comorbidity. Common causes are dilated and ischaemic cardiomyopathy. Rejection is monitored by surveillance endomyocardial biopsy. The main long-term problem is **cardiac allograft vasculopathy**, a diffuse concentric intimal proliferation of the coronary arteries; because the transplanted heart is denervated, ischaemia is often painless and presents with heart failure, arrhythmia or sudden death.

**Lung transplantation** (single or bilateral) treats end-stage chronic obstructive pulmonary disease, idiopathic pulmonary fibrosis, cystic fibrosis (always bilateral because of infection) and pulmonary arterial hypertension. The lung is exposed to the environment, so infection and rejection are frequent. **Chronic lung allograft dysfunction**, mostly bronchiolitis obliterans syndrome, limits long-term survival, which is the shortest of the major solid organs.`,
        },
        {
          title: `Pancreas and islet transplantation`,
          content: `Pancreas transplantation restores endogenous insulin secretion in type 1 diabetes. The commonest form is **simultaneous pancreas–kidney (SPK)** transplantation for patients with type 1 diabetes and end-stage kidney disease; pancreas after kidney and pancreas alone are less common. The pancreas is implanted with a segment of donor duodenum; exocrine secretions are drained into the small bowel (enteric drainage, now standard) or into the bladder (bladder drainage, which allows urinary amylase monitoring but causes cystitis, haematuria and metabolic acidosis from bicarbonate loss). Graft thrombosis and pancreatitis are the main early complications. **Islet transplantation**, infusing isolated islets into the portal vein, is less invasive but usually needs islets from more than one donor.`,
        },
        {
          title: `Intestinal transplantation`,
          content: `Intestinal transplantation, alone or with the liver as a multivisceral graft, is reserved for intestinal failure with life-threatening complications of parenteral nutrition (loss of central venous access, recurrent line sepsis, parenteral nutrition-associated liver disease). The intestine carries a large lymphoid mass, so rejection and graft-versus-host disease are more frequent than with other organs.`,
        },
        {
          title: `Vascularised composite allotransplantation`,
          content: `Hand, face, abdominal wall, penile and uterine transplants combine skin, muscle, bone, nerve and vessels. They are performed to improve quality of life rather than save life, so the balance of benefit against lifelong immunosuppression is debated. Skin is the most immunogenic component, and rejection is visible as erythematous maculopapular rash, which allows early treatment, often with topical tacrolimus and steroid. Functional recovery depends on nerve regeneration and intensive rehabilitation. These procedures illustrate the overlap of transplantation and reconstructive microsurgery; uterine transplantation has produced live births.`,
        },
      ],
    },
    {
      title: `Infection After Transplantation`,
      content: `Infection is a leading cause of death after transplantation, and the immunosuppressed patient presents atypically: fever may be absent, signs are muted and multiple infections coexist. The risk at any time depends on the **net state of immunosuppression** (drug doses, lymphocyte depletion, neutropenia, diabetes, uraemia, breached mucosa and catheters) and the **epidemiological exposures** (donor, hospital, community, travel).`,
      subsections: [
        {
          title: `The timeline of infection`,
          content: `| Period | Typical infections | Explanation |
| --- | --- | --- |
| First month | Surgical site infection, pneumonia, urinary tract infection, line sepsis, Clostridioides difficile, candida; donor-derived infections | Hospital and surgical infections, not yet opportunistic |
| 1–6 months (without prophylaxis) | CMV, Pneumocystis jirovecii pneumonia, Listeria, Nocardia, Toxoplasma, Aspergillus, reactivation of tuberculosis, hepatitis B and C, BK polyomavirus | Peak cumulative immunosuppression; viral immunomodulation |
| After 6 months | Community-acquired pneumonia and urinary infection; late CMV after prophylaxis stops; EBV-associated PTLD; skin viral infections; tuberculosis | Lower stable immunosuppression, but higher in those treated for rejection |

Prophylaxis has shifted the timeline: CMV disease, for example, now often appears shortly after prophylaxis stops.`,
        },
        {
          title: `Cytomegalovirus`,
          content: `CMV is the most important viral pathogen after solid organ transplantation. The highest risk is the seronegative recipient of an organ from a seropositive donor (**D+/R−**), followed by seropositive recipients who receive T-cell depleting antibodies. In much of Africa most adults are CMV seropositive, so D+/R− mismatch is less frequent than in Europe, but reactivation is common.

CMV causes a viral syndrome (fever, malaise, leucopenia, thrombocytopenia) or tissue-invasive disease (hepatitis, colitis, oesophagitis, pneumonitis, retinitis), and indirectly increases rejection and other opportunistic infections. Prevention is by **universal prophylaxis** with oral valganciclovir (commonly 900 mg daily, adjusted for renal function, for about 3–6 months depending on risk) or by **pre-emptive therapy**, monitoring blood CMV PCR and treating when viraemia appears. Treatment of disease is intravenous ganciclovir 5 mg/kg twice daily (renally adjusted) or oral valganciclovir 900 mg twice daily in mild disease, with reduction of immunosuppression.`,
        },
        {
          title: `Other important infections`,
          content: `- **Pneumocystis jirovecii pneumonia**: hypoxia out of proportion to chest signs. Prevented by co-trimoxazole for at least 6–12 months after transplant and after rejection treatment.
- **BK polyomavirus**: reactivates in the kidney graft causing nephropathy (rising creatinine, tubular damage) and ureteric stenosis. Screen plasma BK PCR in the first year; treat by reducing immunosuppression.
- **Tuberculosis**: in endemic settings, much more common in recipients than in the general population, often extrapulmonary or disseminated. Screen before transplant; treat latent infection (isoniazid preventive therapy is commonly used); remember the rifampicin–tacrolimus interaction.
- **Hepatitis B**: recipients who are HBsAg positive need lifelong antiviral therapy to prevent flares; those who are core antibody positive need monitoring or prophylaxis.
- **Fungal infections**: candida, cryptococcus, aspergillus and endemic mycoses.
- **Malaria and other tropical infections**: may be transmitted by the donor organ or blood transfusion; strongyloides hyperinfection can occur after steroids, so empirical treatment with ivermectin before transplant is advised for recipients from endemic regions.
- **Vaccination**: complete vaccinations before transplant; **live vaccines** (yellow fever, oral polio, MMR, varicella, BCG) are contraindicated after transplant. Inactivated influenza, pneumococcal and hepatitis B vaccines are given.`,
        },
      ],
    },
    {
      title: `Malignancy and Long-term Complications`,
      content: `As acute rejection has become uncommon, the long-term problems of transplantation are those of chronic immunosuppression and of the underlying disease. Death with a functioning graft, chiefly from cardiovascular disease, infection and cancer, is now a major cause of graft loss.`,
      subsections: [
        {
          title: `Cancer after transplantation`,
          content: `Transplant recipients have an increased risk of cancer, especially cancers driven by viruses, because immune surveillance is impaired.

| Cancer | Association | Key points |
| --- | --- | --- |
| Non-melanoma skin cancer | Ultraviolet light, human papillomavirus, azathioprine, cumulative immunosuppression | Commonest cancer in fair-skinned recipients; squamous cell carcinoma outnumbers basal cell carcinoma (the reverse of the general population) and behaves aggressively. Less common in dark skin but still occurs |
| Kaposi sarcoma | Human herpesvirus 8 | Relatively more common in recipients from Africa and the Mediterranean; often regresses with reduced immunosuppression and switch to an mTOR inhibitor |
| Post-transplant lymphoproliferative disorder | Epstein–Barr virus in most early cases | Highest risk in EBV-seronegative recipients (often children) and after T-cell depletion; presents with lymphadenopathy, graft infiltration or extranodal masses (gut, brain) |
| Anogenital and cervical cancer | Human papillomavirus | Regular cervical screening in women |
| Hepatocellular carcinoma | Hepatitis B and C | Surveillance in infected recipients |
| Renal cell carcinoma | Acquired cystic disease of native kidneys | Ultrasound of native kidneys |

**Post-transplant lymphoproliferative disorder (PTLD)** ranges from polyclonal B-cell proliferation to monomorphic lymphoma. Diagnosis is by biopsy and EBV viral load. Management starts with **reduction of immunosuppression**, then rituximab for CD20-positive disease, with chemotherapy (for example R-CHOP) for aggressive or non-responding disease.

For the plastic and general surgeon, practical lessons are to examine the skin at every review, excise suspicious lesions early with adequate margins, counsel on sun protection, and discuss with the transplant team switching to an mTOR inhibitor in patients with multiple skin cancers.`,
        },
        {
          title: `Cardiovascular and metabolic disease`,
          content: `Cardiovascular disease is the leading cause of death with a functioning kidney graft. Risk factors accumulate: pre-existing kidney disease, hypertension (from CNIs and steroids), **post-transplant diabetes mellitus** (tacrolimus and steroids), dyslipidaemia (steroids, CNIs and especially mTOR inhibitors), obesity and anaemia. Management follows general population guidelines with care over drug interactions: statins are used, but simvastatin levels rise with cyclosporine; blood pressure is controlled, often with dihydropyridine calcium channel blockers (amlodipine has at most a modest effect on tacrolimus levels, whereas diltiazem and verapamil raise them markedly).`,
        },
        {
          title: `Bone, blood and other problems`,
          content: `- **Bone disease**: persistent hyperparathyroidism (tertiary hyperparathyroidism may need parathyroidectomy), steroid-induced osteoporosis and **avascular necrosis of the femoral head**, which presents as hip or groin pain.
- **Haematological**: anaemia, leucopenia from mycophenolate, azathioprine, valganciclovir and co-trimoxazole; post-transplant erythrocytosis.
- **Gout**: hyperuricaemia from CNIs and diuretics; remember the azathioprine–allopurinol interaction.
- **Recurrent original disease**: focal segmental glomerulosclerosis may recur within days; IgA nephropathy and diabetic nephropathy recur more slowly.`,
        },
        {
          title: `Surgery in a transplant recipient`,
          content: `General surgeons often operate on transplant recipients for unrelated problems. Principles:

- Inform the transplant team; continue immunosuppression perioperatively, using intravenous equivalents or nasogastric administration if the patient cannot swallow, and check tacrolimus levels.
- Consider **stress-dose steroids** in patients on long-term prednisolone with haemodynamic instability (guidance on routine supplementation differs).
- Signs of peritonitis are blunted by steroids; have a low threshold for CT imaging.
- Avoid nephrotoxins (NSAIDs, aminoglycosides, contrast without hydration) and check interactions of every new antibiotic.
- Know where the graft is: avoid incisions or stomas over a kidney in the iliac fossa, and protect the transplant ureter in pelvic surgery.
- Wound healing is slower on steroids and mTOR inhibitors; use careful closure and consider delayed suture removal.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `Transplantation in special groups follows the same principles but with distinct priorities.`,
      subsections: [
        {
          title: `Children`,
          content: `Kidney transplantation is the best treatment for children with end-stage kidney disease, because dialysis impairs growth, development and schooling. Common causes are congenital anomalies of the kidney and urinary tract (including posterior urethral valves), glomerular disease and hereditary disorders. Lower urinary tract dysfunction must be corrected or managed (for example with clean intermittent catheterisation or augmentation) before transplant.

Small children often receive an adult kidney placed intraperitoneally or retroperitoneally with anastomoses to the aorta and IVC; the adult kidney demands a large share of the child's cardiac output, so generous fluid loading is needed at reperfusion. Children are more often EBV and CMV seronegative, so PTLD and primary CMV are greater risks. Steroid minimisation helps growth. **Adolescence** is the period of greatest non-adherence and graft loss, and structured transition to adult services is essential. In liver transplantation, **biliary atresia** is the commonest indication, and hepatic artery thrombosis is more frequent because of small vessel size.`,
        },
        {
          title: `Older adults`,
          content: `Age alone is not a contraindication; selection depends on physiological fitness, frailty and comorbidity, especially cardiovascular disease and cancer. Older recipients have fewer rejection episodes, reflecting immunosenescence, but more infection and malignancy, so lower immunosuppression targets are often used. Organs from older donors are often allocated to older recipients.`,
        },
        {
          title: `Pregnancy after transplantation`,
          content: `Successful kidney transplantation restores fertility in women with end-stage kidney disease, so contraception must be discussed early. Pregnancy is generally advised **after at least one to two years** of stable graft function, with no recent rejection, acceptable blood pressure, minimal proteinuria and stable immunosuppressive levels.

- **Mycophenolate is teratogenic** (miscarriage, facial and ear malformations) and must be stopped and replaced, usually by azathioprine, at least 6 weeks before conception. mTOR inhibitors are also stopped.
- Tacrolimus, cyclosporine, azathioprine and prednisolone are continued; tacrolimus levels fall in pregnancy and must be monitored.
- Pregnancies are high risk: pre-eclampsia, preterm birth, low birth weight and urinary infection are more common. Care is shared between obstetrician, nephrologist and transplant surgeon.
- The pelvic kidney rarely obstructs labour; **vaginal delivery is preferred**, with caesarean section for obstetric indications. At caesarean, the surgeon must know the position of the graft and ureter.
- Breastfeeding is generally considered acceptable with prednisolone, azathioprine and tacrolimus, but not with mycophenolate or mTOR inhibitors.`,
        },
      ],
    },
    {
      title: `Ethics, Law and Practice in Resource-limited Settings`,
      content: `Transplantation depends on the gift of an organ, and its legitimacy depends on public trust. Ethical failures harm not only individuals but whole programmes.`,
      subsections: [
        {
          title: `International principles`,
          content: `- **WHO Guiding Principles on Human Cell, Tissue and Organ Transplantation** (endorsed by the World Health Assembly in 2010): consent, prohibition of payment for organs, priority for deceased donation, protection of minors and incapacitated persons, equitable allocation, and traceability.
- **Declaration of Istanbul on Organ Trafficking and Transplant Tourism** (2008, updated 2018): condemns trafficking and commercialism; calls on countries to pursue self-sufficiency, meeting their population's needs from their own donors.
- Core principles for living donation: the donor's welfare comes first; consent must be informed, voluntary and revocable; the donor team should be separate from the recipient team; and reimbursement of legitimate expenses (travel, lost earnings) is distinct from payment for an organ.`,
        },
        {
          title: `The Nigerian legal framework`,
          content: `The **National Health Act 2014** provides for the removal and transplantation of human tissue only with informed written consent, restricts such procedures to authorised hospitals and practitioners, and prohibits the sale or trade of human tissue, making commercial dealing an offence. Detailed regulations on brain death certification, deceased donation, organ allocation and oversight remain under development, and practitioners must follow both the Act and institutional ethics committee procedures. Medical and Dental Council of Nigeria professional rules on consent and conduct also apply.

Organ trafficking involving Nigerians has been prosecuted abroad, including a 2023 conviction in the United Kingdom of individuals who conspired to bring a young Nigerian man to London to provide a kidney. The case is a reminder that "family donor" declarations must be verified independently, that donors from poorer backgrounds are vulnerable to coercion, and that transplant teams have a duty to refuse when consent or relationship is doubtful.`,
        },
        {
          title: `Building a sustainable programme`,
          content: `For a teaching hospital in a resource-limited setting, the following principles support a safe and sustainable kidney transplant programme:

1. **Start with living-related donation** and a strong nephrology and dialysis service, because patients must be kept alive and well while being prepared.
2. **Secure the laboratory**: reliable ABO grouping, HLA typing, crossmatching and tacrolimus level monitoring, either on site or through a dependable referral arrangement with fixed turnaround times.
3. **Standardise protocols** for donor evaluation, independent donor advocacy, induction, maintenance, prophylaxis and follow-up, and audit outcomes.
4. **Choose affordable regimens wisely**: basiliximab or no induction for low-risk living-related transplants, tacrolimus with level monitoring, mycophenolate or azathioprine and low-dose steroids; avoid frequent changes of generic brand.
5. **Address cost of drugs** through health insurance schemes, hospital pharmacy arrangements and counselling families before the operation about lifelong costs.
6. **Prevent infection cheaply**: co-trimoxazole, isoniazid for latent tuberculosis where indicated, hepatitis B vaccination, strongyloides treatment and careful screening.
7. **Train a team**: surgeons, nephrologists, anaesthetists, intensivists, coordinators, nurses, pharmacists, psychologists and social workers.
8. **Build towards deceased donation**: national brain death criteria, legal clarity, public education and engagement with religious and community leaders.
9. **Keep a registry** of all recipients and donors, including those transplanted abroad, to provide the local data that are currently missing.

Long-term follow-up of living donors is part of the duty of care, and must not stop once the recipient's operation is over.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Allografts between genetically different individuals provoke rejection; only isografts between identical twins avoid it, which is why the first successful kidney transplant in 1954 was between twins.`,
    `ABO antigens are expressed on endothelium, so ABO incompatibility and preformed donor-specific anti-HLA antibodies cause hyperacute rejection; ABO grouping and a negative crossmatch prevent it.`,
    `HLA genes lie on chromosome 6 and are inherited as haplotypes: a sibling has a 25% chance of being HLA-identical, 50% of sharing one haplotype and 25% of sharing none.`,
    `Sensitisation to HLA follows pregnancy, blood transfusion and previous transplants; avoid unnecessary transfusion in patients likely to need a transplant.`,
    `Brain death requires preconditions, absence of all brainstem reflexes and a positive apnoea test, with reversible causes such as drugs, hypothermia and metabolic disturbance excluded.`,
    `Kidneys tolerate the longest cold ischaemia and hearts the shortest; warm ischaemia is far more damaging than cold.`,
    `Most acute rejection is T-cell mediated and is treated with pulsed methylprednisolone; antibody-mediated rejection needs plasma exchange and IVIG in addition, and has a worse prognosis.`,
    `Standard maintenance immunosuppression is tacrolimus, mycophenolate and prednisolone; tacrolimus needs trough-level monitoring and interacts with CYP3A4 inducers and inhibitors such as rifampicin and azoles.`,
    `A rising creatinine after kidney transplant has a broad differential: dehydration, CNI toxicity, rejection, obstruction, urine leak, vascular thrombosis or stenosis, infection including BK virus, and recurrent disease.`,
    `Drain fluid creatinine much higher than serum indicates a urine leak; equal to serum suggests lymphocele or serous fluid.`,
    `CMV is the most important viral infection after transplant, with highest risk in D+/R− recipients; PTLD is usually EBV-driven and is treated first by reducing immunosuppression.`,
    `Mycophenolate is teratogenic and must be replaced by azathioprine at least 6 weeks before conception; live vaccines are contraindicated after transplant.`,
    `In Nigeria, transplantation is almost entirely living-donor kidney transplantation; cost of lifelong immunosuppression, laboratory capacity and the absence of deceased donation are the main barriers.`,
  ],

  examTips: [
    `Define graft types precisely (autograft, isograft, allograft, xenograft; orthotopic and heterotopic) at the start of any transplantation essay: examiners reward accurate vocabulary.`,
    `For "classify rejection", use a table with timing, mechanism, pathology, treatment and prognosis; mention the Banff classification for kidney biopsies.`,
    `In a viva on the rising creatinine after kidney transplant, give an organised differential (prerenal, renal, postrenal plus transplant-specific causes) and a stepwise plan ending in biopsy.`,
    `Know the three-signal model and place each immunosuppressive drug on it; examiners love linking mechanism to side effect (calcineurin inhibitors and nephrotoxicity, mycophenolate and diarrhoea, mTOR inhibitors and poor wound healing).`,
    `Learn the King's College and Milan criteria accurately; they are frequently asked and easily confused.`,
    `Always mention donor safety, consent and the law (National Health Act 2014, Declaration of Istanbul) when discussing living donation in Nigeria.`,
    `For Part II, be ready to describe the kidney transplant operation step by step, including back-table preparation and the Lich–Gregoir ureteroneocystostomy.`,
  ],

  clinicalPearls: [
    `A sudden fall in urine output after kidney transplant is a blocked catheter until proved otherwise: flush it before anything else, then get an urgent Doppler.`,
    `With modern immunosuppression, acute rejection is usually silent; a rise in creatinine of about 20–25% above baseline deserves investigation, not reassurance.`,
    `Before starting any new drug in a transplant recipient, check interactions with tacrolimus: rifampicin can cause rejection within days and clarithromycin or fluconazole can cause toxicity.`,
    `Fever may be absent and peritonitis silent in a recipient on steroids; image early.`,
    `Squamous cell carcinoma of the skin in a transplant recipient behaves aggressively; excise early with adequate margins and ask the transplant team about switching to an mTOR inhibitor.`,
    `Never put an incision, stoma or drain over a transplanted kidney in the iliac fossa; feel for it and look at the scar before any lower abdominal operation.`,
    `A recipient with a high tacrolimus level, tremor and rising creatinine needs a dose reduction, not steroid pulses; check the level before treating "rejection".`,
    `Persistent delayed graft function beyond about a week needs a biopsy, because rejection can hide behind it.`,
  ],

  commonMistakes: [
    `Treating a rise in creatinine as rejection without excluding dehydration, CNI toxicity, obstruction and infection, and without biopsy confirmation.`,
    `Starting rifampicin-based antituberculous therapy without adjusting and closely monitoring tacrolimus, or prescribing allopurinol with azathioprine.`,
    `Giving live vaccines (such as yellow fever) to a transplant recipient.`,
    `Continuing mycophenolate in a woman planning pregnancy, or failing to discuss contraception after a successful kidney transplant.`,
    `Accepting a living donor without independent assessment of voluntariness, relationship and payment, especially when the donor is poorer than the recipient.`,
    `Transfusing a potential transplant recipient unnecessarily, which sensitises them and makes future matching harder.`,
    `Stopping immunosuppression completely during an unrelated illness or surgery without discussing with the transplant team.`,
    `Assuming a recipient with an acute abdomen is well because there is no fever or guarding.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on transplantation.`,
    `Knechtle SJ, Marson LP, Morris PJ, editors. Kidney Transplantation: Principles and Practice. 8th ed. Philadelphia: Elsevier; 2019.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Transplant Work Group. KDIGO clinical practice guideline for the care of kidney transplant recipients. Am J Transplant. 2009;9 Suppl 3:S1–S155.`,
    `Lentine KL, Kasiske BL, Levey AS, et al. KDIGO clinical practice guideline on the evaluation and care of living kidney donors. Transplantation. 2017;101(8S Suppl 1):S1–S109.`,
    `Abbas AK, Lichtman AH, Pillai S. Cellular and Molecular Immunology. 10th ed. Philadelphia: Elsevier; 2022. Chapter on transplantation immunology.`,
    `Wolfe RA, Ashby VB, Milford EL, et al. Comparison of mortality in all patients on dialysis, patients on dialysis awaiting transplantation, and recipients of a first cadaveric transplant. N Engl J Med. 1999;341(23):1725–1730.`,
    `Segev DL, Muzaale AD, Caffo BS, et al. Perioperative mortality and long-term survival following live kidney donation. JAMA. 2010;303(10):959–966.`,
    `Fishman JA. Infection in solid-organ transplant recipients. N Engl J Med. 2007;357(25):2601–2614.`,
    `Haas M, Loupy A, Lefaucheur C, et al. The Banff 2017 Kidney Meeting Report: revised diagnostic criteria for chronic active T cell–mediated rejection, antibody-mediated rejection, and prospects for integrative endpoints for next-generation clinical trials. Am J Transplant. 2018;18(2):293–307.`,
    `Mazzaferro V, Regalia E, Doci R, et al. Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis. N Engl J Med. 1996;334(11):693–699.`,
    `O'Grady JG, Alexander GJ, Hayllar KM, Williams R. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439–445.`,
    `Kamath PS, Wiesner RH, Malinchoc M, et al. A model to predict survival in patients with end-stage liver disease. Hepatology. 2001;33(2):464–470.`,
    `Wijdicks EF, Varelas PN, Gronseth GS, Greer DM. Evidence-based guideline update: determining brain death in adults. Neurology. 2010;74(23):1911–1918.`,
    `World Health Organization. WHO Guiding Principles on Human Cell, Tissue and Organ Transplantation. Endorsed by the Sixty-third World Health Assembly, resolution WHA63.22. Geneva: WHO; 2010.`,
    `The Declaration of Istanbul on Organ Trafficking and Transplant Tourism. International Summit on Transplant Tourism and Organ Trafficking, 2008; revised edition 2018.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Official Gazette, Lagos: Federal Government Printer; 2014.`,
    `Chadban SJ, Ahn C, Axelrod DA, et al. KDIGO clinical practice guideline on the evaluation and management of candidates for kidney transplantation. Transplantation. 2020;104(4S1 Suppl 1):S11–S103.`,
    `Kotton CN, Kumar D, Caliendo AM, et al. The third international consensus guidelines on the management of cytomegalovirus in solid-organ transplantation. Transplantation. 2018;102(6):900–931.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `Within ten minutes of releasing the vascular clamps during a living-donor kidney transplant, the graft, initially pink and firm, becomes mottled, cyanotic and flaccid. The anastomoses are patent and pulsatile. Which pre-transplant finding would most likely have predicted this event?`,
      options: [
        `A three-antigen HLA mismatch at the A, B and DR loci`,
        `A positive T-cell complement-dependent cytotoxicity crossmatch with IgG donor-specific antibody`,
        `Donor CMV seropositivity with recipient seronegativity`,
        `A positive B-cell flow crossmatch in a recipient given rituximab`,
        `A cold ischaemia time of 3 hours`,
      ],
      correctAnswer: 1,
      explanation: `This is hyperacute rejection, caused by preformed antibodies (anti-HLA or ABO) binding graft endothelium and activating complement within minutes. A positive T-cell CDC crossmatch due to IgG donor-specific antibody predicts it and is a contraindication. An HLA mismatch alone predicts later cellular rejection, not immediate graft destruction. Rituximab produces a false-positive B-cell crossmatch that is not clinically harmful. CMV mismatch causes infection months later, and 3 hours of cold ischaemia is short for a kidney.`,
    },
    {
      id: 'q2',
      question: `A 29-year-old man with end-stage kidney disease asks about donation from his siblings. Both parents are alive. Assuming no recombination, what is the probability that any one of his full siblings is HLA-identical to him?`,
      options: [
        `0%`,
        `10%`,
        `50%`,
        `25%`,
        `75%`,
      ],
      correctAnswer: 3,
      explanation: `HLA genes on chromosome 6 are inherited as two haplotypes, one from each parent. A sibling inherits one of two maternal and one of two paternal haplotypes, giving a 1 in 4 (25%) chance of identity, 50% chance of sharing one haplotype (haploidentical) and 25% chance of sharing none. Fifty per cent is the chance of a one-haplotype match, the commonest distractor. A parent always shares exactly one haplotype with a child, so parents are haploidentical donors, and 75% is the chance of sharing at least one haplotype.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old woman with end-stage kidney disease has had four pregnancies and received 12 units of blood during dialysis for bleeding. Her calculated panel-reactive antibody is 92%. What is the main implication of this result?`,
      options: [
        `She has anti-HLA antibodies against most potential donors and will be difficult to match`,
        `She has autoantibodies that will cause false-positive crossmatches only`,
        `She is at high risk of CMV disease after transplantation`,
        `She is immunologically tolerant and can receive lower immunosuppression`,
        `She should receive an ABO-incompatible kidney to avoid HLA antibodies`,
      ],
      correctAnswer: 0,
      explanation: `Pregnancy and transfusion both sensitise to HLA. A cPRA of 92% means she has antibodies against about 92% of donors in the reference population, so most crossmatches will be positive and she is highly sensitised. This is not autoantibody (which an autologous crossmatch would reveal) and says nothing about CMV risk. Sensitisation increases, not decreases, rejection risk. ABO incompatibility is a separate barrier and would not bypass her anti-HLA antibodies.`,
    },
    {
      id: 'q4',
      question: `A 23-year-old man has been ventilated for three days after a severe head injury. He has no sedation on board, a core temperature of 36.8 °C and normal electrolytes. Pupils are fixed, corneal, oculovestibular, gag and cough reflexes are absent. Which further step is required before death can be confirmed by neurological criteria?`,
      options: [
        `An EEG showing electrocerebral silence in every case`,
        `A CT scan showing loss of grey–white differentiation`,
        `A cerebral angiogram showing no intracranial flow in every case`,
        `Absence of spinal reflexes in the lower limbs`,
        `An apnoea test showing no respiratory effort at a PaCO2 above the threshold`,
      ],
      correctAnswer: 4,
      explanation: `Diagnosis of death by neurological criteria needs preconditions, absent brainstem reflexes and a positive apnoea test showing no respiratory effort when PaCO2 rises above the threshold (commonly at least 60 mmHg). Ancillary tests such as EEG or angiography are needed only when the clinical examination cannot be completed or is confounded, not routinely. CT changes support the cause but do not diagnose death. Spinal reflexes may persist after brainstem death and do not exclude it.`,
    },
    {
      id: 'q5',
      question: `A brain-dead 30-year-old multi-organ donor develops urine output of 600 mL per hour, serum sodium of 158 mmol/L and a falling blood pressure. Which management is most appropriate?`,
      options: [
        `Furosemide to control fluid balance and protect the lungs`,
        `Normal saline infusion at 1 L per hour and noradrenaline alone`,
        `Vasopressin infusion or desmopressin with replacement of the free water deficit`,
        `Fluid restriction to protect the lungs and liver`,
        `Hydrocortisone alone, since this is adrenal failure`,
      ],
      correctAnswer: 2,
      explanation: `Posterior pituitary failure after brainstem death causes diabetes insipidus with dilute polyuria and hypernatraemia. Vasopressin treats both the vasodilatory hypotension and the diabetes insipidus; desmopressin is added for polyuria, and the free water deficit is replaced with hypotonic fluid. Hypernatraemia harms liver grafts. Furosemide worsens volume loss, normal saline worsens hypernatraemia, fluid restriction worsens hypotension, and adrenal failure does not explain massive dilute polyuria.`,
    },
    {
      id: 'q6',
      question: `During a multi-organ retrieval, the coordinator plans transport times. Which organ has the shortest acceptable cold ischaemia time under static cold storage?`,
      options: [
        `Heart`,
        `Kidney`,
        `Liver`,
        `Pancreas`,
        `Cornea`,
      ],
      correctAnswer: 0,
      explanation: `The heart tolerates only about 4–6 hours of cold ischaemia, the shortest of the solid organs, so it must be implanted almost immediately; normothermic perfusion devices are extending this. Kidneys tolerate the longest, ideally under 24 hours and up to about 36 hours. Livers are best within 8–12 hours and pancreases within about 12 hours. Corneas are tissues stored in culture media for days to weeks and do not follow solid organ limits.`,
    },
    {
      id: 'q7',
      question: `On the fourth day after a deceased-donor kidney transplant, a urine leak is suspected. A pelvic drain is still in place. Which result best confirms a urine leak?`,
      options: [
        `Drain fluid amylase higher than serum amylase`,
        `Drain fluid protein above 30 g/L`,
        `Drain fluid creatinine many times higher than serum creatinine`,
        `Drain fluid creatinine equal to serum creatinine`,
        `Drain fluid triglyceride above 1.2 mmol/L`,
      ],
      correctAnswer: 2,
      explanation: `Urine contains creatinine at concentrations many times that of serum, so drain fluid creatinine far above serum confirms a urine leak. Fluid with creatinine equal to serum is lymph or serous fluid, typical of a lymphocele. High amylase suggests a pancreatic leak, triglyceride above 1.2 mmol/L suggests chyle, and high protein merely indicates an exudate. The leak is then managed by bladder catheter drainage, often with nephrostomy and stenting, or surgical repair.`,
    },
    {
      id: 'q8',
      question: `On the second day after an uneventful living-donor kidney transplant, a 40-year-old man's urine output falls abruptly from 300 mL per hour to 5 mL per hour. He is haemodynamically stable and the wound is dry. What is the first step?`,
      options: [
        `Give methylprednisolone 500 mg intravenously`,
        `Arrange urgent graft biopsy`,
        `Give furosemide 80 mg intravenously`,
        `Start haemodialysis`,
        `Flush the urinary catheter to exclude a blockage`,
      ],
      correctAnswer: 4,
      explanation: `A sudden fall in urine output after transplant is first a mechanical problem: clots commonly block the catheter after ureteroneocystostomy, and flushing it is quick and harmless. If output does not return, volume status is checked and urgent Doppler ultrasound excludes arterial or venous thrombosis. Steroid pulses and biopsy are premature without excluding simpler causes. Furosemide before excluding obstruction or thrombosis is inappropriate, and dialysis is not the first step.`,
    },
    {
      id: 'q9',
      question: `Three weeks after an urgent re-exploration for haematoma, a kidney transplant recipient has a rising creatinine. Ultrasound shows moderate hydronephrosis of the graft and a 9 cm fluid collection medial to it. Aspirated fluid creatinine equals serum creatinine. What is the most likely diagnosis?`,
      options: [
        `Urine leak from the ureteroneocystostomy`,
        `Lymphocele compressing the transplant ureter`,
        `Acute T-cell mediated rejection`,
        `Infected haematoma`,
        `Renal vein thrombosis`,
      ],
      correctAnswer: 1,
      explanation: `A lymphocele arises from divided lymphatics around the iliac vessels, typically weeks after surgery, and can compress the ureter causing hydronephrosis. Fluid creatinine equal to serum distinguishes it from a urine leak, in which fluid creatinine is much higher. Rejection does not cause a collection or hydronephrosis. An infected haematoma would produce turbid fluid and fever. Renal vein thrombosis presents in the first days with pain, swelling and anuria. Treatment is percutaneous drainage or laparoscopic peritoneal fenestration.`,
    },
    {
      id: 'q10',
      question: `A kidney transplant recipient on tacrolimus, mycophenolate and prednisolone is diagnosed with pulmonary tuberculosis and started on standard rifampicin-containing therapy at a peripheral clinic. Two weeks later his creatinine has risen by 60%. What is the most likely explanation?`,
      options: [
        `Rifampicin-induced acute interstitial nephritis is the commonest cause`,
        `Tuberculous involvement of the graft`,
        `Isoniazid toxicity potentiating mycophenolate`,
        `Acute rejection due to low tacrolimus levels from CYP3A4 induction`,
        `Calcineurin inhibitor toxicity from increased tacrolimus levels`,
      ],
      correctAnswer: 3,
      explanation: `Rifampicin is a potent inducer of CYP3A4 and P-glycoprotein, sharply lowering tacrolimus levels within days and precipitating rejection. Rifabutin is preferred where available, or tacrolimus doses are increased with close level monitoring. CNI toxicity would follow inhibitors such as azoles or macrolides, not inducers. Rifampicin interstitial nephritis is possible but rare compared with this predictable interaction. Isoniazid does not potentiate mycophenolate, and graft tuberculosis is uncommon and would not explain the timing.`,
    },
    {
      id: 'q11',
      question: `A 36-year-old kidney transplant recipient on azathioprine, tacrolimus and prednisolone develops acute gout. His general practitioner starts allopurinol 300 mg daily. Three weeks later he presents with fever and mouth ulcers. Which result is most likely?`,
      options: [
        `Tacrolimus trough level far above the target range`,
        `Raised serum amylase from azathioprine pancreatitis`,
        `Severe pancytopenia from accumulation of azathioprine metabolites`,
        `Positive CMV PCR with leucocytosis`,
        `Hyperkalaemia from allopurinol nephrotoxicity`,
      ],
      correctAnswer: 2,
      explanation: `Azathioprine is inactivated partly by xanthine oxidase, which allopurinol (and febuxostat) inhibits. The active metabolites accumulate, causing severe marrow suppression with neutropenic fever and mouth ulcers. If urate lowering is essential, azathioprine must be stopped or its dose reduced substantially, or mycophenolate used instead. Allopurinol does not significantly raise tacrolimus levels. Pancreatitis is a rare azathioprine effect and would not produce this picture, and CMV usually causes leucopenia, not leucocytosis.`,
    },
    {
      id: 'q12',
      question: `Four months after a living-donor kidney transplant, a 31-year-old woman's creatinine rises from 105 to 160 µmol/L. She is well hydrated, the tacrolimus trough level is within target, urine culture is sterile and Doppler ultrasound shows good flow without hydronephrosis. What is the most appropriate next step?`,
      options: [
        `Ultrasound-guided percutaneous biopsy of the graft`,
        `Empirical pulse methylprednisolone without further tests`,
        `Increase tacrolimus dose and repeat creatinine in three months`,
        `Start an ACE inhibitor to reduce glomerular pressure`,
        `Reassure her and repeat creatinine at the next routine visit`,
      ],
      correctAnswer: 0,
      explanation: `After excluding prerenal causes, drug toxicity, infection, obstruction and vascular problems, a sustained rise in creatinine needs graft biopsy to diagnose rejection (cellular or antibody-mediated), BK nephropathy or recurrent disease, because their treatments differ. Empirical steroids may be wrong and delay correct therapy for antibody-mediated rejection or BK virus. Raising tacrolimus without a diagnosis risks toxicity. An ACE inhibitor would worsen creatinine acutely, and reassurance ignores a 50% rise.`,
    },
    {
      id: 'q13',
      question: `A graft biopsy for rising creatinine five months after transplant shows glomerulitis and peritubular capillaritis, diffuse C4d staining of peritubular capillaries, and the recipient has a new donor-specific anti-DQ antibody. Which treatment is most appropriate?`,
      options: [
        `Methylprednisolone pulses alone`,
        `Reduction of immunosuppression and a statin`,
        `Switching tacrolimus to sirolimus`,
        `Plasma exchange and intravenous immunoglobulin with steroids and optimised tacrolimus`,
        `Immediate graft nephrectomy`,
      ],
      correctAnswer: 3,
      explanation: `Microvascular inflammation, C4d deposition and donor-specific antibody fulfil the Banff criteria for active antibody-mediated rejection. Treatment removes and neutralises antibody with plasma exchange and IVIG, plus steroid pulses and optimised tacrolimus; rituximab or other agents are added in selected cases. Steroids alone treat cellular rejection but are insufficient here. Reducing immunosuppression or switching to sirolimus would worsen antibody production. A functioning graft is not removed for treatable rejection.`,
    },
    {
      id: 'q14',
      question: `A 52-year-old kidney transplant recipient on tacrolimus presents with a fine tremor, hyperkalaemia, a new rise in blood pressure and a creatinine rise of 25%. He was recently prescribed clarithromycin for a chest infection. What is the most likely cause?`,
      options: [
        `Acute T-cell mediated rejection`,
        `Calcineurin inhibitor toxicity from raised tacrolimus levels`,
        `Transplant renal artery stenosis`,
        `BK polyomavirus nephropathy`,
        `Recurrent IgA nephropathy`,
      ],
      correctAnswer: 1,
      explanation: `Clarithromycin inhibits CYP3A4 and raises tacrolimus levels; tremor, hyperkalaemia, hypertension and a rise in creatinine are classic features of calcineurin inhibitor toxicity from afferent arteriolar vasoconstriction. A tacrolimus trough level confirms it, and the treatment is dose reduction or changing the antibiotic. Rejection does not cause tremor and would follow low levels. Renal artery stenosis and BK nephropathy do not explain the timing after a new interacting drug. Recurrent IgA nephropathy is slower and causes haematuria.`,
    },
    {
      id: 'q15',
      question: `Which immunosuppressive agent acts mainly by binding the alpha chain of the IL-2 receptor (CD25) without depleting T cells, and is used as induction in standard-risk kidney recipients?`,
      options: [
        `Rabbit anti-thymocyte globulin`,
        `Alemtuzumab`,
        `Belatacept`,
        `Rituximab`,
        `Basiliximab`,
      ],
      correctAnswer: 4,
      explanation: `Basiliximab is a chimeric monoclonal antibody against CD25 that blocks IL-2 signalling (signal 3) without depleting T cells, given usually as 20 mg intravenously on the day of surgery and on day 4. Anti-thymocyte globulin is polyclonal and profoundly depleting, reserved for higher-risk recipients. Alemtuzumab targets CD52 and depletes T and B cells. Belatacept blocks CD80/CD86 co-stimulation (signal 2), and rituximab targets CD20 on B cells.`,
    },
    {
      id: 'q16',
      question: `A kidney transplant recipient has repeatedly had wound breakdown, a large lymphocele and persistent proteinuria since his maintenance therapy was changed. He also has mouth ulcers and raised cholesterol. Which drug is most likely responsible?`,
      options: [
        `Tacrolimus`,
        `Mycophenolate mofetil`,
        `Azathioprine`,
        `Sirolimus`,
        `Basiliximab`,
      ],
      correctAnswer: 3,
      explanation: `mTOR inhibitors such as sirolimus and everolimus impair fibroblast proliferation and wound healing, increase lymphocele formation, cause proteinuria, aphthous mouth ulcers, hyperlipidaemia and pneumonitis. For this reason they are often withheld in the early postoperative weeks. Tacrolimus causes nephrotoxicity, diabetes and tremor, not wound breakdown. Mycophenolate mainly causes diarrhoea and leucopenia, azathioprine causes marrow suppression and hepatotoxicity, and basiliximab is a single induction agent with few side effects.`,
    },
    {
      id: 'q17',
      question: `Ten weeks after a kidney transplant, a recipient who was CMV seronegative and received a kidney from a seropositive donor presents with fever, diarrhoea, leucopenia and raised transaminases. His three-month valganciclovir prophylaxis was stopped early for cost reasons. Which is the most appropriate treatment?`,
      options: [
        `Oral aciclovir 800 mg five times daily`,
        `Intravenous ganciclovir with renal dose adjustment and a reduction of immunosuppression`,
        `Co-trimoxazole at treatment dose`,
        `Increase mycophenolate to suppress the inflammatory response`,
        `Pulse methylprednisolone for presumed rejection`,
      ],
      correctAnswer: 1,
      explanation: `A D+/R− recipient is at the highest risk of primary CMV disease, typically between one and six months, or after prophylaxis stops. Fever, diarrhoea (colitis), leucopenia and hepatitis suggest tissue-invasive disease, treated with intravenous ganciclovir 5 mg/kg twice daily adjusted for renal function, with reduced immunosuppression. Aciclovir is inadequate for CMV. Co-trimoxazole treats Pneumocystis. Increasing mycophenolate or giving steroid pulses would worsen the infection.`,
    },
    {
      id: 'q18',
      question: `A 14-year-old girl who was EBV seronegative before her kidney transplant received anti-thymocyte globulin induction. Eight months later she presents with cervical lymphadenopathy, weight loss and a mass in the small bowel. Biopsy shows a CD20-positive B-cell proliferation. What is the first step in management?`,
      options: [
        `Reduce immunosuppression`,
        `Start full-dose CHOP chemotherapy immediately`,
        `Increase tacrolimus to control the lymphoproliferation`,
        `Perform graft nephrectomy`,
        `Give pulse methylprednisolone`,
      ],
      correctAnswer: 0,
      explanation: `This is post-transplant lymphoproliferative disorder, usually EBV-driven, with the highest risk in EBV-naive children and after T-cell depleting induction. The first step is reduction of immunosuppression to restore EBV-specific T-cell control; rituximab is added for CD20-positive disease, with chemotherapy reserved for aggressive or non-responding disease. Starting chemotherapy without reducing immunosuppression is not first-line. Increasing tacrolimus worsens PTLD, and nephrectomy and steroid pulses are inappropriate.`,
    },
    {
      id: 'q19',
      question: `A 26-year-old woman, three years after a successful living-donor kidney transplant with stable function and normal blood pressure, wishes to become pregnant. She takes tacrolimus, mycophenolate mofetil and prednisolone. What is the most appropriate advice?`,
      options: [
        `Pregnancy is contraindicated for life after kidney transplantation`,
        `Stop all immunosuppression before conception to protect the fetus`,
        `Continue the current regimen; mycophenolate is safe in pregnancy`,
        `Plan elective caesarean section because the graft obstructs labour`,
        `Replace mycophenolate with azathioprine at least 6 weeks before conception, continuing tacrolimus and prednisolone`,
      ],
      correctAnswer: 4,
      explanation: `Pregnancy is reasonable after one to two years of stable graft function. Mycophenolate is teratogenic and must be replaced, usually with azathioprine, at least 6 weeks before conception; tacrolimus and prednisolone are continued with close level monitoring. Stopping all immunosuppression would cause rejection. The pelvic kidney rarely obstructs labour, so vaginal delivery is preferred and caesarean section is reserved for obstetric indications.`,
    },
    {
      id: 'q20',
      question: `A 55-year-old man with hepatitis B cirrhosis has a MELD score of 18 and a single 4 cm hepatocellular carcinoma with no vascular invasion or extrahepatic spread. How should his candidacy for liver transplantation be described?`,
      options: [
        `Outside the Milan criteria because of a MELD score above 15`,
        `Outside the Milan criteria because the tumour exceeds 3 cm`,
        `Within the Milan criteria and a suitable transplant candidate`,
        `Within the King's College criteria for urgent listing`,
        `Unsuitable because hepatitis B always recurs after transplant`,
      ],
      correctAnswer: 2,
      explanation: `The Milan criteria are a single tumour up to 5 cm, or up to three tumours each no larger than 3 cm, with no macrovascular invasion or extrahepatic spread. A single 4 cm lesion qualifies. The 3 cm limit applies only to multiple tumours. MELD is not part of the Milan criteria. The King's College criteria concern acute liver failure, not cirrhosis or HCC. Hepatitis B recurrence is prevented in most recipients by antiviral prophylaxis.`,
    },
    {
      id: 'q21',
      question: `A 19-year-old woman presents three days after a staggered paracetamol overdose. After resuscitation her arterial pH is 7.36, INR 7.2, creatinine 340 µmol/L and she has grade III encephalopathy. Which statement best describes her status?`,
      options: [
        `She does not meet the King's College criteria because her pH is above 7.30`,
        `She needs a MELD score calculated before any decision`,
        `She meets the Milan criteria for transplantation`,
        `She should be managed with N-acetylcysteine alone; transplant is never indicated in paracetamol toxicity`,
        `She meets the King's College criteria and should be discussed urgently with a liver transplant centre`,
      ],
      correctAnswer: 4,
      explanation: `For paracetamol-induced acute liver failure, King's College criteria are met by arterial pH below 7.30 after resuscitation, or by all three of INR above 6.5, creatinine above 300 µmol/L and grade III–IV encephalopathy. She meets the second limb despite a pH above 7.30. N-acetylcysteine is continued, but urgent transfer for transplant assessment is indicated. MELD is designed for chronic liver disease, and the Milan criteria concern hepatocellular carcinoma.`,
    },
    {
      id: 'q22',
      question: `Five days after a paediatric liver transplant, a 2-year-old child develops a sudden rise in transaminases and, on Doppler ultrasound, no flow is detected in the hepatic artery. Why is this complication particularly dangerous?`,
      options: [
        `The portal vein will thrombose secondarily within hours`,
        `It always indicates hyperacute rejection`,
        `The bile ducts depend on hepatic arterial supply and undergo ischaemic necrosis`,
        `It causes immediate right heart failure`,
        `It prevents tacrolimus from reaching the graft`,
      ],
      correctAnswer: 2,
      explanation: `In the transplanted liver the bile ducts are supplied only by the hepatic artery, so hepatic artery thrombosis causes biliary necrosis, bile leaks, abscesses and graft loss. It is more common in children because of small vessel size. Urgent revascularisation or re-transplantation is needed. Portal flow often remains, so the liver parenchyma may initially survive. It is a technical or thrombotic event, not hyperacute rejection, and does not cause heart failure.`,
    },
    {
      id: 'q23',
      question: `A 47-year-old man, eight years after a kidney transplant on azathioprine and tacrolimus, has had four cutaneous squamous cell carcinomas excised from his scalp and forearms in two years. Which modification of his care, in discussion with the transplant team, is most appropriate?`,
      options: [
        `Increase azathioprine to prevent rejection while reducing tacrolimus`,
        `Convert to an mTOR inhibitor-based regimen and continue regular skin surveillance`,
        `Stop all immunosuppression permanently`,
        `Treat future lesions with topical steroid only`,
        `Add a second calcineurin inhibitor`,
      ],
      correctAnswer: 1,
      explanation: `Cutaneous squamous cell carcinoma is the commonest cancer in fair-skinned recipients and is aggressive. Azathioprine increases photosensitivity and SCC risk. Converting to sirolimus or everolimus, which have antiproliferative properties, reduces new skin cancers in recipients with prior SCC, combined with sun protection, surveillance and early excision. Stopping all immunosuppression risks graft loss. Topical steroids do not treat SCC, and combining two calcineurin inhibitors is never done.`,
    },
    {
      id: 'q24',
      question: `In a family meeting, a 38-year-old woman offers to donate a kidney to her brother. During an interview alone, she becomes tearful and says her husband's family insists she donate because her brother paid her children's school fees. What is the most appropriate response of the transplant team?`,
      options: [
        `Defer donation, explore coercion through an independent donor advocate, and support her withdrawal with a confidential medical reason if she wishes`,
        `Proceed, since she is a first-degree relative and legally permitted to donate`,
        `Proceed if she signs a written consent form in the presence of her brother`,
        `Ask the brother to refund the school fees so the donation is unpaid`,
        `Report her to the police for organ trafficking`,
      ],
      correctAnswer: 0,
      explanation: `Living donation must be informed, voluntary and free of coercion or inducement. The donor's welfare is paramount, and an independent donor advocate should explore the pressure she describes. If she wishes to withdraw, the team provides a confidential medical reason to protect her from family pressure. A family relationship does not guarantee voluntariness, and signing in front of the recipient increases coercion. Refunding fees does not remove pressure, and she is a potential victim, not a trafficker.`,
    },
    {
      id: 'q25',
      question: `A Nigerian kidney transplant recipient on tacrolimus, mycophenolate and prednisolone needs to travel to a region requiring yellow fever vaccination certificates. What is the most appropriate advice?`,
      options: [
        `Give the yellow fever vaccine at a half dose`,
        `Stop immunosuppression for two weeks and give the vaccine`,
        `Give the vaccine with a booster at three months`,
        `Do not give the live yellow fever vaccine; provide an exemption certificate and advise mosquito avoidance`,
        `Give the vaccine, since immunity from childhood vaccination makes it safe`,
      ],
      correctAnswer: 3,
      explanation: `Yellow fever vaccine is a live attenuated vaccine and is contraindicated in immunosuppressed transplant recipients because of the risk of vaccine-associated disease. A medical exemption certificate is issued and strict mosquito avoidance advised. Live vaccines should ideally be completed before transplantation. Fractional dosing does not remove the risk of a live vaccine, and stopping immunosuppression risks rejection without reliably restoring safety. Prior vaccination does not make a booster dose safe.`,
    },
  ],
};

export default article;
