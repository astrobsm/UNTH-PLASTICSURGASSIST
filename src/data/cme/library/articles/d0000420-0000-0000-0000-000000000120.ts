import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Ethics and Informed Consent: Principles for Practice',

  overview: `Surgery is the only branch of medicine in which the doctor deliberately wounds the patient. An incision that would be a criminal assault in the street becomes a lawful, healing act in the theatre for one reason: the patient, properly informed and free to choose, has agreed to it. That single fact places **consent** at the centre of surgical practice, and places **ethics** (the reasoned study of what we ought to do) beside technical skill as a core surgical competence. A technically perfect operation done without valid consent is still a wrong, and in law may still be a battery.

Surgical ethics is more than consent. The surgeon makes ethical choices every day: whether to operate at all on a frail patient with little to gain, how much to tell a frightened patient about a rare but catastrophic complication, what to say when a swab has been left behind, which of three emergencies gets the one available theatre, whether a junior may perform the anastomosis, what to do when relatives demand that a dying patient be "taken back to theatre", and how to respond when a family cannot pay for the implant that has already been used. These are not abstract puzzles; they are the substance of the surgical day in a Nigerian teaching hospital.

Our setting adds particular strains. Many patients pay out of pocket, so the cost of treatment is itself a material fact that changes decisions. Decision-making is often shared with, and sometimes dominated by, the extended family. Literacy, language and health literacy vary widely, and many consent forms are printed in English only. Traditional and faith-based beliefs shape how patients understand illness, amputation, blood transfusion and death. Workloads are heavy, theatre time is scarce, and the temptation to treat consent as a signature collected by the most junior doctor on the morning of surgery is strong. Each of these pressures makes a clear understanding of principles more, not less, important.

This lecture sets out the vocabulary and history of medical ethics, the major ethical frameworks, and the legal and regulatory landscape in Nigeria, drawing on the Code of Medical Ethics of the Medical and Dental Council of Nigeria (MDCN), the National Health Act 2014 and leading court decisions, including the Nigerian Supreme Court judgment on a Jehovah's Witness patient. It then deals in depth with informed consent: its elements, the legal standards of disclosure, the assessment of capacity, and the practical conduct of the consent conversation. Special situations follow: emergencies, refusal of treatment, children and adolescents, pregnancy, the elderly and the patient who lacks capacity. Later sections cover confidentiality and truth-telling, the disclosure of error, ethical issues in surgical innovation, research and training, resource allocation and justice in a low-resource setting, end-of-life decisions in surgical patients, and conflicts of interest. The lecture closes with a structured method for working through an ethical dilemma, the kind of approach examiners expect in the WACS and NPMCN viva.`,

  learningObjectives: [
    `Define autonomy, beneficence, non-maleficence and justice and apply them, with their limits, to common surgical dilemmas.`,
    `List the elements of valid informed consent (capacity, disclosure, understanding, voluntariness and authorisation) and explain how each can fail in practice.`,
    `Contrast the professional (Bolam) and patient-centred (Montgomery, Canterbury) standards of disclosure and state what a "material risk" is.`,
    `Assess decision-making capacity using the functional test and describe how decisions are made for adults who lack capacity, children and adolescents.`,
    `Describe the lawful basis for emergency treatment without consent, the management of a competent refusal (including Jehovah's Witness patients) and the relevance of the Okonkwo judgment in Nigeria.`,
    `Explain the duties of confidentiality and candour, and conduct an honest disclosure of a surgical error.`,
    `Distinguish surgical innovation from research and outline the safeguards (ethics committee review, IDEAL framework, enhanced consent) each requires.`,
    `Apply principles of justice, futility and proportionality to resource allocation, financial consent and end-of-life decisions in a resource-limited Nigerian setting.`,
    `Use a structured, stepwise framework to analyse and present an ethical dilemma in a clinical examination or viva.`,
  ],

  sections: [
    {
      title: 'Definitions, History and Why Ethics Matters',
      content: `Before discussing principles we need a shared vocabulary. Ethical words are used loosely on the wards, and imprecision leads to poor reasoning.

| Term | Meaning in surgical practice |
| --- | --- |
| Ethics | Systematic reasoning about what is right and wrong conduct |
| Medical ethics | Application of ethical reasoning to clinical care, research and health policy |
| Law | Rules enforced by the state; usually the minimum standard, not the ethical ideal |
| Professional regulation | Standards set by a regulator (MDCN in Nigeria) and enforced by disciplinary tribunals |
| Consent | Voluntary agreement by a person with capacity, after adequate information, to an intervention |
| Capacity | The ability to make a particular decision at a particular time |
| Competence | Often used for capacity; in some jurisdictions, a legal finding by a court |
| Assent | Agreement by a person (usually a child) who cannot legally consent but can understand |
| Battery | Touching a person without lawful justification, such as operating without any consent |
| Negligence | Breach of a duty of care that causes harm, including failure to disclose a material risk |

Law and ethics overlap but are not the same. Some acts are lawful but ethically doubtful (for example, obtaining a signature from a patient who clearly has not understood). Some ethical duties are not enforced by law at all. The good surgeon aims at the ethical standard, knowing that the legal standard is only the floor.`,
      subsections: [
        {
          title: 'Historical milestones',
          content: `Modern medical ethics grew from scandal and from the courts.

- The **Hippocratic tradition** emphasised benefit to the sick, avoidance of harm and confidentiality, but was paternalistic: the physician decided.
- In **Schloendorff v Society of New York Hospital (1914)**, Judge Cardozo stated that every adult of sound mind has a right to determine what shall be done with his own body, and that a surgeon who operates without consent commits an assault. This remains the classic statement of surgical autonomy.
- The **Nuremberg Code (1947)**, written after the trial of Nazi doctors who experimented on prisoners, made voluntary consent "absolutely essential" in human experimentation.
- The **Declaration of Helsinki** of the World Medical Association (first adopted in 1964 and revised many times since, most recently in 2024) sets the international standard for research ethics, including independent ethics committee review.
- The **Belmont Report (1979)** in the United States, prompted by the Tuskegee syphilis study, set out respect for persons, beneficence and justice as the principles of research ethics.
- **Beauchamp and Childress** (Principles of Biomedical Ethics, first published 1979) gave clinicians the four principles approach that dominates teaching today.
- In Nigeria, the **Code of Medical Ethics** issued by the MDCN, the **National Health Act 2014** and the 2001 Supreme Court judgment in **MDPDT v Okonkwo** shape the local framework.

The shift over the last century has been from **paternalism** ("doctor knows best") to **partnership** (shared decision-making), in which the surgeon brings expertise about the disease and the options, and the patient brings expertise about his own values, circumstances and priorities.`,
        },
        {
          title: 'Why surgeons must study ethics',
          content: `Ethics is examinable, but that is the least important reason to study it.

- Surgical interventions are invasive, often irreversible and carry real risk of death or disability, so the moral weight of each decision is high.
- The power imbalance between a surgeon and a frightened, sick, often poor patient is large; ethical discipline protects the vulnerable party.
- Consent failures are a leading theme in medicolegal complaints against surgeons worldwide, and the commonest root cause is poor communication rather than poor technique.
- Trust is the currency of surgery. A community that believes surgeons hide complications or operate for profit will present late, refuse operations and resort to unorthodox practitioners, with direct costs in morbidity and mortality.
- Postgraduate colleges (WACS, NPMCN) expect residents to reason through dilemmas aloud in the viva, using recognised principles rather than personal opinion.`,
        },
      ],
    },
    {
      title: 'Ethical Frameworks: Four Principles and Beyond',
      content: `No single theory resolves every dilemma. In practice surgeons use the **four principles** (principlism) as a common language and supplement it with other approaches.

| Principle | Core duty | Surgical example | Typical tension |
| --- | --- | --- | --- |
| Respect for autonomy | Respect the informed choices of a person with capacity | Accepting a refusal of amputation | Conflicts with beneficence when the choice seems harmful |
| Beneficence | Act for the patient's good | Recommending laparotomy for peritonitis | Can slide into paternalism |
| Non-maleficence | Avoid causing harm that is not justified by benefit | Declining to operate on a moribund patient with no chance of benefit | Every operation causes some harm; the issue is proportion |
| Justice | Treat fairly and distribute scarce resources equitably | Theatre list triage; not favouring patients who pay more | Individual patient versus community |`,
      subsections: [
        {
          title: 'Autonomy in depth',
          content: `Autonomy literally means self-rule. It requires three things: the person must have **capacity**, must have **adequate information**, and must be **free from controlling influence**. Respect for autonomy produces many specific duties: obtaining consent, telling the truth, keeping confidences, and accepting refusal.

Autonomy is not the same as consumer choice. A patient may refuse any treatment, but a patient cannot demand a treatment the surgeon judges to be clinically inappropriate (for example, an amputation of a healthy limb or an operation with no prospect of benefit). The surgeon is not obliged to provide it, though he should explain why and offer a second opinion.

In many Nigerian families, decisions are made collectively, and some patients explicitly wish their spouse, parent or elder to decide. This is compatible with autonomy if the patient has freely chosen to involve or defer to them (sometimes called **relational autonomy**). It is not compatible with autonomy if the family overrides a capable patient who wants something different. The test is always: what does this patient, who has capacity, want?`,
        },
        {
          title: 'Beneficence and non-maleficence',
          content: `**Beneficence** is the positive duty to promote the patient's welfare; **non-maleficence** ("primum non nocere", first do no harm) is the duty not to inflict harm without justification. Because every operation harms tissue, the real question is whether expected benefit outweighs expected harm for this patient, judged by this patient's values.

The **doctrine of double effect** is sometimes invoked: an act with a good intended effect (relief of pain with opioids) and a foreseen but unintended bad effect (possible respiratory depression) may be permissible if the bad effect is not the means to the good effect and the good is proportionate. In practice, properly titrated analgesia in the dying patient rarely shortens life.

Non-maleficence also requires **competence**. Operating beyond one's skill, without supervision, or without the necessary equipment, blood or postoperative care, is a harm in itself, however good the intention.`,
        },
        {
          title: 'Justice',
          content: `Justice has three faces in surgery.

- **Distributive justice**: fair allocation of scarce resources such as theatre time, ICU beds, blood and implants.
- **Rights-based justice**: respect for people's rights, including the right not to be refused emergency care.
- **Legal justice**: respect for morally acceptable laws.

Equity means treating like cases alike and different cases according to relevant differences (clinical need, urgency and likely benefit), not irrelevant ones (wealth, tribe, religion, political connection or personal relationship with the surgeon).`,
        },
        {
          title: 'Other approaches worth knowing',
          content: `- **Consequentialism (utilitarianism)**: the right act produces the best overall outcome. Useful in mass casualty triage, but on its own may sacrifice individuals.
- **Deontology (duty-based ethics)**: some acts are right or wrong in themselves, such as lying or breaking a promise, whatever the consequences.
- **Virtue ethics**: asks what a good surgeon (honest, courageous, compassionate, prudent) would do. Particularly helpful for character formation in training.
- **Ethics of care**: emphasises relationships and responsibilities, and fits well with family-centred African practice.
- **Casuistry**: reasoning from paradigm cases, much as law reasons from precedent.
- **Ubuntu-type communitarian ethics**: African moral thought often stresses that a person is a person through other persons; this supports family involvement, but must not override the individual's own choice.

In examinations, name the principles in tension, weigh them explicitly, and show that you know where the law draws the line.`,
        },
      ],
    },
    {
      title: 'The Legal and Regulatory Landscape',
      content: `The Nigerian surgeon practises within several overlapping sources of obligation. Nigeria's common-law tradition means that English and other Commonwealth judgments are persuasive in Nigerian courts, though not binding.

| Source | Key relevance to surgical ethics and consent |
| --- | --- |
| Constitution of the Federal Republic of Nigeria 1999 | Right to life, dignity, privacy (section 37) and freedom of thought, conscience and religion (section 38) |
| National Health Act 2014 | Rights to information and to refuse treatment, duty of confidentiality, prohibition on refusing emergency treatment |
| MDCN Code of Medical Ethics in Nigeria | Professional duties: consent, confidentiality, competence, conduct, advertising, fees |
| Medical and Dental Practitioners Act and the Disciplinary Tribunal | Disciplinary sanctions for infamous conduct |
| Child's Rights Act 2003 (and state laws adopting it) | Defines a child as under 18 and makes the child's best interests paramount |
| Compulsory Treatment and Care for Victims of Gunshots Act 2017 | Hospitals must treat gunshot victims without first demanding a police report |
| Nigeria Data Protection Act 2023 | Lawful processing and security of personal data, including health data |
| Case law (Nigerian and persuasive foreign) | Standards of disclosure, refusal of treatment, capacity |`,
      subsections: [
        {
          title: 'The National Health Act 2014',
          content: `Several provisions of the Act bear directly on surgical practice.

- Every health care provider must inform a user of his health status, the range of diagnostic procedures and treatment options available, the benefits, risks, costs and consequences generally associated with each option, and the user's right to refuse health services together with the implications of refusal.
- This information must, where possible, be given in a language the user understands and in a manner that takes into account the user's level of literacy.
- A health care provider, health worker or health establishment shall not refuse a person emergency medical treatment for any reason.
- Information about a user's health status, treatment or stay in a health establishment is confidential, with defined exceptions such as written consent, a court order or a serious threat to public health.

Note that the Act explicitly lists **costs** among the matters to be disclosed. In a system dominated by out-of-pocket payment, a consent conversation that ignores cost is incomplete under Nigerian law, not merely under ethics.`,
        },
        {
          title: 'The MDCN Code of Medical Ethics',
          content: `The Code of Medical Ethics in Nigeria (issued by the Medical and Dental Council of Nigeria) obliges practitioners to obtain consent before examination and treatment, to respect confidentiality, to practise within their competence, to avoid exploitation of patients, and to behave with integrity towards colleagues. Breaches can lead to a hearing before the **Medical and Dental Practitioners Investigating Panel** and the **Disciplinary Tribunal**, which may admonish, suspend or strike a practitioner off the register.

Residents should read the Code itself; it is short, and examiners expect familiarity with its broad content rather than recitation of clause numbers.`,
        },
        {
          title: 'Landmark cases every surgeon should know',
          content: `| Case | Jurisdiction | Principle established |
| --- | --- | --- |
| Schloendorff v Society of New York Hospital (1914) | USA | Adult of sound mind decides what is done to his body; operating without consent is assault |
| Bolam v Friern Hospital Management Committee (1957) | England | Doctor not negligent if acting in accordance with a responsible body of medical opinion |
| Canterbury v Spence (1972) | USA | Disclosure judged by what a reasonable patient would want to know |
| Sidaway v Bethlem Royal Hospital (1985) | England | Disclosure largely judged by the Bolam (professional) standard; now superseded |
| Gillick v West Norfolk and Wisbech AHA (1985) | England | A child under 16 with sufficient understanding may consent ("Gillick competence") |
| Bolitho v City and Hackney HA (1997) | England | Professional opinion must withstand logical analysis |
| MDPDT v Okonkwo (2001) | Nigeria, Supreme Court | A competent adult's refusal of blood on religious grounds must be respected; a doctor who honours it is not guilty of infamous conduct |
| Chester v Afshar (2004) | England | Failure to warn of a risk may be actionable even if the patient would have had the operation later |
| Montgomery v Lanarkshire Health Board (2015) | UK Supreme Court | Duty to disclose material risks and reasonable alternatives; the patient-centred standard |
| Malette v Shulman (1990) | Canada, Ontario Court of Appeal | A doctor who transfused an unconscious Jehovah's Witness despite a signed "no blood" card was liable in battery |
| McCulloch v Forth Valley Health Board (2023) | UK Supreme Court | Which alternatives are "reasonable" is judged by the professional standard; the patient then chooses |

In **MDPDT v Okonkwo**, a doctor treated a Jehovah's Witness patient who, with her husband's support, refused blood transfusion after childbirth; she died. The Disciplinary Tribunal found the doctor guilty of infamous conduct. The Court of Appeal set that finding aside, and the Supreme Court dismissed the Tribunal's further appeal. In the leading judgment the Supreme Court reasoned that the constitutional rights to privacy (section 37) and to freedom of thought, conscience and religion (section 38) protect a competent adult's informed refusal, and that a doctor who respects it does not thereby act improperly. The judgment is the strongest Nigerian authority for respecting a capable adult's refusal of treatment. The court also indicated that the position may be different where the patient is a child or where other compelling interests arise, so it should not be stretched to parental refusal on behalf of a child.

| Element of negligence | Meaning | Surgical example |
| --- | --- | --- |
| Duty of care | A doctor–patient relationship exists | Patient admitted under the surgical team |
| Breach | Care (or disclosure) fell below the required standard | A material risk was not mentioned |
| Causation | The breach caused the harm | The patient would not have had the operation then, had she been warned (Chester) |
| Damage | Legally recognised harm resulted | Nerve palsy, loss of earnings, pain |

Note the division of standards. Since Montgomery, **disclosure** is judged by the patient-centred test, but **diagnosis and treatment** are still judged by Bolam as qualified by Bolitho. In **McCulloch v Forth Valley Health Board (2023)** the UK Supreme Court added that which alternatives count as "reasonable" (and so must be disclosed) is itself decided by the professional (Bolam) standard, after which the patient chooses among them.`,
        },
      ],
    },
    {
      title: 'Informed Consent: Elements and Standards',
      content: `Valid consent has **preconditions**, **information elements** and **consent elements**. All must be present.

| Component | Requirement | How it fails |
| --- | --- | --- |
| Capacity | The patient can understand, retain, weigh and communicate | Delirium, sedation, severe pain, intoxication, shock, dementia |
| Voluntariness | Free from coercion and undue influence | Family pressure, threat of discharge, financial inducement, signing in the anaesthetic room |
| Disclosure | Nature, purpose, benefits, material risks, alternatives (including no treatment), costs, who will operate | Generic forms, risks omitted, alternatives not mentioned |
| Understanding | The patient has actually grasped the information | Jargon, wrong language, no check of understanding |
| Decision and authorisation | A clear choice, usually documented | Signature without discussion; consent given to someone not involved |

Consent is a **process**, not a form. The signature on a consent form is evidence that a conversation took place; it is not itself consent, and a signed form does not make consent valid if the conversation was inadequate.`,
      subsections: [
        {
          title: 'Types of consent',
          content: `| Type | Description | Appropriate use |
| --- | --- | --- |
| Implied | Inferred from conduct (holding out an arm for venepuncture) | Minor, low-risk procedures |
| Express oral | Spoken agreement after explanation | Many bedside procedures (urethral catheter, wound dressing, suturing); document in notes |
| Express written | Signed consent form after explanation | All operations, anaesthesia, procedures with significant risk, research, photography for publication |
| Specific | For a named procedure | The standard for surgery |
| General or blanket | "Any operation the surgeon thinks fit" | Not valid for major procedures; should not be relied on |
| Presumed (emergency necessity) | Treatment of an unconscious or incapable patient in an emergency | Only what is immediately necessary |

Written consent is required by hospital policy for surgery but is not, in itself, a legal requirement for validity in most common-law systems; oral consent can be valid. The written form is chiefly evidence. The answer "written documentation in all cases" is therefore wrong as a list of the essential elements of valid consent.`,
        },
        {
          title: 'What must be disclosed',
          content: `A good working list for any operation:

1. The diagnosis and its likely course without treatment.
2. The nature of the proposed procedure in plain language, including the incision, the anaesthesia and what the patient will wake up with (drains, stoma, catheter, cast, nasogastric tube).
3. The purpose and the expected benefit, including the probability of success.
4. Material risks: common risks even if minor (pain, wound infection, scarring) and serious risks even if rare (death, paralysis, loss of a limb, need for a stoma, nerve injury).
5. Reasonable alternatives, including non-operative treatment and doing nothing, with their own risks and benefits.
6. Who will perform the operation, including the involvement of trainees.
7. The expected recovery, length of stay, return to work and need for further procedures.
8. Costs, including likely extra costs if complications occur, implants, blood and ICU.
9. Any additional procedures that may become necessary during the operation, and whether the patient agrees to them in advance.
10. The patient's right to ask questions, to take time, to seek a second opinion and to refuse or withdraw.

Risk should be expressed in words and numbers where possible ("about 1 in 100 people"), using natural frequencies rather than relative percentages, and tailored to the patient's concerns. A pianist cares about digital nerve injury in a way a farmer may not; a farmer may care greatly about a long period off work.`,
        },
        {
          title: 'Standards of disclosure',
          content: `| Standard | Test | Leading authority |
| --- | --- | --- |
| Professional practice | What a responsible body of surgeons would disclose | Bolam (1957); Sidaway (1985) |
| Reasonable patient | What a reasonable person in the patient's position would want to know | Canterbury v Spence (1972) |
| Subjective (particular patient) | What this particular patient would want to know | Partly included in Montgomery |
| Montgomery (combined) | Material risk: a reasonable person in the patient's position would attach significance to it, or the doctor knows or should know this patient would | Montgomery (2015) |

Montgomery concerned a diabetic woman of small stature who was not told of the risk of shoulder dystocia (estimated at around 9–10% in diabetic mothers) because her obstetrician judged that she would then request a caesarean section. The baby suffered hypoxic brain injury. The UK Supreme Court held that the doctor must take reasonable care to ensure the patient is aware of any material risks and of reasonable alternatives. Materiality cannot be reduced to percentages: it depends on the nature of the risk, its effect on the patient's life, the importance of the benefits and the alternatives.

Nigerian courts have not yet given a definitive equivalent ruling, but the National Health Act's wording (benefits, risks, costs and consequences of each option, in a language the user understands) is clearly patient-centred. The safe and ethical practice in Nigeria is therefore to meet the Montgomery standard.`,
        },
        {
          title: 'Exceptions to full disclosure',
          content: `- **Waiver**: a capable patient may ask not to be told details. Respect this, but ensure he knows that information is available, explain the basic nature of the procedure and its most serious risk, and document the waiver. Do not assume a waiver from silence.
- **Therapeutic privilege**: the surgeon may withhold information only if disclosure itself would cause serious harm to the patient (not merely upset or a refusal). It is very narrow, must never be used to prevent a patient from making a choice the surgeon dislikes, and should be documented with the reasons and ideally discussed with a senior colleague.
- **Emergency**: where delay to obtain consent would endanger life or limb (discussed below).
- **Family request to withhold**: relatives may not instruct the surgeon to hide a diagnosis from a capable adult patient. Explore their concern, but the patient's right to know prevails if he wishes to know.`,
        },
      ],
    },
    {
      title: 'Decision-Making Capacity',
      content: `Every adult is **presumed to have capacity** unless shown otherwise. Capacity is **decision-specific** and **time-specific**: a patient may have capacity to consent to a wound dressing but not to a complex reconstructive operation, and may lack capacity during delirium but regain it the next day.

Nigeria has no comprehensive mental capacity statute equivalent to the English Mental Capacity Act 2005. The National Mental Health Act (passed in 2021 and signed into law in 2023, replacing the colonial Lunacy Act) concerns the care of people with mental disorder; it does not provide a general framework for surgical decisions on behalf of adults who lack capacity. Nigerian practitioners therefore commonly apply the common-law **functional test**, which the English Act codified and which is widely accepted as good practice.`,
      subsections: [
        {
          title: 'The functional test of capacity',
          content: `A person lacks capacity for a decision if, because of an impairment or disturbance in the functioning of the mind or brain, he is unable to:

1. Understand the information relevant to the decision.
2. Retain that information long enough to make the decision.
3. Use or weigh the information as part of the decision-making process.
4. Communicate the decision by any means (speech, writing, gestures, blinking).

Key rules accompany the test.

- An **unwise decision** does not, by itself, prove lack of capacity. A patient may refuse amputation for reasons the surgeon thinks foolish and still have capacity.
- All practicable steps must be taken to **help the patient decide** before concluding he cannot: an interpreter, a quieter environment, diagrams, treating pain or hypoglycaemia, waiting for sedation to wear off, involving a trusted relative to explain.
- Capacity is not determined by age, appearance, diagnosis, illiteracy or a psychiatric history alone.
- The more serious the decision, the more carefully capacity should be assessed and documented.`,
        },
        {
          title: 'Common causes of impaired capacity',
          content: `| Category | Examples in surgical patients |
| --- | --- |
| Acute and reversible | Delirium from sepsis, hypoxia, hypoglycaemia, electrolyte disturbance, alcohol withdrawal; head injury; shock |
| Drug-related | Opioids, benzodiazepines, premedication, recent anaesthesia |
| Chronic neurological | Dementia, advanced Parkinson disease, severe stroke with receptive aphasia |
| Psychiatric | Acute psychosis, severe depression affecting the weighing of information |
| Developmental | Severe intellectual disability |
| Situational | Overwhelming pain or fear (often treatable) |

Treat the reversible causes first wherever time allows. Never obtain consent for elective surgery from a patient who has just received opioid premedication.`,
        },
        {
          title: 'Adults who lack capacity',
          content: `When an adult lacks capacity and the decision cannot wait for recovery:

- Act in the patient's **best interests**, which include medical factors and the patient's known wishes, values and beliefs.
- Consult the family and those close to the patient to learn what the patient would have wanted (substituted judgement), but recognise that in Nigerian law relatives do not have an automatic legal power to consent for another adult. Their involvement is ethically important and is widely expected, but the legal basis for treatment is necessity and best interests.
- Respect a valid **advance refusal** made when the patient had capacity (for example, a Jehovah's Witness advance directive card refusing blood), provided it is applicable to the circumstances. Nigeria has no statute on advance decisions, but the reasoning in Okonkwo and the persuasive Canadian case Malette v Shulman (1990), in which a doctor who transfused an unconscious Witness carrying a signed card was held liable, support honouring a clear, valid refusal.
- Choose the **least restrictive** option that achieves the purpose.
- Document the assessment of capacity, the people consulted, and the reasoning.
- If there is serious disagreement, or the decision is grave and not urgent (for example, a major elective operation for a patient with severe intellectual disability), seek a second senior opinion, the hospital ethics committee, and if necessary a court.`,
        },
      ],
    },
    {
      title: 'The Consent Process in Practice',
      content: `Good consent is built from many small habits. The following step-by-step process is suitable for an elective operation in a teaching hospital.

1. Begin early. The main discussion should happen in clinic or on the ward, ideally days before surgery, not on the morning of operation.
2. The person who obtains consent should be the operating surgeon or someone with sufficient knowledge of the procedure, its risks and alternatives to answer questions. Delegation to a house officer who has never seen the operation is poor practice.
3. Prepare: confirm the diagnosis, the planned procedure, its side and site, and the patient's relevant comorbidities and personal circumstances.
4. Choose the setting: privacy, adequate time, the patient seated and dressed, an interpreter if needed, and family present only if the patient wishes.
5. Find out what the patient already knows and what matters most to him (ideas, concerns, expectations).
6. Explain the diagnosis and options, including no treatment, in plain language, using diagrams or models.
7. Discuss material risks and benefits for each option, in numbers and words.
8. Discuss costs and logistics honestly.
9. Check understanding using **teach-back** ("So that I am sure I explained it well, tell me in your own words what the operation will involve").
10. Invite questions and offer time to reflect; give written information if available.
11. Record the decision, the information given and the patient's questions in the notes; complete the consent form.
12. Confirm consent on the day of surgery: ask whether anything has changed and whether the patient still wishes to proceed. Mark the site.
13. Confirm again at the WHO Surgical Safety Checklist sign-in that consent is present and matches the planned procedure and side.`,
      subsections: [
        {
          title: 'Language, literacy and interpreters',
          content: `Many patients at UNTH are most comfortable in Igbo, and others in Hausa, Yoruba, Pidgin or another language. Consent obtained in English from a patient who has limited English is not informed.

- Use a trained interpreter or a bilingual health worker when possible; family interpreters may filter or soften information, and children should not interpret for parents.
- For a patient who cannot read, read the form aloud, explain it, and take a thumbprint witnessed by an independent person who confirms that the explanation was given.
- Avoid euphemism. "We will remove the growth" may not convey that the leg will be amputated or that the breast will be removed.
- Use pictures, models and drawings; draw the incision and the stoma site.`,
        },
        {
          title: 'Documentation and the consent form',
          content: `A well-completed consent form shows:

- The patient's name, hospital number and the date.
- The procedure written in full, in words a lay person can understand, with the side written out in full ("right", not "R") and no abbreviations.
- The intended benefits and the material risks discussed, including those specific to this patient.
- Any additional procedures agreed to in advance, and any procedures the patient specifically refuses.
- Whether blood products may be given.
- For amputation or excision of a body part, the patient's wishes about disposal of the tissue (many families wish to bury an amputated limb), and consent for histology.
- The type of anaesthesia (consent for anaesthesia is usually taken separately by the anaesthetist).
- The name and grade of the clinician obtaining consent, and the interpreter or witness if used.
- The patient's signature or thumbprint.

Write a contemporaneous note of the discussion in the case file. In litigation the note of what was said carries more weight than a generic list of risks printed on a form.`,
        },
        {
          title: 'Extension of the procedure',
          content: `Unexpected findings in theatre test the limits of consent.

| Situation | Recommended action |
| --- | --- |
| Finding poses an immediate threat to life or limb (uncontrolled bleeding, unexpected perforation) | Proceed with what is immediately necessary under the doctrine of necessity; explain afterwards |
| Possibility was discussed and agreed before surgery | Proceed as agreed |
| Possibility was discussed and specifically refused | Do not proceed; respect the refusal |
| Non-urgent finding not discussed (for example an incidental ovarian cyst or a suspicious lymph node) | Do the minimum necessary, close, and discuss with the patient before any further surgery |
| Finding changes the whole plan (unresectable tumour found at laparotomy) | Biopsy, palliate if needed and safe, close; discuss and plan with the patient afterwards |

The guiding principle is that convenience to the surgeon or the patient (avoiding a second anaesthetic) does not on its own justify a major unconsented procedure, especially one that removes an organ or affects fertility. Anticipate likely extensions during the consent discussion: a patient having a laparotomy for presumed appendiceal abscess should be told about the possibility of right hemicolectomy, and a patient having exploration of a hand wound should be told about nerve or tendon repair.`,
        },
        {
          title: 'Consent for photography and teaching',
          content: `Clinical photographs are part of the medical record and are increasingly taken on personal mobile phones. Patients must be told why the photograph is taken and who will see it. Separate, specific written consent is needed before images are used for teaching outside the clinical team, for publication or for social media; facial images and genital images require particular care. Store images securely, not in personal messaging groups, in keeping with the duty of confidentiality and the Nigeria Data Protection Act 2023.

Intimate examinations performed by students under anaesthesia require the patient's specific prior consent. A patient who agrees to an operation has not thereby agreed to be examined by learners while unconscious.`,
        },
      ],
    },
    {
      title: 'Emergencies and Refusal of Treatment',
      content: `Emergency surgery compresses the time for consent but does not abolish the duty.`,
      subsections: [
        {
          title: 'The patient who can consent in an emergency',
          content: `Many emergency patients have capacity despite pain and fear. Take a shortened but genuine consent: the diagnosis, the operation, the most serious risks, the consequence of not operating, and whether a stoma, amputation or blood transfusion may be needed. Treat pain first, because analgesia improves rather than impairs the ability to decide. Document the urgency and the content of the discussion.`,
        },
        {
          title: 'Emergency treatment without consent',
          content: `When a patient lacks capacity (unconscious, shocked, delirious) and treatment cannot wait without risk to life or of serious deterioration, the surgeon may proceed under the **doctrine of necessity** (sometimes described as presumed or implied consent).

- The treatment must be **immediately necessary** to save life or prevent serious harm.
- It must be limited to what is necessary until the patient regains capacity; non-urgent procedures wait.
- It must not contradict a known, valid advance refusal.
- Relatives should be informed and involved if they are available, but treatment must not be delayed while searching for them, and their signature is not legally required for an adult.
- Document the clinical findings, the urgency, the lack of capacity, the attempts to contact family and the senior surgeon's decision. A second consultant's concurrence is good practice where time permits.

The National Health Act forbids refusing emergency medical treatment for any reason, and the Compulsory Treatment and Care for Victims of Gunshots Act 2017 forbids withholding treatment from gunshot victims pending a police report. Demanding a deposit before resuscitating a dying patient is therefore both unethical and unlawful.`,
        },
        {
          title: 'Refusal by a capable adult',
          content: `A capable adult may refuse any treatment, even if refusal will lead to death, for reasons that are rational, irrational or unknown. Respecting refusal is part of respecting the person.

A practical approach to refusal:

1. Confirm capacity carefully and document it; an unusual decision is a prompt to check capacity, not proof of incapacity.
2. Explore the reasons: fear, cost, misinformation, a previous bad experience, religious belief, a wish to consult family or a traditional healer. Many refusals are really requests for time, money or reassurance.
3. Correct misunderstandings and address fears; offer a second opinion and a senior colleague's review.
4. Offer acceptable alternatives (for example, bloodless surgical strategies, staged surgery or a less radical option).
5. Make clear that the patient may change his mind at any time and will not be abandoned.
6. Continue all other care the patient accepts, including analgesia and palliation.
7. Document the discussion fully; some units ask the patient to sign a refusal form (against medical advice), which is useful evidence but not a substitute for the note.`,
        },
        {
          title: 'Jehovah’s Witness patients',
          content: `Jehovah's Witnesses generally refuse transfusion of whole blood, red cells, white cells, platelets and plasma, on religious grounds. Many individual Witnesses accept certain fractions (such as albumin, clotting factor concentrates or immunoglobulins) and some techniques (such as cell salvage in a continuous circuit), but this is a matter of individual conscience and must be asked about specifically, item by item.

- In a capable adult, an informed refusal must be respected; this is the clear message of MDPDT v Okonkwo in Nigeria.
- Discuss early and privately, without relatives or elders present, to ensure the choice is the patient's own.
- Optimise preoperatively: treat anaemia with oral or intravenous iron, folate and, where available, erythropoiesis-stimulating agents; stop anticoagulants and antiplatelet drugs where safe.
- Intraoperatively: meticulous haemostasis, staged procedures, tourniquets in limb surgery, tranexamic acid, cell salvage if acceptable, minimal blood sampling, and an experienced surgeon and anaesthetist.
- A surgeon who cannot in conscience operate under these conditions in an elective case should refer the patient to a colleague who can; this is not permissible as a reason to abandon an emergency.
- Children of Jehovah's Witness parents are different: where transfusion is necessary to prevent death or serious harm, and parents refuse, the surgeon should seek urgent legal authority (a court order) where time allows, and in a true emergency act to save life in the child's best interests. Every effort to use blood-sparing strategies should still be made.`,
        },
      ],
    },
    {
      title: 'Special Groups: Children, Pregnancy and the Elderly',
      content: `Some patients need particular safeguards because their autonomy is still developing, because another life is involved, or because frailty and cognitive decline complicate decisions.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `The Child's Rights Act 2003 defines a child as a person under 18 years and makes the best interests of the child the primary consideration in every action concerning the child. Nigerian law does not clearly set a lower statutory age of medical consent, so the usual practice is that parents or legal guardians consent for those under 18.

| Situation | Usual approach |
| --- | --- |
| Infant or young child | Parent or guardian consents; act in the child's best interests |
| School-age child | Parental consent plus the child's assent; explain in age-appropriate language |
| Mature adolescent | Involve fully; the concept of Gillick competence (English law) is persuasive but not settled in Nigeria; seek both the adolescent's agreement and parental consent for surgery |
| Emancipated or married minor | Legal position uncertain; involve senior colleagues and seek advice if in doubt |
| Parents refuse life-saving treatment | Seek a court order where time allows; in an emergency, treat to save life |
| Parents disagree with each other | Seek consensus; involve senior clinicians, ethics committee or court |
| Child in the care of someone other than the parent | Establish who holds parental responsibility before elective surgery |

Assent matters: a child who has been prepared and listened to copes better with surgery. A child's refusal of non-urgent surgery should normally lead to delay and further discussion rather than forcible treatment. Be alert to non-accidental injury and to harmful practices; the welfare of the child overrides parental confidentiality.`,
        },
        {
          title: 'Pregnancy',
          content: `A pregnant woman with capacity has the same right to consent to or refuse treatment as any other adult, including treatment intended to benefit the fetus such as caesarean section. The fetus has no separate legal personality in English common law until birth, and in practice Nigerian surgeons should not override a capable woman's refusal.

- Disclose risks to both mother and fetus: anaesthetic and drug effects, radiation from imaging, risk of preterm labour after abdominal surgery.
- Involve the obstetric team in any non-obstetric surgery during pregnancy (appendicectomy, cholecystectomy, trauma).
- Never delay a necessary operation (for example, for appendicitis) merely because the patient is pregnant; untreated surgical disease is usually more dangerous to the fetus than the operation.
- The woman, not her husband or mother-in-law, gives consent. Consent for sterilisation (tubal ligation) must be given by the woman herself, separately and specifically, never as an afterthought during caesarean section without prior discussion.`,
        },
        {
          title: 'The elderly and frail patient',
          content: `Older patients are at higher risk of postoperative delirium, functional decline and death, and the benefits of surgery may be smaller and slower to arrive.

- Presume capacity; age alone is not a reason to talk to the children instead of the patient.
- Screen for cognitive impairment and frailty before major elective surgery; a frailty assessment informs prognosis and the consent discussion.
- Discuss outcomes that matter to older people: independence, return home, cognition, time in hospital, rather than only survival.
- Consider and discuss the non-operative option honestly, including palliative care.
- Establish wishes about resuscitation, ICU admission and the limits of treatment before high-risk surgery.
- Beware **ageism** (denying beneficial surgery because of age) as much as **overtreatment** (operating on a dying patient because surgery is possible).`,
        },
        {
          title: 'Other vulnerable patients',
          content: `- **Prisoners and detainees**: entitled to the same standard of consent and confidentiality; handcuffing during examination should be minimised, and security staff should not overhear unless essential.
- **Patients with psychiatric illness**: mental illness does not by itself remove capacity for surgical decisions; assess the specific decision.
- **Survivors of sexual violence and torture**: examinations and photographs need careful, specific consent and a chaperone.
- **Students, junior staff and colleagues as patients**: avoid both favouritism and pressure to accept treatment.`,
        },
      ],
    },
    {
      title: 'Confidentiality, Truth-Telling and Bad News',
      content: `Patients disclose intimate information and expose their bodies on the understanding that it will remain private. Confidentiality is an ancient duty (it appears in the Hippocratic Oath), a constitutional right (privacy under section 37), a statutory duty (National Health Act) and a professional duty (MDCN Code).`,
      subsections: [
        {
          title: 'Limits of confidentiality',
          content: `Confidentiality is strong but not absolute.

| Ground for disclosure | Example |
| --- | --- |
| Patient's consent | Sharing information with relatives at the patient's request |
| Sharing within the treating team | Handover, referrals, multidisciplinary meetings (on a need-to-know basis) |
| Legal requirement | Court order; statutory notification of certain diseases |
| Serious risk to others | A patient with a condition posing a serious risk to an identifiable person, after attempts to persuade him to disclose |
| Child protection | Suspected abuse |
| Public interest | Rare, serious cases; take senior and legal advice |

Common breaches in daily practice include discussing patients in lifts and corridors, sharing photographs or case details in WhatsApp groups, leaving case notes on open benches, telling relatives the diagnosis without the patient's permission, and disclosing HIV status to employers or family. Each is avoidable.`,
        },
        {
          title: 'Truth-telling and the diagnosis of cancer',
          content: `There is a strong cultural tradition in parts of Nigeria of shielding a patient, particularly an elderly one, from a diagnosis of cancer, often at the family's insistence. The patient-centred position is that a capable adult has a right to know his diagnosis if he wishes, and that collusion with the family undermines trust and prevents the patient from making decisions about treatment, finances and family matters.

A useful approach is to ask the patient early, before results are back, how he would like to receive information and whom he would like present. If the family asks for non-disclosure, explore their fears, explain that you will not force information on the patient, but that you will not lie if the patient asks directly.`,
        },
        {
          title: 'Preoperative HIV and hepatitis testing',
          content: `"Retroviral screening" is often ordered routinely before surgery in Nigerian hospitals. Testing for HIV, hepatitis B and hepatitis C is a medical intervention like any other, and the results are highly sensitive.

- Explain why the test is being done and obtain the patient's consent; testing without the patient's knowledge is unethical. Nigeria's HIV and AIDS (Anti-Discrimination) Act 2014 protects people living with HIV from discrimination, including in access to health services.
- A positive result must never be a reason to refuse or delay indicated surgery. **Standard (universal) precautions** protect staff from every patient, because many infected patients are undiagnosed and a negative test may be falsely reassuring in the window period.
- Give the result with pre-test and post-test counselling, and link the patient to treatment.
- Disclose status only to those who need it for care. Do not mark notes, beds or theatre lists in ways that reveal it to others.
- After a needlestick injury, testing the source patient still requires his consent where he has capacity; the exposed worker should start post-exposure prophylaxis promptly according to the hospital protocol and not wait for the source result.`,
        },
        {
          title: 'Breaking bad news: the SPIKES protocol',
          content: `The SPIKES protocol (Baile and colleagues, 2000) is widely taught.

| Step | Content |
| --- | --- |
| S: Setting | Private room, sit down, phone silenced, tissues, the people the patient wants present |
| P: Perception | Find out what the patient already understands |
| I: Invitation | Ask how much the patient wants to know |
| K: Knowledge | Give a warning shot, then the news in small chunks, without jargon |
| E: Emotions | Acknowledge and respond with empathy; allow silence |
| S: Strategy and summary | Agree a plan, check understanding, arrange follow-up |

For the surgical patient, bad news may be the histology of a resected specimen, an unresectable tumour found at laparotomy, a complication, or the need for amputation. The same structure applies.`,
        },
      ],
    },
    {
      title: 'Surgical Error, Disclosure and Candour',
      content: `Every surgeon who operates long enough will cause harm through error. Ethical practice depends on what happens next. The duty of **candour** is the duty to be open and honest with patients when something goes wrong with their care that causes, or could cause, harm.

Errors can be classified to guide learning rather than blame.

| Category | Example |
| --- | --- |
| Error of commission | Wrong-site surgery, bile duct injury from misidentification |
| Error of omission | Failure to give VTE prophylaxis; missed injury at trauma laparotomy |
| Never event | Wrong-site or wrong-patient surgery; retained swab or instrument; wrong blood transfusion |
| Complication without error | Anastomotic leak after a technically sound anastomosis |
| Near miss | Wrong side marked but detected at time-out |
| System error | No blood available because the blood bank was closed |`,
      subsections: [
        {
          title: 'Why disclose',
          content: `- Honesty is owed to the patient as a matter of respect and justice; he may need further treatment and may be entitled to compensation.
- Concealment destroys trust, and discovery of a cover-up is a frequent trigger for litigation and disciplinary action.
- Professional regulators expect openness, and concealment or falsification of records is itself serious misconduct.
- Disclosure allows learning, system improvement and prevention of recurrence.
- An apology is not an admission of legal liability; saying "I am sorry this has happened" is humane and expected.`,
        },
        {
          title: 'How to disclose an error',
          content: `1. Attend first to the patient's immediate clinical needs and safety.
2. Inform the consultant in charge; the disclosure should normally be led by a senior surgeon, accompanied by the doctor involved where appropriate.
3. Plan the meeting: private setting, the patient's chosen supporters, a nurse present, adequate time.
4. Explain what happened factually, without speculation and without blaming colleagues.
5. Apologise sincerely.
6. Explain the consequences for the patient and the plan to put things right, including further treatment.
7. Explain what will be done to find out why it happened and prevent it recurring, and offer to share the findings.
8. Answer questions; offer a named contact and a follow-up meeting.
9. Document the conversation in the notes; complete an incident report through the hospital's reporting system.
10. Never alter existing records; add dated, signed late entries if needed.`,
        },
        {
          title: 'The second victim and the impaired colleague',
          content: `Surgeons involved in serious errors often experience guilt, anxiety, insomnia and loss of confidence, sometimes called the **second victim** phenomenon. Departments should provide debriefing and support rather than humiliation; morbidity and mortality meetings should be structured to learn, not to shame.

When a colleague's performance or health (for example, alcohol misuse, illness or burnout) puts patients at risk, there is an ethical duty to act: speak to the colleague if safe, then raise the concern with the head of department or medical director. Protecting patients takes priority over loyalty to a colleague, but the colleague also deserves fairness and help.`,
        },
      ],
    },
    {
      title: 'Innovation, Research and Surgical Training',
      content: `Surgical progress depends on innovation, and surgical competence depends on training on real patients. Both carry ethical risks because the patient may bear extra risk for the benefit of others.`,
      subsections: [
        {
          title: 'Innovation versus research',
          content: `| Feature | Standard practice | Innovation | Research |
| --- | --- | --- | --- |
| Purpose | Benefit the individual | Benefit the individual by a new or modified method | Generate generalisable knowledge |
| Evidence base | Established | Limited | Under test |
| Protocol | Not required | Desirable; departmental approval | Required |
| Ethics committee approval | Not required | Advisable, especially for substantial innovations | Mandatory |
| Consent | Standard | Enhanced: novelty, uncertainty, surgeon's experience, alternatives | Research consent; freedom to withdraw without penalty |

Unlike new drugs, new operations do not need regulatory licensing, so surgical innovations can spread without evaluation. The **IDEAL framework** (Idea, Development, Exploration, Assessment, Long-term study), proposed by McCulloch and colleagues in 2009, describes the stages by which a surgical innovation should be evaluated, culminating in randomised trials and registries.

For an innovative procedure, the patient must be told that it is new or modified, how many times the surgeon has done it, what is known and unknown about its outcomes, and what the established alternatives are. The surgeon's enthusiasm, career interests and any commercial links must be declared.`,
        },
        {
          title: 'Research ethics in Nigeria',
          content: `In Nigeria, research involving human participants requires approval from an accredited Health Research Ethics Committee (HREC) under the National Code of Health Research Ethics, overseen by the National Health Research Ethics Committee. UNTH has its own institutional HREC.

- Participants must give informed consent, free of coercion; payment should compensate for time and costs without being an undue inducement.
- Patients must not believe that refusing to join a study will affect their care.
- Particular care is needed with vulnerable participants: children, prisoners, the very poor, and patients who are dependent on the researcher for treatment.
- Retrospective case-note audits and service evaluations still need appropriate institutional approval and must protect confidentiality.
- Falsification, fabrication and plagiarism are research misconduct and are career-ending.`,
        },
        {
          title: 'Ethics of surgical training',
          content: `Patients in teaching hospitals are cared for by trainees, and society accepts this as necessary for the next generation of surgeons. The ethical conditions are:

- **Transparency**: patients should know they are in a teaching hospital and that trainees will be involved; they may ask who will operate.
- **Supervision**: the level of supervision must match the trainee's competence and the complexity of the case. The consultant remains responsible.
- **Graduated responsibility**: trainees progress through observation, assisting, operating under direct supervision, and then operating with the trainer available.
- **Outcome equivalence**: trainee involvement should not materially worsen the patient's outcome.
- **Ghost surgery** (a different surgeon from the one the patient agreed to, without the patient's knowledge) is unethical, particularly in private practice where a patient has specifically chosen and paid for a named surgeon.
- Practising procedures on the newly dead, or intimate examinations under anaesthesia, require specific consent.

Simulation, cadaveric dissection and skills laboratories reduce the burden of learning on patients and should be used wherever available.`,
        },
      ],
    },
    {
      title: 'Justice and Practice in Resource-Limited Settings',
      content: `Ethical principles are universal, but their application in a Nigerian teaching hospital must take account of scarcity: of ICU beds, theatre time, blood, implants, anaesthetists and money. Scarcity does not suspend ethics; it makes fair process more important.`,
      subsections: [
        {
          title: 'Financial consent and catastrophic expenditure',
          content: `Most Nigerian patients pay for surgery out of pocket, and the National Health Insurance Authority scheme covers only a minority of the population. A major operation can push a family into catastrophic expenditure: selling land, withdrawing children from school, borrowing at high interest.

- Discuss costs as part of the consent process, as the National Health Act requires, including the likely cost of complications.
- Offer cheaper effective alternatives where they exist (for example, a split-thickness skin graft rather than an expensive dressing system, or plate versus nail depending on availability), and be honest when the cheaper option is clinically inferior.
- Do not withhold emergency treatment for lack of a deposit.
- Do not use the patient's inability to pay as a reason for disrespect, delay in information, or exclusion from decisions.
- The practice of detaining patients (or corpses) in hospital until bills are paid has been widely criticised as a violation of liberty and dignity; surgeons should advocate for social welfare and exemption mechanisms instead.`,
        },
        {
          title: 'Allocating theatre, ICU beds and blood',
          content: `Prioritisation should be explicit, based on clinical need, urgency and likelihood of benefit, and applied consistently.

| Priority category (after NCEPOD) | Example | Timing |
| --- | --- | --- |
| Immediate (life-saving) | Ruptured spleen with shock, airway compromise | Within minutes |
| Urgent | Perforated viscus, compartment syndrome, open fracture | Within hours |
| Expedited | Malignancy, stable closed fracture | Within days |
| Elective | Hernia, scar revision, lipoma | Planned |

Unfair practices to avoid include queue-jumping for relatives, friends, VIPs or patients able to pay privately; reserving beds or theatre time for private patients at the expense of more urgent public patients; and decisions based on tribe, religion or political influence. When ICU beds are full, decisions about admission should be made by senior clinicians using clinical criteria, documented, and reviewed.`,
        },
        {
          title: 'Doing the best possible with what is available',
          content: `The surgeon in a resource-limited setting often faces the choice between a less-than-ideal operation now and an ideal operation that will never happen. Ethical reasoning here includes:

- **Honest disclosure** of the limitation: if the CT scan, frozen section or ICU bed is unavailable, the patient should know this and how it affects risk.
- **Comparison with the realistic alternative**, not with care in a high-income centre.
- **Referral** when a centre with the necessary resources is genuinely accessible and the patient can bear the cost and travel.
- **Avoiding harm from inadequate resources**: not starting a complex reconstruction without the ability to monitor a free flap, or a major resection without blood.
- **Medical tourism and private practice**: dual practice must not divert public patients, equipment or consumables to private clinics.
- **Task-sharing**: delegating care to other cadres can be ethical with training and supervision, but responsibility remains with the supervising surgeon.`,
        },
        {
          title: 'Traditional medicine and late presentation',
          content: `Patients frequently present after treatment by traditional bonesetters, herbalists or faith healers, with complications such as limb gangrene from tight splints, fungating tumours after excision by unqualified practitioners, or burns from scarification. Respect for the patient includes avoiding ridicule of his beliefs, while giving honest information about outcomes. Shaming the patient drives future patients away from hospital. Collaboration with community leaders, religious bodies and traditional practitioners to encourage early referral is an ethical as well as a public health task.`,
        },
      ],
    },
    {
      title: 'End-of-Life Decisions in Surgical Patients',
      content: `Surgeons care for many dying patients: the elderly patient with a ruptured aneurysm, the patient with advanced malignant bowel obstruction, the trauma patient with unsurvivable head injury, the patient with multiorgan failure after a complicated laparotomy. The key concepts are proportionality, futility and the goals of care.`,
      subsections: [
        {
          title: 'Key concepts',
          content: `| Concept | Meaning |
| --- | --- |
| Futility | An intervention that cannot achieve its physiological goal, or cannot achieve any outcome the patient would value |
| Proportionality | Benefits must be proportionate to burdens for the patient |
| Withholding versus withdrawing | Ethically equivalent; it is not more wrong to stop a treatment that is not working than not to start it |
| Do not attempt cardiopulmonary resuscitation (DNACPR) | A decision that CPR will not be attempted; it does not mean "do not treat" |
| Palliative care | Active total care aimed at quality of life, symptom control and support for patient and family |
| Euthanasia and assisted suicide | Deliberate ending of life at the patient's request; unlawful in Nigeria |

A treatment-limiting decision should never mean abandoning the patient. Analgesia, antiemetics, mouth care, nursing, spiritual support and the presence of family continue and often intensify.`,
        },
        {
          title: 'Goals-of-care conversations',
          content: `A practical sequence for the high-risk surgical patient or the patient deteriorating after surgery:

1. Prepare: review the case, the prognosis and the realistic options with the team.
2. Meet the patient (if capable) and the family in a private place, with a nurse present.
3. Find out what they understand and what they are hoping for.
4. Explain the medical situation honestly, including that the patient is dying if that is the case.
5. Ask what matters most to the patient: being at home, being free of pain, seeing a relative, religious rites.
6. Recommend a plan that serves those goals, rather than offering a menu of interventions.
7. Address requests to "do everything" by exploring what "everything" means to the family; often it means "do not abandon him".
8. Agree on resuscitation status, ICU admission and the limits of further surgery; document clearly and communicate to all staff.
9. Revisit decisions as the situation changes.

The surgeon is not obliged to offer an operation that is futile. When the family insists, a second senior opinion and, if needed, the hospital ethics committee can help; the aim is agreement, not a battle.`,
        },
        {
          title: 'Perioperative DNACPR orders',
          content: `A patient with a DNACPR decision may still benefit from palliative surgery (for example, a defunctioning stoma for obstruction or fixation of a pathological fracture for pain). Automatic suspension of DNACPR in theatre is not appropriate; instead, the surgeon and anaesthetist should undertake "required reconsideration" with the patient: discuss which interventions (intubation, vasopressors, defibrillation, chest compression) are acceptable during anaesthesia, since some events in theatre are readily reversible. Document the agreed plan before surgery.`,
        },
        {
          title: 'Organ donation and brain death',
          content: `Deceased organ donation programmes are limited in Nigeria, and the National Health Act regulates organ transplantation, including requirements for consent and a prohibition on the sale of organs. Where living donation (for example, kidney donation) is considered, the donor must give fully informed, voluntary consent without payment or coercion, and the donor's interests must be independently represented. Diagnosis of death by neurological criteria should follow established clinical criteria by experienced clinicians, independent of any transplant team.`,
        },
      ],
    },
    {
      title: 'Professionalism and Conflicts of Interest',
      content: `Professionalism is the set of values, behaviours and relationships that underpins the trust the public has in doctors. For the surgeon it includes honesty, competence, respect, accountability and putting the patient's interests first.`,
      subsections: [
        {
          title: 'Conflicts of interest',
          content: `| Conflict | Example | Safeguard |
| --- | --- | --- |
| Financial (private practice) | Advising surgery in a private clinic that the patient could obtain in the public hospital | Disclose; offer both options honestly |
| Industry relationships | Using a particular implant because of gifts, sponsorship or payment | Declare; select implants on evidence and cost to patient |
| Referral incentives | Fees for referring patients to a laboratory or imaging centre ("kickbacks") | Refuse; refer on quality and cost |
| Academic | Recruiting patients to a study for publication targets | Ethics committee oversight; voluntary consent |
| Personal | Operating on family members or friends | Usually avoid except in emergencies |

A conflict of interest is a situation, not a wrongdoing; the wrong lies in failing to declare and manage it.`,
        },
        {
          title: 'Relationships, advertising and social media',
          content: `- Sexual or improper emotional relationships with patients are serious misconduct.
- Chaperones should be offered for intimate examinations, irrespective of the sex of the examiner and patient.
- Advertising must be factual and not exaggerate results; before-and-after images require specific consent.
- On social media, never post identifiable patient information or images; be aware that "anonymous" case descriptions can often be recognised in a small community.
- Respect colleagues: criticism of another doctor's care should be factual, made through proper channels and not in front of the patient in a way that undermines trust without benefit.
- Conscientious objection (for example, to termination of pregnancy) is acceptable for non-emergency care if the patient is referred without obstruction, but not in an emergency.`,
        },
        {
          title: 'Industrial action and patient care',
          content: `Strikes by doctors and other health workers are recurrent in the Nigerian public sector. The right to protest working conditions is recognised, but the ethical duty to patients does not lapse. At a minimum, patients already under care must not be abandoned, emergency services should be maintained, and handover arrangements must be made. Residents should discuss these duties openly with their trainers and associations.`,
        },
      ],
    },
    {
      title: 'A Framework for Ethical Dilemmas and the Viva',
      content: `Examiners are not looking for a "correct" answer to an open dilemma; they want a structured, balanced and legally informed approach. The following framework works at the bedside and in the viva.

1. Clarify the facts: clinical diagnosis, prognosis, options, urgency. Many dilemmas dissolve when the facts are clear.
2. Identify the decision-maker: does the patient have capacity for this decision? If not, who should be involved and on what legal basis?
3. Establish the patient's wishes and values, current or previously expressed.
4. Identify the principles in tension (for example, autonomy versus beneficence) and name them.
5. Consider the law and professional guidance: National Health Act, MDCN Code, relevant cases (Okonkwo, Montgomery, Gillick).
6. Consider the context: family, culture, religion, resources, costs and the interests of others.
7. Generate options, including compromise options and time-limited trials of treatment.
8. Seek help: senior colleagues, a second opinion, the hospital ethics committee, legal advice, chaplaincy.
9. Decide, act, and communicate the decision to the patient, family and team.
10. Document the reasoning, not just the decision.
11. Review and reflect: was this the right outcome, and what could be done better next time?`,
      subsections: [
        {
          title: 'Worked example: refusal of amputation',
          content: `A 45-year-old diabetic trader has wet gangrene of the right foot with ascending cellulitis and early sepsis. He refuses below-knee amputation, saying a man without a leg cannot feed his family.

- Facts: life-threatening sepsis; amputation is the only realistic source control; delay increases the level of amputation and the risk of death.
- Capacity: he is alert and oriented; sepsis may be clouding judgement, so resuscitate and reassess; he can repeat the information and explain his reasoning.
- Values: livelihood, masculinity, fear of dependency.
- Principles: autonomy versus beneficence; non-maleficence (death or a higher amputation if he refuses).
- Options: explain prosthetic rehabilitation and the experience of other amputees (peer support helps), involve family at his request, offer a guillotine amputation to control sepsis with later definitive revision, and offer a second opinion.
- If he still refuses with capacity: respect the refusal, continue antibiotics, debridement if accepted, analgesia and nursing, keep the door open, and document fully.

This example shows the pattern examiners reward: not overriding, not abandoning, but persistent, respectful persuasion with clear documentation.`,
        },
        {
          title: 'Role of the hospital ethics committee',
          content: `Clinical ethics committees (distinct from research ethics committees) advise on difficult individual cases, develop policies (for example, on DNACPR, consent and Jehovah's Witness patients), and educate staff. They do not take decisions away from clinicians or courts, but they bring a multidisciplinary, impartial perspective and help protect patients, families and clinicians when decisions are contested. Where no clinical ethics committee exists, a meeting of senior clinicians from different specialties, with nursing and legal input, serves a similar purpose.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Operating without valid consent is a battery even if the operation is skilful and successful; consent is what makes a surgical wound lawful.`,
    `Valid consent requires capacity, voluntariness, adequate disclosure, understanding and authorisation; the signed form is evidence, not consent itself.`,
    `Disclose material risks: those a reasonable person in the patient's position would consider significant, or those the surgeon knows this patient would (Montgomery 2015).`,
    `The National Health Act 2014 requires disclosure of benefits, risks, costs and consequences of each option, in a language the patient understands, and forbids refusal of emergency treatment.`,
    `Capacity is presumed, decision-specific and time-specific; an unwise decision is not proof of incapacity.`,
    `In an emergency, an incapable adult may be treated under the doctrine of necessity, limited to what is immediately needed and respecting any valid advance refusal.`,
    `A capable adult may refuse any treatment, including life-saving blood; the Nigerian Supreme Court upheld this in MDPDT v Okonkwo (2001).`,
    `Children under 18 are usually consented for by parents, with the child's assent; where parents refuse life-saving treatment, seek a court order or act in an emergency in the child's best interests.`,
    `Relatives in Nigeria have no automatic legal power to consent for another adult, but they should be involved to learn the patient's wishes.`,
    `Disclose errors honestly, apologise, explain and correct; an apology is not an admission of legal liability, and concealment is misconduct.`,
    `Surgical innovation requires enhanced consent and evaluation (IDEAL framework); research requires HREC approval and voluntary consent.`,
    `Withholding and withdrawing futile treatment are ethically equivalent; a DNACPR decision does not mean withdrawal of care.`,
  ],

  examTips: [
    `In the viva, structure every ethics answer: facts, capacity, patient's wishes, principles in tension, law and guidance, options, help sought, decision, documentation.`,
    `Quote Nigerian sources first (National Health Act 2014, MDCN Code of Medical Ethics, MDPDT v Okonkwo), then persuasive foreign cases (Montgomery, Bolam, Gillick).`,
    `Know the four limbs of the functional test of capacity (understand, retain, use or weigh, communicate) and say that unwise decisions do not prove incapacity.`,
    `When asked about Jehovah's Witnesses, distinguish the capable adult (respect refusal) from the child (court order or emergency treatment in best interests).`,
    `For "unexpected finding in theatre" questions, separate life-threatening findings (proceed as necessary) from non-urgent ones (do the minimum and discuss later).`,
    `Never say "the relatives signed the consent" for a capable adult; examiners treat this as a red flag.`,
    `When discussing disclosure of error, mention the incident report, apology, the plan for correction and the duty never to alter records.`,
  ],

  clinicalPearls: [
    `Treat pain before taking emergency consent: good analgesia restores, rather than removes, a frightened patient's ability to decide.`,
    `Write the side and the procedure in full words on the consent form ("right below-knee amputation"), never "R BKA".`,
    `Use teach-back: if the patient cannot explain the operation in his own words, he has not yet given informed consent.`,
    `Anticipate the likely extension: consent for stoma, hemicolectomy, nerve repair or blood when there is a realistic chance they will be needed.`,
    `Many refusals are really about cost, fear or a wish to consult family; ask "what worries you most?" before concluding the patient has refused.`,
    `Talk privately with Jehovah's Witness patients about which blood fractions and techniques they accept; the answer varies between individuals.`,
    `When the family says "do everything", ask what everything means to them; it often means "do not abandon him".`,
    `An immediate, honest explanation of a complication prevents far more complaints than the complication itself causes.`,
  ],

  commonMistakes: [
    `Delegating consent to the most junior doctor on the morning of surgery, after premedication, with no knowledge of the operation.`,
    `Accepting a relative's signature as consent for a capable adult, or seeking the husband's consent for a capable woman's operation.`,
    `Treating an unusual or unwise refusal as proof that the patient lacks capacity.`,
    `Listing only rare catastrophic risks and omitting common outcomes such as scarring, stiffness, recurrence, stoma or long recovery.`,
    `Omitting costs and the non-operative alternative from the discussion.`,
    `Using therapeutic privilege to avoid telling a patient something he might use to decline surgery.`,
    `Performing an unconsented non-urgent procedure (such as removing an incidental ovary) because "it saves a second anaesthetic".`,
    `Demanding a deposit before resuscitating an emergency patient, contrary to the National Health Act.`,
    `Sharing identifiable patient photographs in personal social media or messaging groups.`,
  ],

  references: [
    `Beauchamp TL, Childress JF. Principles of Biomedical Ethics. 8th ed. New York: Oxford University Press; 2019.`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria. Abuja: MDCN; 2008 edition.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Official Gazette, Lagos.`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206, Supreme Court of Nigeria.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `General Medical Council. Decision making and consent. London: GMC; 2020.`,
    `Royal College of Surgeons of England. Consent: Supported Decision-Making. A Good Practice Guide. London: RCS; 2016.`,
    `World Medical Association. Declaration of Helsinki: ethical principles for medical research involving human subjects. JAMA. 2013;310(20):2191–2194.`,
    `McCulloch P, Altman DG, Campbell WB, et al. No surgical innovation without evaluation: the IDEAL recommendations. Lancet. 2009;374(9695):1105–1112.`,
    `Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news: application to the patient with cancer. Oncologist. 2000;5(4):302–311.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Federal Ministry of Health, Nigeria. National Code of Health Research Ethics. Abuja: National Health Research Ethics Committee; 2007.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old teacher is listed for elective thyroidectomy. On the morning of surgery, a house officer who has never seen a thyroidectomy is asked to "get the consent signed" after the patient has received premedication. Which feature most clearly makes this consent invalid?`,
      options: [
        `The consent form is in English rather than Igbo`,
        `The patient's husband has not countersigned the form`,
        `The patient's capacity may be impaired by premedication and the consenter cannot explain the procedure`,
        `Consent was not obtained in the outpatient clinic`,
        `The house officer is not a registered specialist surgeon`,
      ],
      correctAnswer: 2,
      explanation: `Valid consent needs capacity and adequate disclosure by someone who understands the procedure. Premedication can impair understanding and weighing of information, and a house officer unfamiliar with thyroidectomy cannot explain recurrent laryngeal nerve injury or hypocalcaemia properly. A teacher may be comfortable in English, so language alone is not the problem here. A husband's signature has no role for a capable adult. Earlier clinic discussion is good practice but not a legal requirement, and consent may be delegated to a non-specialist who knows the procedure well enough.`,
    },
    {
      id: 'q2',
      question: `A professional guitarist is consented for excision of a ganglion on the radial side of the wrist. The surgeon mentions infection and recurrence but not injury to the superficial branch of the radial nerve, which is uncommon. The nerve is injured and the patient sues. Under the Montgomery standard, which statement is most accurate?`,
      options: [
        `The risk was material because this patient would reasonably attach significance to it`,
        `The surgeon is protected because the risk occurs in fewer than 1% of cases`,
        `The surgeon is protected if other hand surgeons would not have mentioned it`,
        `Disclosure was unnecessary because the patient signed a form listing general risks`,
        `The surgeon was entitled to rely on therapeutic privilege`,
      ],
      correctAnswer: 0,
      explanation: `Montgomery defines a material risk as one a reasonable person in the patient's position would consider significant, or one the doctor knows or should know this particular patient would. A guitarist would clearly care about sensory loss in the hand. Materiality cannot be reduced to a percentage threshold, so the low frequency is no defence. Reliance on what other surgeons would disclose is the older Bolam test, which Montgomery replaced for disclosure. A generic form does not cure a missing specific discussion, and therapeutic privilege does not apply to avoid ordinary disclosure.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old man with sepsis from a perforated duodenal ulcer is confused, disoriented in time and place, and cannot repeat back the explanation of the planned laparotomy. His son is travelling from Lagos and will arrive tomorrow. What is the most appropriate course?`,
      options: [
        `Wait for the son to arrive and sign the consent form`,
        `Ask the ward nurse to sign the consent form as a witness for the patient`,
        `Obtain an emergency court order before operating`,
        `Treat conservatively with antibiotics until the patient regains capacity`,
        `Proceed with laparotomy under the doctrine of necessity, documenting the assessment and informing the son by phone`,
      ],
      correctAnswer: 4,
      explanation: `The patient lacks capacity (he cannot understand or retain the information) and needs urgent surgery to save life. The doctrine of necessity permits treatment that is immediately necessary in his best interests. The son should be informed and involved, but in Nigerian law relatives have no automatic legal power to consent for an adult, and waiting would endanger life. A nurse's signature on the patient's behalf has no legal meaning. A court order is impractical and unnecessary in a true emergency, and conservative care for generalised peritonitis from perforation carries high mortality.`,
    },
    {
      id: 'q4',
      question: `A 42-year-old Jehovah's Witness woman with symptomatic uterine fibroids and haemoglobin 8 g/dL requests myomectomy. In a private discussion she firmly refuses transfusion of blood components, even if she might die. She has capacity. What is the most appropriate management?`,
      options: [
        `Transfuse if needed during surgery, since she will be unconscious and consent is implied`,
        `Respect the refusal, optimise haemoglobin before surgery and plan blood-conservation strategies`,
        `Decline to treat her and discharge her from the clinic`,
        `Ask her husband and church elders to persuade her to accept transfusion`,
        `Apply for a court order authorising transfusion`,
      ],
      correctAnswer: 1,
      explanation: `A capable adult's informed refusal of blood must be respected, as the Nigerian Supreme Court held in MDPDT v Okonkwo. The surgeon should correct anaemia with iron, consider preoperative measures and plan meticulous haemostasis, tranexamic acid and cell salvage if acceptable. Anaesthesia does not create implied consent to something the patient has expressly refused. Simply discharging her abandons her; a surgeon unwilling to operate should refer. Pressure from relatives or elders threatens voluntariness, and courts will not override a capable adult's refusal.`,
    },
    {
      id: 'q5',
      question: `During an elective laparotomy for a presumed right ovarian cyst in a 28-year-old nulliparous woman, the surgeon also finds a 3 cm simple-appearing cyst on the left ovary. Removal of the left ovary was not discussed. What should the surgeon do?`,
      options: [
        `Remove the left ovary to avoid a second operation`,
        `Ask the husband, who is waiting outside, for permission to remove the left ovary`,
        `Perform bilateral oophorectomy because both ovaries are diseased`,
        `Deal with the consented procedure, document the left-sided finding and discuss it with her after recovery`,
        `Abandon the whole operation and close without treating the right side`,
      ],
      correctAnswer: 3,
      explanation: `A non-urgent, undiscussed finding should not be treated by removing an organ that affects fertility, however convenient a single anaesthetic may seem. The surgeon should complete the consented procedure, document the finding and discuss options later. The husband cannot consent for a capable adult woman, and her capacity will return within hours. Bilateral oophorectomy would be a gross unconsented mutilation. Abandoning the consented procedure would deny the patient the treatment she actually agreed to.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old farmer with diabetic wet gangrene of the foot and early sepsis refuses below-knee amputation. He is alert, can explain the risks of refusal in his own words, and says that without a leg he cannot farm. Which is the best initial response?`,
      options: [
        `Explore his reasons, address his fears about livelihood and prosthesis, offer a second opinion and continue other care`,
        `Declare that he lacks capacity because his decision will lead to death`,
        `Proceed with amputation once he becomes septic and confused`,
        `Obtain consent from his wife and proceed`,
        `Discharge him against medical advice immediately`,
      ],
      correctAnswer: 0,
      explanation: `He passes the functional test of capacity, so his refusal stands, but many refusals reflect fear, cost or misinformation that can be addressed. The surgeon should explore his reasons, explain prosthetic rehabilitation, involve family if he wishes and offer a second opinion while continuing antibiotics and debridement he accepts. An unwise decision does not prove incapacity. Waiting for him to lose capacity in order to override his refusal is unethical, since his prior capable refusal still applies. A wife cannot consent for him, and immediate discharge abandons him.`,
    },
    {
      id: 'q7',
      question: `A 14-year-old girl needs elective excision of a large keloid on the ear. Her mother consents. The girl, who understands the procedure well, says she is frightened and does not want surgery now. What is the most appropriate action?`,
      options: [
        `Proceed under the mother's consent, as the girl is a minor`,
        `Proceed only if the father also consents`,
        `Postpone surgery, explore her fears and seek her assent before proceeding`,
        `Refer the matter to a court for a ruling on her competence`,
        `Proceed but use general anaesthesia so that she is not distressed`,
      ],
      correctAnswer: 2,
      explanation: `For a child under 18, parents usually provide legal consent, but the child's assent is ethically important. Keloid excision is elective, so there is no need to override a frightened adolescent. Postponing, exploring her fears and preparing her with age-appropriate information respects her developing autonomy and her best interests. Forcing elective surgery on an unwilling adolescent is harmful even when lawful. A father's additional consent changes nothing about the girl's distress, a court is disproportionate for an elective procedure, and a general anaesthetic does not resolve her refusal.`,
    },
    {
      id: 'q8',
      question: `A 4-year-old boy with a ruptured spleen after a road traffic crash is in haemorrhagic shock. His parents, both Jehovah's Witnesses, refuse transfusion. Blood is available. Surgery cannot wait. What is the most appropriate action?`,
      options: [
        `Respect the parents' refusal, as in MDPDT v Okonkwo`,
        `Operate without blood and accept the risk of death`,
        `Delay surgery until a court order is obtained`,
        `Transfer the child to another hospital that accepts the refusal`,
        `Use blood-sparing measures but transfuse if necessary to save life, acting in the child's best interests`,
      ],
      correctAnswer: 4,
      explanation: `Parents' rights to refuse treatment for a child are limited by the child's best interests. Where transfusion is necessary to prevent death and there is no time for a court order, the surgeon should act to save the child's life, while still minimising blood use. Okonkwo concerned a capable adult deciding for herself, and the Supreme Court indicated that the position of children is different. Operating without blood in a shocked child risks death. Delay for a court order or transfer would be fatal in this scenario, though a court order should be sought when time allows.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man undergoes biopsy of a breast lump that shows carcinoma. His children ask the surgeon not to tell him, saying "he will die of shock". The patient is alert and asks the surgeon directly what the biopsy showed. What should the surgeon do?`,
      options: [
        `Tell him it was "a harmless swelling" to protect him`,
        `Tell him the truth sensitively, having asked how much he wishes to know`,
        `Invoke therapeutic privilege because the family has requested it`,
        `Tell him that only his children can receive the result`,
        `Refuse to discuss the result until the family agrees to disclosure`,
      ],
      correctAnswer: 1,
      explanation: `A capable adult has a right to know his diagnosis, and the National Health Act requires that patients be informed of their health status. The surgeon should explore the family's fears but must not lie when the patient asks directly. Asking how much he wants to know respects his autonomy. Therapeutic privilege is very narrow, applies only where disclosure itself would cause serious harm, and cannot be triggered by a family request. Withholding or deflecting the result, or giving it only to the children, breaches confidentiality and destroys trust.`,
    },
    {
      id: 'q10',
      question: `During laparoscopic cholecystectomy, a registrar clips and divides what proves to be the common bile duct. The injury is recognised on the second postoperative day. What is the most appropriate next step regarding communication?`,
      options: [
        `Tell the patient that a known complication has occurred, without mentioning how`,
        `Wait until repair is complete before telling the patient anything`,
        `Record the event in the notes but leave disclosure to the hospital lawyers`,
        `Have the consultant lead an honest disclosure, with an apology, explanation and plan, and file an incident report`,
        `Ask the registrar to amend the operation note to reflect the actual anatomy found`,
      ],
      correctAnswer: 3,
      explanation: `The duty of candour requires prompt, honest disclosure led by a senior surgeon: what happened, an apology, the consequences and the plan to repair the injury, together with an incident report for learning. An apology is not an admission of legal liability. Vague or delayed disclosure undermines trust and increases the risk of complaint and litigation. Leaving disclosure to lawyers abdicates the clinician's duty. Altering an existing operation note is falsification of records and serious misconduct; any additional information must be added as a dated late entry.`,
    },
    {
      id: 'q11',
      question: `A 30-year-old motorcyclist arrives with a gunshot wound to the abdomen, hypotensive and peritonitic. The admitting officer says the hospital requires a police report and a deposit before surgery. Which statement best describes the surgeon's obligation?`,
      options: [
        `Await the police report, since the patient may be a criminal suspect`,
        `Resuscitate and operate without delay; neither a police report nor a deposit may be demanded first`,
        `Operate only after relatives pay at least part of the deposit`,
        `Transfer the patient to a federal facility after stabilisation`,
        `Obtain written consent from a police officer before operating`,
      ],
      correctAnswer: 1,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires hospitals to treat gunshot victims without first demanding a police report, and the National Health Act forbids refusing emergency treatment for any reason. Ethically, beneficence and justice require immediate life-saving care. Demanding money first is unlawful in an emergency. Transfer of a shocked patient with peritonitis would be dangerous and is not justified. A police officer has no authority to consent to treatment; the patient, if capable, consents, otherwise the doctrine of necessity applies.`,
    },
    {
      id: 'q12',
      question: `A consultant has developed a modification of a standard flap technique that he believes will reduce donor-site morbidity. He wishes to use it in his next 20 patients and compare results with his previous cases for publication. What is the most appropriate requirement?`,
      options: [
        `No special requirements, since flap surgery is established practice`,
        `Departmental approval only, without any change in consent`,
        `Verbal agreement from each patient without written documentation`,
        `Approval from the Medical and Dental Council of Nigeria`,
        `Health Research Ethics Committee approval and research consent disclosing the novelty and alternatives`,
      ],
      correctAnswer: 4,
      explanation: `Using a new technique systematically in a series of patients with the aim of producing generalisable, publishable knowledge is research. It requires Health Research Ethics Committee approval and informed research consent that discloses the novelty, the uncertainty of outcomes, the surgeon's experience and the established alternative. Treating it as standard practice ignores real uncertainty. Departmental approval alone is appropriate for limited individual innovation, not a planned study. Verbal agreement is insufficient documentation, and the MDCN does not approve individual research protocols.`,
    },
    {
      id: 'q13',
      question: `A 78-year-old woman with mild dementia needs hemiarthroplasty for a displaced intracapsular hip fracture. She can describe the operation, recall the main risks after 10 minutes, and says she wants the operation "so I can walk to church again". Her daughter insists that only she should decide for her mother. What is the most appropriate approach?`,
      options: [
        `Accept the mother's consent, involving the daughter as the mother wishes`,
        `Obtain consent from the daughter because the patient has dementia`,
        `Obtain consent from both, with the daughter's signature taking precedence`,
        `Refer to the psychiatrist for a formal certification of incompetence before any decision`,
        `Defer surgery until the daughter agrees with her mother`,
      ],
      correctAnswer: 0,
      explanation: `Capacity is decision-specific, and a diagnosis of dementia does not by itself remove it. This patient understands, retains, weighs (linking surgery to walking to church) and communicates her decision, so she can consent. Her daughter should be involved if the mother wishes, but has no power to override a capable adult. Routine psychiatric referral is unnecessary when the functional test is clearly met; any doctor can assess capacity. Delaying hip fracture surgery to satisfy a relative harms the patient, since early surgery reduces complications.`,
    },
    {
      id: 'q14',
      question: `A 65-year-old man with metastatic pancreatic cancer develops multiorgan failure in ICU after a palliative bypass. The team agrees that further surgery or escalation cannot restore him. His family demands that "everything must be done", including reoperation. What is the most appropriate next step?`,
      options: [
        `Reoperate to satisfy the family's request`,
        `Withdraw all treatment immediately without informing the family`,
        `Transfer care to another consultant who is willing to operate`,
        `Hold a goals-of-care meeting to explain the prognosis, explore what "everything" means and agree a comfort-focused plan`,
        `Ask the hospital lawyer to obtain a court order to stop treatment`,
      ],
      correctAnswer: 3,
      explanation: `When further intervention is futile, the surgeon is not obliged to offer it, but the family needs honest, compassionate communication. A goals-of-care meeting explains the prognosis, explores what "do everything" means (often fear of abandonment) and agrees a plan focused on comfort and dignity. Reoperating would cause harm without benefit, contrary to non-maleficence. Withdrawing without discussion is disrespectful and damages trust. Transferring care to avoid a difficult conversation is inappropriate, and legal action is a last resort rather than a first step.`,
    },
    {
      id: 'q15',
      question: `A surgeon is asked about the legal basis for disclosure of costs during consent in Nigeria. Which statement is most accurate?`,
      options: [
        `Costs are an administrative matter outside the scope of clinical consent`,
        `Costs need only be disclosed in private hospitals`,
        `The National Health Act 2014 lists costs among matters the patient must be informed about`,
        `Disclosure of costs is required only if the patient asks`,
        `Costs should be discussed only with the family member who is paying`,
      ],
      correctAnswer: 2,
      explanation: `The National Health Act 2014 requires providers to inform users of the benefits, risks, costs and consequences generally associated with each option, in a language they understand. In a predominantly out-of-pocket system, cost directly affects decisions and is therefore part of informed consent. The duty applies to public as well as private facilities. Waiting for the patient to ask places the burden on the less powerful party. The patient is entitled to the information even if a relative pays, and discussing it only with the payer risks breaching confidentiality.`,
    },
    {
      id: 'q16',
      question: `A registrar takes photographs of a patient's facial burn for the case notes. A week later he wants to post them in a national surgical WhatsApp group to ask for advice, and later to use them in a conference presentation. What is required?`,
      options: [
        `Nothing further, because the patient consented to clinical photographs`,
        `Removal of the patient's name from the image caption only`,
        `The consultant's permission only`,
        `Hospital management approval only`,
        `Specific consent from the patient for each further use, with secure handling of the images`,
      ],
      correctAnswer: 4,
      explanation: `Consent to clinical photographs for the medical record does not extend to sharing outside the treating team, teaching or publication. Facial images are inherently identifiable, so removing the name does not anonymise them. Specific consent for each purpose is needed, and images must be stored and transmitted securely, consistent with confidentiality duties and the Nigeria Data Protection Act 2023. Neither the consultant nor hospital management can give consent on the patient's behalf for a capable adult.`,
    },
    {
      id: 'q17',
      question: `A 35-year-old woman agrees to excision of a breast lump in a private clinic after choosing a named consultant. On the day, the consultant is delayed, and his junior colleague performs the operation without telling her. Which ethical concept is most clearly breached?`,
      options: [
        `Therapeutic privilege`,
        `Consent to the identity of the operating surgeon (ghost surgery)`,
        `The doctrine of double effect`,
        `Distributive justice`,
        `Implied consent for minor procedures`,
      ],
      correctAnswer: 1,
      explanation: `When a patient has specifically chosen a named surgeon, especially in private practice, substituting another surgeon without her knowledge is ghost surgery and undermines the validity of her consent. Involvement of trainees or colleagues is acceptable when patients are told in advance. Therapeutic privilege concerns withholding information to prevent serious harm and is not relevant. Double effect concerns actions with intended and foreseen effects. Distributive justice concerns resource allocation. Implied consent does not apply to an operation.`,
    },
    {
      id: 'q18',
      question: `A 50-year-old man scheduled for elective inguinal hernia repair says, "Doctor, I trust you; please don't tell me about the complications, just do what is best." Which response is most appropriate?`,
      options: [
        `Respect his waiver, explain the basic nature of the operation, tell him information is available if he wants it, and document the waiver`,
        `Refuse to operate until he listens to a full list of complications`,
        `Proceed without explaining anything, since he has waived disclosure`,
        `Explain all complications to his wife instead`,
        `Invoke therapeutic privilege and record that disclosure was harmful`,
      ],
      correctAnswer: 0,
      explanation: `A capable patient may waive detailed disclosure, and forcing unwanted information on him is disrespectful. However, he must still understand the basic nature and purpose of the operation and know that information is available whenever he wants it. The waiver should be documented. Refusing to operate is disproportionate. Proceeding with no explanation at all risks consent that is not informed about the procedure itself. Telling his wife instead breaches confidentiality unless he asks for it. Therapeutic privilege is a different concept and is not justified here.`,
    },
    {
      id: 'q19',
      question: `Two patients need the last available ICU bed after emergency surgery: a 25-year-old with a repaired traumatic liver laceration who is expected to recover, and a 60-year-old senator's relative with disseminated malignancy and faecal peritonitis whose prognosis is very poor. Hospital management urges admission of the senator's relative. Which principle most directly guides the decision?`,
      options: [
        `Autonomy, because both families have requested ICU care`,
        `Non-maleficence, because both may suffer without ICU care`,
        `Distributive justice, allocating the bed on clinical need and likelihood of benefit`,
        `Beneficence towards the hospital's reputation`,
        `Respect for social status in a hierarchical society`,
      ],
      correctAnswer: 2,
      explanation: `Allocating a scarce ICU bed is a question of distributive justice: decisions should rest on clinical need, urgency and likelihood of benefit, applied consistently, not on social status or political influence. The 25-year-old is more likely to benefit. Autonomy gives patients the right to refuse, not to demand a scarce resource. Non-maleficence applies to both but does not resolve the choice. Beneficence is owed to patients, not to the institution's reputation, and favouring the well-connected is a recognised unjust practice.`,
    },
    {
      id: 'q20',
      question: `A 68-year-old woman with a DNACPR decision because of advanced ovarian cancer is booked for a defunctioning colostomy to relieve malignant bowel obstruction. What is the most appropriate handling of her DNACPR status for surgery?`,
      options: [
        `Automatically suspend the DNACPR decision for the perioperative period`,
        `Cancel the operation because a DNACPR patient should not undergo surgery`,
        `Ask her children to decide on resuscitation during surgery`,
        `Discuss with her before surgery which interventions she would accept during anaesthesia and document the agreed plan`,
        `Keep the DNACPR order unchanged and withhold all vasopressors and airway support in theatre`,
      ],
      correctAnswer: 3,
      explanation: `A DNACPR decision does not preclude palliative surgery, which may greatly improve her remaining life. The correct approach is required reconsideration: discussing with the capable patient which interventions she would accept during anaesthesia, since some theatre events are readily reversible, and documenting the agreed plan. Automatic suspension ignores her wishes, and automatic continuation without discussion could deny simple, acceptable treatment such as vasopressors for anaesthetic hypotension. Cancelling surgery is unjustified, and her children cannot decide for a capable adult.`,
    },
    {
      id: 'q21',
      question: `A 45-year-old patient needs bowel resection for colon cancer. The surgeon presents only open surgery, although laparoscopic resection is available in the hospital and would be reasonable for this patient. The patient later complains. Which element of consent was deficient?`,
      options: [
        `Disclosure of reasonable alternatives`,
        `Capacity`,
        `Voluntariness`,
        `Authorisation`,
        `Understanding of the information given`,
      ],
      correctAnswer: 0,
      explanation: `Montgomery requires disclosure of reasonable alternative treatments, not only the surgeon's preferred option. Where laparoscopic resection is available and reasonable, the patient should be told about it, with its relative benefits and risks, even if the surgeon then recommends open surgery. Nothing in the scenario suggests impaired capacity, coercion or a failure to authorise the operation. The patient may have understood exactly what he was told; the problem is that he was not told everything material.`,
    },
    {
      id: 'q22',
      question: `A senior registrar notices that a consultant colleague has repeatedly arrived in theatre smelling of alcohol, and today had a tremor while operating. What is the most appropriate first action after ensuring the immediate safety of the patient on the table?`,
      options: [
        `Ignore it, since reporting a senior colleague may damage the registrar's career`,
        `Report it directly to a newspaper to protect the public`,
        `Discuss it with other residents in the department WhatsApp group`,
        `Confront the consultant publicly in theatre in front of the team`,
        `Raise the concern promptly with the head of department or medical director`,
      ],
      correctAnswer: 4,
      explanation: `Protecting patients takes priority over loyalty to colleagues, so the concern must be raised through proper channels, normally the head of department or the medical director, who can arrange assessment, support and removal from operating if necessary. Ignoring it exposes patients to harm. Going to the press bypasses fair process and should be considered only if internal channels have failed. Discussing it in a messaging group is gossip and breaches confidentiality. Public confrontation in theatre humiliates without solving the problem and may endanger the patient.`,
    },
    {
      id: 'q23',
      question: `An unconscious 32-year-old man with a severe head injury and an expanding extradural haematoma is brought in. His wallet contains a signed and dated card stating that he is a Jehovah's Witness who refuses blood transfusion under any circumstances. Which statement is most accurate?`,
      options: [
        `The card has no force because he is unconscious and cannot confirm it`,
        `His wife may revoke the card on his behalf`,
        `Proceed with craniotomy using blood-conservation measures and honour the valid advance refusal of blood`,
        `Delay craniotomy until a court rules on the validity of the card`,
        `Transfuse freely because emergency treatment overrides all refusals`,
      ],
      correctAnswer: 2,
      explanation: `An advance refusal made by a capable adult, clearly applicable to the situation, must be respected even when he is incapable at the time of treatment. The doctrine of necessity justifies emergency craniotomy but does not override a known valid refusal. Blood-conservation measures should be used. His unconsciousness does not invalidate the card, which was made precisely for such situations. A relative cannot revoke another adult's refusal. Delaying craniotomy for a court ruling would be fatal, and emergency necessity does not permit overriding a known refusal.`,
    },
    {
      id: 'q24',
      question: `A 22-year-old woman with severe abdominal pain and a ruptured ectopic pregnancy is fully alert and wants surgery. Her husband is abroad, and her mother-in-law says no operation should be done without the husband's permission. What is the most appropriate action?`,
      options: [
        `Wait until the husband can be contacted by phone`,
        `Obtain the woman's own consent and proceed without delay`,
        `Obtain the mother-in-law's consent as the senior family member present`,
        `Proceed only after the hospital ethics committee meets`,
        `Obtain consent from the hospital's chief medical director`,
      ],
      correctAnswer: 1,
      explanation: `A capable adult woman gives her own consent; neither her husband nor her mother-in-law has legal authority to consent for her or to veto her decision. With a ruptured ectopic pregnancy, delay risks fatal haemorrhage. The surgeon should take her consent, proceed urgently, and handle the family sensitively. Waiting for the husband is dangerous and unnecessary. An ethics committee meeting is inappropriate in a time-critical emergency with no real dilemma, and the chief medical director cannot consent for a capable patient.`,
    },
    {
      id: 'q25',
      question: `A plastic surgeon recommends a particular imported implant for breast reconstruction. He receives sponsorship to attend conferences from the company that makes it. A cheaper implant from another manufacturer, with similar outcomes, is also available. What is the most appropriate ethical course?`,
      options: [
        `Continue recommending the imported implant, since sponsorship does not affect judgement`,
        `Stop attending all conferences to avoid any possible influence`,
        `Recommend the cheaper option without mentioning the imported implant`,
        `Declare the relationship, present both options with costs and evidence, and let the patient decide`,
        `Ask the company to reduce the price for this patient only`,
      ],
      correctAnswer: 3,
      explanation: `A conflict of interest is a situation, not a wrongdoing; the ethical failure lies in not declaring or managing it. The surgeon should disclose the relationship and present both options with evidence and costs so the patient can choose, consistent with the duty to disclose alternatives and costs. Assuming sponsorship has no influence ignores well-documented bias. Abandoning all conferences is unnecessary. Withholding a reasonable option is a disclosure failure, and private price negotiation does not address the conflict.`,
    },
  ],
};

export default article;
