import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Organ Transplantation Fundamentals: Immunology, Donation, Immunosuppression and Complications`,

  overview: `Solid organ transplantation is the replacement of a failed organ with a functioning one taken from another person, living or deceased. For end-stage kidney disease it is the treatment that gives the longest and best life; for end-stage liver, heart and lung disease, and for some forms of intestinal failure, it is often the only treatment that offers survival at all. It is also one of the most demanding enterprises in medicine, because success depends on a chain of links that are each fragile: a suitable donor, a legal and ethical framework that the public trusts, immunological compatibility, an operation with no margin for technical error, lifelong immunosuppression that must be balanced day by day against infection, cancer and drug toxicity, and a health system that can supply drugs and laboratory monitoring without interruption for the rest of the recipient's life.

Every surgeon needs to understand the fundamentals, even one who will never perform a transplant. The general surgeon on call will see the transplant recipient with an acute abdomen whose signs are blunted by steroids; the urologist will be asked about a hydronephrotic graft; the physician will start a macrolide antibiotic and precipitate tacrolimus toxicity; the intensivist will care for the patient with catastrophic brain injury who could be an organ donor. Examiners know this, and questions on rejection, HLA matching, brain-stem death, immunosuppressive drug toxicity and opportunistic infection appear regularly in final MBBS and in the WACS and NPMCN fellowship examinations.

In Nigeria and across West Africa, kidney transplantation from living donors is now performed in a number of public and private centres, but deceased donation is essentially absent, liver and heart transplantation are not yet established services, and most patients pay for their own drugs. Commercial organ trading, transplant tourism and interrupted immunosuppression are real problems in our practice. This lecture covers the science of transplant immunology, donor and recipient selection, preservation, the principles of the main operations, rejection and its treatment, the immunosuppressive drugs, the complications of transplantation, outcomes in special groups, and the particular challenges and solutions of transplantation in a resource-limited setting.`,

  learningObjectives: [
    `Define autograft, isograft, allograft and xenograft, and distinguish orthotopic from heterotopic transplantation.`,
    `Explain the structure, inheritance and function of the HLA system, and the direct, indirect and semi-direct pathways of allorecognition.`,
    `Describe pre-transplant immunological assessment: ABO grouping, HLA typing, HLA antibody screening, calculated reaction frequency and the crossmatch, and interpret their results.`,
    `Outline the evaluation of living donors and the diagnosis of brain-stem death and donation after circulatory death, including the legal and ethical framework in Nigeria.`,
    `Explain organ preservation, cold and warm ischaemia times, and the mechanism and consequences of ischaemia–reperfusion injury.`,
    `Describe the surgical principles of kidney transplantation and outline those of liver, pancreas, heart and lung transplantation.`,
    `Classify rejection by timing and mechanism, use the Banff classification, and plan treatment for T-cell mediated and antibody-mediated rejection.`,
    `Describe the mechanism, dosing principles, monitoring and toxicity of induction and maintenance immunosuppressive drugs, including the important drug interactions.`,
    `Recognise and manage the infectious, malignant, metabolic and surgical complications of transplantation.`,
    `Discuss transplantation in children, older adults and pregnancy, and the organisation of safe transplantation in resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, History and Scope`,
      content: `Transplantation is the transfer of living cells, tissues or organs from one site or individual (the donor) to another site or individual (the recipient). **Grafts** are classified by the genetic relationship between donor and recipient, which determines whether rejection will occur.

| Graft type | Donor–recipient relationship | Rejection | Example |
| --- | --- | --- | --- |
| Autograft | Same individual | None | Split-skin graft, saphenous vein bypass, islet autotransplant after pancreatectomy |
| Isograft (syngeneic) | Genetically identical twins | None (no immunosuppression needed) | Kidney between monozygotic twins |
| Allograft | Different members of the same species | Yes, needs immunosuppression | Living or deceased donor kidney, liver, heart |
| Xenograft | Different species | Severe (hyperacute) | Porcine heart valves (non-viable tissue), experimental gene-edited pig kidneys and hearts |

By position, a graft is **orthotopic** when it is placed in the anatomical position of the organ it replaces (liver, heart, lung transplantation) and **heterotopic** when it is placed elsewhere (the kidney in the iliac fossa, the pancreas in the pelvis), usually leaving the native organs in place.

Grafts may also be classified by what is transplanted: **solid organs** (kidney, liver, heart, lung, pancreas, intestine); **tissues** (cornea, bone, skin, heart valves, which are largely non-immunogenic once processed or are in immunologically privileged sites); **cells** (haematopoietic stem cells, pancreatic islets); and **vascularised composite allografts** (hand, face, uterus, abdominal wall), which contain several tissue types including skin, the most immunogenic tissue of all.`,
      subsections: [
        {
          title: `Milestones in transplantation`,
          content: `- **1902–1912:** Alexis Carrel developed the triangulation technique of vascular anastomosis, the technical foundation of all organ transplantation (Nobel Prize 1912).
- **1940s:** Peter Medawar, studying skin grafts in burned airmen, showed that rejection is an immunological process with memory (second-set rejection), and later demonstrated acquired tolerance.
- **1954:** Joseph Murray and colleagues in Boston performed the first successful kidney transplant, between identical twins, avoiding rejection altogether.
- **1960s:** azathioprine and corticosteroids made allograft transplantation possible; Starzl performed the first liver transplant (1963) and Barnard the first human heart transplant (1967).
- **1968:** the Harvard criteria defined irreversible coma, opening the way to brain-death donation.
- **Late 1970s–1980s:** ciclosporin transformed outcomes, making liver, heart and lung transplantation routine.
- **1990s onward:** tacrolimus, mycophenolate, monoclonal antibody induction, improved HLA antibody detection and paired exchange programmes.
- **2000:** the first successful kidney transplant in Nigeria is generally credited to a private centre in Lagos (earlier attempts had been made in teaching hospitals), and several teaching hospitals have since established living-donor kidney programmes.`,
        },
        {
          title: `Why transplant rather than replace function?`,
          content: `For kidney failure, dialysis is the alternative. Large registry studies, notably the landmark comparison by Wolfe and colleagues in 1999, showed that patients who received a deceased donor kidney had a substantially lower long-term risk of death than comparable wait-listed patients who remained on dialysis, despite a small early excess risk around the operation. Transplantation also restores fertility, removes dietary and fluid restrictions, allows return to work and is cheaper than dialysis after the first year.

For the liver, heart and lung there is no long-term artificial replacement (ventricular assist devices are a bridge or a destination therapy in selected patients only), so transplantation is life-saving.

In Nigeria the economic argument is stark: most patients pay out of pocket for haemodialysis, many stop after a few sessions because they cannot pay, and mortality on dialysis is high. A successful living-donor kidney transplant, though expensive at the outset, may be the only realistic route to long survival for a young patient, provided that lifelong drug supply can be guaranteed.`,
        },
      ],
    },
    {
      title: `Epidemiology and Transplant Activity`,
      content: `The Global Observatory on Donation and Transplantation, run with the World Health Organization, reports more than 150,000 solid organ transplants worldwide each year, of which kidneys make up roughly two-thirds and livers most of the remainder; hearts, lungs, pancreas and intestine together account for a much smaller fraction. This activity is estimated to meet only a small proportion (often quoted as about one tenth) of global need, and it is concentrated in high-income countries in Europe, North America and East Asia. Spain has for many years had the highest deceased donation rate in the world, attributed largely to its organisational model of hospital-based transplant coordinators rather than to legislation alone.

Africa performs a very small share of world transplant activity. South Africa has the longest-established programme, including deceased donation and liver and heart transplantation. In North Africa, Egypt has large living-donor kidney and liver programmes. In West Africa, activity consists almost entirely of living-donor kidney transplantation, performed in Nigeria, Ghana and a few other countries.

The burden that drives demand is large and rising. Chronic kidney disease in Nigeria is driven by hypertension, chronic glomerulonephritis, diabetes, HIV-associated nephropathy, and the high frequency of APOL1 risk variants in people of West African ancestry, which increase the risk of non-diabetic kidney disease. Patients present young and late, often already needing dialysis. End-stage liver disease from hepatitis B and C and hepatocellular carcinoma is also common, but liver transplantation for Nigerian patients currently means travel abroad.`,
      subsections: [
        {
          title: `The organ shortage`,
          content: `Every transplant system faces a gap between the number of patients who need organs and the number of organs available. Strategies to close the gap include:

- **Increasing deceased donation:** hospital donation coordinators, routine referral of every potential donor from intensive care, public education, and opt-out (presumed consent) legislation in some countries.
- **Donation after circulatory death (DCD)** as well as donation after brain death (DBD).
- **Expanded criteria donors:** older donors and donors with hypertension or mild renal impairment, matched to suitable recipients. The classic United States definition of an expanded criteria kidney donor was any donor aged 60 years or more, or a donor aged 50–59 years with at least two of hypertension, terminal serum creatinine above 1.5 mg/dL (about 133 µmol/L) or death from a cerebrovascular accident. It has since been replaced there by a continuous score, the Kidney Donor Profile Index (KDPI).
- **Living donation:** related and emotionally related donors; paired (kidney) exchange and ABO-incompatible transplantation to overcome incompatibility.
- **Split and living-donor liver transplantation.**
- **Machine perfusion** to assess and recondition marginal organs.
- **Xenotransplantation,** still experimental, using gene-edited pigs.

In Nigeria, the near absence of deceased donation means that living donation is the only source, and the supply depends entirely on willing, healthy family members.`,
        },
      ],
    },
    {
      title: `Transplant Immunology: HLA and Allorecognition`,
      content: `Rejection is the recipient's immune response to foreign antigens on the graft. The two antigen systems that matter most clinically are the **ABO blood group antigens**, which are expressed on vascular endothelium, and the **human leucocyte antigens (HLA)**, the human major histocompatibility complex (MHC). Minor histocompatibility antigens (polymorphic peptides from other proteins) explain why even HLA-identical sibling grafts still need immunosuppression.

The HLA genes lie on the short arm of chromosome 6, and they are the most polymorphic genes in the human genome, with many thousands of alleles described, which is why an unrelated donor and recipient are almost never fully matched.

| Feature | HLA class I | HLA class II |
| --- | --- | --- |
| Loci | HLA-A, HLA-B, HLA-C | HLA-DR, HLA-DQ, HLA-DP |
| Distribution | Almost all nucleated cells (and platelets) | Antigen-presenting cells: dendritic cells, macrophages, B cells; activated endothelium |
| Structure | Heavy chain with beta-2 microglobulin | Alpha and beta chains |
| Peptides presented | Intracellular (endogenous) peptides | Extracellular (exogenous) peptides |
| T cells engaged | CD8 cytotoxic T cells | CD4 helper T cells |

HLA genes are inherited together as a **haplotype**, one from each parent, and are co-dominantly expressed. Hence a sibling has a 25% chance of sharing both haplotypes (HLA-identical), 50% of sharing one (haploidentical) and 25% of sharing none. A parent and child always share exactly one haplotype.`,
      subsections: [
        {
          title: `Allorecognition pathways`,
          content: `T cells recognise alloantigen in three ways:

1. **Direct pathway:** recipient T cells recognise intact donor MHC molecules on donor antigen-presenting cells (passenger leucocytes) that migrate out of the graft to recipient lymphoid tissue. A very high frequency of T cells (perhaps 1–10%) respond this way, which is why the direct pathway dominates early acute rejection.
2. **Indirect pathway:** recipient antigen-presenting cells take up shed donor MHC, process it and present donor peptides on recipient MHC, as for any foreign antigen. This pathway persists for the life of the graft and drives antibody production and chronic rejection.
3. **Semi-direct pathway:** recipient antigen-presenting cells acquire intact donor MHC molecules by membrane exchange and present them directly.

Full T-cell activation requires three signals, and the immunosuppressive drugs are best understood as blockers of these signals:

- **Signal 1:** antigen recognition through the T-cell receptor and CD3 complex, which activates calcineurin. Calcineurin dephosphorylates the transcription factor NFAT, which enters the nucleus and switches on interleukin-2 (IL-2) transcription. Blocked by **tacrolimus and ciclosporin**.
- **Signal 2:** co-stimulation, chiefly CD28 on the T cell binding CD80/CD86 on the antigen-presenting cell. Blocked by **belatacept**.
- **Signal 3:** IL-2 binding to its receptor (the alpha chain is CD25), activating mTOR and driving the cell cycle and proliferation. Receptor blocked by **basiliximab**; mTOR blocked by **sirolimus and everolimus**; DNA synthesis in proliferating cells blocked by **mycophenolate and azathioprine**.`,
        },
        {
          title: `Effector mechanisms of rejection`,
          content: `- **Cellular (T-cell mediated) rejection:** CD8 cytotoxic T cells kill graft cells via perforin and granzyme; CD4 cells orchestrate inflammation through cytokines and macrophage activation. Histologically, lymphocytes invade tubules (tubulitis) and the intima of arteries (intimal arteritis).
