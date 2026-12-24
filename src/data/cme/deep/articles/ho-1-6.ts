import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Informed Consent: Principles, Law and Practice`,

  overview: `Every operation, injection, catheter, blood transfusion and clinical photograph begins with a conversation and a decision. Informed consent is the process by which a patient with capacity, acting voluntarily and with adequate information, authorises a doctor to do something to their body. It is not a signature on a form, and it is not a ritual performed by the most junior doctor at midnight before the morning list. It is the ethical expression of respect for persons, the legal line between treatment and assault, and, in practice, one of the strongest protections a doctor has against complaint and litigation.

House officers take more consent than any other grade of doctor, and they often take it for procedures they have never performed, in patients who are frightened, in pain, poor, sometimes illiterate in English, and surrounded by relatives who expect to make the decision for them. In Nigerian teaching hospitals these realities are compounded by out-of-pocket payment, crowded wards, language barriers and a culture in which the family, the spouse and the elders are deeply involved in medical decisions. None of this removes the obligation; it shapes how the obligation is met.

This lecture is designed to be taught from. It begins with definitions and history, then sets out the ethical principles and the landmark cases that define the modern law, from Bolam to Montgomery. It then examines the Nigerian framework: the 1999 Constitution, the National Health Act 2014, the Code of Medical Ethics of the Medical and Dental Council of Nigeria and the Supreme Court decision in Okonkwo. The core of the lecture covers the elements of valid consent, what must be disclosed and how to communicate risk, the assessment of decision-making capacity, voluntariness and family pressure, and a step-by-step consent process with documentation. Later sections deal with refusal and withdrawal, emergencies and adults who lack capacity, children, pregnancy, the elderly and the mentally ill, and the specific consents that surgical practice demands: blood, anaesthesia, photographs, tissue, HIV testing, teaching and research. It closes with practical strategies for doing this well in a resource-limited hospital.

By the end you should be able to take, or appropriately decline to take, consent for any procedure on your ward, and to defend in writing every decision you made while doing so.`,

  learningObjectives: [
    `Define informed consent and distinguish implied, expressed verbal and written consent, and consent from assent`,
    `Explain the ethical basis of consent and the legal shift from the professional (Bolam) standard to the reasonable-patient (Montgomery) standard of disclosure`,
    `Describe the Nigerian legal and professional framework for consent, including the National Health Act 2014, the MDCN Code of Medical Ethics and the Okonkwo judgment`,
    `List the information a patient must receive and communicate risk honestly using absolute numbers and natural frequencies`,
    `Assess and document decision-making capacity using a four-ability functional test, recognising reversible causes of impaired capacity`,
    `Manage refusal, withdrawal of consent, emergencies, adults without capacity and unexpected intraoperative findings lawfully and ethically`,
    `Apply consent principles to children, pregnant women, the elderly, the mentally ill and patients with language or literacy barriers`,
    `Obtain and document specific consent for blood transfusion, clinical photography, tissue retention, HIV testing, teaching and research`,
  ],

  sections: [
    {
      title: `Definitions, History and Why Consent Fails`,
      content: `Consent is the voluntary agreement of a person with capacity to a proposed intervention. Informed consent adds that the agreement rests on an understanding of the nature, purpose, benefits, risks and alternatives of the intervention, including the option of doing nothing. The word "informed" is the important one: a signature obtained from a patient who did not understand what was going to happen is evidence of a signature, not of consent.

Consent is required for examination, investigation, treatment, photography, the use of tissue and information, teaching and research. It is specific to a procedure, to a time and to a person. Consent for a below-knee amputation does not authorise an above-knee amputation; consent given six months ago in a clinic may no longer be valid if the condition, the evidence or the patient's circumstances have changed.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `| Term | Meaning |
| --- | --- |
| Consent | Voluntary permission from a person with capacity for a specific intervention |
| Informed consent | Consent based on adequate understanding of nature, purpose, risks, benefits and alternatives |
| Capacity | The ability to make a particular decision at a particular time |
| Competence | Often used as a synonym for capacity; in some legal systems a legal status decided by a court |
| Assent | Agreement of a person who cannot legally consent, such as a child, given alongside a parent's consent |
| Refusal | A decision by a person with capacity not to accept an intervention |
| Withdrawal | Revocation of consent previously given, which can occur at any time |
| Proxy consent | A decision made on behalf of a person without capacity by someone with lawful authority |
| Advance decision | A refusal of specified treatment made in advance by a person with capacity, to apply if capacity is later lost |`
        },
        {
          title: `A short history of consent`,
          content: `The modern idea of consent grew out of law and out of atrocity. In 1914 Judge Benjamin Cardozo, in Schloendorff v Society of New York Hospital, wrote that every human being of adult years and sound mind has a right to determine what shall be done with his own body, and that a surgeon who operates without consent commits an assault. After the Second World War the Nuremberg Code of 1947, written in response to experiments on prisoners, made voluntary consent the first principle of research ethics. The Declaration of Helsinki of the World Medical Association followed in 1964 and has been revised repeatedly since.

The term "informed consent" itself appeared in American case law in the late 1950s. Through the second half of the twentieth century courts in the United States, Canada and Australia moved from asking what a reasonable doctor would disclose to asking what a reasonable patient would want to know. The United Kingdom followed decisively in 2015 with Montgomery. Nigerian courts draw on this common-law tradition, and the National Health Act 2014 now places a statutory duty of disclosure on every health care provider.`
        },
        {
          title: `How and why consent goes wrong`,
          content: `Analyses of complaints and litigation in high-income countries consistently identify inadequate consent as a frequent contributing allegation, particularly in elective and cosmetic surgery, and particularly where a known complication occurred that the patient says was never mentioned. Studies from Nigeria and other West African centres have described consent that is commonly taken by the most junior doctor, shortly before surgery, with limited discussion of alternatives, heavy reliance on relatives, and poor recall of risks by patients afterwards. Specific figures vary widely between studies and should not be quoted as fixed facts; the pattern, however, is consistent.

The recurring causes are predictable:

- Consent delegated to someone who does not know the procedure
- Consent taken too late, after sedation, or in a corridor
- Jargon, or explanation in a language the patient does not speak well
- Risks described as "rare" or "small" without numbers
- No discussion of alternatives, including no treatment
- The form completed with abbreviations that the patient cannot read
- No record of what was actually said
- Confusing the family's agreement with the patient's consent`
        },
      ],
    },
    {
      title: `Ethical Foundations of Consent`,
      content: `Consent is the practical expression of respect for autonomy: the right of a person to govern their own life and body according to their own values. Autonomy is not the only principle at stake, and it does not mean the doctor withdraws into neutrality. Good consent combines respect for the patient's choice with the doctor's duty to advise, to recommend and, where appropriate, to try to persuade by honest argument.`,
      subsections: [
        {
          title: `The four principles applied to consent`,
          content: `| Principle | Meaning | Application to consent |
| --- | --- | --- |
| Respect for autonomy | Honour the self-determination of persons with capacity | Disclose honestly; accept refusal; do not deceive or coerce |
| Beneficence | Act in the patient's interest | Recommend the treatment you believe is best and explain why |
| Non-maleficence | Avoid causing harm | Do not offer futile or disproportionate interventions; disclose harms |
| Justice | Fairness in distribution and treatment | Give the poor, illiterate and non-English-speaking the same quality of information |

The principles sometimes conflict. A competent adult who refuses a life-saving operation places autonomy against beneficence; the law in Nigeria and across the common-law world resolves this in favour of autonomy, provided the refusal is truly informed, voluntary and capacitous.`
        },
        {
          title: `Models of the doctor–patient relationship`,
          content: `Emanuel and Emanuel described four models of the doctor–patient relationship that remain useful for thinking about consent.

| Model | Doctor's role | Risk in consent |
| --- | --- | --- |
| Paternalistic | Guardian who decides what is best | Patient's values ignored; consent becomes a formality |
| Informative | Technical expert who gives facts only | Patient left alone with data and no recommendation |
| Interpretive | Counsellor who helps clarify the patient's values | Time-consuming; may drift into imposing values |
| Deliberative | Teacher and friend who recommends and engages | The usual ideal: shared decision-making with honest advice |

Shared decision-making, the deliberative ideal, means that the doctor brings knowledge of the condition, options and evidence, and the patient brings knowledge of their own values, circumstances and priorities. Neither alone can reach the best decision.`
        },
        {
          title: `Autonomy in a communal culture`,
          content: `In many Nigerian families, serious medical decisions are discussed with the spouse, parents, siblings, elders and sometimes the religious leader before the patient agrees. This relational autonomy is not in itself a problem. Many patients genuinely want their families involved, and a decision made with family support is often better sustained after discharge.

