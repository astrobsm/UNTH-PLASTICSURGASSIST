import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Core Ethical Principles in Surgical Practice: A Working Guide for House Officers`,

  overview: `Every working day on a surgical firm raises ethical questions, most of them small and quiet. Who should be told the biopsy result first, the patient or the anxious son who has paid the bills? Should the intern take consent for a split skin graft he has never seen performed? What happens when a man with an open tibial fracture refuses amputation, or when a Jehovah's Witness with a bleeding pelvic fracture refuses blood? Can a photograph of an unusual burn be shared on the departmental WhatsApp group? What should a house officer do after giving the wrong drug, or after seeing a senior colleague operate while unwell? None of these questions is answered by anatomy or pharmacology, yet each can decide whether a patient is harmed, whether trust is kept, and whether a young doctor ends up before a disciplinary tribunal.

Medical ethics is the disciplined study of what doctors ought to do, and why. It is not a list of rules memorised for an examination, nor is it the same thing as the law, although the two overlap heavily. In Nigeria the practitioner works within several layers of obligation: the Code of Medical Ethics issued by the Medical and Dental Council of Nigeria (MDCN), statutes such as the National Health Act of 2014, the Child Rights Act, the Nigeria Data Protection Act of 2023 and the Compulsory Treatment and Care for Victims of Gunshots Act, decisions of the courts (including the landmark Supreme Court judgement in the Okonkwo case on refusal of blood), the policies of the teaching hospital, and international instruments such as the World Medical Association's International Code of Medical Ethics and Declaration of Helsinki. Above all of these sits the older and simpler idea that a patient who puts their body in a surgeon's hands is entitled to honesty, skill, respect and care.

The house officer occupies a particular position. You hold provisional rather than full registration with the MDCN, you work under supervision, and you are often the first and most frequent doctor the patient sees. You take histories in which secrets are disclosed, you are asked to obtain consent, you write the notes that become legal evidence, you are present at deaths, and you see the gaps between what the team says and what it does. Patients and relatives frequently tell the intern things they will not tell the consultant. That makes you both a guardian of patient trust and, sometimes, the only person who notices that something is wrong.

Ethical practice in a Nigerian teaching hospital also has its own textures. Most care is paid for out of pocket, so cost is woven into every decision about investigation and treatment. Families, not individuals, often make or strongly shape decisions, and a patient may defer completely to a husband, father or eldest son. Health literacy varies widely, consent may need to be taken through an interpreter in Igbo, Hausa, Yoruba or pidgin, and beliefs about illness may draw on religion and traditional medicine as much as on biomedicine. Resources such as intensive care beds, blood, theatre time and dialysis are scarce. Industrial action, staff shortages and long working hours put pressure on professional behaviour. None of this changes the core principles, but it changes how they must be applied.

This lecture sets out the main ethical frameworks, then works through the practical domains that matter most to a surgical house officer: informed consent, capacity, children, confidentiality and data, truth telling, competence and supervision, justice and resource allocation, end-of-life decisions, errors and candour, conflicts of interest, professional boundaries and conduct, teaching, research and clinical photography. It closes with a step-by-step method for working through a dilemma on the ward, and with the situations in which the right ethical act is simply to call a senior at once.`,

  learningObjectives: [
    `Define the four principles of biomedical ethics and apply them, together with other ethical frameworks, to common surgical ward dilemmas`,
    `Obtain valid informed consent, stating its elements, the standard of disclosure, who may take consent, and the exceptions for emergencies`,
    `Assess decision-making capacity using a structured test and act correctly when an adult lacks capacity or refuses treatment, including refusal of blood`,
    `Handle consent and safeguarding for children, including assent, parental refusal of life-saving treatment and suspected abuse`,
    `Protect patient confidentiality and personal data, list the recognised exceptions, and manage clinical photographs and messaging safely`,
    `Approach end-of-life decisions, DNACPR orders and futility with honesty and good palliative care`,
    `Respond to clinical errors with candour, report incidents, and recognise conflicts of interest and boundary violations`,
    `Use a structured method to analyse an ethical dilemma, document the reasoning, and escalate appropriately`
  ],

  sections: [
    {
      title: `Ethics, Law and Professionalism: The Foundations`,
      content: `**Ethics** asks what is right or good to do. **Law** sets out what society requires and what it will punish or compensate. **Professionalism** describes the behaviours, attitudes and standards that a profession expects of its members and on which public trust depends. The three overlap but are not identical. Something may be lawful but unethical (for example, giving a patient technically accurate but deliberately incomplete information to steer them towards a private procedure), and occasionally an act may be ethically defensible but unlawful. In practice, a doctor who follows sound ethical reasoning, documents it, and stays within the published codes is rarely in legal difficulty.

Medical ethics differs from personal morality. You may hold strong religious or personal views, and you are entitled to them, but the professional codes require that these views do not lead to discrimination, do not delay emergency treatment, and are not imposed on patients. Where conscientious objection is recognised (for example to taking part in termination of pregnancy), the objecting doctor still has a duty to ensure the patient can see another practitioner, and must still treat in an emergency.

**Where the obligations come from**

| Source | Nature | What it covers for a house officer |
|---|---|---|
| MDCN Code of Medical Ethics in Nigeria | Professional code; breaches can lead to discipline | Duties to patients, colleagues and society, consent, confidentiality, advertising, conduct, infamous conduct |
| National Health Act 2014 | Federal statute | Rights to information and consent, confidentiality of records, duty not to refuse emergency treatment |
| Nigeria Data Protection Act 2023 | Federal statute | Health data as sensitive personal data, lawful processing, security, data subject rights |
| Child Rights Act 2003 and state laws | Statute, domesticated state by state | Best interests of the child as paramount, protection from abuse |
| Compulsory Treatment and Care for Victims of Gunshots Act 2017 | Federal statute | Gunshot victims must be treated immediately without demanding a police report or deposit |
| Court decisions | Case law | Right of a competent adult to refuse treatment (Okonkwo), standards of negligence |
| WMA International Code and Declaration of Helsinki | International professional instruments | Global duties of physicians, research on human participants |
| Hospital policies | Institutional | Consent forms, incident reporting, photography, DNACPR, escalation |

**The MDCN and professional discipline**

The MDCN registers practitioners and, through its investigating panel and the Medical and Dental Practitioners Disciplinary Tribunal, hears complaints of professional misconduct. The Code describes categories of misconduct that include neglect of professional duty, improper relationships with patients, abuse of confidence, improper advertising and canvassing, fee splitting, practising while impaired, and conduct that brings the profession into disrepute. Sanctions range from admonition to suspension or erasure from the register. Separately, a patient may sue in the civil courts for negligence or battery, and serious matters may become criminal. The house officer is personally accountable in all three arenas; working under supervision does not transfer your responsibility for your own acts to your consultant.

**Professionalism as a set of daily behaviours**

Professionalism is easier to recognise than to define. It includes being reliable and punctual, handing over properly, answering calls, writing legible dated and timed notes, being honest about what you know and what you have done, treating every patient and colleague with courtesy, keeping your knowledge current, and recognising the limits of your competence. Studies of doctors who are later disciplined repeatedly find that unprofessional behaviour during training (unreliability, poor responsiveness, lack of insight) predicts later problems. The habits formed in the house job tend to last a career.`,
      subsections: [
        {
          title: `The Duty of Care and Negligence`,
          content: `A legal duty of care arises as soon as a doctor accepts responsibility for a patient, which in hospital means from the moment the patient is under your team or you respond to a call about them. Negligence requires four elements: a duty of care, a breach of the expected standard, harm, and a causal link between the breach and the harm. The standard expected is that of a reasonably competent practitioner in the same role, judged against responsible professional opinion (the Bolam test, refined in Bolitho to require that the opinion be logically defensible). Courts in Nigeria have drawn heavily on these English principles.

