import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Ethics and Patient Safety: Consent, Candour and Safe Systems',

  overview: `Every operation is an ethical act before it is a technical one. A surgeon is permitted to cut a fellow human being only because that person, properly informed and free to refuse, has agreed to it, and only because society trusts the profession to do so competently, honestly and in the patient's interest. When either condition fails the act changes character: an operation without valid consent may be a battery in law, and an operation performed in an unsafe system can harm the very person it was meant to help. Surgical ethics and patient safety are therefore two faces of the same professional duty, and both are examined in the MBBS final examination, in the WACS and NPMCN Part I and Part II examinations, and every working day on the wards of the University of Nigeria Teaching Hospital.

Consider the situations a registrar meets in a single week at UNTH. A 19-year-old student needs an urgent laparotomy for a perforated typhoid ileum, and his father, who is paying, wants to make all the decisions. A 62-year-old Jehovah's Witness with a bleeding gastric ulcer refuses blood. A grandmother with an advanced breast cancer asks that her diagnosis be hidden from her because "the family will tell me what I need to know". A consultant is away and the only available theatre list is overbooked; a nurse quietly says that the swab count is one short at the end of a long emergency case. A child with a burn contracture is brought in, the photographs taken in clinic have appeared in a WhatsApp group, and the family is angry. None of these is solved by technical skill alone. Each requires knowledge of ethical principles, of Nigerian law and professional codes, and of the science of how errors happen and how systems prevent them.

Patient safety has become a discipline in its own right since the late 1990s, when large studies showed that adverse events affect roughly one in ten hospital admissions, that a large share of them occur around surgery, and that about half are preventable. The World Health Organization's Safe Surgery Saves Lives programme and its Surgical Safety Checklist showed that simple, team-based tools can reduce surgical deaths and complications across very different health systems, including low-income ones. The modern view, drawn from aviation and other high-reliability industries, is that most harm comes not from bad people but from good people working in poorly designed systems, and that a safe surgeon is one who designs and uses defences rather than relying on vigilance alone.

This lecture covers the foundations of surgical ethics and the main ethical frameworks; informed consent in detail, including capacity, disclosure standards and documentation; consent in children, the incapacitated, the pregnant woman and the patient who refuses; confidentiality and clinical records in the age of the smartphone; end-of-life decisions, futility and palliative surgery; justice, money and access to surgical care in Nigeria; ethics in surgical training, innovation and research; the science of patient safety, error and human factors; the WHO Surgical Safety Checklist and the evidence for it; specific surgical safety hazards such as wrong-site surgery and retained items; teamwork, communication and non-technical skills; what to do when things go wrong, including disclosure, the duty of candour, incident reporting and root cause analysis; and quality improvement, audit and the classification of complications. Throughout, the emphasis is on judgement at the bedside and on practice in a resource-limited setting.`,

  learningObjectives: [
    'Define and apply the four principles of biomedical ethics and other ethical frameworks to common surgical dilemmas, recognising when principles conflict and how to resolve the conflict',
    'Obtain and document valid informed consent, assessing capacity, disclosing material risks under the modern patient-centred standard, and handling refusal, emergency and surrogate decision-making',
    'Apply the special rules of consent and confidentiality to children, adults lacking capacity, pregnant women, Jehovah\'s Witnesses and other groups, with reference to Nigerian law and the MDCN Code of Medical Ethics',
    'Describe the epidemiology of surgical adverse events, the systems model of error (Reason) and the human factors that make surgery hazardous',
    'Use the WHO Surgical Safety Checklist correctly, explain the evidence behind it, and adapt it to local theatre practice without losing its core elements',
    'Recognise and prevent surgical never events, including wrong-site surgery, retained surgical items and wrong implants, and manage an incorrect count',
    'Disclose an adverse event to a patient and family honestly, apply the duty of candour, report incidents and contribute to a systems-focused root cause analysis within a just culture',
    'Grade surgical complications with the Clavien–Dindo classification and design a simple clinical audit or PDSA improvement cycle in a Nigerian teaching hospital',
  ],

  sections: [
    {
      title: 'Definitions, History and Ethical Foundations',
      content: `Ethics is the systematic study of what is right and good in human conduct. **Medical ethics** applies that study to clinical practice, and **surgical ethics** addresses the dilemmas peculiar to surgery: the deliberate infliction of injury for benefit, the irreversibility of many operations, the dependence of an anaesthetised patient on the integrity of the team, the learning curve of trainees and new techniques, and the close link between a surgeon's personal performance and the patient's outcome. **Law** sets the minimum standard society will enforce; **ethics** usually asks more. A surgeon who obeys the law but ignores ethics may stay out of court and still fail patients.

**Patient safety** is defined by the WHO as the absence of preventable harm to a patient during the process of health care and the reduction of the risk of unnecessary harm to an acceptable minimum. It is both a property of the system and a discipline that studies how systems fail.`,
      subsections: [
        {
          title: 'Key definitions in patient safety',
          content: `| Term | Definition | Surgical example |
|---|---|---|
| Adverse event | Injury caused by health care rather than by the underlying disease | Ureteric injury during hysterectomy |
| Preventable adverse event | Adverse event attributable to an error or system failure | Wound infection after omitted antibiotic prophylaxis |
| Error | Failure of a planned action to be completed as intended, or use of a wrong plan | Operating on the wrong finger |
| Near miss | Error that is caught before it reaches the patient | Wrong side marked but corrected at time out |
| Complication | Unwanted, often recognised outcome of a disease or procedure, not necessarily from error | Anastomotic leak despite good technique |
| Never event | Serious, largely preventable incident that should not occur if available safeguards are used | Retained swab, wrong-site surgery |
| Sentinel event | Unexpected occurrence involving death or serious harm that demands immediate investigation | Intraoperative death in an elective ASA I patient |
| Latent condition | A hidden system weakness that lies dormant until it combines with an active failure | No functioning pulse oximeter in theatre two |

Students often equate "complication" with "negligence". They are not the same. A complication may occur with impeccable care; negligence requires a breach of the expected standard that causes harm. Equally, not every error causes harm, which is why near misses are such valuable sources of learning.`,
        },
        {
          title: 'Milestones in ethics and safety',
          content: `- **The Hippocratic tradition** gave medicine the duties of beneficence, non-maleficence and confidentiality, but was paternalistic: the physician decided.
- **The Nuremberg Code (1947)**, written after the trials of Nazi doctors, made voluntary consent of the human subject absolutely essential in research.
- **The Declaration of Helsinki** of the World Medical Association, first adopted in 1964 and revised several times since, governs research on human subjects worldwide.
- **The shift to autonomy** in the 1970s, illustrated by the United States case Canterbury v Spence (1972), moved the standard of disclosure towards what a reasonable patient would want to know.
- **To Err Is Human**, the Institute of Medicine report published at the end of 1999, estimated that tens of thousands of Americans died each year from medical error and launched the modern patient safety movement.
- **Reason's systems model of error**, published in the BMJ in 2000, popularised the "Swiss cheese" picture of accidents.
- **The WHO Safe Surgery Saves Lives initiative** (2007–2009) produced the Surgical Safety Checklist and the landmark multinational study of its effect.
- **The Lancet Commission on Global Surgery (2015)** reframed safe, affordable surgical and anaesthesia care as a component of universal health coverage, estimating that about five billion people lack access to it.
- **The WHO Global Patient Safety Action Plan 2021–2030** set out a strategic framework for countries, including Nigeria, to make safety a health system priority.

In Nigeria, professional conduct is governed by the **Medical and Dental Council of Nigeria (MDCN)** through its Code of Medical Ethics, and disciplinary cases are heard by the **Medical and Dental Practitioners Disciplinary Tribunal**. Statute law relevant to surgical practice includes the **National Health Act 2014**, the **Child Rights Act 2003**, the **Nigeria Data Protection Act 2023** and the **Compulsory Treatment and Care for Victims of Gunshots Act 2017**.`,
        },
        {
          title: 'How to reason through an ethical problem',
          content: `No single theory resolves every dilemma, but a few frameworks give the surgeon a structured way to think rather than act on instinct. In the examination, a good answer names the relevant principles, identifies the conflict between them, applies the law and professional guidance, and arrives at a defensible, patient-centred decision.`,
        },
        {
          title: 'The four principles approach',
          content: `Beauchamp and Childress described four prima facie principles, each binding unless it conflicts with another of equal or greater weight in the particular case.

| Principle | Meaning | Surgical application |
|---|---|---|
| Respect for autonomy | Respect the right of a competent person to make informed decisions about their own body | Valid consent; accepting refusal of surgery |
| Beneficence | Act for the patient's good | Offering the operation that gives the best expected outcome |
| Non-maleficence | Avoid causing harm that is not justified by benefit | Not operating when risks outweigh benefits; staying within competence |
| Justice | Fair distribution of benefits, risks and resources; treating like cases alike | Fair theatre list prioritisation; not refusing emergency care for inability to pay |

The principles often conflict. Autonomy and beneficence clash when a competent patient refuses a life-saving amputation; beneficence and justice clash when the last intensive care bed is wanted by two patients. The principles do not provide the answer automatically, but they make the conflict explicit and force the surgeon to justify which consideration wins in this case.`,
        },
        {
          title: 'Other frameworks',
          content: `- **Deontology (duty-based ethics)**, associated with Kant, judges actions by whether they conform to moral duties, such as telling the truth and keeping promises, regardless of consequences. It underpins the absolute rule that a surgeon must not lie to a patient about an error.
- **Consequentialism (utilitarianism)** judges actions by their outcomes, seeking the greatest good for the greatest number. It underlies triage in mass casualty incidents and resource allocation decisions.
- **Virtue ethics** asks what a good surgeon would do, emphasising character traits such as honesty, courage, humility, compassion and practical wisdom.
- **Ethics of care** emphasises relationships and responsibilities, particularly relevant in Nigerian society where decisions are often made within families.
- **The four-box (four topics) method** of Jonsen, Siegler and Winslade organises a case under medical indications, patient preferences, quality of life and contextual features (family, finances, law, religion). It is a practical tool for ward ethics discussions and for structuring an oral examination answer.`,
        },
        {
          title: 'Professionalism and the surgeon',
          content: `Professionalism is the set of values, behaviours and relationships that underpin public trust in doctors. Its core elements in surgery are:

- **Competence**: operating only within one's competence, keeping skills current, and seeking help early.
- **Honesty and integrity**: truthful records, truthful operation notes, truthful disclosure of complications and of who performed the operation.
- **Respect for patients**: dignity in theatre and on the ward, including the unconscious patient, who must be covered and spoken about respectfully.
- **Responsibility for the team**: a consultant is accountable for the care delivered by trainees under supervision.
- **Avoiding conflicts of interest**: not steering patients from the public hospital to a private clinic for personal gain, not accepting inducements from implant or device companies, and declaring financial interests.
- **Maintaining one's own fitness to practise**: managing fatigue, illness and substance use; a surgeon who is impaired has a duty to stop operating, and colleagues have a duty to act.

The MDCN Code of Medical Ethics places these duties on every registered practitioner, and its provisions on professional negligence, improper relationships with patients, advertising and fee-splitting are directly relevant to surgeons in public and private practice.`,
        },
      ],
    },
    {
      title: 'Informed Consent: Principles, Capacity and Disclosure',
      content: `Consent is the legal and ethical expression of respect for autonomy. In law, touching a person without consent may be a **battery** (trespass to the person) even if the operation is beneficial and performed perfectly; failing to disclose information that the patient should have been given may be **negligence** if harm results from an undisclosed risk that materialises. Consent is a **process** of communication, not a signature on a form. The form is evidence that the process took place; it is not the consent itself.

Valid consent has three essential elements: the patient must have **capacity**, must be adequately **informed**, and must decide **voluntarily**. Some authorities add understanding and the act of authorisation as separate elements.`,
      subsections: [
        {
          title: 'Assessing capacity',
          content: `Every adult is presumed to have capacity unless shown otherwise. Capacity is **decision-specific** and **time-specific**: a patient may have capacity to consent to a wound dressing but not to a Whipple's procedure, and a patient who is confused from sepsis at midnight may regain capacity after resuscitation.

A patient has capacity for a decision if he or she can:

1. Understand the information relevant to the decision, given in an appropriate way.
2. Retain that information long enough to make the decision.
3. Use or weigh the information as part of the decision-making process.
4. Communicate the decision by any means, including speech, writing or signs.

An unwise decision is not proof of incapacity. A competent adult may refuse an operation for reasons that others think irrational, or for no reason at all. Capacity is impaired temporarily by hypoxia, hypoglycaemia, sepsis, head injury, intoxication, severe pain and opioid or sedative drugs; it may be impaired permanently by dementia or severe learning disability. Before declaring incapacity, the surgeon must take all practicable steps to help the patient decide: treat reversible causes, use the patient's own language and an interpreter if needed, use pictures, choose a quiet time, and involve trusted relatives as supporters rather than decision-makers.`,
        },
        {
          title: 'How much to disclose',
          content: `Three legal standards of disclosure have been applied over time.

| Standard | Test | Key case |
|---|---|---|
| Professional (doctor-centred) | What a responsible body of medical opinion would disclose | Bolam v Friern Hospital Management Committee (England, 1957) |
| Reasonable patient (patient-centred) | What a reasonable person in the patient's position would consider significant | Canterbury v Spence (United States, 1972) |
| Particular patient (material risk) | What a reasonable person would consider significant, or what the doctor knows or should know this particular patient would consider significant | Montgomery v Lanarkshire Health Board (UK Supreme Court, 2015) |

For decades English law applied Bolam to disclosure, a position confirmed by the House of Lords in Sidaway (1985). Montgomery overturned Sidaway on disclosure only: Bolam, as qualified by **Bolitho v City and Hackney Health Authority (1997)**, which requires the supporting medical opinion to withstand logical analysis, still governs the standard of diagnosis and treatment. Examiners like candidates who keep these two questions (what was done, and what was disclosed) separate.

Montgomery is now the reference standard in the United Kingdom and strongly influences teaching across the Commonwealth, including in West Africa. Nigerian courts have long cited English common law, and the MDCN Code requires that patients be given sufficient information to make decisions. The safe approach for a Nigerian surgeon is therefore to disclose according to the material risk standard.

The information a patient needs includes:

- The diagnosis and its likely course without treatment.
- The nature and purpose of the proposed operation, in plain language, including the type of anaesthesia.
- The expected benefits and the likelihood of achieving them.
- The **common** risks, even if minor (wound pain, infection, scarring), and the **serious** risks, even if rare (death, paralysis, stoma, loss of a limb, need for further surgery).
- Risks particular to this patient (for example, the greater chance of a hernia recurrence in a smoker, or of keloid scarring in a patient with previous keloids).
- The reasonable **alternatives**, including non-operative treatment and doing nothing, with their own risks and benefits.
- Who will perform the operation, including the involvement of trainees, and any additional procedures that might become necessary (for example, a possible stoma at laparotomy).
- What recovery will involve, including time off work and follow-up.

The therapeutic exception, by which a doctor withholds information because disclosure itself would seriously harm the patient, is very narrow. It does not permit withholding information simply because the patient might then refuse the operation.`,
        },
        {
          title: 'Voluntariness and the Nigerian family',
          content: `Consent must be free from coercion and undue influence. Persuasion with honest information is acceptable; threats, deception or manipulation are not. In Nigerian practice, decisions are often taken collectively, with spouses, parents, elder siblings and sometimes the extended family or religious leaders involved, particularly when the family is paying for the treatment. This is legitimate when the patient wishes it, and many patients prefer shared family decisions. The surgeon must, however, confirm that the **competent adult patient** is the one deciding, and must speak to the patient directly, not only to relatives.

Particular pressures to watch for include a husband refusing consent on behalf of a competent wife (a competent adult woman consents for herself, and spousal consent is not a legal requirement for her own operation), families asking that a cancer diagnosis be hidden, and financial pressure in which a patient agrees to the cheapest option without understanding its disadvantages. A patient may voluntarily delegate decisions to the family, but this should be the patient's explicit choice, and documented.`,
        },
        {
          title: 'Who consents, when, and documentation',
          content: `The person taking consent should be the operating surgeon or a team member who is capable of performing the procedure, or who has been trained to explain it and knows its risks well. Delegating consent to the most junior house officer, who has never seen the operation, is poor practice and weakens the legal value of the consent.

Consent for elective surgery should ideally be taken in two stages: a discussion in the clinic with time for the patient to reflect and consult the family, and confirmation on the day of surgery that nothing has changed. Consent obtained in the anaesthetic room, after premedication, or while the patient is in severe pain is of doubtful validity.

Good documentation records:

- The diagnosis and procedure in full, without abbreviations, with the side and site.
- The specific benefits, risks and alternatives discussed, not merely "risks explained".
- Any written information given and the language and interpreter used.
- The patient's questions and their answers, and any procedures the patient has specifically refused (for example, no blood transfusion, no stoma).
- The signature, printed name and designation of the doctor and the patient, with date and time.

For a patient who cannot read or write, a thumbprint witnessed by an independent person, with a note that the information was explained in the patient's language, is acceptable practice. Separate consent is needed for clinical photography, for the use of images in teaching or publication, for the retention of tissue for research, and for the presence of observers. Implied consent (offering an arm for venepuncture) and verbal consent suffice for minor, low-risk interventions, while express written consent is expected for operations, anaesthesia and blood transfusion.`,
        },
      ],
    },
    {
      title: 'Consent in Special Situations and Groups',
      content: `The general rules of consent apply to everyone, but some groups and situations raise specific legal and ethical questions. These are favourite examination topics because they test whether the candidate understands the reasons behind the rules.`,
      subsections: [
        {
          title: 'Emergencies and the unconscious patient',
          content: `When a patient lacks capacity and treatment cannot wait, the surgeon may give the treatment that is immediately necessary to save life or prevent serious deterioration, under the **doctrine of necessity** and in the patient's **best interests**. Relatives should be informed and consulted where possible, but in Nigerian law, as in English common law, relatives of an adult cannot legally consent on the adult's behalf unless they hold specific legal authority; their views help to establish what the patient would have wanted.

The emergency exception has limits. It covers only what is necessary now; non-urgent additional procedures should wait until the patient can decide. It does not override a **valid and applicable advance refusal**, such as a Jehovah's Witness's signed advance directive refusing blood, if the surgeon is satisfied it is genuine and applies to the situation. The notes should record the emergency, why consent could not be obtained, the treatment given, the reasons, and who was consulted.

The **National Health Act 2014** prohibits refusing a person emergency medical treatment for any reason, and the **Compulsory Treatment and Care for Victims of Gunshots Act 2017** requires hospitals to treat gunshot victims immediately, without demanding a police report or payment first. A surgeon who delays resuscitation of a gunshot victim pending police clearance is acting against the law and against medical ethics.`,
        },
        {
          title: 'Children and young people',
          content: `Under the **Child Rights Act 2003**, a child is a person under 18 years of age. For most surgical procedures in children, consent is given by a person with parental responsibility, usually a parent or legal guardian. Decisions must be made in the **best interests of the child**, which is the paramount consideration.

- Children should be involved in decisions to the extent their maturity allows. Obtaining the **assent** of an older child, even when the legal consent comes from a parent, is good practice.
- In England, the Gillick case (1985) established that a child under 16 who has sufficient understanding and intelligence may consent to treatment. Nigerian statute does not clearly adopt this principle, and the safe course for elective surgery in a minor in Nigeria is to obtain parental consent while involving the young person fully.
- A parent's refusal of urgently needed treatment may be overridden when the child's life or health is at serious risk. In an emergency the surgeon may act under necessity; in a non-emergency the hospital should seek a court order. The classic example is the refusal of blood for a child by Jehovah's Witness parents: the parents' religious beliefs do not entitle them to refuse life-saving treatment for a child who cannot yet make that choice.
- Child protection takes precedence over confidentiality. Injuries suggesting abuse, such as scald burns with sharp immersion lines, or genital injuries, must be documented carefully and referred to the hospital's social welfare and safeguarding team.`,
        },
        {
          title: 'Adults who lack capacity',
          content: `For adults who permanently lack capacity, such as those with severe dementia or profound learning disability, decisions are made in their **best interests**, taking into account their past and present wishes, beliefs and values, the views of family and carers, and the least restrictive option. Nigeria does not have a comprehensive mental capacity statute comparable to England's Mental Capacity Act 2005, so practice relies on common-law necessity, hospital policy and, where there is serious disagreement, the courts. Involving a second senior colleague and the hospital ethics committee for major elective decisions, such as an amputation in a patient with dementia, protects both patient and surgeon.`,
        },
        {
          title: 'Pregnancy, refusal and religion',
          content: `A competent pregnant woman has the same right as any other adult to accept or refuse treatment, including a caesarean section or surgery for an acute abdomen, even if refusal endangers the fetus. The fetus does not have separate legal rights that override the mother's autonomy in English common law, and the ethical consensus is that a competent woman cannot be forced to undergo surgery. Counselling must be patient, repeated and documented, and the surgeon must ensure that refusal is not the result of misunderstanding, fear or coercion.

**Jehovah's Witnesses** refuse transfusion of whole blood, red cells, white cells, platelets and plasma, but individual members may accept fractions (such as albumin or clotting factors), cell salvage in continuity with the circulation, and other techniques. The Supreme Court of Nigeria, in Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001), upheld the right of a competent adult to refuse blood transfusion on religious grounds. The surgeon should discuss in detail, in private, which products and techniques are acceptable, document them on a specific form, optimise haemoglobin before elective surgery (iron, folate, erythropoiesis-stimulating agents where available), use meticulous haemostasis, tranexamic acid and minimal phlebotomy, and consider referral if he or she cannot in conscience operate under these constraints. Respecting the refusal is not abandoning the patient.

General refusal follows the same rules: a competent adult may refuse any treatment. The surgeon should explore the reasons, correct misunderstandings, offer alternatives, involve family if the patient wishes, document the discussion and the consequences explained, and leave the door open for the patient to change his or her mind. Signing a "discharge against medical advice" form does not end the duty of care to offer follow-up and emergency treatment.`,
        },
        {
          title: 'Other groups',
          content: `- **The elderly**: age alone does not remove capacity. Frailty, delirium and hearing or visual impairment make careful assessment essential, and patients should not be bypassed in favour of their children.
- **Prisoners and detained persons**: they retain the right to consent and confidentiality; the presence of guards during examination should be justified and minimised.
- **Patients with low literacy**: use pictures, models and the patient's first language; check understanding with the "teach-back" method by asking the patient to explain the plan in his or her own words.
- **Patients under the influence of alcohol or drugs**: assess capacity for the specific decision; if lacking and the matter is urgent, act in best interests.
- **Students and trainees operating**: patients should know that trainees will be involved and to what extent; consent to "Dr X" does not necessarily mean consent to an unsupervised trainee.`,
        },
      ],
    },
    {
      title: 'Confidentiality, Records and Clinical Photography',
      content: `Confidentiality is the duty not to disclose information obtained in the professional relationship without the patient's consent. It rests on respect for autonomy and on the practical need for patients to trust doctors with sensitive information; a patient who fears disclosure may withhold history or avoid care. The MDCN Code of Medical Ethics treats breach of confidentiality as professional misconduct, and the **Nigeria Data Protection Act 2023** classes health data as sensitive personal data requiring special protection.`,
      subsections: [
        {
          title: 'Justified disclosure',
          content: `Confidentiality is not absolute. Disclosure may be justified in the following circumstances:

| Basis | Example | Practical rule |
|---|---|---|
| Patient consent | Report to an employer or insurer requested by the patient | Disclose only what is agreed |
| Sharing within the care team | Handover to the night registrar, referral to radiology | Need-to-know basis; implied consent |
| Legal requirement | Notifiable diseases, court order | Disclose only what is required |
| Child or vulnerable adult protection | Suspected non-accidental injury | Safeguarding overrides confidentiality |
| Serious public interest | Risk of serious harm to others | Disclose to the appropriate authority, minimum necessary |
| Anonymised data | Audit, teaching, published case series | Remove identifiers; consent still preferred for photographs |

Relatives have no automatic right to information about a competent adult. Many Nigerian patients want their family informed, but the surgeon should ask the patient who may be told what, and record the answer. In the case of a patient who has died, the duty of confidentiality continues, although sensitive discussion with the next of kin is usually appropriate.`,
        },
        {
          title: 'Breaches in everyday surgical practice',
          content: `Most breaches are not dramatic. They include discussing a patient by name in the lift or the canteen, leaving case notes on the bed in an open ward, displaying patient lists on whiteboards visible to visitors, sharing laboratory results through personal phones, and, increasingly, posting or forwarding clinical photographs and videos in WhatsApp groups and on social media. A photograph of a wound may identify a patient through a face, a tattoo, a wristband, a bed number or simply the context. Every such image is personal health data.

Good practice includes:

- Obtaining specific written consent for photography, stating the purposes (the record, teaching, publication) and the patient's right to withdraw.
- Using hospital devices or secure systems where available, and deleting images from personal phones once transferred to the record.
- Cropping out faces and identifying marks for teaching, and never posting identifiable images on public social media.
- Using secure messaging for clinical communication and avoiding names in group chats.
- Keeping records accurate, contemporaneous, legible, signed, timed and dated. Records must never be altered after the event; a late entry must be clearly marked as such with the time it was written.`,
        },
      ],
    },
    {
      title: 'End-of-Life Decisions, Futility and Palliative Surgery',
      content: `Surgeons care for many dying patients: those with advanced malignancy, overwhelming sepsis, severe burns, catastrophic trauma and end-stage organ failure. Knowing when not to operate, when to withdraw intensive treatment and how to support a good death is as much a surgical skill as operating.`,
      subsections: [
        {
          title: 'Withholding, withdrawing and futility',
          content: `There is no ethical difference between **withholding** a treatment that would not benefit the patient and **withdrawing** one that has failed to do so, although withdrawal often feels harder emotionally. Treatment is **futile** when it cannot achieve the goals of care, for example a laparotomy in a patient with established multi-organ failure and an unsalvageable bowel infarction, or resuscitation of a patient with full-thickness burns over most of the body surface in a setting without the resources for survival. A doctor is not obliged to provide treatment that he or she judges futile, but the decision must be made by senior clinicians, preferably by consensus, explained honestly and compassionately to the patient and family, and documented.

**Do Not Attempt Cardiopulmonary Resuscitation (DNACPR)** decisions apply only to CPR, not to other treatments. A patient with a DNACPR order may still receive antibiotics, fluids, analgesia and even surgery if appropriate; the order should be reviewed before an operation, because some reversible intraoperative arrests (for example from anaesthetic drugs) may justify a temporary change.

The **doctrine of double effect** permits giving adequate doses of opioids to relieve pain or breathlessness at the end of life even if they might hasten death, provided the intention is to relieve suffering and the dose is proportionate. Euthanasia and assisted suicide remain unlawful in Nigeria.`,
        },
        {
          title: 'Palliative surgery and breaking bad news',
          content: `Palliative surgery aims to relieve symptoms and improve quality of life rather than to cure: a diverting colostomy for an obstructing rectal cancer, a gastrojejunostomy for gastric outlet obstruction, a toilet mastectomy for a fungating breast cancer, or fixation of a pathological fracture. Its justification depends on a realistic estimate of benefit, expected survival and the patient's own goals. Operating to "do something" for a dying patient, without a clear symptomatic aim, is poor practice.

Breaking bad news is a skill that can be learned. The **SPIKES** protocol provides a structure:

1. Setting: a private room, seated, phone silenced, the patient's chosen support person present.
2. Perception: find out what the patient already knows or suspects.
3. Invitation: ask how much the patient wants to know.
4. Knowledge: give the information in small, clear pieces, avoiding jargon, after a warning shot.
5. Emotions: acknowledge and respond to emotion with empathy; allow silence.
6. Strategy and summary: agree a plan and the next contact.

In many Nigerian families, relatives ask that a diagnosis of cancer be hidden from the patient. The surgeon should explore their fears respectfully but recognise that the competent patient has the right to know, and that the patient may already suspect the truth. The usual resolution is to ask the patient directly how much he or she wishes to know and who should be involved, and to respect that choice. A patient may legitimately decline information; the family may not decline it on the patient's behalf.`,
        },
        {
          title: 'Brain death and organ donation',
          content: `Death diagnosed by neurological criteria (brainstem death) requires established preconditions (a known cause of irreversible brain damage, exclusion of sedative drugs, hypothermia and metabolic causes), followed by formal testing of brainstem reflexes and an apnoea test, usually by two senior doctors. Nigerian hospitals apply professional and institutional protocols, and families need careful explanation, because the concept is unfamiliar and the heart is still beating. The **National Health Act 2014** regulates the removal and transplantation of tissues and organs and prohibits their sale or commercial trading. Surgeons must never participate in organ trafficking or transplant tourism, and living donors must give free, informed consent without financial inducement.`,
        },
      ],
    },
    {
      title: 'Justice, Money and Access to Surgical Care',
      content: `Justice in surgery concerns who receives operations, in what order and at what cost. In Nigeria most patients still pay out of pocket for surgery, health insurance coverage remains limited despite the **National Health Insurance Authority Act 2022**, and the Lancet Commission on Global Surgery identified catastrophic expenditure from surgical care as a major cause of impoverishment in low- and middle-income countries. These facts create dilemmas that a UNTH surgeon faces daily.`,
      subsections: [
        {
          title: 'Ethical problems of payment',
          content: `- **Deposits before emergency care**: delaying resuscitation or emergency surgery until a deposit is paid conflicts with the National Health Act, with the duty of beneficence and with basic humanity. Emergency stabilisation must come first; payment arrangements follow.
- **Detention of patients for unpaid bills**: holding a discharged patient or a corpse until the bill is paid violates dignity and liberty and is widely condemned; hospitals should use social welfare units, payment plans and exemption schemes instead.
- **Choosing the cheaper operation**: a surgeon may legitimately offer a lower-cost alternative (for example, a locally made external fixator instead of an imported nail) if it is a reasonable option, but must explain its disadvantages honestly.
- **Self-referral to private practice**: diverting patients from the public hospital to one's own private clinic for personal profit is a conflict of interest prohibited by professional codes.
- **Inducements**: accepting gifts, travel or payments from implant and pharmaceutical companies in return for using their products compromises clinical judgement.`,
        },
        {
          title: 'Prioritisation and triage',
          content: `When theatre time, blood, intensive care beds or surgeons are scarce, priority should be determined by clinical urgency and expected benefit, not by wealth, status, ethnicity, religion or personal connection. Emergency classifications such as the NCEPOD categories (immediate, urgent, expedited and elective) provide a transparent basis for ordering cases.

In a **mass casualty incident**, ethics shifts from doing the best for each individual towards doing the greatest good for the greatest number. Triage categories (immediate, delayed, minimal and expectant) are applied, and patients with unsurvivable injuries in the circumstances may receive comfort care only. This utilitarian shift is ethically justified only when resources are genuinely overwhelmed, and it should end as soon as normal capacity returns.`,
        },
      ],
    },
    {
      title: 'Ethics of Surgical Training, Innovation and Research',
      content: `Every surgeon must learn on patients, and every new operation is first performed on someone. Surgical ethics therefore has to reconcile the needs of future patients (trained surgeons, better techniques) with the rights of the present patient (safe care, honest information).`,
      subsections: [
        {
          title: 'Training and the learning curve',
          content: `Trainees operating under supervision is accepted practice in teaching hospitals and benefits society. It is ethical when:

- Patients are told that they are in a teaching hospital and that trainees will be involved, with honest answers when they ask who will operate.
- The level of supervision matches the trainee's competence and the complexity of the case, assessed by tools such as procedure-based assessments and logbooks.
- The consultant remains accountable and available, and is present for cases beyond the trainee's competence.
- Examinations of anaesthetised patients by students (such as vaginal or rectal examinations) are performed only with specific prior consent.

Simulation, skills laboratories, cadaveric and animal models allow trainees to climb part of the learning curve before touching a patient, and are ethically preferable whenever available.`,
        },
        {
          title: 'Innovation and research',
          content: `Innovation is a planned deviation from standard practice intended to benefit an individual patient; research is a systematic investigation designed to produce generalisable knowledge. The boundary is blurred in surgery, because new operations are often introduced informally. The **IDEAL framework** (Idea, Development, Exploration, Assessment, Long-term study) describes the stages through which surgical innovations should pass, with increasing rigour and oversight.

Research on human subjects requires:

- Approval by a properly constituted **Health Research Ethics Committee**; in Nigeria the National Health Research Ethics Committee sets the national code and accredits institutional committees, such as that of UNTH.
- Free, informed, written consent, with the right to withdraw without penalty.
- A favourable balance of risk and benefit, scientific validity and fair selection of participants, avoiding exploitation of poor or vulnerable patients.
- Protection of confidentiality and honest reporting of results, including negative ones.

Research misconduct includes fabrication, falsification and plagiarism, and gift or ghost authorship. Publication of case reports and clinical photographs requires the patient's consent even when identifiers have been removed, according to the policies of most journals.`,
        },
      ],
    },
    {
      title: 'The Science of Patient Safety and Human Error',
      content: `Surgery is among the most hazardous areas of health care. A systematic review of in-hospital adverse event studies by de Vries and colleagues found a median of about 9% of admissions affected, of which over 40% were judged preventable, and operation-related events formed the largest single group. Weiser and colleagues estimated that more than 230 million major operations are performed worldwide each year, so even small percentages translate into millions of injured patients. Data from Nigeria and West Africa are more limited, but published audits from Nigerian teaching hospitals report problems with checklist compliance, surgical site infection, retained items and delayed emergency surgery, and the structural constraints (power failures, equipment shortages, staff shortages, long working hours) all increase risk.`,
      subsections: [
        {
          title: 'Reason\'s Swiss cheese model',
          content: `James Reason described two approaches to error. The **person approach** focuses on the unsafe acts of individuals (forgetfulness, inattention, carelessness) and responds with blame, retraining and disciplinary action. The **system approach** accepts that humans are fallible and errors are to be expected even in the best organisations, and asks why the defences failed.

In the Swiss cheese model, each defensive layer (protocols, equipment checks, the checklist, the count, the supervising consultant) is like a slice of cheese with holes. The holes arise from **active failures**, the unsafe acts of people at the sharp end, and from **latent conditions**, the hidden weaknesses created by designers, managers and policy (understaffing, poor equipment, unclear protocols, production pressure). An accident occurs when the holes in many slices momentarily line up, allowing a trajectory of accident opportunity. The lesson is that fixing one person rarely prevents recurrence, while closing latent holes protects everyone.`,
        },
        {
          title: 'Types of error',
          content: `| Type | Mechanism | Surgical example | Typical defence |
|---|---|---|---|
| Slip | Correct plan, wrong action from attention failure | Picking up the wrong syringe | Standardised labelling, read-back |
| Lapse | Correct plan, memory failure | Forgetting to give prophylactic antibiotic | Checklist, reminders |
| Rule-based mistake | Applying a bad rule, or a good rule in the wrong situation | Giving the standard gentamicin dose to a patient in renal failure | Protocols, decision support, training |
| Knowledge-based mistake | Wrong plan from inadequate knowledge in a novel situation | Misidentifying the common bile duct as the cystic duct | Critical View of Safety, call for help |
| Violation | Deliberate deviation from a rule | Skipping the time out "to save time" | Culture, leadership, accountability |

Violations are not always reckless; they are often "routine" workarounds that develop when rules are impractical. Understanding why staff violate a rule is the first step to redesigning it.`,
        },
        {
          title: 'Human factors in theatre',
          content: `**Human factors** (ergonomics) is the science of designing systems around human capabilities and limitations. Factors that increase error in surgery include:

- **Fatigue**: prolonged wakefulness impairs performance to an extent comparable to alcohol intoxication; long call duties and back-to-back emergency lists are a recognised hazard.
- **Stress and workload**: performance falls off at both very low and very high arousal; an overloaded registrar covering three wards and the emergency theatre is error-prone.
- **Interruptions and distractions**: phone calls and conversations during counts or drug preparation cause slips and lapses.
- **Hierarchy**: steep authority gradients stop junior staff from speaking up when they see a problem.
- **Equipment design**: devices with confusing interfaces, unlabelled syringes and look-alike drug ampoules invite error.
- **Cognitive biases**: anchoring on an early diagnosis, confirmation bias, plan continuation ("get-there-itis") and overconfidence.

High-reliability organisations, such as aviation and nuclear power, share characteristics that surgery has learned from: preoccupation with failure, reluctance to simplify, sensitivity to operations, commitment to resilience and deference to expertise rather than rank.`,
        },
      ],
    },
    {
      title: 'The WHO Surgical Safety Checklist',
      content: `The WHO Surgical Safety Checklist was developed in 2007–2008 as part of the Safe Surgery Saves Lives programme. It is a simple tool of 19 items that ensures essential safety steps are performed and, equally important, that the team communicates. In the landmark pilot study by Haynes and colleagues, published in the New England Journal of Medicine in 2009, introduction of the checklist in eight hospitals in eight cities, including high-, middle- and low-income settings, was associated with a fall in in-hospital death from 1.5% to 0.8% and in major complications from 11.0% to 7.0%. Later studies have generally confirmed benefit where the checklist is used properly, while showing that benefit depends on genuine team engagement rather than box-ticking.`,
      subsections: [
        {
          title: 'The three phases',
          content: `| Phase | Timing | Key items |
|---|---|---|
| Sign in | Before induction of anaesthesia | Patient identity, site, procedure and consent confirmed; site marked; anaesthesia machine and medication check complete; pulse oximeter on and functioning; known allergy; difficult airway or aspiration risk; risk of blood loss over 500 mL (7 mL/kg in children) with access and fluids planned |
| Time out | Before skin incision | All team members introduce themselves by name and role; surgeon, anaesthetist and nurse verbally confirm patient, site and procedure; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events reviewed by surgeon, anaesthetist and nursing team; essential imaging displayed |
| Sign out | Before the patient leaves the operating room | Nurse confirms name of procedure recorded; instrument, sponge and needle counts correct; specimen labelled, including patient name; equipment problems to be addressed; key concerns for recovery and management reviewed |

The checklist should be led by one designated coordinator, often the circulating nurse, and read aloud. The **pause** at time out is the critical moment: every person in the room stops other activity and listens.`,
        },
        {
          title: 'Why it works and why it fails',
          content: `The checklist works through two mechanisms: it prevents simple **omissions** (antibiotics not given, oximeter not attached) and it improves **teamwork and communication** (introductions make it easier for junior staff to speak up; the briefing on critical events shares mental models).

It fails when it is treated as paperwork rather than a conversation. Common failure modes are:

- Completing the form after the operation, or ticking boxes without the actual checks.
- Performing the time out while the surgeon is already scrubbing or draping, so that no one listens.
- Senior surgeons who refuse to participate, signalling to the team that the process does not matter.
- Lack of a functioning pulse oximeter, which is itself a latent hazard that the checklist exposes rather than solves.
- "Checklist fatigue" when the tool is made too long with local additions.

The WHO encourages local adaptation (for example, adding checks for VTE prophylaxis, implant availability or blood availability), but the core items must not be removed. In resource-limited theatres the checklist is arguably more valuable, not less, because it catches missing equipment and unprepared blood before the patient is committed to surgery. The Lifebox initiative, developed from the same programme, has distributed low-cost pulse oximeters to theatres in low- and middle-income countries.`,
        },
      ],
    },
    {
      title: 'Never Events and Specific Surgical Hazards',
      content: `Some incidents are so serious and so preventable that their occurrence signals a failure of basic safety systems. The term **never event** is used in England's National Health Service; the United States National Quality Forum uses **serious reportable events**. Surgical examples include wrong-site, wrong-procedure or wrong-patient surgery, wrong implant or prosthesis, retained foreign object after a procedure, and, in some lists, transfusion of ABO-incompatible blood and administration of medication by the wrong route.`,
      subsections: [
        {
          title: 'Wrong-site and wrong-patient surgery',
          content: `Wrong-site surgery includes the wrong side (laterality), wrong level (spine), wrong digit, wrong organ and wrong patient. Risk factors include bilateral structures, multiple procedures by multiple surgeons, emergency cases, unusual time pressure, unusual patient anatomy, changes to the list order, poor handwriting and abbreviations ("L" and "R"), and incomplete preoperative verification.

The **Universal Protocol**, introduced by the Joint Commission in the United States in 2004 and reflected in the WHO checklist, has three steps:

1. Preoperative verification of patient, procedure and site against the consent, notes and imaging, at booking, on admission and on arrival in theatre.
2. Marking of the operative site by the operating surgeon (or a responsible team member who will be present), with the patient awake and involved where possible, using an indelible mark that remains visible after skin preparation and draping.
3. A time out immediately before incision.

The mark should be an unambiguous arrow or initials at or near the incision site. An "X" should be avoided because it can mean "operate here" to one person and "not this side" to another. Patient identity is confirmed with at least two identifiers (for example, full name and hospital number or date of birth), never by bed number. In spinal surgery, intraoperative imaging confirms the level.`,
        },
        {
          title: 'Retained surgical items',
          content: `Swabs and gauze are the most frequently retained items, followed by instruments and needles. In the case-control study by Gawande and colleagues (NEJM, 2003), the risk of a retained item was increased by **emergency surgery**, an **unexpected change in the procedure** and **higher body-mass index**; strikingly, in most cases where a count had been done, the final count had been recorded as correct. Other risk factors include long operations, multiple teams, large blood loss and changes of nursing staff during the case.

Prevention rests on:

- Standardised counting of swabs, instruments, needles and other items at the start, before closure of a cavity, before closure of the wound and at skin closure, by two people aloud, with numbers recorded on a visible board.
- Using only X-ray-detectable swabs inside body cavities, and never cutting swabs or using non-detectable gauze in a wound.
- Handing over counts formally when nurses change.
- A methodical wound sweep by the surgeon before closure.

If a count is incorrect, the surgeon should stop closing, the team should recount and search the wound, the floor and the bins, and if the item is not found, an intraoperative radiograph should be obtained before the patient leaves theatre (unless the patient's instability makes that unsafe, in which case it is done as soon as possible). The discrepancy and the actions taken must be documented and reported. A retained item discovered later must be disclosed to the patient honestly, removed promptly and reported as a serious incident.`,
        },
        {
          title: 'Other preventable hazards',
          content: `| Hazard | Main risk factors | Key preventive measures |
|---|---|---|
| Surgical site infection | Contaminated surgery, diabetes, obesity, prolonged surgery, hypothermia, poor theatre discipline | Antibiotic prophylaxis ideally within 60 minutes before incision (WHO 2016 guidance allows up to 120 minutes, earlier for long infusions such as vancomycin), skin antisepsis, normothermia, glucose control, hair clipping rather than shaving |
| Venous thromboembolism | Major surgery, cancer, immobility, pelvic and lower-limb trauma, pregnancy | Risk assessment (e.g. Caprini), early mobilisation, mechanical and pharmacological prophylaxis |
| Medication error | Look-alike drugs, verbal orders, unlabelled syringes, poor handwriting | Label every syringe, read-back, allergy check, avoid abbreviations |
| Transfusion error | Sample mislabelling, bedside check omitted | Positive patient identification at sampling and transfusion, two-person bedside check |
| Surgical fire | Oxygen-enriched environment, alcohol skin preparation, diathermy or laser | Let antiseptic dry, minimise oxygen near the field, care with diathermy near airway |
| Diathermy burn | Poor plate contact, patient touching metal, monopolar use on appendages | Correct plate placement, bipolar on digits and penis, check equipment |
| Positioning injury | Long operations, lithotomy, poor padding | Padding of pressure points, limiting abduction of the arm, documented checks |
| Handover failure | Shift changes, verbal-only handover | Structured tools such as SBAR or I-PASS, written handover |

**SBAR** (Situation, Background, Assessment, Recommendation) is a simple structure for urgent calls; for example, a nurse calling a registrar about a postoperative patient with falling blood pressure. Structured handover tools reduce omissions at shift change, which is when information is most often lost.`,
        },
      ],
    },
    {
      title: 'Teamwork, Communication and Non-Technical Skills',
      content: `Analyses of surgical adverse events consistently find that failures of communication and teamwork contribute to a large proportion of them, more often than failures of technical skill. Surgery is a team activity, and the safe surgeon has **non-technical skills** as well as technical ones.`,
      subsections: [
        {
          title: 'The NOTSS framework',
          content: `The **Non-Technical Skills for Surgeons (NOTSS)** system, developed by Yule, Flin and colleagues at the University of Aberdeen and the Royal College of Surgeons of Edinburgh, describes four categories of behaviour that can be observed, rated and trained.

| Category | Elements | Example of good behaviour |
|---|---|---|
| Situation awareness | Gathering information, understanding it, projecting and anticipating | Watching the monitor and asking the anaesthetist about blood loss before it becomes critical |
| Decision making | Considering options, selecting and communicating an option, implementing and reviewing | Explaining to the team why the plan changes to damage control laparotomy |
| Communication and teamwork | Exchanging information, establishing shared understanding, coordinating activities | Briefing on expected critical steps at time out |
| Leadership | Setting and maintaining standards, supporting others, coping with pressure | Remaining calm and directing roles during massive haemorrhage |

The anaesthetic counterpart is ANTS (Anaesthetists' Non-Technical Skills), and theatre nurses have their own framework. Training in **crew resource management**, borrowed from aviation, uses simulation and debriefing to improve these skills.`,
        },
        {
          title: 'Speaking up and the authority gradient',
          content: `In many Nigerian theatres the hierarchy is steep: consultants rarely hear dissent from residents, and nurses may hesitate to challenge a surgeon. Yet the person who notices the wrong side, the missing swab or the falling saturation is often the most junior in the room. Surgeons should deliberately flatten the authority gradient by introducing themselves, inviting concerns at the briefing ("if anyone sees anything worrying, tell me"), and thanking people who speak up even when they are wrong.

Graded assertiveness tools help junior staff to escalate concern. One widely taught structure is **CUS** (I am Concerned; I am Uncomfortable; this is a Safety issue), and another is the two-challenge rule, by which a concern stated twice and ignored justifies escalation to a senior person. **Briefings** before a list and **debriefings** after it ("what went well, what could be improved, any equipment issues?") are among the simplest and most effective safety tools available to any theatre team.`,
        },
        {
          title: 'The surgeon\'s own wellbeing',
          content: `Burnout, characterised by emotional exhaustion, depersonalisation and a reduced sense of accomplishment, is common among surgeons and trainees worldwide and is associated with more errors and poorer patient experience. Contributing factors in Nigeria include long hours, frequent calls, staff shortages, poor remuneration, delayed salaries and the emigration of colleagues. Fatigue management (protected rest after night calls, avoiding elective operating after a sleepless night), peer support and access to confidential help are therefore safety measures, not luxuries. A surgeon who is too tired or unwell to operate safely has an ethical duty to say so.`,
        },
      ],
    },
    {
      title: 'When Things Go Wrong: Disclosure, Candour and Learning',
      content: `Despite every precaution, some patients will be harmed by their care. How the surgeon and the institution respond determines whether trust is preserved, whether the patient receives proper care and compensation, and whether the system learns. The response has four elements: care for the patient, open disclosure, reporting and investigation, and support for staff.`,
      subsections: [
        {
          title: 'Open disclosure and the duty of candour',
          content: `The **duty of candour** is the professional (and in some jurisdictions statutory) duty to be open and honest with patients when something goes wrong with their treatment that causes, or could cause, harm. It is grounded in respect for autonomy, in honesty, and in the patient's practical need to know what happened in order to make future decisions. The MDCN Code requires honesty in dealings with patients; concealment of an error is professional misconduct in itself.

The steps of disclosure are:

1. Attend first to the patient's clinical needs and safety, including correcting the harm where possible.
2. Disclose promptly, ideally within a day or two, at a planned meeting led by a senior clinician who knows the facts, in a private setting with a family member present if the patient wishes.
3. State the facts as they are known, without speculation and without blaming individuals; say what is not yet known and that it will be investigated.
4. Offer a sincere apology. An apology ("I am sorry this has happened to you") is not an admission of legal liability, and its absence is one of the commonest reasons patients and families give for going to court.
5. Explain what will be done for the patient now and what will be done to prevent recurrence.
6. Agree the next contact, document the conversation, and follow up with the results of the investigation.

Patients who are told the truth, given an apology and kept informed are, in general, more forgiving than those who discover concealment for themselves.`,
        },
        {
          title: 'Incident reporting and root cause analysis',
          content: `Every adverse event and near miss should be reported through the hospital's incident reporting system. Reporting is not an accusation; it is the raw material of organisational learning. Near misses are especially valuable, because they reveal holes in the defences without the cost of harm.

Serious incidents are investigated by **root cause analysis (RCA)**, a structured, multidisciplinary process that asks what happened, why it happened and what can be done to prevent it. Typical steps are:

1. Gather facts promptly: notes, equipment, staff accounts.
2. Construct a timeline of events.
3. Identify care delivery problems (what went wrong) and contributory factors (why), using tools such as the fishbone (Ishikawa) diagram, the "five whys" and frameworks that consider patient, task, individual, team, environment and organisational factors.
4. Identify the root causes, which are usually system issues rather than individual failures.
5. Make specific, measurable recommendations with owners and deadlines, and share the learning.

A good RCA does not end with "the nurse should be more careful". It ends with changes such as a new counting board, a revised handover form, a second pulse oximeter, or a rule that the time out cannot begin until the surgeon is present.`,
        },
        {
          title: 'Just culture and the second victim',
          content: `A **just culture** balances a non-punitive response to honest error with accountability for reckless behaviour. A widely used model distinguishes three types of behaviour:

| Behaviour | Description | Appropriate response |
|---|---|---|
| Human error | Inadvertent slip, lapse or mistake | Console the person; fix the system |
| At-risk behaviour | A choice that increases risk where the risk is not recognised or is mistakenly believed justified (often a normalised shortcut) | Coach; remove incentives for the shortcut |
| Reckless behaviour | Conscious disregard of a substantial and unjustifiable risk | Disciplinary action is appropriate |

Staff involved in a serious incident often suffer guilt, anxiety, sleeplessness and loss of confidence. This has been called the **second victim** phenomenon (some now prefer other terms out of respect for patients, who remain the first victims). Departments should offer peer support, debriefing and time off where needed, and should avoid public blame.`,
        },
        {
          title: 'Raising concerns about a colleague',
          content: `A surgeon who believes that a colleague is impaired (by alcohol, drugs, illness or exhaustion), persistently performing below a safe standard, or behaving dishonestly has a duty to act, because patients' safety outweighs loyalty to a colleague. Silence in such cases has been a recurring finding in major inquiries into surgical harm in several countries.

A proportionate, staged approach is:

1. If a patient is in immediate danger (for example, an intoxicated surgeon about to operate), stop the procedure safely and call the senior on call or the head of department at once.
2. Otherwise, check the facts and, where it is safe, speak privately to the colleague first.
3. If the concern persists, raise it with the head of department, the clinical director or the chairman of the medical advisory committee, keeping a factual written record.
4. If local routes fail or are compromised, escalate to the hospital management and, for serious professional misconduct, to the MDCN.

Concerns should be raised honestly and in good faith, about conduct rather than personality. An impaired colleague is also a person who needs help, and the aim is safe practice, not punishment.

**Chaperones and boundaries**: intimate examinations (breast, genital, rectal) should be offered with a chaperone, whose name is recorded, and a sexual or improper emotional relationship with a patient is serious professional misconduct under the MDCN Code.`,
        },
        {
          title: 'Negligence and medico-legal processes in Nigeria',
          content: `To succeed in a claim of **clinical negligence**, the patient must prove four elements: that the doctor owed a **duty of care**; that the doctor **breached** that duty by falling below the standard of a reasonably competent practitioner in that specialty; that the breach **caused** the harm (causation); and that the patient suffered **damage**. Nigerian courts have generally drawn on English common law, including the Bolam test, when judging the standard of care; under the later Bolitho qualification, a body of professional opinion relied upon must also be logical and defensible.

Complaints about professional conduct may be investigated by the MDCN's investigating panel and heard by the Medical and Dental Practitioners Disciplinary Tribunal, whose sanctions range from admonition to suspension or removal from the register. Hospitals may also conduct internal inquiries, and criminal proceedings may follow in cases of gross negligence causing death. The best protections for a surgeon are good communication, valid consent, honest disclosure, contemporaneous records and practice within competence.`,
        },
      ],
    },
    {
      title: 'Quality Improvement, Audit and Classifying Complications',
      content: `Quality in health care has been defined by the Institute of Medicine in six domains: care should be **safe, effective, patient-centred, timely, efficient and equitable**. Donabedian's model describes quality in terms of **structure** (buildings, staff, equipment), **process** (what is done, such as checklist compliance or antibiotic timing) and **outcome** (mortality, complications, patient-reported results). Improving surgical quality requires measuring all three honestly.`,
      subsections: [
        {
          title: 'Clinical audit and the PDSA cycle',
          content: `**Clinical audit** compares current practice with an agreed standard and implements change. The audit cycle has five steps: choose a topic and standard; measure current practice; compare with the standard; implement change; and re-audit to confirm improvement. An example suitable for a resident at UNTH would be the proportion of elective clean-contaminated operations in which prophylactic antibiotic was given within 60 minutes before incision, compared against a standard of 100%.

**Quality improvement (QI)** uses small, rapid tests of change. The **Plan–Do–Study–Act (PDSA)** cycle, from the Model for Improvement, asks three questions: what are we trying to accomplish, how will we know a change is an improvement, and what change can we make that will result in improvement? Changes are tested on a small scale, results are plotted over time (run charts or statistical process control charts), and successful changes are scaled up. Audit and research differ: audit measures against a known standard, research generates new knowledge, and research requires ethics committee approval while audit usually requires only registration with the hospital's audit or quality unit.`,
        },
        {
          title: 'Morbidity and mortality meetings',
          content: `The departmental **morbidity and mortality (M&M) meeting** is the traditional forum for surgical learning from complications and deaths. To be effective, it should be regular, structured, protected from blame and focused on lessons and actions. Each case should be presented with the facts, the complication graded, contributing factors discussed (patient, disease, surgeon, team, system) and preventability judged, with actions assigned and followed up. An M&M meeting that becomes an occasion for humiliating trainees discourages honest reporting and defeats its own purpose.`,
        },
        {
          title: 'Clavien–Dindo classification',
          content: `Complications must be graded consistently to allow audit and comparison. The **Clavien–Dindo classification** (Dindo, Demartines and Clavien, 2004) grades complications according to the therapy needed to treat them.

| Grade | Definition | Example |
|---|---|---|
| I | Any deviation from the normal postoperative course without need for pharmacological, surgical, endoscopic or radiological intervention (antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy and bedside opening of a wound infection are allowed) | Superficial wound infection opened on the ward |
| II | Requiring pharmacological treatment beyond grade I, including blood transfusion and total parenteral nutrition | Pneumonia treated with antibiotics |
| IIIa | Requiring surgical, endoscopic or radiological intervention not under general anaesthesia | Ultrasound-guided drainage of a collection under local anaesthesia |
| IIIb | Requiring intervention under general anaesthesia | Relaparotomy for anastomotic leak |
| IVa | Life-threatening complication requiring intensive care, single organ dysfunction (including dialysis) | Acute kidney injury requiring dialysis |
| IVb | Life-threatening complication with multi-organ dysfunction | Septic shock with respiratory and renal failure |
| V | Death of the patient | Death from pulmonary embolism |

The suffix "d" (for disability) is added when a complication persists at discharge, such as a recurrent laryngeal nerve palsy. The Comprehensive Complication Index combines all complications in a patient into a single score from 0 to 100.`,
        },
        {
          title: 'Outcome measurement and global surgery indicators',
          content: `Surgical outcome programmes, such as the American College of Surgeons' National Surgical Quality Improvement Program (NSQIP), collect risk-adjusted outcome data and feed them back to hospitals. Simpler measures can be used where resources are limited: the Surgical Apgar Score (based on estimated blood loss, lowest mean arterial pressure and lowest heart rate during surgery) predicts postoperative complications and requires no extra equipment.

The Lancet Commission on Global Surgery proposed six indicators for national surgical systems: access to timely essential surgery within two hours, the specialist surgical workforce density, surgical volume, perioperative mortality rate, protection against impoverishing expenditure and protection against catastrophic expenditure. Perioperative mortality rate is a basic quality indicator that every Nigerian hospital can and should measure. Many countries now develop National Surgical, Obstetric and Anaesthesia Plans; Nigeria developed such a plan, and surgeons are encouraged to know its priorities and contribute to its implementation.`,
        },
      ],
    },
    {
      title: 'Ethics and Safety in Resource-Limited Practice',
      content: `Most of the ethical and safety principles taught in high-income settings apply in Nigeria, but they must be practised in an environment of scarce resources, frequent power interruptions, staff shortages, out-of-pocket payment and limited intensive care. This does not lower the ethical standard; it changes how the standard is met.`,
      subsections: [
        {
          title: 'Practical safety in a Nigerian theatre',
          content: `- **Use the checklist every time**, including at night and for emergencies; it costs nothing and it exposes missing equipment and blood before the patient is committed.
- **Pulse oximetry is non-negotiable**: no general or regional anaesthetic should be given without a functioning oximeter. A theatre without one has an unacceptable latent hazard.
- **Plan for power failure**: confirm generator or inverter backup and have a head torch or battery lamp available for every emergency case.
- **Blood availability**: confirm grouped and cross-matched blood, or a plan for it, before major surgery; involve family donors early and ethically, without coercion.
- **Sterilisation**: confirm indicator strips on instrument packs; where autoclaves are unreliable, escalate rather than accept unsterile instruments.
- **Counts with limited staff**: when only one nurse is available, the surgeon should take part in the count aloud, and swab use should be restricted to radio-opaque swabs.
- **Documentation**: handwritten notes must still be legible, signed, timed and dated; write the operation note before leaving theatre.
- **Operating within competence**: in a district hospital or during strikes, surgeons may be pushed to operate beyond their training; the ethical choice may be to stabilise and refer, even when referral is difficult.`,
        },
        {
          title: 'Ethical judgement under scarcity',
          content: `Scarcity forces explicit choices. A surgeon may have to decide which of two patients gets the last unit of blood, whether to admit a patient with a poor prognosis to the only ventilator, or whether a family's limited money is better spent on one operation than another. The ethical approach is to make such choices transparently, on clinical grounds, by the most senior available clinicians, consistent with written hospital policy where it exists, and to document the reasoning. Personal relationships, payment status or social standing must never determine access to life-saving care.

Surgical missions and visiting teams raise their own ethical issues: they must work under local registration and supervision, operate only on patients who will receive adequate follow-up, train local staff rather than replace them, and avoid using local patients for practice on procedures the visitors would not be permitted to perform at home.`,
        },
        {
          title: 'Building a safety culture locally',
          content: `Many safety improvements in Nigerian hospitals have been achieved with modest resources: adopting and auditing the checklist, standardising swab counting boards, introducing structured handover in surgical wards, holding regular blame-free M&M meetings, and training staff in teamwork. The resident's role is to model these behaviours: to introduce oneself at the time out, to stop and count when asked, to report near misses, to tell patients the truth, and to propose small audits that improve care. Culture changes one theatre, one ward and one team at a time.`,
        },
      ],
    },
  ],

  keyPoints: [
    'The four principles (autonomy, beneficence, non-maleficence, justice) structure ethical reasoning but frequently conflict; good practice makes the conflict explicit and justifies the resolution.',
    'Valid consent requires capacity, adequate information and voluntariness; it is a process, and the signed form is only evidence of that process.',
    'Capacity is presumed in adults, is decision- and time-specific, and requires understanding, retention, weighing and communication; an unwise decision does not prove incapacity.',
    'Disclosure follows the material risk standard of Montgomery: what a reasonable person in the patient\'s position, or this particular patient, would consider significant, including alternatives and no treatment.',
    'In emergencies a patient lacking capacity may receive treatment immediately necessary to save life or prevent serious deterioration, but a valid advance refusal must be respected.',
    'A competent adult, including a pregnant woman and a Jehovah\'s Witness, may refuse treatment; parents cannot refuse life-saving treatment on behalf of a child.',
    'Confidentiality may be breached only with consent, for the care team, by legal requirement, for safeguarding, or in the serious public interest, and then only to the extent necessary; clinical photographs are personal health data.',
    'Most harm results from system failures (latent conditions) combining with active failures, as in Reason\'s Swiss cheese model; blame rarely prevents recurrence.',
    'The WHO Surgical Safety Checklist has three phases (sign in, time out, sign out) and was associated with substantial reductions in death and complications in the 2009 multinational study.',
    'Wrong-site surgery is prevented by verification, surgeon-performed site marking with the patient awake, and a genuine time out; retained items are prevented by standardised counts and radiography for any unresolved discrepancy.',
    'When harm occurs, disclose promptly and honestly, apologise, explain the next steps, report the incident and investigate the system through root cause analysis within a just culture.',
    'Complications should be graded with the Clavien–Dindo classification and reviewed in blame-free M&M meetings and audits linked to measurable action.',
  ],

  examTips: [
    'In ethics viva questions, structure the answer: identify the principles in conflict, assess capacity, state the relevant law and MDCN guidance, consider the patient\'s wishes and family context, then give a clear decision and how you would document it.',
    'Know the three elements of valid consent and the four components of capacity by heart; examiners expect them listed precisely.',
    'Be able to name and contrast Bolam, Montgomery and Canterbury v Spence, and the Nigerian Okonkwo case on refusal of blood by a competent adult.',
    'Memorise the items of the three phases of the WHO checklist and the headline results of Haynes and colleagues (death about 1.5% to 0.8%, major complications about 11% to 7%).',
    'For the incorrect count scenario, the expected answer is: stop closure, recount, search the field and surroundings, obtain an intraoperative radiograph if not found, document and report, and disclose.',
    'Distinguish complication, adverse event, error, near miss and negligence; candidates often use them interchangeably and lose marks.',
    'Be ready to grade a described complication with Clavien–Dindo, especially the distinction between IIIa (no general anaesthetic) and IIIb (under general anaesthetic) and the "d" suffix.',
  ],

  clinicalPearls: [
    'If a patient asks "will you be doing my operation?", answer truthfully; trust lost through evasion is far harder to rebuild than any disappointment.',
    'Mark the operative site in the ward with the patient awake and watching; a mark made in the anaesthetic room on an unconscious patient defeats much of its purpose.',
    'The person who stops the time out because something feels wrong should be thanked publicly, even if the concern turns out to be unfounded.',
    'When counting is interrupted by an emergency, assume the count is wrong until proved otherwise and obtain a radiograph before the patient leaves theatre if any doubt remains.',
    'With Jehovah\'s Witness patients, discuss each blood product and technique individually in private; many accept fractions or cell salvage that a general refusal form does not capture.',
    'A family asking you to hide a cancer diagnosis is usually acting out of love and fear; ask the patient, with the family present if he or she wishes, how much he or she wants to know.',
    'Write the operation note, including any intraoperative difficulty and the counts, before leaving theatre; notes written days later are less accurate and less credible.',
    'An apology is not an admission of liability, and its absence is one of the commonest reasons patients and families go to law.',
  ],

  commonMistakes: [
    'Delegating consent for a major operation to the most junior doctor, who cannot explain the procedure or its risks.',
    'Writing "risks explained" on the consent form without listing the specific risks, alternatives and the patient\'s questions.',
    'Accepting a relative\'s consent or refusal on behalf of a competent adult, or speaking only to the family and never to the patient.',
    'Treating an unwise decision as evidence of incapacity, instead of assessing the four components of capacity for that specific decision.',
    'Completing the WHO checklist as paperwork after the operation, or performing the time out while the surgeon is not present or not listening.',
    'Closing the wound despite an unresolved count discrepancy because the patient is "stable" and the list is long.',
    'Delaying emergency care for a deposit or, in a gunshot victim, for a police report, contrary to Nigerian law.',
    'Responding to an adverse event by blaming the individual at the sharp end rather than investigating the latent conditions that allowed it.',
    'Sharing identifiable clinical photographs in social media or messaging groups without consent.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on surgical ethics, patient safety and the surgical team.`,
    `Beauchamp TL, Childress JF. Principles of Biomedical Ethics. 8th ed. New York: Oxford University Press; 2019.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `World Health Organization. Global Patient Safety Action Plan 2021–2030: Towards Eliminating Avoidable Harm in Health Care. Geneva: WHO; 2021.`,
    `Kohn LT, Corrigan JM, Donaldson MS, editors. To Err Is Human: Building a Safer Health System. Institute of Medicine. Washington, DC: National Academy Press; 2000.`,
    `Reason J. Human error: models and management. BMJ. 2000;320(7237):768–770.`,
    `Gawande AA, Studdert DM, Orav EJ, Brennan TA, Zinner MJ. Risk factors for retained instruments and sponges after surgery. N Engl J Med. 2003;348(3):229–235.`,
    `Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.`,
    `de Vries EN, Ramrattan MA, Smorenburg SM, Gouma DJ, Boermeester MA. The incidence and nature of in-hospital adverse events: a systematic review. Qual Saf Health Care. 2008;17(3):216–223.`,
    `Weiser TG, Regenbogen SE, Thompson KD, et al. An estimation of the global volume of surgery: a modelling strategy based on available data. Lancet. 2008;372(9633):139–144.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Yule S, Flin R, Paterson-Brown S, Maran N. Non-technical skills for surgeons in the operating room: a review of the literature. Surgery. 2006;139(2):140–149.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11 (UK Supreme Court).`,
    `Bolam v Friern Hospital Management Committee [1957] 1 WLR 582; Bolitho v City and Hackney Health Authority [1998] AC 232 (House of Lords, 1997).`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206 (Supreme Court of Nigeria).`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria. 2008 ed. Abuja: MDCN.`,
    `Federal Republic of Nigeria. National Health Act, 2014; Child Rights Act, 2003; Compulsory Treatment and Care for Victims of Gunshots Act, 2017; Nigeria Data Protection Act, 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old trader is listed for elective open inguinal hernia repair. On the morning of surgery the house officer, who has never assisted at the operation, brings him a consent form, tells him it is "a small operation" and asks him to sign. The registrar notices this. What is the most appropriate action?`,
      options: [
        `Accept the signed form, because a signature makes consent legally valid`,
        `Ask the anaesthetist to confirm consent in the anaesthetic room after premedication`,
        `Personally discuss the operation, its material risks and alternatives with the patient and document the discussion before surgery`,
        `Postpone the operation for six weeks so that consent can be taken in the outpatient clinic`,
        `Ask the patient's wife to countersign the form as a witness to strengthen it`,
      ],
      correctAnswer: 2,
      explanation: `Consent is a process, and the form is only evidence of it. It should be taken by someone capable of performing the operation or trained to explain it, including common risks (pain, haematoma, infection) and serious ones (recurrence, chronic groin pain, testicular complications), alternatives and the role of trainees. The registrar can remedy the deficiency now. Consent after premedication is of doubtful validity. Postponing for weeks is unnecessary if a proper discussion is possible. A spouse's signature adds nothing to a competent adult's consent.`,
    },
    {
      id: 'q2',
      question: `A 70-year-old man with a gangrenous foot from diabetic vascular disease is advised a below-knee amputation. He is alert, oriented, can explain the risk of sepsis and death if he declines, but says he would rather die "with both legs" and refuses. His children insist that the surgeon operate anyway. What is the correct course?`,
      options: [
        `Respect his refusal, document the discussion, continue other care and offer to revisit the decision`,
        `Operate, because the children's consent overrides an elderly patient's refusal`,
        `Declare him incompetent because his decision is irrational`,
        `Obtain a court order to operate in his best interests`,
        `Discharge him because he has refused the recommended treatment`,
      ],
      correctAnswer: 0,
      explanation: `He demonstrates all four components of capacity: understanding, retention, weighing and communicating the decision. A competent adult may refuse even life-saving surgery, and an unwise decision does not prove incapacity. Relatives cannot consent on behalf of a competent adult. A court order is inappropriate where capacity exists. Discharging him abandons him; the surgeon should continue antibiotics, analgesia, wound care and palliative support, explore his reasons, and keep the door open for him to change his mind.`,
    },
    {
      id: 'q3',
      question: `A 28-year-old woman is listed for thyroidectomy. She asks how often the voice is affected. The surgeon thinks the risk of permanent recurrent laryngeal nerve palsy is about 1% and that most colleagues would not mention it. She is a professional singer. Under the current standard of disclosure, which statement is correct?`,
      options: [
        `The risk need not be disclosed because a responsible body of surgeons would not mention it`,
        `The risk need not be disclosed because risks below a fixed percentage threshold are exempt`,
        `Disclosure may be withheld under the therapeutic exception to avoid anxiety`,
        `The risk must be disclosed because this particular patient would consider it significant`,
        `Only temporary voice change needs to be mentioned, not permanent palsy`,
      ],
      correctAnswer: 3,
      explanation: `Under Montgomery (2015), a risk is material if a reasonable person in the patient's position would attach significance to it, or if the doctor knows or should know that this particular patient would. A singer who asks about her voice clearly would. The Bolam professional standard no longer governs disclosure in UK law and is the basis of option A. There is no percentage threshold. The therapeutic exception is very narrow and cannot be used to avoid anxiety or refusal.`,
    },
    {
      id: 'q4',
      question: `A 23-year-old man is brought unconscious after a road crash with a ruptured spleen and falling blood pressure. No relatives are present and he carries no advance directive. Which action is most appropriate?`,
      options: [
        `Wait until a relative arrives to sign the consent form`,
        `Proceed with emergency laparotomy in his best interests and document why consent could not be obtained`,
        `Ask two nurses to sign the consent form on his behalf`,
        `Seek a court order before operating`,
        `Transfuse and observe, deferring laparotomy until he can consent`,
      ],
      correctAnswer: 1,
      explanation: `When a patient lacks capacity and delay would cause death or serious deterioration, treatment immediately necessary may be given under the doctrine of necessity in his best interests. The notes should record the emergency, the reasons, the treatment and later discussion with the patient. Waiting for relatives or a court would be dangerous, and relatives of an adult cannot legally consent anyway. Nurses' signatures do not create consent. Deferring laparotomy in a haemodynamically unstable splenic injury exposes him to avoidable death.`,
    },
    {
      id: 'q5',
      question: `A 6-year-old girl needs an urgent laparotomy for intussusception with features of bowel ischaemia and is likely to need transfusion. Her parents, both Jehovah's Witnesses, consent to the laparotomy but refuse blood. Her haemoglobin is 6 g/dL and she is tachycardic. What is the most appropriate approach?`,
      options: [
        `Cancel the operation because the parents have not given full consent`,
        `Operate but withhold blood under all circumstances to respect the parents' religion`,
        `Transfer the child to another hospital so that the parents can find a surgeon who agrees`,
        `Ask the child whether she wants a blood transfusion and follow her answer`,
        `Use blood-conserving measures but transfuse if necessary to save life, informing the parents and seeking legal support where time allows`,
      ],
      correctAnswer: 4,
      explanation: `The child's best interests are paramount. Parents may refuse treatment for themselves, but not life-saving treatment for a child who cannot yet make her own choice. The team should minimise blood use (haemostasis, tranexamic acid) and respect parental wishes as far as possible, but transfuse if necessary to save life, acting under necessity in an emergency and seeking a court order when time permits. Cancelling or transferring an unstable child risks death. A 6-year-old cannot give valid consent to such a decision.`,
    },
    {
      id: 'q6',
      question: `A 34-year-old woman with a strangulated umbilical hernia is competent and agrees to surgery. Her husband arrives and refuses to sign, saying he must approve any operation on his wife. What should the surgeon do?`,
      options: [
        `Postpone surgery until the husband agrees`,
        `Proceed with the woman's own valid consent, while trying to explain the situation to the husband`,
        `Ask the woman's father to sign instead of the husband`,
        `Refer the matter to the hospital's legal department before any surgery`,
        `Proceed only if the hospital ethics committee approves`,
      ],
      correctAnswer: 1,
      explanation: `A competent adult woman consents to her own treatment. Spousal consent is not legally required for her operation, although involving the husband respectfully is good practice and may reduce conflict. Delaying a strangulated hernia while seeking his agreement, the father's signature, legal advice or ethics committee review risks bowel gangrene and death. The surgeon should document her consent, her capacity and the husband's objection, and support her decision.`,
    },
    {
      id: 'q7',
      question: `At the time out before a right inguinal hernia repair, the scrub nurse notices that the site mark is on the left groin, while the consent form says right. The surgeon says he examined the patient yesterday and is sure it is the right side. What is the safest next step?`,
      options: [
        `Proceed on the right side because the consent form is the legal document`,
        `Proceed on the left side because the mark is what the team must follow`,
        `Proceed on the right after re-marking it while the patient is asleep`,
        `Stop, resolve the discrepancy by checking the notes and examining the patient, and if necessary wake the patient or delay until it is certain`,
        `Operate on both sides to be safe`,
      ],
      correctAnswer: 3,
      explanation: `Any discrepancy between consent, notes and mark at the time out means verification has failed and the procedure must not proceed until the correct site is confirmed from independent sources: clinic notes, examination findings (a reducible hernia may be palpable under anaesthesia) and, where possible, the patient. Proceeding on the surgeon's memory or a single document invites wrong-site surgery. Re-marking an anaesthetised patient without resolving the cause is unsafe. Operating on both sides inflicts unconsented harm.`,
    },
    {
      id: 'q8',
      question: `At the end of an emergency laparotomy at 03:00 for a perforated duodenal ulcer in an obese patient, the scrub nurse reports the swab count is one short. A search of the field and the floor does not find it. The patient is stable. What should happen next?`,
      options: [
        `Obtain an intraoperative abdominal radiograph before the patient leaves theatre, then document and report`,
        `Close the abdomen and arrange an abdominal radiograph the next morning`,
        `Record the count as correct because the swab was probably discarded in the bin`,
        `Close and re-explore the abdomen only if the patient develops symptoms`,
        `Close the abdomen because counts are frequently wrong at night`,
      ],
      correctAnswer: 0,
      explanation: `Emergency surgery and high body-mass index are recognised risk factors for retained items. With an unresolved discrepancy in a stable patient, an intraoperative radiograph should be taken before the patient leaves theatre, ideally before final closure, using radio-opaque swabs. The discrepancy and actions must be documented and reported. Delaying imaging, waiting for symptoms or falsifying the count exposes the patient to a retained swab and is dishonest. Night-time miscounts are a reason for more care, not less.`,
    },
    {
      id: 'q9',
      question: `A department reviews a case in which a patient underwent an operation on the wrong finger. The investigation finds the list was changed late, the site was marked with an "X", the time out was done while the surgeon was scrubbing, and the nurse who noticed the mark felt unable to challenge the consultant. Which conclusion best reflects a systems approach?`,
      options: [
        `The operating surgeon should be suspended because the event was a never event`,
        `The nurse should be disciplined for failing to speak up`,
        `The event was an unavoidable complication of hand surgery`,
        `The marking was correct and the error lay only with the operating surgeon's attention`,
        `Several latent conditions combined with active failures, and changes to marking practice, the time out and speaking-up culture are needed`,
      ],
      correctAnswer: 4,
      explanation: `Reason's model explains accidents as holes in several defences lining up. Here latent conditions (late list changes, an ambiguous "X" mark, a time out without the surgeon's attention, a steep hierarchy) combined with the active error. Fixing the system protects all future patients. Suspending the surgeon or disciplining the nurse addresses individuals without removing the holes and discourages reporting. Wrong-site surgery is preventable, not an inherent complication. An "X" mark is ambiguous and should be replaced by an arrow or initials.`,
    },
    {
      id: 'q10',
      question: `Which set of items correctly belongs to the time out phase of the WHO Surgical Safety Checklist?`,
      options: [
        `Anaesthesia machine check, pulse oximeter functioning, known allergy`,
        `Instrument and swab counts, specimen labelling, equipment problems`,
        `Team introductions, confirmation of patient, site and procedure, antibiotic prophylaxis given, anticipated critical events`,
        `Patient identity confirmed by bed number, consent signed by relative, fasting status`,
        `Postoperative analgesia plan, discharge date and follow-up arrangements`,
      ],
      correctAnswer: 2,
      explanation: `Time out occurs before skin incision and includes introductions by name and role, verbal confirmation of patient, site and procedure, antibiotic prophylaxis within the previous 60 minutes, review of anticipated critical events and display of essential imaging. Option A lists sign in items, done before induction. Option B lists sign out items, before the patient leaves theatre. Bed numbers are not valid identifiers and relatives do not consent for competent adults. Discharge planning is not a checklist item.`,
    },
    {
      id: 'q11',
      question: `A hospital introduces the WHO checklist. Six months later an audit shows 98% of forms are completed, but direct observation finds that the time out is usually performed after incision and the surgeon rarely participates. Complication rates are unchanged. What is the most likely explanation?`,
      options: [
        `The checklist is being used as paperwork rather than as a team communication tool`,
        `The checklist is not effective in Nigerian hospitals`,
        `The checklist only reduces mortality, not complications`,
        `Form completion of 98% is too low to show benefit`,
        `The checklist works only when performed by the anaesthetist alone`,
      ],
      correctAnswer: 0,
      explanation: `The benefit of the checklist depends on real performance of the checks at the right time and on the engagement of the whole team, particularly the surgeon. Ticking boxes after incision catches no omissions and builds no shared understanding. The original multinational study included low-income sites and showed reductions in both death and complications. Paper compliance of 98% says nothing about real compliance. The checklist is designed to be led by a coordinator with all three disciplines participating.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old woman develops a pelvic collection after an abdominal hysterectomy. It is drained percutaneously under ultrasound guidance with local anaesthesia, and she recovers fully. What is the Clavien–Dindo grade of this complication?`,
      options: [
        `Grade I`,
        `Grade II`,
        `Grade IIIb`,
        `Grade IVa`,
        `Grade IIIa`,
      ],
      correctAnswer: 4,
      explanation: `Clavien–Dindo grade III complications require surgical, endoscopic or radiological intervention. IIIa is intervention not under general anaesthesia, as with image-guided drainage under local anaesthesia; IIIb is intervention under general anaesthesia, such as relaparotomy. Grade I requires no specific intervention beyond simple measures, and grade II requires drugs, transfusion or parenteral nutrition. Grade IV involves life-threatening organ dysfunction requiring intensive care. The "d" suffix would be added only if disability persisted at discharge.`,
    },
    {
      id: 'q13',
      question: `During a cholecystectomy, the common bile duct is divided after being mistaken for the cystic duct. The surgeon recognises the injury the next day. Which response best meets the duty of candour?`,
      options: [
        `Describe the event to the patient as an expected complication of the disease`,
        `Wait for the outcome of the internal investigation before telling the patient anything`,
        `Arrange prompt senior-led disclosure of the facts, apologise, explain the plan for repair or referral, and document the meeting`,
        `Tell only the family, because the news may distress the patient`,
        `Avoid apologising, because an apology is an admission of legal liability`,
      ],
      correctAnswer: 2,
      explanation: `The duty of candour requires prompt, honest disclosure of harm, a sincere apology, explanation of next steps (often referral to a hepatobiliary centre) and documentation, with follow-up after investigation. Describing an iatrogenic injury as a feature of the disease is dishonest. Waiting for the investigation delays information the patient needs now; facts known can be shared and unknowns acknowledged. A competent patient should be told directly. An apology is not an admission of liability and reduces, rather than increases, the likelihood of litigation.`,
    },
    {
      id: 'q14',
      question: `A theatre nurse, rushing to start a list, routinely skips the pre-incision antibiotic check because "the anaesthetist always gives it". On one occasion the antibiotic is omitted and the patient develops a deep wound infection. Under a just culture model, how is the nurse's behaviour best classified and managed?`,
      options: [
        `Human error, managed by consoling the nurse only`,
        `Reckless behaviour, managed by dismissal`,
        `Negligence, managed by reporting to the police`,
        `At-risk behaviour, managed by coaching and removing the pressures that encourage the shortcut`,
        `No error, because antibiotic prophylaxis is the anaesthetist's sole responsibility`,
      ],
      correctAnswer: 3,
      explanation: `A just culture distinguishes human error (inadvertent, console), at-risk behaviour (a drift into a shortcut whose risk is underestimated, coach) and reckless behaviour (conscious disregard of substantial risk, discipline). A normalised shortcut taken under time pressure is classic at-risk behaviour; the response is coaching and fixing the production pressure and checklist process. Dismissal is disproportionate and discourages reporting. Police involvement is inappropriate. Safety checks are shared team responsibilities, which is why the checklist requires verbal confirmation.`,
    },
    {
      id: 'q15',
      question: `A 55-year-old man is found to have an advanced gastric cancer. Before the ward round, his sons ask the surgeon not to tell him the diagnosis because "he will lose hope and die quickly". He is fully competent. What is the most appropriate response?`,
      options: [
        `Agree, and tell the patient he has a stomach ulcer`,
        `Acknowledge their concern, then ask the patient how much he wishes to know and who he wants involved, and respect his choice`,
        `Insist on telling him everything immediately in front of the sons`,
        `Ask the hospital ethics committee to decide what he should be told`,
        `Refuse to discuss anything with the family and transfer his care`,
      ],
      correctAnswer: 1,
      explanation: `The competent patient has a right to information about his own condition, but also a right to decline it or to delegate discussion to his family. The surgeon should respect the family's love and fear, then ask the patient directly how much he wants to know and who should be present, and follow that choice. Lying about the diagnosis breaches honesty and autonomy. Forcing full disclosure ignores his preferences. Ethics committees advise but do not replace this conversation. Refusing the family is unnecessary.`,
    },
    {
      id: 'q16',
      question: `A plastic surgery resident photographs a child's burn contracture on his personal phone and shares it in a 200-member residents' WhatsApp group for teaching. The face is visible. The parents had consented to treatment but not to photography. Which statement is correct?`,
      options: [
        `This is acceptable because the group consists only of doctors`,
        `This is acceptable because consent to treatment includes consent to photography`,
        `This is acceptable if the photograph is deleted after a week`,
        `This is a breach of confidentiality and data protection that requires removal, disclosure and reporting`,
        `This is acceptable because the patient is a child and the parents cannot object`,
      ],
      correctAnswer: 3,
      explanation: `Clinical photographs are sensitive personal health data under the Nigeria Data Protection Act 2023 and the MDCN Code. Photography and its use for teaching require specific consent, separate from consent to treatment, and images should be de-identified and kept on secure systems. Sharing an identifiable image of a child widely, even among doctors, breaches confidentiality. The resident should remove it, ask members to delete it, report the incident and be honest with the parents. Parents of a child do have the right to object.`,
    },
    {
      id: 'q17',
      question: `A 26-year-old man with a gunshot wound to the abdomen arrives at the emergency department. The triage officer says the hospital policy is not to treat gunshot victims until a police report and a deposit are presented. He is pale and tachycardic. What should the surgical registrar do?`,
      options: [
        `Wait for the police report, because treating gunshot victims without it is illegal`,
        `Begin resuscitation and arrange emergency surgery immediately; the law requires treatment without prior police report or payment`,
        `Transfer the patient to a federal medical centre that accepts gunshot victims`,
        `Admit him for observation and give analgesia until the police arrive`,
        `Resuscitate him but defer surgery until the deposit is paid`,
      ],
      correctAnswer: 1,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires immediate treatment of gunshot victims without demanding a police report or payment first, with the police notified afterwards by the hospital. The National Health Act 2014 also prohibits refusal of emergency treatment. Ethically, delaying care in haemorrhagic shock is indefensible. Transfer of an unstable patient risks death in transit. Observation or deferring surgery for a deposit leaves an ongoing haemorrhage untreated.`,
    },
    {
      id: 'q18',
      question: `A 30-year-old man is confused from septic shock but is improving after resuscitation. He also has an uncomplicated reducible inguinal hernia, and the team plans an elective repair next month. His sister offers to sign the consent form for him now. What is the correct approach to consent?`,
      options: [
        `The sister may consent because he is temporarily confused`,
        `The consultant may consent in his best interests because he is confused`,
        `Proceed under the doctrine of necessity`,
        `Seek a court order to authorise the hernia repair`,
        `Defer the consent discussion until he regains capacity, as the operation is not urgent`,
      ],
      correctAnswer: 4,
      explanation: `Capacity is time-specific, and sepsis-related confusion is usually reversible. For a non-urgent operation, the correct course is to wait until the patient regains capacity and then obtain his own consent. Relatives cannot consent for an adult, and the doctrine of necessity covers only treatment that cannot wait. A consultant's best-interests decision and a court order are reserved for patients who lack capacity and are unlikely to regain it in time for a necessary decision, which does not apply here.`,
    },
    {
      id: 'q19',
      question: `Which combination of factors was identified in a landmark case-control study as significantly increasing the risk of retained surgical instruments and sponges?`,
      options: [
        `Emergency surgery, unexpected change in procedure, and higher body-mass index`,
        `Female sex, regional anaesthesia, and day-case surgery`,
        `Laparoscopic surgery, short duration, and a single surgical team`,
        `Elective surgery, low blood loss, and use of radio-opaque swabs`,
        `Paediatric patients, cardiac surgery, and morning lists`,
      ],
      correctAnswer: 0,
      explanation: `Gawande and colleagues (NEJM, 2003) found that emergency surgery, an unexpected change in the operation and higher body-mass index independently increased the risk of retained items, and that in most cases with a count the count had been falsely recorded as correct. Other recognised factors include long operations, multiple teams and large blood loss. The other options list low-risk or unrelated features; radio-opaque swabs reduce harm by making retained swabs detectable, rather than increasing risk.`,
    },
    {
      id: 'q20',
      question: `A senior registrar wants to compare the proportion of elective clean-contaminated operations at UNTH in which antibiotic prophylaxis was given within 60 minutes before incision against a standard of 100%, then introduce a change and remeasure. What is this activity, and what does it require?`,
      options: [
        `Research, requiring full ethics committee approval and individual written consent`,
        `A randomised trial, requiring registration and data monitoring`,
        `Clinical audit, usually requiring registration with the hospital audit or quality unit`,
        `A root cause analysis, requiring a serious incident report`,
        `A morbidity and mortality review, requiring presentation of each case`,
      ],
      correctAnswer: 2,
      explanation: `Comparing practice against an agreed standard, implementing change and re-measuring is the audit cycle. Audit asks whether we are doing what we should be doing; research generates new, generalisable knowledge and requires ethics approval and usually individual consent. No intervention is randomised, so it is not a trial. Root cause analysis investigates a specific serious incident, and M&M meetings review individual complications rather than measuring a process against a standard. Patient confidentiality must still be protected in audit data.`,
    },
    {
      id: 'q21',
      question: `During a difficult laparoscopic cholecystectomy, the anaesthetist notices falling saturation and rising airway pressures. The junior anaesthetist had noticed the trend ten minutes earlier but did not speak because the consultant surgeon "does not like interruptions". Which non-technical skills failure is most prominent?`,
      options: [
        `Poor decision making by the anaesthetist`,
        `Poor situation awareness by the scrub nurse`,
        `Poor technical skill by the surgeon`,
        `Inadequate equipment checks at sign in`,
        `Communication and teamwork failure related to a steep authority gradient`,
      ],
      correctAnswer: 4,
      explanation: `The junior anaesthetist had the critical information but did not share it because of hierarchy, a failure of communication and teamwork that leadership should prevent by inviting concerns at the briefing. NOTSS and ANTS frameworks emphasise that information must flow freely across ranks, supported by graded assertiveness tools such as CUS and the two-challenge rule. Decision making was impaired by missing information rather than poor judgement. Nothing suggests a scrub nurse failure, technical error or faulty equipment check.`,
    },
    {
      id: 'q22',
      question: `A 68-year-old woman with metastatic ovarian cancer, malignant bowel obstruction at several levels, ascites and an expected survival of a few weeks is referred for laparotomy. She wishes to go home. What is the most appropriate approach?`,
      options: [
        `Perform an urgent laparotomy because obstruction is a surgical emergency`,
        `Refuse to see her because she has terminal cancer`,
        `Discuss realistic goals with her and offer palliation without laparotomy, such as medical management or a venting gastrostomy, respecting her wish to go home`,
        `Insert a DNACPR order and stop all treatment including analgesia`,
        `Defer all decisions to her children`,
      ],
      correctAnswer: 2,
      explanation: `Palliative surgery is justified only when it is likely to relieve symptoms in line with the patient's goals. With multi-level malignant obstruction and carcinomatosis, laparotomy rarely helps and carries high morbidity. Measures short of laparotomy (antiemetics, octreotide, steroids, a venting gastrostomy) better serve her wish to go home. Refusing consultation is abandonment. A DNACPR order concerns CPR only and does not mean withdrawing analgesia or comfort care. She is competent and decides for herself, with her family involved if she wishes.`,
    },
    {
      id: 'q23',
      question: `A patient is admitted following a minor road crash. The orthopaedic surgeon who will fix his fracture owns a private clinic and suggests the patient transfer there for "faster surgery", though the same operation is available at UNTH next week. What is the principal ethical problem?`,
      options: [
        `Breach of confidentiality`,
        `Conflict of interest that may compromise the patient's interests`,
        `Failure to obtain consent`,
        `Violation of the doctrine of double effect`,
        `Breach of the duty of candour`,
      ],
      correctAnswer: 1,
      explanation: `Directing public hospital patients to one's own private facility for personal gain creates a conflict of interest, in which financial interest may influence clinical advice. The MDCN Code addresses such conduct. If private care is genuinely offered, the patient must be given impartial information, including that the operation is available in the public hospital. No confidential information has been disclosed and consent is not the core issue. Double effect concerns end-of-life symptom relief. Candour concerns disclosure of harm already caused.`,
    },
    {
      id: 'q24',
      question: `In James Reason's model of accident causation, which of the following is a latent condition rather than an active failure?`,
      options: [
        `A surgeon ligates the wrong vessel`,
        `A nurse miscounts the swabs`,
        `An anaesthetist picks up and injects the wrong drug`,
        `A hospital that has left the only theatre pulse oximeter unrepaired for months, so emergency lists run without one`,
        `A registrar forgets to prescribe venous thromboembolism prophylaxis`,
      ],
      correctAnswer: 3,
      explanation: `Active failures are unsafe acts by people at the sharp end with immediate effects: the wrong ligation, the miscount, the wrong injection and the omitted prescription are all active failures. Latent conditions are system weaknesses created by managers, designers and policy that may lie dormant for long periods until they combine with active failures; a management decision to leave essential monitoring unrepaired is a classic example. Each active failure may itself have latent causes, which a root cause analysis would seek.`,
    },
    {
      id: 'q25',
      question: `A 17-year-old secondary school student with recurrent tonsillitis wants an elective tonsillectomy. She understands the procedure fully, but her parents are travelling and unreachable for two weeks. The operation is not urgent. What is the most appropriate course in Nigerian practice?`,
      options: [
        `Defer the elective operation until a person with parental responsibility can consent, while involving her fully in the decision`,
        `Proceed on her own consent because she understands the procedure`,
        `Obtain consent from her class teacher`,
        `Proceed under the doctrine of necessity`,
        `Ask the hospital's chief medical director to sign consent in loco parentis`,
      ],
      correctAnswer: 0,
      explanation: `Under the Child Rights Act 2003 she is a child until 18, and Nigerian statute does not clearly adopt the English Gillick principle for elective treatment, so parental consent is the safe course for a non-urgent operation. Her assent and involvement remain important. A teacher has no parental responsibility for medical decisions. Necessity applies only to treatment that cannot wait, which a two-week delay for elective tonsillectomy is not. Hospital administrators cannot consent for a child in non-emergency situations.`,
    },
  ],
};

export default article;