- **Antibody-mediated (humoral) rejection:** donor-specific antibodies (DSA) against HLA or ABO antigens bind the graft endothelium, fix complement (leaving C4d deposited in capillaries) and recruit natural killer cells and macrophages, causing microvascular inflammation, thrombosis and, over time, the obliterative arteriopathy and transplant glomerulopathy of chronic rejection.
- **Innate immunity:** ischaemia–reperfusion injury releases damage-associated molecular patterns that activate Toll-like receptors, complement and neutrophils, increasing graft immunogenicity. This is one reason why grafts with long ischaemia times reject more.

Sensitisation, the presence of preformed anti-HLA antibodies, follows exposure to foreign HLA through **pregnancy, blood transfusion or a previous transplant.** Multiparous women and patients transfused repeatedly on dialysis are therefore the hardest to match, and avoiding unnecessary transfusion in potential recipients is an important principle.`,
        },
      ],
    },
    {
      title: `Pre-transplant Immunological Assessment`,
      content: `Before any transplant the laboratory must answer three questions: are donor and recipient ABO compatible; how well are they HLA matched; and does the recipient already have antibodies against the donor that would destroy the graft?

| Test | What it detects | Interpretation |
| --- | --- | --- |
| ABO grouping | Donor and recipient blood groups | Must follow red cell transfusion rules (group O donor to anyone; AB recipient from anyone) unless a planned ABO-incompatible protocol is used |
| HLA typing (now molecular, by DNA methods) | Donor and recipient HLA-A, -B, -C, -DR, -DQ, -DP | Mismatches counted at A, B and DR (0–6 mismatches) |
| HLA antibody screening (solid-phase single-antigen bead assays) | Recipient anti-HLA antibodies and their specificities | Identifies unacceptable antigens; strength reported as mean fluorescence intensity (MFI) |
| Calculated reaction frequency (cRF) or calculated PRA | Percentage of donors in the population the recipient has antibodies against | Above 85% = highly sensitised; very hard to match |
| Complement-dependent cytotoxicity (CDC) crossmatch | Recipient serum kills donor lymphocytes in the presence of complement | Positive T-cell CDC crossmatch from DSA = contraindication (risk of hyperacute rejection) |
| Flow cytometric crossmatch | Recipient IgG binding to donor T and B cells | More sensitive; positive result means higher risk, may proceed only with desensitisation |
| Virtual crossmatch | Compares recipient antibody profile with donor HLA type | Allows rapid allocation of deceased donor organs and avoids incompatible offers |

**The order of priority:** ABO compatibility and a negative crossmatch are essential for kidney and heart transplantation; good HLA matching is desirable. For the liver, which is relatively resistant to antibody-mediated injury, ABO compatibility is still preferred, but HLA matching and crossmatching are not used to select donors in most programmes.`,
      subsections: [
        {
          title: `HLA matching and graft survival`,
          content: `For kidney transplantation, the number of mismatches at HLA-A, -B and -DR correlates with long-term graft survival. **HLA-DR mismatches matter most,** followed by HLA-B and then HLA-A, because DR antigens are expressed on antigen-presenting cells and drive the helper T-cell response. A 0-0-0 mismatched (full house) deceased donor kidney has the best expected survival, and many allocation schemes prioritise such pairings.

Matching also influences future sensitisation: a recipient who rejects a poorly matched graft develops antibodies against the mismatched antigens and becomes hard to retransplant. Modern molecular matching at the level of **eplets** (small polymorphic surface patches recognised by antibodies) may refine risk assessment further.

For living donor transplantation, a well-matched relative is ideal, but even poorly matched living donor kidneys (including spousal grafts) do better than deceased donor kidneys, because of short ischaemia time and a healthy, fully assessed donor.`,
        },
        {
          title: `The crossmatch in practice`,
          content: `1. The recipient's serum (current, and historical peak samples) is tested against donor lymphocytes. T cells carry HLA class I; B cells carry both class I and class II.
2. A positive T-cell CDC crossmatch caused by donor-specific IgG anti-HLA antibody is an absolute contraindication to kidney or heart transplantation because it predicts hyperacute rejection.
3. A positive crossmatch due to IgM autoantibodies (common in lupus and some infections) is not harmful. It can be identified by treating the serum with dithiothreitol (DTT), which inactivates IgM; if the crossmatch becomes negative, the antibodies were IgM and transplantation may proceed.
4. A negative CDC but positive flow crossmatch, or DSA at low MFI, indicates intermediate risk: transplantation may proceed with stronger induction and close antibody monitoring, or with desensitisation (plasma exchange and intravenous immunoglobulin) in experienced centres.
5. If the pair is incompatible, the best solutions are a different donor, **paired kidney exchange** (swapping donors between two or more incompatible pairs), or desensitisation.

In centres without a full tissue-typing laboratory, samples may be sent to an external laboratory; the logistics of timing and transport must be planned well before the date of surgery.`,
        },
        {
          title: `ABO-incompatible transplants and desensitisation`,
          content: `When the only willing living donor is ABO incompatible or crossmatch positive, three routes exist, in order of preference:

1. **Another compatible donor** from the family, if one exists.
2. **Paired kidney exchange:** two or more incompatible pairs swap donors so that every recipient receives a compatible kidney. National schemes (for example in the UK, the Netherlands and the USA) run computer matching runs several times a year. The ethical safeguards are the same as for any living donation, and the operations are usually done on the same day so that no donor can withdraw after his or her recipient has received a kidney.
3. **Desensitisation**, which is expensive, laboratory-intensive and carries more infection and rejection risk.

**ABO-incompatible (ABOi) living-donor kidney transplantation** depends on lowering the recipient's anti-A or anti-B isoagglutinin titre before surgery: rituximab a few weeks beforehand to deplete B cells, then plasma exchange or immunoadsorption (antigen-specific columns) until the titre is at or below a target (commonly 1:8, varying between centres), with intravenous immunoglobulin in some protocols and standard tacrolimus-based immunosuppression started before surgery. Titres are checked after transplantation, because a rebound in the first two weeks can cause antibody-mediated rejection. After this period the graft often becomes resistant to injury despite circulating antibody, a phenomenon called **accommodation**. Results in experienced centres approach those of compatible transplants, at the price of more infection and bleeding.

**HLA-incompatible desensitisation** (plasma exchange with low-dose IVIG, or high-dose IVIG, sometimes with rituximab; imlifidase, an IgG-cleaving enzyme, is licensed in Europe for highly sensitised deceased donor recipients) aims to turn a positive crossmatch negative on the day of surgery. Outcomes are worse than for compatible transplants, and in a setting without reliable antibody monitoring these programmes are rarely appropriate.`,
        },
      ],
    },
    {
      title: `Organ Donation: Living and Deceased Donors`,
      content: `Organs come from three sources: **living donors**, **donors after brain death (DBD)** and **donors after circulatory death (DCD)**.

| Feature | Living donor | Donation after brain death | Donation after circulatory death |
| --- | --- | --- | --- |
| Organs | Kidney, part of liver, (rarely) lung lobe, part of pancreas or intestine | All organs | Kidney, liver, pancreas, lung; heart in some centres |
| Warm ischaemia | Minimal | Minimal (heart beating at retrieval) | Present: from withdrawal of support to cold perfusion |
| Cold ischaemia | Short (minutes to an hour or two) | Hours | Hours |
| Elective timing | Yes | No | No |
| Main concern | Risk to a healthy person | Haemodynamic instability of brain death | Warm ischaemic injury, delayed graft function, biliary strictures in liver |
| Status in Nigeria | Established for kidney | Not yet operational as a programme | Not practised |

The core ethical principles are: the **dead donor rule** (deceased donors must be dead before organs are removed, and the doctors who diagnose death must be independent of the transplant team); **informed, voluntary and non-coerced consent** by living donors; **no financial gain** from organ donation; equitable allocation; and transparency.`,
      subsections: [
        {
          title: `Living donor evaluation`,
          content: `The living donor is a healthy person undergoing major surgery with no physical benefit to themselves, so the evaluation must be rigorous and the donor's welfare must come first. A separate physician (the donor advocate) should assess the donor.

- **Consent and motivation:** independent psychosocial assessment; exclude coercion, payment and undue family pressure; the donor may withdraw at any time, and the team should provide a confidential medical excuse if they do.
- **Medical:** blood pressure (including ambulatory monitoring when borderline), glucose tolerance, lipids, body mass index, urinalysis for blood and protein, albumin–creatinine ratio, measured or estimated glomerular filtration rate, chest radiograph, ECG and cardiac assessment where indicated.
- **Infection screening:** HIV, hepatitis B surface antigen and core antibody, hepatitis C, syphilis, CMV and EBV serology, and tuberculosis screening; schistosomiasis and malaria history in endemic areas.
- **Anatomy:** CT angiography of the kidneys to define the number of arteries and veins and exclude stones or masses. The left kidney is usually preferred because its renal vein is longer.
- **Cancer screening** appropriate to age and sex.

**Contraindications** to kidney donation include diabetes mellitus (type 1 diabetes absolutely; most centres also exclude type 2 diabetes, although the KDIGO 2017 guideline allows individual assessment of selected older donors with type 2 diabetes or prediabetes), significant hypertension with end-organ damage, reduced GFR for age, significant proteinuria, active malignancy, active infection (HIV, untreated hepatitis), severe obesity, and inability to give free consent. In people of West African ancestry, APOL1 high-risk genotypes are associated with higher lifetime risk of kidney disease in donors; testing is increasingly discussed, and guidelines differ on how it should be used.

**Risks to the donor:** perioperative mortality for donor nephrectomy is approximately 3 per 10,000; complications include bleeding, wound infection and hernia; long-term, there is a small increase in the absolute risk of end-stage kidney disease and of hypertension and pre-eclampsia in later pregnancies, compared with healthy non-donors. Live liver donation (usually right lobe for an adult recipient, left lateral segment for a child) carries a substantially higher risk.`,
        },
        {
          title: `Brain-stem death and the deceased donor`,
          content: `Death may be diagnosed by neurological criteria when there is **irreversible loss of the capacity for consciousness combined with irreversible loss of the capacity to breathe,** as a result of loss of brain-stem function. The UK Academy of Medical Royal Colleges code of practice is widely used as a model.

**Preconditions:** the patient is in apnoeic coma on a ventilator, and the cause is a known, irreversible structural brain injury (trauma, intracranial haemorrhage, hypoxic injury).

**Exclusions:** depressant drugs (sedatives, opioids, thiopentone, alcohol), neuromuscular blocking agents, hypothermia, and severe metabolic, endocrine or electrolyte disturbance must be excluded or corrected before testing.

**Tests** (performed by two senior doctors, at least one a consultant, on two occasions):

1. Pupils fixed and unresponsive to light.
2. Absent corneal reflexes.
3. Absent oculovestibular (caloric) reflexes.
4. No motor response within the cranial nerve distribution to adequate stimulation.
5. Absent gag and cough reflexes.
6. Apnoea test: no respiratory effort when the arterial carbon dioxide tension rises above the threshold (in the UK code, above 6.0 kPa with a rise of at least 0.5 kPa) while oxygenation is maintained.

Spinal reflexes may persist and do not invalidate the diagnosis. Ancillary tests (cerebral angiography, perfusion scanning, EEG in some countries) are used when clinical testing is impossible.

**Physiology of brain death and donor management:** brain-stem coning causes a catecholamine storm followed by vasodilatation and hypotension, diabetes insipidus, hypothermia, coagulopathy and loss of hormonal control. Good donor management in intensive care (restoring intravascular volume, vasopressors, vasopressin or desmopressin for diabetes insipidus, correcting sodium, maintaining temperature, lung-protective ventilation, and in some protocols corticosteroids and thyroid hormone) increases the number and quality of organs retrieved.

In Nigeria, brain-stem death is diagnosed clinically in intensive care units, but there is no operating national deceased donation programme. Building one requires public trust, clear legislation on death and consent, trained coordinators and intensive care capacity.`,
        },
        {
          title: `Law and ethics in Nigeria`,
          content: `The **National Health Act 2014** regulates the removal and use of human tissue: it requires written informed consent for donation and prohibits the sale of, or payment for, human tissue and organs, beyond reimbursement of reasonable costs. Nigeria's international commitments include the **Declaration of Istanbul on Organ Trafficking and Transplant Tourism** (2008, updated 2018) and World Health Assembly guiding principles on human cell, tissue and organ transplantation, which state that organs should be donated freely and that commercialism should be prohibited.