The ethical line is crossed when the family's decision replaces the patient's. A competent adult woman does not need her husband's permission for her own treatment; a competent elderly man does not need his eldest son's signature. The doctor's task is to ask the patient how they would like decisions to be made, to welcome the family into the conversation with the patient's agreement, and to make sure that the final decision belongs to the patient. When a patient chooses to defer a decision to a family member, that choice should be recorded as the patient's own.`
        },
      ],
    },
    {
      title: `The Law of Consent: Landmark Cases`,
      content: `The law of consent in Nigeria rests on the common law inherited from England, now supplemented by the Constitution and the National Health Act. English and Commonwealth decisions are not binding on Nigerian courts but are frequently cited as persuasive authority, and Nigerian doctors trained in this tradition are judged against similar expectations. A house officer needs to know the handful of cases that define the subject.`,
      subsections: [
        {
          title: `Battery and negligence`,
          content: `There are two distinct legal wrongs.

- **Battery (trespass to the person):** touching or treating a patient without any consent at all, or doing something substantially different from what was agreed. No harm needs to be proved. Operating on the wrong side, or performing an additional unconsented procedure, falls here.
- **Negligence:** consent was given in broad terms, but the doctor failed to disclose information that should have been disclosed, and the patient suffered harm from an undisclosed risk that they would have avoided had they known. The patient must prove breach of duty and causation.

In criminal law, an unconsented intervention may also amount to assault. In professional discipline, failure to obtain proper consent is misconduct regardless of whether harm followed.`
        },
        {
          title: `From Bolam to Montgomery`,
          content: `| Case | Year and court | Principle |
| --- | --- | --- |
| Schloendorff v Society of New York Hospital | 1914, New York | Adult of sound mind has the right to decide what is done to his body |
| Bolam v Friern Hospital Management Committee | 1957, England | Doctor not negligent if acting in accordance with a responsible body of medical opinion |
| Canterbury v Spence | 1972, United States | Disclosure judged by what a reasonable patient would need to know |
| Sidaway v Bethlem Royal Hospital | 1985, House of Lords | Bolam applied to disclosure, with a dissent by Lord Scarman favouring the patient standard |
| Rogers v Whitaker | 1992, High Court of Australia | Doctor must warn of material risks, including those a particular patient would value |
| Chester v Afshar | 2004, House of Lords | Causation satisfied where proper warning would have led the patient to defer surgery |
| Montgomery v Lanarkshire Health Board | 2015, UK Supreme Court | Doctor must disclose material risks and reasonable alternatives |

Montgomery concerned a woman with diabetes and a large baby who was not told of the risk of shoulder dystocia during vaginal delivery, nor offered caesarean section. Her son suffered severe hypoxic brain injury. The Supreme Court held that the doctor's duty is to take reasonable care to ensure the patient is aware of any material risks involved in any recommended treatment and of any reasonable alternative or variant treatments.`
        },
        {
          title: `The material risk test`,
          content: `A risk is material if a reasonable person in the patient's position would be likely to attach significance to it, or if the doctor is or should reasonably be aware that this particular patient would be likely to attach significance to it. Materiality is not a percentage. A one-in-a-thousand risk of digital nerve injury may be material to a professional pianist or a tailor; a common but trivial risk may not be material to anyone.

Montgomery also emphasised dialogue. Bombarding a patient with technical information, or demanding a signature on a form, does not discharge the duty. The doctor must take reasonable care to ensure the patient understands. There is a narrow therapeutic exception, discussed later, and no duty to discuss a risk with a patient who clearly does not wish to hear it, but that waiver must come from the patient.`
        },
        {
          title: `Causation and Chester v Afshar`,
          content: `In negligence the patient must show that the failure to warn caused the harm. Usually this means proving that, properly warned, they would have declined the procedure. In Chester v Afshar a neurosurgeon failed to warn of a small risk of cauda equina syndrome. The patient said she would not have refused surgery altogether, but she would have sought further advice and had it at a later date. The House of Lords held, by majority, that causation was established, because the purpose of the duty to warn is to protect the patient's right to choose. For practice the lesson is simple: the safest defence is a clear record that the risk was discussed.`
        },
      ],
    },
    {
      title: `Consent Law and Ethics in Nigeria`,
      content: `A Nigerian house officer practises under the Constitution of the Federal Republic of Nigeria 1999 (as amended), the National Health Act 2014, the Child's Rights Act 2003 where domesticated by the state, the general common law of tort and crime, the Code of Medical Ethics issued by the Medical and Dental Council of Nigeria (MDCN), and the policies of the employing hospital. The details of state law and hospital policy vary, so when in doubt seek advice from your consultant and the hospital's legal unit.`,
      subsections: [
        {
          title: `The Constitution and the National Health Act`,
          content: `The Constitution protects the right to life, the dignity of the human person, private and family life, and freedom of thought, conscience and religion. These rights underpin the right of a competent adult to accept or refuse treatment.

The National Health Act 2014 gives the duty to inform a statutory basis. Section 23 requires every health care provider to inform a user of their health status, the range of diagnostic procedures and treatment options generally available, the benefits, risks, costs and consequences generally associated with each option, and the user's right to refuse health services, with the implications, risks and obligations of refusal. It also requires that this information be given, where possible, in a language the user understands and in a manner that takes account of the user's level of literacy. Two features deserve emphasis: costs are expressly part of the disclosure, which matters greatly where patients pay out of pocket, and language and literacy are expressly the provider's responsibility.

The Act also provides, in section 20, that a health care provider, health worker or health establishment shall not refuse a person emergency medical treatment for any reason. Emergency care must therefore not be delayed while payment or a relative's signature is awaited.`
        },
        {
          title: `The MDCN Code of Medical Ethics`,
          content: `The Code of Medical Ethics in Nigeria, issued by the Medical and Dental Council of Nigeria, requires practitioners to obtain consent before examination and treatment, to respect the patient's confidentiality, and to act in the patient's interest. Failure to obtain consent, or treating a patient against their valid refusal, can amount to infamous conduct in a professional respect and can be brought before the Medical and Dental Practitioners Investigating Panel and the Disciplinary Tribunal. The Code also places duties on doctors who delegate tasks to ensure that the person to whom a task is delegated is competent to perform it.`
        },
        {
          title: `Okonkwo and the right to refuse`,
          content: `The leading Nigerian case is Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo, decided by the Supreme Court of Nigeria in 2001. Dr Okonkwo treated a Jehovah's Witness patient who, with her husband, refused blood transfusion and signed a release. She died. The Disciplinary Tribunal found the doctor guilty of infamous conduct for failing to transfuse or to transfer her care. The Supreme Court allowed his appeal, holding that a competent adult patient's refusal of treatment on religious grounds is protected by the constitutional rights to privacy and to freedom of thought, conscience and religion, and that a doctor who respects such a refusal does not commit misconduct.

The judgment confirms three things a house officer must know: a competent adult may refuse even life-saving treatment; the refusal must be respected even if the doctor disagrees; and careful documentation of the patient's informed refusal protects both patient and doctor. The court also distinguished the position of patients who cannot decide for themselves, including children, for whom the state's interest in protecting life weighs more heavily.`
        },
        {
          title: `Children and the Child's Rights Act`,
          content: `The Child's Rights Act 2003 defines a child as a person under the age of eighteen and makes the best interests of the child the primary consideration in every action concerning the child. Nigeria has no statute equivalent to the English provision allowing sixteen- and seventeen-year-olds to consent to treatment, and the English Gillick principle on mature minors has not been authoritatively adopted by Nigerian courts. In practice, consent for children is given by a parent or legal guardian, and the child's own views should be sought and given weight according to age and maturity. Where a parent's decision clearly endangers a child's life, the child's best interests prevail; senior and, where time allows, legal advice should be obtained.`
        },
      ],
    },
    {
      title: `The Elements of Valid Consent`,
      content: `Beauchamp and Childress analyse consent into threshold elements (preconditions), information elements and consent elements. All must be present; failure of any one invalidates the consent.

| Group | Element | Question to ask yourself |
| --- | --- | --- |
| Threshold | Capacity | Can this patient make this decision now? |
| Threshold | Voluntariness | Is the decision free of coercion and undue pressure? |
| Information | Disclosure | Has the patient been told what a reasonable person, and this person, would want to know? |
| Information | Recommendation | Have I given my honest professional advice? |
| Information | Understanding | Has the patient understood, as shown by teach-back? |
| Consent | Decision | Has the patient chosen a specific option? |
| Consent | Authorisation | Has the patient authorised a named procedure by named or appropriate staff? |

A useful bedside shorthand is that valid consent needs a patient who is capable, informed and free, deciding about a specific procedure.`,
      subsections: [
        {
          title: `Types of consent`,
          content: `| Type | How given | Typical examples | Cautions |
| --- | --- | --- | --- |
| Implied | By conduct | Holding out an arm for venepuncture; opening the mouth for examination | Only for minor, low-risk, clearly understood acts |
| Expressed verbal | Spoken agreement | Rectal or vaginal examination; urinary catheter; most ward procedures | Record in the notes that consent was given |
| Expressed written | Signed form | Surgery; general or regional anaesthesia; blood transfusion where policy requires; research | The form is evidence, not the consent itself |

Implied consent is narrower than often assumed. A patient who lies on a couch has not thereby consented to an intimate examination. Intimate examinations require explicit verbal consent, an explanation of why they are needed, and the offer of a chaperone.`
        },
        {
          title: `Consent is a process, not a form`,
          content: `Courts and professional bodies have repeatedly emphasised that consent is an ongoing dialogue. It starts when treatment is first discussed, often in the clinic or the emergency room; continues through written information, time to reflect and further questions; is confirmed on the day of the procedure; and remains open to withdrawal until the procedure is complete. The signed form proves only that a signature was given. If a dispute arises, the court will ask what was said, by whom, when, in what language, and whether the patient understood. The answers must be in the clinical notes.`
        },
      ],
    },
    {
      title: `Disclosure: What the Patient Must Be Told`,
      content: `Disclosure is judged by the reasonable-patient standard, adjusted for the particular patient. The doctor should begin by finding out what the patient already knows, what they are worried about and how much they want to know, then fill the gaps.`,
      subsections: [
        {
          title: `The information checklist`,
          content: `For any procedure the patient should understand:

1. The diagnosis and its likely course without treatment
2. The nature of the proposed procedure, in plain words: what will be done, where the incisions or scars will be, the type of anaesthesia
3. The purpose and expected benefits, with realistic chances of success
4. Common and serious risks and side effects, including those specific to this patient
5. Reasonable alternatives, including non-operative management and no treatment, with their own risks and benefits
6. Who will perform the procedure, and whether trainees will be involved under supervision
7. What recovery involves: hospital stay, dressings, drains, time off work, follow-up and further procedures
8. Additional procedures that might become necessary during the operation
9. The likely costs, where the patient pays, as the National Health Act requires
10. The right to refuse, to ask questions, to seek a second opinion and to change their mind

For a split-thickness skin graft, for example, the patient should know about the donor site as well as the recipient site: that the donor site will be painful, will heal over about two weeks, may remain discoloured, and in a patient of African descent may become hypertrophic or keloidal.`
        },
        {
          title: `Material risks in practice`,
          content: `Organise risks into groups so that the conversation is complete without being overwhelming.

| Group | Examples |
| --- | --- |
| General risks of any operation | Pain, bleeding, infection, scarring, venous thromboembolism |
| Anaesthetic risks | Discussed by the anaesthetist; sore throat, nausea, rare serious reactions |
| Procedure-specific risks | Flap failure, graft loss, nerve injury, stiffness, recurrence, need for revision |
| Patient-specific risks | Higher wound complications in smokers and diabetics; keloid tendency; occupation-specific concerns |
| Risks of not operating | Progression, infection, loss of function, death |

Serious risks must be disclosed even when rare, especially death, permanent disability, loss of a limb or digit, and loss of function important to the patient's livelihood. Common risks must be disclosed even when minor. Ask about the patient's occupation, hobbies and responsibilities, because these determine what is material to them.`
        },
        {
          title: `Communicating risk and numbers`,
          content: `Words such as "rare", "small" and "common" are understood very differently by different people. Wherever reliable figures exist, give numbers, and give them in a form people understand.

- Use absolute risk rather than relative risk: "about 2 in 100 people" rather than "double the risk"
- Use natural frequencies with a consistent denominator: "about 1 in 100", "about 1 in 1,000"
- Frame both ways: "about 5 in 100 get a wound infection, which means about 95 in 100 do not"
- Use your unit's own figures when they are known and audited, and say when they are not
- Use diagrams, pictures of scars and simple drawings of the operation
- Check understanding with teach-back: "So that I know I explained it well, can you tell me what you will tell your wife about the operation?"

Never invent figures, never give a false sense of precision, and never say "it never happens in my hands" unless you can prove it.`
        },
        {
          title: `Therapeutic exception and waiver`,
          content: `Montgomery recognised a narrow therapeutic exception: a doctor may withhold information if they reasonably consider its disclosure would be seriously detrimental to the patient's health. The exception does not permit withholding information because the patient might refuse, because the family asks for it, or because the conversation is difficult. The National Health Act similarly allows non-disclosure of health status only where there is substantial evidence that disclosure would be contrary to the user's best interests.

A patient may choose not to know the details of risks. This waiver should be respected, but the doctor should still give the basic information needed for valid consent (what the operation is and that there are significant risks), record the patient's wish, and offer the information again later. When relatives ask that a diagnosis be hidden, explore their fears, but ask the patient directly how much they wish to know and who they want involved.`
        },
      ],
    },
    {
      title: `Capacity: How Decision-Making Works and Fails`,
      content: `Capacity is the cognitive and emotional ability to make a particular decision at a particular time. It is decision-specific: a patient may be able to consent to a dressing change but not to a complex reconstructive operation. It is time-specific: it may fluctuate with delirium, sedation, hypoglycaemia or pain. Every adult is presumed to have capacity until the contrary is shown, and a patient must not be treated as lacking capacity merely because of age, appearance, diagnosis or an unwise decision.

The underlying "physiology" of decision-making requires an alert brain able to attend to information, working memory to hold it, executive function to compare options against values, and a means of expression. Anything that disturbs arousal, attention, memory or reasoning can impair capacity, and much of this is reversible.`,
      subsections: [
        {
          title: `The four abilities`,
          content: `The most widely taught functional test is the one in section 3 of the Mental Capacity Act 2005 of England and Wales, which grew out of the English case Re C. It requires that the patient can:

1. Understand the information relevant to the decision, including the consequences of deciding either way or not deciding
2. Retain that information long enough to make the decision
3. Use or weigh that information as part of the process of deciding
4. Communicate the decision by any means, including speech, writing, signs or blinking

Appelbaum and Grisso describe a closely related four-ability model used in clinical assessment tools: the ability to express a choice, to understand the relevant information, to appreciate how it applies to one's own situation, and to reason with it. Nigeria has no capacity statute, so these models are persuasive guides rather than binding law, but a Nigerian court asking whether a patient could decide would look at the same abilities.

Re C concerned a patient with chronic schizophrenia who refused amputation for a gangrenous leg. Despite his mental illness he comprehended and retained the information, believed it, weighed it, and reached a clear choice; the court upheld his refusal. He survived without the amputation. The case shows that a psychiatric diagnosis does not by itself remove capacity.`
        },
        {
          title: `Causes of impaired capacity`,
          content: `| Category | Examples on a surgical ward | Reversible? |
| --- | --- | --- |
| Delirium | Sepsis, hypoxia, urinary retention, constipation, alcohol withdrawal | Usually, with treatment |
| Drugs | Opioids, benzodiazepine premedication, anticholinergics, alcohol | Yes, with time |
| Metabolic | Hypoglycaemia, hyponatraemia, uraemia, hepatic encephalopathy | Often |
| Neurological | Head injury, stroke, encephalitis, postictal state | Variable |
| Severe pain or shock | Major trauma, burns, peritonitis | Often, with analgesia and resuscitation |
| Chronic cognitive impairment | Dementia, intellectual disability | Rarely; support may still enable some decisions |
| Severe mental illness | Acute psychosis, severe depression with nihilistic beliefs | Variable |
| Communication barriers | Deafness, aphasia, language difference | Not a lack of capacity; remove the barrier |

Pain itself does not remove capacity, and a patient in pain should be given analgesia before the consent conversation, not denied it so that they can "sign clearly".`
        },
        {
          title: `Assessing capacity step by step`,
          content: `1. Decide whether there is a reason to doubt capacity: confusion, drowsiness, a known cognitive disorder, or a decision that seems inconsistent with the patient's known values
2. Treat reversible causes first and choose the best time: morning rather than night, after analgesia, with glasses and hearing aids
3. Give the information in simple language, in the patient's own language, with pictures where useful
4. Test understanding with open questions: "What is wrong with your leg? What are we offering? What might happen if you do not have it?"
5. Test retention by asking again a few minutes later
6. Test weighing: "What makes you lean towards that choice? What worries you about the alternative?"
7. Confirm the decision is communicated consistently
8. Record each of the four abilities, the questions asked and the answers, the time, and who was present

For decisions with grave consequences, such as refusal of amputation or of life-saving surgery, involve the consultant, and consider a psychiatric opinion if mental illness may be affecting reasoning. Capacity assessment for serious decisions is never the house officer's responsibility alone.`
        },
        {
          title: `Unwise decisions and fluctuating capacity`,
          content: `A decision that the doctor thinks unwise is not evidence of incapacity. The test is about the process of reasoning, not the outcome. A patient who declines a flap reconstruction because they cannot afford the time off work and would rather accept a longer healing time may be making a perfectly capacitous decision, even if the surgical team disagrees.

Where capacity fluctuates, as in delirium, assess and seek consent during a lucid interval and record the timing. If the decision can wait, wait for recovery. If capacity is unlikely to return in time and treatment is needed, proceed in the patient's best interests as described later.`
        },
      ],
    },
    {
      title: `Voluntariness: Persuasion, Pressure and Family`,
      content: `Consent must be freely given. The doctor may, and often should, give a clear recommendation and try to persuade by honest argument. What the doctor may not do is coerce, manipulate or exploit the patient's dependence.`,
      subsections: [
        {
          title: `The spectrum of influence`,
          content: `| Form of influence | Description | Acceptable? |
| --- | --- | --- |
| Information and recommendation | Honest explanation and the doctor's preferred option | Yes |
| Rational persuasion | Appeals to evidence and the patient's own values | Yes |
| Manipulation | Selective information, exaggerated fears, misleading framing | No |
| Undue inducement | Offers of free treatment or favours conditional on agreement | No |
| Coercion | Threats, such as withdrawal of care or discharge without treatment | No |

Phrases such as "if you do not sign now we will discharge you" or "you will lose your place on the list and have to pay again" convert consent into coercion. Time pressure that is genuine (an emergency) should be explained honestly; time pressure that is administrative should not be passed to the patient as a reason to agree.`
        },
        {
          title: `Family, spouse and money`,
          content: `Family pressure is the commonest threat to voluntariness on Nigerian wards. Relatives may insist that a patient accept or refuse an operation, a husband may forbid his wife's surgery, or an elder may decide for a young adult. Speak with the patient alone at some point in the process, ask what they themselves want, and record it. A competent adult's consent does not require a spouse's countersignature, even where a hospital form has a space for one, and a spouse's refusal does not override a competent patient's consent.

Money also shapes decisions. A patient who cannot afford an operation is not refusing in the ordinary sense; record that the decision is driven by cost, involve the social welfare unit, explore cheaper alternatives, and make sure emergency treatment is never withheld for lack of a deposit.`
        },
        {
          title: `Patients in custody and dependent situations`,
          content: `Prisoners, detainees under police guard, students treated by their own lecturers, and junior staff treated in their own hospital may feel unable to refuse. Take particular care to state that refusal will not affect their care or standing. A prisoner retains the right to consent and to confidentiality; the presence of guards during consultation should be negotiated, and a police officer's request does not authorise examination or sample collection without the patient's consent unless the law specifically provides for it.`
        },
      ],
    },
    {
      title: `The Consent Process Step by Step`,
      content: `A structured approach makes consent reliable even on a busy night.

1. Prepare: know the diagnosis, the proposed procedure, its risks and alternatives; read the notes; if you do not know the procedure well enough to answer questions, stop and ask a senior
2. Choose the setting: a quiet space, curtains drawn, the patient sitting up, analgesia given, an interpreter arranged if needed
3. Introduce yourself and your role, and ask who the patient would like present
4. Establish what the patient knows and wants to know
5. Explain the diagnosis and the natural history without treatment
6. Describe the procedure and anaesthesia in plain language, using drawings
7. Explain benefits, material risks with numbers, and alternatives including no treatment
8. Discuss costs, recovery, follow-up and what to expect on the day
9. Check understanding with teach-back and invite questions
10. Offer time to reflect, written information and the chance to speak to the operating surgeon
11. Record the decision and the discussion in the notes and complete the consent form
12. Confirm consent on the day of the procedure, and again at the WHO checklist sign-in`,
      subsections: [
        {
          title: `Who should take consent`,
          content: `Consent should ideally be taken by the person who will perform the procedure, because they best understand its risks and can answer questions. Consent may be delegated to someone who is suitably trained and qualified, who has sufficient knowledge of the proposed investigation or treatment and understands the risks involved, and who acts in accordance with the relevant guidance. The responsibility for ensuring valid consent remains with the person performing the procedure.

A house officer may properly take consent for procedures they perform themselves, such as cannulation, catheterisation, simple wound suturing or incision and drainage of a small abscess, and, where unit policy allows and they have been taught, for common operations they understand well. A house officer should decline to take consent for a procedure they cannot explain, such as a free flap or a cleft palate repair, and should say so politely to the delegating senior. This is not insubordination; it is professional practice that protects patient, doctor and consultant.`
        },
        {
          title: `Consent for your own ward procedures`,
          content: `Most of the consent a house officer takes is for procedures they perform themselves. These usually need explicit verbal consent recorded in the notes rather than a signed form, unless local policy says otherwise. The conversation is short but must still cover what, why, the main risks and the alternative.

| Procedure | Usual consent | Points to mention |
| --- | --- | --- |
| Peripheral cannulation, venepuncture | Implied or verbal | Discomfort, bruising, failed attempts, phlebitis |
| Urethral catheterisation | Verbal, chaperone offered | Discomfort, urinary infection, bleeding, urethral injury; why it is needed and for how long |
| Nasogastric tube | Verbal | Discomfort, gagging, nosebleed, misplacement and how placement is checked before use |
| Wound suturing or small abscess drainage under local anaesthetic | Verbal, recorded | Pain of injection, bleeding, infection, scarring, possible need for further drainage |
| Bedside debridement or dressing change under analgesia | Verbal | Pain, bleeding, the plan if more extensive surgery is needed |
| Clinical photograph for the record | Verbal, recorded | Purpose, where it will be stored, who will see it |

If the patient declines, record the refusal and inform the team. If the procedure becomes more invasive than first discussed, for example an abscess that turns out to be far larger than expected, stop and renew the consent or escalate to a senior.`
        },
        {
          title: `Timing and the two-stage process`,
          content: `For elective surgery the best practice is a two-stage process. The decision to operate and the main discussion take place in the clinic, with written information to take home. Consent is then confirmed on admission or on the day, with the opportunity to ask further questions. This gives the patient time to reflect, to discuss with family and to raise concerns.

Consent should never be taken after sedative premedication, in the anaesthetic room, or on the theatre trolley, except to confirm an existing decision or in a genuine emergency. A patient who has received a benzodiazepine or opioid may have impaired capacity, and a signature obtained then will be difficult to defend.`
        },
        {
          title: `Documentation and consent forms`,
          content: `The notes should record, in legible handwriting or on the electronic record:

- Date, time, place, and names of everyone present, including the interpreter
- The procedure in full words, including side and site; no abbreviations such as "SSG L thigh"
- The benefits explained and the specific risks discussed, with figures where given
- The alternatives discussed, including no treatment
- Questions asked and answers given
- Written information provided
- The patient's understanding, as shown by teach-back
- The decision, and any procedures the patient specifically does not want
- Your name, grade and signature

Many hospitals use forms modelled on the NHS consent forms: one for adults with capacity, one for parents consenting for children, one for patients unable to consent, and one for procedures without general anaesthesia where consciousness is not impaired. Whatever the local format, the form should state the procedure in plain language, the intended benefits, the serious and frequent risks, any extra procedures that may become necessary, and the type of anaesthesia, and should be signed by both the patient and the clinician. For a patient who cannot write, a thumbprint witnessed by an independent person, with the interpreter's name recorded, is acceptable.`
        },
        {
          title: `Confirming consent on the day`,
          content: `On the day of surgery the operating surgeon or a delegated team member should confirm that the patient still wishes to proceed, that nothing has changed, and that the site is correctly marked with the patient awake and participating. The WHO Surgical Safety Checklist sign-in requires the patient to confirm identity, site, procedure and consent before induction. If the patient raises new doubts, stop and address them. If consent was obtained long before, or the condition, the planned procedure or the evidence has changed, consent must be renewed rather than simply confirmed.`
        },
      ],
    },
    {
      title: `Refusal and Withdrawal of Consent`,
      content: `A competent adult may refuse any treatment, for any reason or for no reason, even if refusal leads to death. This is settled in Nigeria by Okonkwo and across the common-law world by cases such as Re T and Re MB. A doctor who treats despite a valid refusal commits battery and professional misconduct.`,
      subsections: [
        {
          title: `Responding to refusal`,
          content: `1. Stay calm and respectful; do not argue or threaten
2. Explore the reasons: fear, cost, misinformation, religious belief, previous bad experience, family pressure
3. Correct misunderstandings and offer more information or a meeting with the consultant
4. Assess capacity carefully, especially if the refusal has grave consequences, without assuming incapacity because you disagree
5. Offer alternatives, including partial treatment, and offer a second opinion
6. Accept a capacitous refusal and continue all other care, including analgesia and dressings
7. Document the discussion, the risks of refusal that were explained, the capacity assessment and the decision; many hospitals use a refusal of treatment form
8. Leave the door open: the patient may change their mind, and should be told so`
        },
        {
          title: `Jehovah's Witnesses and blood`,
          content: `Jehovah's Witnesses generally refuse transfusion of whole blood and its primary components (red cells, white cells, platelets and plasma). Individuals differ on the acceptability of fractions such as albumin and clotting factors and on techniques such as cell salvage, so ask each patient specifically and record their choices item by item. Many carry an advance decision document.

Plan early: correct anaemia before elective surgery with iron, minimise blood loss with meticulous haemostasis, tourniquets where appropriate, staged procedures and tranexamic acid, and involve the consultant surgeon and anaesthetist. Hospital liaison committees of the Jehovah's Witnesses can provide information on acceptable alternatives. Speak with the patient privately as well as with family or church members present, to confirm that the refusal is their own. For children, see the section on special groups.`
        },
        {
          title: `Withdrawal during a procedure`,
          content: `Consent can be withdrawn at any time, including during a procedure under local or regional anaesthesia. If a patient asks you to stop, stop if it is safe to do so, and find out why: the problem may be pain that more local anaesthetic will relieve, or anxiety that reassurance will settle. If the patient, after explanation, still wishes you to stop, you must stop. If stopping at that point would put the patient at immediate serious risk, for example mid-way through controlling bleeding, it is acceptable to do only what is necessary to make the situation safe, then stop. Record what happened.`
        },
        {
          title: `Discharge against medical advice`,
          content: `A patient with capacity may leave hospital against advice. Assess capacity, explain the risks clearly, offer the best alternative available (oral antibiotics, a dressing plan, an early clinic review), give written advice on when to return, and inform the consultant. Ask the patient to sign the hospital's discharge-against-medical-advice form, but if they refuse to sign, document that the discussion took place. Never detain a capacitous adult, and never withhold essential medications or records to pressure them to stay.`
        },
      ],
    },
    {
      title: `Emergencies and Adults Who Lack Capacity`,
      content: `When a patient cannot consent, the law does not leave them untreated. Treatment can be given that is necessary and in their best interests. The details differ between jurisdictions; in England this is governed by the Mental Capacity Act 2005, while in Nigeria the common-law doctrine of necessity and the general duty of care apply, together with the National Health Act's prohibition on refusing emergency treatment.`,
      subsections: [
        {
          title: `The doctrine of necessity`,
          content: `In an emergency where the patient lacks capacity and delay would lead to death or serious harm, the doctor may give treatment that is immediately necessary to save life or prevent serious deterioration. Typical examples are the unconscious trauma patient with a ruptured spleen, the obtunded patient with an obstructed airway, or the burns patient with circumferential full-thickness burns needing escharotomy.

The doctrine is limited to what is necessary until the patient regains capacity. It does not authorise non-urgent procedures that could reasonably wait. Record why the treatment was necessary, why consent could not be obtained, who was consulted and what was done. Do not delay emergency treatment while waiting for relatives to arrive or for payment.

Nigerian criminal law also recognises the position. The Criminal Code applicable in the southern states contains a provision, commonly cited as section 297, that a person is not criminally responsible for performing in good faith and with reasonable care and skill a surgical operation for the patient's benefit, if the operation is reasonable having regard to the patient's state and all the circumstances. This protects good-faith emergency surgery; it is not a licence to operate on a competent adult who has refused.`
        },
        {
          title: `Best interests and the role of relatives`,
          content: `For an adult who lacks capacity and needs non-emergency treatment, the decision is made in the patient's best interests by the responsible clinician. Best interests are wider than medical interests. Consider:

- Whether the patient is likely to regain capacity, and whether the decision can wait
- The patient's past and present wishes, feelings, beliefs and values
- The views of relatives, carers and anyone the patient named
- The least restrictive effective option
- The patient's participation as far as possible

In England relatives have no power to consent for an adult unless they hold a lasting power of attorney or court appointment. In Nigerian practice, next-of-kin signatures are routinely sought and hospital policies often require them. The legal effect of such a signature is not clearly settled; the safest view is that it records that the family was consulted and agreed, while the decision itself must still be justified as being in the patient's best interests and documented as such by the senior clinician.`
        },
        {
          title: `Advance refusals and previous wishes`,
          content: `A clear, applicable and valid advance refusal made by a patient with capacity, such as a Jehovah's Witness advance decision card refusing blood, must be respected when the patient later loses capacity, provided there is no reason to doubt that it still reflects the patient's wishes and applies to the current situation. In an emergency where there is genuine doubt about its validity or applicability, doctors may give life-sustaining treatment while the doubt is resolved, and should seek senior and legal advice urgently. Previous wishes that fall short of a formal advance decision still carry great weight in best-interests decisions.

Nigeria has no statute on advance decisions comparable to the English Mental Capacity Act. The common-law reasoning of cases such as Re T, together with the respect for religious refusal shown in Okonkwo, suggests that a clear prior refusal by a competent adult should be honoured, but the point has not been settled by a Nigerian court. Involve the consultant and the hospital's legal unit early whenever an advance refusal is in play.`
        },
        {
          title: `Unexpected findings in theatre`,
          content: `Surgeons regularly find something unexpected after the patient is asleep. The rule is to do only what is necessary to deal with an immediate threat to life or health, and to defer anything else until the patient can consent. If the patient consented to excision of a hand lump that turns out to involve a digital nerve, the surgeon should not perform a nerve graft that was never discussed unless it is clearly within the scope of what the patient authorised. If a laparotomy for appendicitis reveals an incidental fibroid uterus, the fibroids are left alone. Removing an organ, or performing a sterilisation, because it seemed convenient or sensible has been found unlawful in several jurisdictions.

The best prevention is anticipation: discuss and record, before surgery, likely additional procedures and the patient's wishes about them, including procedures the patient specifically does not want.`
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The principles do not change for special groups, but their application does. Each group has particular risks of consent being invalid, and particular protections.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `For children, a person with parental responsibility gives consent, usually a parent or legal guardian. Grandparents, older siblings or teachers bringing the child do not automatically have that authority, although in emergencies treatment should not be delayed.

| Age and maturity | Who decides | Role of the child |
| --- | --- | --- |
| Infant and young child | Parent or guardian | Comfort and explanation |
| School-age child | Parent or guardian | Seek assent; explain in age-appropriate terms |
| Adolescent | Parent or guardian under Nigerian law; mature minors' views carry great weight | Seek assent; respect refusal of elective procedures where possible |
| Emergency, parent unavailable | Treating clinician under necessity | Explain as far as possible |

When a parent refuses life-saving treatment for a child, as when Jehovah's Witness parents refuse blood for a child in haemorrhagic shock, the child's best interests are paramount. Use blood-sparing strategies, involve the consultant and hospital management immediately, seek a court order if time allows, and if the child's life is in imminent danger give the necessary treatment and document fully. For elective or non-urgent procedures in an older child who refuses, postpone and explore the child's fears rather than proceed by force.`
        },
        {
          title: `Pregnancy`,
          content: `A pregnant woman with capacity has the same right to consent and refuse as any other adult, even when her decision may harm the fetus. In Re MB and in St George's Healthcare NHS Trust v S, English courts held that a competent woman may refuse caesarean section, and that treating her against her will is unlawful; in English law the fetus has no separate legal personality that overrides the mother's decision. No Nigerian appellate decision on compelled obstetric intervention is widely reported, but the reasoning in Okonkwo points the same way. A refusal that endangers the baby must always be escalated to the consultant obstetrician, with careful assessment of capacity and full documentation.

For surgical procedures in pregnancy, disclose the risks to the fetus of anaesthesia, drugs and imaging, the risks of delaying surgery, and involve the obstetric team. A husband's consent is not required for treatment of a competent pregnant woman, although she may wish him involved.`
        },
        {
          title: `Older patients and dementia`,
          content: `Age alone never removes capacity. Older patients are at higher risk of delirium, hearing and visual impairment and of being bypassed by relatives and staff who speak over them. Address the patient directly, give time, use hearing aids and glasses, write key points in large print, and assess capacity formally when there is doubt. Many patients with mild or moderate dementia can make decisions about their care when supported. For patients who cannot, a best-interests decision is made with the family's input and recorded. Discuss realistic outcomes, including functional recovery and the risks of anaesthesia, frankly.`
        },
        {
          title: `Mental illness and intellectual disability`,
          content: `A psychiatric diagnosis does not, by itself, mean that a patient lacks capacity for a surgical decision. Assess capacity for the specific decision. Mental health legislation generally authorises treatment of the mental disorder, not unrelated physical conditions; consent for a surgical procedure in a detained psychiatric patient follows the ordinary rules. In Nigeria the colonial-era Lunacy Act has been replaced by a National Mental Health Act; ask the psychiatry team how it applies before relying on it for any decision. For patients with intellectual disability, use simplified language, pictures and the help of carers who know how the patient communicates best.`
        },
        {
          title: `Language, literacy and sensory barriers`,
          content: `UNTH serves patients who may speak Igbo, Hausa, Yoruba, Nigerian Pidgin, English and other languages, and many have limited literacy in English. The National Health Act places the burden of communicating in an understandable language on the provider. Use a trained interpreter or a staff member fluent in the language who is not part of the family. Avoid using children as interpreters, and be cautious with relatives, who may filter information or impose their views. For the deaf, use writing, sign-language interpreters or pictures. For the illiterate, read the form aloud in the patient's language, use a thumbprint with an independent witness, and record the interpreter's name.`
        },
      ],
    },
    {
      title: `Specific Consents in Surgical Practice`,
      content: `Some interventions require separate, specific consent beyond the general consent for an operation, either because of their legal status, their particular risks or their use beyond the patient's own care.`,
      subsections: [
        {
          title: `Blood transfusion`,
          content: `Transfusion should be discussed whenever it is a realistic possibility. Explain why it may be needed, the alternatives (iron, tranexamic acid, cell salvage where available), and the risks: transfusion reactions, transfusion-associated circulatory overload, and the residual risk of transfusion-transmitted infection, which in settings with incomplete donor screening deserves honest mention. Record the patient's decision, including any blood products they will not accept. In an emergency where the patient cannot consent and has no known valid refusal, transfusion may be given under necessity.`
        },
        {
          title: `Anaesthesia and regional blocks`,
          content: `Consent for anaesthesia is the responsibility of the anaesthetist, who will discuss general, regional or local options and their specific risks. The surgical consent form usually records the planned type of anaesthesia, but the house officer should not attempt to give a detailed anaesthetic consent. For procedures under local anaesthesia performed by the surgical team, such as digital blocks or excision of small lesions, the operating doctor obtains consent and explains the risks of the block, including the rare risk of local anaesthetic toxicity.`
        },
        {
          title: `Clinical photography and images`,
          content: `Photographs are central to plastic surgery for planning, monitoring and outcome assessment. Separate consent is required for each use:

| Use | Consent needed | Storage |
| --- | --- | --- |
| Clinical record | Verbal or written consent recorded in notes | Secure hospital system, not personal phones |
| Teaching within the hospital | Specific consent, identifying features removed where possible | Secure, access-controlled |
| Publication or conference | Specific written consent; the patient should see the image where identifiable | As per journal and hospital policy |
| Social media or marketing | Specific written consent; generally discouraged for identifiable images | Not for personal accounts |

Never share identifiable patient images on personal messaging groups without consent. Images of children, genitalia and breasts need particular care. Consent may be withdrawn, and images not yet used must then be removed from teaching material.`
        },
        {
          title: `Tissue, amputated parts and organs`,
          content: `Patients should be told when tissue will be removed and what will happen to it: histology, disposal, or retention for teaching or research. In many Nigerian communities the disposal of amputated limbs, digits, placentas and other body parts has cultural and religious significance, and families may wish to bury them. Ask, record the wishes, and follow hospital policy. Retention of tissue for research requires separate consent and ethics approval.`
        },
        {
          title: `HIV and other testing`,
          content: `HIV testing in Nigeria follows national guidelines built on the WHO principles of consent, confidentiality, counselling, correct results and connection to care. Testing should be explained and voluntary, with pre-test information and post-test counselling. Routine opt-out testing in certain settings is permissible where the patient is informed and can decline. Do not test a patient for HIV, hepatitis B or C or pregnancy without their knowledge simply because surgery is planned; explain why the test is relevant and obtain consent.`
        },
        {
          title: `Teaching, students and research`,
          content: `Patients in teaching hospitals should be told that students and trainees are involved in their care, and may decline examination by students without any effect on their treatment. Intimate examinations by students on anaesthetised patients require specific prior consent.

Research requires separate written consent that meets the standards of the Declaration of Helsinki and national research ethics guidance, with approval from a research ethics committee. The patient must understand that participation is voluntary and that declining will not affect their care. Adding an extra biopsy, a longer operation or the use of identifiable data for research under cover of the surgical consent is unethical.`
        },
        {
          title: `Aesthetic and elective procedures`,
          content: `For procedures that are not medically necessary, the threshold for disclosure is higher. Patients should receive full information about risks, realistic outcomes, the possibility of revision, costs including those of complications, and alternatives including no surgery. A cooling-off period between consultation and surgery is strongly recommended. Assess motivation and expectations; screen for body dysmorphic concerns where suspected.`
        },
      ],
    },
    {
      title: `Consent in Resource-Limited Settings`,
      content: `The principles of consent do not lower with resources, but the way they are delivered must adapt to the realities of a busy teaching hospital in Nigeria.`,
      subsections: [
        {
          title: `The ward reality`,
          content: `On a typical night the house officer may be asked to "consent" several patients for the next day's list, with little time, sometimes for operations not yet confirmed by the consultant. Patients may have been waiting for weeks, may have spent their savings on materials and drugs, and may fear that asking questions will make them seem ungrateful. Relatives crowd the bedside. Interpreters are not always available. Records may be paper notes that go missing.

These pressures are the reason that consent is so often deficient, not a justification for it. Each pressure has a practical response.`
        },
        {
          title: `Practical strategies`,
          content: `- Hold the main consent discussion in the clinic or at the ward round with the operating surgeon, not at midnight
- Develop procedure-specific information sheets in English and the local languages, with drawings, for common operations such as skin grafting, flap reconstruction, burn excision, hand tendon repair and cleft surgery
- Keep a unit list of standard risks for each common procedure, agreed by the consultants and reviewed periodically
- Use staff who speak the patient's language and record their names
- Speak to the patient alone for part of the conversation
- Explain costs honestly, including the costs of complications, and involve social welfare early
- Use teach-back routinely
- Write clearly in the notes, in full words, at the time of the discussion
- Decline politely to take consent for procedures you cannot explain, and tell the senior who asked you
- Never let consent paperwork delay emergency treatment`
        },
        {
          title: `Audit and improvement`,
          content: `Consent is easily audited. A unit can review a sample of case notes against standards: was the procedure written in full without abbreviations, were specific risks recorded, were alternatives documented, was the consent taken by an appropriate person, was it taken before premedication, was the interpreter named where used. Patient recall surveys, in which patients are asked after surgery what they were told, are also informative. House officers are well placed to lead such audits, and a closed audit loop is good evidence of quality for training portfolios.`
        },
      ],
    },
  ],

  keyPoints: [
    `Valid consent requires a patient with capacity, acting voluntarily, who has been adequately informed about a specific procedure`,
    `Consent is a process of dialogue documented in the notes; the signed form is only evidence that it occurred`,
    `Montgomery requires disclosure of material risks (those a reasonable person in the patient's position, or this particular patient, would consider significant) and of reasonable alternatives`,
    `Section 23 of the National Health Act 2014 requires disclosure of health status, options, benefits, risks, costs and consequences, and the right to refuse, in a language and manner the patient understands`,
    `The Supreme Court of Nigeria in Okonkwo confirmed that a competent adult may refuse treatment, including blood, on religious grounds`,
    `Capacity is presumed, decision-specific and time-specific; assess understanding, retention, weighing and communication, and treat reversible causes first`,
    `An unwise decision does not by itself indicate lack of capacity`,
    `In emergencies, treat what is immediately necessary under the doctrine of necessity and never delay for a relative's signature or payment`,
    `Relatives' agreement records consultation but does not replace a best-interests decision for an adult who lacks capacity`,
    `Consent should be taken by the operator or a suitably trained delegate; a house officer should decline to consent for procedures they cannot explain`,
    `Consent should never be obtained after sedative premedication except in emergencies`,
    `Separate specific consent is needed for photography, research, tissue retention and HIV testing`,
  ],

  examTips: [
    `Be able to state the Montgomery material risk test verbatim in substance, and contrast it with Bolam and Sidaway`,
    `In capacity questions, check all four abilities and remember that an unwise decision is not incapacity`,
    `When a question involves an unconscious patient and a time-critical intervention, the answer is usually to proceed under necessity and document`,
    `In questions about competent adults refusing treatment, the answer is to respect the refusal after exploring reasons and confirming capacity; quote Okonkwo for Nigeria`,
    `For unexpected intraoperative findings, the answer is to do only what is necessary and defer the rest`,
    `Remember that the National Health Act specifically includes costs and the language of disclosure`,
    `Know the distinction between battery (no consent) and negligence (inadequate information)`,
  ],

  clinicalPearls: [
    `Ask "What do you do for a living, and what matters most to you?" before discussing risks; the answer tells you which risks are material`,
    `Draw the operation, including the donor site and the scars; patients remember pictures better than words`,
    `Give both framings of a risk: "5 in 100 get an infection, so 95 in 100 do not"`,
    `Spend at least part of the consent conversation with the patient alone, especially when family pressure is suspected`,
    `Write the procedure in full on the consent form; "Excision of lump, right index finger, and skin graft from left groin" protects everyone, "Exc + SSG" protects no one`,
    `When a patient refuses, ask "What worries you most?" before anything else; fear of cost or of pain is often the real reason`,
    `Record the interpreter's name and language every time an interpreter is used`,
    `If you would not be comfortable explaining the operation in front of the consultant, you should not be taking consent for it`,
  ],

  commonMistakes: [
    `Taking consent at midnight for the next morning's list without knowing the procedure`,
    `Getting signatures after premedication or on the theatre trolley`,
    `Using abbreviations or jargon on the consent form`,
    `Failing to discuss alternatives, including no treatment`,
    `Describing risks as "rare" or "small" without numbers`,
    `Treating a relative's signature as consent for a competent adult, or requiring a husband's signature for a competent woman`,
    `Assuming that a patient who refuses lacks capacity`,
    `Performing additional procedures in theatre that were not discussed and were not urgent`,
    `Sharing identifiable clinical photographs on personal messaging groups without consent`,
    `Delaying emergency treatment while waiting for relatives or payment`,
  ],

  references: [
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206, Supreme Court of Nigeria.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Federal Government Official Gazette.`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria (Rules of Professional Conduct for Medical and Dental Practitioners). Abuja: MDCN; 2008 edition.`,
    `Bolam v Friern Hospital Management Committee [1957] 1 WLR 582.`,
    `Re C (Adult: Refusal of Treatment) [1994] 1 WLR 290.`,
    `Sidaway v Board of Governors of the Bethlem Royal Hospital [1985] AC 871.`,
    `General Medical Council. Decision making and consent. London: GMC; 2020.`,
    `Department for Constitutional Affairs. Mental Capacity Act 2005 Code of Practice. London: The Stationery Office; 2007.`,
    `Beauchamp TL, Childress JF. Principles of Biomedical Ethics. 8th ed. New York: Oxford University Press; 2019.`,
    `Appelbaum PS. Assessment of patients' competence to consent to treatment. N Engl J Med 2007;357:1834–1840.`,
    `Emanuel EJ, Emanuel LL. Four models of the physician–patient relationship. JAMA 1992;267:2221–2226.`,
    `Ezeome ER, Marshall PA. Informed consent practices in Nigeria. Developing World Bioethics 2009;9(3):138–148.`,
    `Royal College of Surgeons of England. Consent: Supported Decision-Making. A Guide to Good Practice. London: RCS; 2016.`,
    `Chester v Afshar [2004] UKHL 41.`,
    `Gillick v West Norfolk and Wisbech Area Health Authority [1986] AC 112.`,
    `World Health Organization. WHO Surgical Safety Checklist. Geneva: WHO; 2009.`,
    `World Medical Association. Declaration of Helsinki: Ethical Principles for Medical Research Involving Human Participants. Revised at the 75th WMA General Assembly, Helsinki; 2024.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 42-year-old tailor is scheduled for excision of a ganglion from the palmar aspect of his right index finger. He asks whether he needs to know about uncommon complications. Under the Montgomery standard, which risks must be disclosed?`,
      options: [
        `All risks with an incidence above 1%`,
        `Those that a responsible body of hand surgeons would routinely disclose`,
        `Those a reasonable person in his position would consider significant, and those the doctor knows or should know he would consider significant`,
        `Every conceivable risk, however remote, to avoid litigation`,
        `Only the risks he specifically asks about`,
      ],
      correctAnswer: 2,
      explanation: `Montgomery defines material risk by what a reasonable person in the patient's position would attach significance to, or what this particular patient would. For a tailor, even an uncommon digital nerve injury affecting fine finger function is material. A percentage threshold is not the test. The Bolam professional standard was rejected for disclosure. Listing every conceivable risk defeats understanding, and waiting for questions puts the burden wrongly on the patient.`,
    },
    {
      id: `q2`,
      question: `A 68-year-old retired teacher with diabetic foot gangrene refuses below-knee amputation. He explains accurately that without it he may die of sepsis, repeats this an hour later, says he would rather risk death than live without his leg, and is consistent. He is not delirious. What is the most appropriate action?`,
      options: [
        `Accept the refusal, document the capacity assessment and the risks explained, continue other treatment and offer to revisit the decision`,
        `Ask his eldest son to sign the consent form, since the patient is making an irrational choice`,
        `Request a psychiatric admission because refusal of life-saving surgery indicates depression`,
        `Proceed under the doctrine of necessity because the condition is life-threatening`,
        `Discharge him because he has refused the recommended treatment`,
      ],
      correctAnswer: 0,
      explanation: `He understands, retains, weighs and communicates a consistent decision, so he has capacity, and an unwise decision is not incapacity (Re C; Okonkwo in Nigeria). His refusal must be respected while other care continues and the door is left open. A son cannot consent for a competent adult. Necessity applies only when the patient lacks capacity. Psychiatric referral may help if depression is suspected, but refusal alone is not evidence of it, and discharge abandons him.`,
    },
    {
      id: `q3`,
      question: `At 11 pm a registrar asks you, a house officer, to "consent" a patient for a radial forearm free flap reconstruction of the floor of mouth tomorrow. You have never seen the operation and do not know its specific risks. What should you do?`,
      options: [
        `Complete the hospital's standard consent form listing bleeding, infection and scarring`,
        `Get the patient to sign the form and ask the registrar to countersign in the morning`,
        `Ask the night nurse to explain the operation, since she has assisted with it before`,
        `Politely decline to take the consent, explain why to the registrar, and suggest the operating surgeon consents the patient`,
        `Give the patient a printed leaflet and record that consent was obtained`,
      ],
      correctAnswer: 3,
      explanation: `Consent should be taken by the operator or a delegate trained and knowledgeable about the procedure and its risks. A house officer who cannot explain a free flap, including flap failure and donor-site morbidity, cannot take valid consent and should decline, explaining why. A generic form omits material procedure-specific risks. Countersigning later does not repair an uninformed discussion. A nurse is not the appropriate delegate, and a leaflet alone is not dialogue.`,
    },
    {
      id: `q4`,
      question: `A 25-year-old motorcyclist is brought in unconscious with a GCS of 7, hypotension and a FAST scan showing free intraperitoneal fluid. No relatives can be traced and he has no documents. The surgeon decides on immediate laparotomy. What is the correct basis for proceeding?`,
      options: [
        `Wait until a relative is found to sign the consent form`,
        `Proceed under the doctrine of necessity, doing what is immediately required, and document the reasons`,
        `Obtain a court order before operating`,
        `Ask two nurses to sign as witnesses on his behalf`,
        `Proceed only if a deposit is paid by the police who brought him`,
      ],
      correctAnswer: 1,
      explanation: `An unconscious patient in haemorrhagic shock lacks capacity and delay risks death, so necessity permits the treatment immediately required to save life. The record should state why consent could not be obtained and why surgery was necessary. Waiting for relatives or a court order would be fatal and is not required. Nurses' signatures add nothing legally. The National Health Act forbids refusing emergency treatment, so a deposit must not be demanded first.`,
    },
    {
      id: `q5`,
      question: `A 35-year-old Jehovah's Witness with capacity has a signed advance decision refusing blood. After excision of a large burn eschar she is bleeding and her haemoglobin has fallen to 6 g/dL. She remains alert and repeats her refusal privately to the consultant. What is the most appropriate management?`,
      options: [
        `Transfuse because her life is in danger`,
        `Apply urgently for a court order to transfuse`,
        `Ask the church elders to persuade her and transfuse if she relents under their pressure`,
        `Wait until she becomes drowsy and then transfuse under necessity`,
        `Respect the refusal and use blood-conservation measures such as haemostasis, tranexamic acid and iron, with senior involvement`,
      ],
      correctAnswer: 4,
      explanation: `A competent adult may refuse blood even if it may lead to death; Okonkwo confirmed this in Nigeria. Her refusal is informed, voluntary and repeated privately, and must be respected while every acceptable alternative is used. Transfusing her, or waiting until she loses consciousness to bypass her valid advance refusal, would be battery. A court order is not appropriate for a competent adult. Using pressure from others undermines voluntariness.`,
    },
    {
      id: `q6`,
      question: `A 7-year-old boy with a pelvic fracture and haemorrhagic shock needs urgent transfusion. His parents, both Jehovah's Witnesses, refuse blood. Crystalloid and tranexamic acid have been given and he continues to deteriorate. What is the most appropriate course?`,
      options: [
        `Respect the parents' refusal because they hold parental responsibility`,
        `Inform the consultant and hospital management, and if his life is in imminent danger give blood in his best interests and document fully`,
        `Ask the child whether he wants blood and follow his answer`,
        `Transfer him to another hospital without transfusing`,
        `Wait for a court order before giving any blood regardless of his condition`,
      ],
      correctAnswer: 1,
      explanation: `The child's best interests are paramount, and parental refusal of life-saving treatment does not bind the doctor. Seniors and management should be involved and a court order sought if time allows, but when death is imminent the necessary blood should be given and fully documented. A 7-year-old cannot make this decision. Transfer of an unstable child delays treatment, and waiting for a court regardless of deterioration risks a preventable death.`,
    },
    {
      id: `q7`,
      question: `An 82-year-old woman, two days after hip hemiarthroplasty, is confused and agitated at night but lucid, oriented and conversing sensibly each morning. She needs debridement of a sacral pressure ulcer, which is not urgent. When and how should consent be sought?`,
      options: [
        `At night, since that is when the team is available`,
        `From her daughter, because she has dementia`,
        `It is unnecessary because debridement is a nursing procedure`,
        `In the morning during her lucid period, after assessing capacity and treating causes of delirium`,
        `By the anaesthetist only, since sedation is involved`,
      ],
      correctAnswer: 3,
      explanation: `Capacity is time-specific and may fluctuate with delirium. When a decision can wait, consent should be sought during a lucid period, after treating reversible causes, with the assessment and timing recorded. Night-time confusion is the worst time to assess her. Delirium is not dementia, and the daughter cannot consent for a capacitous adult. Surgical debridement needs consent, and the anaesthetist consents only for anaesthesia.`,
    },
    {
      id: `q8`,
      question: `A 50-year-old Igbo-speaking woman with limited English is listed for excision biopsy of a breast lump. The only person available to interpret is her 12-year-old son. The operation is planned for the following week. What should you do?`,
      options: [
        `Defer the consent discussion and arrange an adult interpreter, ideally an Igbo-speaking staff member who is not a relative`,
        `Use the son as interpreter, since he speaks both languages fluently`,
        `Explain in English slowly and have her sign the form`,
        `Ask the son to sign the consent form on her behalf`,
        `Use a written English leaflet and ask her to sign once she has read it`,
      ],
      correctAnswer: 0,
      explanation: `Information must be given in a language the patient understands; the National Health Act puts this duty on the provider. A child is inappropriate for sensitive breast-cancer information and may filter it. Because the operation is a week away, there is time to arrange a suitable interpreter and record their name. English explanation or an English leaflet will not produce understanding. A son cannot consent for his competent mother.`,
    },
    {
      id: `q9`,
      question: `During excision of a forearm lipoma under local anaesthesia, the patient suddenly says "Stop, I don't want this any more." Bleeding is controlled and the wound is open. What is the most appropriate first response?`,
      options: [
        `Continue quickly because the operation is nearly finished`,
        `Give intravenous sedation and complete the excision`,
        `Remind her that she signed the consent form and so cannot withdraw`,
        `Ask a relative outside to give consent to continue`,
        `Pause, find out why, address pain or anxiety, and stop if she still wishes, closing the wound safely`,
      ],
      correctAnswer: 4,
      explanation: `Consent can be withdrawn at any time. The doctor should stop if safe and find out the reason: pain may be relieved with more local anaesthetic and anxiety with reassurance. If she still wishes to stop, the procedure must stop, doing only what is needed to make her safe, such as closing the wound. Continuing, sedating her to finish, or relying on a signed form all override her withdrawal and would amount to battery.`,
    },
    {
      id: `q10`,
      question: `A 30-year-old woman consented to open appendicectomy. At operation the appendix is inflamed, and the surgeon also finds a large but asymptomatic fibroid uterus. What is the appropriate management of the fibroids?`,
      options: [
        `Perform a myomectomy, since she is already anaesthetised`,
        `Perform a hysterectomy to prevent future problems`,
        `Remove the appendix only, document the finding and discuss the fibroids with her after recovery`,
        `Telephone her husband for consent to perform myomectomy`,
        `Close without removing the appendix and refer to gynaecology`,
      ],
      correctAnswer: 2,
      explanation: `Only what she consented to, or what is necessary to deal with an immediate threat, may be done. Asymptomatic fibroids pose no immediate danger, so they should be left and discussed with her when she can decide. Myomectomy or hysterectomy without consent would be battery, whatever the convenience. Her husband cannot consent for her. The appendicitis must still be treated as agreed.`,
    },
    {
      id: `q11`,
      question: `A 29-year-old married woman with a ruptured ectopic pregnancy is alert, has capacity and consents to emergency laparotomy. Her husband is travelling and unreachable. A ward staff member says the hospital requires the husband's signature. What is the correct course?`,
      options: [
        `Delay surgery until the husband can be contacted`,
        `Ask her brother to sign as the male next of kin`,
        `Transfer her to a hospital that does not require spousal consent`,
        `Treat her conservatively until her husband returns`,
        `Proceed on her own valid consent; a husband's signature is not legally required for a competent adult`,
      ],
      correctAnswer: 4,
      explanation: `A competent adult woman consents for herself; no spouse's signature is legally required, and the National Health Act forbids refusing emergency treatment. Delay in ruptured ectopic pregnancy risks death. A brother has no authority over a competent adult. Transfer or conservative care would endanger her. Hospital forms with spaces for relatives cannot override her legal right.`,
    },
    {
      id: `q12`,
      question: `A 55-year-old woman is admitted for mastectomy after a biopsy shows breast cancer. Her children ask the team not to use the word "cancer" with her because they believe it will make her lose hope. She has not yet been told the result. What should you do?`,
      options: [
        `Comply with the family's request and refer to it as a "lump"`,
        `Tell the family that they must inform her themselves`,
        `Acknowledge the family's concern, then ask the patient how much she wants to know and who she wants present, and disclose accordingly`,
        `Invoke therapeutic privilege and proceed without telling her`,
        `Postpone surgery indefinitely until the family agrees`,
      ],
      correctAnswer: 2,
      explanation: `She cannot validly consent to mastectomy without knowing why it is proposed. The therapeutic exception is narrow and does not cover a family's wish or general fear of upset. The right approach is to understand the family's concern and then ask the patient herself what she wants to know and who she wants involved. Hiding the diagnosis invalidates consent, delegating disclosure to relatives is inappropriate, and indefinite postponement harms her.`,
    },
    {
      id: `q13`,
      question: `Which of the following consent records best protects the patient and the doctor?`,
      options: [
        `"Consent obtained. Risks explained. Patient happy to proceed."`,
        `"Split skin graft right leg, donor left thigh, discussed in Igbo via Staff Nurse Eze. Risks: pain, partial or complete graft loss and possible regrafting, infection, donor scarring and possible keloid. Alternative: dressings only. Leaflet given. Patient explained back accurately."`,
        `"SSG R leg. Usual risks. Signed."`,
        `"Patient's husband consented on her behalf."`,
        `"Consent form signed in theatre reception after premedication."`,
      ],
      correctAnswer: 1,
      explanation: `A good record states the procedure in full, the site, the language and interpreter, the specific risks discussed, alternatives including dressings only, written information given and evidence of understanding by teach-back. Vague phrases such as "risks explained" or "usual risks" prove nothing. A husband cannot consent for a competent wife, and consent after premedication is of doubtful validity. Only the detailed entry would withstand scrutiny.`,
    },
    {
      id: `q14`,
      question: `Before a hand tendon repair, you need to tell a patient that tendon rupture occurs after about 5% of repairs in your unit's audit. Which explanation is best?`,
      options: [
        `"Rupture is a rare complication."`,
        `"There is a small risk of rupture, but you shouldn't worry."`,
        `"The risk of rupture is 0.05."`,
        `"About 5 in 100 repaired tendons break again, so about 95 in 100 do not; following the splint and therapy plan lowers this risk."`,
        `"Rupture doesn't happen if the surgery is done well."`,
      ],
      correctAnswer: 3,
      explanation: `Natural frequencies with a clear denominator, framed both positively and negatively and linked to what the patient can do, are best understood. Words like "rare" or "small" are interpreted inconsistently and minimise a real risk. A decimal probability is poorly understood. Claiming rupture never follows good surgery is false and misleading. Giving the unit's audited figure honestly supports Montgomery-standard disclosure.`,
    },
    {
      id: `q15`,
      question: `A 14-year-old girl with a mature hypertrophic scar on her forearm is booked for elective scar revision. Her parents have signed consent, but on the morning of surgery she cries and repeatedly says she does not want the operation. What is the most appropriate action?`,
      options: [
        `Postpone the operation, explore her fears with her and her parents, and reschedule only if she comes to agree`,
        `Proceed because her parents have given valid consent`,
        `Proceed under sedation so that she will not remember`,
        `Ask the anaesthetist to decide whether to proceed`,
        `Cancel all future treatment for her`,
      ],
      correctAnswer: 0,
      explanation: `For a non-urgent elective procedure, an older child's refusal carries great weight, and her assent should be sought. Forcing an elective scar revision on a distressed adolescent is neither in her interests nor ethical. Exploring her fears and postponing is correct. Proceeding on parental consent alone, or using sedation to overcome refusal, disregards her. The anaesthetist is not the decision maker, and abandoning further care is unwarranted.`,
    },
    {
      id: `q16`,
      question: `A patient arrives in theatre reception having received oral midazolam premedication. The scrub nurse notices that no consent form has been signed and the notes contain no record of a consent discussion. The operation is an elective excision of a lipoma. What should be done?`,
      options: [
        `Postpone the operation and obtain consent when the effects of premedication have worn off`,
        `Obtain the patient's signature now, since he appears alert`,
        `Ask a relative in the waiting area to sign`,
        `Proceed, since attending theatre implies consent`,
        `Proceed and obtain the signature in recovery`,
      ],
      correctAnswer: 0,
      explanation: `Benzodiazepine premedication may impair understanding and retention, so consent obtained now would be of doubtful validity, and there is no prior consent to confirm. For an elective lipoma there is no urgency, so the case should be postponed until he can consent properly. Attending theatre is not implied consent to surgery. Relatives cannot consent for him, and retrospective consent is no consent at all.`,
    },
    {
      id: `q17`,
      question: `A senior registrar wants to photograph a patient's facial burns on his personal phone and share them on the residents' WhatsApp group for teaching. The patient has consented to surgery only. What is the correct approach?`,
      options: [
        `Take the photographs, since consent to surgery covers clinical photography`,
        `Take the photographs but crop out the eyes before sharing`,
        `Share only with doctors, since they are bound by confidentiality`,
        `Ask a relative to consent to the photographs`,
        `Obtain specific consent for photography for the record and separately for teaching, and store images on a secure hospital system rather than a personal phone`,
      ],
      correctAnswer: 4,
      explanation: `Photography requires separate consent for each use: clinical record, teaching and publication. Facial burns are identifiable even when cropped. Personal phones and messaging groups are not secure storage. Consent to surgery does not extend to photography, sharing among doctors does not remove the need for consent, and a relative cannot consent for a competent adult. Images should be kept on a secure institutional system.`,
    },
    {
      id: `q18`,
      question: `A patient booked for elective hernia repair hesitates to sign. A staff member tells him, "If you don't sign now, you will lose your theatre slot and have to pay again." He then signs. Which element of valid consent has been compromised?`,
      options: [
        `Capacity`,
        `Disclosure of material risks`,
        `Understanding`,
        `Voluntariness`,
        `Specificity of the procedure`,
      ],
      correctAnswer: 3,
      explanation: `Threatening loss of the theatre slot and additional cost is coercion, which undermines voluntariness. Nothing suggests he lacks capacity, and the question does not concern disclosure or understanding of risks. The procedure itself is clearly specified. Consent given under such pressure may be invalid and should be revisited calmly, with time to reflect and his questions answered without threats.`,
    },
    {
      id: `q19`,
      question: `A 40-year-old man with a severe head injury is ventilated and will not regain capacity for days. He needs debridement and internal fixation of an open tibial fracture within the next day. His brother insists on signing the consent form. What is the best approach?`,
      options: [
        `Delay surgery until the patient can consent`,
        `Treat the brother's signature as legally sufficient consent`,
        `Proceed in the patient's best interests, consulting the brother about the patient's wishes and recording his views and the clinical reasoning`,
        `Refuse to involve the brother in the decision`,
        `Proceed only if the brother pays the full fee in advance`,
      ],
      correctAnswer: 2,
      explanation: `The patient lacks capacity and the procedure cannot safely wait. Treatment should proceed in his best interests, with the family consulted about his wishes and values. In Nigerian practice the brother's signature may be sought, but it records consultation rather than substituting for the senior clinician's best-interests decision. Delay risks infection, excluding the family is poor practice, and payment must not delay urgent care.`,
    },
    {
      id: `q20`,
      question: `A woman signed a consent form for release of a burn contracture of the neck 5 months ago in the outpatient clinic. She has since developed a new contracture of the axilla, and the plan now includes axillary release as well. On admission, what is required?`,
      options: [
        `Nothing further, since a signed form is valid indefinitely`,
        `A new consent discussion covering the revised plan and any changes in risk, with fresh documentation`,
        `A verbal reminder that she has already consented`,
        `Consent only for the axillary procedure, as the neck consent still stands`,
        `Consent from her husband for the additional procedure`,
      ],
      correctAnswer: 1,
      explanation: `Consent is specific to a procedure and a time. When the plan, the condition or the risks change, consent must be renewed rather than simply confirmed. Combining procedures changes operative time, risks and recovery, so a fresh discussion and documentation are required. An old form is not valid indefinitely, a verbal reminder does not inform her of the new plan, splitting consent ignores the combined risks, and her husband has no role.`,
    },
    {
      id: `q21`,
      question: `A 30-year-old with a 1 cm² fingertip pulp loss without exposed bone is consented for a full-thickness skin graft. Risks were discussed well, but healing by secondary intention with dressings was not mentioned. Why is this consent deficient?`,
      options: [
        `The donor site was not marked`,
        `The patient was not told the anaesthetic type`,
        `The risks were not discussed in percentages`,
        `A reasonable alternative, conservative healing with dressings, was not disclosed`,
        `The consent was not witnessed by a nurse`,
      ],
      correctAnswer: 3,
      explanation: `Montgomery requires disclosure of reasonable alternatives, and for a small fingertip injury without exposed bone, healing by secondary intention is a well-recognised option with good results. Omitting it means the patient could not make an informed choice. Site marking and anaesthesia are important but not the main deficiency here. Percentages are not mandatory if risks are conveyed understandably, and nurse witnessing is not a legal requirement.`,
    },
    {
      id: `q22`,
      question: `A patient was not warned of a small risk of permanent nerve damage before surgery. The complication occurs. She says she would still have had the operation eventually, but would have sought a second opinion and delayed it. Which case is most relevant to her claim?`,
      options: [
        `Bolam v Friern Hospital Management Committee`,
        `Chester v Afshar`,
        `Gillick v West Norfolk and Wisbech AHA`,
        `Re C (Adult: Refusal of Treatment)`,
        `Schloendorff v Society of New York Hospital`,
      ],
      correctAnswer: 1,
      explanation: `In Chester v Afshar the House of Lords held that causation was established where a properly warned patient would have deferred surgery and sought further advice, even if she would eventually have had it. Bolam concerns the professional standard of care. Gillick concerns minors' competence. Re C concerns the test of capacity. Schloendorff establishes the basic right of self-determination rather than causation for failure to warn.`,
    },
    {
      id: `q23`,
      question: `While being consented for burn excision and grafting, a patient asks how much the operation and the dressings afterwards will cost. The house officer replies that cost is not a clinical matter. Under the National Health Act 2014, what is the correct position?`,
      options: [
        `Costs are part of the information the provider must give; give an estimate or arrange for accurate cost information before she decides`,
        `Costs should be discussed only after surgery`,
        `Costs are the responsibility of the hospital accounts department alone, not the clinical team`,
        `Costs are relevant only for private patients`,
        `Discussing costs would be coercive and should be avoided`,
      ],
      correctAnswer: 0,
      explanation: `Section 23 of the National Health Act requires providers to inform users of the benefits, risks, costs and consequences of each option. Where patients pay out of pocket, costs are often decisive and are part of informed consent. The clinical team should provide an estimate or ensure accurate information is obtained. Deferring cost discussion until after surgery, or leaving it entirely to accounts, deprives the patient of material information.`,
    },
    {
      id: `q24`,
      question: `A 60-year-old farmer who cannot read or write in any language needs a below-elbow amputation for a mangled hand. He speaks Hausa, and the discussion is held through a Hausa-speaking staff nurse. He agrees to the operation. How should his consent be documented?`,
      options: [
        `Have his son sign the form, since the patient cannot write`,
        `Record verbal consent only, without a form`,
        `Ask the nurse to sign the form on his behalf`,
        `Record that he is illiterate and therefore cannot consent`,
        `Read the form to him in Hausa, take his thumbprint, have an independent witness sign, and record the interpreter's name in the notes`,
      ],
      correctAnswer: 4,
      explanation: `Illiteracy does not remove capacity. The form should be read to him in his language, his thumbprint taken, an independent witness should sign, and the interpreter's name and the discussion recorded. His son cannot consent for a competent adult. Verbal consent alone is weak documentation for an amputation. The interpreter should not sign as the patient. Declaring him unable to consent because he is illiterate is wrong and discriminatory.`,
    },
    {
      id: `q25`,
      question: `A consultant running a study on keloid biology wants to take an extra 5 mm biopsy of normal skin during a patient's planned keloid excision. The patient has signed consent for the excision only. What is required?`,
      options: [
        `Nothing, because the biopsy is taken through the same incision`,
        `Consent from the hospital ethics committee alone`,
        `Separate informed research consent from the patient, with ethics committee approval, making clear that declining will not affect care`,
        `Verbal consent obtained in the anaesthetic room`,
        `Consent from a relative, since the patient will be anaesthetised`,
      ],
      correctAnswer: 2,
      explanation: `Research requires separate, specific informed consent from the participant and approval by a research ethics committee, in line with the Declaration of Helsinki. The patient must know that declining will not affect his treatment. An extra biopsy for research is not covered by surgical consent even through the same incision. Ethics approval does not replace individual consent, anaesthetic-room consent is not free and informed, and relatives cannot consent for a competent adult.`,
    },
  ],
};

export default article;