For consent, the English Supreme Court in Montgomery (2015) moved away from the doctor-centred Bolam standard: the doctor must disclose any material risk, meaning a risk a reasonable person in the patient's position would consider significant, or one the doctor knows or should know this particular patient would consider significant. Nigerian courts are not bound by Montgomery, but the National Health Act already requires that the patient be told the range of options, their benefits, risks and costs, and the professional standard is moving in the same direction. Practise to the Montgomery standard and you will rarely fall short.`
        },
        {
          title: `Ethics Is Everyday, Not Exotic`,
          content: `Students often imagine ethics as the domain of rare and dramatic cases: conjoined twins, organ trafficking, euthanasia. In reality almost every ethical failure on a surgical ward is mundane:

- A patient is taken to theatre with a consent form that names the wrong side or no specific procedure
- A diagnosis of cancer is told to the family and deliberately hidden from the competent patient
- Results are discussed loudly at the bedside in an open ward
- A patient is left in pain overnight because no one wanted to wake the registrar
- A drug error is quietly corrected and never mentioned
- A poor patient is kept waiting while a well-connected patient is seen first
- Photographs of a patient's genital burns circulate on a personal phone

Each of these is a breach of a core principle, and each is preventable by an attentive house officer.`
        }
      ]
    },
    {
      title: `Ethical Frameworks and the Four Principles`,
      content: `Several frameworks help doctors reason about what to do. None is complete on its own; experienced clinicians move between them.

**The four principles (principlism)**

Beauchamp and Childress proposed four mid-level principles that people of different religious and philosophical backgrounds can accept, even when they disagree about the deeper justification. They are the most widely taught framework and the language of most examination questions.

| Principle | Core idea | Surgical examples | Common tension |
|---|---|---|---|
| Respect for autonomy | Respect the informed, voluntary decisions of a person with capacity | Informed consent, honoring refusal, truth telling, confidentiality | Patient refuses treatment the team believes necessary |
| Beneficence | Act to benefit the patient, balancing benefits against risks and costs | Offering the operation most likely to help, adequate analgesia, timely surgery | Paternalism: overriding wishes "for their own good" |
| Non-maleficence | Avoid causing harm that is not justified by benefit | Not operating beyond competence, avoiding futile surgery, safe prescribing | Every operation causes some harm; the question is proportion |
| Justice | Fairness in distribution of benefits, risks and costs, and respect for rights and law | Triage, allocation of ICU beds and blood, non-discrimination | Individual patient's needs versus those of others waiting |

Autonomy has become dominant in modern Western ethics, but it is not absolute. It applies to people with capacity, it does not entitle a patient to demand treatment that is clinically inappropriate, and it can be limited when a person's choice threatens serious harm to others (for example in some infectious disease situations).

Beneficence and non-maleficence are often considered together. Surgery always involves harm (an incision, anaesthesia, pain, scars) and is justified only when the expected benefit outweighs it for this patient. The doctrine of **double effect** is sometimes invoked: an action with a good intended effect (relieving pain with morphine at the end of life) is permissible even if a foreseen but unintended bad effect (possible respiratory depression) occurs, provided the bad effect is not the means to the good one and the action is proportionate. In fact, properly titrated opioids at the end of life do not appear to shorten life meaningfully, so this rarely needs to be invoked.

Justice in a resource-limited system is unavoidable. Every time a theatre list is ordered, an ICU bed allocated or a unit of blood released, someone else is waiting. The house officer is not usually the person making these allocation decisions, but should understand that they must be made openly, on clinical grounds, and without favouritism.

**Other frameworks**

| Framework | Central question | Strength | Weakness |
|---|---|---|---|
| Consequentialism (utilitarianism) | Which action produces the best overall outcome? | Useful for public health, triage and resource allocation | Can justify sacrificing an individual for the many |
| Deontology (duty-based ethics) | What are my duties, regardless of outcome? | Protects rights, truth telling and promise keeping | Duties can conflict, and rigid rules ignore consequences |
| Virtue ethics | What would a good doctor do here? | Focuses on character: honesty, compassion, courage, practical wisdom | Gives less specific guidance in hard cases |
| Ethics of care | What does this relationship of dependency require? | Values attentiveness, responsiveness and relationships | Less useful for policy decisions |
| Casuistry | How were similar cases resolved? | Practical, case-based reasoning used by ethics committees | Depends on choosing the right comparison case |
| African communitarian ethics | What sustains the person within the community? | Recognises that identity and decisions are relational ("I am because we are") | Can be misused to override individual rights |

**Autonomy in a communal culture**

In many Nigerian families, a decision about major surgery is a family decision, and the patient may prefer that a spouse or elder speaks for them. Respecting this is itself an exercise of autonomy, provided the patient genuinely chooses it. The doctor's task is to ask the patient, privately if necessary, how they want information shared and decisions made. "Some patients like to hear everything themselves; others prefer that we speak mainly with a family member. What would you prefer?" What is not acceptable is assuming that the family speaks for a competent adult, giving a diagnosis to relatives and withholding it from the patient against the patient's wishes, or allowing family pressure to coerce a decision the patient does not want.`,
      subsections: [
        {
          title: `Applying the Principles: A Worked Example`,
          content: `A 58-year-old diabetic man has wet gangrene of the forefoot with ascending cellulitis and early sepsis. The team recommends a below-knee amputation. He refuses, saying he would rather die with two legs, and asks to try a herbal treatment at home.

- **Autonomy:** if he has capacity, he is entitled to refuse, even if the team thinks the choice unwise
- **Beneficence:** amputation is likely to save his life; the team must make sure he truly understands this, and explore less radical options (debridement and staged surgery, a ray or transmetatarsal amputation if feasible)
- **Non-maleficence:** forcing surgery on a competent adult would be battery; abandoning him would also cause harm
- **Justice:** he must receive the same care and respect as any other patient, whatever his decision

The ethical path is to assess capacity carefully, give clear information in his language with the risks of refusal stated plainly, explore the reasons for refusal (fear, cost, stigma, misunderstanding of what life after amputation looks like), offer to involve family and perhaps a patient who has had an amputation, offer the alternatives, document the discussion, continue antibiotics and wound care he will accept, and leave the door open to change his mind. Refusal of one treatment is never refusal of all care.`
        },
        {
          title: `When Principles Conflict`,
          content: `The principles are prima facie duties: each is binding unless it conflicts with another of equal or greater weight. No formula ranks them. Instead, specify what each principle requires in this case, weigh them, and choose the course that best honours all of them, infringing any one only as far as necessary and only for a good reason. Some common conflicts:

- **Autonomy versus beneficence:** a competent patient refuses life-saving treatment
- **Confidentiality versus protection of others:** a patient with an uncontrolled seizure disorder continues to drive commercial vehicles
- **Beneficence versus justice:** the last ICU bed is needed both for a patient on the ward and a patient arriving from the emergency room
- **Non-maleficence versus beneficence:** a frail patient with a perforated viscus may die without surgery and may die because of it

Complex conflicts should be discussed with the consultant, and where available with the hospital's clinical ethics committee or medicolegal adviser.`
        }
      ]
    },
    {
      title: `Informed Consent: Principles and Practice`,
      content: `Consent is the legal and ethical expression of respect for autonomy. Touching a patient without valid consent, outside an emergency, may amount to battery even if the treatment is skilful and beneficial; failing to disclose a material risk that then occurs may amount to negligence. Beyond the law, consent is a conversation that allows the patient to take part in decisions about their own body.

**The elements of valid consent**

| Element | Meaning | How to check |
|---|---|---|
| Capacity | The patient can understand, retain, weigh and communicate a decision | Apply the functional test (next section) |
| Disclosure | The patient has been given the information a reasonable person, and this particular person, would want | Diagnosis, nature and purpose of the procedure, material risks, alternatives including no treatment, likely outcome, who will operate, cost |
| Understanding | The patient has understood the information | Ask them to explain it back in their own words (teach back) |
| Voluntariness | The decision is free from coercion or undue pressure | Speak with the patient alone if family pressure is suspected |
| Decision | The patient agrees (or refuses) | Signature or verbal agreement, documented |

**What must be disclosed**

The patient should be told: the diagnosis and its likely course without treatment; the nature of the proposed procedure, including what will actually be done (for example "we will take skin from your thigh to cover the wound on your leg"); the intended benefits and the chance of achieving them; serious risks even if rare (death, loss of limb, paralysis) and frequent risks even if minor (infection, bleeding, scarring, graft loss, need for further surgery); reasonable alternatives, including non-operative treatment and doing nothing; the anaesthetic involved; the likely recovery, scars and time away from work; who will perform the operation and whether trainees will be involved; and in a system of out-of-pocket payment, the expected costs. Any additional procedure that may become necessary (for example "if the bowel is dead we may need to make a stoma") must be discussed beforehand, because an unconsented extension of surgery is only justified if it is immediately necessary to save life or prevent serious harm and cannot wait until the patient wakes.

**Forms of consent**

- **Implied consent:** the patient holds out an arm for a blood sample; acceptable for minor, low-risk acts, but the patient should still know what is being done
- **Verbal consent:** acceptable for many bedside procedures (catheter, cannula, wound dressing), and should be noted in the records
- **Written consent:** expected for operations, procedures under anaesthesia or sedation, blood transfusion in many institutions, research and clinical photography for publication

A signature on a form is evidence that a discussion took place, not consent itself. A signed form with no evidence of a meaningful conversation will not protect the doctor, and a well-documented discussion without a form may.

**Consent as a process**

For elective surgery, consent should begin in clinic, when the decision to operate is made, with time to reflect, and should be confirmed on admission. Signing a form in the anaesthetic room, after premedication, or minutes before surgery, when the patient feels unable to say no, undermines voluntariness. The patient may withdraw consent at any time before or during a procedure performed under local anaesthesia; if the patient asks the surgeon to stop, the surgeon should stop unless stopping would itself endanger the patient, and should explain this.`,
      subsections: [
        {
          title: `Who Should Take Consent`,
          content: `Consent should be taken by the surgeon performing the procedure or by someone who is capable of performing it, or who has been specifically trained to take consent for it and understands its risks and alternatives well enough to answer questions. A house officer asked to "go and consent the patients on tomorrow's list" for procedures they do not understand is placed in an unsafe position. The correct response is polite but firm: "I can start the conversation and check the basics, but I don't know enough about a pedicled flap to explain the risks properly. Could the registrar see the patient, or could I come with you?" Taking consent for a procedure you do not understand is a breach of the professional code, and in any later dispute you will be asked to explain what you told the patient.

House officers can appropriately take consent for procedures within their competence, such as wound suturing, urinary catheterisation, nasogastric tube insertion, cannulation, incision and drainage of a superficial abscess under supervision, and blood transfusion, after training.`
        },
        {
          title: `Interpreters, Literacy and Understanding`,
          content: `A patient who does not speak English fluently has the same right to information as any other. Use a trained interpreter or a bilingual member of staff where possible. Family interpreters are often used in practice but are less reliable; they may filter, soften or alter information, especially about cancer or sexual health, and children should never be used to interpret for parents about sensitive matters. Record who interpreted and in which language.

For patients who cannot read, the form should be read aloud and explained, and a thumbprint may be used in place of a signature with a witness who is independent of the surgical team. Diagrams, models and photographs of expected results (with consent from the patients pictured) help understanding. The teach back method ("To check I have explained it properly, can you tell me what the operation will involve and what might go wrong?") is far more reliable than asking "Do you understand?"`
        },
        {
          title: `Emergencies and the Unconscious Patient`,
          content: `When a patient lacks capacity because of an emergency (unconsciousness, shock, severe head injury) and treatment is immediately necessary to save life or prevent serious deterioration, doctors may provide that treatment without consent, under the doctrine of necessity. The treatment must be limited to what is needed until the patient regains capacity. Relatives should be informed and their views on the patient's known wishes sought, but in Nigerian law, as in English law, relatives do not have legal power to consent for another adult unless specifically authorised. If there is a valid and applicable advance refusal (for example a Jehovah's Witness advance directive card refusing blood), it should be respected even in an emergency.

The emergency exception does not permit treatment that can safely wait. For example, a patient brought unconscious with a hand injury may have life-threatening injuries managed immediately, but an elective decision about ray amputation of a mangled finger can wait until he can take part.`
        }
      ]
    },
    {
      title: `Decision-Making Capacity and Refusal of Treatment`,
      content: `Capacity is decision-specific and time-specific. A patient may have capacity to consent to a dressing change but not to a complex reconstruction, or may lack capacity at 3 a.m. while delirious and regain it by the afternoon. Every adult is presumed to have capacity unless shown otherwise, and a decision that seems unwise or unusual is not, on its own, evidence of incapacity.

**The functional test**

Nigeria does not have a single statute equivalent to the English Mental Capacity Act, but the widely used functional test derived from English common law and that Act is accepted in clinical practice. It has two stages.

1. Is there an impairment of, or disturbance in, the functioning of the mind or brain (for example delirium, dementia, intoxication, head injury, severe pain, psychosis, hypoglycaemia, sedation)?
2. Does that impairment mean the patient cannot make this particular decision now?

The patient lacks capacity for the decision if they cannot do any one of the following:

| Ability | Questions to explore |
|---|---|
| Understand the relevant information | Can they describe in their own words what is wrong and what is proposed? |
| Retain it long enough to decide | Can they repeat key points a few minutes later? |
| Use or weigh it in reaching a decision | Can they explain why they are choosing this, balancing benefits and risks? |
| Communicate the decision | By any means, including writing, gestures or an interpreter |

Before concluding that a patient lacks capacity, take all practicable steps to help them decide: treat reversible causes (correct hypoglycaemia, hypoxia and pain, allow sedation to wear off), choose the best time of day, use simple language and an interpreter, involve a trusted relative to help explain, and give information in small pieces. Document the assessment specifically: "Patient able to state that his leg is infected and that without amputation he may die; able to repeat this after ten minutes; explains that he would rather die than live as an amputee because of his work as a farmer; capacity present for this decision."

**When the patient lacks capacity**

If the patient lacks capacity and the decision cannot wait, act in the patient's best interests. Best interests is not simply the medically optimal choice. It includes the patient's previously expressed wishes, values and beliefs; the views of family and those close to the patient about what the patient would have wanted; whether the patient is likely to regain capacity and whether the decision can wait; and the least restrictive option. Family members are consulted, not obeyed; they cannot consent on behalf of an adult in law, but their knowledge of the patient is essential. Where the decision is serious and contested, the consultant should lead, a second senior opinion should be obtained, and the hospital's legal department may need to approach the court.

**Refusal by a competent adult**

A competent adult may refuse any treatment, including life-saving treatment, for reasons that are rational, irrational or no reason at all. This was affirmed by the Supreme Court of Nigeria in Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001), concerning an adult Jehovah's Witness who refused blood transfusion; the court held that the right to refuse treatment flows from the constitutional rights to privacy and freedom of thought, conscience and religion, and that a doctor who respects such a refusal is not guilty of misconduct. Treating a competent adult against their refusal is battery.

When a patient refuses recommended treatment:

1. Confirm capacity for this decision, and treat anything that may be impairing it
2. Make sure the information was understood, including the specific consequences of refusal
3. Explore the reasons; refusal often rests on fear, cost, misunderstanding, distrust or a previous bad experience, many of which can be addressed
4. Offer alternatives and partial treatment
5. Involve the consultant, and with the patient's permission the family, a chaplain or imam, or a counsellor
6. Respect the decision if capacity is confirmed, continue all other care, and say that the patient can change their mind
7. Document the discussion fully, including the risks explained and the patient's words; a signed refusal of treatment form is helpful but not essential

**Discharge against medical advice**

Patients sometimes leave hospital against advice, often because of cost or the wish to try alternative treatment. Do not threaten or detain a competent patient. Explain the risks, offer whatever can be done before they go (a dressing, a prescription, a referral letter, a follow-up date), ask them to sign a discharge against advice form, and record the discussion. Make clear that they can return at any time. Detaining a competent patient for non-payment of bills is unlawful, although hospitals sometimes do it; the house officer should not participate in it and should raise it with seniors.`,
      subsections: [
        {
          title: `Refusal of Blood: A Practical Approach`,
          content: `Jehovah's Witnesses, and some others, refuse transfusion of whole blood and its primary components (red cells, white cells, platelets, plasma). Many will accept some fractions (albumin, clotting factors, immunoglobulins) and some techniques (cell salvage in continuity with the circulation, haemodilution), but this is a matter of individual conscience and must be asked, not assumed.

- Identify the patient's position early, ideally at booking, privately and without family members or church elders present, so that the decision is the patient's own
- Record precisely which products and techniques are acceptable, using a structured checklist; many patients carry an advance decision card
- Plan bloodless strategies for elective surgery: correct anaemia preoperatively (iron, folate, erythropoiesis-stimulating agents where available), stop anticoagulants and antiplatelet drugs when safe, meticulous haemostasis, tourniquets in limb surgery, staged procedures, tranexamic acid where appropriate, cell salvage if acceptable, and senior operators
- In an emergency, a valid and applicable advance refusal must be respected even if the patient is unconscious; if there is genuine doubt about its validity, give life-saving treatment while seeking clarification

The surgeon may decline to undertake elective surgery under conditions they consider unsafe, but must then refer the patient to a colleague who will, and may never abandon a patient in an emergency.`
        },
        {
          title: `Patients Who Lack Capacity Long Term`,
          content: `Some patients lack capacity for long periods: adults with severe intellectual disability, advanced dementia, prolonged disorders of consciousness after head injury, or severe untreated psychiatric illness. For these patients, decisions about elective surgery (for example release of contractures, debridement of chronic wounds or excision of a fungating tumour) require a careful best interests process led by the consultant, with family involvement, documented reasoning, and for serious or contested decisions, consideration of legal advice. Treatment of physical illness in a patient who is detained or treated for mental illness does not become permissible without consent simply because of the mental illness; capacity for the physical treatment must still be assessed.`
        },
        {
          title: `Spouses, Pregnancy and Older Patients`,
          content: `**Spousal consent.** Many Nigerian hospitals still ask a husband to sign for his wife's operation, and some insist on it for caesarean section, hysterectomy or tubal ligation. In ethics and in law, a competent adult woman consents for herself; her husband's signature neither replaces nor validates her consent. Involving a spouse is often wise and is usually what the patient wants, but treatment that a competent woman has agreed to must not be delayed, or refused, because her husband is absent or disagrees. Where hospital forms ask for a spouse's signature, make sure the patient's own signature and understanding come first.

**Pregnancy.** A pregnant woman with capacity keeps the right to accept or refuse treatment for herself, including surgery and transfusion. English courts have held that a competent woman may refuse a caesarean section even when the fetus will be harmed; Nigerian law has not settled this, so any such case must be led by the consultant obstetrician with early legal advice. For surgical patients, pregnancy affects disclosure: the risks of anaesthesia, radiation from imaging and drugs to the fetus are material information that must be discussed.

**Older patients.** Age alone is never evidence of incapacity. An elderly woman whose sons answer every question on the ward round is still the person who decides, unless she lacks capacity or has genuinely chosen to let them decide. Look for and treat delirium, hearing loss and poor vision before concluding that an older patient cannot take part, and do not let assumptions about "quality of life" at an advanced age quietly lower the treatment offered.`
        }
      ]
    },
    {
      title: `Children, Young People and Safeguarding`,
      content: `Under the Child Rights Act, a child is a person under the age of eighteen, and in every action concerning a child the best interests of the child are the primary consideration. The Act has been domesticated by many, but not all, Nigerian states, and state laws vary in detail. In practice, consent for treatment of children is normally given by a parent or legal guardian, and doctors should also seek the child's own assent in a way appropriate to their age and understanding.

**Consent, assent and the mature minor**

Nigerian statute does not clearly set out when a person under eighteen may consent independently to treatment. English law, which is persuasive in Nigerian courts, allows a child who has sufficient understanding and intelligence to understand fully what is proposed to consent (the Gillick principle), and allows those aged sixteen and seventeen to consent to treatment. Because the Nigerian position is uncertain, the safest practice is to involve parents for minors wherever possible, to give serious weight to the views of older children, to seek senior and legal advice where a young person wishes to be treated without parental knowledge, and never to delay emergency treatment while consent is sorted out.

Assent matters for its own sake. Even a five-year-old due for a dressing change under ketamine deserves a simple explanation, and a twelve-year-old with a burn contracture deserves to take part in decisions about the timing of release and grafting. Older children's refusals should be listened to carefully and not overridden lightly, especially for elective procedures.

**When parents refuse treatment**

Parents' authority exists to serve the child's welfare. Where parents refuse treatment that is necessary to prevent death or serious harm (for example, refusing blood for a child with severe anaemia from bleeding, or refusing debridement of necrotising fasciitis), the team should first try to understand and negotiate, involving senior clinicians, religious leaders the family trusts, and social workers. If refusal persists and the child's life or health is at serious risk, the hospital should seek a court order; in a true emergency where there is no time, doctors may give the minimum life-saving treatment in the child's best interests and document the reasons fully. The Okonkwo decision concerned a competent adult refusing treatment for herself; it does not give parents a right to refuse life-saving treatment for a child on religious grounds.

**Recognising and responding to abuse**

Surgical and burns units see a disproportionate share of physically abused children. Suspicious features include:

| Feature | Examples |
|---|---|
| History | Delay in seeking care, inconsistent or changing account, history incompatible with injury or developmental stage, injury blamed on a sibling or the child |
| Burns pattern | Immersion burns with sharp tide marks and glove or stocking distribution, sparing of flexural creases, symmetrical burns of buttocks and feet, cigarette burns, contact burns with the shape of an object |
| Other injuries | Multiple bruises of different ages, bruises on non-mobile infants, fractures of different ages, torn frenulum, genital injury |
| Behaviour | Frozen watchfulness, excessive compliance, inappropriate interaction with carers |

The house officer's duties are to treat the injuries, document precisely what was seen and what was said (using the carer's and child's own words, with times), use body charts and clinical photographs taken with consent or under the hospital's safeguarding policy, inform the consultant the same day, and refer to the hospital's social welfare department and child protection services according to local policy. Do not confront the carers with accusations; do not promise the child confidentiality you cannot keep; do not discharge a child about whom there are unresolved concerns.

**Pregnancy and sexual activity in minors**

Under the Child Rights Act, sexual intercourse with a child (a person under eighteen) is an offence, and child marriage is prohibited, although state laws differ in detail. Pregnancy or a sexually transmitted infection in a girl under eighteen therefore always calls for a careful, private safeguarding assessment: who the partner is, whether there is coercion, abuse, exploitation or a much older partner, and whether she is safe at home. This does not mean that every disclosure must be reported to parents at once; it means the house officer must not ignore it, should discuss it with a senior the same day, and should follow the hospital's safeguarding pathway.

**Female genital mutilation**

Female genital mutilation is prohibited by the Violence Against Persons (Prohibition) Act of 2015 and by many state laws. Doctors may see its complications (cysts, keloids, strictures, obstructed labour) and should manage them, record the finding, and follow safeguarding procedures if younger female relatives are at risk. Doctors must never perform FGM or "re-infibulation", whatever the parents' or patient's request, and medicalisation of the practice (performing it in clinics "to make it safer") is explicitly condemned by the World Health Organization.`,
      subsections: [
        {
          title: `Consent in Paediatric Plastic Surgery`,
          content: `Many paediatric plastic surgical procedures are elective and partly aesthetic: cleft lip and palate repair, correction of syndactyly, excision of naevi, ear reconstruction, release of burn contractures. Their timing often balances the benefits of early correction (speech development, function, avoidance of teasing) against the advantages of waiting until a child can take part in the decision. Where a procedure is not urgent and mainly changes appearance, there is a strong argument for allowing the child's own views to develop, especially for genital and gender-related procedures.

Free surgical programmes and charity missions bring real benefit but carry ethical risks: pressure on parents to consent quickly because "the team is only here this week", inadequate follow-up, operations by visiting surgeons without local registration, and use of photographs for fundraising without proper consent. The same standards of consent, documentation and follow-up apply whether surgery is free or paid for.`
        }
      ]
    },
    {
      title: `Confidentiality, Records and Data Protection`,
      content: `Patients tell doctors things they tell no one else, and they undress and are examined on the understanding that what is learned stays within the care relationship. Confidentiality is therefore both a principle in its own right and a precondition for good care; a patient who fears disclosure will hide information and avoid treatment. The MDCN Code treats breach of confidence as professional misconduct, and the National Health Act of 2014 provides that information about a user's health status, treatment or stay in a health establishment is confidential and may be disclosed only with written consent, under a court order or law, or where non-disclosure represents a serious threat to public health. The Nigeria Data Protection Act of 2023 classifies health data as sensitive personal data and requires that it be processed lawfully, kept secure and used only for legitimate purposes.

**Sharing within the care team**

Information may be shared among those directly involved in the patient's care on a need-to-know basis, with the patient's implied consent. This includes nurses, physiotherapists, the anaesthetist and the referral team. It does not include colleagues who are merely curious, staff from other units, or hospital management without a legitimate purpose. Looking up the records of a celebrity, a colleague or a relative who is not your patient is a breach even if you tell no one.

**Disclosure to family**

A competent adult's diagnosis is theirs. Ask whom they wish to be informed and how much. Many patients will want close family involved, and this should be facilitated, but the doctor should not assume consent to share, particularly for sensitive matters such as HIV status, pregnancy, sexually transmitted infection, mental illness, substance use or a cancer the patient has not yet discussed with their family. Phone calls from people claiming to be relatives are a common route of accidental disclosure; verify identity and the patient's agreement before giving any information.

**Exceptions to confidentiality**

| Exception | Example | Key safeguards |
|---|---|---|
| Patient consent | Report to an employer or insurer requested by the patient | Disclose only what is consented to |
| Required by law | Notifiable diseases (for example Lassa fever, cholera), births and deaths, coroner's inquiries | Disclose what the law requires, to the proper authority |
| Court order | Subpoena of records in litigation | Disclose only what the order covers; seek hospital legal advice |
| Serious risk of harm to others | A patient discloses intention to kill a named person; an uncontrolled epileptic driving a commercial bus | Try to obtain consent first; disclose the minimum, to the right person; document reasons; involve seniors |
| Protection of children and vulnerable adults | Suspected abuse | Follow safeguarding policy; the child's welfare overrides parental confidentiality |
| Public health | Contact tracing in an outbreak | Through public health authorities |
| Patient lacks capacity | Sharing information with family to make best interests decisions | Share only what is needed |

In every exception, disclose the minimum information necessary, to the appropriate person, after discussing with a senior where time allows, and record what was disclosed, to whom, and why. Confidentiality continues after the patient's death.

**Police and the injured patient**

Police officers may ask for information about patients with gunshot, stab or assault injuries. Doctors should cooperate with lawful requests and report as required by law, but should not allow police to interrogate a patient who is too ill, should not hand over records without proper authority, and must never delay treatment pending police clearance. The Compulsory Treatment and Care for Victims of Gunshots Act requires hospitals to treat gunshot victims immediately, without demanding a police report or payment first, and requires the hospital to report the case to the nearest police station within a short period set by the Act (two hours), and it sets penalties for failing to treat. Knowing this law protects both the patient and the house officer who is told by someone at the gate that "we cannot touch him until police come".

**Records**

Medical records are confidential legal documents. Write contemporaneously, with date, time, name, designation and signature; never alter past entries except by a dated, signed correction that leaves the original legible; never write offensive or speculative comments; and keep paper folders out of public sight. Patients have a right to access their own records, subject to safeguards. Electronic records and hospital apps are covered by the Data Protection Act; do not share logins, log off shared computers, and do not export patient lists to personal devices.`,
      subsections: [
        {
          title: `Messaging, WhatsApp and Social Media`,
          content: `Instant messaging is now the main way many surgical teams in Nigeria communicate, and it can genuinely speed up care: a photograph of a flap sent to the registrar at night may save it. But it creates serious risks of breach.

- Use hospital-approved platforms where they exist; where messaging groups are used, they should be restricted to the care team and governed by agreed rules
- Send the minimum information needed and avoid names and hospital numbers in group chats where possible; never include faces or identifying features unless essential and consented
- Delete clinical images from personal phones once they are transferred to the record, and protect the phone with a passcode
- Never forward patient images or details outside the care team, even to friends in the profession "for interest"
- Never post identifiable patient information, images, or stories on public social media, even if you believe the patient cannot be recognised; patients and families often recognise themselves from context

Remember that anything posted online is permanent, can be screenshotted, and is attributable to you. Comments about patients, colleagues or the hospital that would be unprofessional at the bedside are unprofessional online. The MDCN and employers have disciplined doctors for social media conduct.`
        },
        {
          title: `Clinical Photography`,
          content: `Photography is essential in plastic surgery: it documents wounds and burns, shows progress, supports referrals, and is central to teaching and research. Its ethical requirements depend on the purpose.

| Purpose | Consent required | Notes |
|---|---|---|
| Clinical record | Verbal consent, documented, is usually sufficient | Stored in the record, not on personal devices |
| Teaching within the hospital | Specific consent, ideally written | De-identify where possible |
| Publication, conference, website or social media | Written consent for that specific use | The patient should know that published images cannot be withdrawn later |
| Patient lacking capacity | Clinical record only in best interests; seek consent when capacity returns | Delete or restrict images if consent is refused later |
| Children | Parental consent plus the child's assent where able | Extra care with genital and breast images |

Intimate images (genitals, breasts, buttocks) require particular care: a chaperone, written consent, secure storage, and no use of personal devices except under an explicit hospital policy. Masking the eyes does not reliably de-identify a patient; tattoos, birthmarks, jewellery and the background can all identify.`
        }
      ]
    },
    {
      title: `Truth Telling and Breaking Bad News`,
      content: `Honesty is a duty owed to the patient, not a gift the doctor may choose to give. Deception, whether by direct lies or by deliberate omission, undermines autonomy, damages trust, and usually fails: patients often know or suspect the truth, and discovering that they were deceived causes lasting harm. In Nigeria, families frequently ask doctors not to tell a patient that they have cancer, believing the news will cause despair or hasten death. This request comes from love and should be met with respect, but it does not give the doctor permission to deceive a competent patient who wants to know.

**Responding to a request for collusion**

1. Acknowledge the family's concern and ask what they fear will happen if the patient is told
2. Explain that the patient has a right to know, that most patients want to, and that patients who are kept in the dark often become more frightened, not less
3. Agree that you will not force information on the patient, but will find out what the patient wants to know and go at their pace
4. Ask the patient how much they want to know and whom they want present
5. If the patient chooses not to know details and to let a relative decide, record that choice; this is an autonomous decision
6. Never lie directly in answer to a direct question

**Therapeutic privilege**, withholding information because disclosure itself would cause serious harm (not merely distress), is a very narrow exception that is rarely justified and must be decided by a senior, documented and revisited.

**The SPIKES framework**

| Step | Action |
|---|---|
| Setting | Private room, seated, phone silenced, the right people present, tissues available, time protected |
| Perception | Ask what the patient already knows or suspects: "What have you understood about the tests so far?" |
| Invitation | Ask how much they want to know and how they want it shared |
| Knowledge | Give a warning shot ("I'm afraid the results are not what we hoped"), then the information in small, plain pieces, without jargon; check understanding |
| Emotion | Allow silence, acknowledge feelings ("I can see this is a shock"), respond with empathy before moving to plans |
| Strategy and summary | Agree a plan, offer hope that is realistic (control of symptoms, treatment options, support), arrange follow-up, document what was said |

The house officer should not usually break major news such as a diagnosis of cancer or the need for amputation without senior involvement, because the patient's immediate questions about treatment and prognosis need a senior to answer. However, the intern often has to respond when a patient asks directly, and should neither lie nor guess. An honest holding answer is appropriate: "The results are back, and Dr X will come this afternoon to go through them with you in detail. I know waiting is hard. Is there someone you would like with you?"`,
      subsections: [
        {
          title: `Honesty About the Doctor's Own Role`,
          content: `Patients are entitled to know who is treating them. Introduce yourself by name and role ("I'm Dr Okafor, the house officer on Dr Eze's team"). Do not allow a patient to believe you are a consultant or specialist. Tell patients honestly when a trainee will perform part of their operation; most patients accept supervised trainee surgery when asked respectfully, but discovering it afterwards feels like a betrayal. Ghost surgery, where a patient consents to one surgeon but another operates without their knowledge, is a serious breach.`
        }
      ]
    },
    {
      title: `Beneficence, Non-Maleficence and the Limits of Competence`,
      content: `Surgeons do good by doing harm in a controlled way. Every incision is a wound, and an operation is justified only when it is likely to leave the patient better off than the alternatives. Several practical obligations follow for the house officer.

**Act within your competence and ask for help**

The commonest serious ethical failures by junior doctors are not dramatic choices but failures to recognise a sick patient, failures to call for help, and attempts at procedures beyond their skill. The professional codes require doctors to recognise and work within the limits of their competence. Asking for help is not weakness; failing to ask is a breach of duty. Clear escalation (using a structured format such as SBAR: situation, background, assessment, recommendation) makes it easier for seniors to respond, and if a senior does not respond to a deteriorating patient, the house officer should escalate further up the chain, including to the consultant.

**Learning on patients**

Doctors must learn practical skills, and they learn them on patients. This is ethically acceptable when the patient is informed, the trainee is appropriately supervised, the patient is not exposed to substantially greater risk, and simulation has been used first where possible. Practising intimate examinations on anaesthetised patients without specific consent, or performing procedures for practice that offer the patient no benefit, is unacceptable.

**Pain relief is an ethical duty**

Untreated pain is harm. Surgical wards in many hospitals, including in Nigeria, under-treat pain, sometimes because of fears about opioids or because analgesia was not prescribed or not available. The house officer who prescribes regular analgesia, reviews its effect, and treats breakthrough pain is practising beneficence. Dressing changes for burns and large wounds should be planned with adequate analgesia or procedural sedation.

**Futility and proportionate treatment**

Doctors are not obliged to provide treatment that offers no reasonable prospect of benefit. "Futility" should be used carefully, because it can disguise value judgements. It is clearer to say "this treatment will not achieve the goal the patient wants" (physiological futility) or "the burden of this treatment outweighs any likely benefit to this patient" (proportionality). A patient or family may refuse treatment, but cannot demand treatment the clinicians judge to be clinically inappropriate; they can, however, request a second opinion, and this should be facilitated.

**Defensive and commercially driven practice**

Ordering unnecessary investigations to protect oneself, or recommending procedures because they generate income for the doctor or institution, violates non-maleficence and justice, especially where patients pay out of pocket and every investigation competes with food and school fees. Request tests that will change management, and explain their cost and purpose.`,
      subsections: [
        {
          title: `Aesthetic Surgery and Body Image`,
          content: `Plastic surgery includes procedures that are not medically necessary but change appearance. These raise particular ethical questions: whether the patient's expectations are realistic, whether there is undue influence (a partner, social media, or financial pressure), whether the patient has body dysmorphic disorder (in which surgery rarely satisfies and may worsen distress), and whether advertising has been honest. Cosmetic procedures performed by untrained practitioners in unregulated settings, including injections of unknown fillers and skin-bleaching products, cause significant harm in Nigeria and are seen in plastic surgery clinics.

The ethical standard for aesthetic surgery is, if anything, higher than for reconstructive surgery: a fuller disclosure of risks, a cooling-off period between consultation and surgery, screening for psychological contraindications, no high-pressure sales or time-limited discounts, honest before-and-after images used with consent, and the willingness to decline to operate.`
        },
        {
          title: `Clinical Innovation`,
          content: `Surgeons innovate: a new flap design, an improvised negative-pressure dressing, a modified technique. Innovation is not automatically research, but when a procedure departs substantially from accepted practice, the patient should be told that it is new, the consultant and department should agree, outcomes should be recorded and shared, and systematic evaluation should go through research ethics approval. In resource-limited settings, improvisation is a necessity and often ingenious, but the patient should still know what is being done and why.`
        }
      ]
    },
    {
      title: `Justice: Fairness, Access and Scarce Resources`,
      content: `Justice requires that patients with similar needs are treated similarly, that scarce resources are allocated by fair and open criteria, and that people's rights are respected regardless of status.

**Emergency care and payment**

In Nigeria most patients pay for care, and many hospitals require deposits before treatment. The National Health Act of 2014 provides that a health care provider or establishment shall not refuse a person emergency medical treatment for any reason. The gunshot law reinforces this for gunshot victims. The house officer should start resuscitation for an emergency without waiting for payment, document the time of arrival and the care given, and escalate to the consultant and hospital management if administrative obstacles delay care. Many hospitals have emergency or indigent patient funds, social welfare departments, and since the expansion of health insurance, some patients will be covered; know how to access these.

**Non-discrimination**

Patients must not be refused treatment or treated less favourably because of ethnicity, religion, sex, age, disability, social or economic status, political affiliation, or diagnosis. The HIV and AIDS (Anti-Discrimination) Act of 2014 prohibits discrimination against people living with HIV in access to health care. Refusing to operate on a patient because they are HIV-positive is unlawful and unethical; universal precautions protect staff. Equally, the house officer should notice when "VIP" patients are treated outside normal clinical priority and when poor or uneducated patients receive less information, less analgesia or less respect.

**Allocating scarce resources**

| Resource | Fair principles | Unfair practices |
|---|---|---|
| Emergency theatre time | Clinical urgency classification (immediate, urgent, expedited, elective) | Order determined by who pays first or who is connected |
| ICU or HDU bed | Likelihood of benefit, reversibility of illness, transparent criteria | First come, first served without review; social status |
| Blood | Clinical need, conservation strategies, avoidance of unnecessary transfusion | Releasing blood only to patients whose families donate |
| Mass casualty triage | Greatest good for the greatest number using a recognised triage system | Treating the loudest or most important first |
| Elective waiting lists | Clinical priority and time waiting | Queue jumping |

The family replacement donor system, in which relatives are asked to donate blood to replace what their patient uses, is widespread. It is acceptable to encourage donation, but a patient should not be denied blood needed in an emergency because the family cannot find donors, and paid donation through touts carries safety risks.

**Mass casualty incidents**

In major incidents (road traffic crashes involving buses, building collapse, explosions, communal violence), the ethical framework shifts from individual-centred care towards maximising the number of lives saved. Triage categories are applied, and some patients with unsurvivable injuries may receive comfort care only. This is ethically justified when done according to a recognised system, by trained staff, with regular reassessment, and with a return to normal individual care as soon as resources allow. Patients in the expectant category must still receive analgesia and dignity.`,
      subsections: [
        {
          title: `Cost Conversations as an Ethical Duty`,
          content: `When patients pay out of pocket, cost is a material consideration in consent. A reasonable patient wants to know that a free flap will cost several times more than a skin graft, that the antibiotic chosen is expensive, or that daily dressings will mean many weeks of travel. Hiding cost leads to treatments that are started and abandoned, to catastrophic household expenditure, and to patients absconding. Discuss cost honestly, offer clinically acceptable cheaper alternatives (generic drugs, locally made dressings, staged procedures), and involve the social welfare unit early. Never let a cheaper option be presented as equivalent when it is not.`
        }
      ]
    },
    {
      title: `End-of-Life Care, DNACPR and Death`,
      content: `Surgeons care for many dying patients: those with advanced cancer, extensive burns, overwhelming sepsis, catastrophic trauma or frailty. Good end-of-life care is part of surgery, not a failure of it.

**Withholding and withdrawing treatment**

Most ethicists and professional bodies regard withholding a treatment (not starting it) and withdrawing it (stopping it once started) as ethically equivalent; the justification for both is that the treatment no longer offers benefit that outweighs its burden, or that the patient does not want it. In practice, clinicians and families often find withdrawal emotionally harder. A useful approach is a **time-limited trial**: start intensive treatment with clear goals, agree a date for review, and withdraw if the goals are not being met. Withdrawal of a particular treatment is never withdrawal of care; comfort, analgesia, hygiene, dignity and family presence continue.

**Killing versus allowing to die**

Euthanasia (deliberate killing of a patient at their request) and assisted suicide are illegal in Nigeria and are rejected by the MDCN Code. Withdrawing burdensome or futile treatment and allowing death from the underlying disease is not euthanasia. Giving opioids and sedatives in doses titrated to relieve pain, breathlessness and distress is good palliative care, even at the end of life.

**Cardiopulmonary resuscitation decisions**

CPR is a treatment, not a ritual. For patients dying of an irreversible condition, CPR offers little or no chance of survival and may cause harm and an undignified death. A do not attempt cardiopulmonary resuscitation (DNACPR) decision:

- Is made by the most senior clinician responsible, usually the consultant
- Applies only to CPR; all other appropriate treatment, including antibiotics, fluids, oxygen, analgesia, nursing care and surgery, continues unless separately decided
- Should be discussed with the patient if they have capacity, unless the discussion would cause physical or psychological harm; patients do not have to agree to a decision that CPR would not work, but they should be told of it
- Should be discussed with the family where the patient lacks capacity, to explain the decision and learn the patient's wishes, not to transfer the burden of decision to them
- Must be documented clearly, communicated to the nursing team and at handover, and reviewed when the clinical situation changes

Many Nigerian hospitals do not yet have formal DNACPR policies. Where none exists, the decision should still be made by the consultant, discussed and documented in the notes, so that the junior doctor called at night is not left to decide alone.

**Recognising dying and caring well**

The house officer should recognise when a patient is dying (progressive deterioration despite treatment, reduced consciousness, inability to take oral intake), discuss with the senior, and focus on comfort: stop unnecessary observations, blood tests and drugs; prescribe anticipatory medication for pain, breathlessness, agitation and secretions; allow the family to be present; respect religious and cultural rituals; and give honest information to the family about what to expect.

**Death and its aftermath**

Confirming death, completing the medical certificate of cause of death accurately, reporting deaths to the coroner or police where the law requires (unexplained deaths, deaths after injury or violence, deaths in custody, some deaths during or soon after surgery or anaesthesia), and speaking compassionately to the family are all ethical tasks. The body of a patient who has died is treated with dignity. Religious requirements for rapid burial, particularly among Muslim families, should be accommodated as far as the law allows, but cannot override a legal requirement for a coroner's inquiry.`,
      subsections: [
        {
          title: `Unsurvivable Burns`,
          content: `Burns surgeons regularly face patients whose injuries are unsurvivable with the resources available: very large full-thickness burns in an elderly patient, or massive burns with severe inhalation injury where ventilation is not available. Prognostic indices such as the revised Baux score (age plus percentage of total body surface area burned, plus 17 for inhalation injury) help estimate mortality, though survival at any given score depends heavily on the facilities available.

When a burn is judged unsurvivable, the ethical response is not abandonment but comfort care: generous opioid analgesia, warmth, dressings for comfort rather than healing, mouth care, family presence and spiritual support, while avoiding the burden of aggressive resuscitation and repeated surgery. The decision must be made by the consultant, ideally with a second senior opinion, communicated honestly, documented, and reviewed if the patient's course is unexpectedly better. Patients with severe burns are often lucid for hours after injury; this is a time to talk with them, and with their family, about their wishes.`
        },
        {
          title: `Brain Death and Organ Donation`,
          content: `Death may be diagnosed by neurological criteria (brain stem death) in a patient on a ventilator with a known cause of irreversible brain damage, after excluding reversible causes, using formal tests performed by experienced senior doctors. Practice and legal frameworks for brain death and deceased organ donation in Nigeria are still developing, and living related kidney donation remains the main form of transplantation. The ethical principles are clear: the diagnosis of death must be completely independent of any consideration of donation; the doctors diagnosing death must not be part of the transplant team; and organ trade, including payment to living donors, is unethical and unlawful. House officers should never take part in or facilitate commercial organ transactions.`
        }
      ]
    },
    {
      title: `Errors, Candour and Patient Safety`,
      content: `Every doctor makes mistakes. Surgery has well-recognised error patterns: wrong-site surgery, retained swabs and instruments, drug errors (especially wrong dose, wrong route and missed allergies), transfusion errors, missed deterioration, delayed diagnosis, and poor handover. Most errors arise from systems that make them easy, not from bad people; but the response to an error is a matter of individual ethics.

**The duty of candour**

When something goes wrong that causes or could cause harm, the patient (or family, if the patient lacks capacity or has died) should be told promptly, honestly and compassionately. This means:

1. Make the patient safe first: treat the consequences of the error
2. Inform your senior immediately
3. With your senior, tell the patient what happened, as far as is known, in plain language
4. Apologise; saying "I am sorry this happened" is not an admission of legal liability and is what patients most want
5. Explain what will be done to put things right and to reduce the chance of it happening again
6. Offer support and a named contact, and follow up with further information
7. Document the conversation and complete an incident report

Patients sue far more often when they feel deceived or ignored than because of the error itself. Concealing an error, altering records or blaming others are serious professional misconduct, and are frequently discovered.

**Incident reporting and a just culture**

Incident reporting is not about blaming individuals; it is how organisations learn. Report errors and near misses through the hospital's system. A just culture distinguishes between human error (a slip, which needs system redesign and support), at-risk behaviour (cutting corners, which needs coaching), and reckless behaviour (knowingly disregarding a serious risk, which warrants discipline). The WHO Surgical Safety Checklist, used properly with the whole team at sign in, time out and sign out, has been shown to reduce complications and deaths, and the house officer should take part actively rather than treat it as paperwork.

**The second victim**

Doctors involved in serious errors often experience guilt, anxiety, sleeplessness and loss of confidence, and some leave medicine. Talk to a trusted senior, use any peer-support or counselling services available, and remember that being involved in an error does not make you a bad doctor; how you respond to it shows your character.`,
      subsections: [
        {
          title: `Raising Concerns About Colleagues`,
          content: `Doctors have a duty to act when they believe that patient safety is at risk from a colleague's conduct, health or performance, whether that colleague is a fellow intern, a nurse, or a consultant. Examples include a colleague who smells of alcohol on duty, a registrar who repeatedly fails to attend sick patients, or a surgeon whose complication rate seems far higher than expected.

- If a patient is at immediate risk, act at once: stop the procedure safely if you can, call another senior, ensure the patient is cared for
- Otherwise raise the concern with your consultant or head of department, or the chairman of the medical advisory committee if the concern involves the consultant
- Stick to facts you have observed, with dates and times, and keep a personal record
- Do not discuss the matter on social media or gossip about it
- If local routes fail, the MDCN is the regulator

Raising a concern in good faith is a professional duty, not disloyalty. Failing to raise a concern about a colleague who is harming patients can itself be misconduct. A colleague who is unwell, including with depression or substance use, also deserves support and help, not only reporting.`
        }
      ]
    },
    {
      title: `Conflicts of Interest, Boundaries and Professional Conduct`,
      content: `A conflict of interest exists when a doctor's judgement about a patient could be influenced, or be seen to be influenced, by a secondary interest: money, gifts, relationships, career advancement, or loyalty to an institution. Conflicts are not always avoidable, but they must be recognised, declared and managed so that the patient's interest comes first.

**Common conflicts in Nigerian practice**

| Situation | Ethical risk | Proper conduct |
|---|---|---|
| Referring patients from a public hospital to one's own private clinic | Patients pressured to pay privately; public service neglected | Follow hospital and MDCN rules on private practice; never imply the public service is unavailable to win private patients |
| Receiving commission for referral to a laboratory or imaging centre (fee splitting) | Unnecessary tests, inflated costs | Fee splitting is prohibited by the MDCN Code; refuse it |
| Gifts, meals and sponsorship from pharmaceutical or device companies | Prescribing influenced by marketing | Accept only modest educational support openly; declare sponsorship; prescribe on evidence |
| Selling drugs or dressings to patients | Profit motive; inflated prices | Do not sell items to your own patients outside institutional systems |
| Treating relatives, friends or oneself | Loss of objectivity, inadequate examination, breaches of confidentiality | Avoid except in emergencies or for minor problems |
| Gifts from patients | Expectation of preferential treatment | Small tokens of thanks after care may be accepted; refuse gifts that could influence care or that are large |

**Professional boundaries**

The doctor–patient relationship is unequal: the patient is vulnerable, undressed, dependent and trusting. Exploiting that relationship for sexual, emotional or financial gain is among the most serious forms of professional misconduct. Sexual relationships with current patients are prohibited; relationships with former patients may also be improper if the doctor used knowledge or influence gained through the professional relationship, and are especially problematic in surgery and psychiatry. Inappropriate comments, unnecessary intimate examinations, and contacting patients through social media for personal reasons cross boundaries.

**Chaperones**

Intimate examinations (breast, genital, rectal, and in some cultural contexts any examination requiring undressing) should be explained beforehand, performed only when clinically necessary, with consent, with a chaperone offered for every intimate examination whatever the sex of the doctor and patient (and in Nigerian practice expected whenever a male doctor examines a female patient), with privacy respected throughout. The chaperone's name should be recorded. Examination of an anaesthetised patient for teaching purposes requires specific prior consent.

**Gifts and financial requests**

Patients and families sometimes offer money to "make sure the doctor takes care" of their relative, or doctors are tempted to ask for payment to expedite procedures. Soliciting or accepting payments for services that should be provided as part of public duty is unethical and may be corrupt. Equally, borrowing money from patients or involving them in personal business is a boundary violation.`,
      subsections: [
        {
          title: `Personal Beliefs and Conscientious Objection`,
          content: `Doctors may hold personal, religious or moral beliefs that make them unwilling to take part in certain procedures, for example termination of pregnancy or some forms of contraception. Where conscientious objection is recognised, the doctor should declare it in advance, should not express moral judgements to the patient, must ensure the patient can access another practitioner without unreasonable delay, and must provide treatment in an emergency where the patient's life or health is at serious risk. Conscientious objection does not extend to refusing to treat a category of patient (for example people with HIV, members of a particular religion, or people injured while committing a crime).`
        },
        {
          title: `Conduct, Wellbeing and Fitness to Practise`,
          content: `**Behaviour on duty**

Professional conduct for a house officer includes being present, reachable and responsive when on call; handing over clearly using a structured format; documenting accurately; dressing appropriately and maintaining infection control (bare below the elbows where policy applies, clean coat, identification badge visible); treating nurses, porters, cleaners and colleagues with respect; and maintaining calm in emergencies. Shouting at staff, humiliating patients, and disappearing from the ward without handover are unprofessional and put patients at risk.

**Bullying and harassment**

Hierarchical surgical culture can enable bullying, sexual harassment and humiliation of junior staff, especially women. These behaviours harm trainees and patients alike, because teams in which people are afraid to speak up are less safe. Interns who experience or witness bullying should keep a record and raise it through the department, the house officer coordinator, the medical advisory committee, or the hospital's grievance procedure.

**Wellbeing and fitness to practise**

The house job is demanding: long hours, night calls, emotional exposure to suffering and death, financial stress, and in recent years, the pressure of emigration among colleagues. Burnout (emotional exhaustion, depersonalisation, reduced sense of accomplishment), depression and substance misuse are common among doctors and are associated with medical errors.

- Recognise your own limits; prolonged wakefulness impairs performance to a degree comparable with alcohol intoxication
- Do not work while impaired by alcohol, drugs, illness or extreme fatigue; tell a senior
- Do not self-prescribe controlled drugs, sedatives or antidepressants
- Register with a doctor of your own and seek help early
- Use the support of peers, seniors, chaplaincy and any staff mental health services
- Protect sleep and nutrition where possible, and plan time off

A doctor's duty to look after their own health is a duty to patients as well.

**Industrial action**

Strikes are recurrent in the Nigerian health sector, and raise genuine ethical tension between doctors' legitimate concerns about pay and conditions and their duties to patients. Professional guidance consistently requires that emergency and critical care be maintained, that patients already under care are not abandoned without arrangements for their safety, and that patients are informed. The house officer should know what arrangements are in place for their patients before industrial action and should never walk away from a deteriorating patient.`,
        },
        {
          title: `Probity and Documentation`,
          content: `Probity means being honest and trustworthy in all professional dealings. It covers clinical notes, certificates, reports, research and finances. Writing false medical reports or sick notes, backdating entries, signing a certificate for a patient you have not seen, claiming to have done an examination you did not do, or falsifying logbooks and attendance records are all probity breaches that regulators treat seriously. A medical report requested by a lawyer or insurer must be factual, within your expertise, and written with the patient's consent. If you made an entry in the wrong notes, correct it by striking through with a single line, initialling, dating and timing; never use correction fluid or tear out pages.`
        }
      ]
    },
    {
      title: `Research, Teaching and Audit`,
      content: `House officers often take part in audit, case reports and research projects. Each has its ethical requirements.

| Activity | Purpose | Ethical requirements |
|---|---|---|
| Clinical audit | Compare practice against a standard to improve care | Departmental registration; anonymised data; usually no individual consent or ethics committee approval needed |
| Service evaluation | Describe current service | Similar to audit; follow local policy |
| Case report | Share an unusual case | Written consent from the patient (or family) for publication, especially if images are used; de-identification |
| Research | Generate new generalisable knowledge | Approval by a registered health research ethics committee; informed consent; protection of confidentiality; scientific validity |

**Research ethics**

Modern research ethics developed in response to abuses: the experiments documented at Nuremberg, the Tuskegee syphilis study, and in Nigeria, the 1996 Kano meningitis outbreak trovafloxacin trial, which led to prolonged litigation and remains an important lesson about consent, ethical review and exploitation of vulnerable populations. The Nuremberg Code, the WMA Declaration of Helsinki and the National Code of Health Research Ethics (issued by the National Health Research Ethics Committee) all require that participants give voluntary informed consent, that research be reviewed by an independent ethics committee, that risks be minimised and reasonable in relation to benefits, that vulnerable groups receive special protection, and that the interests of participants take priority over those of science and society.

Specific points for juniors:

- Do not begin collecting patient data for a study before ethics approval is granted
- Do not recruit your own patients in a way that makes them feel their care depends on participation
- Inducements must not be so large as to distort judgement; reimbursement of transport costs is reasonable
- Research misconduct includes fabrication, falsification and plagiarism, and also honorary authorship (adding names of people who did not contribute) and duplicate publication
- Authorship should follow recognised criteria, such as those of the International Committee of Medical Journal Editors: substantial contribution, drafting or revising, approval of the final version, and accountability

**Teaching on patients**

Patients in teaching hospitals help train the next generation of doctors, and most do so willingly, but they should be asked. Large groups of students crowding around a bed, discussing a diagnosis in front of the patient as though they were absent, or repeated intimate examinations for teaching are disrespectful. Ask permission, introduce the students, limit numbers, maintain privacy, and thank the patient.`,
      subsections: [
        {
          title: `Ethics Committees and Where to Get Advice`,
          content: `Teaching hospitals have a health research ethics committee for research approval, and some have clinical ethics committees or medicolegal units that can advise on difficult clinical cases. Other sources of advice include the consultant, the head of department, the chairman of the medical advisory committee, the hospital's legal unit, the Nigerian Medical Association, and medical defence organisations. Seeking advice early, and documenting that you did so, is both ethically sound and protective.`
        }
      ]
    },
    {
      title: `A Structured Approach to a Ward Dilemma`,
      content: `When an ethical problem arises, a structured approach prevents both paralysis and hasty decisions. The four-box method (Jonsen, Siegler and Winslade) is a practical clinical tool that organises the facts before applying principles.

| Box | Questions |
|---|---|
| Medical indications | What is the diagnosis and prognosis? What are the goals of treatment? What are the probabilities of success? How will the patient benefit and how will harm be avoided? |
| Patient preferences | Does the patient have capacity? What has the patient said they want? Have they been informed and understood? If incapacitated, who knows their wishes and what are their best interests? Is there an advance decision? |
| Quality of life | What are the prospects of returning to normal life, with and without treatment? What deficits might the patient experience? Are there biases in the team's judgement about quality of life? |
| Contextual features | Family issues, religious and cultural factors, financial costs, resource limits, legal obligations, conflicts of interest, research or teaching considerations |

**A step-by-step method**

1. Recognise that there is an ethical issue; unease among the team is often the first sign
2. Gather the facts: clinical details, the patient's views, family views, legal and policy requirements
3. Identify who has the authority to decide (the competent patient, the consultant, a court)
4. Identify the principles in tension and the options available, including compromise options
5. Consider each option against the principles, the law, professional guidance and the likely consequences
6. Consult: senior colleagues, the multidisciplinary team, the ethics committee or legal unit
7. Decide, act, and communicate the decision to the patient, family and team
8. Document the facts, the discussion, the reasoning and the decision
9. Review: was the outcome acceptable, and what can be learned?

**Situations in which the right act is to call a senior now**

- A competent patient refuses life-saving treatment
- Parents refuse life-saving treatment for a child
- You suspect child abuse or sexual assault
- A relative demands that a diagnosis be hidden from the patient
- You have made an error that has harmed or may harm a patient
- You are asked to take consent for a procedure you do not understand
- You are concerned that a colleague is impaired or unsafe
- A patient is being denied emergency treatment because of inability to pay
- The police or press seek information about a patient
- A family disputes a DNACPR or withdrawal decision

**Documentation**

In any ethically difficult situation, the notes should show who was present, what information was given, what the patient or family said (in their own words where possible), the assessment of capacity, the options discussed, the decision reached, the reasoning, the seniors consulted, and the plan. Good notes show that a decision was considered and reasonable, protect the patient by communicating the plan to the whole team, and protect the doctor.`,
      subsections: [
        {
          title: `Resource-Limited Practice Without Lowering Standards`,
          content: `Working in a setting with limited intensive care, blood, imaging and medicines does not lower the ethical standard; it changes what the standard requires. Honesty about what the hospital can and cannot offer, early referral when another centre can do better, careful allocation of what is available, avoidance of waste, transparent cost discussions, and refusal to abandon patients who cannot pay are all part of ethical surgery in Nigeria. Improvisation is often necessary and admirable, but the patient should still be told what is being done. Where systemic shortages repeatedly harm patients, doctors have a professional duty to document and report them through departmental and hospital channels, so that the problem is seen and addressed rather than silently absorbed.`
        }
      ]
    }
  ],

  keyPoints: [
    `The four principles (respect for autonomy, beneficence, non-maleficence and justice) are prima facie duties that must be balanced; none automatically overrides the others`,
    `Valid consent requires capacity, adequate disclosure of material risks and alternatives, understanding, voluntariness and a decision; a signed form is evidence of the discussion, not consent itself`,
    `Consent should be taken by someone who can perform the procedure or is trained to consent for it; a house officer should decline to consent for procedures they do not understand`,
    `Capacity is decision-specific and time-specific; adults are presumed to have it, and an unwise decision is not proof of incapacity`,
    `A competent adult may refuse any treatment, including blood, as affirmed by the Nigerian Supreme Court in Okonkwo (2001); refusal of one treatment is never refusal of all care`,
    `Relatives cannot legally consent for a competent or incapacitated adult; they are consulted about the patient's wishes and best interests`,
    `For children, the best interests of the child are the primary consideration under the Child Rights Act; parental refusal of life-saving treatment may require a court order, and suspected abuse must be documented and referred the same day`,
    `Confidentiality may be breached only with consent, when required by law or court order, or to prevent serious harm; disclose the minimum to the right person and document why`,
    `Emergency treatment must not be refused for inability to pay, and gunshot victims must be treated without waiting for a police report`,
    `Withholding and withdrawing treatment are ethically equivalent; DNACPR applies only to CPR and all other care continues`,
    `When an error occurs, make the patient safe, tell a senior, tell the patient honestly, apologise, report the incident and document; concealment is misconduct`,
    `Recognising the limits of your competence and calling for help early is an ethical obligation, not a weakness`
  ],

  examTips: [
    `In ethics vignettes, first ask whether the patient has capacity for this decision; most answer keys turn on that single question`,
    `Options that involve deceiving a competent patient, treating a competent adult against their refusal, or letting relatives consent for an adult are almost always wrong`,
    `Know the elements of valid consent and the Montgomery standard of material risk; examiners like the distinction from the older Bolam approach`,
    `When asked about confidentiality, name the specific exception and add the safeguards: minimum necessary disclosure, to the appropriate person, documented`,
    `In end-of-life questions, state that DNACPR does not mean "do not treat" and that withholding and withdrawing are ethically equivalent`,
    `For errors, the best answer nearly always combines making the patient safe, informing a senior, open disclosure with an apology, and incident reporting`,
    `Quote Nigerian sources where you can: the MDCN Code of Medical Ethics, the National Health Act on emergency care and confidentiality, the Okonkwo judgement on refusal of blood, and the gunshot victims law`
  ],

  clinicalPearls: [
    `Ask patients early and privately how they want information shared and who should take part in decisions; this prevents most collusion problems with families`,
    `Use teach back rather than "Do you understand?" when taking consent; the patient's own words in the notes are the best evidence of informed consent`,
    `When a patient refuses treatment, ask "What worries you most about it?" before re-explaining the risks; fear and cost are usually the real reasons`,
    `Correct reversible causes of confusion (hypoglycaemia, hypoxia, pain, sedation) before concluding that a patient lacks capacity`,
    `When taking clinical photographs, remember that tattoos, scars, jewellery and the background can identify a patient even with the face cropped`,
    `A phone call from someone claiming to be a relative is the commonest way confidential information leaks; verify identity and the patient's permission first`,
    `When a DNACPR decision is made, write clearly what treatments do continue, so the night team is not left guessing`,
    `If a senior does not respond to a deteriorating patient, escalate up the chain; the notes should show who you called and when`
  ],

  commonMistakes: [
    `Signing patients' consent forms on the morning of surgery for procedures the house officer does not understand, without discussing risks and alternatives`,
    `Telling a cancer diagnosis to relatives and hiding it from a competent patient who has not asked to be excluded`,
    `Asking relatives to sign consent for a competent or incapacitated adult as if their signature were legally valid`,
    `Treating an unusual or unwise decision as proof that the patient lacks capacity`,
    `Interpreting a DNACPR order as meaning the patient should not receive antibiotics, fluids, analgesia or review`,
    `Delaying resuscitation of an emergency patient until a deposit is paid or a police report is produced`,
    `Sharing identifiable clinical images on WhatsApp groups or social media, or keeping them indefinitely on a personal phone`,
    `Quietly correcting a drug error without informing the senior, the patient or the incident reporting system`,
    `Collecting patient data for a research project before ethics approval has been obtained`,
    `Delaying an operation a competent married woman has agreed to because her husband has not signed the consent form`
  ],

  references: [
    `Beauchamp TL, Childress JF. Principles of Biomedical Ethics. 8th ed. New York: Oxford University Press; 2019.`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria (Rules of Professional Conduct for Medical and Dental Practitioners). 2008 edition. Abuja: MDCN; 2008.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Federal Republic of Nigeria Official Gazette; 2014.`,
    `Federal Republic of Nigeria. Nigeria Data Protection Act, 2023.`,
    `Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshots Act, 2017.`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206, Supreme Court of Nigeria.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `Gillick v West Norfolk and Wisbech Area Health Authority [1986] AC 112 (House of Lords).`,
    `World Medical Association. WMA International Code of Medical Ethics. Revised by the 73rd WMA General Assembly, Berlin; 2022.`,
    `World Medical Association. Declaration of Helsinki: Ethical Principles for Medical Research Involving Human Participants. Revised by the 75th WMA General Assembly, Helsinki; 2024.`,
    `National Health Research Ethics Committee of Nigeria. National Code of Health Research Ethics. Abuja: Federal Ministry of Health; 2007.`,
    `General Medical Council. Decision Making and Consent. London: GMC; 2020.`,
    `General Medical Council. Good Medical Practice. London: GMC; 2024.`,
    `Jonsen AR, Siegler M, Winslade WJ. Clinical Ethics: A Practical Approach to Ethical Decisions in Clinical Medicine. 8th ed. New York: McGraw-Hill Education; 2015.`,
    `Baile WF, Buckman R, Lenzi R, Glober G, Beale EA, Kudelka AP. SPIKES: a six-step protocol for delivering bad news: application to the patient with cancer. The Oncologist. 2000;5(4):302–311.`,
    `British Medical Association, Resuscitation Council (UK), Royal College of Nursing. Decisions Relating to Cardiopulmonary Resuscitation. 3rd ed (1st revision). London; 2016.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. New England Journal of Medicine. 2009;360:491–499.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman is listed for excision of a recurrent dermatofibrosarcoma of the back with flap reconstruction. On the morning of surgery the registrar asks you, the house officer, to "get the consent signed" because the list is starting. You have never seen this operation and do not know its specific risks. What is the most appropriate action?`,
      options: [
        `Have her sign the form, since the registrar will explain the details in the anaesthetic room`,
        `Ask a nurse to witness her signature, because nurses are trained in the consent process`,
        `Explain to the registrar that you cannot consent her properly and ask that the registrar or consultant does it, offering to accompany them`,
        `Read the risks listed in a surgical textbook to her and then take her signature`,
        `Postpone the operation and document that consent could not be obtained`
      ],
      correctAnswer: 2,
      explanation: `Consent should be taken by someone able to perform the procedure or trained to consent for it, who can explain its risks and alternatives and answer questions. Politely declining and asking the registrar to consent, while offering to learn by accompanying them, protects the patient and you. Signing now with later explanation in the anaesthetic room undermines voluntariness. Reading a textbook list does not allow tailored disclosure. A nurse witnessing a signature does not create informed consent. Postponing is unnecessary when a competent senior is available.`
    },
    {
      id: 'q2',
      question: `A 62-year-old retired teacher with diabetes has wet gangrene of the foot and early sepsis. He understands that without below-knee amputation he will probably die, repeats this accurately an hour later, and explains that he would rather die than lose his leg because of what it means to him. His children demand that you operate anyway. What is the correct course?`,
      options: [
        `Respect his refusal, continue other treatment he accepts, explore his reasons and alternatives, and document the capacity assessment fully`,
        `Proceed with amputation because his children have consented on his behalf`,
        `Declare that he lacks capacity because his decision will lead to his death`,
        `Sedate him and operate under the doctrine of necessity`,
        `Discharge him because he has refused the recommended treatment`
      ],
      correctAnswer: 0,
      explanation: `He understands, retains and weighs the information and communicates a decision, so he has capacity. A competent adult may refuse life-saving treatment, as the Okonkwo judgement affirmed. The team should respect the refusal while exploring reasons, offering alternatives and continuing accepted care. Relatives cannot consent for an adult. An unwise decision is not proof of incapacity. Necessity applies only when a patient lacks capacity in an emergency. Discharging him abandons him; refusal of one treatment is not refusal of all care.`
    },
    {
      id: 'q3',
      question: `A 70-year-old man on the surgical ward, two days after laparotomy, becomes acutely confused at night and pulls out his drain, refusing to let the nurses re-site his cannula. His capillary glucose is 2.4 mmol/L and oxygen saturation 86% on air. What is the most appropriate first step regarding his refusal?`,
      options: [
        `Record that he has refused treatment and review him in the morning`,
        `Ask his wife by telephone to consent for the cannula`,
        `Apply physical restraints and insert a urinary catheter`,
        `Have him sign a discharge against medical advice form`,
        `Treat the hypoglycaemia and hypoxia as an emergency in his best interests and then reassess his capacity`
      ],
      correctAnswer: 4,
      explanation: `He has a clear impairment of brain function (delirium with hypoglycaemia and hypoxia) that prevents him from making this decision, and treatment is urgent. Acting in his best interests to correct reversible causes is right, after which capacity should be reassessed. Accepting his refusal at face value ignores the impairment and risks death. His wife cannot legally consent for him, though she should be informed. Restraint and catheterisation are not the least restrictive response. A discharge form is inappropriate for an incapacitated patient.`
    },
    {
      id: 'q4',
      question: `An adult Jehovah's Witness with a bleeding splenic injury is conscious and haemodynamically unstable. With no relatives present, she confirms clearly that she does not want blood transfusion under any circumstances, even if she will die, and shows an advance decision card. What should the team do?`,
      options: [
        `Transfuse blood because her life is in immediate danger`,
        `Respect her refusal of blood and give all other appropriate treatment, including urgent surgery and blood-conserving measures she accepts`,
        `Wait for church elders to confirm her decision before treating`,
        `Refuse to operate because surgery without blood is too risky`,
        `Seek an emergency court order to authorise transfusion`
      ],
      correctAnswer: 1,
      explanation: `A competent adult may refuse blood even if death results; the Supreme Court of Nigeria in Okonkwo upheld this right. The team should respect the refusal and provide every other treatment, including surgery, tranexamic acid and techniques she accepts. Transfusing her would be battery. A court order is not appropriate for a competent adult. Waiting for church elders delays treatment and the decision is hers. Refusing to operate abandons her in an emergency; the surgeon must provide the best care possible within her wishes.`
    },
    {
      id: 'q5',
      question: `A 6-year-old boy has severe anaemia (haemoglobin 4 g/dL) after a degloving injury with ongoing bleeding. His parents, both Jehovah's Witnesses, refuse transfusion. He is becoming drowsy and tachycardic, and there is no time to reach a court. What is the most appropriate action?`,
      options: [
        `Respect the parents' refusal because parental consent is required for a child`,
        `Discharge the child into the parents' care because they have refused treatment`,
        `Ask the child whether he wants blood and follow his answer`,
        `Give the minimum transfusion necessary to save life in the child's best interests, informing seniors and documenting fully`,
        `Wait until he loses consciousness so that the emergency exception applies`
      ],
      correctAnswer: 3,
      explanation: `The best interests of the child are paramount, and parental authority exists to serve the child's welfare. In a genuine emergency where there is no time to obtain a court order, the minimum life-saving treatment may be given, with senior involvement and full documentation, while continuing to support the family. The Okonkwo principle applies to competent adults, not to parental refusal for a child. A six-year-old cannot make this decision. Deliberately waiting for deterioration is harmful. Discharging him abandons him.`
    },
    {
      id: 'q6',
      question: `A 2-year-old girl is brought with scalds to both feet and buttocks in a symmetrical pattern with sharp tide marks and sparing of the flexural creases behind the knees. The mother says she pulled a kettle onto herself. What is the most appropriate response by the house officer?`,
      options: [
        `Treat the burns, document the history and findings precisely with body charts, inform the consultant the same day and refer through the hospital's safeguarding pathway`,
        `Tell the mother that the injuries look deliberate and ask her to explain`,
        `Treat the burns and discharge home with dressing clinic follow-up`,
        `Call the police immediately before starting treatment`,
        `Avoid documentation of suspicion to prevent defamation claims`
      ],
      correctAnswer: 0,
      explanation: `Symmetrical immersion burns with tide marks and flexural sparing are inconsistent with a pulled kettle, which causes splash burns to the upper body, and suggest abuse. The house officer must treat, document carefully in the carer's own words, inform the consultant and refer through safeguarding channels. Confronting the mother may endanger the child and impede investigation. Discharging without resolving concerns could leave her at risk. Treatment should never be delayed for the police. Careful factual documentation is a duty and is defensible.`
    },
    {
      id: 'q7',
      question: `A 38-year-old woman has just had a biopsy confirming malignant melanoma of the sole. Her husband approaches you before the consultant's ward round and insists that she must not be told the diagnosis because "she will lose hope and die faster". She has not expressed any wish not to know. What is the best initial response?`,
      options: [
        `Agree to his request because in Nigerian culture the husband decides for the family`,
        `Tell him that the law obliges you to inform her immediately and go to tell her yourself`,
        `Acknowledge his fears, explain that she has a right to know, and agree that the team will find out sensitively how much she wants to know and go at her pace`,
        `Tell her the biopsy was benign to avoid distress until the husband changes his mind`,
        `Ask the husband to sign a form taking responsibility for withholding the information`
      ],
      correctAnswer: 2,
      explanation: `Collusion requests come from love but do not override a competent patient's right to information. The best response acknowledges the husband's concern, explains her right to know, and commits to discovering how much she wants to know and from whom. Agreeing outright allows him to decide for a competent adult. Rushing to tell her yourself is insensitive and bypasses the consultant. Lying is never acceptable. A signed form does not transfer the doctor's ethical duty to the husband.`
    },
    {
      id: 'q8',
      question: `A 24-year-old male patient being treated for a hand injury tells you that he is HIV-positive and asks you not to tell his fiancée, whom he plans to marry next month. He refuses to disclose to her. What is the most appropriate approach?`,
      options: [
        `Inform the fiancée immediately without telling him`,
        `Keep the information confidential indefinitely because confidentiality is absolute`,
        `Write his HIV status prominently on the ward board to protect staff`,
        `Refuse to continue treating his hand until he agrees to disclose`,
        `Counsel and support him to disclose, involve the consultant and HIV services, and consider disclosure to her as a last resort if he persists`
      ],
      correctAnswer: 4,
      explanation: `Confidentiality is not absolute; disclosure may be justified to prevent serious harm to an identifiable person, but only as a last resort after persuasion, ideally with senior and specialist involvement, and with the patient told beforehand. Informing her without first trying to persuade him, and without telling him, is premature. Absolute secrecy ignores the risk to a known person. Displaying his status breaches confidentiality and the HIV anti-discrimination law. Withholding care is unethical.`
    },
    {
      id: 'q9',
      question: `A young man is brought to the emergency room at night with a gunshot wound to the thigh, actively bleeding. The security officer at the gate tells you that the hospital cannot treat him until a police report is obtained and a deposit is paid. What should you do?`,
      options: [
        `Wait for the police report as instructed, while keeping pressure on the wound`,
        `Start resuscitation and control haemorrhage immediately, inform your senior, and let the hospital notify the police as the law requires`,
        `Transfer him to another hospital because of the security risk`,
        `Treat him only if his relatives agree to pay the deposit`,
        `Call the police to come and interview him before you examine him`
      ],
      correctAnswer: 1,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act requires immediate treatment without demanding a police report or payment, and the National Health Act forbids refusing emergency treatment. The hospital then reports the case to the police. Waiting for a report or a deposit risks death from haemorrhage. Transferring an unstable bleeding patient is dangerous and abandons him. Police interviews must never delay emergency care, and the doctor should protect a patient too ill to be questioned.`
    },
    {
      id: 'q10',
      question: `You prescribe intravenous gentamicin at 10 times the intended dose to a patient with an infected wound. The nurse notices after one dose has been given. The patient is well. What is the best course of action?`,
      options: [
        `Correct the prescription and say nothing because no harm has occurred`,
        `Ask the nurse to change the drug chart and remove the original entry`,
        `Tell the patient that the nurse made the error`,
        `Ensure the patient is safe with drug level and renal monitoring, inform your senior, tell the patient honestly with an apology, report the incident and document`,
        `Wait to see whether kidney injury develops before deciding whether to disclose`
      ],
      correctAnswer: 3,
      explanation: `The duty of candour requires that the patient is made safe, a senior is informed, and the patient is told honestly what happened with an apology, followed by an incident report and documentation. A tenfold aminoglycoside overdose carries a real risk of nephrotoxicity and ototoxicity, so monitoring is needed. Concealing the error, altering records or blaming the nurse are serious misconduct. Waiting for harm before disclosing is dishonest; patients are entitled to know about errors that could cause harm.`
    },
    {
      id: 'q11',
      question: `A 79-year-old woman with metastatic breast cancer, bedbound and deteriorating, has a DNACPR decision made by the consultant after discussion with her and her family. That night she develops fever and hypotension from a urinary infection. The nurse asks whether anything should be done because "she is DNR". What is correct?`,
      options: [
        `No treatment should be given because she has a DNACPR order`,
        `Assess her and give appropriate treatment such as antibiotics and fluids, in line with her wishes and goals of care, as DNACPR applies only to CPR`,
        `Cancel the DNACPR order so that she can be treated`,
        `Call the family to decide whether to treat`,
        `Transfer her to ICU for vasopressor support`
      ],
      correctAnswer: 1,
      explanation: `A DNACPR decision applies only to cardiopulmonary resuscitation. All other appropriate treatment continues unless separately decided, so she should be assessed and treated with antibiotics and fluids in keeping with her goals of care. Withholding all treatment misinterprets the order. The order does not need to be cancelled to give other care. The family should be informed but should not be burdened with clinical decisions. ICU and vasopressors may not match her goals or likely benefit; escalation should be discussed with the senior.`
    },
    {
      id: 'q12',
      question: `An 82-year-old man is admitted with 85% total body surface area full-thickness flame burns and inhalation injury. He is alert and talking. The consultant judges the injury unsurvivable. What is the most ethically appropriate management?`,
      options: [
        `Full fluid resuscitation and early excision to give him every chance`,
        `Withhold analgesia to avoid hastening death with opioids`,
        `Avoid telling him or his family because the news would be too distressing`,
        `Discharge him home because nothing more can be done in hospital`,
        `Comfort-focused care with generous analgesia, honest discussion with him and his family about his wishes, and documentation of the senior decision`
      ],
      correctAnswer: 4,
      explanation: `With an injury judged unsurvivable, aggressive resuscitation and surgery impose burden without benefit. Comfort care with titrated opioids, warmth, family presence and spiritual support is appropriate, and while he is lucid he and his family should be told honestly and asked about his wishes. Withholding analgesia causes needless suffering; titrated opioids are good palliative care. Concealing the prognosis denies him the chance to settle his affairs. Discharge abandons him when he needs skilled symptom control.`
    },
    {
      id: 'q13',
      question: `A plastic surgery registrar sends a photograph of a patient's infected perineal burn, showing her face, to the unit's large WhatsApp group "for teaching". The group includes former house officers who have left the hospital. What is the most appropriate response?`,
      options: [
        `Raise the concern with the registrar or consultant so the image is removed, and suggest de-identified images within agreed policy shared only with the care team`,
        `Forward the image to your own phone to keep a record of the breach`,
        `Post on social media to warn other doctors about poor practice`,
        `Say nothing because senior doctors set the rules for the group`,
        `Ask the patient to sign a consent form after the fact to cover the image`
      ],
      correctAnswer: 0,
      explanation: `An identifiable intimate image shared beyond the care team, without consent, breaches confidentiality and data protection law. The proportionate response is to raise it promptly with the registrar or consultant so it is removed and practice improved. Forwarding the image to your phone spreads the breach further. Public social media comment is unprofessional and may identify the patient. Silence leaves the breach in place. Retrospective consent obtained under pressure is not meaningful and does not undo sharing with people outside her care.`
    },
    {
      id: 'q14',
      question: `A woman phones the ward saying she is the sister of a 30-year-old patient admitted after an assault and asks for details of his injuries and whether he has been tested for HIV. What should you do?`,
      options: [
        `Give the details because she is a close relative`,
        `Confirm only the HIV result because it is important for the family`,
        `Hang up without explanation`,
        `Explain that you cannot share information by phone without confirming who she is and that the patient agrees, and offer to pass on a message`,
        `Give the information if she can state his date of birth`
      ],
      correctAnswer: 3,
      explanation: `Telephone requests from people claiming to be relatives are a common source of breaches, and the caller may even be the assailant. Information should be shared only with the patient's consent and once identity is confirmed; offering to pass on a message is courteous and safe. Being a relative confers no automatic right to information about a competent adult. HIV status is highly sensitive. Knowing a date of birth does not prove identity or consent. Hanging up abruptly is discourteous and unhelpful.`
    },
    {
      id: 'q15',
      question: `A 35-year-old woman requests a second liposuction three months after the first, saying her abdomen is "deformed" although it looks normal to you. She checks her appearance in mirrors for hours each day and has stopped going to work. What is the most appropriate approach?`,
      options: [
        `Book her for surgery because she is an adult who wants it`,
        `Offer a discount for prompt booking to reduce her distress`,
        `Explore her concerns sensitively, consider body dysmorphic disorder, decline further surgery for now and offer psychological assessment`,
        `Tell her she is imagining the problem and discharge her from clinic`,
        `Perform a smaller procedure as a compromise`
      ],
      correctAnswer: 2,
      explanation: `Preoccupation with a perceived defect, hours of mirror checking and impaired functioning suggest body dysmorphic disorder, in which surgery rarely helps and often worsens distress. Non-maleficence supports declining surgery for now, with sensitive explanation and referral for psychological assessment. Autonomy does not oblige a surgeon to perform an operation unlikely to benefit. Time-limited discounts are unethical pressure. Dismissing her is unkind and abandons her. A smaller compromise procedure is still likely to harm.`
    },
    {
      id: 'q16',
      question: `A pharmaceutical representative offers to pay for your conference travel and hotel if you prescribe their branded antibiotic for all postoperative patients on your ward. What is the correct response?`,
      options: [
        `Accept, because the antibiotic is effective and you will learn at the conference`,
        `Accept but prescribe the drug only to patients who can afford it`,
        `Accept on condition that the sponsorship is declared to your consultant`,
        `Accept and tell patients that the brand is superior`,
        `Decline, because accepting a benefit linked to prescribing creates a conflict of interest that could compromise patient care`
      ],
      correctAnswer: 4,
      explanation: `A personal benefit conditional on prescribing is an inducement that directly conflicts with the duty to prescribe on clinical evidence and the patient's interest, including cost. It must be declined. Declaring it does not make an explicit quid pro quo acceptable. Prescribing to those who can afford it still lets the inducement drive decisions. Telling patients the brand is superior, without evidence, adds dishonesty. Modest, openly declared educational support unrelated to prescribing commitments is different.`
    },
    {
      id: 'q17',
      question: `A 28-year-old woman with mild intellectual disability needs drainage of a large breast abscess. She can describe that she has "pus in my breast that needs to come out with a small cut", repeats this later, and says she wants it done so the pain will stop. Her mother insists she must sign the consent form for her daughter. What is correct?`,
      options: [
        `The mother must consent because her daughter has an intellectual disability`,
        `Seek a court order before proceeding`,
        `The patient has capacity for this decision and can give her own consent, with her mother involved for support if she wishes`,
        `Proceed under best interests without asking the patient`,
        `Ask two doctors to sign the consent form instead`
      ],
      correctAnswer: 2,
      explanation: `Capacity is decision-specific. She understands, retains and weighs relevant information about this procedure and communicates a choice, so she can consent herself. Having an intellectual disability does not mean lacking capacity for every decision. Her mother cannot legally consent for an adult, though she may support her if the patient wishes. A best interests decision applies only when capacity is absent. A court order is unnecessary, and two doctors' signatures have no legal force as consent.`
    },
    {
      id: 'q18',
      question: `You are on call when a minibus crash brings 14 casualties at once. A man with an open skull fracture with exposed brain, fixed dilated pupils and agonal breathing is beside a young woman with a tension pneumothorax. There are two doctors present. What is the ethically appropriate approach?`,
      options: [
        `Treat the woman's tension pneumothorax first, provide comfort care to the man, and apply recognised triage with regular reassessment`,
        `Attempt full resuscitation of the man first because he is the most severely injured`,
        `Treat patients in the order of arrival`,
        `Treat first whichever patient's family can pay`,
        `Wait for the consultant before treating anyone`
      ],
      correctAnswer: 0,
      explanation: `In a mass casualty incident, recognised triage aims to save the greatest number of lives. A tension pneumothorax is immediately life-threatening and quickly reversible, whereas the man's injuries are almost certainly unsurvivable; he should receive comfort and dignity and be reassessed. Treating the most severely injured first wastes resources on those unlikely to survive. Order of arrival ignores urgency. Ability to pay is unjust and unlawful for emergencies. Waiting for the consultant delays life-saving care.`
    },
    {
      id: 'q19',
      question: `During a night shift you notice that the surgical registrar who is about to take a patient with a ruptured appendix to theatre smells strongly of alcohol, is slurring his words and is unsteady. What is the most appropriate action?`,
      options: [
        `Say nothing, because he is senior to you`,
        `Mention it to him privately the next day`,
        `Post an anonymous comment about it on social media`,
        `Prevent the patient being operated on by him, contacting the consultant on call immediately to arrange safe care, and report the concern factually`,
        `Assist him in theatre and watch closely for mistakes`
      ],
      correctAnswer: 3,
      explanation: `A doctor who appears impaired by alcohol poses an immediate risk to the patient, so the duty to protect the patient overrides hierarchy. Contacting the consultant on call immediately to arrange safe care, then reporting factually, is correct; the colleague also needs support. Silence or a quiet word the next day allows the patient to be harmed tonight. Social media commentary is unprofessional and ineffective. Assisting and watching still exposes the patient to an impaired surgeon.`
    },
    {
      id: 'q20',
      question: `A 50-year-old man is told by the consultant that he needs wide excision of a fungating squamous cell carcinoma of the leg, possibly with amputation if bone is involved. Later he asks you, the house officer, "Doctor, is it cancer? Am I going to die?" The consultant will see him tomorrow. What is the best response?`,
      options: [
        `Tell him it is only an ulcer so that he sleeps well`,
        `Acknowledge his question honestly, tell him the results show a cancer that the team will discuss fully with him, arrange for a senior to speak with him soon, and avoid guessing about prognosis`,
        `Tell him he will die within a year if he does not have amputation`,
        `Refuse to answer and tell him to ask the consultant`,
        `Tell his family instead and let them decide what to say`
      ],
      correctAnswer: 1,
      explanation: `A direct question from a competent patient deserves an honest answer. The house officer can confirm what is known, acknowledge his fear, and arrange for a senior to discuss treatment and prognosis without guessing. Lying is never acceptable and destroys trust. Giving a speculative prognosis is beyond the house officer's knowledge and may be wrong. Flatly refusing to answer leaves him frightened and alone. Telling the family instead of the patient breaches his autonomy and confidentiality.`
    },
    {
      id: 'q21',
      question: `A house officer wants to write up a series of patients with keloids treated in clinic over the past five years, comparing two steroid regimens, and submit it to a journal. He plans to start extracting data from the case notes this week. What is required first?`,
      options: [
        `Approval of the protocol by the hospital's health research ethics committee before data collection begins`,
        `Nothing, because the data are already in the hospital's records`,
        `Verbal approval from the consultant only`,
        `Permission from the journal editor`,
        `Consent from the patients' families`
      ],
      correctAnswer: 0,
      explanation: `A comparison of two regimens intended to produce generalisable, publishable knowledge is research, not audit, and requires approval from a registered health research ethics committee before data collection, in line with the National Code of Health Research Ethics. The committee will decide whether individual consent can be waived for retrospective data. Data being in hospital records does not remove the need for review. Consultant approval alone is insufficient. Journal editors require evidence of ethics approval rather than granting it. Families have no special role for competent adult patients.`
    },
    {
      id: 'q22',
      question: `A male house officer needs to examine a 19-year-old woman's groin and perineum for a suspected Bartholin's abscess in the emergency room. Which approach is most appropriate?`,
      options: [
        `Examine her quickly behind a curtain without a chaperone to save time`,
        `Ask her boyfriend in the waiting room to act as chaperone`,
        `Ask her to show the area on her phone camera instead`,
        `Explain why the examination is needed and what it involves, obtain consent, ensure privacy, examine with a trained chaperone present, and record the chaperone's name`,
        `Defer the examination until a female doctor is on duty the following day`
      ],
      correctAnswer: 3,
      explanation: `Intimate examinations need explanation, consent, privacy and a chaperone, normally a trained member of staff, with the chaperone's name recorded. This protects the patient's dignity and the doctor. Examining without a chaperone risks misunderstanding and complaint. A boyfriend is not an impartial chaperone and the patient may not want him present. Using her phone creates unsecured intimate images. Deferring until the next day delays treatment of a painful abscess unnecessarily, though her preference for a female clinician should be accommodated if one is available.`
    },
    {
      id: 'q23',
      question: `A 33-year-old trader with a mangled hand needs a ray amputation. You discover that the consultant has arranged for the operation to be done at his own private clinic at a fee, telling the patient that the teaching hospital "cannot do it for many months", which you know is untrue. What is the most appropriate first step?`,
      options: [
        `Tell the patient the consultant is lying and advise him to report it to the police`,
        `Raise your concern about the misinformation with the consultant or, if that is not possible, with the head of department, factually and in confidence`,
        `Report the matter on social media to warn other patients`,
        `Say nothing because private practice arrangements are none of your business`,
        `Transfer the patient to another hospital without telling the consultant`
      ],
      correctAnswer: 1,
      explanation: `Misinforming a patient to divert him to private paid care is a conflict of interest and a breach of honesty, harming a patient who pays out of pocket. A house officer should raise concerns factually through proper channels, first with the consultant or the head of department. Telling the patient that the consultant is lying and involving the police is disproportionate as a first step and may damage care. Social media is inappropriate. Silence colludes with misconduct. Transferring the patient secretly bypasses the team.`
    },
    {
      id: 'q24',
      question: `An unconscious 40-year-old man is brought after a road crash with a ruptured spleen and falling blood pressure. No relatives are present and there is no advance decision. The theatre nurse asks who will sign the consent form. What is correct?`,
      options: [
        `Surgery must wait until a relative can be found to sign`,
        `The house officer should sign the consent form on the patient's behalf`,
        `The police should be asked to give consent`,
        `The hospital chief medical director must sign before surgery`,
        `Proceed with life-saving surgery under the doctrine of necessity, document the reasons, and inform the family when they arrive`
      ],
      correctAnswer: 4,
      explanation: `When a patient lacks capacity and needs immediate life-saving treatment, doctors may act without consent under the doctrine of necessity, limited to what is needed, documenting the reasons and informing relatives when possible. Delaying surgery to find relatives risks death, and relatives cannot legally consent for an adult anyway. No doctor, administrator or police officer can sign consent on behalf of another adult. The surgeon documents the emergency decision in the notes, often with a second senior opinion recorded.`
    },
    {
      id: 'q25',
      question: `A 16-year-old girl attends the burns dressing clinic alone and asks you not to tell her parents that she is pregnant. She is articulate and appears to understand her situation well. Her burns need ongoing dressings only. What is the most appropriate initial approach?`,
      options: [
        `Telephone her parents immediately because she is under eighteen`,
        `Tell her that you cannot see her again without a parent present`,
        `Respect her confidence for now, encourage her to involve a trusted adult, assess for any safeguarding concerns such as abuse or exploitation, and discuss with your senior`,
        `Arrange a termination of pregnancy without discussion`,
        `Record nothing about the pregnancy to protect her privacy`
      ],
      correctAnswer: 2,
      explanation: `Young people are owed confidentiality, and an unjustified breach may deter her from seeking care. The doctor should encourage her to involve a trusted adult and discuss with a senior the same day. Because sexual intercourse with a person under eighteen is an offence under the Child Rights Act, her pregnancy always warrants a careful safeguarding assessment for abuse or exploitation, which would justify disclosure. Calling her parents at once breaches trust without justification. Refusing to see her abandons her. Arranging termination without discussion is wrong. The pregnancy must still be recorded.`
    }
  ]
};

export default article;