In practice, transplant teams must guard against disguised commercial donation: an unrelated "cousin" who cannot describe the family, a donor from a different region who has met the recipient only recently, or a third-party broker. Hospital ethics committees should review every unrelated donation. Patients who travel abroad for transplantation must be warned that commercial transplants are associated with poorer outcomes, transmitted infection and inadequate documentation, and they should return with full operative, immunological and drug records.`,
        },
      ],
    },
    {
      title: `Organ Preservation and Ischaemia–Reperfusion Injury`,
      content: `From the moment its blood supply stops, an organ suffers ischaemia. **Warm ischaemia time** is the period at body temperature without perfusion (in DCD donors from circulatory arrest to cold perfusion, and in the recipient during the vascular anastomoses). **Cold ischaemia time** is the period of cold storage from perfusion with preservation solution to removal from ice for implantation. Warm ischaemia is far more damaging; cold storage reduces metabolic rate roughly to one tenth at 4 °C.

**Static cold storage** is the standard method: the organ is flushed with a cold preservation solution and stored on ice at about 4 °C. Preservation solutions are designed to prevent cell swelling (impermeants such as lactobionate and raffinose), to mimic intracellular electrolytes, to buffer acidosis and to scavenge free radicals. Examples include University of Wisconsin (UW) solution, histidine–tryptophan–ketoglutarate (HTK) solution and Marshall's (hyperosmolar citrate) solution.

| Organ | Usual maximum acceptable cold ischaemia |
| --- | --- |
| Heart | About 4–6 hours |
| Lung | About 6–8 hours |
| Liver | About 12 hours (shorter is better) |
| Pancreas | About 12 hours |
| Kidney | Up to 24–36 hours, though outcomes are better below 18 hours |

**Machine perfusion** (hypothermic or normothermic) pumps perfusate through the organ: hypothermic machine perfusion of deceased donor kidneys reduces delayed graft function, and normothermic perfusion allows liver, heart and lung grafts to be assessed and reconditioned before implantation.`,
      subsections: [
        {
          title: `Mechanism of ischaemia–reperfusion injury`,
          content: `During ischaemia, ATP is depleted; the sodium–potassium pump fails; cells swell; intracellular calcium rises; anaerobic metabolism causes acidosis; and xanthine dehydrogenase is converted to xanthine oxidase while hypoxanthine accumulates. On reperfusion, oxygen arrives and xanthine oxidase generates reactive oxygen species; mitochondria release more free radicals; endothelium is activated; neutrophils adhere and plug capillaries; complement and Toll-like receptors are activated.

Clinical consequences are:

- **Delayed graft function (DGF)** in the kidney, usually defined as the need for dialysis in the first week after transplantation, mainly from acute tubular necrosis. It is commoner in DCD and older donors and with long cold ischaemia; it lengthens hospital stay, increases the risk of rejection and reduces long-term graft survival.
- **Primary non-function:** the graft never works (more catastrophic in the liver, where urgent retransplantation is needed).
- **Increased immunogenicity** of the graft, increasing acute rejection.
- **Ischaemic-type biliary strictures** after DCD liver transplantation.

Measures to reduce injury: minimise warm and cold ischaemia (good logistics are the cheapest intervention of all), good donor management, appropriate preservation solutions and, where available, machine perfusion.`,
        },
      ],
    },
    {
      title: `Recipient Selection and Assessment`,
      content: `The recipient must have end-stage organ disease, must be fit enough to survive the operation and the immunosuppression, and must be able to adhere to lifelong treatment and follow-up. The assessment is multidisciplinary (surgeon, physician, anaesthetist, transplant coordinator, psychologist, pharmacist, social worker and dietitian).

| Organ | Main indications in adults |
| --- | --- |
| Kidney | End-stage kidney disease from any cause: glomerulonephritis, hypertension, diabetes, polycystic kidney disease, HIV-associated nephropathy (in well-controlled HIV) |
| Liver | Decompensated cirrhosis (viral, alcohol, metabolic dysfunction-associated, autoimmune), hepatocellular carcinoma within criteria (for example Milan criteria), acute liver failure, cholestatic disease (primary biliary cholangitis, primary sclerosing cholangitis), metabolic diseases |
| Heart | End-stage heart failure (dilated or ischaemic cardiomyopathy) despite optimal medical and device therapy |
| Lung | COPD, interstitial lung disease, cystic fibrosis, pulmonary arterial hypertension |
| Pancreas | Type 1 diabetes, usually simultaneous with kidney transplant in diabetic nephropathy |
| Intestine | Intestinal failure with complications of parenteral nutrition |

Scoring systems help prioritise: the **MELD** score (bilirubin, INR, creatinine, with sodium in MELD-Na) predicts short-term mortality in cirrhosis and drives liver allocation in many countries; **Child–Pugh** grades the severity of cirrhosis.

Two liver criteria are examined often:

