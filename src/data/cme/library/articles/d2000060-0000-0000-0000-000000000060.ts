import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Principles of Organ Transplantation',

  overview: `A 34-year-old secondary school teacher from Nsukka has end-stage kidney disease from chronic glomerulonephritis. He has been on twice-weekly haemodialysis at UNTH for fourteen months, his family has sold land to pay for it, and his younger brother has offered him a kidney. He asks the house officer on the renal ward a simple question: "If my brother gives me his kidney, will it work, and for how long?" Answering him honestly requires almost everything in this lecture: the immunology of why one person's tissues attack another's, the tests that predict whether a graft will be rejected, the safety of the living donor, the operation itself, the drugs that must be taken every day for the rest of his life, the infections and cancers those drugs invite, and the law and ethics that protect both brothers.

Organ transplantation is the transfer of a functioning organ or tissue from one individual (the donor) to another (the recipient), or from one site to another in the same individual, to replace a function that has failed. It is one of the great achievements of twentieth-century medicine. A successful kidney transplant gives a patient with end-stage kidney disease a longer life, a better quality of life and, over a few years, a lower total cost of care than dialysis. A liver, heart or lung transplant is often the only treatment that prevents death from end-stage failure of that organ.

Transplantation is also a discipline built on principles that every surgeon and physician should understand, even those who will never perform a transplant. House officers and residents will meet transplant recipients in the emergency department with fever, abdominal pain, a rising creatinine or a skin cancer; they will prescribe drugs that interact dangerously with tacrolimus; they will care for patients who may become organ donors; and they will counsel families. In Nigeria, where most transplants are living-donor kidney transplants performed in a small number of centres, the general surgeon and the plastic surgeon are often the first point of contact for complications in recipients who live far from their transplant centre.

This lecture is written for students on the Surgery 2 posting (general and emergency surgery), house officers and junior residents. The core is pitched at the MBBS final examination; the subsections on immunology, histocompatibility testing, the Banff classification, immunosuppressive pharmacology and organ-specific allocation tools go to the depth expected in the WACS and NPMCN Part I (membership) examinations. It covers history and terminology, epidemiology, transplant immunology, histocompatibility testing, rejection, immunosuppression, infection and malignancy, organ donation, retrieval and preservation, recipient selection, kidney transplantation in operative detail, the principles of liver, pancreas, thoracic, intestinal and composite tissue transplantation, ethics and law, special groups, and practice in resource-limited settings.`,

  learningObjectives: [
    'Define autograft, isograft, allograft and xenograft, distinguish orthotopic from heterotopic transplantation, and outline the key historical milestones of the discipline.',
    'Explain the structure and distribution of HLA class I and class II molecules, direct and indirect allorecognition, and the three-signal model of T-cell activation as the basis of rejection and immunosuppression.',
    'Interpret ABO grouping, HLA typing, complement-dependent cytotoxicity and flow cytometry crossmatches, calculated panel reactive antibody and donor-specific antibody results when assessing transplant suitability.',
    'Classify rejection as hyperacute, acute T-cell mediated, acute antibody mediated and chronic, and describe the timing, mechanism, diagnosis (including the Banff principles) and treatment of each.',
    'Describe the mechanism of action, standard use, monitoring and principal toxicities of induction and maintenance immunosuppressive agents, and recognise the clinically important drug interactions of calcineurin inhibitors.',
    'Outline the timeline of infection after transplantation, the prophylaxis used against cytomegalovirus, Pneumocystis and tuberculosis, and the malignancies associated with long-term immunosuppression.',
    'Describe the evaluation of living donors, the diagnosis of death by neurological criteria, the categories of donation after circulatory death, and the principles of organ preservation and ischaemia–reperfusion injury.',
    'Describe the steps of a kidney transplant operation, the early postoperative care of the recipient and the diagnosis and management of surgical and medical causes of early graft dysfunction.',
    'Summarise the indications and selection tools for liver, pancreas, heart, lung and intestinal transplantation, and explain the ethical and legal framework for transplantation in Nigeria, including the prohibition of organ trafficking.',
  ],

  sections: [
    {
      title: 'History, Definitions and Terminology',
      content: `Transplantation became possible only when three separate problems were solved: how to join blood vessels reliably, how to keep an organ alive outside the body, and how to stop the recipient's immune system destroying it. The surgical problem was solved first, early in the twentieth century; the immunological problem took another fifty years and is still not completely solved.`,
      subsections: [
        {
          title: 'Milestones',
          content: `| Period | Milestone | Significance |
|---|---|---|
| 1902–1912 | Alexis Carrel develops the triangulation technique of vascular anastomosis (Nobel Prize 1912) | Made vascularised organ transfer technically possible |
| 1940s | Peter Medawar studies skin graft rejection in burned airmen and in animals | Showed that rejection is an immunological process with memory (second-set rejection) |
| 1954 | Joseph Murray and colleagues in Boston transplant a kidney between identical twins | First long-term successful human organ transplant; no immunosuppression needed |
| 1959–1962 | Total body irradiation, then azathioprine (developed by Elion and Hitchings, introduced by Calne) | First successful transplants between non-identical individuals |
| 1963 | Thomas Starzl performs the first human liver transplant | Long-term success followed later in the same decade |
| 1966 | First pancreas transplant (Kelly and Lillehei) | Simultaneous pancreas and kidney transplantation developed thereafter |
| 1967 | Christiaan Barnard performs the first human heart transplant in Cape Town | Africa's landmark contribution to transplantation |
| 1978–1983 | Ciclosporin introduced by Calne and colleagues | One-year kidney graft survival rose substantially; liver and heart transplantation became routine |
| 1980s–1990s | University of Wisconsin solution; tacrolimus; mycophenolate | Longer preservation times and fewer rejection episodes |
| 1998–2010 | First hand transplant (Lyon) and first partial face transplant (Amiens, 2005) | Vascularised composite allotransplantation, a meeting point of plastic surgery and transplantation |
| 2000 | First successful kidney transplant in Nigeria, generally credited to St Nicholas Hospital, Lagos | Start of living-donor kidney transplantation in the country |

Murray and E. Donnall Thomas (bone marrow transplantation) shared the Nobel Prize in Physiology or Medicine in 1990.`,
        },
        {
          title: 'Terminology',
          content: `| Term | Definition | Example | Immunological consequence |
|---|---|---|---|
| Autograft | Tissue moved from one site to another in the same individual | Split-thickness skin graft, saphenous vein bypass graft, autologous fat | No rejection |
| Isograft (syngraft) | Graft between genetically identical individuals | Kidney between monozygotic twins | No rejection; no immunosuppression needed |
| Allograft | Graft between genetically different members of the same species | Kidney from a brother, liver from a deceased donor | Rejected without immunosuppression |
| Xenograft | Graft between different species | Porcine heart valve (non-viable), experimental pig kidney | Vigorous rejection of viable tissue |

- **Orthotopic** transplantation places the graft in its normal anatomical position after the native organ is removed: liver, heart and lung transplants are orthotopic.
- **Heterotopic** transplantation places the graft in a different site, usually leaving the native organ in place: the kidney is placed in the iliac fossa and the pancreas is usually placed intraperitoneally on the iliac vessels.
- **Auxiliary** transplantation leaves the native organ in place alongside a partial graft, for example auxiliary partial liver transplantation in acute liver failure in the hope that the native liver regenerates.
- **Vascularised** organ grafts are connected to the recipient's circulation at operation; **non-vascularised** tissue grafts (cornea, bone, skin graft) are nourished by imbibition and then ingrowth of recipient vessels.
- **Warm ischaemia time** is the period an organ spends at body temperature without circulation; **cold ischaemia time** is the period on ice from cold perfusion to removal from ice for implantation; the **anastomosis time** is the second warm period during implantation.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Burden of Organ Failure',
      content: `Organ failure is common and its burden is rising everywhere because of diabetes, hypertension, obesity, viral hepatitis and population ageing. Transplantation addresses only a small part of that burden, because the supply of organs, surgeons, laboratories and money is limited.`,
      subsections: [
        {
          title: 'The global picture',
          content: `The Global Observatory on Donation and Transplantation, run with the World Health Organization, records well over 150,000 solid organ transplants a year worldwide, and estimates that this meets only a small fraction of the need. Kidneys account for about two thirds of all solid organ transplants, followed by liver, heart, lung, pancreas and small bowel. Activity is concentrated in high-income countries; many low-income countries perform none.

The strongest evidence for kidney transplantation comes from comparisons of patients on the waiting list with those who receive a transplant. In a landmark analysis of the United States registry (Wolfe and colleagues, 1999), recipients of a first deceased-donor kidney had a higher risk of death in the first weeks after surgery but, by about the end of the first year, a substantially lower long-term risk of death than comparable patients who stayed on dialysis on the waiting list. Living-donor kidneys function sooner and last longer than deceased-donor kidneys.`,
        },
        {
          title: 'Nigeria and West Africa',
          content: `Chronic kidney disease is common in Nigeria, driven by hypertension, chronic glomerulonephritis, diabetes, HIV-associated nephropathy and, in some patients, sickle cell disease and obstructive uropathy. Patients often present late, already needing dialysis. Most pay for dialysis out of pocket; many cannot sustain it, and stop. In that setting, transplantation is not a luxury: a functioning kidney is the only treatment that a family may be able to afford over several years.

Several features shape transplantation in Nigeria and much of West Africa:
- Almost all transplants are **living-donor kidney transplants**, from relatives or, with safeguards, from emotionally related or unrelated donors. Deceased donation has not become established, for legal, cultural, logistic and infrastructural reasons.
- Transplant activity is concentrated in a small number of teaching hospitals and private centres; patients may travel long distances, or abroad, for the operation and then return home for follow-up.
- Laboratory support for HLA typing, crossmatching, donor-specific antibody testing and drug level monitoring is limited, and samples are sometimes sent abroad, which adds cost and delay.
- The cost of lifelong immunosuppression, often borne by the family, is a major cause of non-adherence and late graft loss.
- Endemic infections (tuberculosis, hepatitis B, HIV, malaria and Strongyloides) must be considered in both donors and recipients.
- Transplant tourism and organ trafficking are real risks; a widely reported conviction in the United Kingdom in 2023 concerned the trafficking of a young Lagos man for the purpose of kidney donation.

Liver, heart and lung transplantation are not yet routinely available in Nigeria; patients who need them are referred abroad at great expense, and most do not receive them.`,
        },
      ],
    },
    {
      title: 'Transplant Immunology',
      content: `Rejection is the recipient's immune response against foreign antigens on the graft. The most important of these antigens are the major histocompatibility complex (MHC) molecules, called human leucocyte antigens (HLA) in humans, and the ABO blood group antigens, which are expressed on vascular endothelium as well as red cells. Minor histocompatibility antigens cause weaker responses and explain why even well-matched siblings who are not identical twins still need immunosuppression.`,
      subsections: [
        {
          title: 'The HLA system',
          content: `The HLA genes lie on the short arm of chromosome 6, and they are the most polymorphic genes in the human genome, with thousands of known alleles. A set of HLA genes on one chromosome is inherited together as a **haplotype**; each person has two haplotypes, one from each parent. Therefore a sibling has a one in four chance of sharing both haplotypes (HLA identical), a one in two chance of sharing one (haploidentical) and a one in four chance of sharing neither. A parent and child always share exactly one haplotype.

| Feature | HLA class I | HLA class II |
|---|---|---|
| Loci | HLA-A, HLA-B, HLA-C | HLA-DR, HLA-DQ, HLA-DP |
| Structure | Heavy chain with beta-2 microglobulin | Alpha and beta chains |
| Distribution | Almost all nucleated cells and platelets | Antigen-presenting cells (dendritic cells, macrophages, B cells); induced on endothelium by inflammation |
| Presents peptides to | CD8 cytotoxic T cells | CD4 helper T cells |
| Peptide source | Intracellular (endogenous) proteins | Extracellular (exogenous) proteins |
| Most important for matching in kidney | A and B | DR (and increasingly DQ) |

Traditional kidney matching counts mismatches at HLA-A, HLA-B and HLA-DR, giving a score from 000 (no mismatch) to 222 (all six antigens mismatched). DR mismatches matter most in the early years. Matching improves graft survival in deceased-donor kidney transplantation but its effect is modest with modern immunosuppression, and a well-chosen living-donor kidney with several mismatches still outperforms a well-matched deceased-donor kidney. HLA matching is not used to allocate livers and hearts, where ischaemia time and clinical urgency dominate.`,
        },
        {
          title: 'Allorecognition',
          content: `Recipient T cells recognise donor HLA by three pathways:
- **Direct allorecognition**: recipient T cells recognise intact donor HLA molecules on donor antigen-presenting cells (passenger leucocytes) that leave the graft and travel to recipient lymph nodes. A very high proportion of T cells, perhaps 1–10%, can respond this way, which explains the vigour of early acute rejection. This pathway fades as donor leucocytes are depleted.
- **Indirect allorecognition**: recipient antigen-presenting cells take up donor HLA, process it into peptides and present them on recipient HLA, as they would any foreign protein. This pathway persists for the life of the graft and drives antibody production and chronic rejection.
- **Semi-direct allorecognition**: recipient antigen-presenting cells acquire intact donor HLA molecules on their surface by membrane transfer and present them directly.`,
        },
        {
          title: 'The three-signal model of T-cell activation',
          content: `Understanding these three signals explains where each immunosuppressive drug acts.

1. Signal one is antigen recognition: the T-cell receptor and CD3 complex binds HLA with peptide. This activates calcineurin, which dephosphorylates nuclear factor of activated T cells (NFAT), allowing it to enter the nucleus and switch on the interleukin-2 (IL-2) gene. Calcineurin inhibitors (tacrolimus and ciclosporin) block this step.
2. Signal two is costimulation: CD28 on the T cell binds CD80 and CD86 (B7) on the antigen-presenting cell. Without signal two, signal one produces anergy rather than activation. Belatacept blocks CD80 and CD86.
3. Signal three is cytokine-driven proliferation: IL-2 binds its receptor (CD25 is the alpha chain), activating the mammalian target of rapamycin (mTOR) pathway and driving the cell cycle. Basiliximab blocks CD25; sirolimus and everolimus block mTOR; mycophenolate and azathioprine block the purine synthesis needed for lymphocyte DNA replication.

Activated CD4 cells help CD8 cytotoxic cells, which kill graft cells, and help B cells, which mature into plasma cells that secrete donor-specific antibodies. Antibodies bind HLA or ABO antigens on graft endothelium, activate complement (leaving C4d deposited in peritubular capillaries) and recruit natural killer cells and macrophages, injuring the microvasculature.`,
        },
        {
          title: 'Sensitisation',
          content: `A recipient becomes **sensitised**, that is, makes antibodies against HLA, through exposure to foreign HLA in three main ways: **pregnancy** (exposure to paternal HLA on the fetus), **blood transfusion** and a **previous transplant**. Highly sensitised patients have antibodies against a large proportion of potential donors, wait longer, and are at higher risk of antibody-mediated rejection. This is one practical reason to avoid unnecessary blood transfusion in patients who may later receive a transplant, and to use erythropoiesis-stimulating agents and iron for the anaemia of chronic kidney disease where possible.`,
        },
      ],
    },
    {
      title: 'Histocompatibility Testing',
      content: `Before any kidney transplant the laboratory must answer three questions: are donor and recipient ABO compatible, does the recipient have antibodies against this particular donor, and how well are they HLA matched? The first two determine whether the transplant can safely proceed; the third influences outcome but rarely forbids the operation.`,
      subsections: [
        {
          title: 'ABO compatibility',
          content: `The ABO rules for solid organs are the same as for red cell transfusion: group O donors can give to anyone; group AB recipients can receive from anyone. A recipient has naturally occurring IgM antibodies against the ABO antigens they lack, and these antibodies bind graft endothelium within minutes, causing hyperacute rejection. ABO-incompatible living-donor kidney transplantation is possible in specialised centres by removing antibodies before surgery (plasmapheresis or immunoadsorption), giving rituximab and intensified immunosuppression until the antibody titre is low enough. It is expensive and is not a routine option in most Nigerian centres. Rhesus compatibility is not required for solid organ transplantation.`,
        },
        {
          title: 'Crossmatch and antibody tests',
          content: `| Test | What it detects | Interpretation |
|---|---|---|
| Complement-dependent cytotoxicity (CDC) crossmatch | Recipient serum kills donor lymphocytes in the presence of complement | A positive T-cell CDC crossmatch due to IgG donor-specific antibody is an absolute contraindication: high risk of hyperacute rejection |
| Flow cytometry crossmatch | Recipient antibody binding to donor T and B cells, without needing complement | More sensitive than CDC; a positive result carries an increased risk of antibody-mediated rejection and needs specialist judgement |
| Single-antigen bead assay (Luminex) | Antibodies against individual HLA antigens, measured as mean fluorescence intensity | Identifies donor-specific antibodies (DSA) and unacceptable antigens; very sensitive |
| Virtual crossmatch | Comparison of the recipient's known antibody profile with the donor's HLA type | Allows deceased-donor allocation before a physical crossmatch; must be confirmed |
| Calculated panel reactive antibody (cPRA) | The percentage of a reference donor population against whom the recipient has unacceptable antibodies | cPRA above about 85% defines a highly sensitised patient who will wait a long time |

Several points of interpretation matter in practice:
- A positive crossmatch caused by **IgM autoantibodies**, which are common in some autoimmune diseases, may be clinically irrelevant; the laboratory distinguishes these by treating the serum with dithiothreitol and by an autologous crossmatch.
- A B-cell-only positive crossmatch suggests class II antibody, and must be interpreted with the antibody profile.
- Antibody status changes: a recent transfusion or infection can create new antibodies, so the crossmatch should be performed on a recent serum sample, close to the date of surgery.
- A negative crossmatch does not remove the need for immunosuppression: it removes only the risk of rejection due to preformed antibody.`,
        },
        {
          title: 'Incompatible donors: exchange and desensitisation',
          content: `When a willing living donor is ABO incompatible or has a positive crossmatch with the intended recipient, there are three broad options:
- **Paired (kidney) exchange**: two or more incompatible donor and recipient pairs swap donors so that each recipient receives a compatible kidney. National schemes in the United Kingdom, the United States and elsewhere link many pairs in chains, sometimes started by a non-directed altruistic donor. This needs a national registry, coordinated surgery and strong legal safeguards against disguised payment, so it is not yet established in Nigeria.
- **Desensitisation**: lowering donor-specific or ABO antibody before surgery with plasmapheresis or immunoadsorption, intravenous immunoglobulin and rituximab, then transplanting under intensified immunosuppression. It is costly, carries a higher risk of antibody-mediated rejection and infection, and is reserved for specialised centres.
- **Another donor**: assessment of a different family member, which in practice is the commonest solution in Nigerian programmes.

The safest kidney for a recipient is usually a compatible one, so a compatible second donor is generally preferred to desensitisation when one is available.`,
        },
      ],
    },
    {
      title: 'Rejection: Types, Diagnosis and Treatment',
      content: `Rejection is classified by its timing and, more usefully, by its mechanism, because the mechanism decides the treatment. The time course is a guide, not a rule: antibody-mediated rejection can occur early or late, and T-cell-mediated rejection can occur years after transplantation in a patient who stops taking their tablets.`,
      subsections: [
        {
          title: 'Classification of rejection',
          content: `| Type | Timing | Mechanism | Histology | Treatment and outcome |
|---|---|---|---|---|
| Hyperacute | Minutes to hours, often on the operating table | Preformed antibody (ABO or HLA) binds endothelium and activates complement and coagulation | Intravascular thrombosis, neutrophils, haemorrhagic infarction | No effective treatment; graft removal. Prevented by ABO matching and a negative crossmatch |
| Acute T-cell-mediated (cellular) | Commonly in the first weeks to months; also later with non-adherence | Cytotoxic and helper T cells infiltrate the graft | Interstitial inflammation, tubulitis, and in severe cases endarteritis | Pulsed corticosteroid; anti-thymocyte globulin if steroid resistant. Usually reversible |
| Acute antibody-mediated | Days to weeks after transplant, or late with new DSA | Donor-specific antibody against HLA on endothelium | Microvascular inflammation (glomerulitis, peritubular capillaritis), often C4d deposition | Plasmapheresis, intravenous immunoglobulin, steroid, sometimes rituximab or other agents. Worse prognosis than cellular rejection |
| Chronic (chronic active antibody-mediated rejection and related injury) | Months to years | Repeated antibody-mediated and cellular injury combined with non-immune damage (calcineurin inhibitor toxicity, hypertension, ischaemia, infection) | Transplant glomerulopathy, interstitial fibrosis and tubular atrophy, arterial intimal thickening | No reliably effective treatment; slow progressive graft loss. Prevention by adherence and adequate immunosuppression |

In the heart, chronic rejection presents as cardiac allograft vasculopathy (diffuse coronary intimal hyperplasia); in the lung as chronic lung allograft dysfunction, notably bronchiolitis obliterans syndrome; in the liver as vanishing bile duct syndrome. The liver is relatively resistant to antibody-mediated injury, and a positive crossmatch is not a contraindication to liver transplantation.`,
        },
        {
          title: 'Diagnosing rejection in a kidney graft',
          content: `Acute rejection in a modern kidney transplant is usually silent: it presents as a rise in serum creatinine found on routine monitoring, sometimes with reduced urine output, hypertension or new proteinuria. Fever and graft tenderness, described in older textbooks, are now uncommon because of the anti-inflammatory effect of the drugs. Rejection is therefore a diagnosis of exclusion and of histology.

A rising creatinine in a kidney recipient is worked up systematically:
1. Check the volume status and blood pressure; dehydration from diarrhoea or diuretics is common.
2. Measure the calcineurin inhibitor trough level; a high level suggests toxicity and a low level suggests non-adherence, an interaction or a dosing error.
3. Perform a Doppler ultrasound of the graft to exclude obstruction (hydronephrosis), a perigraft collection and vascular problems (renal artery stenosis or venous thrombosis), and to measure resistive indices.
4. Send urine microscopy and culture, and check for BK polyomavirus and cytomegalovirus in blood where available.
5. Measure donor-specific antibodies where available.
6. If no cause is found, perform a percutaneous ultrasound-guided **graft biopsy**, which is the gold standard for diagnosing rejection and distinguishing it from calcineurin inhibitor toxicity, BK virus nephropathy, acute tubular necrosis and recurrent disease.

The biopsy is reported using the **Banff classification**, an international consensus scheme updated every two years. It grades T-cell-mediated rejection by the severity of tubulitis, interstitial inflammation and arteritis (borderline, grades IA and IB, IIA and IIB, and III), and defines antibody-mediated rejection by three components: histological evidence of acute tissue injury, evidence of antibody interaction with the endothelium (such as C4d staining or microvascular inflammation), and serological evidence of donor-specific antibody.`,
        },
        {
          title: 'Treating acute rejection',
          content: `- **Acute T-cell-mediated rejection** is treated first with pulsed intravenous methylprednisolone, typically 250–500 mg daily for three days (centre protocols differ), with review of maintenance immunosuppression and adherence. Steroid-resistant or vascular (grade II and III) rejection is treated with a depleting antibody such as rabbit anti-thymocyte globulin, with prophylaxis against cytomegalovirus and Pneumocystis.
- **Acute antibody-mediated rejection** is treated by removing antibody (plasmapheresis), modulating it (intravenous immunoglobulin) and reducing its production (corticosteroid, optimised tacrolimus and mycophenolate, and in some protocols rituximab). The evidence base is weaker and outcomes are worse.
- After any rejection episode, ask why it happened. Non-adherence, often because of cost, and drug interactions (for example rifampicin started for tuberculosis without increasing the tacrolimus dose) are common and preventable causes in our setting.`,
        },
      ],
    },
    {
      title: 'Immunosuppression',
      content: `Immunosuppression has two phases. **Induction** is intense treatment given around the time of transplantation, when the risk of rejection is highest. **Maintenance** is lifelong lower-intensity treatment, usually with two or three drugs acting at different points of T-cell activation so that each can be given at a lower, less toxic dose. A third use is the treatment of rejection. The art is to balance the risk of rejection against the risks of infection, malignancy and drug toxicity, and that balance shifts with time: immunosuppression is usually highest in the first three months and reduced thereafter.`,
      subsections: [
        {
          title: 'Induction agents',
          content: `| Agent | Type and target | Typical use | Main hazards |
|---|---|---|---|
| Basiliximab | Chimeric monoclonal antibody against CD25 (IL-2 receptor alpha chain); non-depleting | Standard induction for low and moderate immunological risk; 20 mg intravenously before surgery and again on the fourth postoperative day | Few; rare hypersensitivity |
| Rabbit anti-thymocyte globulin (thymoglobulin) | Polyclonal antibody against many lymphocyte antigens; depleting | Induction in high-risk recipients (sensitised, retransplant, delayed graft function) and treatment of severe rejection; dosing commonly about 1–1.5 mg/kg per day for several days, adjusted to lymphocyte and platelet counts | Cytokine release syndrome, leucopenia, thrombocytopenia, serum sickness, CMV infection, later PTLD |
| Alemtuzumab | Humanised monoclonal antibody against CD52; profoundly depleting | Induction in some centres, often allowing steroid-sparing regimens | Prolonged lymphopenia, infection, autoimmunity |
| Intravenous methylprednisolone | Corticosteroid | Given at the time of implantation in most protocols | Hyperglycaemia, psychosis, impaired wound healing |

KDIGO guidance recommends induction for all kidney recipients, with an IL-2 receptor antagonist as first line and a lymphocyte-depleting agent for those at high immunological risk.`,
        },
        {
          title: 'Maintenance drugs',
          content: `| Class and drug | Mechanism | Standard use | Principal toxicities |
|---|---|---|---|
| Calcineurin inhibitor: tacrolimus | Binds FKBP12; inhibits calcineurin, blocking IL-2 transcription | First-line backbone; oral starting dose commonly 0.1–0.2 mg/kg per day in two divided doses, then guided by trough level | Nephrotoxicity, new-onset diabetes after transplantation, tremor, neurotoxicity, hypertension, hyperkalaemia, hypomagnesaemia, alopecia |
| Calcineurin inhibitor: ciclosporin | Binds cyclophilin; inhibits calcineurin | Alternative to tacrolimus | Nephrotoxicity, hypertension, hyperlipidaemia, gum hypertrophy, hirsutism |
| Antiproliferative: mycophenolate mofetil | Inhibits inosine monophosphate dehydrogenase, blocking de novo purine synthesis in lymphocytes | Commonly 1 g orally twice daily with tacrolimus | Diarrhoea, nausea, leucopenia, anaemia; teratogenic, so contraception is essential |
| Antiproliferative: azathioprine | Purine analogue (prodrug of 6-mercaptopurine) | Cheaper alternative; used in pregnancy instead of mycophenolate | Myelosuppression (severe with allopurinol), hepatotoxicity, pancreatitis, skin cancer |
| Corticosteroid: prednisolone | Broad suppression of cytokine gene transcription | Tapered from high dose to a low maintenance dose, or withdrawn early in some protocols | Diabetes, hypertension, osteoporosis, avascular necrosis of the femoral head, cataract, weight gain, poor wound healing |
| mTOR inhibitors: sirolimus, everolimus | Bind FKBP12; inhibit mTOR, blocking IL-2-driven proliferation | Used to reduce or replace a calcineurin inhibitor, and in patients with skin cancer or Kaposi sarcoma | Impaired wound healing, lymphocele, mouth ulcers, proteinuria, hyperlipidaemia, pneumonitis, cytopenias |
| Costimulation blocker: belatacept | Fusion protein blocking CD80 and CD86 | Monthly intravenous infusion as a calcineurin inhibitor-free regimen in EBV-seropositive recipients | Higher early rejection; PTLD, particularly central nervous system PTLD in EBV-seronegative recipients |

A typical modern kidney regimen is induction with basiliximab or anti-thymocyte globulin, then tacrolimus, mycophenolate and prednisolone ("triple therapy"). The ELITE-Symphony trial (Ekberg and colleagues, 2007) established low-dose tacrolimus with mycophenolate, steroid and daclizumab induction as an effective regimen, and influenced the move from ciclosporin to tacrolimus as the standard calcineurin inhibitor.

Because mTOR inhibitors impair wound healing and promote lymphocele formation, many surgeons avoid starting them in the immediate postoperative period, especially in obese recipients.`,
        },
        {
          title: 'Drug levels and drug interactions',
          content: `Tacrolimus and ciclosporin have a narrow therapeutic index and wide variation between patients, so dosing is guided by **trough blood levels** taken just before the morning dose. Target ranges vary between centres and fall with time after transplantation; a common early tacrolimus target is in the region of 8–12 ng/mL, falling to about 5–8 ng/mL after the first months. A blood sample taken soon after a dose gives a falsely high reading and leads to wrongful dose reduction.

Both calcineurin inhibitors and the mTOR inhibitors are metabolised by **cytochrome P450 3A4** and transported by P-glycoprotein. This makes them vulnerable to interactions with drugs that every doctor prescribes:

| Effect on tacrolimus level | Drugs | Consequence |
|---|---|---|
| Increased level (enzyme inhibitors) | Clarithromycin, erythromycin, fluconazole, itraconazole, ketoconazole, voriconazole, diltiazem, verapamil, some HIV protease inhibitors, grapefruit juice | Nephrotoxicity, neurotoxicity, hyperkalaemia |
| Decreased level (enzyme inducers) | Rifampicin, carbamazepine, phenytoin, phenobarbital, St John's wort | Acute rejection and graft loss |
| Additive nephrotoxicity | NSAIDs, aminoglycosides, amphotericin B, intravenous contrast | Acute kidney injury in the graft |

Two interactions deserve special emphasis in Nigeria. **Rifampicin** is a powerful inducer that can reduce calcineurin inhibitor levels to near zero within days; if a recipient needs it for tuberculosis, the tacrolimus dose must be increased several-fold with frequent level monitoring, or rifabutin used instead, under the guidance of the transplant team. **Allopurinol** inhibits xanthine oxidase, which metabolises azathioprine; the combination causes life-threatening bone marrow suppression unless the azathioprine dose is drastically reduced or mycophenolate substituted. Any doctor prescribing for a transplant recipient should check for interactions and inform the transplant centre.`,
        },
        {
          title: 'Adherence and tolerance',
          content: `Non-adherence is one of the commonest causes of late graft loss worldwide, and in Nigeria it is frequently driven by cost and drug stock-outs rather than by unwillingness. Switching between brands of tacrolimus without level monitoring can also produce unexpected changes in exposure. Practical measures include once-daily formulations where affordable, simplified regimens, counselling of patient and family, and planning the drug budget with the family before the transplant is undertaken.

**Tolerance**, a state in which the graft is accepted without ongoing immunosuppression while the rest of the immune system works normally, remains the ultimate goal. It occurs spontaneously in a minority of liver recipients and has been induced experimentally by combined kidney and haematopoietic stem cell transplantation, but it is not routine practice.`,
        },
      ],
    },
    {
      title: 'Infection and Malignancy After Transplantation',
      content: `The price of preventing rejection is a lifelong increase in the risk of infection and cancer. Infection is the leading cause of death in the first year after transplantation in many series, and cancer and cardiovascular disease dominate later. The signs of infection are blunted: fever may be low-grade or absent, and peritonitis may be painless under steroids.`,
      subsections: [
        {
          title: 'The timeline of infection',
          content: `Fishman's timeline remains the most useful framework for thinking about fever in a recipient:

| Period after transplant | Typical infections | Main source |
|---|---|---|
| First month | Surgical site infection, urinary tract infection, line-related bacteraemia, pneumonia, Clostridioides difficile colitis, anastomotic leak, candidiasis, herpes simplex reactivation; donor-derived infection | Hospital, surgery and donor |
| One to six (or twelve) months | Opportunistic infection: cytomegalovirus, Pneumocystis jirovecii pneumonia, BK polyomavirus nephropathy, Listeria, Nocardia, Toxoplasma, Aspergillus, reactivated tuberculosis, hepatitis B reactivation | Latent infection reactivated by maximal immunosuppression |
| After six to twelve months | Community-acquired pneumonia and urinary infection; late CMV; chronic viral hepatitis; PTLD; tuberculosis | Community, with continuing risk in those needing high immunosuppression |

Prophylaxis changes this pattern. Typical regimens include **co-trimoxazole** (for example 480 mg orally daily) for 3–6 months or longer against Pneumocystis, which also reduces Toxoplasma, Nocardia and urinary infection; **valganciclovir** prophylaxis (dose adjusted for graft function), commonly for about six months in CMV-seronegative recipients of a seropositive organ (D+/R−) and about three months in seropositive recipients, particularly after depleting induction, or pre-emptive monitoring by blood PCR instead (durations differ between guidelines); and antifungal prophylaxis in selected liver and lung recipients.`,
        },
        {
          title: 'Infections that matter most in our setting',
          content: `- **Cytomegalovirus** is the most important single viral pathogen. The highest risk is a seronegative recipient receiving an organ from a seropositive donor (D+/R−); since most Nigerian adults are seropositive, this combination is less common here than in Europe. CMV causes fever, leucopenia, hepatitis, colitis, pneumonitis and, indirectly, rejection. Treatment is with intravenous ganciclovir or oral valganciclovir and reduction of immunosuppression.
- **Tuberculosis** is far commoner in transplant recipients than in the general population, and more often extrapulmonary or disseminated. Screen candidates with history, chest radiograph and an interferon-gamma release assay or tuberculin skin test where available, and give isoniazid preventive therapy for latent infection according to national guidance. Treatment requires careful management of the rifampicin interaction.
- **Hepatitis B and C and HIV** are screened for in every donor and recipient. Hepatitis B is highly endemic in West Africa; HBsAg-positive recipients need antiviral prophylaxis to prevent flare. Recipients with well-controlled HIV on antiretroviral therapy can be transplanted with good results in experienced centres, but protease inhibitors and cobicistat cause major interactions with tacrolimus.
- **Strongyloides stercoralis** can cause hyperinfection syndrome, with Gram-negative sepsis and meningitis, when steroids are started; recipients from endemic areas should be screened or treated empirically with ivermectin before transplantation.
- **Malaria** can be transmitted by a donor organ or blood transfusion and should be considered in a febrile recipient in an endemic area.
- **BK polyomavirus** causes nephropathy that mimics rejection; it is diagnosed by blood PCR and biopsy, and treated by reducing immunosuppression, not increasing it.`,
        },
        {
          title: 'Vaccination',
          content: `Candidates should be vaccinated before transplantation, while they can still respond: hepatitis B, pneumococcal, influenza, tetanus and, where appropriate, human papillomavirus and varicella. **Live vaccines** (yellow fever, oral polio, measles–mumps–rubella, varicella, BCG, oral typhoid) are contraindicated after transplantation. This matters in Nigeria, where yellow fever vaccination is part of the routine schedule and required for travel; recipients need a medical exemption certificate rather than the vaccine. Household contacts should be vaccinated with inactivated vaccines where possible.`,
        },
        {
          title: 'Malignancy',
          content: `Cancer risk after transplantation is increased overall, and dramatically for cancers caused by viruses:

| Cancer | Association | Key features and management |
|---|---|---|
| Cutaneous squamous cell carcinoma | Ultraviolet light, human papillomavirus, azathioprine, voriconazole | The commonest cancer in white recipients; more frequent than basal cell carcinoma, reversing the usual ratio; aggressive with higher metastatic risk. Rarer in dark skin but occurs in scars and chronic ulcers. Sun protection, regular skin checks, early excision, switch to an mTOR inhibitor |
| Post-transplant lymphoproliferative disorder (PTLD) | Epstein–Barr virus, especially EBV-seronegative recipient of a seropositive organ (common in children), depleting antibody induction | Ranges from benign polyclonal proliferation to aggressive lymphoma; often extranodal (graft, gut, brain). First step is reduction of immunosuppression; rituximab for CD20-positive disease; chemotherapy for aggressive disease |
| Kaposi sarcoma | Human herpesvirus 8; more common in recipients of African, Middle Eastern and Mediterranean origin | Skin, mucosa or viscera; responds to reduction of immunosuppression and conversion to sirolimus (Stallone and colleagues, 2005) |
| Anogenital and cervical cancer | Human papillomavirus | Regular cervical screening in women |
| Hepatocellular carcinoma, renal cancers | Hepatitis B and C; acquired cystic disease of native kidneys | Surveillance where indicated |

All recipients need lifelong cancer surveillance appropriate to age, sex and risk, and any new lump, ulcer, lymphadenopathy or unexplained fever should prompt consideration of PTLD. For the surgeon, a chronic non-healing ulcer on the leg of a transplant recipient is a biopsy, not a dressing.`,
        },
      ],
    },
    {
      title: 'Organ Donation: Living and Deceased Donors',
      content: `Organs come from living donors (kidney, part of the liver, and rarely part of a lung, pancreas or intestine) and from deceased donors, who may be declared dead by neurological criteria (donation after brain death, DBD) or by circulatory criteria (donation after circulatory death, DCD). Each source has its own ethics and its own effect on graft quality.`,
      subsections: [
        {
          title: 'Living kidney donation',
          content: `A living donor is a healthy person who accepts a surgical risk for no physical benefit to themselves. The donor's safety and freedom of choice come first; the donor must have an independent advocate or assessor who is not part of the recipient's team.

Evaluation of a living kidney donor, following KDIGO guidance (2017), includes:
- **Consent and psychosocial assessment**: understanding of the risks, absence of coercion or payment, and the right to withdraw at any time, with the team providing a confidential "medical reason" so the donor can withdraw without family pressure.
- **Medical assessment**: blood pressure (including ambulatory monitoring where available), body mass index, fasting glucose or HbA1c, lipids, cardiovascular risk, measured or estimated glomerular filtration rate, urinalysis and urine albumin, and exclusion of kidney disease, diabetes, active infection and cancer.
- **Infection screening**: HIV, hepatitis B and C, syphilis, CMV and EBV serology, and tuberculosis risk.
- **Anatomical imaging**: CT angiography to define the number of renal arteries and veins, the collecting system, and any stones or masses; the left kidney is usually preferred because its vein is longer.
- **Genetic considerations**: in Nigeria and among people of West African ancestry, **APOL1** high-risk genotypes are associated with a higher lifetime risk of kidney disease; this is relevant when a young relative of a patient with non-diabetic kidney disease volunteers, although testing is not routinely available locally. Sickle cell disease is a contraindication; sickle cell trait is not in itself, but needs careful assessment for haematuria and concentrating defects.

Donor nephrectomy is now usually performed laparoscopically (transperitoneal, hand-assisted or retroperitoneoscopic), with less pain and a quicker return to work than open nephrectomy. The perioperative mortality is very low (of the order of three per 10,000 in large series) and the main long-term risks are a modest increase in blood pressure and a small but real increase in the lifetime risk of end-stage kidney disease compared with equally healthy non-donors.

**Living liver donation** (left lateral segment for a child, left or right lobe for an adult) carries a substantially higher risk than kidney donation, including biliary complications and a donor mortality that is greater for right lobe donation. It requires an experienced hepatobiliary unit.`,
        },
        {
          title: 'Death by neurological criteria',
          content: `Brain death (brainstem death in the United Kingdom formulation) is the irreversible loss of the capacity for consciousness combined with the irreversible loss of the capacity to breathe. It is death, legally and medically, even though the heart continues to beat with ventilatory support. Its diagnosis is entirely separate from any decision about organ donation, and the doctors performing the tests should not be members of the transplant team.

The diagnosis follows a strict sequence:
1. Preconditions: the patient is in apnoeic coma on a ventilator, with an established cause of irreversible structural brain damage (for example severe traumatic brain injury or intracranial haemorrhage).
2. Exclusion of reversible causes: depressant drugs (sedatives, opioids, neuromuscular blockers, alcohol), hypothermia (core temperature should be above 34 °C), and significant metabolic, endocrine or circulatory disturbance (sodium, glucose, potassium, magnesium, phosphate, thyroid and adrenal function).
3. Clinical tests of brainstem reflexes: pupils fixed and unreactive to light; absent corneal reflexes; absent vestibulo-ocular reflexes on caloric testing with ice-cold water; no motor response within the cranial nerve distribution to painful stimulus (supraorbital pressure); absent gag and cough reflexes.
4. Apnoea test: after preoxygenation, the patient is disconnected from the ventilator with oxygen delivered by catheter; absence of respiratory effort when the arterial carbon dioxide has risen above a threshold (in the UK code, above 6.0 kPa with a rise of at least 0.5 kPa, and pH below 7.40) confirms apnoea.
5. The tests are performed by two experienced doctors and, in the UK code, completed twice; the legal time of death is the completion of the first set.

Ancillary tests (cerebral angiography, radionuclide perfusion scanning, transcranial Doppler, EEG) are used where the clinical tests cannot be completed, for example with extensive facial injuries or high cervical cord injury. Spinal reflexes, including limb withdrawal, may persist after brain death and must not be misinterpreted by staff or family.

Brain death causes predictable physiological instability that donor management aims to correct: a catecholamine storm followed by vasodilatation and hypotension, diabetes insipidus with polyuria and hypernatraemia, hypothermia, coagulopathy and loss of anterior pituitary function. Management includes fluid and vasopressor support, desmopressin or vasopressin, temperature control and correction of electrolytes.`,
        },
        {
          title: 'Donation after circulatory death',
          content: `In DCD, organs are retrieved after death is confirmed by the irreversible cessation of circulation, usually after a stand-off period of five minutes of observed asystole. The modified Maastricht classification describes the circumstances:

| Category | Description | Type |
|---|---|---|
| I | Found dead (unwitnessed arrest, outside or inside hospital) | Uncontrolled |
| II | Witnessed cardiac arrest with unsuccessful resuscitation | Uncontrolled |
| III | Planned withdrawal of life-sustaining treatment, awaiting cardiac arrest | Controlled |
| IV | Cardiac arrest in a patient already confirmed brain dead | Controlled or uncontrolled |
| V (some countries) | Medically assisted death | Controlled |

Controlled DCD (category III) is the commonest form in the United Kingdom and much of Europe. DCD organs suffer a period of warm ischaemia, so kidneys have a higher rate of delayed graft function (though long-term survival is similar to DBD kidneys) and DCD livers have a higher rate of ischaemic cholangiopathy. Normothermic regional perfusion and machine perfusion are increasingly used to recondition DCD organs.`,
        },
        {
          title: 'Donor suitability',
          content: `Absolute contraindications to deceased donation are few: active untreated systemic infection with an untreatable organism, most active cancers (with exceptions such as some primary brain tumours and non-melanoma skin cancer), and certain prion diseases. Organs from older donors or donors with hypertension or raised creatinine, termed **expanded criteria** or **extended criteria** donors, are used increasingly for appropriately selected and informed recipients, because for many patients a less-than-perfect kidney is better than a long wait on dialysis. Organs from donors with hepatitis B core antibody, hepatitis C or HIV can be used in selected matched recipients under specialist protocols.`,
        },
      ],
    },
    {
      title: 'Organ Retrieval, Preservation and Ischaemia–Reperfusion Injury',
      content: `From the moment an organ loses its blood supply until it is reperfused in the recipient, it is being injured. Preservation aims to slow that injury enough for the organ to be transported, the recipient prepared and the crossmatch completed.`,
      subsections: [
        {
          title: 'Pathophysiology of ischaemia–reperfusion',
          content: `During ischaemia, oxidative phosphorylation stops, ATP is depleted, and the sodium–potassium pump fails. Cells take up sodium and water and swell; intracellular calcium rises and activates proteases and phospholipases; anaerobic glycolysis produces lactic acid; and ATP is degraded to hypoxanthine. At reperfusion, xanthine oxidase converts hypoxanthine to xanthine using the returning oxygen, generating reactive oxygen species. These, together with activated neutrophils, complement and microvascular plugging (the "no-reflow" phenomenon), cause a second wave of injury.

Ischaemia–reperfusion injury causes **delayed graft function** in kidneys (the need for dialysis in the first week), primary non-function or early allograft dysfunction in livers, and primary graft dysfunction in hearts and lungs. It also increases the immunogenicity of the graft by upregulating HLA and adhesion molecules, so that organs with prolonged ischaemia are more prone to rejection.`,
        },
        {
          title: 'Retrieval and cold storage',
          content: `In a multi-organ retrieval, the abdominal and thoracic teams expose the organs through a midline laparotomy and sternotomy, cannulate the aorta (and often the portal system), cross-clamp the aorta and flush the organs with cold preservation solution while the abdomen is filled with ice slush. The heart and lungs are removed first, then the liver and pancreas, then the kidneys, each with generous vascular cuffs (an aortic patch for the renal arteries) and labelled vessels. Lymph nodes and spleen are taken for crossmatching.

Cooling to about 4 °C reduces metabolic rate to roughly a tenth of normal but does not stop it. Preservation solutions are designed to prevent cell swelling (impermeants), buffer acidosis, and supply substrates and antioxidants:

| Solution | Principal features | Common use |
|---|---|---|
| University of Wisconsin (UW) | Intracellular-type (high potassium); lactobionate and raffinose as impermeants; hydroxyethyl starch; adenosine, glutathione and allopurinol | Standard for liver, pancreas and kidney |
| Histidine–tryptophan–ketoglutarate (HTK, Custodiol) | Low potassium, low viscosity, histidine buffer | Kidney, liver and heart |
| Hyperosmolar citrate (Marshall's, Soltran) | Simple, inexpensive | Kidney flushing and storage in some countries |
| Celsior, IGL-1 | Extracellular-type or low-potassium variants | Heart, liver and kidney in some centres |

Approximate acceptable cold ischaemia times, which shorten as donor quality falls:

| Organ | Usual maximum cold ischaemia | Preferred |
|---|---|---|
| Kidney | 24–36 hours | As short as possible, ideally under about 18–24 hours |
| Pancreas | About 12–18 hours | Under 12 hours |
| Liver | About 12 hours | Under 8–10 hours |
| Lung | 6–8 hours | Shortest possible |
| Heart | 4–6 hours | Under 4 hours |

The heart and lungs tolerate the least ischaemia, so their recipients must be in theatre when the organ arrives.`,
        },
        {
          title: 'Machine perfusion',
          content: `Machine perfusion pumps solution through the organ's vasculature during preservation. **Hypothermic machine perfusion** of kidneys reduces delayed graft function compared with static cold storage, particularly for deceased-donor kidneys. **Normothermic machine perfusion** keeps livers, hearts and lungs at body temperature with an oxygenated blood-based perfusate, allowing the organ to be assessed for function (bile production, lactate clearance, contractility, gas exchange) before transplantation and extending safe preservation. These techniques are expensive and are not yet available in Nigeria, where living donation with minimal cold ischaemia is the norm.`,
        },
      ],
    },
    {
      title: 'Recipient Selection and Evaluation',
      content: `A transplant is offered when the expected survival or quality of life with the graft is substantially better than without it, the patient can survive the operation, and the patient can adhere to lifelong treatment and follow-up. Selection is a multidisciplinary decision involving surgeons, physicians, anaesthetists, nurses, social workers, pharmacists and, often, the family.`,
      subsections: [
        {
          title: 'Indications by organ',
          content: `| Organ | Common indications | Allocation or selection tools |
|---|---|---|
| Kidney | End-stage kidney disease from diabetes, hypertension, glomerulonephritis, polycystic kidney disease, reflux nephropathy; ideally pre-emptively, before dialysis starts | Waiting time, HLA match, sensitisation, age; living donation where possible |
| Liver | Decompensated cirrhosis (viral, alcohol, metabolic dysfunction-associated steatotic liver disease, autoimmune), cholestatic disease (primary biliary cholangitis, primary sclerosing cholangitis, biliary atresia in children), hepatocellular carcinoma, acute liver failure, metabolic disorders | MELD score (bilirubin, INR, creatinine; MELD-Na and newer versions add sodium and other variables); PELD in children; King's College criteria in acute liver failure; Milan criteria for HCC |
| Pancreas | Type 1 diabetes with end-stage kidney disease (simultaneous pancreas–kidney) or with life-threatening hypoglycaemic unawareness | Specialist selection |
| Heart | End-stage heart failure despite optimal therapy (dilated or ischaemic cardiomyopathy), some congenital disease | Cardiopulmonary exercise testing (peak oxygen consumption), haemodynamics |
| Lung | Chronic obstructive pulmonary disease, idiopathic pulmonary fibrosis, cystic fibrosis, pulmonary arterial hypertension | Lung allocation scores |
| Intestine | Intestinal failure with complications of parenteral nutrition (line sepsis, loss of venous access, liver disease) | Specialist selection |

The **Milan criteria** (Mazzaferro and colleagues, 1996) for liver transplantation in hepatocellular carcinoma are a single tumour no larger than 5 cm, or up to three tumours each no larger than 3 cm, with no macrovascular invasion and no extrahepatic spread; patients within these criteria had survival comparable with transplantation for non-malignant disease.

The **King's College criteria** identify patients with acute liver failure who are unlikely to survive without transplantation. In paracetamol-induced failure: arterial pH below 7.30 after fluid resuscitation, or all three of INR above 6.5, creatinine above 300 µmol/L and grade 3 or 4 encephalopathy occurring within a 24-hour period; many units now add arterial lactate to these criteria. In non-paracetamol failure: INR above 6.5, or any three of age under 10 or over 40 years, unfavourable aetiology (non-A non-B hepatitis or idiosyncratic drug reaction), jaundice for more than seven days before encephalopathy, INR above 3.5 and bilirubin above 300 µmol/L.`,
        },
        {
          title: 'Contraindications',
          content: `| Absolute (in most programmes) | Relative (individual judgement) |
|---|---|
| Active malignancy, or recent cancer without an adequate disease-free interval | Advanced age with frailty |
| Active uncontrolled infection | Obesity (often a body mass index above about 35–40 kg/m2) |
| Severe cardiac or pulmonary disease making surgery prohibitively risky (for non-thoracic transplants) | Controlled HIV, hepatitis B or C |
| Expected survival too short to benefit | Severe peripheral vascular disease of the iliac vessels |
| Persistent non-adherence or active substance misuse | Previous cancer after an appropriate waiting period |
| A positive T-cell crossmatch with the intended donor (for kidney) | Psychiatric illness, lack of social support, inability to fund drugs |

The waiting period after cancer depends on the tumour: many are two to five years, while some low-risk cancers need no wait. KDIGO's 2020 guideline on the evaluation of kidney transplant candidates gives detailed, tumour-specific advice.`,
        },
        {
          title: 'Work-up of a kidney transplant candidate',
          content: `A structured evaluation identifies risks that can be corrected before surgery:
- **Cardiovascular**: cardiovascular disease is the commonest cause of death with a functioning graft. ECG and echocardiography for all; stress testing or coronary angiography for those at high risk (diabetes, previous cardiac disease, older age, long dialysis vintage).
- **Vascular**: examination of femoral and foot pulses; imaging of the iliac arteries in diabetics and smokers, because heavy calcification may make arterial anastomosis impossible on one side.
- **Urological**: a history of bladder dysfunction, posterior urethral valves, reflux or neurogenic bladder requires urodynamic assessment; a small defunctioned bladder usually recovers after transplantation. Native nephrectomy is needed only for specific problems such as massive polycystic kidneys, recurrent infection or severe reflux.
- **Infection**: HIV, hepatitis B and C, syphilis, CMV, EBV, varicella serology; tuberculosis assessment; dental review; Strongyloides screening or empirical treatment.
- **Cancer screening**: appropriate to age and sex.
- **Haematology and immunology**: blood group, HLA typing, antibody screen; minimise transfusion.
- **Psychosocial and financial**: understanding, support, adherence history and a realistic plan to pay for drugs and follow-up.
- **Primary disease**: some diseases recur in the graft, notably focal segmental glomerulosclerosis, IgA nephropathy, membranoproliferative glomerulonephritis, atypical haemolytic uraemic syndrome and primary hyperoxaluria; recurrence risk must be discussed.`,
        },
      ],
    },
    {
      title: 'Kidney Transplantation: Operation and Early Care',
      content: `Kidney transplantation is the commonest transplant operation and the one most relevant to surgical trainees in Nigeria. It is a heterotopic procedure: the native kidneys are usually left in place and the graft is placed extraperitoneally in the iliac fossa, where it is accessible for biopsy and ultrasound and close to the bladder.`,
      subsections: [
        {
          title: 'Bench preparation',
          content: `On a separate sterile table, with the kidney kept in ice slush, the surgeon removes excess perinephric fat (preserving the fat in the hilum and around the ureter, which carries the ureteric blood supply), ligates small vessels and lymphatics, inspects the artery for atheroma and intimal damage, and prepares the renal vein. Multiple renal arteries may be joined on the bench or implanted separately; a lower polar artery must be preserved because it often supplies the ureter. A deceased-donor kidney usually comes with a patch of aorta (Carrel patch); a living-donor kidney does not, so the vessels are shorter.`,
        },
        {
          title: 'Steps of the implantation',
          content: `1. Under general anaesthesia, with a central venous line, an arterial line in many centres, and a urinary catheter through which the bladder can be filled, the patient is positioned supine.
2. A curved lower quadrant incision (Rutherford Morison or hockey-stick incision) is made, usually in the right iliac fossa because the external iliac vein is more superficial there, though either side may be used.
3. The muscles are divided and the peritoneum is swept medially to expose the external iliac vessels extraperitoneally. The inferior epigastric vessels may be divided, and in women the round ligament is divided; in men the spermatic cord is preserved.
4. The external iliac artery and vein are mobilised, ligating the overlying lymphatics carefully to reduce lymphocele formation.
5. Intravenous methylprednisolone and other induction agents are given according to protocol, and in many units heparin is given before clamping.
6. The renal vein is anastomosed end-to-side to the external iliac vein, and the renal artery end-to-side to the external iliac artery (or end-to-end to the internal iliac artery in some cases), using continuous fine non-absorbable monofilament sutures.
7. Before releasing the clamps, the anaesthetist ensures adequate filling and a mean arterial pressure high enough to perfuse the graft; the kidney should pink up and become firm, and urine may appear within minutes, especially from a living donor.
8. The ureter is implanted into the dome of the bladder by an extravesical ureteroneocystostomy (Lich–Gregoir technique), with a submucosal tunnel to reduce reflux, usually over a double-J ureteric stent left for several weeks.
9. Haemostasis is secured, a drain is placed according to the surgeon's practice, and the wound is closed in layers.

In children too small for the iliac fossa, the kidney is placed intraperitoneally with anastomoses to the aorta and inferior vena cava. In pancreas transplantation, the graft with a cuff of duodenum is placed intraperitoneally, with vascular anastomoses to the iliac vessels and exocrine drainage to the bowel or bladder.`,
        },
        {
          title: 'Early postoperative care',
          content: `- **Fluid balance** is the central task. A living-donor kidney often produces a large diuresis, and urine output is replaced hourly with a combination of crystalloid and maintenance fluid, guided by central venous pressure and clinical assessment, while watching potassium, sodium, glucose and magnesium.
- **Urine output** is monitored hourly; a sudden drop to near zero is a surgical emergency until the catheter is flushed and vascular thrombosis excluded by Doppler ultrasound.
- **Immunosuppression** is started according to protocol with daily tacrolimus levels in the first week.
- **Prophylaxis** against Pneumocystis, CMV (where indicated), fungal infection and peptic ulceration is given, together with venous thromboembolism prophylaxis appropriate to the bleeding risk.
- The **urinary catheter** is usually removed after about five days and the **double-J stent** after about four to six weeks by cystoscopy; a forgotten stent is a source of infection and encrustation.
- Patients are taught to recognise warning signs (fever, reduced urine output, graft pain, diarrhoea or vomiting that prevents taking tablets) and to bring their drug charts to every hospital visit.`,
        },
        {
          title: 'Causes of early graft dysfunction',
          content: `| Category | Causes | Clues and confirming test |
|---|---|---|
| Prerenal | Hypovolaemia, hypotension, excessive diuresis, cardiac failure | Low CVP, tachycardia; responds to fluid |
| Vascular | Renal artery thrombosis, renal vein thrombosis, renal artery stenosis | Sudden anuria; vein thrombosis causes pain, swelling and haematuria; Doppler ultrasound shows no flow or reversed diastolic flow |
| Parenchymal | Acute tubular necrosis (delayed graft function), hyperacute or acute rejection, calcineurin inhibitor toxicity, thrombotic microangiopathy, recurrent disease | Doppler, drug levels, biopsy |
| Postrenal | Blocked catheter, ureteric obstruction (kinking, oedema, clot, ischaemic stricture, lymphocele compression), urine leak | Flush the catheter first; ultrasound for hydronephrosis and collections |

**Delayed graft function** is most often due to acute tubular necrosis from ischaemia–reperfusion injury and is much commoner after deceased-donor and DCD transplants than living-donor transplants. Dialysis is continued until the graft recovers, and a biopsy is done if recovery is slow, to exclude rejection hidden behind the tubular necrosis.`,
        },
        {
          title: 'Surgical complications',
          content: `| Complication | Timing | Features | Management |
|---|---|---|---|
| Haemorrhage | Hours | Hypotension, falling haemoglobin, swelling over the graft, high drain output | Correct coagulation; re-exploration |
| Renal artery or vein thrombosis | Usually the first days | Abrupt anuria; venous thrombosis with graft swelling, pain and haematuria; risk of graft rupture | Urgent Doppler and re-exploration; graft often lost and may need removal |
| Urine leak | Days to two weeks | Falling urine output, wound or drain discharge, fluid creatinine much higher than serum creatinine | Catheter drainage, nephrostomy and stent, or operative revision of the ureteric anastomosis |
| Ureteric stenosis | Weeks to months | Rising creatinine with hydronephrosis; usually distal ureteric ischaemia | Nephrostomy, balloon dilatation and stent, or surgical reimplantation |
| Lymphocele | Weeks to months | Swelling, ipsilateral leg oedema, hydronephrosis from compression; fluid creatinine equal to serum | Observation if small; percutaneous drainage, or laparoscopic peritoneal fenestration for recurrent collections |
| Transplant renal artery stenosis | Months | Refractory hypertension, rising creatinine, bruit over graft, high peak systolic velocity on Doppler | Angioplasty and stent; surgical revision if needed |
| Wound infection and incisional hernia | Weeks to months | Increased by obesity, steroids and mTOR inhibitors | Standard surgical principles |

A useful bedside test for a fluid collection near a kidney graft is the creatinine concentration in the aspirated fluid: much higher than serum indicates urine; similar to serum indicates lymph or serum.`,
        },
      ],
    },
    {
      title: 'Principles of Other Solid Organ and Composite Transplants',
      content: `Although only kidney transplantation is established in Nigeria, every surgical trainee should understand the principles of transplanting other organs, because examiners ask about them and because Nigerian patients receive these organs abroad and return home for care.`,
      subsections: [
        {
          title: 'Liver transplantation',
          content: `Liver transplantation is orthotopic. The diseased liver is removed (hepatectomy), often in a patient with portal hypertension, coagulopathy and varices, which makes the dissection bloody. The new liver is implanted with anastomoses of the suprahepatic and infrahepatic vena cava (or a "piggyback" anastomosis preserving the recipient's cava), the portal vein, the hepatic artery and the bile duct (duct-to-duct, or a Roux-en-Y hepaticojejunostomy in biliary atresia or primary sclerosing cholangitis).

The liver is unique in several ways: it regenerates, which makes split-liver and living-donor transplantation possible; it tolerates HLA mismatch and a positive crossmatch better than other organs; and it may induce partial tolerance. Key complications are primary non-function, hepatic artery thrombosis (more common in children, causing biliary necrosis and often requiring retransplantation), biliary leaks and strictures, and recurrence of the primary disease (hepatitis B is now well controlled with antiviral therapy and hepatitis B immunoglobulin; hepatitis C is curable with direct-acting antivirals).

**Biliary atresia** is the commonest indication for paediatric liver transplantation worldwide, particularly after a failed Kasai portoenterostomy; late presentation of jaundiced infants is a major problem in Nigeria and limits the success of the Kasai operation.`,
        },
        {
          title: 'Pancreas and islet transplantation',
          content: `Whole-organ pancreas transplantation restores insulin independence in patients with type 1 diabetes. It is usually performed as a simultaneous pancreas–kidney transplant in patients with diabetic end-stage kidney disease, and sometimes as pancreas after kidney or pancreas alone. The pancreas is very susceptible to thrombosis and graft pancreatitis, and complications such as duodenal leak and intra-abdominal sepsis are commoner than after kidney transplantation. Islet cell transplantation, infusing isolated islets into the portal vein, is less invasive but usually requires islets from more than one donor and achieves insulin independence less often.`,
        },
        {
          title: 'Heart and lung transplantation',
          content: `Heart transplantation is orthotopic, using biatrial or, more often now, bicaval anastomoses with aortic and pulmonary artery anastomoses, on cardiopulmonary bypass. The transplanted heart is denervated, so it has a higher resting rate and responds to exercise through circulating catecholamines rather than nerves; recipients with cardiac allograft vasculopathy may have silent ischaemia without angina. Rejection is monitored by endomyocardial biopsy.

Lung transplantation (single or, more commonly, bilateral sequential) is, with intestinal transplantation, among the least successful solid organ transplants in the long term, because the graft is exposed to the environment, the bronchial circulation is not restored, and chronic lung allograft dysfunction is common.`,
        },
        {
          title: 'Intestinal and composite tissue transplantation',
          content: `Intestinal transplantation, alone or with liver and other abdominal organs (multivisceral), is offered for irreversible intestinal failure with life-threatening complications of parenteral nutrition. The intestine is highly immunogenic, contains abundant lymphoid tissue and is colonised by bacteria, so rejection, infection, PTLD and graft-versus-host disease are more frequent than with other organs.

**Vascularised composite allotransplantation** (VCA) transplants multiple tissue types (skin, muscle, bone, nerve, vessels) as a functional unit: hands, faces, abdominal wall, uterus and penis. It lies at the meeting point of plastic and reconstructive surgery and transplantation. Skin is the most immunogenic tissue and shows rejection visibly as a rash, which allows early treatment. Because these transplants improve quality of life rather than save life, the balance between benefit and the lifelong risks of immunosuppression is especially delicate, and patient selection and psychological assessment are central.`,
        },
      ],
    },
    {
      title: 'Ethics, Law and Organ Trafficking',
      content: `Transplantation raises ethical questions that few other treatments do: a healthy person undergoes surgery for another's benefit, the definition of death becomes a practical matter, and organs are scarce enough to attract money and crime. Doctors in Nigeria must know the legal framework and the international principles that protect donors and recipients.`,
      subsections: [
        {
          title: 'International principles',
          content: `- The **WHO Guiding Principles on Human Cell, Tissue and Organ Transplantation** (endorsed by the World Health Assembly in 2010) state that organs should be donated freely, without monetary payment or reward of monetary value; that living donors must give informed, voluntary consent and receive follow-up; that the doctors who determine death must not be involved in the transplant; that allocation must be equitable and transparent; and that countries should aim for self-sufficiency.
- The **Declaration of Istanbul on Organ Trafficking and Transplant Tourism** (2008, updated 2018) condemns organ trafficking (the recruitment, transport or receipt of people or organs by coercion, deception or payment) and transplant tourism, and calls on countries to develop deceased donation and protect living donors.
- **Transplant commercialism**, in which an organ is treated as a commodity, exploits the poor. Paid donors in studies from several countries have reported poor long-term follow-up, financial disappointment and regret. Reimbursement of legitimate expenses (travel, lost earnings, medical costs) is not regarded as payment.`,
        },
        {
          title: 'The Nigerian legal framework',
          content: `Part VI of the **National Health Act 2014** regulates the removal and use of human tissue, including organs. In summary, it requires written informed consent for removal of tissue from a living person, restricts transplantation to authorised hospitals and practitioners, and prohibits the sale of, or receipt of payment for, human tissue, with criminal penalties. Hospital ethics committees in transplant centres scrutinise living donations, particularly between unrelated people, to ensure that consent is voluntary and that no payment has changed hands.

Practical safeguards in a living donor programme include:
- An independent donor assessment by a clinician not involved in the recipient's care.
- Verification of the relationship between donor and recipient, with extra scrutiny for unrelated and "emotionally related" donors.
- Interviews with the donor alone, without the recipient or family present.
- Documentation that the donor understands the risks and can withdraw at any time.
- Long-term follow-up of the donor's blood pressure, kidney function and urine.

A doctor who suspects that a patient intends to travel to buy an organ, or that a proposed donor is being paid or coerced, has a duty to counsel the patient about the medical and legal risks and to refer to the hospital's ethics committee.`,
        },
        {
          title: 'Consent for deceased donation',
          content: `Countries use either an **opt-in** (explicit consent) system, in which the deceased must have recorded a wish to donate or the family must agree, or an **opt-out** (deemed consent) system, in which consent is presumed unless the person objected in life. In practice, in almost all systems the family's view is sought, and refusal by families is the main barrier to donation. Religious leaders of the major faiths have, in general, supported organ donation as an act of charity, and engagement with faith and community leaders is important in building a deceased donor programme in Nigeria. The request for donation should be separated from the breaking of bad news and made by trained staff.`,
        },
      ],
    },
    {
      title: 'Special Groups, Long-Term Care and Resource-Limited Practice',
      content: `Transplant recipients are patients for life. Long-term outcome depends as much on the management of blood pressure, glucose, lipids, infection, cancer screening and adherence as on the original operation.`,
      subsections: [
        {
          title: 'Children',
          content: `Kidney transplantation is the treatment of choice for children with end-stage kidney disease because dialysis impairs growth, development and schooling. Common causes are congenital anomalies of the kidney and urinary tract (including posterior urethral valves, which need urological assessment of the bladder before transplantation) and glomerular diseases. Children are often EBV and CMV seronegative, so they are at higher risk of primary infection and PTLD from an adult donor organ. Adolescents have the highest rates of non-adherence and late graft loss, and need structured transition to adult services. Live vaccines should be completed before transplantation wherever possible.`,
        },
        {
          title: 'Older recipients',
          content: `Age alone is not a contraindication; biological fitness and frailty matter more. Older recipients reject less but suffer more infection, cancer and cardiovascular death, so they generally need less intense immunosuppression. Kidneys from older donors may be well matched to older recipients in terms of expected lifespan.`,
        },
        {
          title: 'Pregnancy',
          content: `Fertility often returns within months of a successful kidney or liver transplant, so contraception must be discussed early. Pregnancy is usually advised only after at least a year of stable graft function, with good blood pressure control, little proteinuria and no recent rejection. **Mycophenolate is teratogenic** and must be stopped and replaced (usually by azathioprine) well before conception, with most product information advising at least six weeks off the drug, and graft function checked after the switch; mTOR inhibitors are also avoided. Tacrolimus, ciclosporin, azathioprine and prednisolone are generally continued. Pregnancies are high risk, with increased rates of pre-eclampsia, preterm birth and low birthweight, and need joint obstetric and transplant care. A transplanted kidney in the iliac fossa does not obstruct vaginal delivery, and caesarean section is reserved for obstetric indications, with care to avoid the graft and ureter.`,
        },
        {
          title: 'The transplant patient in the general surgical clinic',
          content: `Recipients present to general and plastic surgeons with problems that require modification of standard practice:
- **Abdominal pain**: steroids mask peritonism; recipients have higher rates of diverticular perforation, CMV colitis and complicated cholecystitis. Image early and have a low threshold for laparotomy.
- **Wounds**: healing is slow, particularly with steroids and mTOR inhibitors; use non-absorbable or slowly absorbable closure and consider leaving sutures longer.
- **Perioperative immunosuppression**: do not stop the drugs abruptly. If oral intake is not possible, liaise with the transplant team for an alternative route or regimen; patients on long-term prednisolone may need perioperative steroid cover.
- **Drugs**: avoid NSAIDs and nephrotoxic antibiotics; check every new prescription for interactions with tacrolimus.
- **Skin lesions**: biopsy early; squamous cell carcinoma and Kaposi sarcoma are more aggressive.`,
        },
        {
          title: 'Long-term outcome',
          content: `Short-term results of kidney transplantation are excellent: one-year graft survival in experienced centres is above 90% for deceased-donor kidneys and higher still for living-donor kidneys. Long-term attrition is the challenge. Median graft survival is in the region of 10–15 years for deceased-donor kidneys and longer for living-donor kidneys, although registry figures vary by country and era. The main causes of late graft loss are death with a functioning graft (mostly cardiovascular disease, infection and cancer) and chronic antibody-mediated rejection, often triggered by non-adherence or under-immunosuppression. Long-term care therefore focuses on blood pressure and glucose control, lipid management, smoking cessation, weight, bone health, cancer screening, vaccination and, above all, uninterrupted access to immunosuppressive drugs.`,
        },
        {
          title: 'Building a programme with limited resources',
          content: `Establishing and sustaining transplantation in a low-resource setting depends less on the operation, which many trained vascular and urological surgeons can perform, than on the system around it. A transplant programme in Nigeria needs reliable dialysis to support patients before and after transplantation, access to tissue typing and crossmatching, a functioning intensive care unit, a laboratory that can measure tacrolimus levels, an uninterrupted supply of affordable immunosuppressants, a pathologist experienced in reading graft biopsies, and a team prepared to follow patients for life.`,
        },
        {
          title: 'Practical priorities',
          content: `- **Prevention first**: most end-stage kidney disease in Nigeria is preventable or delayable through control of hypertension and diabetes, early detection of chronic kidney disease, and avoidance of nephrotoxins including unregulated herbal remedies. Transplantation will never meet the need without prevention.
- **Living donation done well**: rigorous donor evaluation, independent donor advocacy and long-term donor follow-up protect donors and the credibility of the programme.
- **Affordable immunosuppression**: generic tacrolimus and mycophenolate, used with level monitoring, can reduce costs; cheaper regimens using azathioprine and prednisolone remain acceptable for some patients when the alternative is no treatment. Induction choice may be shaped by cost, but high-risk patients should not be denied depleting induction purely for budgetary reasons without discussion.
- **Infection prevention adapted to local epidemiology**: tuberculosis preventive therapy, Strongyloides treatment, hepatitis B vaccination and antiviral prophylaxis, malaria awareness, and co-trimoxazole prophylaxis.
- **Shared care**: recipients who live far from the transplant centre need a local doctor who can check drug levels, creatinine and blood counts and communicate with the transplant team. Clear written summaries, including the drug regimen and target levels, should travel with the patient.
- **Protection against trafficking**: ethics committees, documentation and public education.
- **Building deceased donation**: requires legal clarity on death by neurological criteria, trained intensive care teams, public trust and a national registry and allocation system.`,
        },
        {
          title: 'Patients transplanted abroad',
          content: `Many Nigerian recipients are transplanted abroad and return with incomplete records, a supply of drugs and no local follow-up arrangement. On first contact, establish: the date and type of transplant; whether the donor was living or deceased, related or unrelated; the induction and current maintenance drugs with doses and recent levels; the CMV and EBV status; any rejection episodes; whether the ureteric stent has been removed; and the contact details of the transplant centre. A retained double-J stent months after transplantation is a recognised and preventable cause of infection and graft obstruction in returnees.`,
        },
      ],
    },
  ],

  keyPoints: [
    'An allograft is rejected unless the recipient is immunosuppressed; only an isograft between identical twins, as in Murray\'s first successful kidney transplant in 1954, avoids rejection.',
    'Orthotopic grafts (liver, heart, lung) replace the native organ in its own site; heterotopic grafts (kidney, pancreas) are placed elsewhere, usually on the iliac vessels, leaving native organs in place.',
    'HLA class I (A, B, C) is on almost all nucleated cells and presents to CD8 T cells; class II (DR, DQ, DP) is on antigen-presenting cells and presents to CD4 T cells; siblings have a one in four chance of being HLA identical.',
    'ABO compatibility and a negative T-cell crossmatch are essential before kidney transplantation; preformed antibodies cause hyperacute rejection, which cannot be treated.',
    'Sensitisation to HLA follows pregnancy, blood transfusion and previous transplantation; avoid unnecessary transfusion in potential recipients.',
    'Acute rejection is usually silent and presents as a rising creatinine; exclude dehydration, drug toxicity, obstruction, vascular problems and infection, and confirm by graft biopsy reported by the Banff classification.',
    'T-cell-mediated rejection responds to pulsed methylprednisolone and, if resistant, anti-thymocyte globulin; antibody-mediated rejection needs antibody removal and modulation and has a worse prognosis.',
    'Standard maintenance is tacrolimus, mycophenolate and prednisolone after basiliximab or anti-thymocyte globulin induction; tacrolimus is dosed by trough level and is nephrotoxic and diabetogenic.',
    'Rifampicin, carbamazepine and phenytoin lower tacrolimus levels and cause rejection; macrolides, azoles, diltiazem and verapamil raise levels and cause toxicity; allopurinol with azathioprine causes severe marrow suppression.',
    'Infection follows a timeline: surgical and hospital infections in the first month, opportunistic infections such as CMV and Pneumocystis from one to six months, and community infections later; prophylaxis with co-trimoxazole and, where indicated, valganciclovir alters the pattern.',
    'Long-term immunosuppression increases virus-associated cancers: squamous cell carcinoma of skin, EBV-driven PTLD and HHV-8 Kaposi sarcoma, which responds to reduced immunosuppression and conversion to sirolimus.',
    'Brain death is death: diagnosis requires an established cause, exclusion of reversible factors, absent brainstem reflexes and a positive apnoea test, performed by doctors independent of the transplant team.',
    'Ischaemia–reperfusion injury causes delayed graft function; cold storage in solutions such as UW slows injury, and tolerable cold ischaemia is longest for kidney and shortest for heart.',
    'In Nigeria transplantation is almost entirely living-donor kidney transplantation; the National Health Act 2014 prohibits the sale of organs, and donor safety, voluntariness and lifelong affordable immunosuppression are the pillars of a sustainable programme.',
  ],

  examTips: [
    'When asked to "classify rejection", give a table with timing, mechanism, histology and treatment for hyperacute, acute T-cell-mediated, acute antibody-mediated and chronic rejection; examiners reward mechanism over timing alone.',
    'For "causes of graft dysfunction after kidney transplantation", use a prerenal, vascular, parenchymal and postrenal framework and always say "flush the catheter and perform a Doppler ultrasound" first.',
    'Link each immunosuppressive drug to its site of action in the three-signal model (signal one calcineurin, signal two costimulation, signal three IL-2 receptor and mTOR, plus purine synthesis); this structure turns a list of drugs into an answer that shows understanding.',
    'In viva questions on brain death, state the preconditions and exclusions before the clinical tests; candidates who launch straight into pupils and corneal reflexes lose marks for omitting drug, temperature and metabolic exclusions.',
    'Know the classic numbers precisely: Milan criteria (one tumour up to 5 cm, or up to three tumours each up to 3 cm), King\'s College criteria for paracetamol (pH below 7.30, or INR above 6.5 with creatinine above 300 µmol/L and grade 3–4 encephalopathy), and approximate cold ischaemia times by organ.',
    'In any question on transplantation in Nigeria or Africa, mention living donation, cost of immunosuppression, endemic infections (tuberculosis, hepatitis B, HIV, Strongyloides, malaria), laboratory limitations and the legal prohibition of organ sale; this shows contextual judgement.',
    'If asked about a fluid collection beside a kidney graft, give the creatinine test of the aspirate (urine versus lymph) and the management of each.',
  ],

  clinicalPearls: [
    'A kidney recipient whose urine output suddenly stops in the first postoperative days has a blocked catheter or a vascular thrombosis until proved otherwise: flush the catheter at the bedside and get an urgent Doppler ultrasound, not a fluid challenge and a wait.',
    'A tacrolimus level taken an hour after the morning dose is not a trough; acting on it leads to dose reduction and rejection, so always confirm the timing of the sample.',
    'Before prescribing any new drug to a transplant recipient, ask whether it interacts with tacrolimus; clarithromycin for a chest infection or fluconazole for thrush can double the level within days.',
    'A transplant recipient with tuberculosis needs the transplant team involved before rifampicin starts, because tacrolimus levels can fall to almost nothing and the graft can be lost to rejection while the TB is being cured.',
    'Steroids hide peritonitis: a recipient with modest abdominal pain and minimal tenderness may have a perforated diverticulum or CMV colitis, so image early.',
    'Fever with leucopenia between one and six months after transplantation is CMV until proved otherwise; check CMV PCR and blood counts, not just blood cultures.',
    'Any persistent ulcer, warty lesion or purple macule on a transplant recipient should be biopsied: squamous cell carcinoma and Kaposi sarcoma behave aggressively under immunosuppression.',
    'Ask every returning recipient transplanted abroad whether the ureteric stent has been removed; a stent left for many months becomes encrusted, infected and obstructive.',
  ],

  commonMistakes: [
    'Treating a rising creatinine in a kidney recipient as rejection with pulsed steroids without first excluding dehydration, high tacrolimus levels, obstruction, vascular problems, infection and BK virus, and without a biopsy.',
    'Stopping or omitting immunosuppressants when a recipient is admitted nil by mouth for unrelated surgery, without arranging an alternative with the transplant team.',
    'Prescribing allopurinol for gout to a patient on azathioprine without reducing the azathioprine dose, causing severe pancytopenia.',
    'Giving live vaccines such as yellow fever or MMR to transplant recipients, or forgetting to vaccinate candidates before transplantation while they can still respond.',
    'Continuing mycophenolate in a woman of childbearing age without contraception counselling, or failing to switch it before planned pregnancy.',
    'Transfusing blood casually to patients with chronic kidney disease who may later be transplanted, thereby sensitising them and making future matching harder.',
    'Confusing brain death with a persistent vegetative state, or performing brainstem testing before excluding sedative drugs, hypothermia and metabolic causes.',
    'Assuming a negative crossmatch means immunosuppression can be light, or that a positive B-cell flow crossmatch always forbids transplantation, instead of interpreting results with the laboratory and antibody profile.',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on transplantation.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Section on transplantation and immunology.',
    'Knechtle SJ, Marson LP, Morris PJ, editors. Kidney Transplantation: Principles and Practice. 8th ed. Philadelphia: Elsevier; 2019.',
    'Kidney Disease: Improving Global Outcomes (KDIGO) Transplant Work Group. KDIGO clinical practice guideline for the care of kidney transplant recipients. American Journal of Transplantation. 2009;9 Suppl 3:S1–S155.',
    'Chadban SJ, Ahn C, Axelrod DA, et al. KDIGO clinical practice guideline on the evaluation and management of candidates for kidney transplantation. Transplantation. 2020;104(4S1 Suppl 1):S11–S103.',
    'Lentine KL, Kasiske BL, Levey AS, et al. KDIGO clinical practice guideline on the evaluation and care of living kidney donors. Transplantation. 2017;101(8S Suppl 1):S1–S109.',
    'Merrill JP, Murray JE, Harrison JH, Guild WR. Successful homotransplantation of the human kidney between identical twins. JAMA. 1956;160(4):277–282.',
    'Wolfe RA, Ashby VB, Milford EL, et al. Comparison of mortality in all patients on dialysis, patients on dialysis awaiting transplantation, and recipients of a first cadaveric transplant. New England Journal of Medicine. 1999;341(23):1725–1730.',
    'Fishman JA. Infection in organ transplantation. American Journal of Transplantation. 2017;17(4):856–879.',
    'Mazzaferro V, Regalia E, Doci R, et al. Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis. New England Journal of Medicine. 1996;334(11):693–699.',
    'Ekberg H, Tedesco-Silva H, Demirbas A, et al. Reduced exposure to calcineurin inhibitors in renal transplantation. New England Journal of Medicine. 2007;357(25):2562–2575.',
    'Stallone G, Schena A, Infante B, et al. Sirolimus for Kaposi\'s sarcoma in renal-transplant recipients. New England Journal of Medicine. 2005;352(13):1317–1323.',
    'Loupy A, Haas M, Roufosse C, et al. The Banff 2019 Kidney Meeting Report (I): updates on and clarification of criteria for T cell- and antibody-mediated rejection. American Journal of Transplantation. 2020;20(9):2318–2331.',
    'Academy of Medical Royal Colleges. A Code of Practice for the Diagnosis and Confirmation of Death. London: AoMRC; 2008.',
    'World Health Organization. WHO Guiding Principles on Human Cell, Tissue and Organ Transplantation. Endorsed by the Sixty-third World Health Assembly, resolution WHA63.22; 2010.',
    'The Declaration of Istanbul on Organ Trafficking and Transplant Tourism. Istanbul Summit; 2008 (2018 edition by the Declaration of Istanbul Custodian Group).',
    'Federal Republic of Nigeria. National Health Act, 2014. Official Gazette; 2014. Part VI.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 30-year-old man with end-stage kidney disease has three full siblings who volunteer to donate. HLA typing of the family is performed. Assuming normal Mendelian inheritance and no recombination, what is the probability that any one given sibling is HLA identical to him?',
      options: [
        'One in two',
        'One in four',
        'One in eight',
        'One in three',
        'One in sixteen',
      ],
      correctAnswer: 1,
      explanation: 'HLA genes are inherited as two haplotypes, one from each parent. A sibling inherits one of two maternal and one of two paternal haplotypes, so the chance of receiving the same pair is one half times one half, one in four. One in two is the chance of sharing exactly one haplotype (haploidentical). One in three is a common error from counting outcomes rather than probabilities. One in eight and one in sixteen have no basis in haplotype inheritance. A parent always shares exactly one haplotype with a child.',
    },
    {
      id: 'q2',
      question: 'Minutes after the vascular clamps are released during a deceased-donor kidney transplant, the graft, which had pinked up, becomes mottled, blue and flaccid. The arterial anastomosis is pulsatile and the vein is not kinked. Which mechanism most likely explains this?',
      options: [
        'Recipient cytotoxic T cells infiltrating the renal tubules',
        'Calcineurin inhibitor-induced afferent arteriolar vasoconstriction',
        'Acute tubular necrosis from prolonged cold ischaemia',
        'Preformed recipient antibody binding donor endothelium and activating complement',
        'Recurrence of the recipient\'s original glomerulonephritis',
      ],
      correctAnswer: 3,
      explanation: 'Graft failure within minutes of reperfusion, with patent anastomoses, is hyperacute rejection: preformed antibodies against ABO or HLA antigens bind endothelium, fix complement and trigger intravascular thrombosis. T-cell infiltration takes days because it requires sensitisation and clonal expansion. Calcineurin inhibitor vasoconstriction causes reduced function, not a blue flaccid kidney on the table. Acute tubular necrosis produces a kidney that perfuses but does not make urine. Recurrent glomerulonephritis develops over weeks to years. Hyperacute rejection is prevented by ABO matching and crossmatching.',
    },
    {
      id: 'q3',
      question: 'A 42-year-old woman with three previous pregnancies and several blood transfusions is being worked up for kidney transplantation from her husband. They are ABO compatible. Her calculated panel reactive antibody is 92% and the T-cell complement-dependent cytotoxicity crossmatch against her husband is positive due to IgG donor-specific antibody. What is the most appropriate interpretation?',
      options: [
        'Transplantation from this donor should not proceed by the standard route because of a high risk of hyperacute rejection',
        'The positive crossmatch is probably due to IgM autoantibodies and can be ignored',
        'Transplantation can proceed if HLA-DR antigens are fully matched',
        'Transplantation can proceed with basiliximab induction and standard triple therapy',
        'The result indicates ABO incompatibility and requires repeat grouping',
      ],
      correctAnswer: 0,
      explanation: 'A positive T-cell CDC crossmatch due to IgG donor-specific antibody predicts hyperacute or early severe antibody-mediated rejection and is a contraindication to standard transplantation; options include paired exchange or desensitisation in specialised centres. The antibody here is stated to be IgG, so the IgM autoantibody explanation does not apply. DR matching does not neutralise existing antibody against other mismatched antigens. Basiliximab targets T-cell IL-2 receptors and does nothing to preformed antibody. The couple are ABO compatible; the crossmatch tests HLA antibodies, not ABO.',
    },
    {
      id: 'q4',
      question: 'Which statement about HLA class II molecules is correct?',
      options: [
        'They are expressed on almost all nucleated cells and platelets',
        'They consist of a heavy chain associated with beta-2 microglobulin',
        'They present endogenous intracellular peptides to CD8 cytotoxic T cells',
        'They are encoded on the long arm of chromosome 15',
        'They include HLA-DR, DQ and DP and are expressed constitutively on antigen-presenting cells',
      ],
      correctAnswer: 4,
      explanation: 'Class II molecules (HLA-DR, DQ and DP) are alpha–beta heterodimers expressed constitutively on dendritic cells, macrophages and B cells, and induced on endothelium by inflammation; they present exogenous peptides to CD4 helper T cells. Distribution on almost all nucleated cells, association with beta-2 microglobulin and presentation to CD8 T cells are all features of class I. The HLA genes lie on the short arm of chromosome 6; beta-2 microglobulin, not HLA, is encoded on chromosome 15, which explains this tempting distractor.',
    },
    {
      id: 'q5',
      question: 'Three months after a living-donor kidney transplant, a 28-year-old man\'s creatinine rises from 110 to 190 µmol/L. He feels well, is well hydrated, his tacrolimus trough is in the target range, urinalysis shows no infection, blood BK virus PCR is negative, and Doppler ultrasound shows no hydronephrosis, collection or vascular abnormality. What is the most appropriate next step?',
      options: [
        'Start pulsed intravenous methylprednisolone immediately without further tests',
        'Halve the tacrolimus dose because of presumed nephrotoxicity',
        'Perform an ultrasound-guided percutaneous biopsy of the graft',
        'Arrange a DMSA isotope scan to assess split function',
        'Repeat the creatinine in three months',
      ],
      correctAnswer: 2,
      explanation: 'With prerenal causes, drug toxicity, obstruction and vascular problems excluded, and BK viraemia absent, acute rejection is the leading possibility, and only a graft biopsy reported by the Banff classification can confirm it and distinguish it from other parenchymal disease. Empirical steroids risk treating the wrong condition. Halving tacrolimus when the level is in range invites rejection. An isotope scan does not distinguish the parenchymal causes. Waiting three months allows rejection to cause irreversible scarring.',
    },
    {
      id: 'q6',
      question: 'A kidney transplant recipient on tacrolimus, mycophenolate and prednisolone is diagnosed with pulmonary tuberculosis. Standard first-line therapy including rifampicin is planned. What is the most important consequence for his immunosuppression?',
      options: [
        'Tacrolimus levels will fall sharply, so the dose must be increased with frequent monitoring or rifabutin used instead, in liaison with the transplant team',
        'Tacrolimus levels will rise, so the dose must be halved to avoid nephrotoxicity',
        'Mycophenolate must be stopped because it is inactivated by isoniazid',
        'Prednisolone must be stopped because it worsens tuberculosis',
        'No adjustment is needed because rifampicin does not affect transplant drugs',
      ],
      correctAnswer: 0,
      explanation: 'Rifampicin is a potent inducer of cytochrome P450 3A4 and P-glycoprotein, which metabolise tacrolimus; levels can fall to near zero within days, causing acute rejection. The dose must be increased several-fold with close level monitoring, or rifabutin, a weaker inducer, substituted. Rifampicin also increases prednisolone clearance. Levels fall rather than rise, so halving the dose is dangerous. Isoniazid does not inactivate mycophenolate. Stopping prednisolone abruptly risks adrenal crisis and rejection; the steroid dose may need increasing, not stopping.',
    },
    {
      id: 'q7',
      question: 'A 55-year-old kidney recipient on azathioprine and prednisolone develops acute gout. His general practitioner starts allopurinol 300 mg daily. Three weeks later he presents with fever, mouth ulcers and a white cell count of 0.6 × 10^9/L. What is the mechanism?',
      options: [
        'Allopurinol hypersensitivity syndrome causing immune-mediated neutrophil destruction',
        'Allopurinol induction of cytochrome P450 increasing prednisolone toxicity',
        'Reactivation of cytomegalovirus infection causing marrow suppression',
        'Allopurinol inhibition of xanthine oxidase reducing the breakdown of azathioprine metabolites',
        'Allopurinol-induced nephrotoxicity causing accumulation of azathioprine',
      ],
      correctAnswer: 3,
      explanation: 'Azathioprine is converted to 6-mercaptopurine, which is inactivated partly by xanthine oxidase. Allopurinol inhibits this enzyme, so active thioguanine nucleotides accumulate and cause profound marrow suppression. The combination should be avoided, or azathioprine reduced drastically, or mycophenolate substituted. Allopurinol hypersensitivity causes rash, fever and eosinophilia rather than isolated aplasia. Allopurinol does not induce cytochrome P450. CMV can cause leucopenia, but the timing after allopurinol points to the interaction. Allopurinol is not a significant nephrotoxin in this way.',
    },
    {
      id: 'q8',
      question: 'Basiliximab is given before surgery and on the fourth postoperative day in a low-risk kidney transplant recipient. At which step of T-cell activation does it act?',
      options: [
        'Inhibition of calcineurin and NFAT dephosphorylation',
        'Blockade of the IL-2 receptor alpha chain (CD25), preventing signal three',
        'Blockade of CD80 and CD86 costimulation, preventing signal two',
        'Inhibition of inosine monophosphate dehydrogenase',
        'Inhibition of the mammalian target of rapamycin',
      ],
      correctAnswer: 1,
      explanation: 'Basiliximab is a chimeric monoclonal antibody against CD25, the alpha chain of the IL-2 receptor on activated T cells, preventing IL-2-driven proliferation (signal three) without depleting T cells. Calcineurin inhibition (signal one) is the action of tacrolimus and ciclosporin. CD80 and CD86 blockade is the action of belatacept. Inosine monophosphate dehydrogenase is the target of mycophenolate. mTOR inhibition, downstream of the IL-2 receptor, is the action of sirolimus and everolimus.',
    },
    {
      id: 'q9',
      question: 'A 25-year-old woman, two years after a kidney transplant, wishes to become pregnant. Her graft function is stable, blood pressure is controlled and she has no proteinuria. She takes tacrolimus, mycophenolate mofetil and prednisolone. What is the most important change to make before conception?',
      options: [
        'Stop tacrolimus and continue mycophenolate and prednisolone',
        'Stop prednisolone because it causes cleft palate',
        'Advise against pregnancy at any stage after transplantation',
        'Convert tacrolimus to sirolimus',
        'Replace mycophenolate with azathioprine well before conception',
      ],
      correctAnswer: 4,
      explanation: 'Mycophenolate is teratogenic, causing miscarriage and malformations of the ear, face and heart, so it is replaced, usually by azathioprine, well before conception with contraception until the switch is stable. Tacrolimus and low-dose prednisolone are generally continued in pregnancy; stopping tacrolimus risks rejection. Pregnancy is reasonable after a year or more of stable function, so a blanket prohibition is wrong. Sirolimus is avoided in pregnancy. Low-dose prednisolone carries a small risk that is outweighed by its benefit to the graft.',
    },
    {
      id: 'q10',
      question: 'Four months after a deceased-donor kidney transplant, a 48-year-old man presents with fever, malaise and diarrhoea. His white cell count is 2.1 × 10^9/L and his liver enzymes are mildly raised. He was seronegative for cytomegalovirus and the donor was seropositive; valganciclovir prophylaxis ended two weeks ago. What is the most likely diagnosis?',
      options: [
        'Pneumocystis jirovecii pneumonia',
        'Post-transplant lymphoproliferative disorder',
        'Primary cytomegalovirus disease',
        'Acute T-cell-mediated rejection',
        'Mycophenolate-induced colitis alone',
      ],
      correctAnswer: 2,
      explanation: 'A CMV-seronegative recipient of a seropositive organ (D+/R−) is at highest risk, and disease characteristically appears soon after prophylaxis stops, with fever, leucopenia, hepatitis and gastrointestinal involvement. CMV PCR confirms it. Pneumocystis pneumonia presents with dyspnoea, hypoxia and interstitial shadowing, not diarrhoea and hepatitis. PTLD is possible but less likely at this time with this serology pattern. Rejection rarely causes fever and leucopenia. Mycophenolate causes diarrhoea and leucopenia, but fever and hepatitis after stopping prophylaxis point to CMV.',
    },
    {
      id: 'q11',
      question: 'A 38-year-old woman had a kidney transplant six years ago. She develops painless cervical lymphadenopathy, fever and weight loss. Biopsy shows a monomorphic B-cell lymphoma positive for Epstein–Barr virus. What is the most appropriate first step in management, alongside staging?',
      options: [
        'Increase immunosuppression to protect the graft during chemotherapy',
        'Reduce immunosuppression, with rituximab for CD20-positive disease and chemotherapy as needed',
        'Start valganciclovir as definitive treatment',
        'Remove the transplanted kidney immediately',
        'Radiotherapy to the neck alone',
      ],
      correctAnswer: 1,
      explanation: 'Post-transplant lymphoproliferative disorder is driven by EBV-infected B cells escaping T-cell control under immunosuppression. The cornerstone of first-line treatment is reduction of immunosuppression, accepting some risk to the graft, with rituximab for CD20-positive disease and chemotherapy for aggressive or unresponsive lymphoma. Increasing immunosuppression worsens PTLD. Antivirals do not treat established lymphoma. Graft removal is not first-line unless the graft itself is the main site. Radiotherapy alone is inappropriate for systemic disease.',
    },
    {
      id: 'q12',
      question: 'A 62-year-old man of West African origin, nine years after a kidney transplant, develops several violaceous plaques on both legs. Biopsy confirms Kaposi sarcoma and HHV-8 is detected. He takes tacrolimus, mycophenolate and prednisolone. Which change to immunosuppression is best supported by evidence?',
      options: [
        'Reduce overall immunosuppression and convert from tacrolimus to sirolimus',
        'Add azathioprine to the current regimen',
        'Increase tacrolimus to prevent rejection while the lesions are treated',
        'Replace mycophenolate with ciclosporin',
        'Stop all immunosuppression permanently without monitoring',
      ],
      correctAnswer: 0,
      explanation: 'Kaposi sarcoma after transplantation is driven by HHV-8 under immunosuppression and is commoner in recipients of African, Middle Eastern and Mediterranean origin. Reducing immunosuppression and converting to sirolimus, an mTOR inhibitor with anti-angiogenic activity, produced regression of lesions in the study by Stallone and colleagues while protecting the graft. Adding azathioprine or increasing tacrolimus increases immunosuppression and worsens the tumour. Ciclosporin is a calcineurin inhibitor and offers no anti-tumour benefit. Stopping everything without monitoring risks graft loss from rejection.',
    },
    {
      id: 'q13',
      question: 'A 23-year-old man in the intensive care unit has a severe traumatic brain injury and is being considered for testing of brainstem death. He is on a propofol and fentanyl infusion, his core temperature is 33 °C and his serum sodium is 168 mmol/L. What should happen next?',
      options: [
        'Proceed with brainstem testing because the cause of coma is established',
        'Perform an EEG, which will confirm brain death regardless of other factors',
        'Perform the apnoea test first, as it is the most definitive part',
        'Declare death if the pupils are fixed and dilated',
        'Stop the sedatives and allow them to clear, rewarm him and correct the sodium before testing',
      ],
      correctAnswer: 4,
      explanation: 'Brainstem testing is valid only when reversible causes of coma and apnoea have been excluded: depressant drugs must be cleared, core temperature must be above 34 °C and significant electrolyte disturbances corrected. Here all three preconditions fail, so testing now is invalid despite the established cause. An EEG can be suppressed by sedatives and hypothermia and does not replace the exclusions. The apnoea test is performed last, after the reflexes are shown absent. Fixed pupils alone never establish death; drugs and hypothermia can cause them.',
    },
    {
      id: 'q14',
      question: 'Which of the following findings is compatible with a diagnosis of brain death in a correctly prepared patient?',
      options: [
        'Pupillary constriction to bright light',
        'Grimacing in response to supraorbital pressure',
        'Eye deviation towards an ear irrigated with ice-cold water',
        'Spinal-mediated withdrawal of the leg on painful stimulation of the foot',
        'Respiratory effort when arterial carbon dioxide rises during apnoea testing',
      ],
      correctAnswer: 3,
      explanation: 'Spinal reflexes, including limb withdrawal and deep tendon reflexes, are mediated below the brainstem and may persist after brain death; they must be explained to staff and family. Pupillary light reflex, facial grimacing to supraorbital pressure (a cranial nerve motor response), vestibulo-ocular eye movement on caloric testing, and respiratory effort during apnoea testing all indicate surviving brainstem function and exclude the diagnosis. Each distractor tests a different brainstem reflex, so recognising the spinal origin of the correct option is the key judgement.',
    },
    {
      id: 'q15',
      question: 'On the first day after a living-donor kidney transplant, a recipient who had been passing 400 mL of urine an hour suddenly passes almost nothing for two hours. Blood pressure and central venous pressure are normal. What is the most appropriate first action?',
      options: [
        'Give a large fluid bolus and review in four hours',
        'Give a high dose of intravenous furosemide',
        'Flush the urinary catheter, then arrange urgent Doppler ultrasound of the graft',
        'Start pulsed methylprednisolone for presumed rejection',
        'Arrange a graft biopsy the next morning',
      ],
      correctAnswer: 2,
      explanation: 'A sudden drop to near anuria after an initial diuresis suggests a blocked catheter (often by clot) or an acute vascular event such as arterial or venous thrombosis. Flushing the catheter is quick and often curative; if output does not return, urgent Doppler ultrasound determines whether re-exploration is needed to salvage the graft. With normal filling pressures, a fluid bolus risks overload and delays diagnosis. Furosemide does not unblock a catheter or restore flow. Rejection is unlikely to cause abrupt anuria on day one, and waiting overnight for a biopsy may lose the graft.',
    },
    {
      id: 'q16',
      question: 'Ten days after a kidney transplant, a recipient develops a falling urine output and clear fluid leaking from the wound. The creatinine of the wound fluid is 3,200 µmol/L and the serum creatinine is 240 µmol/L. What is the most likely diagnosis?',
      options: [
        'Lymphocele',
        'Seroma',
        'Wound infection with exudate',
        'Urine leak from the ureteric anastomosis',
        'Perinephric haematoma',
      ],
      correctAnswer: 3,
      explanation: 'Fluid creatinine many times higher than serum creatinine identifies the fluid as urine, indicating a leak, most often at the ureterovesical anastomosis from distal ureteric ischaemia or technical failure. Management is catheter drainage, percutaneous nephrostomy and stenting, or operative revision. Lymph and serous fluid have a creatinine similar to serum, distinguishing lymphocele and seroma. Infected exudate would be purulent with a near-serum creatinine. A haematoma is blood and would not produce clear fluid with this creatinine concentration.',
    },
    {
      id: 'q17',
      question: 'Eight weeks after a kidney transplant, a recipient develops swelling of the ipsilateral leg and a rise in creatinine. Ultrasound shows a 9 cm simple fluid collection medial to the graft with moderate hydronephrosis. Aspirated fluid has a creatinine equal to serum. What is the most appropriate definitive management if it recurs after percutaneous drainage?',
      options: [
        'Graft nephrectomy',
        'Laparoscopic peritoneal fenestration (marsupialisation into the peritoneal cavity)',
        'Long-term indwelling urinary catheter',
        'Ureteric reimplantation',
        'Conversion from tacrolimus to sirolimus',
      ],
      correctAnswer: 1,
      explanation: 'A collection with fluid creatinine equal to serum, appearing weeks after transplantation and compressing the ureter and iliac vein, is a lymphocele from divided lymphatics around the iliac vessels. Small ones are observed; symptomatic ones are drained, and recurrent collections are treated by fenestration into the peritoneum, where the lymph is absorbed. Graft nephrectomy is unjustified for a benign collection. Catheterisation and ureteric reimplantation do not address the lymphatic source. Sirolimus promotes lymphocele formation, so converting to it would make matters worse.',
    },
    {
      id: 'q18',
      question: 'Which feature of a deceased donor kidney most strongly predicts delayed graft function requiring dialysis in the first week after transplantation?',
      options: [
        'Donation after circulatory death with prolonged cold ischaemia time',
        'A 1-1-1 HLA mismatch at A, B and DR',
        'Donor of a different sex from the recipient',
        'Donor blood group O transplanted into a group A recipient',
        'Two renal arteries on a single aortic patch',
      ],
      correctAnswer: 0,
      explanation: 'Delayed graft function is usually acute tubular necrosis from ischaemia–reperfusion injury, so its strongest predictors are warm ischaemia (as in donation after circulatory death) and prolonged cold ischaemia, together with donor age and quality. A moderate HLA mismatch influences rejection and long-term survival more than early tubular function. Sex mismatch has a minor effect at most. A group O kidney into a group A recipient is ABO compatible. Multiple arteries on an aortic patch are a technical consideration but do not by themselves cause delayed graft function.',
    },
    {
      id: 'q19',
      question: 'A 52-year-old man with hepatitis B cirrhosis has a single 4.2 cm hepatocellular carcinoma with no vascular invasion and no extrahepatic spread on CT. Which statement about his suitability for liver transplantation is correct?',
      options: [
        'He is outside the Milan criteria because the tumour exceeds 3 cm',
        'He is outside the Milan criteria because hepatitis B is a contraindication',
        'He is within the Milan criteria, which predict survival comparable to transplantation for non-malignant disease',
        'He can only be considered for a living-donor graft because HCC is excluded from deceased donation',
        'He should be transplanted only if his MELD score is below 10',
      ],
      correctAnswer: 2,
      explanation: 'The Milan criteria are a single tumour up to 5 cm, or up to three tumours each up to 3 cm, without macrovascular invasion or extrahepatic spread. A single 4.2 cm tumour is within them, and Mazzaferro and colleagues showed outcomes comparable to transplantation for non-malignant disease. The 3 cm limit applies only when there are two or three tumours. Hepatitis B is not a contraindication; recurrence is controlled with antivirals. HCC patients within criteria receive deceased-donor grafts. A low MELD score does not exclude HCC patients, who often receive priority points.',
    },
    {
      id: 'q20',
      question: 'A 19-year-old student is admitted after a deliberate paracetamol overdose. After fluid resuscitation, her arterial pH is 7.21. Which is the most appropriate action regarding transplantation?',
      options: [
        'No action, because pH alone is never an indication for transplant referral',
        'Wait until her INR exceeds 6.5 before considering referral',
        'Refer for transplantation only if she develops grade 4 encephalopathy',
        'Exclude her from transplantation because the liver failure was self-inflicted',
        'Urgent discussion with a liver transplant centre because she meets the King\'s College criteria',
      ],
      correctAnswer: 4,
      explanation: 'In paracetamol-induced acute liver failure, an arterial pH below 7.30 after adequate fluid resuscitation on its own meets the King\'s College criteria and predicts a high mortality without transplantation, so urgent referral is indicated. The INR, creatinine and encephalopathy criteria form the alternative limb and need not all be present. Waiting for them wastes time. Self-poisoning is not a reason for exclusion; psychiatric assessment forms part of the evaluation, but patients are not denied transplantation on that basis alone.',
    },
    {
      id: 'q21',
      question: 'A man asks his doctor in Enugu about travelling abroad to buy a kidney from an unrelated stranger he found through an online agent. Which response best reflects law and ethics?',
      options: [
        'Explain that the sale of organs is prohibited under the National Health Act 2014 and condemned by the Declaration of Istanbul, counsel him about the risks, and offer legitimate options',
        'Advise him that buying an organ is legal if the operation is performed outside Nigeria',
        'Refer him to the agent\'s recommended surgeon to ensure safe follow-up',
        'Tell him payment is acceptable provided the donor signs a consent form',
        'Decline to discuss the matter because it falls outside medical practice',
      ],
      correctAnswer: 0,
      explanation: 'Commercial organ transplantation exploits poor donors and exposes recipients to poor-quality surgery, infection and absent follow-up. The National Health Act 2014 prohibits the sale of human tissue, and the WHO Guiding Principles and Declaration of Istanbul condemn trafficking and transplant tourism. The doctor should counsel and offer legitimate pathways. Performing the operation abroad does not make trafficking ethical, and other jurisdictions also prosecute it. Referring to the agent\'s surgeon facilitates trafficking. A signed form does not make payment lawful. Refusing to engage abandons the patient.',
    },
    {
      id: 'q22',
      question: 'A healthy 35-year-old woman offers to donate a kidney to her brother. During her evaluation, the donor coordinator notices that the family repeatedly answers questions for her. What is the most important safeguard to apply?',
      options: [
        'Proceed quickly before the family changes its mind',
        'Ask the recipient to confirm that the donor is willing',
        'Accept a signed consent form witnessed by family members as sufficient',
        'Insist that she undergo the operation to avoid family conflict',
        'Interview her alone through an independent donor assessor and offer a confidential medical reason to withdraw',
      ],
      correctAnswer: 4,
      explanation: 'Living donation must be voluntary and free from coercion. The donor should be seen alone by an independent assessor or advocate who is not part of the recipient\'s team, and should be able to withdraw at any time, with the team offering a confidential medical reason so she is not blamed by the family. Rushing, relying on the recipient\'s account or on a consent form witnessed by the family, or pressuring her to proceed all fail to protect her autonomy, which is the first principle of living donation.',
    },
    {
      id: 'q23',
      question: 'Six months after transplantation, a kidney recipient is admitted with fever, cough and progressive breathlessness. Oxygen saturation falls sharply on walking, and the chest radiograph shows bilateral perihilar interstitial shadowing. She stopped co-trimoxazole after one month because she ran out of supply. What is the most likely organism?',
      options: [
        'Streptococcus pneumoniae',
        'Mycoplasma pneumoniae',
        'Pneumocystis jirovecii',
        'Staphylococcus aureus',
        'Legionella pneumophila',
      ],
      correctAnswer: 2,
      explanation: 'Pneumocystis jirovecii pneumonia classically affects transplant recipients in the opportunistic period of one to six months, particularly when co-trimoxazole prophylaxis has stopped, and causes dry cough, breathlessness, marked exertional desaturation and bilateral interstitial perihilar shadowing. Pneumococcal and staphylococcal pneumonia typically cause lobar or cavitating consolidation. Mycoplasma and Legionella can cause atypical pneumonia, but the timing, the stopped prophylaxis and the profound exertional hypoxia point to Pneumocystis. Treatment is high-dose co-trimoxazole, with steroids for significant hypoxia.',
    },
    {
      id: 'q24',
      question: 'A Nigerian kidney transplant recipient plans to travel and asks for a yellow fever vaccination certificate. What is the most appropriate advice?',
      options: [
        'Give the yellow fever vaccine because it is required for travel',
        'Do not give yellow fever vaccine, which is live and contraindicated; issue a medical exemption and advise mosquito avoidance',
        'Give half the usual dose of yellow fever vaccine',
        'Stop immunosuppression for two weeks and then give the vaccine',
        'Give the vaccine with an extra dose of prednisolone',
      ],
      correctAnswer: 1,
      explanation: 'Yellow fever vaccine is a live attenuated vaccine and is contraindicated in immunosuppressed transplant recipients because of the risk of vaccine-associated disease. The correct course is a medical exemption letter and strict mosquito-bite precautions. Fractional dosing is still a live vaccine and is equally contraindicated. Stopping immunosuppression to vaccinate risks rejection and would not reliably restore safety. Extra prednisolone increases immunosuppression and the risk. Ideally, needed vaccines are given before transplantation while the patient can still safely respond.',
    },
    {
      id: 'q25',
      question: 'In the bench preparation and implantation of a living-donor left kidney with a single artery and vein into the right iliac fossa of an adult, which technique is standard?',
      options: [
        'Renal artery end-to-end to the common iliac artery and ureter to the native renal pelvis',
        'Intraperitoneal placement with anastomoses to the aorta and inferior vena cava',
        'Renal vein to the portal vein and ureter to the jejunum',
        'Renal vein end-to-side to the external iliac vein, renal artery end-to-side to the external iliac artery, and extravesical ureteroneocystostomy over a stent',
        'Excision of all hilar fat and periureteric tissue to reduce lymphocele risk',
      ],
      correctAnswer: 3,
      explanation: 'The adult kidney graft is placed extraperitoneally in the iliac fossa with end-to-side anastomoses to the external iliac vein and artery, and the ureter is implanted into the bladder by an extravesical (Lich–Gregoir) technique, usually over a double-J stent. Intraperitoneal aortocaval anastomosis is used in small children. Portal and enteric drainage applies to pancreas transplantation, not kidney. Ureteropyelostomy to the native pelvis is a salvage option, not standard. Stripping periureteric tissue devascularises the ureter and causes leaks and strictures.',
    },
  ],
};

export default article;
