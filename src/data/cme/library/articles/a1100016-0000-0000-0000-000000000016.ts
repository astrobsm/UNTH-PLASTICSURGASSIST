import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Urethral Catheterisation in Surgical Practice: Indications, Technique and Complications`,

  overview: `Passing a urethral catheter is among the first invasive procedures a medical student performs and among the commonest a house officer is called to do at night. It looks simple, and in most patients it is. Yet the same procedure, done for the wrong reason, in the wrong patient or with the wrong technique, causes a large share of avoidable harm in surgical wards: catheter-associated urinary tract infection (CAUTI), urosepsis, false passages, iatrogenic urethral strictures that trouble a man for the rest of his life, paraphimosis, and conversion of a partial urethral tear after pelvic trauma into a complete one. Every catheter is a foreign body that bypasses one of the body's most effective defences against infection, and every catheter should therefore have a reason to go in and a plan to come out.

This lecture builds the subject from first principles for the student on the first surgery posting (Surgery 1), and adds the practical depth a house officer needs for safe ward and emergency work. It starts with definitions, a short history and the size of the problem. It then revises the applied anatomy of the male and female urethra and the physiology of the bladder, because almost every rule of good technique follows directly from anatomy. It sets out the indications and contraindications, the equipment (catheter types, materials, sizes and drainage systems) and the preparation of the patient, and then describes step by step how to catheterise a man and a woman.

The second half deals with the situations that test judgement: the catheter that will not pass, the patient with pelvic trauma and blood at the meatus, the man with chronic retention who passes large volumes after drainage, the catheter that bypasses or will not deflate, and the febrile catheterised patient. It covers CAUTI in detail, because prevention is largely in the hands of the doctors and nurses who insert and look after catheters. It closes with catheter care, removal and the trial without catheter, suprapubic catheterisation, special groups (children, the elderly, pregnant women and patients with spinal cord injury) and how to practise safely in a hospital where pre-connected closed systems, coudé catheters and ultrasound may not always be available. The recommendations follow standard surgical and urological textbooks and the international CAUTI guidelines of the Centers for Disease Control and Prevention (CDC/HICPAC), the Infectious Diseases Society of America (IDSA) and the epic3 guidance from England. Where guidelines differ, the lecture says so.`,

  learningObjectives: [
    'Describe the applied anatomy of the male and female urethra and explain how it determines catheter technique and the sites where catheters stick',
    'List the appropriate and inappropriate indications for urethral catheterisation and recognise the absolute contraindication of suspected urethral injury',
    'Select a catheter of the right type, material, size and balloon volume for adults and children, and explain the French (Charrière) scale',
    'Perform male and female urethral catheterisation with aseptic technique, adequate lubricant anaesthesia and correct balloon inflation',
    'Apply a stepwise algorithm to the difficult catheterisation and know when to stop and call for urological help or suprapubic drainage',
    'Recognise and manage the complications of catheterisation, including false passage, paraphimosis, post-obstructive diuresis, the balloon that will not deflate and autonomic dysreflexia',
    'Distinguish catheter-associated asymptomatic bacteriuria from CAUTI, and investigate and treat CAUTI correctly',
    'Implement the elements of a CAUTI prevention bundle, plan catheter removal and conduct a trial without catheter',
  ],

  sections: [
    {
      title: 'Definitions, History and Epidemiology',
      content: `Urethral catheterisation is the passage of a hollow tube through the urethra into the urinary bladder, to drain urine, to measure it, to instil fluid or drugs, or to obtain an uncontaminated specimen. When the catheter is removed as soon as the bladder is empty, the procedure is called **intermittent** (or in-and-out) catheterisation. When the catheter is retained, usually by an inflatable balloon, it is an **indwelling** catheter. The alternative route into the bladder, through the anterior abdominal wall above the pubic symphysis, is **suprapubic** catheterisation (suprapubic cystostomy).

Several related terms recur in this lecture and in the examination hall:

- **Acute urinary retention**: a sudden, usually painful, inability to pass urine with a palpable or percussible bladder.
- **Chronic urinary retention**: a non-painful bladder that remains palpable or percussible after the patient has passed urine; in adults a post-void residual of more than about 300 mL is commonly used as a working definition.
- **Acute-on-chronic retention**: painful retention in a patient whose bladder was already chronically distended; the drained volume is often over 1,000 mL.
- **Post-void residual (PVR)**: the volume left in the bladder after voiding, measured by bladder scan, ultrasound or catheter.
- **Catheter-associated urinary tract infection (CAUTI)**: symptomatic infection of the urinary tract in a patient who has, or recently had, a urinary catheter.
- **Catheter-associated asymptomatic bacteriuria (CA-ASB)**: significant bacteria in the urine of a catheterised patient who has no symptoms attributable to the urinary tract. This is not an infection that needs treatment in most patients.
- **Trial without catheter (TWOC)**: planned removal of a catheter to see whether the patient can void satisfactorily.

### A short history
Rigid tubes of reed, bronze, silver and gold were used to relieve retention for thousands of years. Flexible gum-elastic catheters appeared in the eighteenth century, and the vulcanisation of rubber in the nineteenth century made soft catheters possible. The French instrument maker Joseph-Frédéric-Benoît Charrière gave his name to the sizing scale still in use. The self-retaining balloon catheter that every ward uses today is named after the American urologist Frederick Foley, who described it in the 1930s. The idea of the closed drainage system, which transformed the infection risk of long-term catheters, became standard practice only in the second half of the twentieth century. Clean intermittent self-catheterisation, popularised by Jack Lapides in the early 1970s, showed that a clean rather than sterile technique is safe for patients who catheterise themselves at home.

### Why a "simple" procedure deserves a lecture
The urethral catheter is one of the commonest devices in hospital medicine, and much of its use is avoidable. Audits in many countries have found that a substantial proportion of catheters are placed without a clear indication, and that doctors are often unaware that their own patient has one. The urinary tract is one of the commonest sites of healthcare-associated infection, and most hospital urinary infections are associated with a catheter. Catheter trauma is a leading preventable cause of anterior urethral stricture. These harms fall disproportionately on surgical patients, who are catheterised more often than any other group. The house officer who learns to ask "does this patient need a catheter, and when will it come out?" prevents more morbidity than any antibiotic.`,
      subsections: [
        {
          title: 'Epidemiology and the burden of catheter use',
          content: `Point-prevalence surveys in high-income countries consistently find that roughly one in five to one in four hospital inpatients has a urinary catheter at some time during admission, with much higher rates in intensive care, after major surgery and after hip fracture. In long-term care facilities a smaller proportion of residents have catheters, but they keep them for months or years.

### The infection burden
The risk of bacteriuria in a patient with an indwelling catheter rises by approximately 3–7% for each day the catheter remains, and by about one month almost every patient with a catheter is bacteriuric. Most of this is asymptomatic bacteriuria, but a proportion develops symptomatic CAUTI, and a smaller proportion develops bloodstream infection. In the United States, CAUTI has been one of the most frequently reported device-associated infections, which is why reduction programmes such as the national CAUTI collaborative described by Saint and colleagues in 2016 attracted so much attention. Catheters also act as a reservoir for antimicrobial-resistant organisms that spread to other patients on the hands of staff.

### Nigeria and West Africa
Reliable national figures for catheter prevalence and CAUTI rates in Nigeria are not available. Published work from Nigerian teaching hospitals consists mainly of single-centre studies, and they agree on several points relevant to this lecture:

- Acute urinary retention in Nigerian men is most often due to benign prostatic hyperplasia, urethral stricture and carcinoma of the prostate. Men commonly present late, often after prolonged retention or a failed catheter attempt elsewhere.
- Urethral stricture remains a common urological problem, historically related to untreated gonococcal urethritis and increasingly to iatrogenic causes, including traumatic catheterisation and prolonged catheter use.
- Organisms isolated from catheter urine in Nigerian hospitals frequently show resistance to commonly available oral antibiotics, so empirical prescribing without a culture is particularly unreliable.
- Pre-connected closed drainage systems, silicone catheters, coudé catheters and bladder scanners are not always available, so local practice must adapt (see the final section).