- **Milan criteria** for hepatocellular carcinoma: a single tumour no larger than 5 cm, or up to three tumours none larger than 3 cm, with no macrovascular invasion and no extrahepatic spread. Patients within Milan have post-transplant survival close to that of patients transplanted for non-malignant disease. Extended criteria (such as UCSF) and alpha-fetoprotein based scores are used in some programmes.
- **King's College criteria** for paracetamol-induced acute liver failure: arterial pH below 7.30 after resuscitation, or all three of INR above 6.5, creatinine above 300 µmol/L and grade 3–4 encephalopathy. Separate criteria apply to non-paracetamol causes. Patients meeting them have a high mortality without urgent transplantation.`,
      subsections: [
        {
          title: `Kidney recipient work-up`,
          content: `- **History and examination:** cause of kidney failure (and risk of recurrence in the graft, for example focal segmental glomerulosclerosis, IgA nephropathy, atypical haemolytic uraemic syndrome), urinary tract anatomy, bladder function, previous transfusions, pregnancies and transplants.
- **Cardiovascular assessment:** the main cause of perioperative and long-term death; ECG, echocardiography, and stress testing or angiography in high-risk patients (diabetics, older patients, those with previous cardiac disease).
- **Iliac vessels:** palpation of femoral pulses, and imaging (Doppler or non-contrast CT for calcification) in diabetics, smokers and older patients, because heavily calcified iliac arteries may make the arterial anastomosis impossible.
- **Infection screening:** HIV, hepatitis B and C, CMV, EBV, varicella zoster, syphilis, and tuberculosis (chest radiograph and interferon-gamma release assay or tuberculin test); stool for parasites and Strongyloides serology or empirical ivermectin in endemic regions; dental review.
- **Cancer screening:** active malignancy is a contraindication; after treated cancer, a disease-free interval (commonly 2–5 years, depending on the cancer) is usually required.
- **Urological:** urodynamic studies or cystourethrography if bladder dysfunction is suspected; native nephrectomy for massive polycystic kidneys, recurrent pyelonephritis or heavy proteinuria in selected cases.
- **Immunological:** ABO, HLA typing, antibody screen.
- **Psychosocial:** understanding, support, and the financial ability to buy drugs for life.
- **Vaccination:** complete inactivated vaccines (hepatitis B, pneumococcal, influenza) and live vaccines (varicella, yellow fever, MMR) at least four weeks before transplantation, because live vaccines are contraindicated afterwards.

**Absolute contraindications** generally include active untreated infection or malignancy, severe uncorrectable cardiac or pulmonary disease, a life expectancy shorter than the expected benefit, active substance misuse, and persistent non-adherence. Well-controlled HIV infection (undetectable viral load, adequate CD4 count) is no longer a contraindication in experienced centres.`,
        },
      ],
    },
    {
      title: `Surgical Principles of the Main Transplants`,
      content: `Transplant surgery combines vascular surgery, visceral surgery and meticulous organ handling. The basic steps are the same for every organ: **retrieval** (the donor operation), **bench preparation** (back-table dissection of the cold organ), **implantation** (vascular anastomoses, then reperfusion) and **reconstruction of drainage** (ureter, bile duct, or enteric drainage).

The deceased donor retrieval is performed through a midline laparotomy (and sternotomy for thoracic organs): the aorta is cannulated, the organs are perfused in situ with cold preservation solution while ice slush is placed in the abdomen, and the organs are removed with generous vascular cuffs (an aortic patch, or Carrel patch, around the renal arteries) and lengths of vessel for reconstruction.`,
      subsections: [
        {
          title: `Kidney transplantation step by step`,
          content: `**Living donor nephrectomy** is now performed laparoscopically (transperitoneal or hand-assisted, or retroperitoneoscopic) in most centres, which reduces pain and recovery time; open nephrectomy through a flank incision remains acceptable where laparoscopic expertise is lacking. The donor is kept well hydrated, and the artery and vein are divided with the longest safe length.

**Implantation** (heterotopic, in the iliac fossa, extraperitoneal):

1. A curved lower-quadrant (Rutherford Morison or hockey-stick) incision; the right iliac fossa is often preferred for the first graft because the external iliac vein is more superficial.
2. The external iliac vessels are exposed retroperitoneally, ligating lymphatics carefully over the vessels to prevent lymphocele.
3. Renal vein to external iliac vein, end-to-side.
4. Renal artery to external iliac artery, end-to-side (with an aortic patch from a deceased donor), or to the internal iliac artery end-to-end in some cases.
5. Clamps are released and the graft reperfused; it should become pink and firm, and urine may appear within minutes when the graft is from a living donor.
6. Ureteric implantation into the bladder by an extravesical ureteroneocystostomy with an antireflux tunnel (Lich–Gregoir technique), usually over a double-J stent removed after about 2–6 weeks (practice varies between units).

**Intraoperative and early care:** maintain adequate intravascular volume and blood pressure to perfuse the graft; give induction immunosuppression and antibiotic prophylaxis; monitor urine output hourly with replacement of losses (a living donor graft may produce large volumes of urine); Doppler ultrasound of the graft early if output falls.

**Multiple renal arteries** are anastomosed together on the bench or separately; a small lower-pole artery must be preserved because it often supplies the ureter, and its loss causes ureteric necrosis.`,
        },
        {
          title: `Liver, pancreas, heart and lung in outline`,
          content: `- **Liver transplantation (orthotopic):** recipient hepatectomy, often in a patient with portal hypertension and coagulopathy, then implantation with anastomoses of the suprahepatic vena cava (either replacing the cava or by the piggyback technique preserving it), portal vein, hepatic artery and bile duct (duct-to-duct or Roux-en-Y hepaticojejunostomy). Variants include split-liver grafts (one deceased liver divided for an adult and a child) and living donor right or left lobe grafts. The hepatic artery is the sole blood supply of the donor bile duct, so hepatic artery thrombosis causes biliary necrosis and graft loss.
- **Pancreas transplantation:** usually simultaneous pancreas–kidney transplantation for type 1 diabetes with end-stage kidney disease. The whole pancreas with a segment of duodenum is placed heterotopically, arterial supply via a Y-graft of donor iliac artery, with enteric (or, historically, bladder) drainage of exocrine secretions. Graft thrombosis is the main early technical cause of loss.
- **Heart transplantation:** orthotopic, by bicaval anastomosis; the denervated heart responds to exercise only through circulating catecholamines, and recipients usually do not feel angina (partial reinnervation occurs in some after several years), so cardiac allograft vasculopathy often presents silently with heart failure, arrhythmia or sudden death and is screened for by surveillance angiography.
- **Lung transplantation:** single or bilateral sequential; anastomoses of bronchus, pulmonary artery and left atrial cuff; the most rejection-prone of the solid organs, with chronic lung allograft dysfunction (bronchiolitis obliterans syndrome) limiting long-term survival.`,
        },
      ],
    },
    {
      title: `Rejection: Classification, Diagnosis and Treatment`,
      content: `Rejection is classified by **timing** and, more usefully, by **mechanism** (T-cell mediated or antibody-mediated), because treatment depends on the mechanism.

| Type | Timing | Mechanism | Pathology | Outcome |
| --- | --- | --- | --- | --- |
| Hyperacute | Minutes to hours (on the table) | Preformed antibodies (anti-ABO or anti-HLA) fix complement on endothelium | Thrombosis, neutrophils, haemorrhagic infarction | Irreversible; graft must be removed |
| Accelerated acute | 2–5 days | Anamnestic (memory) antibody and T-cell response in a sensitised recipient | Vascular rejection | Often severe |
| Acute T-cell mediated (TCMR) | Commonest in the first 3–6 months, but any time | CD4 and CD8 T cells | Interstitial infiltrate, tubulitis, intimal arteritis | Usually reversible |
| Acute antibody-mediated (ABMR) | Days to years | Donor-specific antibodies, complement, NK cells | Microvascular inflammation (glomerulitis, peritubular capillaritis), C4d deposition | Harder to treat |
| Chronic (chronic active ABMR, chronic allograft injury) | Months to years | Mainly antibody-mediated; also non-immune factors | Transplant glomerulopathy, arterial intimal fibrosis, interstitial fibrosis and tubular atrophy (IFTA) | Progressive, largely irreversible |

Hyperacute rejection has become very rare because of accurate ABO grouping and crossmatching. Its occurrence is a failure of the pre-transplant process. A different but related phenomenon, **graft-versus-host disease**, occurs when immunocompetent donor lymphocytes attack the recipient; it is the main problem in bone marrow transplantation and is rare but often fatal after liver and small-bowel transplantation.`,
      subsections: [
        {
          title: `Recognising acute rejection in a kidney`,
          content: `Modern immunosuppression has made the classic picture (fever, graft tenderness and swelling, oliguria) uncommon. Most acute rejection presents as a **rise in serum creatinine** without symptoms, discovered on routine monitoring, sometimes with new proteinuria or rising blood pressure. Every rise in creatinine after kidney transplantation therefore requires a systematic search for the cause.

| Cause of graft dysfunction | Typical timing | Key test |
| --- | --- | --- |
| Hypovolaemia or hypotension | Any time | Clinical assessment, fluid balance |
| Acute tubular necrosis (delayed graft function) | First days | Doppler (good perfusion), biopsy if prolonged |
| Renal artery or vein thrombosis | First days | Doppler: absent arterial flow or reversed diastolic flow |
| Urine leak | First 1–2 weeks | Drain fluid creatinine much higher than serum; ultrasound or nuclear scan |
| Ureteric obstruction | Weeks to months | Ultrasound: hydronephrosis |
| Lymphocele | Weeks | Ultrasound collection; fluid creatinine equal to serum |
| Acute rejection | Mostly first months | Biopsy |
| Calcineurin inhibitor toxicity | Any time | Trough drug level, biopsy |
| BK polyomavirus nephropathy | Usually first year | Plasma BK viral load, biopsy with SV40 staining |
| Transplant renal artery stenosis | Months | Doppler; angiography |
| Recurrent or new kidney disease | Months to years | Biopsy, proteinuria |
| Pyelonephritis | Any time | Urine culture |

**The approach:** check volume status and drug levels, culture the urine, and perform an ultrasound with Doppler first. If these do not explain the rise, a **percutaneous ultrasound-guided graft biopsy** (the gold standard for diagnosing rejection) is performed, with measurement of donor-specific antibodies.`,
        },
        {
          title: `The Banff classification`,
          content: `The Banff classification, developed through consensus meetings since 1991 and updated regularly, standardises the reporting of kidney allograft biopsies (with parallel schemes for other organs). Its main diagnostic categories are:

| Category | Meaning |
| --- | --- |
| 1 | Normal biopsy or non-specific changes |
| 2 | Antibody-mediated changes: active ABMR, chronic active ABMR, or C4d staining without evidence of rejection |
| 3 | Suspicious (borderline) for acute TCMR |
| 4 | T-cell mediated rejection: acute TCMR grades IA, IB (tubulitis), IIA, IIB, III (arteritis), and chronic active TCMR |
| 5 | Interstitial fibrosis and tubular atrophy without evidence of a specific cause |
| 6 | Other changes not due to rejection: BK nephropathy, CNI toxicity, acute tubular injury, recurrent disease, PTLD |

The diagnosis of active ABMR requires three elements: histological evidence of acute injury (microvascular inflammation, arteritis or thrombotic microangiopathy), evidence of antibody interaction with endothelium (C4d staining or moderate microvascular inflammation), and serological evidence of donor-specific antibodies (in the 2019 rules, linear C4d staining or validated molecular markers can stand in for DSA in some circumstances). The 2022 update added a category of **microvascular inflammation without DSA or C4d**, and a **probable ABMR** category for cases that do not meet every criterion; trainees should know that the scheme is revised every two years and quote the version they use.

The grading of acute TCMR rests on three lesion scores: **i** (interstitial inflammation), **t** (tubulitis) and **v** (intimal arteritis). Grade IA is significant inflammation (more than 25% of unscarred cortex) with moderate tubulitis; IB the same with severe tubulitis; IIA mild to moderate intimal arteritis; IIB severe intimal arteritis (more than 25% of the luminal area); and III transmural arteritis or fibrinoid necrosis of the arterial wall.`,
        },
        {
          title: `Treatment of rejection`,
          content: `**Acute T-cell mediated rejection:**

1. Pulsed intravenous methylprednisolone, typically 250–500 mg daily for three days (doses vary between units), for borderline and grade I rejection; most episodes respond.
2. Steroid-resistant rejection, or grade II or III (vascular) rejection: a T-cell depleting antibody such as rabbit anti-thymocyte globulin (commonly 1–1.5 mg/kg/day for several days, with premedication and monitoring of white cell and platelet counts).
3. Optimise maintenance therapy: confirm adherence, check tacrolimus trough levels, increase the dose or convert from ciclosporin to tacrolimus, and ensure the antiproliferative agent is at full dose.
4. Give infection prophylaxis again (CMV and Pneumocystis) after treatment with depleting antibody.

**Active antibody-mediated rejection:** treatment aims to remove antibody and suppress its production: **plasma exchange** plus **intravenous immunoglobulin**, with pulsed steroids and optimised tacrolimus and mycophenolate. Rituximab (anti-CD20), bortezomib (proteasome inhibitor against plasma cells), eculizumab (anti-C5) and anti-IL-6 pathway agents (tocilizumab, and clazakizumab in trials) have been used, but the evidence for each is weak or negative and guidelines differ. The response is less reliable than for TCMR.

**Chronic rejection** has no proven effective treatment; management focuses on optimising immunosuppression and adherence, controlling blood pressure and proteinuria (ACE inhibitors or angiotensin receptor blockers), and planning for dialysis or retransplantation.

**Hyperacute rejection** cannot be treated; the graft is removed (transplant nephrectomy).

The most important modifiable cause of late rejection worldwide, and especially where patients pay for their own drugs, is **non-adherence** to immunosuppression.`,
        },
      ],
    },
    {
      title: `Immunosuppression`,
      content: `Immunosuppression has three phases: **induction** (intense immunosuppression around the time of transplantation, when the risk of rejection is highest), **maintenance** (lifelong, tapered to the lowest effective level), and **treatment of rejection.** The aim is to prevent rejection while minimising infection, cancer and drug toxicity, and the balance is individualised according to immunological risk (sensitisation, HLA mismatch, previous graft loss, donor type) and the recipient's age and comorbidities.

| Drug class | Examples | Mechanism | Main toxicities |
| --- | --- | --- | --- |
| Calcineurin inhibitors (CNI) | Tacrolimus, ciclosporin | Bind FKBP-12 (tacrolimus) or cyclophilin (ciclosporin); inhibit calcineurin, blocking IL-2 transcription | Nephrotoxicity, hypertension, hyperkalaemia, hypomagnesaemia, neurotoxicity (tremor, seizures, PRES), new-onset diabetes (tacrolimus more), hirsutism and gum hypertrophy (ciclosporin), thrombotic microangiopathy |
| Antiproliferatives | Mycophenolate mofetil or mycophenolic acid, azathioprine | Inhibit inosine monophosphate dehydrogenase and purine synthesis (mycophenolate); purine analogue (azathioprine) | Leucopenia, anaemia, diarrhoea and GI upset (mycophenolate), teratogenicity (mycophenolate), hepatotoxicity and marrow suppression (azathioprine, worse with allopurinol and low TPMT activity) |
| mTOR inhibitors | Sirolimus, everolimus | Bind FKBP-12; inhibit mTOR, blocking IL-2 driven proliferation | Impaired wound healing, lymphocele, hyperlipidaemia, mouth ulcers, proteinuria, pneumonitis, oedema; anti-cancer effect (useful in Kaposi sarcoma and skin cancer) |
| Corticosteroids | Methylprednisolone, prednisolone | Broad suppression of cytokine gene transcription | Diabetes, osteoporosis, avascular necrosis, cataract, weight gain, hypertension, poor wound healing, adrenal suppression |
| Co-stimulation blocker | Belatacept | CTLA-4 fusion protein blocking CD80/86 to CD28 | Higher early rejection; PTLD in EBV-seronegative recipients (contraindicated in them) |
| IL-2 receptor antibody (induction) | Basiliximab | Anti-CD25 monoclonal antibody, non-depleting | Few side effects |
| T-cell depleting antibodies (induction and rejection) | Rabbit anti-thymocyte globulin, alemtuzumab (anti-CD52) | Deplete lymphocytes | Cytokine release, fever, leucopenia, thrombocytopenia, increased infection and PTLD |

The commonest modern maintenance regimen for kidney transplantation is **triple therapy: tacrolimus, mycophenolate and prednisolone,** after induction with basiliximab in low-risk recipients or anti-thymocyte globulin in high-risk recipients (KDIGO guidance). Many centres withdraw or minimise steroids early in low-risk recipients.`,
      subsections: [
        {
          title: `Typical doses and monitoring`,
          content: `Doses below are typical of adult kidney transplant protocols; every unit has its own protocol and targets vary.

- **Basiliximab:** 20 mg intravenously within the two hours before surgery and 20 mg on the fourth postoperative day.
- **Rabbit anti-thymocyte globulin (induction):** commonly 1–1.5 mg/kg intravenously daily for a total of about 4.5–6 mg/kg, through a central line or with heparin and hydrocortisone in the infusion, after premedication with paracetamol, an antihistamine and steroid; reduce or omit a dose for leucopenia or thrombocytopenia.
- **Tacrolimus (twice daily formulation):** starting dose about 0.1–0.2 mg/kg/day orally in two divided doses (protocols differ), adjusted to a trough (12-hour) blood level, commonly around 8–12 ng/mL in the first months and around 5–8 ng/mL later. Once-daily prolonged-release formulations exist; switching between brands and formulations must be done under supervision because their pharmacokinetics differ.
- **Ciclosporin:** dosed to trough (C0) or two-hour (C2) levels; targets differ by unit and time from transplant.
- **Mycophenolate mofetil:** commonly 1 g orally twice daily (doses of 750 mg–1.5 g twice daily are used), reduced for leucopenia or GI intolerance.
- **Azathioprine:** about 1–2 mg/kg/day orally, the alternative when mycophenolate is unaffordable, not tolerated, or pregnancy is planned.
- **Prednisolone:** high doses initially (intravenous methylprednisolone at surgery), tapered over weeks to a maintenance dose of about 5 mg daily, or withdrawn.

**Monitoring:** CNI trough levels (frequently at first, then at every clinic visit), creatinine and electrolytes (potassium, magnesium), full blood count, glucose and HbA1c, lipids, liver tests, urine protein, blood pressure, and donor-specific antibodies at intervals.`,
        },
        {
          title: `Drug interactions that cause harm`,
          content: `Tacrolimus, ciclosporin, sirolimus and everolimus are metabolised by **cytochrome P450 3A4** and transported by P-glycoprotein, and they have a narrow therapeutic index. Many common drugs alter their levels:

| Effect on CNI and mTOR levels | Drugs |
| --- | --- |
| Increase levels (toxicity: nephrotoxicity, tremor, seizures) | Clarithromycin, erythromycin, fluconazole, itraconazole, voriconazole, diltiazem, verapamil, HIV protease inhibitors (ritonavir, cobicistat), grapefruit juice |
| Decrease levels (rejection) | Rifampicin, rifabutin, carbamazepine, phenytoin, phenobarbital, St John's wort, efavirenz |

**Rifampicin** is a particular problem in Nigeria, where tuberculosis is common: it induces CYP3A4 so strongly that CNI doses may need to be increased several-fold, with very close level monitoring; many centres substitute rifabutin. Other important interactions: **allopurinol with azathioprine** (severe marrow suppression; avoid or reduce azathioprine dose drastically); **NSAIDs** with CNIs (nephrotoxicity, hyperkalaemia); and **co-trimoxazole and ACE inhibitors** contributing to hyperkalaemia.

Every new prescription for a transplant recipient, including from a pharmacy or another hospital, should be checked for interactions, and herbal medicines (widely used in our setting, with unknown effects on drug metabolism and kidney function) should be actively asked about.`,
        },
      ],
    },
    {
      title: `Infection After Transplantation`,
      content: `Infection is the commonest serious complication in the first year after transplantation and the leading cause of death with a functioning graft in many low- and middle-income settings. The risk depends on the **net state of immunosuppression** (dose and duration of drugs, depleting antibodies, neutropenia, diabetes, uraemia) and on **epidemiological exposures** (donor-derived infection, hospital organisms, community and endemic infections, reactivation of latent infection). The typical timeline helps diagnosis:

| Period | Typical infections |
| --- | --- |
| First month | Surgical and hospital-acquired: wound infection, urinary tract infection, line sepsis, pneumonia, anastomotic leak, Clostridioides difficile; donor-derived infection; reactivated herpes simplex |
| Months 1–6 (peak of immunosuppression) | Opportunistic: CMV, Pneumocystis jirovecii, BK polyomavirus, reactivated tuberculosis, hepatitis B and C reactivation, Listeria, Nocardia, Toxoplasma, Aspergillus, Cryptococcus, Strongyloides hyperinfection |
| After 6 months | Community-acquired infections (pneumococcus, influenza, urinary infection); late viral (CMV, EBV and PTLD, varicella zoster); opportunistic infection in those needing heavy immunosuppression |

Clinical signs are blunted: fever may be absent and peritonitis may present only with vague pain or ileus, so investigation should be early and broad.

**Standard prophylaxis** (KDIGO and most protocols):

- **Pneumocystis:** co-trimoxazole 480 mg orally daily (or 960 mg three times a week) for at least 3–6 months, longer after anti-rejection treatment.
- **CMV:** prophylaxis or pre-emptive monitoring, according to donor and recipient serostatus.
- **Urinary infection:** co-trimoxazole also covers many urinary pathogens.
- **Fungal:** oral nystatin or fluconazole in some protocols.
- **Tuberculosis:** treatment of latent infection where indicated.`,
      subsections: [
        {
          title: `Cytomegalovirus`,
          content: `CMV is the single most important opportunistic infection after solid organ transplantation. It causes **CMV syndrome** (fever, malaise, leucopenia, thrombocytopenia, raised transaminases) and **tissue-invasive disease** (colitis, oesophagitis, hepatitis, pneumonitis, retinitis), and it has indirect effects: increased rejection, other opportunistic infection, post-transplant diabetes and EBV-related PTLD.

**Risk** is highest when a seronegative recipient receives an organ from a seropositive donor (**D+/R−**), intermediate when the recipient is seropositive (R+), and lowest when both are seronegative. In West Africa most adults are CMV seropositive, so D+/R− is less common than in Europe, but it occurs, particularly in children.

**Prevention:**

- **Universal prophylaxis:** valganciclovir 900 mg orally once daily (adjusted for kidney function) for 3 months in R+ recipients and 6 months in D+/R− kidney recipients.
- **Pre-emptive therapy:** weekly quantitative CMV PCR and treatment when viraemia crosses a threshold; this needs reliable laboratory access.
- Letermovir is an alternative prophylactic agent in high-risk kidney recipients, with less marrow toxicity.

**Treatment** of disease: intravenous ganciclovir (5 mg/kg twice daily, adjusted for kidney function) or oral valganciclovir 900 mg twice daily for non-severe disease, given for at least two weeks and until viraemia has cleared on one or two consecutive weekly PCR tests, with reduction of immunosuppression where possible.`,
        },
        {
          title: `BK virus, tuberculosis and endemic infections`,
          content: `- **BK polyomavirus nephropathy** affects the kidney graft, usually in the first year, and presents as a silent rise in creatinine. Screening by plasma BK PCR (monthly for the first months, then at intervals) detects viraemia early. The diagnosis is confirmed by biopsy showing viral cytopathic changes with SV40 immunostaining. There is no reliably effective antiviral; the treatment is **reduction of immunosuppression** (protocols differ: many reduce or stop the antimetabolite first and then lower the CNI target, others lower the CNI first; the AST guidance accepts either). Mistaking BK nephropathy for rejection and increasing immunosuppression destroys the graft.
- **Tuberculosis:** the incidence after transplantation is many times that of the general population, and presentation is often extrapulmonary or disseminated. Screen before transplantation; treat latent infection with isoniazid (with pyridoxine) for 6–9 months, which does not interact significantly with CNIs. Treat active disease with standard regimens, substituting rifabutin for rifampicin or increasing CNI doses with close monitoring.
- **Hepatitis B:** HBsAg-positive recipients need antiviral therapy (entecavir or tenofovir) to prevent reactivation; anti-HBc positive donors can transmit infection, particularly with liver grafts.
- **Malaria, Strongyloides, histoplasmosis and cryptococcosis** must be considered in West African recipients; Strongyloides hyperinfection under steroids is often fatal, which is why pre-transplant screening or empirical ivermectin is recommended for patients from endemic areas.
- **Vaccination:** inactivated vaccines (influenza annually, pneumococcal, hepatitis B, COVID-19) are safe after transplantation; live vaccines (yellow fever, oral polio, MMR, varicella, BCG) are contraindicated.`,
        },
      ],
    },
    {
      title: `Malignancy, Metabolic and Surgical Complications`,
      content: `**Malignancy** is increased because immunosuppression impairs immune surveillance against oncogenic viruses and tumour cells. The excess risk is greatest for virus-driven cancers.

| Cancer | Association and features |
| --- | --- |
| Non-melanoma skin cancer (squamous cell carcinoma especially) | Commonest cancer in fair-skinned recipients; HPV and ultraviolet light; aggressive, multiple; prevention by sun protection and screening |
| Post-transplant lymphoproliferative disorder (PTLD) | EBV-driven B-cell proliferation; highest risk in EBV-seronegative recipients (children) of seropositive organs and after depleting antibodies; presents with lymphadenopathy, tonsillar enlargement, fever, gut or graft involvement |
| Kaposi sarcoma | HHV-8; particularly relevant in Africa, the Middle East and Mediterranean populations; purple plaques, nodules, visceral disease; responds to reduction of immunosuppression and switch to an mTOR inhibitor |
| Anogenital and cervical cancer | HPV; regular cervical screening required |
| Hepatocellular carcinoma | Hepatitis B or C; recurrence after liver transplantation for HCC |
| Renal cell carcinoma of native kidneys | Acquired cystic kidney disease |

**PTLD management:** confirm by tissue biopsy (excision biopsy of a node or lesion), stage with CT or PET–CT, then **reduce immunosuppression** as the first step. Rituximab is added for CD20-positive disease that does not respond, and chemotherapy (for example R-CHOP) for aggressive or refractory disease. Monitoring EBV viral load in high-risk recipients allows early detection.

In Black African patients, skin cancers are less common than in white recipients, and **Kaposi sarcoma** assumes greater importance.`,
      subsections: [
        {
          title: `Metabolic and cardiovascular complications`,
          content: `**Cardiovascular disease is the leading cause of death with a functioning graft** in most kidney transplant series from high-income countries. Recipients carry the vascular legacy of chronic kidney disease (often diabetes, hypertension, left ventricular hypertrophy, vascular calcification) and immunosuppression adds new risks:

- **Hypertension:** from CNIs, steroids, graft dysfunction and native kidneys; calcium channel blockers are often first choice (note that diltiazem and verapamil raise CNI levels).
- **Post-transplant diabetes mellitus (PTDM):** due to tacrolimus (more than ciclosporin), steroids and weight gain; screen glucose and HbA1c regularly; manage with lifestyle, oral agents or insulin, and consider reducing steroids.
- **Dyslipidaemia:** from mTOR inhibitors, steroids and CNIs; treat with statins (lower doses with ciclosporin because of interaction).
- **Bone disease:** persistent hyperparathyroidism (tertiary), steroid osteoporosis, and avascular necrosis of the femoral head.
- **Anaemia, erythrocytosis, hyperuricaemia and gout, hypomagnesaemia and hyperkalaemia.**
- **CNI nephrotoxicity:** acute (vasoconstriction, reversible, related to high levels) and chronic (arteriolar hyalinosis, striped interstitial fibrosis). Biopsy may also show isometric vacuolisation of tubular cells. Management is dose reduction to the target range, or conversion to a CNI-minimising regimen.`,
        },
        {
          title: `Surgical complications of kidney transplantation`,
          content: `| Complication | Timing and features | Management |
| --- | --- | --- |
| Haemorrhage | First hours; falling haemoglobin, swelling, tachycardia | Correct coagulopathy; re-explore |
| Renal artery thrombosis | First days; sudden anuria (in a previously functioning graft) | Doppler; emergency exploration; graft usually lost |
| Renal vein thrombosis | First days; pain, swollen graft, haematuria, oliguria | Doppler shows reversed diastolic arterial flow; emergency exploration; usually graft loss |
| Urine leak | First 1–2 weeks; pain, wound discharge, rising creatinine; drain fluid creatinine far above serum | Bladder catheter, nephrostomy and stent; surgical repair or reimplantation if large or persistent |
| Ureteric stenosis | Weeks to months; hydronephrosis, rising creatinine; usually at the ureterovesical junction from distal ureteric ischaemia | Percutaneous nephrostomy, antegrade stent or balloon dilatation; surgical reimplantation or ureteroureterostomy to native ureter if recurrent |
| Lymphocele | Weeks; swelling, leg oedema, hydronephrosis by compression, DVT; fluid creatinine equal to serum | Observe if small; aspiration (recurs often); laparoscopic or open peritoneal fenestration (marsupialisation) if symptomatic or recurrent |
| Transplant renal artery stenosis | Months; resistant hypertension, bruit, creatinine rise (especially after ACE inhibitor), fluid retention | Doppler (high peak systolic velocity); angiography with angioplasty and stent |
| Wound infection, dehiscence and incisional hernia | Weeks; commoner with obesity, diabetes, sirolimus and steroids | Standard surgical care; avoid early mTOR inhibitors in high-risk wounds |

**The acute abdomen in a transplant recipient:** steroids mask peritonism; perforated diverticulitis, perforated peptic ulcer, CMV colitis and post-transplant pancreatitis may present with few signs. A low threshold for CT and early surgical review saves lives.`,
        },
      ],
    },
    {
      title: `Outcomes and Special Groups`,
      content: `Outcomes have improved steadily. In high-income registries, one-year kidney graft survival now exceeds 90% for deceased donor grafts and is higher for living donor grafts; the expected median graft survival of a living donor kidney is around 15–20 years, and of a deceased donor kidney somewhat less. Short-term results in experienced African centres are reported to be comparable, but long-term outcomes in low-resource settings are often limited by infection, drug supply interruptions and loss to follow-up; robust Nigerian registry data are lacking.

The main causes of **late kidney graft loss** are **death with a functioning graft** (cardiovascular disease, infection, cancer) and **chronic antibody-mediated rejection**, the latter strongly associated with non-adherence and under-immunosuppression.

**Factors predicting better kidney graft survival:** living donor; younger donor; short cold ischaemia; good HLA match (especially at DR); low sensitisation; no delayed graft function; no acute rejection episodes; adherence; and pre-emptive transplantation (before starting dialysis) or short time on dialysis.`,
      subsections: [
        {
          title: `Children`,
          content: `- Common causes of end-stage kidney disease in children are congenital anomalies of the kidney and urinary tract (posterior urethral valves, dysplasia, reflux), focal segmental glomerulosclerosis and hereditary diseases. Bladder function must be assessed and optimised, and bladder augmentation may be needed before transplantation.
- An adult kidney can be transplanted into a small child, usually intraperitoneally with anastomoses to the aorta and vena cava; large volume loading is needed to perfuse the adult kidney.
- Children are more often EBV and CMV seronegative, so primary infection and PTLD are greater risks.
- Steroid minimisation helps growth; growth hormone may be used.
- **Adolescents** have the highest rates of non-adherence and graft loss; structured transition to adult services is essential.
- Paediatric liver transplantation (commonly for biliary atresia after failed Kasai portoenterostomy) uses split or living donor left lateral segment grafts.`,
        },
        {
          title: `Older recipients`,
          content: `Age itself is not a contraindication; physiological fitness is what matters. Older recipients have more cardiovascular disease and frailty, are more susceptible to infection and cancer, and reject less vigorously, so immunosuppression is often lighter. Allocation schemes may match older donor kidneys to older recipients (for example the Eurotransplant Senior Program). Survival benefit over dialysis is generally preserved in carefully selected older patients.`,
        },
        {
          title: `Pregnancy after transplantation`,
          content: `Kidney transplantation restores fertility within months, so contraception counselling must start before discharge. Pregnancy is generally advised **at least one year after transplantation**, when graft function is stable (creatinine ideally below about 133 µmol/L with minimal proteinuria), there has been no recent rejection, and the drug regimen is safe.

- **Mycophenolate is teratogenic** (miscarriage, facial clefts, ear and other malformations) and must be stopped, and replaced with azathioprine, at least six weeks before conception (manufacturers' advice). Sirolimus and everolimus are also stopped.
- Tacrolimus, ciclosporin, azathioprine and prednisolone are continued; CNI levels fall in pregnancy as volume of distribution and metabolism increase, so trough levels must be monitored more often.
- Risks: pre-eclampsia, preterm birth, low birth weight, infection and (uncommonly) graft dysfunction. Low-dose aspirin is usually given to reduce pre-eclampsia risk.
- The transplanted kidney in the iliac fossa does not obstruct vaginal delivery; caesarean section is for obstetric indications, and the surgeon must know the position of the graft and ureter.
- Breastfeeding is generally considered acceptable with tacrolimus, prednisolone and azathioprine.`,
        },
      ],
    },
    {
      title: `Transplantation in Resource-Limited Settings`,
      content: `Living-donor kidney transplantation can be done safely in Nigeria, and several teaching hospitals and private centres have built transplant teams. The challenges are not mainly surgical; they are systemic.

| Challenge | Practical response |
| --- | --- |
| Cost of drugs paid out of pocket | Counsel and plan finances before surgery; affordable regimens (azathioprine instead of mycophenolate; generic tacrolimus with level monitoring); health insurance advocacy |
| Drug supply interruptions and counterfeit drugs | Reliable pharmacy sources; supplies held in reserve; recipients taught never to stop drugs; avoid brand switching without level checks |
| Limited tacrolimus level and viral PCR testing | Regional reference laboratories; sample transport; clinical vigilance; universal CMV prophylaxis rather than pre-emptive monitoring where PCR is unreliable |
| Limited tissue typing and antibody testing | Partnerships with accredited laboratories; prioritise ABO compatibility and crossmatch; prefer well-matched related donors |
| No deceased donor programme | Legal framework for brain-stem death and consent; training of ICU staff and coordinators; public education through religious and community leaders |
| Commercial donation and transplant tourism | Ethics committee review of every donor; enforce the National Health Act; counsel patients about the risks of commercial transplants abroad |
| High burden of TB, hepatitis B, HIV and parasitic infection | Thorough pre-transplant screening; isoniazid preventive therapy; antiviral prophylaxis; ivermectin; vaccination |
| Late presentation and dialysis access | Earlier referral of chronic kidney disease patients; pre-emptive living donor transplantation where possible |
| Loss to follow-up | Clear follow-up schedule, phone contact, shared care with referring physicians, patient-held records |

The principle is that a transplant programme is a lifelong commitment, not a single operation: a graft performed without secure arrangements for drugs, monitoring and follow-up may fail within months, wasting the gift of a living donor who has accepted surgical risk.`,
      subsections: [
        {
          title: `The post-transplant clinic`,
          content: `A typical schedule after kidney transplantation is two or three clinic visits each week for the first month, weekly in months 2–3, every two to four weeks until six months, then every one to three months for life. At each visit:

1. Ask about adherence (directly and without judgement), side effects, fever, urine output, new medicines and herbal remedies.
2. Measure weight, blood pressure, and examine the graft and wound.
3. Check creatinine, electrolytes, full blood count, CNI trough level, glucose, urinalysis and protein; periodically lipids, liver tests, CMV and BK PCR, donor-specific antibodies.
4. Review prophylaxis end dates, vaccinations, cancer screening (skin, cervical, breast, colorectal) and contraception.
5. Reinforce the warning signs that need urgent contact: fever, reduced urine output, graft pain, diarrhoea or vomiting that prevents drug absorption.

Living donors also need lifelong follow-up (at least annual blood pressure, creatinine and urine protein), which is easily neglected.`,
        },
      ],
    },
  ],

  keyPoints: [
    `An allograft is between genetically different members of the same species and always needs immunosuppression; isografts between identical twins and autografts do not.`,
    `ABO compatibility and a negative donor-specific crossmatch are essential before kidney and heart transplantation; a positive T-cell CDC crossmatch from IgG anti-HLA antibody predicts hyperacute rejection.`,
    `HLA genes on chromosome 6 are inherited as haplotypes; siblings have a 25% chance of being HLA-identical, and in kidney matching HLA-DR mismatches matter most.`,
    `Sensitisation follows pregnancy, blood transfusion and previous transplants; avoid unnecessary transfusion in potential recipients.`,
    `Living donor kidneys outperform deceased donor kidneys because of short ischaemia and healthy donors; the donor's safety and free consent come first.`,
    `Brain-stem death is diagnosed only after preconditions are met and reversible causes (drugs, hypothermia, metabolic disturbance) excluded, by two senior doctors independent of the transplant team.`,
    `Acute rejection usually presents as a silent rise in creatinine; graft biopsy, reported by the Banff classification, is the gold standard for diagnosis.`,
    `TCMR responds to pulsed methylprednisolone (anti-thymocyte globulin if resistant or vascular); ABMR is treated with plasma exchange and IVIG; hyperacute rejection needs graft removal.`,
    `Standard maintenance is tacrolimus, mycophenolate and prednisolone; CNIs have a narrow therapeutic index and serious CYP3A4 interactions (clarithromycin, azoles, diltiazem raise levels; rifampicin lowers them).`,
    `CMV is the key opportunistic infection: highest risk in D+/R− recipients, prevented with valganciclovir prophylaxis and co-trimoxazole for Pneumocystis.`,
    `BK nephropathy and PTLD are treated first by reducing immunosuppression, not increasing it.`,
    `Mycophenolate is teratogenic and must be switched to azathioprine before conception; pregnancy is best delayed for at least a year after transplantation.`,
    `In Nigeria, transplantation is almost entirely living-donor kidney; the National Health Act prohibits organ sale, and lifelong drug supply is the main determinant of success.`,
  ],

  examTips: [
    `Define graft types precisely and give an example of each; examiners often begin a viva with "what is an allograft?" and move to hyperacute rejection.`,
    `Draw the three-signal model of T-cell activation and place every immunosuppressive drug on it; this single diagram answers most pharmacology questions.`,
    `For "causes of a rising creatinine after kidney transplant", structure the answer by time (early, intermediate, late) and by site (prerenal, renal, postrenal), and always mention CNI toxicity and BK virus.`,
    `Know the brain-stem death preconditions, exclusions and the six clinical tests in order, including the apnoea test thresholds of the code you quote.`,
    `Contrast TCMR and ABMR in a table (mechanism, histology, C4d, DSA, treatment); this comparison is a favourite short-answer question.`,
    `Quote the infection timeline after transplantation (first month, 1–6 months, after 6 months) with examples in each period.`,
    `In Part II essays, always add a paragraph on the Nigerian context: living donation, cost of drugs, National Health Act, TB and rifampicin interactions, and Kaposi sarcoma.`,
  ],

  clinicalPearls: [
    `A sudden cessation of urine from a previously functioning kidney graft in the first days is arterial or venous thrombosis until proven otherwise: Doppler now, theatre immediately if flow is absent.`,
    `Fluid from a drain after kidney transplant: if its creatinine is much higher than serum it is urine (a leak); if it equals serum it is lymph (lymphocele).`,
    `Before prescribing any antibiotic, antifungal, antihypertensive or anti-tuberculous drug to a transplant recipient, check its interaction with tacrolimus.`,
    `Steroids mask peritonitis: a transplant recipient with abdominal pain and minimal signs needs early imaging, not reassurance.`,
    `When creatinine rises with high BK viral load, reduce immunosuppression; when it rises with a high tacrolimus level, reduce the dose; only biopsy-proven rejection justifies more immunosuppression.`,
    `Preserve any lower-pole renal artery during bench preparation: it supplies the ureter, and its loss causes ureteric necrosis and leak.`,
    `Ask every recipient directly, at every visit, whether they ran out of drugs or bought a different brand; supply interruptions are the commonest cause of late rejection in our practice.`,
    `Purple plaques on the legs of an African transplant recipient are Kaposi sarcoma until proven otherwise: biopsy, reduce immunosuppression and switch to an mTOR inhibitor.`,
  ],

  commonMistakes: [
    `Assuming that a positive crossmatch always forbids transplantation: an IgM autoantibody crossmatch that becomes negative after DTT treatment is not a contraindication.`,
    `Treating every rise in creatinine as rejection and giving pulsed steroids without excluding obstruction, CNI toxicity, BK nephropathy and hypovolaemia.`,
    `Starting rifampicin, clarithromycin or fluconazole without adjusting and monitoring tacrolimus levels, causing rejection or acute nephrotoxicity.`,
    `Prescribing allopurinol for gout to a patient on azathioprine, producing life-threatening marrow suppression.`,
    `Testing for brain-stem death while sedatives, hypothermia or severe hypernatraemia could still explain the coma.`,
    `Giving live vaccines (yellow fever, MMR, oral polio) to a transplant recipient, or failing to vaccinate before transplantation.`,
    `Continuing mycophenolate in a woman planning pregnancy, or failing to discuss contraception after transplant despite rapid return of fertility.`,
    `Accepting an unrelated "family" donor without independent psychosocial and ethics review, risking a commercial transaction prohibited by law.`,
  ],

  references: [
    `Forsythe JLR, ed. Transplantation: A Companion to Specialist Surgical Practice. 5th ed. Edinburgh: Saunders Elsevier; 2014.`,
    `Morris PJ, Knechtle SJ, eds. Kidney Transplantation: Principles and Practice. 7th ed. Philadelphia: Elsevier Saunders; 2014.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018 (transplantation chapter).`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Transplant Work Group. KDIGO clinical practice guideline for the care of kidney transplant recipients. American Journal of Transplantation. 2009;9(Suppl 3):S1–S155.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Living Kidney Donor Work Group. KDIGO clinical practice guideline on the evaluation and care of living kidney donors. Transplantation. 2017;101(8S Suppl 1):S1–S109.`,
    `Chadban SJ, Ahn C, Axelrod DA, et al. KDIGO clinical practice guideline on the evaluation and management of candidates for kidney transplantation. Transplantation. 2020;104(4S1 Suppl 1):S11–S103.`,
    `Wolfe RA, Ashby VB, Milford EL, et al. Comparison of mortality in all patients on dialysis, patients on dialysis awaiting transplantation, and recipients of a first cadaveric transplant. New England Journal of Medicine. 1999;341(23):1725–1730.`,
    `Fishman JA. Infection in organ transplantation. American Journal of Transplantation. 2017;17(4):856–879.`,
    `Kotton CN, Kumar D, Caliendo AM, et al. The Third International Consensus Guidelines on the Management of Cytomegalovirus in Solid-organ Transplantation. Transplantation. 2018;102(6):900–931.`,
    `Loupy A, Haas M, Roufosse C, et al. The Banff 2019 Kidney Meeting Report (I): updates on and clarification of criteria for T cell- and antibody-mediated rejection. American Journal of Transplantation. 2020;20(9):2318–2331.`,
    `Academy of Medical Royal Colleges. A Code of Practice for the Diagnosis and Confirmation of Death. London: AoMRC; 2008.`,
    `The Declaration of Istanbul on Organ Trafficking and Transplant Tourism (2018 Edition). Transplantation. 2019;103(2):218–219.`,
    `World Health Organization. WHO Guiding Principles on Human Cell, Tissue and Organ Transplantation. Geneva: WHO; 2010.`,
    `Federal Republic of Nigeria. National Health Act, 2014 (Official Gazette).`,
    `Abbas AK, Lichtman AH, Pillai S. Cellular and Molecular Immunology. 10th ed. Philadelphia: Elsevier; 2022 (transplantation immunology chapter).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `During a living-donor kidney transplant, the vascular clamps are released and the graft initially pinks up, but within ten minutes it becomes soft, mottled and cyanotic, although the arterial anastomosis pulsates well and the vein is not distended. Which is the most likely cause?`,
      options: [
        `Acute T-cell mediated rejection`,
        `Ischaemia–reperfusion injury causing acute tubular necrosis`,
        `Preformed donor-specific antibodies against ABO or HLA antigens`,
        `Acute calcineurin inhibitor vasoconstriction`,
        `Technical renal artery thrombosis at the anastomosis`,
      ],
      correctAnswer: 2,
      explanation: `This is hyperacute rejection: preformed antibodies (anti-ABO or anti-HLA, from pregnancy, transfusion or previous transplant) bind endothelium within minutes, fix complement and cause intravascular thrombosis. It follows an error in ABO grouping or crossmatching and is irreversible, needing graft removal. T-cell mediated rejection needs days to develop. Acute tubular necrosis does not cause cyanosis on the table. Anastomotic arterial thrombosis is unlikely with a well-pulsating anastomosis, and CNI vasoconstriction does not produce this picture.`,
    },
    {
      id: 'q2',
      question: `A 42-year-old woman with end-stage kidney disease has had four pregnancies and several blood transfusions on dialysis. Her husband, ABO compatible, offers a kidney. The T-cell complement-dependent cytotoxicity crossmatch is strongly positive and remains positive after treating her serum with dithiothreitol; single-antigen beads show IgG antibodies to his HLA. What is the most appropriate decision?`,
      options: [
        `Do not proceed with this pairing; consider paired kidney exchange, another donor or desensitisation in an experienced centre`,
        `Proceed with basiliximab induction and higher tacrolimus targets`,
        `Proceed because ABO compatibility is the only absolute requirement`,
        `Repeat the crossmatch after one session of haemodialysis and proceed if weaker`,
        `Proceed but give pulsed methylprednisolone at reperfusion`,
      ],
      correctAnswer: 0,
      explanation: `A positive T-cell CDC crossmatch persisting after DTT means IgG donor-specific anti-HLA antibody, from sensitisation by pregnancy (her husband's HLA, shared with the children) and transfusion. Transplanting would risk hyperacute or accelerated rejection. Options are paired exchange, another donor or formal desensitisation with plasma exchange and IVIG. Basiliximab, higher tacrolimus or steroids do not remove preformed antibody. ABO compatibility is necessary but not sufficient, and haemodialysis does not clear IgG.`,
    },
    {
      id: 'q3',
      question: `A 50-year-old man receives a deceased donor kidney after 26 hours of cold ischaemia from a 62-year-old donor after circulatory death. He passes 80 mL of urine in the first day and needs dialysis on the second day for hyperkalaemia. Doppler ultrasound shows good arterial and venous flow with mildly raised resistive indices and no collection or hydronephrosis. What is the most likely diagnosis?`,
      options: [
        `Hyperacute rejection`,
        `Renal vein thrombosis`,
        `Urine leak from the ureteric anastomosis`,
        `Acute calcineurin inhibitor toxicity`,
        `Delayed graft function from ischaemic acute tubular necrosis`,
      ],
      correctAnswer: 4,
      explanation: `Delayed graft function, defined as needing dialysis in the first week, is usually ischaemic acute tubular necrosis, and this graft has every risk factor: DCD donor, older donor and long cold ischaemia. Good perfusion on Doppler excludes vascular thrombosis; renal vein thrombosis typically shows reversed diastolic flow and a swollen graft. Hyperacute rejection occurs on the table. No collection argues against a leak. CNI toxicity is possible but less likely to cause dialysis-dependent oliguria this early; biopsy is indicated if function does not recover within one to two weeks.`,
    },
    {
      id: 'q4',
      question: `A kidney transplant recipient, stable for two years on tacrolimus, mycophenolate and prednisolone, is prescribed clarithromycin by a general practitioner for a chest infection. Ten days later he has a coarse tremor, headache, potassium 6.1 mmol/L and creatinine risen from 110 to 190 µmol/L. What is the most likely explanation?`,
      options: [
        `Acute T-cell mediated rejection triggered by infection`,
        `Inhibition of CYP3A4 by clarithromycin raising tacrolimus levels`,
        `Clarithromycin-induced acute interstitial nephritis`,
        `Pneumonia causing prerenal acute kidney injury`,
        `Mycophenolate toxicity from reduced renal clearance`,
      ],
      correctAnswer: 1,
      explanation: `Clarithromycin is a potent CYP3A4 inhibitor, and tacrolimus has a narrow therapeutic index. High tacrolimus levels cause tremor and headache (neurotoxicity), hyperkalaemia and acute vasoconstrictive nephrotoxicity. Measuring the trough level confirms it, and the treatment is dose reduction or switching antibiotic. Rejection would not explain the tremor and occurs with low, not high, drug exposure. Interstitial nephritis and prerenal injury are possible but do not account for the full picture, and mycophenolate does not cause tremor or hyperkalaemia.`,
    },
    {
      id: 'q5',
      question: `A 16-year-old girl, CMV IgG negative, is to receive a kidney from her CMV IgG positive father. Your centre cannot guarantee weekly quantitative CMV PCR. Which CMV prevention strategy is most appropriate?`,
      options: [
        `Oral aciclovir for three months`,
        `No prophylaxis; treat if she develops fever and leucopenia`,
        `Intravenous ganciclovir for the first week only`,
        `Valganciclovir prophylaxis, adjusted for kidney function, for about six months`,
        `CMV hyperimmune globulin alone at transplantation`,
      ],
      correctAnswer: 3,
      explanation: `D+/R− recipients have the highest risk of primary CMV disease. Where reliable weekly PCR for a pre-emptive strategy is unavailable, universal prophylaxis with valganciclovir (900 mg daily, adjusted for creatinine clearance) for about six months is recommended by international consensus guidelines. Aciclovir has poor activity against CMV. Waiting for clinical disease exposes her to tissue-invasive infection and indirect effects such as rejection. One week of ganciclovir is far too short, and immunoglobulin alone is not an adequate kidney transplant strategy.`,
    },
    {
      id: 'q6',
      question: `Seven months after kidney transplantation, a 38-year-old man's creatinine has risen from 120 to 175 µmol/L without symptoms. Tacrolimus trough is in target, ultrasound is normal and urine shows decoy cells. Plasma BK virus load is high, and biopsy shows tubular viral inclusions with positive SV40 staining and mild interstitial inflammation. What is the most appropriate management?`,
      options: [
        `Reduce immunosuppression, typically reducing or stopping mycophenolate and lowering the tacrolimus target`,
        `Pulsed intravenous methylprednisolone for three days`,
        `Increase tacrolimus to a higher trough target`,
        `Rabbit anti-thymocyte globulin`,
        `Oral valganciclovir treatment dose`,
      ],
      correctAnswer: 0,
      explanation: `This is BK polyomavirus nephropathy, confirmed by viraemia and SV40 staining. No antiviral is reliably effective, so the cornerstone is reducing immunosuppression, usually the antimetabolite first, then the CNI target, to let the immune system clear the virus. Steroids, higher tacrolimus or anti-thymocyte globulin would worsen viral replication and destroy the graft; the interstitial inflammation here is viral, not rejection. Valganciclovir is effective against CMV, not BK virus.`,
    },
    {
      id: 'q7',
      question: `A 24-year-old man with a severe head injury has fixed dilated pupils and no respiratory effort on the ventilator. He received a thiopentone infusion for raised intracranial pressure until six hours ago, and his core temperature is 35.5 °C. His family ask whether he is dead and raise organ donation. What should the team do next?`,
      options: [
        `Perform brain-stem death tests now, because the pupils are fixed`,
        `Perform an EEG and declare death if it is isoelectric`,
        `Defer brain-stem testing until thiopentone effect has been excluded and other preconditions are met`,
        `Ask the transplant surgeon to confirm brain-stem death`,
        `Withdraw ventilation and proceed to donation after circulatory death immediately`,
      ],
      correctAnswer: 2,
      explanation: `Before brain-stem tests, reversible causes of coma must be excluded, including depressant drugs, hypothermia and metabolic disturbance. Thiopentone has a long, cumulative half-life, so a recent infusion invalidates testing until its effect has worn off (time or drug level) and temperature is corrected. Fixed pupils alone are insufficient. EEG is not a substitute where clinical preconditions are not met. The transplant team must never take part in diagnosing death. Moving straight to DCD without proper assessment and family discussion is inappropriate.`,
    },
    {
      id: 'q8',
      question: `A 46-year-old woman offers to donate a kidney to her brother. Which finding on her evaluation is most likely to exclude her from donating?`,
      options: [
        `Two renal arteries to the left kidney on CT angiography`,
        `Body mass index of 29 kg/m²`,
        `A single treated urinary tract infection three years ago`,
        `Being of the same ABO group and sharing one HLA haplotype with him`,
        `Fasting plasma glucose of 8.1 mmol/L confirmed on repeat, with HbA1c 7.2%`,
      ],
      correctAnswer: 4,
      explanation: `Repeated fasting glucose above 7.0 mmol/L and HbA1c above 6.5% establish diabetes mellitus, which most centres regard as a contraindication to living kidney donation because of the donor's lifetime risk of diabetic kidney disease with reduced renal mass; KDIGO allows only individual assessment of selected older donors. Multiple renal arteries are a technical challenge, often managed by choosing the other kidney or by bench reconstruction. Overweight without other risks is acceptable in most guidelines. A single remote UTI is irrelevant, and ABO compatibility with one shared haplotype is favourable.`,
    },
    {
      id: 'q9',
      question: `A 6-year-old boy, EBV seronegative before liver transplantation from an EBV seropositive donor, presents eight months later with fever, enlarged tonsils and cervical lymphadenopathy. EBV viral load is high and excision biopsy shows a polymorphic CD20-positive B-cell lymphoproliferative disorder. What is the first step in treatment?`,
      options: [
        `Immediate R-CHOP chemotherapy`,
        `Reduction of immunosuppression`,
        `Increase immunosuppression to prevent rejection during treatment`,
        `High-dose intravenous aciclovir alone`,
        `Radiotherapy to the neck`,
      ],
      correctAnswer: 1,
      explanation: `This is post-transplant lymphoproliferative disorder, driven by primary EBV infection in a seronegative child. The first step is reducing immunosuppression to restore EBV-specific T-cell immunity, and many polymorphic lesions regress. Rituximab is added for CD20-positive disease that does not respond adequately, and chemotherapy is reserved for aggressive or refractory disease. Increasing immunosuppression would worsen it. Antivirals do not act on latently infected B cells, and radiotherapy is used only for localised special sites.`,
    },
    {
      id: 'q10',
      question: `On the third day after liver transplantation, a 45-year-old man's aminotransferases rise from about 400 to over 3,000 IU/L, with rising lactate and bilirubin. Doppler ultrasound shows no flow in the hepatic artery, with patent portal vein. What is the most appropriate management?`,
      options: [
        `Pulsed methylprednisolone for presumed acute rejection`,
        `Intravenous antibiotics and repeat ultrasound in a week`,
        `Increase tacrolimus target levels`,
        `Urgent re-exploration for revascularisation, or listing for urgent retransplantation`,
        `ERCP and biliary stenting`,
      ],
      correctAnswer: 3,
      explanation: `Early hepatic artery thrombosis is a surgical emergency. The hepatic artery is the only blood supply to the donor bile duct, and the graft suffers ischaemic necrosis, biliary necrosis and abscesses. Urgent thrombectomy and revision of the anastomosis can rescue the graft if done early; otherwise urgent retransplantation is needed. Rejection does not abolish arterial flow and rarely peaks on the third day. Waiting for a repeat scan loses the graft. ERCP addresses later biliary consequences, not the arterial occlusion.`,
    },
    {
      id: 'q11',
      question: `Six weeks after a living-donor kidney transplant, a woman's creatinine rises from 105 to 160 µmol/L. Tacrolimus level is in range, urine culture is negative and ultrasound shows no obstruction. Biopsy shows interstitial inflammation with moderate tubulitis (Banff acute TCMR grade IA), no arteritis, negative C4d, and no donor-specific antibodies. What is the most appropriate initial treatment?`,
      options: [
        `Plasma exchange and intravenous immunoglobulin`,
        `Rabbit anti-thymocyte globulin`,
        `Intravenous methylprednisolone pulses for three days`,
        `Rituximab`,
        `Reduce mycophenolate and observe`,
      ],
      correctAnswer: 2,
      explanation: `Grade IA T-cell mediated rejection without arteritis or antibody features responds to pulsed intravenous methylprednisolone (commonly 250–500 mg daily for three days) in most cases, with optimisation of maintenance therapy. Anti-thymocyte globulin is reserved for steroid-resistant TCMR or grade II and III vascular rejection. Plasma exchange with IVIG and rituximab target antibody-mediated rejection, which is absent here (C4d and DSA negative). Reducing immunosuppression would allow the rejection to progress.`,
    },
    {
      id: 'q12',
      question: `Four months after transplantation, a previously sensitised recipient's creatinine rises. Biopsy shows glomerulitis and peritubular capillaritis with diffuse C4d staining in peritubular capillaries, and new donor-specific anti-HLA antibodies are detected. Which treatment is most appropriate?`,
      options: [
        `Plasma exchange and intravenous immunoglobulin, with steroids and optimised maintenance immunosuppression`,
        `Pulsed methylprednisolone alone`,
        `Switch tacrolimus to sirolimus`,
        `Reduce immunosuppression to treat a viral cause`,
        `Transplant nephrectomy`,
      ],
      correctAnswer: 0,
      explanation: `Microvascular inflammation, C4d deposition and DSA meet the Banff criteria for active antibody-mediated rejection. Treatment aims to remove antibody (plasma exchange) and modulate its production and effects (IVIG), alongside steroids and optimised tacrolimus and mycophenolate; adjuncts such as rituximab or eculizumab are used in some centres. Steroids alone are inadequate for ABMR. Switching to sirolimus reduces immunosuppressive potency and may increase DSA. There is no viral cause, and the graft is salvageable, so nephrectomy is premature.`,
    },
    {
      id: 'q13',
      question: `A multi-organ retrieval team is planning transport of organs from a brain-dead donor in one city to recipients in several distant centres. Which organ has the shortest tolerable cold ischaemia time and therefore must be implanted first?`,
      options: [
        `Kidney`,
        `Liver`,
        `Pancreas`,
        `Heart`,
        `Cornea`,
      ],
      correctAnswer: 3,
      explanation: `The heart tolerates only about 4–6 hours of static cold storage, the shortest of the solid organs, which is why heart recipients are prepared in theatre before the donor organ arrives. Lungs tolerate about 6–8 hours, liver and pancreas about 12 hours, and kidneys up to 24–36 hours, though shorter is better. Corneas are avascular tissue stored for days to weeks in culture medium and are not constrained in this way.`,
    },
    {
      id: 'q14',
      question: `Three months after kidney transplantation (stent removed at six weeks), a man's creatinine rises from 120 to 230 µmol/L. Tacrolimus level is in target and urine culture is negative. Ultrasound shows new moderate hydronephrosis of the graft with a dilated ureter down to the bladder, and no perigraft collection. What is the most appropriate next step?`,
      options: [
        `Pulsed methylprednisolone`,
        `Percutaneous nephrostomy with antegrade imaging`,
        `Increase tacrolimus dose`,
        `Immediate transplant nephrectomy`,
        `Repeat ultrasound in three months`,
      ],
      correctAnswer: 1,
      explanation: `Hydronephrosis with a dilated ureter to the bladder and no external compression indicates ureteric obstruction, most often a stricture at the ureterovesical anastomosis from distal ureteric ischaemia. The graft must be decompressed by percutaneous nephrostomy, followed by antegrade nephrostogram to define the stricture, then balloon dilatation and stenting, or surgical reimplantation if this fails. Steroids or more tacrolimus treat rejection, which this is not. Nephrectomy is not indicated for a salvageable graft, and delay risks permanent damage.`,
    },
    {
      id: 'q15',
      question: `Seven weeks after kidney transplantation, a woman develops swelling over the graft and ipsilateral leg oedema. Ultrasound shows a large perigraft collection causing mild hydronephrosis. Aspirated fluid is clear with creatinine equal to the serum level. The collection reaccumulates two weeks after aspiration. What is the best definitive treatment?`,
      options: [
        `Repeated needle aspirations every two weeks`,
        `Ureteric reimplantation`,
        `Start sirolimus to reduce lymphatic leak`,
        `Long-term anticoagulation`,
        `Laparoscopic peritoneal fenestration (marsupialisation) of the collection`,
      ],
      correctAnswer: 4,
      explanation: `Fluid with creatinine equal to serum is lymph, not urine, so this is a lymphocele from divided lymphatics around the iliac vessels. Symptomatic lymphoceles causing hydronephrosis or venous compression that recur after aspiration are best treated by peritoneal fenestration, usually laparoscopically, letting lymph drain into the peritoneal cavity for absorption. Repeated aspiration carries infection risk and usually fails. Reimplantation is for urine leaks or strictures. Sirolimus promotes lymphocele, and anticoagulation does not treat the cause.`,
    },
    {
      id: 'q16',
      question: `A 29-year-old woman, two years after a living-donor kidney transplant with creatinine 95 µmol/L and no proteinuria, wishes to conceive. She takes tacrolimus, mycophenolate mofetil and prednisolone 5 mg. What change should be made before she conceives?`,
      options: [
        `Replace mycophenolate with azathioprine, at least six weeks before conception`,
        `Stop tacrolimus because it is teratogenic`,
        `Stop prednisolone and continue the other two drugs`,
        `Replace tacrolimus with sirolimus`,
        `Stop all immunosuppression during the first trimester`,
      ],
      correctAnswer: 0,
      explanation: `Mycophenolate is teratogenic, causing miscarriage and malformations such as facial clefts and ear anomalies, and must be replaced with azathioprine with a washout of at least six weeks before conception. Her graft is stable and more than a year has passed, so pregnancy is reasonable. Tacrolimus and low-dose prednisolone are continued, with closer tacrolimus level monitoring as levels fall in pregnancy. Sirolimus is also avoided in pregnancy. Stopping all immunosuppression would cause rejection.`,
    },
    {
      id: 'q17',
      question: `A 35-year-old first-time recipient of a well-matched living-related kidney, with no donor-specific antibodies and low immunological risk, is to receive induction. Which agent is most appropriate and what is its mechanism?`,
      options: [
        `Rabbit anti-thymocyte globulin, depleting T lymphocytes`,
        `Alemtuzumab, an anti-CD52 depleting antibody`,
        `Rituximab, depleting CD20-positive B cells`,
        `Basiliximab, a non-depleting monoclonal antibody against the IL-2 receptor alpha chain (CD25)`,
        `Belatacept, a CD28 co-stimulation blocker given as a single dose`,
      ],
      correctAnswer: 3,
      explanation: `KDIGO recommends an IL-2 receptor antagonist, basiliximab, as first-line induction for low-risk recipients. It binds CD25 on activated T cells, blocking signal 3 without depleting lymphocytes, and has few side effects (20 mg intravenously on the day of surgery and the fourth day). Anti-thymocyte globulin and alemtuzumab are depleting agents reserved for higher-risk recipients because of infection and PTLD risk. Rituximab is not standard induction, and belatacept is a maintenance agent given repeatedly.`,
    },
    {
      id: 'q18',
      question: `A 33-year-old man being assessed in Enugu for a living-donor kidney transplant has a positive interferon-gamma release assay. He has no symptoms, chest radiograph and sputum are normal, and he has never been treated for tuberculosis. What is the most appropriate plan?`,
      options: [
        `Full four-drug anti-tuberculous treatment for six months before listing`,
        `No action, because latent tuberculosis does not reactivate after transplantation`,
        `Isoniazid preventive therapy with pyridoxine, proceeding with transplantation under monitoring`,
        `Rifampicin-based preventive therapy continued through the early post-transplant period`,
        `Defer transplantation permanently`,
      ],
      correctAnswer: 2,
      explanation: `He has latent tuberculosis, which reactivates frequently under immunosuppression. Isoniazid preventive therapy (with pyridoxine) for 6–9 months is recommended; it can be started before and continued after transplantation, and it does not significantly interact with calcineurin inhibitors. Full four-drug treatment is for active disease. Rifampicin-based regimens strongly induce CYP3A4 and would cause rejection unless CNI doses are drastically increased, so they are avoided after transplant. Latent TB is not a contraindication to transplantation.`,
    },
    {
      id: 'q19',
      question: `Fourteen months after kidney transplantation, a 47-year-old Nigerian man on tacrolimus, mycophenolate and prednisolone develops several painless violaceous plaques and nodules on both legs, with ankle oedema. Biopsy shows spindle cells with slit-like vascular spaces staining positive for HHV-8 antigen. Besides staging, what is the most appropriate first-line management?`,
      options: [
        `Wide surgical excision of each lesion`,
        `Increase prednisolone dose`,
        `Systemic doxorubicin chemotherapy as first line`,
        `Topical corticosteroid application`,
        `Reduce immunosuppression and convert from tacrolimus to an mTOR inhibitor such as sirolimus`,
      ],
      correctAnswer: 4,
      explanation: `Post-transplant Kaposi sarcoma, driven by HHV-8, is particularly relevant in African recipients. Reducing immunosuppression and converting from a calcineurin inhibitor to sirolimus, which has anti-angiogenic and anti-tumour activity against Kaposi sarcoma, frequently produces regression while protecting the graft. Excision is impractical for multiple lesions and does not treat the underlying cause. Increasing steroids worsens it. Chemotherapy is reserved for extensive visceral or refractory disease, and topical steroids are of no value.`,
    },
    {
      id: 'q20',
      question: `Eighteen months after transplantation, a woman's creatinine has risen slowly from 110 to 150 µmol/L. Her tacrolimus trough levels have been 14–16 ng/mL for months (target 5–8). Biopsy shows arteriolar hyalinosis and isometric vacuolisation of tubular cells, with no tubulitis, no C4d, no donor-specific antibodies and negative SV40 staining. What is the most appropriate management?`,
      options: [
        `Pulsed methylprednisolone`,
        `Reduce tacrolimus dose to bring trough levels into the target range`,
        `Add rabbit anti-thymocyte globulin`,
        `Plasma exchange`,
        `Stop mycophenolate`,
      ],
      correctAnswer: 1,
      explanation: `Persistently high tacrolimus levels with arteriolar hyalinosis and isometric tubular vacuolisation, and no features of rejection or BK virus, indicate calcineurin inhibitor nephrotoxicity. The treatment is to reduce the tacrolimus dose to bring levels into range, with a search for the cause of high levels (interacting drugs, herbal remedies, a change of brand). Steroid pulses, anti-thymocyte globulin and plasma exchange treat rejection, which is absent. Stopping mycophenolate would raise rejection risk without addressing the cause.`,
    },
    {
      id: 'q21',
      question: `Five months after a deceased donor kidney transplant, a 52-year-old man develops hypertension resistant to three drugs, ankle oedema and a bruit over the graft. When lisinopril was added, his creatinine rose from 130 to 210 µmol/L. Which is the most appropriate investigation and treatment pathway?`,
      options: [
        `Graft biopsy and pulsed steroids`,
        `Doppler ultrasound of the graft artery, then angiography with angioplasty and stenting if stenosis is confirmed`,
        `Increase lisinopril and add a diuretic`,
        `Bilateral native nephrectomy`,
        `Switch tacrolimus to ciclosporin`,
      ],
      correctAnswer: 1,
      explanation: `Resistant hypertension, fluid retention, a graft bruit and a sharp creatinine rise after an ACE inhibitor suggest transplant renal artery stenosis. Doppler ultrasound (high peak systolic velocity at the stenosis) is the first test, followed by angiography with percutaneous angioplasty and stenting, which usually improves blood pressure and graft function. Biopsy and steroids treat rejection, which would not explain the bruit and ACE inhibitor response. Increasing lisinopril risks further deterioration, and the other options do not address the stenosis.`,
    },
    {
      id: 'q22',
      question: `A 40-year-old man with end-stage kidney disease attends with a 23-year-old man introduced as his "cousin". The proposed donor cannot name the recipient's parents, they met three weeks ago, and the family mention that the donor will receive money for "school fees". What should the transplant team do?`,
      options: [
        `Proceed, because the donor is an adult who has signed consent`,
        `Proceed if the payment is described as reimbursement of expenses`,
        `Proceed only if HLA matching is good`,
        `Advise the patient to obtain a transplant abroad instead`,
        `Decline this donation and refer to the ethics committee, because payment for organs is prohibited under the National Health Act`,
      ],
      correctAnswer: 4,
      explanation: `These are classic features of a disguised commercial donation. Nigeria's National Health Act 2014 prohibits payment for human organs, and the Declaration of Istanbul and WHO guiding principles condemn organ trafficking. Signed consent is invalid where there is financial inducement. Relabelling payment as expenses does not change its nature, and HLA matching is irrelevant to the ethical problem. Advising transplant tourism exposes him to commercial transplants with poor outcomes and is unethical. He should be counselled and supported to find a legitimate donor.`,
    },
    {
      id: 'q23',
      question: `A highly motivated recipient has two possible living, unrelated, ABO-compatible donors, both with negative crossmatches. Donor X has one HLA-A, one HLA-B and no HLA-DR mismatches. Donor Y has no HLA-A, no HLA-B and two HLA-DR mismatches. Both are otherwise equally healthy and of similar age. Which donor is preferable on immunological grounds?`,
      options: [
        `Donor X, because HLA-DR mismatches have the greatest impact on kidney graft survival`,
        `Donor Y, because the total number of mismatches is the same and A and B matter more`,
        `Either, because HLA matching has no effect in living donation`,
        `Donor Y, because class I matching prevents antibody-mediated rejection`,
        `Neither, because unrelated donors cannot be used`,
      ],
      correctAnswer: 0,
      explanation: `Both donors have two mismatches in total, but in kidney transplantation HLA-DR mismatches have the strongest effect on rejection and graft survival, followed by HLA-B and then HLA-A, because DR is expressed on antigen-presenting cells and drives the CD4 response. Donor X (zero DR mismatches) is therefore preferred. Matching still influences living donor outcomes and future sensitisation, though less than in deceased donation. Emotionally related unrelated donors are acceptable after ethical review.`,
    },
    {
      id: 'q24',
      question: `A surgeon proposes using sirolimus instead of tacrolimus from the day of surgery in an obese diabetic kidney recipient, to avoid calcineurin inhibitor nephrotoxicity. Which early complication is most likely to be increased by this choice?`,
      options: [
        `Hyperacute rejection`,
        `Gingival hypertrophy`,
        `Hypomagnesaemia`,
        `Impaired wound healing and lymphocele formation`,
        `Tremor and seizures`,
      ],
      correctAnswer: 3,
      explanation: `mTOR inhibitors such as sirolimus inhibit fibroblast proliferation and angiogenesis, so de novo use from the day of surgery increases wound dehiscence, incisional hernia and lymphocele, especially in obese patients. For this reason they are usually introduced later. Hyperacute rejection depends on preformed antibody, not maintenance drugs. Gingival hypertrophy is characteristic of ciclosporin. Hypomagnesaemia and neurotoxicity (tremor, seizures, PRES) are calcineurin inhibitor effects, so replacing tacrolimus with sirolimus would reduce rather than increase them.`,
    },
    {
      id: 'q25',
      question: `A 45-year-old diabetic man with a functioning kidney transplant asks what is most likely to cause his death in the long term, so that he can work to prevent it. According to long-term registry data from established programmes, which is the commonest cause of death with a functioning kidney graft?`,
      options: [
        `Chronic rejection`,
        `Post-transplant lymphoproliferative disorder`,
        `Cardiovascular disease`,
        `Surgical complications`,
        `Hyperacute rejection`,
      ],
      correctAnswer: 2,
      explanation: `Cardiovascular disease is the leading cause of death with a functioning graft in long-term registry data, reflecting the legacy of chronic kidney disease, diabetes, hypertension, dyslipidaemia and drug side effects. Prevention means blood pressure, glucose and lipid control, smoking cessation, exercise and weight control. Infection is particularly important in the first year and in low-resource settings, and malignancy rises with time. Chronic rejection causes graft loss rather than death, and surgical and hyperacute complications are early events.`,
    },
  ],
};

export default article;