These observations make the principles in this lecture more, not less, important in our setting: avoid unnecessary catheters, insert them gently and aseptically, and remove them promptly.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy of the Lower Urinary Tract',
      content: `Good catheter technique is applied anatomy. A student who can draw the male urethra and name the points of narrowing and angulation will understand why the penis is held as it is, why catheters stick where they do, and why force produces false passages.`,
      subsections: [
        {
          title: 'The male urethra',
          content: `The adult male urethra is about 18–20 cm long and runs from the internal urethral orifice at the bladder neck to the external meatus at the tip of the glans. It is described in parts:

| Part | Approximate length | Key features relevant to catheterisation |
|---|---|---|
| Preprostatic (bladder neck) | 1–1.5 cm | Internal sphincter (smooth muscle); elevated in prostatic enlargement, so the catheter must ride up over it |
| Prostatic | 3–4 cm | Widest and most dilatable part; lengthened and distorted by benign prostatic hyperplasia |
| Membranous | 1–2 cm | Narrowest fixed part, passes through the urogenital diaphragm with the external (voluntary) sphincter; site of spasm and of injury in pelvic fracture |
| Bulbar (proximal spongy) | about 4 cm | Within the bulb of the penis; dilated floor forms a sump where a forced catheter tip can perforate; commonest site of stricture and straddle injury |
| Penile (pendulous spongy) | about 11 cm | Mobile; straightened by stretching the penis |
| Navicular fossa and meatus | about 1 cm | The meatus is the narrowest part of the whole urethra; meatal stenosis stops a catheter within the first few centimetres |

With the penis flaccid and hanging, the urethra forms an S-shaped curve. The **first (prepubic) curve** lies in the penile urethra in front of the pubis and is abolished by holding the penis up, perpendicular to the body or towards the umbilicus, under gentle traction. The **second (subpubic) curve** is fixed: the urethra turns upward under the pubic arch from the bulb into the membranous urethra. This curve cannot be straightened, and the catheter must be guided round it. Lowering the penis towards the feet as the catheter reaches the bulbomembranous junction helps the tip follow the curve.

Three points commonly resist a catheter: the meatus, the bulbomembranous junction (external sphincter spasm, or the bulbar sump) and the bladder neck in prostatic enlargement. A catheter that stops at about 5 cm is usually at the meatus or a penile stricture; one that stops at 15–17 cm is at the bulbomembranous junction; one that stops at around 20 cm is at the prostate or bladder neck.`,
        },
        {
          title: 'The female urethra',
          content: `The adult female urethra is short, about 3–4 cm, and nearly straight. It runs downward and forward from the bladder neck behind the pubic symphysis, embedded in the anterior wall of the vagina, to the external meatus, which lies in the vestibule between the clitoris above and the vaginal introitus below. The meatus is usually a small vertical slit or dimple about 2–3 cm below the clitoris.

The practical difficulties in women are therefore not of passage but of **finding the meatus**. In postmenopausal women, oestrogen deficiency causes atrophy and retraction, so the meatus may lie on or just inside the anterior rim of the introitus. Obesity, pelvic organ prolapse, previous vaginal surgery, female genital cutting and late pregnancy may all distort the anatomy. The short urethra and the proximity of the meatus to the vagina and anus explain why women have a higher risk of catheter-associated bacteriuria than men.`,
        },
        {
          title: 'The bladder and its capacity',
          content: `The empty adult bladder lies behind the pubic symphysis within the pelvis. As it fills, it rises into the abdomen and its anterior surface strips the peritoneum upward off the anterior abdominal wall. A full bladder therefore lies directly behind the abdominal wall above the pubis without intervening peritoneum, which is the anatomical basis of safe suprapubic puncture. When the bladder is not distended, bowel may lie in front of it, and blind suprapubic puncture is dangerous.

Normal adult functional bladder capacity is about 400–600 mL. A chronically obstructed bladder may hold well over a litre. In children, a commonly used estimate of expected capacity up to about the age of 12 years is (age in years + 2) × 30 mL.`,
        },
      ],
    },
    {
      title: 'Physiology and Pathophysiology',
      content: `Normal storage and voiding depend on a compliant bladder, competent sphincters and intact neural control. During filling, sympathetic activity (T10–L2) relaxes the detrusor and contracts the bladder neck, and somatic pudendal fibres (S2–S4) keep the external sphincter closed. Voiding in the adult is a reflex mediated by parasympathetic fibres (S2–S4) and organised through the pontine micturition centre in the brainstem, under voluntary control from the cortex: the detrusor contracts and both sphincters relax together. Spinal cord injury above the sacral segments disconnects the pons from the sacral cord, so the detrusor and external sphincter may contract at the same time (detrusor–sphincter dyssynergia), producing high bladder pressures.

### Mechanisms of retention
Urinary retention, the commonest reason a surgeon catheterises, arises from one of four groups of causes:

| Mechanism | Examples in surgical practice |
|---|---|
| Outflow obstruction | Benign prostatic hyperplasia, carcinoma of the prostate, urethral stricture, clot retention, impacted urethral calculus, phimosis, meatal stenosis, faecal impaction, pelvic mass |
| Neurological | Spinal cord injury or compression, cauda equina syndrome, spinal or epidural anaesthesia, diabetic autonomic neuropathy, multiple sclerosis |
| Pharmacological | Opioids, anticholinergics, tricyclic antidepressants, antihistamines, alpha-agonists in cold remedies, general and regional anaesthesia |
| Myogenic and other | Over-distension during prolonged surgery or immobility, pain inhibiting voiding after perineal or anal surgery, postpartum retention |

Postoperative retention is common after hernia repair, anorectal surgery and joint replacement, and in older men with pre-existing prostatic symptoms. Pain, anxiety, opioid analgesia, large intravenous volumes and immobility combine to tip a borderline bladder into retention.

### Why catheters cause infection
The urethra and bladder resist infection by the flushing action of regular voiding, by the urothelial mucosa and by the closure of the urethra between voids. A catheter defeats all three. Organisms reach the bladder by two routes:

- **Extraluminal**: bacteria from the perineum and rectum ascend along the outside of the catheter in the mucous sheath between catheter and urethral wall. This is the commoner route, especially in women, and is reduced by aseptic insertion and good meatal hygiene.
- **Intraluminal**: bacteria enter the lumen when the closed system is broken at the catheter–tubing junction or the drainage tap, or when urine refluxes from a contaminated bag. This route is reduced by a closed system and correct bag position.

Within days, organisms form a **biofilm** on the catheter surface: microcolonies embedded in a polysaccharide matrix with host proteins. Bacteria in biofilm are protected from antibiotics and from host defences, which is why infections in long-term catheters relapse unless the catheter is changed. Urease-producing organisms, particularly Proteus mirabilis, split urea into ammonia, raise the urinary pH and precipitate calcium and magnesium phosphate (struvite) crystals within the biofilm. This crystalline biofilm encrusts and blocks the catheter, causes bypassing and retention, and can lead to bladder stones and pyelonephritis.

Further mechanisms of harm include the residual pool of urine that always lies below the drainage eyes of a Foley catheter, pressure of the catheter on the urethral mucosa (especially at the penoscrotal angle and the meatus), and traction from an unsecured catheter, all of which promote inflammation, erosion and stricture.`,
    },
    {
      title: 'Indications and Contraindications',
      content: `A catheter should be inserted only when there is a clear indication, the indication should be documented, and a date for review or removal should be set at the time of insertion. The CDC/HICPAC and epic3 guidelines give very similar lists of appropriate and inappropriate indications.`,
      subsections: [
        {
          title: 'Assessing the patient in retention',
          content: `Before catheterising a patient in retention, a short focused assessment identifies the cause, the urgency and the hazards. It takes a few minutes and changes management more often than students expect.

### History
- Onset (sudden and painful, or gradual and painless), previous episodes and previous catheters.
- Lower urinary tract symptoms before the event: hesitancy, poor stream, frequency, nocturia, terminal dribbling.
- Precipitants: recent surgery or anaesthesia, opioids, anticholinergics, decongestants, alcohol, constipation, immobility.
- Urethral history: urethritis, previous instrumentation, pelvic or perineal trauma, previous difficult catheterisation.
- Red flags of neurological cause: back pain, leg weakness, saddle numbness or faecal incontinence, which suggest cauda equina or cord compression and need urgent imaging.
- Haematuria, weight loss and bone pain, which suggest malignancy.

### Examination
- Abdomen: a smooth, dull, tender suprapubic mass that cannot be got below; painless distension suggests chronic retention.
- External genitalia: phimosis, meatal stenosis, a palpable stricture or urethral stone, and blood at the meatus.
- Digital rectal examination: prostate size, consistency and nodularity, faecal loading and anal tone (it is easier to assess the prostate after the bladder has been drained).
- Neurological examination of the lower limbs and perineal sensation when the history suggests it.

### Investigations and their meaning
| Investigation | What it tells you |
|---|---|
| Bladder scan or ultrasound | Confirms retention and volume; distinguishes retention from anuria |
| Electrolytes, urea and creatinine | A raised creatinine suggests high-pressure chronic retention and predicts post-obstructive diuresis |
| Renal ultrasound | Bilateral hydronephrosis confirms back-pressure on the upper tracts |
| Urinalysis and culture (catheter specimen at insertion if infection is suspected) | Infection as a cause or consequence |
| Blood glucose | Diabetes as a cause of neuropathic bladder and of polyuria |
| Prostate-specific antigen | Taken before catheterisation or delayed for some weeks, because retention and instrumentation raise it |

### Low-pressure and high-pressure chronic retention
Chronic retention is divided into two types. In **low-pressure** chronic retention the bladder is large and compliant, the upper tracts are normal and renal function is preserved. In **high-pressure** chronic retention the bladder pressure at the end of voiding is high, causing bilateral hydronephrosis and renal impairment; it often presents with bedwetting at night (nocturnal enuresis) in an older man, hypertension and oedema. High-pressure chronic retention is the type most likely to be followed by post-obstructive diuresis, and it is not suitable for long-term clamping or catheter valves. Both types need urological assessment; the patient with renal impairment needs catheterisation and monitoring now.`,
        },
        {
          title: 'Appropriate indications',
          content: `| Category | Indication | Comment |
|---|---|---|
| Relief of retention | Acute or acute-on-chronic urinary retention; bladder outlet obstruction | The commonest surgical indication; investigate and treat the cause |
| Monitoring | Accurate hourly urine output in the critically ill, shocked or major burns patient | Remove when hourly measurement is no longer guiding treatment |
| Perioperative | Prolonged surgery (commonly over about 3 hours), large-volume infusions or diuretics during surgery, urological and gynaecological surgery, operations on contiguous structures | Remove in the recovery room or within about 24 hours unless there is a continuing indication |
| Irrigation and haematuria | Clot retention, haematuria after prostatectomy or bladder tumour resection | Three-way catheter for continuous irrigation |
| Instillation and imaging | Intravesical chemotherapy, cystography, micturating cystourethrography | Usually intermittent |
| Healing | Open sacral or perineal wounds or pressure ulcers in an incontinent patient | Only when other continence measures fail |
| Immobilisation | Prolonged immobilisation, such as an unstable spine or multiple pelvic fractures | Review daily |
| Comfort | End-of-life care, when the patient or family prefers it | Comfort is a legitimate indication |
| Specimen | Uncontaminated urine sample when a clean-catch sample is impossible, especially in infants | Intermittent catheter, not indwelling |`,
        },
        {
          title: 'Inappropriate indications',
          content: `- As a substitute for nursing care or toileting help in an incontinent patient.
- For the convenience of staff, for example to avoid measuring urine in a bedpan or to save night-time work.
- Routinely after surgery without a specific reason, or "until the patient is mobile".
- To obtain urine for culture when the patient can give a clean voided sample.
- Prolonged postoperative use, such as after a routine laparotomy, when hourly output no longer guides fluid therapy.
- Monitoring of urine output in a stable patient when a fluid chart and weights would do.

Alternatives that should always be considered include intermittent catheterisation, external (sheath or condom) catheters in men without retention, pads and scheduled toileting.`,
        },
        {
          title: 'Contraindications',
          content: `The only absolute contraindication to urethral catheterisation is **known or suspected urethral injury**. In a trauma patient, suspect it when any of the following is present:

- Blood at the external urethral meatus.
- Inability to void with a full bladder after pelvic trauma.
- Perineal, scrotal or penile bruising or haematoma (butterfly perineal haematoma when Colles' fascia is intact).
- A high-riding, boggy or impalpable prostate on rectal examination (an unreliable sign, but important when present).
- Pelvic fracture, especially of the pubic rami or with symphyseal diastasis, or a straddle injury.
- A penile fracture.

In these patients, the safest course for a house officer is not to attempt urethral catheterisation, to call the senior surgeon or urologist, and to arrange a retrograde urethrogram if the patient is stable. If the bladder must be drained before imaging, a suprapubic catheter is placed. Specialist guidance (for example the European Association of Urology trauma guideline) accepts one gentle attempt by an experienced clinician in selected cases, but this is not a decision for the junior doctor working alone.

Relative contraindications, in which catheterisation is often still needed but requires care, expertise or a different route, include known urethral stricture, recent urethral or bladder neck surgery (contact the operating surgeon first), acute bacterial prostatitis (suprapubic drainage is usually preferred), a history of very difficult catheterisation, severe phimosis, and latex allergy (which contraindicates latex catheters, not catheterisation).`,
        },
      ],
    },
    {
      title: 'Equipment: Catheters, Sizes and Drainage',
      content: `The right catheter for the job is the smallest, simplest catheter that will drain the bladder adequately for the expected duration. Larger catheters do not drain clear urine faster in any useful way, but they press harder on the urethral mucosa, block the paraurethral glands and increase the risk of stricture.`,
      subsections: [
        {
          title: 'The French (Charrière) scale',
          content: `Catheter size is given in French (Fr) or Charrière (Ch) units, which are equivalent. One French unit equals one third of a millimetre of external diameter, so the external diameter in millimetres is the French size divided by three. A 12 Fr catheter is 4 mm across, an 18 Fr catheter 6 mm and a 24 Fr catheter 8 mm. The scale describes the outside, not the lumen; two catheters of the same French size may have very different internal channels depending on material and wall thickness (silicone allows a thinner wall and a larger lumen than latex).

| Patient and indication | Usual size | Notes |
|---|---|---|
| Adult woman, clear urine | 12–14 Fr | Rarely needs larger |
| Adult man, clear urine | 12–16 Fr | 14 Fr is a sensible default |
| Debris, mild haematuria | 16–18 Fr | |
| Clot retention, irrigation | 20–24 Fr three-way | Specialist decision; often after prostatic or bladder surgery |
| Known or suspected stricture | 10–12 Fr, often silicone | Do not keep trying larger sizes; call for help |
| Children | Roughly 6–12 Fr by age | See the special groups section |

Standard Foley balloons hold 5–10 mL (the nominal volume is printed on the valve; check it and follow it). Large 30 mL balloons are used by urologists for haemostasis after prostatic surgery, not for retention. Paediatric Foleys commonly have 3 mL or 5 mL balloons.`,
        },
        {
          title: 'Catheter types and tips',
          content: `| Type | Design | Main uses |
|---|---|---|
| Nelaton (intermittent) | Straight, single lumen, no balloon | In-and-out drainage, PVR, specimens, clean intermittent self-catheterisation |
| Two-way Foley | Drainage lumen plus balloon inflation channel | Standard indwelling catheter |
| Three-way Foley | Adds an irrigation inflow channel | Continuous bladder irrigation for haematuria and clots |
| Coudé (Tiemann) tip | Short, angled or curved tapered tip | Riding over an elevated bladder neck or enlarged prostate; insert with the tip pointing to 12 o'clock |
| Council tip | Open end that admits a guidewire | Railroading over a wire placed by a urologist, cystoscopically or through a suprapubic tract |
| Hydrophilic-coated intermittent | Low-friction coating activated by water | Self-catheterisation |

A coudé catheter has a marker (a ridge or line on the funnel) aligned with the tip so that the operator knows which way the tip is pointing. If it is rotated as it is passed, the tip can dig into the urethral floor and create a false passage, so it should be used with the same gentleness as a straight catheter and preferably after the operator has been shown how.`,
        },
        {
          title: 'Catheter materials',
          content: `| Material | Usual duration | Advantages | Disadvantages |
|---|---|---|---|
| Latex (often PTFE or silicone-elastomer coated) | Short term, up to about 2–4 weeks depending on coating | Cheap, soft, widely available | Latex allergy; encrusts faster; urethral irritation |
| All-silicone | Long term, up to about 12 weeks per manufacturer | Inert, thin wall, larger lumen, latex-free | More expensive; stiffer; balloon may lose water over time |
| Hydrogel-coated latex | Medium to long term | Smooth, less encrustation and friction | Still latex inside |
| Silver alloy or antibiotic-impregnated | Short term | May delay bacteriuria in short-term use | Benefit on symptomatic CAUTI is small or uncertain; cost; not routinely recommended |

The large UK CATHETER trial, published in the Lancet in 2012, compared silver alloy and nitrofural-impregnated catheters with standard polytetrafluoroethylene (PTFE)-coated latex catheters in adults catheterised for short periods. Neither antimicrobial catheter produced a clinically important reduction in symptomatic CAUTI, which is why guidelines do not recommend them routinely.`,
        },
        {
          title: 'Drainage systems',
          content: `- **Closed drainage bag**: the catheter is connected to sterile tubing and a bag with a non-return valve and a drainage tap. Ideally the catheter and bag are pre-connected and sealed. The junction should not be broken except for a clinical reason.
- **Urometer**: a calibrated chamber in line with the bag for hourly measurements in the critically ill.
- **Leg bag**: a smaller bag (about 350–750 mL) strapped to the thigh or calf for ambulant patients, connected at night to a larger bag without disconnecting the leg bag (a link system).
- **Catheter valve**: a tap at the end of the catheter that the patient opens every few hours, allowing the bladder to fill and empty. It suits selected long-term catheter users with adequate bladder capacity, normal cognition and manual dexterity, and should not be used in patients with renal impairment from high-pressure retention or an unstable bladder.
- **Spigot**: a plug used temporarily; spigotting breaks the closed system and should be avoided except during a planned clamping trial or short transfer.`,
        },
      ],
    },
    {
      title: 'Preparation, Consent, Asepsis and Analgesia',
      content: `Catheterisation is intimate and often frightening. Explanation, privacy and dignity matter as much as asepsis. Before you start, confirm that the indication is genuine and recorded, that there are no features of urethral injury, and whether the patient has had previous difficult catheterisation, urethral surgery, stricture or latex allergy. In a patient in retention, examine the abdomen: a tense, dull, tender suprapubic mass that does not move with respiration and cannot be got below is the bladder. A bedside ultrasound or bladder scan, where available, confirms the volume before you catheterise and avoids catheterising a patient who is anuric rather than in retention.

### Consent and chaperone
Explain the purpose, what the patient will feel (cold, pressure, a desire to pass urine) and how long the catheter is likely to stay. Verbal consent is usual for this procedure, and it should be documented. Offer a chaperone, and always have one when catheterising a patient of the opposite sex, a child or a vulnerable adult. Respect cultural and religious sensitivities; many patients prefer a clinician of the same sex when one is available.

### Equipment checklist
- Sterile catheterisation pack: gloves, drape (fenestrated), gauze swabs, gallipot and kidney dish.
- Cleaning solution: sterile normal saline or sterile water is adequate for meatal cleaning before insertion; some units use a dilute antiseptic. Guidelines (epic3, CDC) do not show that antiseptic cleaning is superior.
- Catheter of the chosen type and size, plus one size smaller in reserve.
- Single-use sterile lubricant, ideally lidocaine 2% gel in a prefilled syringe (with or without chlorhexidine).
- Syringe prefilled with sterile water of the volume printed on the catheter (commonly 10 mL), unless the catheter has a prefilled balloon reservoir.
- Sterile drainage bag, ideally a closed system, and a catheter fixation device or tape.
- Good light (a head torch is invaluable when the theatre light is not available), a waterproof sheet and a measuring jug.

### Asepsis
The CDC/HICPAC guideline recommends aseptic technique and sterile equipment for insertion of indwelling catheters in hospital. A practical approach is aseptic non-touch technique: hand hygiene, sterile gloves, a sterile field, and never touching the part of the catheter that will enter the urethra. Keeping the catheter inside its inner sleeve and peeling back the sleeve as the catheter advances is a useful way to avoid touching it. Hand hygiene before and after the procedure, and after any contact with the drainage system, is the single most important part of asepsis.

### Lubrication and analgesia
Lidocaine gel lubricates and anaesthetises, and it distends the urethra hydraulically ahead of the catheter. In men, the full contents of a standard prefilled syringe (commonly about 10–11 mL of 2% lidocaine gel) are instilled slowly into the urethra, the meatus is held closed or a penile clamp applied, and the operator waits several minutes (manufacturers advise about 3–5 minutes) for the anaesthetic to act. In women, about 6 mL is commonly used, or gel is applied to the meatus and catheter tip. Lidocaine is absorbed through mucosa, so avoid it, or use plain lubricant, in patients with known lidocaine allergy and take care when the urethra is visibly traumatised, because absorption through a raw surface is faster. The patient should be told that the gel will sting briefly.`,
    },
    {
      title: 'Male Urethral Catheterisation Step by Step',
      content: `The steps below describe a standard two-glove aseptic technique for a two-way Foley catheter in an adult man. Local protocols vary in detail, but the principles do not.`,
      subsections: [
        {
          title: 'Positioning and cleaning',
          content: `1. Confirm the patient's identity, indication and consent. Close the curtains, position the patient supine with legs slightly apart, and place a waterproof sheet under the buttocks.
2. Perform hand hygiene, open the sterile pack on a clean trolley and add the catheter, gel, water syringe and bag without contaminating the field.
3. Put on sterile gloves. Place the fenestrated drape so that only the penis is exposed.
4. With a gauze swab in your non-dominant hand, hold the penis and retract the foreskin fully. This hand is now regarded as contaminated and stays on the penis throughout.
5. Clean the glans, starting at the meatus and working outward in circles, using a fresh swab for each stroke, then clean the shaft.`,
        },
        {
          title: 'Anaesthesia and passage of the catheter',
          content: `1. Instil the lidocaine gel slowly into the urethra, keeping the penis upright, then hold the meatus closed and wait for the gel to act. Use this time to talk to the patient and to check the balloon valve with the syringe if the manufacturer recommends it (many now advise against pre-inflation testing of silicone balloons).
2. Hold the penis up, perpendicular to the body or angled towards the umbilicus, with gentle upward traction. This straightens the prepubic curve and opens the penile urethra.
3. Place the open end of the catheter in the kidney dish, then introduce the tip into the meatus and advance it steadily with the dominant hand, peeling back its inner sleeve, without touching the inserted part.
4. At about 15–20 cm you will often feel resistance at the external sphincter or prostate. Lower the penis towards the feet so that the tip can follow the subpubic curve, ask the patient to breathe slowly and deeply or to strain gently as if passing urine (this relaxes the external sphincter), and maintain gentle continuous pressure. Spasm usually yields within seconds.
5. Advance until urine flows. Then advance the catheter **all the way to its bifurcation** (the Y junction), because urine appears while the balloon may still be in the prostatic urethra, which is 3–4 cm long and longer in prostatic enlargement.`,
        },
        {
          title: 'Balloon inflation and securing',
          content: `1. Inflate the balloon slowly with the volume of sterile water printed on the valve, watching the patient's face. Pain, or resistance to inflation, means the balloon may be in the urethra: stop, deflate, advance further and try again.
2. Withdraw the catheter gently until it stops against the bladder neck.
3. **Reduce the foreskin** over the glans. This step prevents paraphimosis and is the one most often forgotten.
4. Connect the drainage bag (if not pre-connected) and secure the catheter to the anterior thigh, or to the lower abdomen in long-term male catheters to reduce pressure at the penoscrotal angle, leaving enough slack to avoid traction.
5. Hang the bag below the level of the bladder on a stand so that it does not touch the floor.
6. Measure the residual volume, note the appearance of the urine, send a specimen only if clinically indicated, and document the procedure.

### What to document
Date, time and indication; the operator's name; catheter type, material, size, batch number and expiry where required; volume of water in the balloon; residual volume drained and its appearance; any difficulty or bleeding; that the foreskin was reduced; and the planned date of review or removal.`,
        },
        {
          title: 'Draining a large residual volume',
          content: `When a large volume drains, two issues arise. The first is whether to drain it all at once. Traditional teaching was to clamp the catheter after every few hundred millilitres to avoid haematuria and hypotension. Systematic reviews have not shown that gradual decompression reduces complications compared with rapid complete drainage, and many guidelines and urologists now advise complete drainage. Some units still clamp, and a house officer should follow the local protocol. Transient haematuria after decompression is common and usually settles.

The second issue is **post-obstructive diuresis**, discussed under complications. Any patient who drains more than about 1,000 mL, or has chronic retention, raised creatinine, oedema, hypertension or confusion, needs hourly urine measurement and repeat electrolytes, urea and creatinine, rather than being left on the ward overnight unobserved.`,
        },
      ],
    },
    {
      title: 'Female Urethral Catheterisation Step by Step',
      content: `In women the difficulty lies in finding the meatus, not in passing the catheter. Good light, good positioning and an assistant solve most problems.`,
      subsections: [
        {
          title: 'Positioning and identifying the meatus',
          content: `1. Explain, obtain consent and offer a chaperone. Place the patient supine with knees bent and hips abducted, feet together (the frog-leg or dorsal recumbent position). If she cannot abduct the hips, for example after hip fracture or with contractures, use the left lateral position with the upper knee drawn up, approaching from behind.
2. Direct a good light at the perineum. Perform hand hygiene, open the pack and put on sterile gloves.
3. Place the drape, then separate the labia minora with the thumb and index finger of the non-dominant hand, lifting slightly upward towards the pubis. This hand is now contaminated and must hold the labia apart until the catheter is in.
4. Clean from front to back (from the pubis towards the anus): labia majora, labia minora, then over the meatus, with a fresh swab for each stroke, discarding each one.
5. Identify the meatus below the clitoris and above the vaginal opening. If it is not visible, improve the light and the retraction, ask the patient to cough (a little urine may escape from the meatus), and look on the anterior rim of the introitus in older women.`,
        },
        {
          title: 'Passage, inflation and the misplaced catheter',
          content: `1. Instil lidocaine gel into the urethra or lubricate the catheter tip, then insert the catheter gently, directing it slightly upward and backward, for about 5–7 cm until urine flows.
2. Advance a further few centimetres before inflating the balloon slowly with the stated volume of sterile water, then withdraw gently until it stops.
3. Release the labia, connect the bag, secure the catheter to the inner thigh without tension and hang the bag below bladder level.

If the catheter enters the vagina, no urine drains and the catheter passes easily for a long distance. Do not withdraw it and reinsert it into the urethra, because it is now contaminated with vaginal flora. Leave it in the vagina as a marker of where the urethra is not, take a new sterile catheter and insert it into the opening just above. Remove the vaginal catheter once the urethral one is secured.

### Comparison with the male procedure

| Feature | Man | Woman |
|---|---|---|
| Urethral length | 18–20 cm | 3–4 cm |
| Main difficulty | Passing the sphincter, prostate or a stricture | Finding the meatus |
| Position | Supine, legs slightly apart | Frog-leg, or left lateral |
| Lidocaine gel | Instil the full syringe and wait | Smaller volume; may be applied to meatus and tip |
| When to inflate the balloon | After advancing to the bifurcation | After urine flows and a further few centimetres of advance |
| Specific hazard | Paraphimosis, false passage | Contamination from vagina; misplacement |`,
        },
      ],
    },
    {
      title: 'The Difficult Catheterisation and Urological Emergencies',
      content: `The most important rule of difficult catheterisation is simple: **never force a catheter**. Force converts a stricture or an enlarged prostate into a false passage, causes bleeding that obscures later cystoscopy, and may introduce bacteria into the bloodstream. Two gentle, well-prepared attempts by a competent operator are reasonable; after that, stop and call for help.`,
      subsections: [
        {
          title: 'Causes of difficulty',
          content: `| Where it sticks | Likely cause | First response |
|---|---|---|
| At the meatus or within a few centimetres | Phimosis, meatal stenosis, distal stricture, balanitis xerotica obliterans (lichen sclerosus) | Inspect; a smaller catheter may pass; do not dilate blindly; urology |
| At about 15–17 cm | External sphincter spasm, bulbar stricture, false passage | More gel and time, deep breathing, lower the penis; if it is a stricture, stop |
| At about 20 cm or beyond | Enlarged prostate, high bladder neck, prostate cancer | Ensure full gel anaesthesia; a larger, stiffer catheter (16–18 Fr) or a coudé catheter by a trained operator |
| Passes but no urine | Catheter in a false passage, coiled in the urethra, blocked by gel, or the bladder is empty | Do not inflate; check the bladder clinically or by ultrasound; aspirate or flush gently |
| Fresh blood from the meatus during the attempt | Urethral trauma or false passage | Stop; do not repeat; call urology |

The paradox of the prostate is worth remembering. A soft, small catheter tends to buckle in the bulb or catch under an enlarged median lobe, whereas a slightly larger and firmer catheter (16 Fr rather than 12 Fr) often passes an enlarged prostate more easily. A stricture is the opposite: there, smaller is better, and repeated attempts with progressively smaller catheters by a junior doctor do harm.`,
        },
        {
          title: 'A stepwise algorithm',
          content: `1. Confirm that the patient is actually in retention (palpable or percussible bladder, ultrasound or bladder scan if available).
2. Re-examine for features of urethral injury; if present, stop and go to the trauma pathway.
3. Ensure the technique was right: adequate gel, enough time, the penis held correctly, the patient relaxed, a catheter of 14–16 Fr.
4. Make one further gentle attempt with fresh equipment, and in prostatic obstruction consider a 16–18 Fr catheter or a coudé catheter if you have been trained to use it.
5. If it still fails, stop. Inform the senior surgical resident or urologist. Record what was tried, the sizes and where it stuck.
6. Specialist options include urethral dilatation over a guidewire, flexible cystoscopy with placement of a guidewire and Council-tip catheter, or suprapubic catheterisation.
7. If no specialist is immediately available and the patient is in painful acute retention with a clearly palpable bladder, suprapubic aspiration with a needle under ultrasound guidance, or suprapubic catheterisation by a trained operator, relieves the pain while help is arranged.`,
        },
        {
          title: 'Suspected urethral injury',
          content: `Anterior urethral injury (bulbar or penile) usually follows a straddle fall or penile fracture; posterior (membranous or prostatomembranous) injury follows pelvic fracture, when the prostate and bladder are torn away from the fixed membranous urethra. Classically there is blood at the meatus, inability to void, a distended bladder and perineal or scrotal bruising.

In the resuscitation room the priorities of the ATLS primary survey come first. Urinary output can be monitored by other means while urethral integrity is assessed. When the patient is stable enough, a **retrograde urethrogram** (contrast injected gently into the meatus through a small catheter balloon lodged in the fossa navicularis, with oblique films) shows whether the urethra is intact, partially torn (contrast extravasates but some enters the bladder) or completely disrupted.

Most patients with pelvic fracture urethral injury are managed initially by **suprapubic cystostomy**, with delayed reconstruction (urethroplasty) months later; selected patients undergo early endoscopic realignment by specialists. A blind attempt at urethral catheterisation by an inexperienced doctor may convert a partial tear into a complete one, convert a sterile haematoma into an infected one and make later repair more difficult.`,
        },
        {
          title: 'Suprapubic catheterisation',
          content: `Suprapubic catheterisation drains the bladder through the anterior abdominal wall. It is indicated for urethral injury, impassable stricture or prostatic obstruction, acute bacterial prostatitis, and as the preferred route for many patients needing long-term catheters (it avoids urethral erosion and allows sexual activity).

Percutaneous insertion requires a **distended bladder**, confirmed clinically and ideally with ultrasound, because a collapsed bladder allows bowel to lie between the abdominal wall and the bladder. It is contraindicated, or requires an open or ultrasound-guided approach by a specialist, in patients with previous lower abdominal or pelvic surgery, a lower midline scar, known bladder tumour, anticoagulation that cannot be reversed, or an impalpable bladder. The British Association of Urological Surgeons has published a consensus document on safe suprapubic catheter insertion that emphasises these points, because bowel injury is the most serious complication and can be fatal.

In outline: confirm the bladder with ultrasound; infiltrate local anaesthetic in the midline about 2–3 cm above the pubic symphysis down to the bladder; confirm the bladder by aspirating urine with the anaesthetic needle, noting the depth; make a small skin incision; insert the trocar and sheath (or a Seldinger kit) perpendicular to the skin, or angled slightly towards the pelvis, to the depth at which urine was found; pass the catheter, inflate the balloon, remove the sheath and secure the catheter. In many Nigerian hospitals, where percutaneous kits are scarce, an **open suprapubic cystostomy** under local anaesthesia, through a short midline incision with the bladder identified under direct vision, is the usual approach and is safer when the anatomy is uncertain.`,
        },
      ],
    },
    {
      title: 'Complications and Their Management',
      content: `Complications can be grouped as those of insertion, those of the indwelling period and those of removal. Most are preventable by correct indication, gentle technique and good catheter care.`,
      subsections: [
        {
          title: 'Overview of complications',
          content: `| Complication | Timing | Prevention | Management |
|---|---|---|---|
| Urethral trauma and false passage | Insertion | Gel, patience, no force, correct size | Stop; urology; suprapubic drainage; antibiotics if bacteraemia suspected |
| Balloon inflated in the urethra | Insertion | Advance to the bifurcation; inflate only after urine flows | Deflate at once; urology if bleeding or difficulty |
| Paraphimosis | After insertion | Always reduce the foreskin | Urgent manual reduction; dorsal slit if it fails |
| Haematuria after decompression | Early | Usually not preventable | Usually settles; check clotting; irrigation if clots |
| Post-obstructive diuresis | First 24–48 hours | Anticipate in chronic retention | Hourly output, electrolytes, appropriate fluids |
| Bladder spasm and bypassing | Indwelling period | Smallest catheter; avoid constipation | Exclude blockage; treat constipation; anticholinergic if persistent |
| Blockage and encrustation | Indwelling period | Fluids; scheduled changes in known blockers | Change the catheter; do not repeatedly flush |
| CAUTI and urosepsis | Indwelling period | The prevention bundle | Culture after changing the catheter; antibiotics |
| Urethral erosion (hypospadias in men, meatal splitting in women) | Long term | Secure without tension; consider suprapubic route | Suprapubic catheter; reconstruction |
| Urethral stricture | Late | Gentle insertion, small catheter, short duration | Urethral dilatation, urethrotomy or urethroplasty |
| Balloon will not deflate | Removal | Sterile water, correct volume | Stepwise approach below |
| Autonomic dysreflexia | Any time in high spinal injury | Gel, gentle technique, keep catheter draining | Sit up, relieve the bladder, treat blood pressure |`,
        },
        {
          title: 'Paraphimosis',
          content: `When the foreskin is left retracted behind the corona, the tight preputial ring obstructs venous and lymphatic return, the glans and inner prepuce become oedematous, and the ring tightens further. If untreated, arterial supply can be compromised and the glans may become necrotic. It is a urological emergency and, after catheterisation, entirely preventable.

Management starts with analgesia (a penile block is helpful) and compression of the oedematous glans and prepuce for several minutes with a gloved hand or gauze, sometimes with ice in a glove. Then, with both thumbs pushing the glans back while the fingers draw the foreskin forward, the prepuce is reduced. Puncture of the oedematous prepuce with a fine needle to let out fluid can help. If manual reduction fails, a dorsal slit under local anaesthesia releases the constricting band, and a formal circumcision is offered later.`,
        },
        {
          title: 'Post-obstructive diuresis',
          content: `After relief of chronic or acute-on-chronic retention, especially with renal impairment, the kidneys may produce large volumes of urine. Causes include excretion of retained salt, water and urea (an appropriate physiological response), and a temporary concentrating defect in the damaged tubules (which can become pathological). It is conventionally recognised when urine output exceeds about 200 mL per hour for two or more consecutive hours, or more than about 3 litres in 24 hours.

Management: measure urine output hourly, check electrolytes, urea, creatinine and, if available, serum and urine osmolality every 6–12 hours at first, and monitor the patient's pulse, blood pressure, postural blood pressure and weight. A patient who is alert, drinking and haemodynamically stable can usually drink to thirst. If the patient cannot drink enough, is hypotensive, or has worsening sodium levels, give intravenous fluid (commonly an isotonic crystalloid) replacing a proportion of the output, often about half to three quarters of the previous hour's urine volume, rather than chasing it volume for volume, which perpetuates the diuresis. Hyponatraemia, hypernatraemia, hypokalaemia and hypovolaemia must be looked for and corrected.`,
        },
        {
          title: 'Bypassing, spasm and blockage',
          content: `Urine leaking around a catheter is a symptom, not a reason to put in a bigger catheter. Check, in order, that the tubing is not kinked and the bag is below the bladder; that the catheter is draining (palpate or scan for a full bladder); that the patient is not constipated; and whether there are symptoms of bladder spasm (intermittent suprapubic cramps with leakage), which are common with large catheters and overfilled balloons. A blocked catheter in a long-term user is best changed rather than repeatedly irrigated, because flushing breaks the closed system and dislodges encrusted debris.

Bladder spasm that persists after blockage and constipation have been excluded may be treated with an antimuscarinic drug, such as oxybutynin 2.5–5 mg orally two or three times daily, with caution in the elderly because of confusion and constipation.`,
        },
        {
          title: 'The balloon that will not deflate',
          content: `Most non-deflating balloons are due to a faulty valve or a kinked or blocked inflation channel, and occasionally to crystallised saline. A stepwise approach is:

1. Check that the catheter is not being pulled or kinked, and attach a fresh syringe to the valve; wait, as slow aspiration may succeed where forceful aspiration collapses the channel.
2. Cut the inflation arm proximal to the valve with sterile scissors; water may drain spontaneously. Never cut the catheter at the meatus, as it may retract into the urethra.
3. Pass a lubricated fine guidewire or the stylet from a central line kit along the cut inflation channel to clear an obstruction (a senior or urology procedure).
4. Rupture the balloon under ultrasound guidance with a needle passed suprapubically or, in women, transvaginally or along the urethra. This is a urology procedure, and the catheter fragments must be checked afterwards to ensure no balloon remnant remains to form a stone.

Over-inflating the balloon to burst it, or instilling solvents such as ether or mineral oil, are not recommended, because they risk bladder injury or chemical cystitis and leave fragments.`,
        },
        {
          title: 'Autonomic dysreflexia',
          content: `In patients with spinal cord injury at or above about the sixth thoracic segment, a noxious stimulus below the lesion, most commonly bladder distension, a blocked catheter or the catheterisation itself, triggers unopposed sympathetic discharge. The patient develops sudden severe hypertension, pounding headache, flushing and sweating above the level of the lesion, nasal congestion and often a reflex bradycardia. It can cause stroke, seizures and death.

Sit the patient up and lower the legs, loosen tight clothing, check the catheter and tubing for kinks or blockage, and relieve the bladder, using plenty of lidocaine gel if a new catheter must be passed. Monitor the blood pressure every few minutes; remember that the resting systolic pressure in tetraplegia is often only about 90–110 mmHg, so a reading that looks modest may be a crisis for that patient. If the systolic pressure remains at about 150 mmHg or above after the trigger has been sought and removed, a rapidly acting antihypertensive is given according to local protocol; the spinal cord medicine guidance commonly suggests immediate-release nifedipine (bite and swallow) or topical glyceryl trinitrate, avoiding nitrates in patients who have recently used phosphodiesterase inhibitors. Guidelines differ on the first drug, so follow the local spinal injury protocol. Check for faecal loading once the bladder has been dealt with, as it is the second commonest trigger.`,
        },
      ],
    },
    {
      title: 'Catheter-Associated Urinary Tract Infection',
      content: `CAUTI is the complication that most often turns a routine catheter into a serious illness, and the one most often diagnosed wrongly. Catheter urine is almost always colonised after the first week, so a positive culture alone does not mean infection.`,
      subsections: [
        {
          title: 'Definition and diagnosis',
          content: `The IDSA guideline (Hooton and colleagues, 2010) defines CAUTI as symptoms or signs compatible with urinary tract infection, with no other identified source, together with at least 1,000 colony-forming units per mL of one or more bacterial species in a single catheter urine specimen, in a patient with an indwelling urethral, suprapubic or intermittent catheter, or within 48 hours of its removal. Surveillance definitions used by the CDC National Healthcare Safety Network are stricter and are designed for counting, not for treating individual patients.

Symptoms and signs compatible with CAUTI include:

- New or worsening fever, rigors, altered mental state, malaise or lethargy with no other cause.
- Flank pain, costovertebral angle tenderness or acute haematuria.
- Pelvic discomfort.
- In patients whose catheter has been removed, dysuria, urgency, frequency or suprapubic pain.
- In spinal cord injury, increased spasticity, autonomic dysreflexia or a sense of unease.

Cloudy or foul-smelling urine, debris in the bag and a positive dipstick are **not** reliable signs of CAUTI on their own; pyuria is almost universal with a catheter and does not distinguish infection from colonisation. In an elderly surgical patient with fever after operation, look for other sources (chest, wound, line, deep collection, venous thromboembolism) before attributing it to the urine.`,
        },
        {
          title: 'Asymptomatic bacteriuria: do not treat',
          content: `Catheter-associated asymptomatic bacteriuria should not be screened for or treated in most patients. Treatment does not reduce later symptomatic infection, encourages resistant organisms and exposes the patient to adverse drug effects, including Clostridioides difficile infection. The recognised exceptions, in which bacteriuria is treated, are pregnancy and patients about to undergo a urological procedure in which mucosal bleeding is expected (such as transurethral resection of the prostate). Many clinicians also treat bacteriuria that persists 48 hours after catheter removal in women, which the IDSA guideline allows as an option.

Do not send catheter urine "routinely", on insertion or on removal. Send it when the patient has symptoms or signs that could be due to CAUTI.`,
        },
        {
          title: 'Collecting the specimen correctly',
          content: `Never take a specimen from the drainage bag, where organisms multiply. For a short-term catheter, clamp the tubing below the sampling port for a few minutes if necessary, disinfect the needle-free sampling port and aspirate urine with a sterile syringe. If the catheter has been in place for more than about two weeks and is still needed, the IDSA guideline recommends **replacing the catheter first** and collecting the specimen from the new catheter, because the old catheter's biofilm gives misleading cultures and the infection will not clear while it remains. If the catheter is no longer needed, remove it and take a midstream specimen when the patient voids.`,
        },
        {
          title: 'Treatment',
          content: `- Remove the catheter if it is no longer needed; otherwise replace it if it has been in place for more than about two weeks.
- Take blood cultures if the patient is febrile or systemically unwell, and assess for sepsis using local tools.
- Start empirical antibiotics according to the local antibiogram and severity, then narrow when culture and sensitivity results are available. Because resistance among urinary isolates in Nigerian hospitals is common, culture before antibiotics matters even more here.
- For patients with sepsis or pyelonephritis, intravenous therapy is given initially (for example a third-generation cephalosporin such as ceftriaxone 1–2 g intravenously daily, or an aminoglycoside with appropriate dosing and renal monitoring, according to local guidance).
- Duration: the IDSA guideline suggests 7 days for patients with prompt resolution of symptoms and 10–14 days for those with a delayed response, whether or not the catheter remains. Shorter courses are acceptable in some situations, such as younger women without upper tract symptoms after catheter removal.
- Look for and drain obstruction, abscess or retained clot in patients who do not improve within 48–72 hours, using ultrasound of the kidneys and bladder.`,
        },
        {
          title: 'Prevention bundles',
          content: `The CDC/HICPAC, IDSA, SHEA and epic3 guidelines agree on the core elements of CAUTI prevention, often taught as a bundle of insertion and maintenance practices:

| Element | What it means in practice |
|---|---|
| Avoid unnecessary catheters | Insert only for an appropriate indication; consider alternatives |
| Aseptic insertion by trained staff | Hand hygiene, sterile equipment, aseptic non-touch technique |
| Smallest suitable catheter | Usually 12–14 Fr in women and 12–16 Fr in men |
| Closed drainage | Pre-connected where possible; do not break the junction |
| Unobstructed flow | No kinks; bag below bladder and off the floor; empty regularly into a clean container for each patient |
| Secure the catheter | Fixation device or tape to prevent traction and movement |
| Daily meatal hygiene | Routine washing with soap and water; no antiseptic creams or routine bladder irrigation |
| Daily review and prompt removal | Ask every day whether the catheter is still needed; nurse-led removal protocols and reminders |

Measures that are **not** recommended routinely include antimicrobial-coated catheters, systemic antibiotic prophylaxis at insertion or removal, bladder irrigation or instillation of antiseptics, scheduled catheter changes at fixed intervals in short-term catheters, and adding antiseptics to the drainage bag. Interventions that reduce catheter days, such as reminders, stop orders and nurse-led removal, are the most effective single strategies; in the CDC guideline they carry strong recommendations.`,
        },
      ],
    },
    {
      title: 'Catheter Care, Removal and Trial Without Catheter',
      content: `Insertion is one moment; maintenance lasts the whole time the catheter is in, and it is shared by nurses, doctors, patients and families.`,
      subsections: [
        {
          title: 'Daily care on the ward',
          content: `- Wash the meatus and catheter once daily with soap and water during routine bathing, cleaning away from the body. In uncircumcised men retract, clean and replace the foreskin.
- Keep the bag below the bladder, off the floor and emptied before it is two thirds full, using a separate clean container for each patient and gloves for each emptying.
- Avoid kinks and dependent loops of tubing; during transfers, empty the bag first rather than lifting it above the bladder.
- Encourage oral fluids unless restricted, and prevent constipation.
- Record daily on the chart: the indication, the day number and whether it is still needed.
- Long-term catheters are changed according to the manufacturer's recommendation or the individual's "catheter life" (the interval after which that patient's catheter blocks), not at an arbitrary fixed interval.`,
        },
        {
          title: 'Removing a catheter',
          content: `1. Explain the procedure and the plan for voiding afterwards.
2. Remove the fixation device, attach a syringe to the balloon valve and allow the balloon to deflate passively, aspirating gently. Forceful aspiration can collapse the inflation channel and create creases in the balloon ("cuffing") that make removal painful.
3. Confirm that roughly the volume originally inserted has been withdrawn.
4. Ask the patient to breathe out and withdraw the catheter gently. If resistance is felt, stop; do not pull against an inflated balloon, which tears the urethra.
5. Inspect the catheter to confirm the tip and balloon are intact, and document the time.

There is no good evidence that clamping the catheter before removal ("bladder training") improves outcomes after short-term catheterisation, and it is not routinely recommended. Midnight removal of short-term postoperative catheters has been compared with early-morning removal in trials, with some suggestion of earlier voiding and discharge, but practice varies; morning removal remains common because it allows daytime monitoring.`,
        },
        {
          title: 'Trial without catheter',
          content: `A TWOC is a planned test of voiding, most often after acute urinary retention in a man with benign prostatic hyperplasia. Starting an alpha-blocker, such as tamsulosin 400 micrograms orally once daily, for at least two to three days before the trial increases the chance of successful voiding and is recommended in guidelines for men with retention due to benign prostatic enlargement. Constipation should be treated and drugs that impair voiding stopped where possible.

After removal, the patient is encouraged to drink normally and to pass urine into a measuring jug. A successful trial is usually defined by voiding adequate volumes within about 4–6 hours, without discomfort, and with a post-void residual below about 150–200 mL on bladder scan or ultrasound; units differ in the exact numbers. Failure is suggested by inability to void with a painful bladder, frequent small voids with a palpable bladder (overflow), or a large residual.

If the trial fails, recatheterise, document the residual and the drained volume, and refer for urological assessment. Options for men with BPH include continued medical therapy with a repeat trial, definitive surgery (transurethral resection or open prostatectomy, the latter still common in Nigeria for very large glands), or long-term intermittent self-catheterisation or an indwelling catheter in men unfit for surgery. A man who presents with retention and a hard, irregular prostate needs prostate-specific antigen measurement (taken before or well after catheterisation, as catheterisation and retention can raise it), and a biopsy plan.`,
        },
        {
          title: 'Intermittent catheterisation',
          content: `Clean intermittent self-catheterisation (CISC) is often better than an indwelling catheter for patients with chronic retention or neurogenic bladder who have adequate dexterity and cognition. The patient passes a single-use or cleaned reusable catheter several times a day, usually four to six times, to keep each drained volume below about 400–500 mL. It avoids the biofilm and continuous bacteriuria of indwelling catheters, preserves continence between catheterisations and is associated with fewer upper-tract complications in spinal cord injury. A clean, rather than sterile, technique is acceptable at home. Where single-use catheters are unaffordable, patients are taught to wash reusable catheters with soap and water, dry them and store them clean, a practice used widely in low-resource settings.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `Children, older adults, pregnant women and patients with spinal cord injury each bring particular anatomical, physiological or ethical considerations.`,
      subsections: [
        {
          title: 'Children',
          content: `Catheterisation in children is most often for a urine specimen in an unwell infant, for imaging (micturating cystourethrography), or for monitoring in critical illness and after surgery. In-and-out catheterisation is preferred for specimens. A parent or carer should be present and involved where possible, and adequate lubricant anaesthesia, distraction and gentleness matter even more than in adults.

| Age group | Typical catheter size |
|---|---|
| Neonate and young infant | 5–6 Fr (feeding tube or paediatric catheter for in-and-out use) |
| Older infant and toddler | 6–8 Fr |
| School-age child | 8–10 Fr |
| Adolescent | 10–12 Fr |

Advance only until urine drains plus a little further. Feeding tubes and fine catheters inserted too far have been reported to coil and knot in the infant bladder, so never advance far beyond the point at which urine appears, and do not use a feeding tube as an indwelling catheter. Do not retract a non-retractile foreskin in a young boy; it is normal at that age, and the meatus can usually be reached by gently drawing the prepuce back only as far as it goes. In girls, labial adhesions may hide the meatus. Children with posterior urethral valves, hypospadias, bladder exstrophy or previous urethral surgery should be catheterised by the paediatric surgical or urology team.`,
        },
        {
          title: 'Older adults',
          content: `Older patients are catheterised most often and suffer most from catheters: delirium, falls (tripping on tubing), loss of independence, pressure on fragile skin and CAUTI with atypical presentation (confusion rather than fever). In older men, prostatic enlargement and strictures make catheterisation harder; in older women, atrophy and retraction make the meatus harder to find. Chronic retention may be silent and present with overflow incontinence, confusion or renal failure, so always examine the abdomen and scan the bladder of an older patient with new incontinence or acute kidney injury. Avoid anticholinergic drugs where possible, and remove catheters early after hip fracture surgery and other operations to protect mobility and cognition.`,
        },
        {
          title: 'Pregnancy and childbirth',
          content: `Bacteriuria in pregnancy, unlike in most catheterised patients, is screened for and treated, because it predisposes to pyelonephritis. Catheterisation in pregnancy is needed for caesarean section, for retention (including retention caused by an incarcerated retroverted gravid uterus, typically at around 12–16 weeks), during regional analgesia in labour, and after delivery when postpartum retention develops after epidural analgesia, instrumental delivery or perineal trauma. In late pregnancy the meatus may be displaced and the urethra stretched upward by the presenting part; gentle technique and a smaller catheter help. Postpartum retention is easy to miss because the bladder lies behind a lax abdominal wall and the uterus, and an unrecognised over-distension can damage the detrusor permanently. In obstructed labour, prolonged pressure of the fetal head on the bladder base contributes to vesicovaginal fistula, which remains a significant problem in parts of Nigeria; prolonged bladder drainage is part of both prevention after prolonged obstructed labour and the management of a fresh fistula, under the direction of the obstetric team.`,
        },
        {
          title: 'Spinal cord injury and neurogenic bladder',
          content: `In the acute phase of spinal cord injury (spinal shock) the bladder is areflexic and an indwelling catheter is placed. Later, most patients do best with intermittent catheterisation, and the urology or spinal injury team plans long-term bladder management. Catheterisation in patients with lesions at or above about the sixth thoracic segment may trigger autonomic dysreflexia, so use plenty of lidocaine gel, keep the blood pressure monitored and keep the catheter draining. Patients with spina bifida or long-standing spinal injury are frequently sensitised to latex, so latex-free catheters are used.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Many of the recommendations in international guidelines assume pre-connected silicone systems, bladder scanners and a urologist on call. In Nigerian and other West African hospitals the principles still apply, but the methods adapt. The most effective CAUTI interventions (not inserting catheters unnecessarily, aseptic insertion, daily review and early removal) cost nothing.

### Adapting the equipment
- **When there is no closed system**: connect a sterile bag to the catheter immediately at insertion under aseptic conditions and do not disconnect it; empty the bag through its tap rather than disconnecting it; replace the bag only when it is damaged or leaking, and then with a clean technique.
- **When the only bags are open "urine bags" without taps**: change the bag with clean gloves, cleaning the junction, and record each change; avoid draining urine back into the bladder by keeping the bag low.
- **When sterile water is unavailable**: water for injection is sterile water and is suitable for balloon inflation. Some manufacturers supply prefilled balloon reservoirs or recommend glycerine solutions; follow the instructions on the catheter. Saline has traditionally been discouraged because of crystallisation, though the evidence is limited; tap water and air should not be used.
- **When there is no lidocaine gel**: use a sterile water-based lubricant, and allow the patient time and explanation; never use non-sterile or oil-based lubricants, which damage latex and introduce infection.
- **When there is no bladder scanner**: careful clinical examination (inspection, palpation and percussion of a suprapubic dullness) and, where available, a portable ultrasound machine used by a trained clinician. Measure post-void residual by in-and-out catheterisation only when the information is essential.
- **When there is no coudé catheter or urologist on site**: avoid repeated forceful attempts. In painful acute retention with a clearly distended bladder, suprapubic needle aspiration followed by referral, or open or percutaneous suprapubic cystostomy by a trained surgeon, is safer than repeated urethral trauma.

### Systems that work
- A catheter insertion record in the notes or on the bedside chart, with indication and planned removal date.
- A daily question on the ward round, asked by the most junior doctor: "Who has a catheter, why, and can it come out today?"
- Nurse-led removal criteria agreed with the surgeons for common operations.
- Teaching CISC to men with chronic retention who are waiting a long time for prostate surgery, instead of leaving an indwelling catheter for months.
- Explaining clearly to patients who are discharged with a catheter when and where it will be changed or removed, and giving them a written record of the catheter size and type, because patients in our setting often travel long distances and see different clinicians.

### Avoiding iatrogenic stricture
The late consequences of traumatic or prolonged catheterisation, particularly urethral stricture, may present years later to a hospital far from the one where the damage was done. Gentle insertion, the smallest suitable catheter, secure fixation, and removal as soon as possible are the main ways to prevent this, and supervising students and junior colleagues until they are competent is a responsibility of everyone who teaches.`,
    },
  ],

  keyPoints: [
    'Every catheter needs a documented indication at insertion and a plan for removal; avoiding unnecessary catheters and removing them early are the most effective ways to prevent CAUTI.',
    'Blood at the meatus, perineal or scrotal haematoma, inability to void after pelvic trauma or a high-riding prostate suggest urethral injury: do not attempt urethral catheterisation; call a senior and arrange a retrograde urethrogram or suprapubic drainage.',
    'The adult male urethra is about 18–20 cm long and the female urethra about 3–4 cm; catheters stick at the meatus, the bulbomembranous junction and the prostate or bladder neck.',
    'Use the smallest catheter that will drain the bladder (usually 12–14 Fr in women and 12–16 Fr in men); French size divided by three gives the external diameter in millimetres.',
    'In men, instil lidocaine gel and wait for it to act, hold the penis upright, lower it at the sphincter, and advance to the bifurcation before inflating the balloon.',
    'Inflate the balloon only after urine flows and the catheter is fully advanced; pain on inflation means the balloon is in the urethra and must be deflated at once.',
    'Always reduce the foreskin after catheterisation; paraphimosis is a preventable urological emergency.',
    'Never force a catheter; after two gentle, well-prepared attempts, stop and seek urological help or suprapubic drainage.',
    'Patients with chronic retention who drain large volumes are at risk of post-obstructive diuresis and need hourly output and electrolyte monitoring.',
    'Catheter urine is almost always colonised after the first week; treat CAUTI only when there are compatible symptoms, culture before antibiotics, and change long-standing catheters before sampling.',
    'Maintain a closed system, keep the bag below the bladder and off the floor, and clean the meatus with soap and water; routine antiseptics, irrigation and antimicrobial catheters are not recommended.',
    'An alpha-blocker before trial without catheter improves the chance of voiding after retention due to benign prostatic enlargement.',
  ],

  examTips: [
    'Examiners love the trauma scenario: a young man with a pelvic fracture and blood at the meatus. The answer is no urethral catheter, a retrograde urethrogram when stable and suprapubic cystostomy if the bladder must be drained.',
    'Be able to draw the male urethra, name its parts with approximate lengths, and explain how each part relates to technique and to the sites of stricture and injury.',
    'Know the difference between asymptomatic bacteriuria and CAUTI, the two main exceptions in which bacteriuria is treated (pregnancy and before mucosa-breaching urological procedures), and why specimens are never taken from the bag.',
    'In an OSCE, verbalise consent, chaperone, hand hygiene, aseptic technique, lidocaine gel with waiting time, advancing to the bifurcation, inflation volume and the reduction of the foreskin. Missing the foreskin step is a common reason to fail the station.',
    'Define acute, chronic and acute-on-chronic retention, and know the warning features of post-obstructive diuresis and how to manage it.',
    'For the elements of the CAUTI prevention bundle, think in two halves: insertion (indication, asepsis, smallest catheter, closed system) and maintenance (flow, fixation, hygiene, daily review and removal).',
  ],

  clinicalPearls: [
    'If urine appears but the balloon hurts to inflate in a man with a large prostate, the balloon is in the long prostatic urethra: always push to the bifurcation first.',
    'A slightly firmer 16 Fr catheter often passes an enlarged prostate when a floppy 12 Fr will not; for a stricture, the opposite is true, and repeated attempts should stop.',
    'Ask the patient to breathe out slowly or strain gently as if passing urine when the catheter meets the external sphincter; spasm usually yields within seconds of patient, steady pressure.',
    'If a female catheter goes into the vagina, leave it there as a signpost and insert a fresh catheter just above it.',
    'Bypassing is usually blockage, constipation or spasm, not a catheter that is too small; upsizing makes spasm worse.',
    'In an elderly patient with new confusion and a catheter, look for a blocked catheter, constipation and other sources of infection before blaming cloudy urine.',
    'Before anyone inserts a percutaneous suprapubic catheter, be sure the bladder is distended and there is no lower abdominal scar; when in doubt, use ultrasound or an open approach.',
    'Never cut a catheter flush with the meatus to deflate a balloon; cut the inflation arm, so the catheter cannot retract into the urethra.',
  ],

  commonMistakes: [
    'Inserting a catheter "routinely" after surgery or for nursing convenience, and then forgetting it for days.',
    'Attempting urethral catheterisation in a trauma patient with blood at the meatus or perineal bruising.',
    'Not waiting for lidocaine gel to act, or using plain lubricant on the catheter tip only in a man, so that sphincter spasm stops the catheter and force is used.',
    'Inflating the balloon as soon as urine appears, before the catheter is fully advanced, causing urethral rupture.',
    'Forgetting to reduce the foreskin, leading to paraphimosis.',
    'Sending catheter urine routinely and treating asymptomatic bacteriuria, or sampling from the drainage bag.',
    'Responding to bypassing by inserting progressively larger catheters instead of looking for blockage, constipation and spasm.',
    'Leaving a patient who has drained over a litre from chronic retention without hourly output and electrolyte monitoring.',
  ],

  references: [
    'O’Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. (Chapters on the urinary bladder, prostate and urethra.)',
    'Partin AW, Dmochowski RR, Kavoussi LR, Peters CA (eds). Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.',
    'Gould CV, Umscheid CA, Agarwal RK, Kuntz G, Pegues DA; Healthcare Infection Control Practices Advisory Committee (HICPAC). Guideline for prevention of catheter-associated urinary tract infections 2009. Infect Control Hosp Epidemiol. 2010;31(4):319–326.',
    'Hooton TM, Bradley SF, Cardenas DD, et al. Diagnosis, prevention, and treatment of catheter-associated urinary tract infection in adults: 2009 international clinical practice guidelines from the Infectious Diseases Society of America. Clin Infect Dis. 2010;50(5):625–663.',
    'Loveday HP, Wilson JA, Pratt RJ, et al. epic3: national evidence-based guidelines for preventing healthcare-associated infections in NHS hospitals in England. J Hosp Infect. 2014;86(Suppl 1):S1–S70.',
    'Lo E, Nicolle LE, Coffin SE, et al. Strategies to prevent catheter-associated urinary tract infections in acute care hospitals: 2014 update. Infect Control Hosp Epidemiol. 2014;35(5):464–479.',
    'Saint S, Greene MT, Krein SL, et al. A program to prevent catheter-associated urinary tract infection in acute care. N Engl J Med. 2016;374(22):2111–2119.',
    'Pickard R, Lam T, MacLennan G, et al. Antimicrobial catheters for reduction of symptomatic urinary tract infection in adults requiring short-term catheterisation in hospital: a multicentre randomised controlled trial. Lancet. 2012;380(9857):1927–1935.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'European Association of Urology. EAU Guidelines on Urological Trauma, and EAU Guidelines on Urological Infections. Arnhem: EAU Guidelines Office; current edition.',
    'National Institute for Health and Care Excellence. Lower urinary tract symptoms in men: management (CG97). London: NICE; 2010, updated 2015.',
    'Harrison SCW, Lawrence WT, Morley R, Pearce I, Taylor J. British Association of Urological Surgeons’ suprapubic catheter practice guidelines. BJU Int. 2011;107(1):77–85.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 24-year-old motorcyclist is brought to the emergency room after a crash. He is haemodynamically stable after 1 litre of crystalloid. The pelvic X-ray shows bilateral pubic rami fractures. There is a drop of blood at the external meatus and a palpable bladder. What is the most appropriate next step regarding his bladder?',
      options: [
        'Pass a 12 Fr Foley catheter gently with plenty of lidocaine gel',
        'Retrograde urethrogram, with suprapubic drainage if the bladder must be drained',
        'Pass a coudé-tip catheter with the tip pointing to 12 o’clock',
        'Insert a three-way catheter to allow irrigation of clots',
        'Wait for him to void spontaneously and measure the residual later',
      ],
      correctAnswer: 1,
      explanation: 'Blood at the meatus with a pelvic fracture suggests a posterior urethral injury, the absolute contraindication to blind urethral catheterisation by a junior doctor. A retrograde urethrogram defines the injury when he is stable, and a suprapubic catheter drains the bladder if needed. A small or coudé catheter can still convert a partial tear into a complete one. A three-way catheter is irrelevant, and waiting leaves a distended bladder and an injured man unmonitored.',
    },
    {
      id: 'q2',
      question: 'A 68-year-old man is in acute urinary retention from benign prostatic hyperplasia. A house officer passes a 14 Fr Foley catheter; urine appears after about 18 cm. On injecting the first 3 mL of water into the balloon, the patient cries out in pain. What should the house officer do next?',
      options: [
        'Continue inflating slowly to the full 10 mL, as discomfort is expected',
        'Inflate with only 5 mL, which is enough to retain the catheter',
        'Withdraw the catheter completely and repeat with a 12 Fr catheter',
        'Deflate the balloon, advance the catheter to the bifurcation, then reinflate',
        'Cut the inflation arm and leave the catheter in place without a balloon',
      ],
      correctAnswer: 3,
      explanation: 'Pain on inflation means the balloon lies in the urethra, here the prostatic urethra, which is long in benign prostatic hyperplasia; urine can flow before the balloon has reached the bladder. Deflate at once, advance fully to the bifurcation and reinflate. Continuing or partial inflation risks urethral rupture. Removing and downsizing wastes a correctly placed catheter and adds trauma, and cutting the inflation arm leaves an unretained catheter that will fall out.',
    },
    {
      id: 'q3',
      question: 'A 54-year-old uncircumcised man had a urethral catheter inserted for urine output monitoring after a laparotomy 10 hours ago. He now complains of a painful swollen penis. The glans is oedematous with a tight band of retracted foreskin behind the corona. What is the most likely cause?',
      options: [
        'The foreskin was not returned over the glans after catheterisation',
        'The catheter balloon was inflated in the penile urethra',
        'Latex allergy to the catheter material',
        'A false passage with extravasation of urine into the penis',
        'Infection of the paraurethral glands from a large catheter',
      ],
      correctAnswer: 0,
      explanation: 'This is paraphimosis: a retracted foreskin left behind the corona constricts venous and lymphatic return and the glans swells. It is the classic complication of forgetting to reduce the foreskin after catheterisation. Urethral balloon inflation causes pain and bleeding at insertion, not a constricting band. Latex allergy causes urticaria or urethritis, extravasation causes diffuse penile or perineal swelling, and paraurethral infection produces discharge rather than a tight preputial ring.',
    },
    {
      id: 'q4',
      question: 'A 72-year-old man presents with painless dribbling incontinence and a creatinine of 380 micromol/L. A catheter drains 2,200 mL. Six hours later his urine output has been 450 mL, 520 mL and 600 mL in the last three hours, he is alert and drinking, and his blood pressure is stable. What is the most appropriate management?',
      options: [
        'Clamp the catheter for four hours to slow the diuresis',
        'Give intravenous fluid equal to each hour’s urine output plus 100 mL',
        'Give intravenous furosemide to protect the kidneys',
        'Restrict oral fluids to 1 litre per day until the output falls',
        'Allow him to drink to thirst with hourly output and serial electrolytes',
      ],
      correctAnswer: 4,
      explanation: 'He has post-obstructive diuresis after chronic retention. Because he is alert, drinking and haemodynamically stable, he can drink to thirst while hourly output, vital signs and serial electrolytes and creatinine are monitored. Replacing output volume for volume intravenously perpetuates the diuresis. Clamping the catheter would recreate obstruction, furosemide makes no sense in an existing diuresis, and fluid restriction risks hypovolaemia and hypernatraemia.',
    },
    {
      id: 'q5',
      question: 'A 79-year-old woman has had a urethral catheter for 5 weeks while recovering from a stroke. The nurse reports cloudy, offensive urine. She is afebrile, eating, and at her usual mental state. Dipstick is positive for leucocytes and nitrites. What is the best course of action?',
      options: [
        'Send catheter urine for culture and start oral ciprofloxacin',
        'Irrigate the catheter daily with chlorhexidine solution',
        'Do not treat; review whether the catheter is still needed',
        'Change to a silver alloy catheter and give a single dose of gentamicin',
        'Send a specimen from the drainage bag for culture before deciding',
      ],
      correctAnswer: 2,
      explanation: 'After five weeks almost every catheter urine is bacteriuric with pyuria; cloudy or smelly urine and a positive dipstick in an asymptomatic patient indicate colonisation, not CAUTI. Treating asymptomatic bacteriuria breeds resistance without benefit. The right step is to ask whether the catheter can come out or be replaced by another method. Routine irrigation and antimicrobial catheters are not recommended, and bag specimens are always unreliable.',
    },
    {
      id: 'q6',
      question: 'A 45-year-old man in acute retention has had two careful attempts at catheterisation with a 14 Fr catheter and adequate lidocaine gel. Both times the catheter stopped firmly at about 6 cm from the meatus. He has a history of urethral discharge treated "with injections" many years ago. What is the most appropriate next step?',
      options: [
        'Stop further attempts and call the urologist or senior surgeon',
        'Try a 16 Fr catheter, as a firmer catheter will pass the obstruction',
        'Try a coudé catheter with the tip pointing upward',
        'Push harder with the 14 Fr catheter while the patient strains',
        'Pass progressively smaller catheters down to 8 Fr until one passes',
      ],
      correctAnswer: 0,
      explanation: 'A firm stop at about 6 cm in a man with past urethritis suggests a penile or distal bulbar stricture. After two good attempts the junior doctor should stop and call for help; options then include guidewire dilatation, cystoscopic placement or suprapubic drainage. A firmer catheter helps prostatic obstruction, not a stricture, and a coudé tip is designed for the bladder neck. Force and serial blind smaller catheters create false passages.',
    },
    {
      id: 'q7',
      question: 'A 66-year-old man with a large benign prostate is in acute retention. A 12 Fr catheter repeatedly buckles at about 20 cm despite good gel anaesthesia and a correct technique. The urethra was entered without bleeding. Which change is most likely to succeed?',
      options: [
        'An 8 Fr paediatric catheter',
        'A 22 Fr three-way catheter',
        'A 16 Fr catheter, or a coudé catheter by a trained operator',
        'A Nelaton catheter passed without lubricant',
        'Immediate open prostatectomy',
      ],
      correctAnswer: 2,
      explanation: 'At about 20 cm in an older man the obstruction is the prostate or bladder neck. A soft small catheter tends to buckle; a slightly larger and firmer 16 Fr catheter, or a coudé tip that rides over the elevated bladder neck, is more likely to pass. An 8 Fr catheter is even floppier, a 22 Fr three-way is unnecessarily traumatic, passing without lubricant is wrong, and prostatectomy is not an emergency solution to retention.',
    },
    {
      id: 'q8',
      question: 'During catheterisation of a 70-year-old woman, the catheter passes easily for 10 cm but no urine drains. Her bladder is palpable. On inspection the catheter is entering the vaginal introitus. What should be done next?',
      options: [
        'Inflate the balloon so that the catheter does not fall out while you reassess',
        'Withdraw the catheter and reinsert it into the urethral meatus',
        'Withdraw the catheter and abandon the procedure until the next day',
        'Advance the catheter further, as atrophic vaginas are long',
        'Leave it in place as a marker and pass a new sterile catheter above it',
      ],
      correctAnswer: 4,
      explanation: 'The catheter is in the vagina, a common error when the meatus is atrophic or retracted. Leaving it in place marks where the urethra is not, and a new sterile catheter is passed into the opening just above. Reusing the same catheter carries vaginal flora into the bladder. Abandoning the procedure leaves her in retention, and inflating or advancing a catheter in the vagina achieves nothing.',
    },
    {
      id: 'q9',
      question: 'A 60-year-old man has had an indwelling catheter for 3 weeks while awaiting prostate surgery. He now has a temperature of 38.9 °C, rigors and loin tenderness, and no other source of infection. What is the most appropriate way to obtain a urine specimen for culture?',
      options: [
        'Aspirate urine from the drainage bag tap',
        'Replace the catheter and take urine from the new catheter’s sampling port',
        'Disconnect the catheter from the bag and collect urine from the catheter end',
        'Aspirate urine from the existing catheter’s sampling port',
        'Remove the catheter and wait for a midstream specimen',
      ],
      correctAnswer: 1,
      explanation: 'He has probable CAUTI with upper tract features. When the catheter has been in for more than about two weeks and is still needed, the IDSA guideline advises replacing it and sampling from the new catheter, because the old biofilm gives misleading cultures and the infection clears less well. Bag urine is contaminated, disconnecting breaks the closed system, and removal is inappropriate in a man in retention awaiting surgery.',
    },
    {
      id: 'q10',
      question: 'A 35-year-old woman underwent an uncomplicated laparoscopic cholecystectomy lasting 70 minutes. On the ward round the next morning she is mobile, eating and has a catheter that was placed in theatre "routinely". What should the house officer do?',
      options: [
        'Leave the catheter until she has opened her bowels',
        'Clamp the catheter for four hours to retrain the bladder before removal',
        'Send catheter urine for culture and remove the catheter if it is sterile',
        'Remove the catheter now and document voiding afterwards',
        'Give a single dose of gentamicin and then remove the catheter',
      ],
      correctAnswer: 3,
      explanation: 'There was no continuing indication for this catheter, and every day of catheterisation adds risk of bacteriuria. It should be removed now, with a record of the first void. Bladder clamping before removal is not supported by evidence after short-term catheterisation. Routine culture or antibiotic prophylaxis at removal is not recommended. Bowel function has no bearing on whether a catheter is needed.',
    },
    {
      id: 'q11',
      question: 'A 25-year-old man with a complete C6 spinal cord injury 3 years ago is admitted for a pressure ulcer. He suddenly develops a pounding headache, facial flushing and a blood pressure of 210/115 mmHg with a pulse of 48. His catheter bag has been empty for 3 hours. What is the first action?',
      options: [
        'Give intravenous labetalol and call the medical registrar',
        'Lay him flat and elevate the legs',
        'Request an urgent CT scan of the brain',
        'Sit him upright and check the catheter and tubing for blockage',
        'Give atropine for the bradycardia',
      ],
      correctAnswer: 3,
      explanation: 'This is autonomic dysreflexia triggered by bladder distension from a blocked or kinked catheter. The first steps are to sit him up, which lowers blood pressure, loosen clothing and relieve the trigger by unblocking or changing the catheter with lidocaine gel. Drugs are used only if hypertension persists after the trigger is removed. Lying flat raises pressure, atropine treats the wrong problem, and imaging delays treatment.',
    },
    {
      id: 'q12',
      question: 'A nurse cannot remove a Foley catheter from a 58-year-old man because the balloon will not deflate despite aspiration with two different syringes. The catheter is not under traction. What is the most appropriate next step?',
      options: [
        'Cut the inflation arm proximal to the valve and let the water drain',
        'Cut the catheter shaft at the meatus',
        'Overinflate the balloon with water until it bursts',
        'Inject 5 mL of ether into the balloon channel',
        'Pull the catheter out firmly while the patient breathes out',
      ],
      correctAnswer: 0,
      explanation: 'A non-deflating balloon is usually due to a faulty valve. Cutting the inflation arm between the valve and the catheter shaft often allows the water to drain. Cutting the shaft at the meatus risks the catheter retracting into the urethra. Overinflation and solvents such as ether risk bladder injury, chemical cystitis and balloon fragments that form stones. Pulling against an inflated balloon tears the urethra. If cutting the arm fails, urology can rupture the balloon under ultrasound guidance.',
    },
    {
      id: 'q13',
      question: 'A 71-year-old man with an indwelling catheter after hip surgery has urine leaking around the catheter onto the bed, with intermittent suprapubic cramps. The tubing is not kinked and the bag is below the bladder. What is the most appropriate next step?',
      options: [
        'Replace the catheter with a 22 Fr catheter to stop the leak',
        'Add 10 mL more water to the balloon to seal the bladder neck',
        'Start an antibiotic for CAUTI',
        'Clamp the catheter for two hours to allow the spasm to settle',
        'Check for a full bladder or blockage and for constipation',
      ],
      correctAnswer: 4,
      explanation: 'Bypassing is usually caused by a blocked catheter, constipation or bladder spasm. The next step is to assess drainage (palpate or scan for a full bladder, look for debris) and examine for faecal loading, which is common after hip surgery and opioids. Larger catheters and overfilled balloons irritate the trigone and worsen spasm. Leakage alone is not CAUTI, and clamping a catheter with spasm increases bladder pressure.',
    },
    {
      id: 'q14',
      question: 'A 3-year-old girl with a fever of 39 °C and no obvious source needs a reliable urine sample for culture. She is not toilet trained. Which method and catheter are most appropriate?',
      options: [
        'An indwelling 12 Fr Foley catheter left for 24 hours',
        'A specimen squeezed from a nappy pad',
        'An in-and-out catheterisation with a small catheter of about 6–8 Fr',
        'Suprapubic catheter insertion under local anaesthesia',
        'A 6 Fr feeding tube left in the bladder as an indwelling catheter',
      ],
      correctAnswer: 2,
      explanation: 'For a reliable specimen in a child who cannot give a clean catch, an in-and-out catheterisation with an age-appropriate small catheter (about 6–8 Fr in a toddler) is appropriate. An indwelling catheter is unnecessary for a sample and adds infection risk. Pad specimens are easily contaminated. Suprapubic insertion is excessive, and fine feeding tubes should not be left as indwelling catheters because they can coil or knot in the bladder.',
    },
    {
      id: 'q15',
      question: 'An 82-year-old man is about to have a urethral catheter for accurate urine output monitoring during treatment for sepsis. Which catheter is the most appropriate first choice?',
      options: [
        'A 20 Fr three-way silicone catheter with a 30 mL balloon',
        'A 14 Fr two-way Foley catheter with a standard balloon',
        'A silver alloy-coated catheter to prevent CAUTI',
        'A 10 Fr Nelaton catheter taped to the penis',
        'A 24 Fr latex catheter to prevent blockage',
      ],
      correctAnswer: 1,
      explanation: 'For monitoring clear urine, the smallest catheter that drains adequately, typically a 14 Fr two-way Foley with a standard balloon connected to a closed system with a urometer, is right. Three-way, large-balloon and 24 Fr catheters are for clot retention and irrigation and increase trauma and spasm. Antimicrobial catheters showed no clinically important benefit in the CATHETER trial. A Nelaton has no balloon and is not designed to stay in.',
    },
    {
      id: 'q16',
      question: 'A 63-year-old man has had his catheter removed for a trial without catheter after acute retention due to benign prostatic hyperplasia. Which measure, started beforehand, most improves the chance of successful voiding?',
      options: [
        'Prophylactic oral ciprofloxacin for 5 days',
        'Finasteride started 2 days before removal',
        'Clamping the catheter for 4 hours twice daily for a week',
        'Restricting fluids on the morning of removal',
        'Tamsulosin started at least 2–3 days before removal',
      ],
      correctAnswer: 4,
      explanation: 'An alpha-blocker such as tamsulosin 400 micrograms daily, started a few days before the trial, relaxes prostatic and bladder neck smooth muscle and increases the chance of successful voiding; guidelines recommend it. Finasteride shrinks the gland over months, not days. Clamping regimens and antibiotic prophylaxis are not supported by evidence. Restricting fluids makes it harder to judge voiding and does not help the bladder empty.',
    },
    {
      id: 'q17',
      question: 'A house officer is preparing a sterile tray to catheterise a 50-year-old man. Which fluid should be used to inflate the catheter balloon?',
      options: [
        'Normal saline, because it is isotonic',
        'Sterile water of the volume printed on the catheter valve',
        'Air, because it makes the catheter easier to remove',
        'Lidocaine gel, to anaesthetise the bladder neck',
        'Tap water, because the balloon is a closed space',
      ],
      correctAnswer: 1,
      explanation: 'Balloons are inflated with sterile water (or the manufacturer’s prefilled solution) to the volume printed on the valve. Saline has been associated with crystallisation in the inflation channel, making deflation difficult, although the evidence is limited. Air makes the balloon float and can deflate unpredictably. Gel cannot be aspirated and blocks the channel. Tap water is not sterile and the balloon wall is not an absolute barrier.',
    },
    {
      id: 'q18',
      question: 'A 48-year-old woman had a catheter removed 24 hours ago after a hysterectomy. She now has dysuria, frequency and suprapubic pain, a temperature of 37.9 °C and no loin tenderness. A midstream urine sample has been sent. Which statement about her management is correct?',
      options: [
        'This may be CAUTI; start empirical antibiotics pending culture',
        'Symptoms within 48 hours of removal cannot be CAUTI',
        'She should be recatheterised to obtain an accurate specimen',
        'Treatment is unnecessary because asymptomatic bacteriuria is common',
        'She needs intravenous antibiotics for 14 days',
      ],
      correctAnswer: 0,
      explanation: 'CAUTI includes symptomatic infection within 48 hours of catheter removal. She has urinary symptoms and low-grade fever, so empirical antibiotics, guided by local resistance patterns and adjusted to culture, are reasonable. She is symptomatic, so this is not asymptomatic bacteriuria. Recatheterisation just to sample is unnecessary when a midstream specimen is available. A short oral course is usually adequate without upper tract features.',
    },
    {
      id: 'q19',
      question: 'A 64-year-old man with chronic retention from a large prostate needs long-term bladder drainage while he waits several months for prostatectomy. He has normal dexterity and cognition and is keen to stay independent. What is the best option?',
      options: [
        'An indwelling urethral catheter changed weekly',
        'A urethral catheter with prophylactic antibiotics throughout',
        'Bilateral nephrostomy tubes',
        'Clean intermittent self-catheterisation four to six times daily',
        'An external sheath (condom) catheter',
      ],
      correctAnswer: 3,
      explanation: 'Clean intermittent self-catheterisation avoids the continuous bacteriuria, biofilm and urethral erosion of an indwelling catheter, keeps him independent and is suitable for a motivated patient with good dexterity. Weekly catheter changes and prophylactic antibiotics are not recommended. Nephrostomies are for upper tract obstruction, not bladder outflow obstruction. A sheath catheter collects urine that is voided but does nothing for retention.',
    },
    {
      id: 'q20',
      question: 'A surgical registrar plans a percutaneous suprapubic catheter in a 70-year-old man with an impassable stricture and painful retention. Which finding is the strongest reason to change to ultrasound-guided or open insertion?',
      options: [
        'A palpable, dull bladder reaching halfway to the umbilicus',
        'A serum creatinine of 160 micromol/L',
        'A previous lower midline laparotomy scar',
        'Age over 65 years',
        'A history of urethral stricture',
      ],
      correctAnswer: 2,
      explanation: 'Previous lower abdominal or pelvic surgery may leave bowel adherent between the abdominal wall and bladder, the main cause of serious bowel injury during blind suprapubic insertion; ultrasound guidance or an open approach is safer. A distended dull bladder is a prerequisite for safe insertion, not a contraindication. Mild renal impairment and older age do not change the technique, and a stricture is a common indication for suprapubic drainage.',
    },
    {
      id: 'q21',
      question: 'During male catheterisation with lidocaine gel instilled 4 minutes earlier, the catheter meets resistance at about 16 cm. There is no bleeding. The patient is tense and anxious. What is the most appropriate manoeuvre?',
      options: [
        'Withdraw and insert a coudé catheter with the tip pointing down',
        'Increase the force applied until the catheter passes',
        'Lower the penis towards the feet and ask him to breathe slowly or strain gently',
        'Inflate the balloon partly to dilate the sphincter',
        'Abandon the attempt and arrange a suprapubic catheter',
      ],
      correctAnswer: 2,
      explanation: 'Resistance at about 15–17 cm without bleeding is typically spasm of the external sphincter at the bulbomembranous junction. Lowering the penis helps the tip follow the subpubic curve, and slow breathing or gentle straining relaxes the sphincter; steady gentle pressure usually succeeds. Force causes false passages. A coudé tip points upward, not down. Inflating a balloon in the urethra is dangerous, and abandoning the procedure is premature.',
    },
    {
      id: 'q22',
      question: 'An audit on a surgical ward finds a high CAUTI rate. Which single intervention has the strongest evidence for reducing CAUTI?',
      options: [
        'Changing all catheters to silver alloy catheters',
        'Daily meatal cleaning with povidone-iodine',
        'Routine bladder irrigation with saline',
        'Antibiotic prophylaxis at catheter removal',
        'Daily review with reminders and nurse-led removal protocols',
      ],
      correctAnswer: 4,
      explanation: 'Duration of catheterisation is the strongest modifiable risk factor, so interventions that reduce catheter days (daily review, reminders, stop orders and nurse-led removal) are the most effective and carry strong recommendations. Antimicrobial catheters gave no clinically important benefit in the CATHETER trial. Antiseptic meatal care and routine bladder irrigation are not recommended, and antibiotic prophylaxis at removal promotes resistance and is not routine.',
    },
    {
      id: 'q23',
      question: 'A 76-year-old woman is admitted with new confusion and acute kidney injury. She has been incontinent of small amounts of urine for a week. Which examination finding should prompt immediate catheterisation as both diagnosis and treatment?',
      options: [
        'A tender, dull suprapubic mass that you cannot get below',
        'A soft, non-tender abdomen with normal bowel sounds',
        'Bilateral pitting ankle oedema',
        'Dry mucous membranes and reduced skin turgor',
        'A tender right iliac fossa with guarding',
      ],
      correctAnswer: 0,
      explanation: 'Small-volume dribbling incontinence, confusion and acute kidney injury in an older patient suggest chronic retention with overflow. A dull suprapubic mass arising from the pelvis is the bladder, and catheterisation both confirms the diagnosis and relieves obstruction; she then needs monitoring for post-obstructive diuresis. A soft abdomen excludes retention, oedema and dehydration point to other causes of kidney injury, and right iliac fossa guarding suggests a surgical abdomen.',
    },
    {
      id: 'q24',
      question: 'A 58-year-old man presents to a district hospital with painful acute retention and a hugely distended bladder. Two careful attempts at urethral catheterisation have failed. No urologist or coudé catheter is available, and transfer will take 6 hours. What is the safest interim measure?',
      options: [
        'Further attempts with progressively smaller catheters',
        'Suprapubic needle aspiration of the distended bladder, then referral',
        'Intravenous furosemide to empty the bladder',
        'Oral tamsulosin and wait for spontaneous voiding',
        'Blind dilatation of the urethra with metal sounds',
      ],
      correctAnswer: 1,
      explanation: 'With a clearly distended bladder, suprapubic needle aspiration (ideally ultrasound guided), or suprapubic catheterisation by a trained operator, relieves pain safely while referral is arranged. Repeated attempts and blind metal sounds in inexperienced hands create false passages and bleeding. Furosemide increases urine production and worsens the pain. An alpha-blocker may help a later trial without catheter but will not relieve established painful retention within hours.',
    },
    {
      id: 'q25',
      question: 'A house officer inserts a urethral catheter in a 66-year-old man for acute retention. Which of the following is the most important item to document in addition to the date, time and operator?',
      options: [
        'The colour of the drainage bag',
        'The patient’s blood group',
        'The brand of lubricant used',
        'The indication, catheter size, balloon volume, residual volume and planned review date',
        'The number of nurses present on the ward',
      ],
      correctAnswer: 3,
      explanation: 'Good documentation records why the catheter was inserted, its type and size, the balloon volume (needed for safe removal), the residual volume (needed to diagnose chronic retention and anticipate diuresis), any difficulty, foreskin reduction and when it will be reviewed or removed. The other items have no bearing on the patient’s safety or the next clinician’s decisions. A planned review date is the documentation step that most helps prevent forgotten catheters.',
    },
  ],
};

export default article;
