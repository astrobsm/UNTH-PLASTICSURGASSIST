import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: "Urethral Injuries and Urethral Strictures: Diagnosis, Emergency Care and Reconstruction",
  overview: `The urethra is a narrow tube of mucosa and spongy tissue, but when it is injured or scarred the consequences fill a surgical ward: acute retention in a man with a broken pelvis, a swollen black scrotum after a fall astride a bicycle, a false passage created by a hurried catheterisation, or a middle-aged man who has strained to pass urine for twenty years and now arrives with a distended bladder, infected urine and failing kidneys. Urethral injury and urethral stricture are two ends of one story. Most strictures in many parts of the world follow injury, infection or instrumentation, and the decisions made in the first hours after an injury largely determine whether the patient will later need a simple procedure, a complex reconstruction or a lifetime of catheters.

This lecture is written for medical students on the Surgery 2 posting, for house officers who are usually the first doctors to meet the patient with blood at the meatus, and for junior residents preparing for the WACS and NPMCN Part I examinations. It begins with the surgical anatomy of the male and female urethra, because the fascial planes explain the patterns of bruising and urinary extravasation, and the relationship of the membranous urethra to the pelvic floor and the pubic arch explains why pelvic fractures tear it. It then describes the mechanisms of injury, the classification systems (AAST grading, the Goldman anatomical classification and the simpler partial versus complete, anterior versus posterior scheme used by modern guidelines), clinical assessment and the interpretation of retrograde urethrography.

The emergency section sets out step-by-step management: when a single gentle attempt at urethral catheterisation is acceptable, when suprapubic drainage is mandatory, what primary realignment can and cannot achieve, and which associated injuries (bladder neck, rectum, vagina) demand immediate exploration. The second half of the lecture deals with urethral stricture disease: aetiology and pathology (spongiofibrosis), symptoms and complications, uroflowmetry and combined antegrade and retrograde imaging, and the full range of treatment, from dilatation and direct vision internal urethrotomy through excision and primary anastomosis, buccal mucosal graft and flap urethroplasty, to staged repairs and perineal urethrostomy. The delayed repair of pelvic fracture urethral injuries by the progressive perineal approach is described in detail.

The lecture closes with complications and their management, prognosis and follow-up, special groups (children, women and older men) and practical guidance for surgeons working where fluoroscopy, urethroscopes and reconstructive expertise are not always available. The aim is that the reader can recognise these injuries, avoid the classic errors that turn a partial tear into a complete one, plan safe drainage, and understand the reconstructive options well enough to counsel the patient and refer appropriately.`,
  learningObjectives: [
    "Describe the surgical anatomy of the male and female urethra, including its divisions, sphincter mechanisms, blood supply and the fascial planes that govern the spread of blood and urine.",
    "Explain the mechanisms of anterior and posterior urethral injury and classify injuries using the AAST and Goldman systems and the partial versus complete scheme used in current guidelines.",
    "Recognise the clinical features of urethral injury, and perform and interpret a retrograde urethrogram and a combined antegrade and retrograde study.",
    "Outline a safe step-by-step emergency management plan for pelvic fracture urethral injury, straddle injury, penetrating injury, penile fracture with urethral involvement and iatrogenic injury.",
    "Describe the aetiology, pathology, clinical features and complications of urethral stricture disease, with emphasis on patterns seen in Nigerian and West African practice.",
    "Compare the treatment options for anterior urethral strictures (dilatation, internal urethrotomy, anastomotic and substitution urethroplasty, staged repair) and select the appropriate option for a given stricture.",
    "Explain the principles and steps of delayed anastomotic urethroplasty for pelvic fracture urethral distraction defects, and the expected outcomes and complications.",
    "Adapt the assessment and management of urethral injury and stricture to children, women, older men and resource-limited settings.",
  ],
  sections: [
    {
      title: "Definitions, Scope and Burden",
      content: `A **urethral injury** is any disruption of the urethral wall, from a mucosal contusion to complete transection, caused by blunt, penetrating, iatrogenic or other trauma. A **urethral stricture** is a narrowing of the urethral lumen caused by scarring of the urethral epithelium and the underlying corpus spongiosum (**spongiofibrosis**). Strictly, the term stricture applies to the anterior (spongy) urethra, which is surrounded by spongiosum. Narrowing of the posterior urethra after pelvic fracture is not a true stricture but a **pelvic fracture urethral distraction defect** (or pelvic fracture urethral injury, PFUI): the two urethral ends have been pulled apart and the gap is filled with fibrous scar. Narrowing after prostate surgery or radiotherapy is called a **bladder neck contracture** or **vesicourethral anastomotic stenosis**.

This distinction matters because the treatments differ. A short anterior stricture may respond to internal urethrotomy; a distraction defect almost never does, and needs excision of the scar and anastomosis of healthy urethral ends.`,
      subsections: [
        {
          title: "Epidemiology of urethral injury",
          content: `- Urethral injury is predominantly a male condition, because the male urethra is long, fixed at the pelvic floor and exposed in the perineum and penis.
- Posterior urethral injury occurs in roughly 5–10% of men with pelvic fractures in most series; in women the figure is far lower, usually quoted at under 6%.
- The risk of PFUI rises with unstable fracture patterns: bilateral pubic rami fractures (the "straddle" or "butterfly" fracture), symphysis pubis diastasis, and combined anterior and posterior ring disruption.
- Bladder rupture coexists with PFUI in roughly one in ten to one in five patients.
- Anterior urethral injuries follow straddle falls, kicks to the perineum, penile fracture, gunshot and stab wounds, animal bites and, very commonly, instrumentation.
- Iatrogenic injury from catheterisation, cystoscopy and transurethral surgery is probably the commonest cause of urethral trauma in hospital practice, and is largely preventable.
- In Nigeria, road traffic crashes (including motorcycle crashes), falls from height, industrial accidents and assault produce most pelvic fractures and therefore most PFUIs, and gunshot injuries contribute to penetrating trauma in some regions.`,
        },
        {
          title: "Epidemiology of urethral stricture",
          content: `- Stricture disease is common, mainly affects men, and increases with age; it is a frequent cause of acute and chronic retention in men under 50.
- In high-income countries most anterior strictures are idiopathic or iatrogenic (catheters, transurethral surgery), followed by trauma and lichen sclerosus; gonococcal strictures are now uncommon.
- In sub-Saharan Africa, including Nigeria, published hospital series over several decades have reported post-inflammatory strictures (mainly after untreated or poorly treated gonococcal urethritis) as a major cause, with traumatic and iatrogenic strictures becoming relatively more frequent as sexually transmitted infections are treated earlier and road trauma and instrumentation increase.
- Many patients in our setting present late, after years of symptoms, repeated dilatations or long-term catheters, with long, dense or multiple strictures, fistulae and upper tract damage.
- Stricture recurrence after poorly chosen treatment is common, so the burden is measured not only in new cases but in repeated procedures and lost working days.`,
        },
      ],
    },
    {
      title: "Surgical Anatomy of the Urethra",
      content: `The **male urethra** is about 18–20 cm long and runs from the internal urethral orifice at the bladder neck to the external meatus at the tip of the glans. It is conventionally divided into posterior and anterior parts by the perineal membrane (the inferior fascia of the so-called urogenital diaphragm).

| Segment | Approximate length | Relations and features | Typical injury |
|---|---|---|---|
| Bladder neck and prostatic urethra | 3–4 cm | Within prostate; verumontanum with ejaculatory ducts; bladder neck (internal) sphincter | Bladder neck tears in children; post-prostatectomy contracture |
| Membranous urethra | 1.5–2 cm | Passes through pelvic floor, surrounded by the external (rhabdosphincter) urethral sphincter; thinnest and least distensible part | Pelvic fracture distraction injury |
| Bulbar urethra | About 4–5 cm | Within the bulb of the corpus spongiosum, covered by bulbospongiosus; lies against the inferior pubic arch | Straddle injury; idiopathic and inflammatory strictures |
| Penile (pendulous) urethra | About 6 cm | Within spongiosum on the ventral surface of the corpora cavernosa | Penile fracture, catheter injury, lichen sclerosus |
| Fossa navicularis and meatus | 1–2 cm | Dilated terminal segment within the glans; meatus is the narrowest point of the normal urethra | Meatal stenosis, lichen sclerosus, post-instrumentation |

The **posterior urethra** comprises the prostatic and membranous segments; the **anterior urethra** comprises the bulbar and penile segments, the fossa navicularis and the meatus. The anterior urethra is surrounded throughout by corpus spongiosum; the posterior urethra is not.`,
      subsections: [
        {
          title: "Sphincters and continence",
          content: `- The **bladder neck (proximal) sphincter** is smooth muscle under sympathetic control; it closes during ejaculation to prevent retrograde flow and contributes to passive continence.
- The **external (distal) sphincter** is a horseshoe of striated muscle around the membranous urethra, supplied by the pudendal nerve, with an intrinsic smooth muscle component.
- After a PFUI, the external sphincter is usually damaged or replaced by scar, so **continence after urethroplasty depends on an intact bladder neck**. A bladder neck that is open on preoperative cystography is a warning that the patient may be incontinent once the distraction defect is repaired.
- Prior prostatectomy plus pelvic fracture, or a bladder neck injury, therefore carries a high risk of incontinence.`,
        },
        {
          title: "Fascial planes and extravasation",
          content: `Two fascial layers determine where blood and urine go after anterior urethral injury:

- **Buck's fascia** (deep fascia of the penis) encloses the corpora cavernosa and the corpus spongiosum. If the urethral tear is contained within Buck's fascia, the swelling is confined to the shaft of the penis, producing a uniform **sleeve-like** swelling.
- **Colles' fascia** (superficial perineal fascia) is attached posteriorly to the posterior border of the perineal membrane, laterally to the ischiopubic rami, and is continuous with the dartos of the scrotum and penis and with Scarpa's fascia of the anterior abdominal wall. Scarpa's fascia is attached to the fascia lata just below the inguinal ligament.
- If Buck's fascia is breached, blood and urine spread deep to Colles' fascia into the scrotum, the perineum in a **butterfly** distribution, the penis, and up the anterior abdominal wall deep to Scarpa's fascia, but **not into the thighs** and not backwards into the ischiorectal fossa.
- Posterior urethral injury above the perineal membrane causes extravasation into the extraperitoneal pelvic space around the bladder and prostate; there is usually no perineal butterfly bruise unless the perineal membrane is also torn.`,
        },
        {
          title: "Blood supply and nerves",
          content: `- The urethra and spongiosum are supplied by branches of the **internal pudendal artery**: the bulbar arteries proximally and, distally, retrograde flow from the dorsal penile arteries through the glans.
- This dual supply allows the bulbar urethra to be transected and mobilised during anastomotic urethroplasty, living on retrograde flow from the glans. If the dorsal arteries have been damaged (for example by the original pelvic injury or previous hypospadias surgery), the distal urethra may become ischaemic after mobilisation.
- The **cavernous nerves** run posterolateral to the prostate and membranous urethra and are easily damaged in pelvic fracture, which explains the high rate of erectile dysfunction after PFUI.
- The **pudendal nerve** supplies the external sphincter and penile sensation through the dorsal nerve of the penis.`,
        },
        {
          title: "The female urethra",
          content: `- About 4 cm long, embedded in the anterior vaginal wall, with its striated sphincter mainly in the middle third.
- It is short, mobile and not tethered to the pubis in the way the male membranous urethra is, so it is rarely injured by pelvic fracture.
- When it is injured, the tear is usually a longitudinal laceration or avulsion at the bladder neck associated with a vaginal laceration, and the risk of urethrovaginal fistula and incontinence is high.
- Female urethral stricture is uncommon; causes include instrumentation, prolonged obstructed labour, previous surgery for fistula or diverticulum, and radiotherapy.`,
        },
      ],
    },
    {
      title: "Mechanisms and Classification of Urethral Injury",
      content: `The mechanism predicts the site and pattern of injury, so always obtain a precise history of how the injury happened.

Several classifications exist. For examinations you should know the **AAST urethral injury scale** and the **Goldman classification**. In clinical practice, current guidelines (AUA and EAU) prefer a simple description that directly guides management: **anterior or posterior**, **partial or complete**, with associated injuries recorded.`,
      subsections: [
        {
          title: "Pelvic fracture urethral injury",
          content: `- Caused by high-energy blunt trauma: road traffic crashes, crush injuries, falls from height.
- When the pelvic ring is disrupted, the prostate (fixed to the pubis by the puboprostatic ligaments) and the membranous urethra (fixed to the pelvic floor and perineal membrane) move in different directions. The urethra is stretched and torn by shearing forces.
- Classical teaching placed the tear at the prostatomembranous junction. Later operative, imaging and cadaveric work suggests that in adults the disruption is often at or just below the membranous urethra, near the **bulbomembranous junction**, so part of the sphincter mechanism may survive. Even so, continence after repair depends mainly on a competent bladder neck, and the exact level varies from patient to patient.
- In children, whose prostate is small and whose pelvis is more elastic, the injury more often extends into the prostatic urethra or bladder neck.
- The prostate and bladder are lifted upwards by the pelvic haematoma, producing the classical **high-riding prostate**; the gap between the urethral ends fills with haematoma that organises into dense fibrous scar over the next weeks.
- Associated injuries are common and often dominate the early picture: pelvic haemorrhage, bladder rupture, rectal injury, head, chest and abdominal injuries, and long-bone fractures.`,
        },
        {
          title: "Straddle and other blunt anterior injury",
          content: `- A fall astride a hard object (bicycle crossbar, motorcycle tank, wall, beam, open manhole edge) or a kick to the perineum crushes the **bulbar urethra** against the inferior border of the pubic symphysis.
- The result ranges from contusion to complete transection. Because the spongiosum is crushed, there is often a short segment of spongiofibrosis later, even when the acute injury seemed minor; a stricture may present months or years after a forgotten childhood fall.
- **Penile fracture** is rupture of the tunica albuginea of the erect penis during vigorous intercourse or forceful bending. The urethra is involved in a minority of cases (commonly quoted at around 10–20%), more often when both corpora are torn; blood at the meatus or haematuria should prompt evaluation of the urethra.`,
        },
        {
          title: "Penetrating, iatrogenic and other injuries",
          content: `- **Penetrating injury**: gunshot, stab wounds, impalement and animal bites. Gunshot injuries cause blast damage to surrounding tissue, so the injured segment is often longer than it first appears.
- **Iatrogenic injury**: inflation of a Foley balloon in the bulbar or prostatic urethra, false passage from forceful catheter or sound insertion, traumatic removal of a catheter with the balloon still inflated, injury during transurethral resection, and pressure necrosis from large or long-standing catheters, especially in patients who are sedated, diabetic or in intensive care.
- **Constriction injuries**: rings, strings or clamps placed around the penis, sometimes in children or patients with cognitive impairment, can cause ischaemic necrosis or fistula.
- **Ritual and traditional practices**: traditional circumcision complications can injure the meatus or glans, and harmful practices involving foreign bodies or caustic substances are occasionally encountered.
- **Chemical and thermal**: instillation of irritants or hot fluids into the urethra.`,
        },
        {
          title: "AAST urethral injury scale",
          content: `The American Association for the Surgery of Trauma scale (Moore and colleagues, 1992) is based on urethrographic findings:

| Grade | Description | Urethrographic findings |
|---|---|---|
| I | Contusion | Blood at meatus; urethrogram normal |
| II | Stretch injury | Elongation of urethra without extravasation |
| III | Partial disruption | Extravasation at the injury site, with contrast reaching the bladder |
| IV | Complete disruption | Extravasation at the injury site without bladder filling; separation under 2 cm |
| V | Complete disruption | Complete transection with 2 cm or more of separation, or extension into the prostate or vagina |`,
        },
        {
          title: "Goldman anatomical classification",
          content: `Goldman and colleagues (1997) proposed a unified anatomical and mechanical classification for blunt injury:

| Type | Description |
|---|---|
| I | Posterior urethra stretched by pelvic haematoma but intact |
| II | Disruption of the prostatomembranous urethra above an intact perineal membrane |
| III | Partial or complete combined anterior and posterior injury with disruption of the perineal membrane |
| IV | Bladder neck injury extending into the urethra |
| IVa | Injury of the bladder base with periurethral extravasation that mimics a type IV injury |
| V | Partial or complete pure anterior urethral injury |

Type III is the commonest pelvic fracture pattern. Type IV matters because bladder neck injuries threaten continence and require early open repair.`,
        },
        {
          title: "The practical scheme",
          content: `| Feature | Partial injury | Complete injury |
|---|---|---|
| Retrograde urethrogram | Extravasation with some contrast entering the bladder | Extravasation with no contrast entering the bladder |
| Likely course | May heal with drainage, sometimes without stricture | Almost always forms a stricture or distraction defect |
| Initial drainage | Suprapubic catheter or a single gentle urethral catheter attempt | Suprapubic catheter (with or without realignment) |
| Later need for surgery | Some patients | Most patients |

The remaining descriptors that change management are the **site** (anterior or posterior), the **mechanism** (blunt or penetrating), and **associated injuries** of the bladder neck, rectum or vagina.`,
        },
      ],
    },
    {
      title: "Clinical Assessment",
      content: `All trauma patients are assessed and resuscitated by ATLS principles; urethral injury is never immediately life-threatening, but the pelvic fracture that causes it may be. The urological assessment begins in the secondary survey, before anyone inserts a catheter.`,
      subsections: [
        {
          title: "Symptoms and signs",
          content: `- **Blood at the external meatus** is the most important sign. It is present in a large majority of patients with urethral injury, and its absence does not exclude injury. Its degree does not correlate with severity.
- **Inability to void** with a palpable, distended bladder in a conscious patient.
- **Haematuria** on the first voided urine, if the patient can void.
- **Perineal, scrotal or penile haematoma**: a butterfly perineal bruise or scrotal swelling suggests anterior injury with Buck's fascia breached; a sleeve-like penile swelling suggests injury contained within Buck's fascia.
- **High-riding or impalpable prostate** on rectal examination suggests posterior disruption, but it is an unreliable sign in the acute setting because pelvic haematoma obscures the prostate, and it is meaningless in young boys.
- **Blood on the examining finger** or a palpable defect on rectal examination indicates rectal injury, which changes management urgently.
- **Vaginal bleeding or laceration** in a woman with a pelvic fracture suggests urethral or bladder neck injury; vaginal examination (under anaesthesia if necessary) is mandatory.
- **Difficulty or failure to pass a catheter** that someone has already attempted, or a catheter that drains only blood.`,
        },
        {
          title: "Patterns of swelling and extravasation",
          content: `| Site of injury | Fascial compartment | Distribution of bruising and extravasation |
|---|---|---|
| Penile urethra, Buck's fascia intact | Within Buck's fascia | Sleeve-like swelling of the penile shaft only |
| Bulbar or penile urethra, Buck's fascia breached | Deep to Colles' fascia | Scrotum, perineum (butterfly), penis, lower anterior abdominal wall; spares thighs |
| Posterior urethra, perineal membrane intact | Extraperitoneal pelvis | Suprapubic fullness, pelvic haematoma; no perineal bruising |
| Posterior with perineal membrane torn (Goldman III) | Pelvis and perineum | Pelvic haematoma plus perineal and scrotal extravasation |

Untreated urinary extravasation deep to Colles' fascia becomes infected and can progress to necrotising soft tissue infection of the perineum and abdominal wall; prompt drainage of urine and of any collection prevents this.`,
        },
        {
          title: "When to suspect injury without obvious signs",
          content: `- Any pelvic fracture involving the anterior ring, especially bilateral rami fractures or symphyseal diastasis.
- Penile fracture with blood at the meatus, haematuria or inability to void.
- Penetrating wounds near the penis, perineum or pelvis.
- Retention after catheter removal, or new haematuria or pain after a difficult catheterisation.
- The unconscious patient with a pelvic fracture: inspect the meatus and perineum before catheterisation, and if in doubt perform a urethrogram first.`,
        },
      ],
    },
    {
      title: "Investigations and Their Interpretation",
      content: `The investigation of choice for suspected urethral injury is **retrograde urethrography (RUG)**. It should be done before catheterisation whenever there is blood at the meatus or other signs of injury, provided the patient is stable enough. In the unstable patient, the urethrogram can wait; a suprapubic catheter or a single gentle urethral attempt by an experienced clinician may be needed first.`,
      subsections: [
        {
          title: "Retrograde urethrogram technique",
          content: `1. Position the patient in a 30–45 degree oblique position, with the lower thigh flexed and the penis stretched laterally over it, so that the bulbar urethra is shown in profile. In the injured patient, tilt the X-ray tube rather than turning the patient if the pelvis is unstable.
2. Take a plain film first to identify fractures and foreign bodies.
3. Insert a small Foley catheter (12–14 Fr) a short distance into the fossa navicularis and inflate the balloon with 1–2 mL of water to seal the meatus; alternatively use a penile clamp or a cone-tipped syringe.
4. Inject 20–30 mL of water-soluble contrast slowly under fluoroscopy, or take a film during the last 10 mL of injection.
5. Look for extravasation, its site, and whether contrast enters the bladder.
6. If no fluoroscopy is available, a single plain film taken during injection, or a bedside portable film, still gives useful information.`,
        },
        {
          title: "Reading the urethrogram",
          content: `- **Normal**: smooth, continuous urethra; a narrow membranous segment (normal) and contrast in the bladder.
- **Elongated but intact posterior urethra** with no extravasation: stretch injury (AAST II, Goldman I).
- **Extravasation with contrast in the bladder**: partial disruption.
- **Extravasation with no contrast in the bladder**: complete disruption, or occasionally sphincter spasm; interpret in context.
- **Extravasation confined above the perineal membrane** (into the pelvis): Goldman II; **extravasation also into the perineum**: Goldman III.
- **Extravasation in the bulbar region into the perineum** with an intact posterior urethra: anterior injury.
- In strictures, the RUG shows the site, length and calibre of the narrowing; the length is often underestimated if the urethra is not stretched, and the proximal extent of a tight stricture may not be seen.`,
        },
        {
          title: "Other imaging and endoscopy",
          content: `| Investigation | Main use | Comment |
|---|---|---|
| CT of abdomen and pelvis | Assessment of pelvic fracture, bladder and other injuries | Not reliable for diagnosing urethral injury; CT cystography diagnoses bladder rupture |
| Cystography (conventional or CT) | Coexisting bladder rupture | Use the suprapubic catheter or a urethral catheter once the urethra is shown to be intact |
| Flexible urethroscopy | Acute evaluation in selected injuries, penile fracture, women; realignment | Requires expertise; avoid excessive irrigation in acute trauma |
| Combined antegrade and retrograde study | Delayed evaluation of distraction defects before urethroplasty | Contrast via suprapubic tract and urethra at the same time, with the patient trying to void, shows the gap and bladder neck |
| MRI of the pelvis | Complex distraction defects, malalignment, fistula, previous failed repair | Shows gap length and prostatic displacement in detail |
| Ultrasound (sonourethrography) | Stricture length and depth of spongiofibrosis | Operator-dependent; useful adjunct for anterior strictures |
| Uroflowmetry and post-void residual | Stricture diagnosis and follow-up | Needs at least 150 mL voided for interpretation |`,
        },
        {
          title: "Uroflowmetry and stricture investigation",
          content: `- A stricture produces a reduced maximum flow rate with a **flattened, plateau or box-shaped curve** that rises quickly to a low maximum and stays there; prostatic obstruction tends to produce a low, prolonged curve that is more rounded.
- A maximum flow below about 10 mL/s with a plateau curve in a young man strongly suggests a stricture; a normal curve almost excludes a significant one.
- Uroflowmetry is the simplest tool for follow-up after urethrotomy or urethroplasty: a falling maximum flow often precedes symptoms of recurrence.
- Urine microscopy and culture, serum creatinine and electrolytes, and ultrasound of the kidneys and bladder (residual urine, hydronephrosis, stones, diverticulum) complete the assessment of a patient with stricture.
- Urethroscopy (flexible cystoscopy) shows the stricture directly, assesses the mucosa for lichen sclerosus or malignancy, and confirms recurrence when flow falls.`,
        },
      ],
    },
    {
      title: "Emergency Management of Posterior Urethral Injury",
      content: `The priorities are, in order: **resuscitation and control of pelvic haemorrhage**, **identification of associated injuries**, **safe bladder drainage**, and only then a plan for the urethra. The urethra can always be reconstructed later; a patient who bleeds to death or develops pelvic sepsis cannot.`,
      subsections: [
        {
          title: "Step-by-step emergency algorithm",
          content: `1. Resuscitate by ATLS principles; apply a pelvic binder for an unstable pelvic ring and coordinate with orthopaedics and interventional radiology or the theatre for haemorrhage control.
2. Look at the meatus, perineum and scrotum, and perform a rectal (and in women a vaginal) examination before any catheter is passed.
3. If there is no sign of urethral injury, pass a urethral catheter gently.
4. If there are signs of injury and the patient is stable, perform a retrograde urethrogram.
5. If the urethrogram shows a partial injury, or no urethrogram is possible, a single gentle attempt at urethral catheterisation by the most experienced person available is acceptable in many guidelines. If the catheter does not pass easily, stop.
6. If the catheter fails, or the injury is complete, establish **suprapubic drainage**: percutaneous (ultrasound-guided where possible, and only with a palpable or ultrasound-confirmed full bladder) or open.
7. If laparotomy is being performed for other injuries, place a suprapubic catheter under vision through the dome of the bladder and inspect the bladder and bladder neck.
8. Consider primary realignment in a stable patient when the expertise and equipment exist (see below).
9. Explore immediately if there is a bladder neck injury, rectal injury or an open pelvic fracture communicating with the urethra.
10. Plan delayed urethroplasty for any distraction defect after at least three months of suprapubic drainage.`,
        },
        {
          title: "Suprapubic catheterisation",
          content: `- The safest initial treatment for complete posterior injuries, and for any injury where urethral catheterisation fails.
- A **percutaneous** trocar suprapubic catheter needs a full bladder and should not be inserted blindly when the bladder is impalpable, when the patient has lower midline scars, or when a pelvic haematoma has displaced the bladder; ultrasound guidance reduces the risk of bowel injury.
- An **open** suprapubic cystostomy places the catheter high in the bladder dome, away from the pelvic haematoma. Do not explore the retropubic haematoma, which may restart pelvic bleeding and introduce infection.
- Place the tube in the midline and well above the symphysis, so it does not interfere with later orthopaedic fixation or perineal surgery; tell the orthopaedic team where it is.
- Use a catheter of adequate size (for example 16–20 Fr) that can be changed regularly; the patient will live with it for at least three months.`,
        },
        {
          title: "Primary realignment",
          content: `**Primary realignment** means passing a urethral catheter across the disruption so that the two urethral ends are aligned, leaving the catheter for several weeks. It can be done endoscopically (flexible cystoscopes passed antegrade through the suprapubic tract and retrograde through the urethra, meeting at the injury, with a guidewire passed across) or, less commonly now, openly with interlocking sounds.

- It may convert some complete injuries into ones that heal with no stricture, or with a short stricture that is easier to treat.
- Evidence from observational series and meta-analyses is inconsistent: some show lower stricture rates, others show no difference, and many patients still need later urethroplasty. Earlier worries that realignment increases erectile dysfunction and incontinence have not been confirmed in modern endoscopic series.
- The AUA urotrauma guideline states that primary realignment **may** be performed in haemodynamically stable patients and that **prolonged** attempts at endoscopic realignment should be avoided. The EAU guidance broadly agrees, although the wording and strength of its recommendation have changed between editions, so check the current version.
- The urethral catheter left after realignment is usually kept for several weeks (often quoted at about three to six weeks), followed by a pericatheter or voiding study; close follow-up is needed because a stricture may still form and should then be treated by urethroplasty rather than repeated urethrotomy.
- Realignment should never delay haemorrhage control, and should be done only by surgeons with the equipment and experience.
- It is not a substitute for suprapubic drainage when it fails.`,
        },
        {
          title: "Immediate open repair and its dangers",
          content: `**Immediate open urethroplasty** (formal anastomosis within the first days) through the pelvic haematoma is **not recommended** for routine PFUI. The tissues are bruised and oedematous, the extent of devitalised urethra cannot be judged, the haematoma bleeds when disturbed, and historical series showed higher rates of impotence, incontinence and failure than delayed repair.

Indications for **immediate exploration** are:
- Bladder neck injury (threatens continence and needs primary repair).
- Rectal injury (needs diversion or repair and drainage, with urinary diversion).
- Open pelvic fracture communicating with the urethra.
- Associated injuries requiring laparotomy, at which a suprapubic catheter is placed and the bladder repaired.
- Female urethral injury (see special groups).`,
        },
        {
          title: "Coexisting bladder injury",
          content: `- Bladder rupture accompanies PFUI in roughly 10–20% of patients, so the bladder must be imaged once drainage is secured: CT cystography or conventional cystography through the suprapubic tube, or through a urethral catheter only after the urethra has been shown to be intact.
- **Extraperitoneal rupture** is usually managed by catheter drainage alone for about two weeks, followed by cystography before removal. Open repair is preferred when the bladder neck is involved, when bone fragments project into the bladder, when there is coexisting rectal or vaginal injury, or when the pelvis is being opened for internal fixation.
- **Intraperitoneal rupture** (contrast outlining bowel loops) needs laparotomy and repair in two layers, because urine leaks into the peritoneum and will not seal with drainage alone.
- A filling cystogram alone may miss a small leak: take a post-drainage film, or use CT cystography with adequate bladder distension.`,
        },
        {
          title: "Antibiotics and other early care",
          content: `- Give antibiotics as indicated by the associated injuries and local trauma protocols; open fractures and rectal injury need broad-spectrum cover. There is no universal regimen specific to urethral injury.
- Record the time of injury, findings, urethrogram result and drainage method clearly; these details are crucial for the later reconstructive surgeon.
- Counsel the patient and family early: explain that a stricture is likely, that a second operation is usually needed, and that erectile dysfunction may occur from the injury itself.
- Keep the suprapubic tube secure and change it at the recommended interval; teach catheter care before discharge.`,
        },
      ],
    },
    {
      title: "Management of Anterior Urethral Injuries",
      content: `Anterior injuries are managed according to the mechanism (blunt or penetrating), whether the disruption is partial or complete, and the presence of extravasation or infection.`,
      subsections: [
        {
          title: "Blunt anterior injury and straddle injury",
          content: `- **Contusion or partial tear**: urinary diversion with a urethral catheter (if one passes easily) or a suprapubic catheter for about two to three weeks, followed by a voiding urethrogram around the catheter or after removal.
- **Complete tear**: suprapubic drainage. Immediate repair of blunt straddle injuries is generally avoided because the crushed spongiosum is difficult to assess; a later stricture is managed by excision and primary anastomosis once the tissues have settled (usually after around three months).
- Drain any infected haematoma or urinoma and debride necrotic tissue promptly.
- Warn the patient that a stricture may develop weeks or months later, and arrange uroflowmetry at follow-up.`,
        },
        {
          title: "Penetrating anterior injury",
          content: `- In a stable patient, **immediate surgical exploration and repair** is recommended (AUA urotrauma guideline).
- Debride the wound and the urethral edges minimally; spatulate the ends and perform a tension-free anastomosis over a catheter with fine absorbable sutures.
- Short defects (up to about 2–3 cm in the bulbar urethra) can usually be bridged by mobilisation and anastomosis. Longer defects, and gunshot injuries with extensive tissue loss, should not be closed under tension; marsupialise the urethral ends or divert with a suprapubic catheter, and reconstruct later with grafts or flaps.
- Do not use free grafts or flaps in a contaminated acute wound.
- Animal bites are heavily contaminated; debride, give antibiotics including cover for oral flora, and consider rabies and tetanus prophylaxis.`,
        },
        {
          title: "Penile fracture with urethral injury",
          content: `- Penile fracture is a surgical emergency; early exploration (usually through a subcoronal degloving or a direct incision) and repair of the tunica albuginea gives the best erectile outcome.
- Evaluate the urethra before or during surgery: retrograde urethrography or flexible urethroscopy preoperatively, or intraoperative inspection and urethroscopy.
- A partial or complete urethral tear is repaired primarily at the same operation over a catheter, which is left for two to three weeks.`,
        },
        {
          title: "Iatrogenic injury and false passage",
          content: `- **Balloon inflated in the urethra**: the patient complains of severe pain on inflation, little or no urine drains and blood appears at the meatus. Deflate immediately, remove the catheter, and if the patient needs drainage either pass a catheter under endoscopic or guidewire control or insert a suprapubic catheter.
- **False passage**: usually in the bulbar urethra or prostatic urethra from forceful insertion of a catheter or sound. Stop repeated blind attempts. A urethral catheter placed over a guidewire under cystoscopic vision, or suprapubic drainage, allows the false passage to heal.
- **Prevention**: lubricate generously with anaesthetic gel and allow time for it to work; stretch the penis upwards; do not force; advance the catheter to its hilt and see urine before inflating the balloon; never pull out a catheter without confirming the balloon is deflated.
- Junior doctors should not make repeated attempts with progressively stiffer catheters; call for senior help early.`,
        },
      ],
    },
    {
      title: "Urethral Stricture Disease: Aetiology and Pathology",
      content: `A stricture results from injury to the urethral epithelium and spongiosum. When the epithelium is damaged, urine leaks into the spongiosum, provoking inflammation and fibrosis. The fibrous tissue contracts, narrowing the lumen; the narrowing causes turbulent, high-pressure flow, which may further damage the epithelium proximal to the stricture. Over time the fibrosis can extend through the full thickness of the spongiosum and into the surrounding tissues.`,
      subsections: [
        {
          title: "Causes of urethral stricture",
          content: `| Group | Examples | Typical site |
|---|---|---|
| Inflammatory and infective | Gonococcal and non-gonococcal urethritis, tuberculosis, schistosomiasis (rare), lichen sclerosus (balanitis xerotica obliterans) | Bulbar and penile (infective); meatus and penile urethra (lichen sclerosus) |
| Traumatic | Straddle injury, penile fracture, penetrating trauma | Bulbar |
| Pelvic fracture distraction defect | Road traffic crash, crush, fall | Membranous (bulbomembranous junction) |
| Iatrogenic | Urethral catheterisation, cystoscopy, transurethral resection, radical prostatectomy, radiotherapy, hypospadias repair | Meatus, penoscrotal junction, bulbar, bladder neck |
| Idiopathic | No identifiable cause; possibly unrecognised childhood perineal trauma | Bulbar |
| Congenital | Congenital meatal stenosis, Cobb's collar, posterior urethral valves (not a true stricture) | Meatus, bulbomembranous |
| Malignant | Urethral carcinoma (rare), carcinoma of the penis | Any |

In older African series, gonococcal infection was the dominant cause and produced long, multiple and dense strictures of the bulbar and penile urethra, often with periurethral abscesses and fistulae. Inflammatory strictures still form a substantial share of strictures seen in many Nigerian centres.`,
        },
        {
          title: "Lichen sclerosus",
          content: `- A chronic inflammatory skin disease of unknown cause that affects the foreskin, glans and meatus, and can extend along the urethra to produce long **panurethral** strictures.
- The meatus appears white, scarred and pinhole; the foreskin may be phimotic.
- Genital skin affected by lichen sclerosus should **not** be used for urethral reconstruction because the disease recurs in it; **oral mucosa** is the substitute of choice.
- Circumcision, topical potent steroids for early disease, and biopsy of suspicious areas (because of a small association with squamous cell carcinoma) are part of management.`,
        },
        {
          title: "Catheter-related and post-surgical strictures",
          content: `- Large-bore catheters, prolonged catheterisation, traumatic insertion, traction on the catheter and poorly secured catheters all promote strictures, classically at the penoscrotal junction and the meatus.
- After transurethral resection of the prostate, strictures typically affect the meatus, the bulbar urethra and the bladder neck.
- After radical prostatectomy, the vesicourethral anastomosis may narrow; after radiotherapy, the stricture is often long and the tissues poorly vascularised.
- Prevention: use the smallest catheter that drains adequately (12–14 Fr for clear urine in adults), secure it to the thigh or abdomen, remove it as early as possible, and use generous lubrication.`,
        },
      ],
    },
    {
      title: "Clinical Features and Complications of Stricture",
      content: `Stricture disease is usually insidious. Symptoms appear only when the lumen is narrowed substantially, because the bladder compensates by hypertrophy.`,
      subsections: [
        {
          title: "Symptoms and signs",
          content: `- **Voiding symptoms**: poor, thin or spraying stream, straining, hesitancy, prolonged micturition, intermittency, terminal and post-micturition dribbling, a sensation of incomplete emptying.
- **Storage symptoms**: frequency, urgency, nocturia, from bladder irritation and infection.
- **Urinary tract infection**, prostatitis and **epididymo-orchitis**, which in a young man should always prompt a search for an underlying stricture.
- **Acute retention**, sometimes after alcohol or a cold, or **chronic retention** with overflow incontinence.
- **Haematuria** and **bloody urethral discharge** (consider malignancy).
- A palpable indurated urethra on examination of the penis and perineum; a periurethral abscess; urethrocutaneous fistulae.
- In neglected cases, a **watering-can perineum**: multiple perineal and scrotal fistulae through which urine dribbles, following repeated periurethral abscesses.`,
        },
        {
          title: "Complications of untreated stricture",
          content: `| System | Complication |
|---|---|
| Urethra | Proximal dilatation, diverticulum, periurethral abscess, fistula (watering-can perineum), false passages from instrumentation, rarely squamous cell carcinoma |
| Bladder | Trabeculation, diverticula, stones, chronic retention, detrusor failure, infection |
| Upper tracts | Vesicoureteric reflux, hydroureteronephrosis, pyelonephritis, obstructive uropathy and chronic kidney disease |
| Genital tract | Prostatitis, epididymo-orchitis, infertility from obstruction and infection |
| Systemic | Urosepsis, renal failure, anaemia |
| Straining effects | Inguinal hernia, haemorrhoids, rectal prolapse |

Always examine the abdomen for a palpable bladder, check renal function and image the kidneys in any patient presenting with a long history.`,
        },
        {
          title: "Differential diagnosis",
          content: `| Condition | Distinguishing features |
|---|---|
| Benign prostatic obstruction | Older men; enlarged prostate on rectal examination; flow curve prolonged rather than plateau; normal urethrogram |
| Bladder neck dysfunction or stenosis | Young men with obstructive symptoms, normal urethra; videourodynamics or post-prostatectomy history |
| Detrusor underactivity | Diabetes, neurological disease; low pressure on urodynamics; no anatomical narrowing |
| Meatal stenosis | Narrow meatus visible on inspection; spraying stream; may coexist with lichen sclerosus |
| Posterior urethral valves | Boys, often antenatal hydronephrosis; diagnosed on voiding cystourethrogram |
| Urethral calculus | Sudden onset, pain, palpable stone; stone visible on plain film |
| Urethral carcinoma | Bloody discharge, palpable mass, fistula, a stricture that bleeds or recurs rapidly; biopsy |`,
        },
      ],
    },
    {
      title: "Treatment of Anterior Urethral Stricture",
      content: `The choice of treatment depends on the **site**, **length**, **number**, **density of spongiofibrosis**, **cause** (especially lichen sclerosus), **previous treatment**, the patient's fitness and wishes, and the expertise available. The key principle in modern practice is that **urethroplasty** offers the best chance of a durable cure for most strictures, and that repeated endoscopic treatment of a recurrent stricture makes later reconstruction more difficult.`,
      subsections: [
        {
          title: "Emergency relief of retention",
          content: `- A man with a known stricture in acute retention should not have repeated blind catheterisation attempts.
- A small catheter (12 Fr or a coudé catheter) may pass a moderately narrow stricture; a guidewire passed under flexible cystoscopic vision allows a catheter to be railroaded across a tight one.
- Otherwise, insert a **suprapubic catheter**, which also rests the urethra before definitive treatment and allows antegrade imaging later.
- Treat infection before elective surgery; a sterile urine is needed before any urethral instrumentation.`,
        },
        {
          title: "Urethral dilatation",
          content: `- Gradual stretching of the stricture with sounds, filiforms and followers, or balloon dilators.
- It does not cure the scar; it disrupts it, and the stricture usually recurs. Its role is palliative, for patients unfit for or unwilling to have urethroplasty, or as a temporary measure.
- Dilatation must be gentle; forceful dilatation creates false passages, bleeding and infection, and lengthens the stricture.
- Some patients maintain patency with regular **clean intermittent self-dilatation** with soft catheters; it is a reasonable choice for selected patients but requires lifelong commitment, and stopping it usually leads to recurrence.`,
        },
        {
          title: "Direct vision internal urethrotomy",
          content: `- The stricture is incised under vision with a cold knife urethrotome (classically the Sachse instrument), usually at the 12 o'clock position, over a guidewire, followed by a catheter for a few days.
- Best results are in **short (under about 1.5–2 cm), single, bulbar strictures** that have not been treated before, with minimal spongiofibrosis.
- Success falls sharply for long strictures, penile strictures, dense fibrosis, and after each repeated procedure; a second urethrotomy after early recurrence rarely provides lasting cure.
- For a short (under 2 cm) bulbar stricture the AUA stricture guideline allows dilatation, urethrotomy or urethroplasty as first treatment; urethroplasty has the higher chance of permanent cure, while endoscopic treatment is quicker and avoids an open operation.
- The AUA stricture guideline advises that surgeons should offer urethroplasty, rather than repeated endoscopic treatment, to men with recurrent anterior strictures after failed dilatation or urethrotomy.
- Laser urethrotomy has not been shown to give better long-term results than cold knife urethrotomy.
- Permanent urethral stents were once used for recurrent bulbar strictures but have largely been abandoned because of migration, encrustation, tissue ingrowth and recurrence, which make later urethroplasty more difficult.
- Complications include bleeding, extravasation, infection, erectile dysfunction from deep incision into the corpora, and recurrence.`,
        },
        {
          title: "Excision and primary anastomosis",
          content: `- The gold standard for **short bulbar strictures** (typically up to about 2 cm, and sometimes longer in the proximal bulb).
- Through a perineal incision, the bulbar urethra is mobilised, the stricture and its surrounding spongiofibrosis are completely excised, and the healthy ends are **spatulated** (one dorsally, one ventrally) and anastomosed without tension with fine absorbable sutures over a catheter.
- The elasticity of the bulbar urethra and its distal mobilisation allow a short gap to be bridged; tension leads to ischaemia, recurrence and chordee.
- Long-term success rates in experienced hands are above 90% in most published series.
- It is **not** used for penile strictures, because shortening the penile urethra causes ventral chordee.
- Non-transecting techniques, which preserve the spongiosum and its blood supply, are increasingly used for idiopathic short bulbar strictures.`,
        },
        {
          title: "Substitution urethroplasty with grafts",
          content: `- For longer bulbar strictures and most penile strictures, the narrowed segment is opened longitudinally and the lumen is widened with a **graft** (onlay) or, occasionally, partly replaced.
- **Oral mucosa** (buccal mucosa from the inner cheek, avoiding the parotid duct opening, or from the lower lip or lateral tongue) is the graft of choice: it is hairless, used to a wet environment, thick in epithelium, rich in vascular lamina propria, easy to harvest and leaves an acceptable donor site.
- Grafts may be placed **dorsally** (Barbagli dorsal onlay, or the Kulkarni one-sided dorsolateral technique that preserves the lateral blood supply), **ventrally** (onto the spongiosum, which supports it with a good blood supply in the bulbar urethra), or both (augmented anastomotic urethroplasty, in which a short dense segment is excised and the remaining narrow part augmented with a graft).
- Grafts need a well-vascularised bed and immobilisation to take. **Tubularised grafts** (complete circumferential replacement in one stage) have high failure rates and should be avoided where possible.
- Genital skin can be used as a graft but should be avoided in lichen sclerosus.`,
        },
        {
          title: "Flaps, staged repairs and urethrostomy",
          content: `- **Pedicled skin flaps** (penile or preputial island flaps, such as the Orandi, Quartey and McAninch circular fasciocutaneous flaps) carry their own blood supply and are useful when the graft bed is poor, for example after radiotherapy or multiple failed procedures. They require technical expertise and may carry hair if poorly designed.
- **Staged urethroplasty** (Johanson principle): in the first stage, the stricture is laid open and the edges sutured to the skin, or a graft is placed to create a new urethral plate; after about six months, when the plate is healthy and supple, it is tubularised in a second stage. Indicated for long, complex, infected or fistulous strictures, lichen sclerosus with poor tissue, and failed previous repairs.
- **Perineal urethrostomy**: a permanent opening of the bulbar urethra in the perineum, so the man voids sitting down. It is a durable and acceptable option for older or frail men, for complex panurethral disease, and for patients who do not want a staged repair.
- **Long-term suprapubic catheter** or clean intermittent self-dilatation remain options for men unfit for, or unwilling to accept, reconstruction.`,
        },
        {
          title: "Choosing the operation",
          content: `| Stricture | Preferred option | Alternatives |
|---|---|---|
| Short (under 1.5–2 cm) bulbar, first presentation | Urethrotomy or excision and primary anastomosis | Dilatation |
| Short bulbar, recurrent after urethrotomy | Excision and primary anastomosis | Augmented anastomotic repair |
| Longer bulbar (over about 2 cm) | Oral mucosal graft onlay | Augmented anastomotic repair; flap |
| Penile urethra | Oral mucosal graft onlay or flap; staged repair if complex | Clean intermittent self-dilatation |
| Meatal stenosis or fossa navicularis | Meatotomy or meatoplasty; graft or flap for longer distal strictures | Regular self-dilatation |
| Lichen sclerosus, panurethral | Staged oral mucosal graft repair or perineal urethrostomy | Long-term self-dilatation |
| Obliterative, fistulous or infected | Drainage, suprapubic catheter, then staged repair | Perineal urethrostomy |
| Frail, unfit patient | Perineal urethrostomy, intermittent dilatation or suprapubic catheter | None |`,
        },
      ],
    },
    {
      title: "Delayed Repair of Pelvic Fracture Distraction Defects",
      content: `Most patients with a complete PFUI develop a **distraction defect**: the urethral ends are separated by fibrous scar. Endoscopic treatment of these defects has a low success rate and, if repeated, makes the later repair harder. The standard treatment is **delayed anastomotic urethroplasty**, performed after a minimum of about three months of suprapubic drainage, once the pelvic haematoma has resolved, the fractures have stabilised and the patient can be placed in the lithotomy position.`,
      subsections: [
        {
          title: "Preoperative evaluation",
          content: `- A combined antegrade (via the suprapubic tract) and retrograde study shows the length and position of the gap, the alignment of the urethral ends and the state of the bladder neck.
- An open bladder neck on the cystogram, with the patient straining, raises concern about postoperative continence; flexible cystoscopy through the suprapubic tract can inspect it.
- MRI helps in complex cases: long gaps, lateral displacement of the prostate, fistulae, or previous failed operations.
- Sterilise the urine, assess erectile function and document it before surgery, and confirm that the patient can be safely positioned in lithotomy.
- Counsel about success rates, the possibility of incontinence and erectile dysfunction (much of which is caused by the original injury), and the possibility of a second operation.`,
        },
        {
          title: "The progressive perineal approach",
          content: `Through a perineal incision, the bulbar urethra is mobilised distally and transected at the level of the scar. The scar is excised completely until healthy prostatic urethral mucosa is reached (often located with a sound passed through the suprapubic tract). A tension-free, spatulated, mucosa-to-mucosa anastomosis of healthy urethra to healthy urethra is then performed. If the gap cannot be bridged, additional manoeuvres are performed in sequence (Webster's elaborated perineal approach), each of which shortens the route of the urethra:

1. Mobilisation of the bulbar urethra from the penoscrotal junction to the perineal membrane.
2. Separation of the proximal corpora cavernosa in the midline (crural separation), creating a straighter path.
3. Inferior wedge pubectomy, removing part of the inferior pubic arch.
4. Supracrural rerouting, passing the urethra around one corpus rather than between them.

Most defects are repaired by the first two steps. A combined abdominoperineal (transpubic) approach is reserved for complex defects, for example long gaps, associated fistulae to the rectum or bladder neck, or previous failed repairs.`,
        },
        {
          title: "Postoperative care and outcome",
          content: `- A urethral catheter is left for about two to three weeks and a pericatheter urethrogram is done before removal; the suprapubic catheter is removed once the patient voids well.
- Success rates after anastomotic urethroplasty for PFUI in experienced centres are commonly reported above 85–90%.
- Erectile dysfunction is common after PFUI, mostly from the original injury rather than the repair; it may respond to phosphodiesterase type 5 inhibitors, intracavernosal therapy or later penile prosthesis.
- Incontinence after repair is uncommon if the bladder neck is intact.
- Recurrence usually appears in the first year; a short, thin recurrent ring may respond to a single urethrotomy, but a long or dense recurrence needs redo urethroplasty.`,
        },
      ],
    },
    {
      title: "Complications, Follow-up and Prognosis",
      content: `Complications arise from the injury itself, from the drainage method and from reconstruction. Good documentation and planned follow-up allow early detection of recurrence.`,
      subsections: [
        {
          title: "Complications of the injury and early care",
          content: `| Complication | Cause | Management |
|---|---|---|
| Stricture or distraction defect | Healing by fibrosis after partial or complete disruption | Uroflowmetry follow-up; urethroplasty |
| Erectile dysfunction | Cavernous nerve or pudendal artery injury in PFUI | Document early; oral agents, injections, prosthesis |
| Incontinence | Bladder neck or sphincter injury | Pelvic floor exercises, artificial urinary sphincter, bladder neck reconstruction |
| Infected urinoma and perineal sepsis | Untreated extravasation | Drainage, debridement, antibiotics, urinary diversion |
| Urethrorectal or urethrovaginal fistula | Associated rectal or vaginal injury | Diversion and later repair |
| Suprapubic catheter problems | Blockage, dislodgement, bowel injury at insertion, stones | Regular changes, ultrasound guidance, education |`,
        },
        {
          title: "Complications of urethroplasty",
          content: `- **Recurrence**, most often in the first year; detected by symptoms, falling flow or urethroscopy.
- **Wound infection, haematoma and urinary leak** at the anastomosis.
- **Post-micturition dribbling**, from a sacculation or loss of bulbospongiosus function; taught perineal pressure (milking) helps.
- **Chordee or penile shortening** after excessive mobilisation or anastomosis under tension, particularly in the penile urethra.
- **Erectile changes**, usually transient, after anastomotic repair.
- **Oral donor site morbidity**: pain, numbness, tightness on mouth opening, and salivary duct injury if harvested carelessly.
- **Positioning injuries** after prolonged lithotomy: nerve palsies, rhabdomyolysis and lower limb compartment syndrome; limit time in exaggerated lithotomy and pad pressure points.
- **Fistula and diverticulum**, more common after flaps and staged repairs.`,
        },
        {
          title: "Follow-up and prognosis",
          content: `- Review with symptom assessment, uroflowmetry and post-void residual at intervals (for example at three months, six months and one year, then yearly), with urethroscopy or urethrography if the flow falls or symptoms recur.
- Urethroplasty gives durable results for most anterior strictures; graft repairs fail more often over time than anastomotic repairs, so follow-up should be prolonged.
- Repeated urethrotomies and dilatations have progressively poorer results, and each failed procedure lengthens the stricture.
- The prognosis of PFUI depends largely on the original injury: most men regain good flow after expert repair, but erectile dysfunction persists in a substantial proportion.
- In neglected stricture disease, renal outcome depends on the degree of upper tract damage at presentation; early relief of obstruction can prevent progression to end-stage kidney disease.`,
        },
      ],
    },
    {
      title: "Special Groups",
      content: `Children, women and older men have different patterns of injury and stricture, and the treatment must be adapted to each.`,
      subsections: [
        {
          title: "Children",
          content: `- The paediatric prostate is small and the bladder is partly abdominal, so PFUI in boys more often involves the prostatic urethra and bladder neck, is more often complete, and has longer gaps; continence and later sexual function are at greater risk.
- Straddle injuries in boys produce bulbar strictures that may present years later.
- Rectal examination is unreliable for prostatic position in young boys.
- Use smaller catheters and contrast volumes for urethrography; suprapubic drainage with delayed repair by an experienced paediatric or reconstructive urologist is the usual pathway.
- Iatrogenic strictures follow hypospadias surgery and catheterisation, including in neonatal units.
- Posterior urethral valves are a congenital cause of obstruction in boys and are not a stricture; they are diagnosed by voiding cystourethrography and treated by endoscopic ablation.`,
        },
        {
          title: "Women and girls",
          content: `- Female urethral injury is rare but serious; it is usually associated with severe pelvic fracture and vaginal laceration.
- Always examine the vagina in a woman with a pelvic fracture and blood at the introitus; a urethroscopy or examination under anaesthesia may be needed.
- Most guidelines favour early primary repair of urethral and bladder neck lacerations, with repair of the vagina, to reduce the risk of urethrovaginal fistula, stenosis and incontinence; when the patient is unstable, a suprapubic catheter is placed and repair performed within days.
- Obstetric injury from prolonged obstructed labour, a major problem in parts of Nigeria and West Africa, can destroy the urethra and bladder neck together with vesicovaginal fistula formation; this requires specialist fistula surgery.
- Female urethral stricture is uncommon and is treated by dilatation or by urethroplasty with vaginal or buccal grafts or flaps.`,
        },
        {
          title: "Older men and pregnancy",
          content: `- In older men, coexisting prostatic enlargement, prostate cancer, diabetes and detrusor failure complicate the picture; urodynamics may be needed to decide whether the urethra or the bladder is responsible.
- Strictures after prostate surgery and radiotherapy are more complex and heal less well.
- Frail older men are often better served by perineal urethrostomy, intermittent self-dilatation or a long-term suprapubic catheter than by long reconstructive operations.
- In pregnancy, pelvic fracture with urethral or bladder injury is managed by the same principles with obstetric input; suprapubic catheterisation should be performed under ultrasound guidance or openly because the gravid uterus displaces the bladder.`,
        },
      ],
    },
    {
      title: "Practice in Resource-limited Settings",
      content: `Many Nigerian hospitals lack round-the-clock fluoroscopy, flexible cystoscopes or on-site reconstructive urologists. Good outcomes still depend mostly on avoiding harm in the first hours and on referring the patient with good drainage and good records.`,
      subsections: [
        {
          title: "Safe practice in the district hospital",
          content: `1. Teach every house officer and nurse that blood at the meatus after trauma means no blind catheter until assessed.
2. Perform a retrograde urethrogram with a plain portable X-ray film if fluoroscopy is unavailable; a single film during injection of contrast through a small catheter in the fossa navicularis is usually diagnostic.
3. When no imaging is possible and the bladder is full, a single gentle catheter attempt by the most experienced doctor is reasonable; if it fails, perform an open suprapubic cystostomy, which is safer than a blind trocar puncture when the bladder is not clearly palpable or ultrasound is unavailable.
4. Use a bedside ultrasound to confirm a full bladder before percutaneous suprapubic puncture.
5. Write down the mechanism, findings, urethrogram result and the type of drainage, and give the patient a copy for the referral centre.
6. Refer complete injuries and recurrent or long strictures to a reconstructive centre rather than performing repeated dilatations or urethrotomies.`,
        },
        {
          title: "Reconstruction with limited resources",
          content: `- Anastomotic urethroplasty and buccal mucosal graft urethroplasty need only standard open surgical instruments, good lighting, fine sutures and careful technique; they do not require expensive equipment.
- Staged repairs and perineal urethrostomy are valuable for patients who present late with complex disease, fistulae and infection.
- Teaching clean intermittent self-catheterisation or self-dilatation with affordable reusable catheters, washed with soap and clean water, keeps many patients patent while they wait for surgery.
- Long-term suprapubic catheters need a plan for regular changes, which may be possible at a primary health centre after training.
- Early treatment of urethritis according to national syndromic management guidelines, safe catheter practice, and road safety measures prevent many strictures.`,
        },
      ],
    },
  ],
  keyPoints: [
    "The male urethra is divided by the perineal membrane into the posterior (prostatic and membranous) and anterior (bulbar, penile, fossa navicularis and meatus) urethra; only the anterior urethra is surrounded by spongiosum.",
    "Pelvic fractures cause posterior urethral injury in about 5–10% of men, most often a distraction injury at or near the bulbomembranous junction; straddle injuries crush the bulbar urethra against the pubic arch.",
    "Blood at the meatus after trauma is the cardinal sign; its absence does not exclude injury, and a high-riding prostate is an unreliable sign.",
    "With intact Buck's fascia, swelling is confined to the penile shaft; when it is breached, extravasation spreads deep to Colles' fascia into the scrotum, perineum and abdominal wall but not the thighs.",
    "Retrograde urethrography is the investigation of choice and should precede catheterisation whenever urethral injury is suspected and the patient is stable.",
    "A single gentle catheter attempt by an experienced clinician is acceptable in partial or uncertain injuries; repeated blind attempts are not.",
    "Complete posterior injuries are managed with suprapubic drainage, with or without primary realignment in stable patients, followed by delayed urethroplasty after at least three months.",
    "Immediate exploration is required for bladder neck injury, rectal injury, open pelvic fracture involving the urethra and most female urethral injuries; immediate open repair of routine PFUI is not recommended.",
    "Penetrating anterior injuries in stable patients and urethral tears with penile fracture are repaired primarily.",
    "Urethral stricture results from epithelial injury and spongiofibrosis; inflammatory, traumatic and iatrogenic causes dominate in Nigerian practice.",
    "Urethrotomy works best for short, single, untreated bulbar strictures; repeated urethrotomy or dilatation for recurrent strictures should give way to urethroplasty.",
    "Excision and primary anastomosis is the standard for short bulbar strictures; oral mucosal graft onlay is the standard for longer bulbar and most penile strictures; genital skin is avoided in lichen sclerosus.",
  ],
  examTips: [
    "When asked about the management of a urethral injury, structure your answer as resuscitation, assessment of associated injuries, diagnosis by retrograde urethrogram, urinary drainage, definitive repair and follow-up.",
    "Be able to draw the male urethra with its segments, the perineal membrane, Buck's and Colles' fascia, and show the patterns of extravasation; this is a favourite viva and short-answer question.",
    "Know the AAST grades and the Goldman types, but always add that modern management depends on whether the injury is anterior or posterior and partial or complete.",
    "State clearly that a distraction defect after pelvic fracture is not a true stricture and that it is treated by excision and anastomosis, not by repeated urethrotomy.",
    "In the clinical examination of a man with a stricture, examine the abdomen for a bladder, the external genitalia for lichen sclerosus and meatal stenosis, the urethra for induration and fistulae, the hernial orifices, and the prostate rectally, and ask for uroflowmetry, urine culture, creatinine and urethrography.",
    "Quote the four steps of the progressive perineal approach in order: bulbar mobilisation, corporal separation, inferior pubectomy and supracrural rerouting.",
    "When discussing stricture aetiology in a WACS or NPMCN examination, mention the historical importance of gonococcal strictures in West Africa and the rising contribution of trauma and catheterisation.",
  ],
  clinicalPearls: [
    "If a catheter has been passed in a trauma patient before you arrive and it drains clear urine, leave it; do not remove it to obtain a urethrogram, but arrange a pericatheter study before it is removed.",
    "A trauma patient with a pelvic fracture who has not passed urine and has a full bladder needs drainage within hours; do not wait for the perfect urethrogram if it means hours of retention.",
    "Place the suprapubic catheter high in the midline and tell the orthopaedic surgeon, because a low tube can contaminate an anterior pelvic fixation incision.",
    "A young man with epididymo-orchitis or recurrent urinary infection may have a stricture; ask about his stream and check a flow rate.",
    "Before urethroplasty for a distraction defect, look carefully at the bladder neck on the antegrade study; an open bladder neck predicts incontinence once the urethra is reconstructed.",
    "Severe pain on inflating a Foley balloon means the balloon is in the urethra; stop, deflate and reassess rather than pushing on.",
    "A stricture that bleeds, recurs very rapidly or is associated with a hard mass or fistula needs a biopsy to exclude urethral carcinoma.",
    "When harvesting buccal mucosa, identify and protect the parotid duct opening opposite the upper second molar.",
  ],
  commonMistakes: [
    "Making repeated blind attempts to pass a urethral catheter in a patient with blood at the meatus, which can convert a partial tear into a complete one and introduce infection into the pelvic haematoma.",
    "Assuming there is no urethral injury because the prostate feels normal on rectal examination or because there is no blood at the meatus.",
    "Exploring the pelvic haematoma during suprapubic cystostomy or attempting immediate open urethroplasty for a routine pelvic fracture urethral injury.",
    "Performing a blind percutaneous suprapubic puncture when the bladder is not palpable or confirmed full on ultrasound, risking bowel injury.",
    "Treating a pelvic fracture distraction defect or a long, dense anterior stricture with repeated urethrotomies or dilatations instead of referral for urethroplasty.",
    "Using genital skin for reconstruction in a patient with lichen sclerosus, or excising and anastomosing a penile urethral stricture, which causes chordee.",
    "Failing to examine the rectum and vagina in a patient with pelvic fracture, so that rectal, vaginal or bladder neck injuries requiring immediate repair are missed.",
    "Failing to document erectile function and continence before reconstruction, so that problems caused by the injury are later attributed to the surgery.",
  ],
  references: [
    "Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.",
    "Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.",
    "Morey AF, Brandes S, Dugi DD, et al. Urotrauma: AUA guideline. J Urol. 2014;192(2):327–335.",
    "Wessells H, Angermeier KW, Elliott S, et al. Male urethral stricture: American Urological Association guideline. J Urol. 2017;197(1):182–190.",
    "European Association of Urology. EAU Guidelines on Urological Trauma. Arnhem: EAU Guidelines Office; current edition.",
    "Lumen N, Campos-Juanatey F, Greenwell T, et al. European Association of Urology guidelines on urethral stricture disease (part 1): management of male urethral stricture disease. Eur Urol. 2021;80(2):190–200.",
    "Moore EE, Cogbill TH, Malangoni MA, et al. Organ injury scaling III: chest wall, abdominal vascular, ureter, bladder, and urethra. J Trauma. 1992;33(3):337–339.",
    "Goldman SM, Sandler CM, Corriere JN Jr, McGuire EJ. Blunt urethral trauma: a unified, anatomical mechanical classification. J Urol. 1997;157(1):85–89.",
    "Webster GD, Ramon J. Repair of pelvic fracture posterior urethral defects using an elaborated perineal approach: experience with 74 cases. J Urol. 1991;145(4):744–748.",
    "Mundy AR, Andrich DE. Urethral strictures. BJU Int. 2011;107(1):6–26.",
    "Santucci RA, Joyce GF, Wise M. Male urethral stricture disease. J Urol. 2007;177(5):1667–1674.",
  ],
  selfAssessment: [
    {
      id: "q1",
      question: "A 28-year-old motorcyclist is brought in after a crash. He is resuscitated and stable after 2 L of crystalloid with a pelvic binder applied. Pelvic X-ray shows bilateral superior and inferior pubic rami fractures. There is blood at the urethral meatus and his bladder is palpable. What is the most appropriate next step for his urinary tract?",
      options: [
        "Insert a 16 Fr Foley catheter with generous lubrication",
        "Insert a 12 Fr catheter and repeat with a coudé catheter if it fails",
        "Perform a retrograde urethrogram",
        "Perform immediate open urethral exploration and repair",
        "Perform CT of the abdomen and pelvis to diagnose the urethral injury",
      ],
      correctAnswer: 2,
      explanation: "Blood at the meatus with a pelvic fracture suggests urethral injury, and in a stable patient a retrograde urethrogram should precede catheterisation to show whether the injury is partial or complete. Blind catheterisation, especially repeated attempts with different catheters, risks converting a partial tear to a complete one. Immediate open repair through the haematoma is not recommended. CT is valuable for the fracture and other injuries but is not reliable for diagnosing urethral injury.",
    },
    {
      id: "q2",
      question: "A 34-year-old man with a pelvic fracture has a retrograde urethrogram showing extravasation of contrast at the membranous urethra with no contrast entering the bladder. He is haemodynamically stable but has a palpable bladder. Bedside ultrasound confirms a full bladder. Fluoroscopy and flexible cystoscopy are not available tonight. What is the best immediate management?",
      options: [
        "Ultrasound-guided percutaneous suprapubic catheterisation",
        "Repeated attempts at urethral catheterisation with progressively stiffer catheters",
        "Immediate perineal exploration and end-to-end anastomosis",
        "Open exploration of the retropubic haematoma and bladder neck",
        "Observation and analgesia until the urethra heals",
      ],
      correctAnswer: 0,
      explanation: "This is a complete posterior urethral injury. The safest immediate treatment is suprapubic drainage, here percutaneously because the bladder is confirmed full on ultrasound; realignment can be considered later only if expertise and equipment are available. Repeated urethral attempts cause further damage and infection. Immediate perineal anastomosis through bruised tissue has poor results. Exploring the retropubic haematoma can restart pelvic bleeding. Observation leaves him in retention with risk of extravasation.",
    },
    {
      id: "q3",
      question: "A 22-year-old man fell astride an iron bar at a building site. He has a swollen, purple scrotum and a butterfly-shaped bruise over the perineum. Which anatomical structure explains why the bruising and swelling do not extend into his thighs?",
      options: [
        "The perineal membrane",
        "Buck's fascia",
        "The tunica albuginea",
        "The puboprostatic ligaments",
        "The attachment of Scarpa's fascia to the fascia lata below the inguinal ligament",
      ],
      correctAnswer: 4,
      explanation: "Extravasation after anterior urethral injury with Buck's fascia breached lies deep to Colles' fascia, which is continuous with Scarpa's fascia of the abdominal wall; Scarpa's fascia fuses with the fascia lata just below the inguinal ligament, preventing spread into the thighs. The perineal membrane limits backward spread and separates anterior from posterior injuries. Buck's fascia, when intact, confines swelling to the penis, but here it is breached. The tunica albuginea and puboprostatic ligaments do not determine this pattern.",
    },
    {
      id: "q4",
      question: "A 45-year-old man presents with a uniform sleeve-like swelling and bruising of the penile shaft after an injury. The scrotum and perineum are not swollen. Which statement best describes the likely situation?",
      options: [
        "A posterior urethral injury above the perineal membrane",
        "An injury contained within Buck's fascia",
        "A urethral injury with Colles' fascia breached",
        "An extraperitoneal bladder rupture",
        "A bulbar urethral injury with perineal membrane disruption",
      ],
      correctAnswer: 1,
      explanation: "Swelling confined to the penile shaft in a sleeve pattern indicates that blood or urine is contained within Buck's fascia, as occurs with penile fracture or a penile urethral injury that has not breached it. If Buck's fascia were torn, extravasation would spread deep to Colles' fascia into the scrotum and perineum. Posterior injuries and extraperitoneal bladder rupture cause pelvic extravasation without penile sleeve swelling. A combined injury with perineal membrane disruption produces perineal bruising.",
    },
    {
      id: "q5",
      question: "On a retrograde urethrogram after a pelvic fracture, contrast extravasates at the membranous urethra and some contrast fills the bladder. According to the AAST urethral injury scale, what grade is this?",
      options: [
        "Grade I",
        "Grade II",
        "Grade IV",
        "Grade III",
        "Grade V",
      ],
      correctAnswer: 3,
      explanation: "Extravasation at the injury site with contrast still reaching the bladder indicates a partial disruption, which is AAST grade III. Grade I is a contusion with a normal urethrogram, and grade II a stretch injury with elongation but no extravasation. Grade IV is complete disruption without bladder filling and a separation under 2 cm, and grade V is complete transection with a longer gap or extension into the prostate or vagina. The distinction from grade IV determines whether a gentle catheter attempt is reasonable.",
    },
    {
      id: "q6",
      question: "A 30-year-old man with a pelvic fracture and posterior urethral injury has blood on the examining finger during rectal examination, and a palpable defect in the anterior rectal wall. What is the most appropriate management?",
      options: [
        "Early operative exploration with urinary diversion and management of the rectal injury, usually with faecal diversion",
        "Suprapubic catheter alone with delayed urethroplasty at three months",
        "Primary endoscopic realignment and discharge home",
        "Oral antibiotics and repeat rectal examination in a week",
        "Urethral catheter and observation",
      ],
      correctAnswer: 0,
      explanation: "A rectal injury with a pelvic fracture urethral injury risks pelvic sepsis and urethrorectal fistula. It is an indication for early exploration: urinary diversion by suprapubic catheter, repair or drainage of the rectum and usually a diverting colostomy. A suprapubic catheter alone ignores the rectal injury. Realignment without dealing with the rectum is unsafe. Oral antibiotics and observation, or urethral catheterisation alone, delay treatment of a contaminated pelvic injury that can cause life-threatening sepsis.",
    },
    {
      id: "q7",
      question: "A stable 25-year-old man had a stab wound to the penile shaft one hour ago. Retrograde urethrogram shows extravasation from the penile urethra. Exploration reveals a clean 1.5 cm partial laceration of the urethra with healthy surrounding tissue. What is the best management?",
      options: [
        "Suprapubic catheter and delayed repair after three months",
        "Marsupialisation of the urethra as a first stage",
        "Primary repair of the urethra over a catheter",
        "Buccal mucosal graft placed in the acute wound",
        "Urethral catheter alone with no repair",
      ],
      correctAnswer: 2,
      explanation: "Penetrating anterior urethral injuries in stable patients should be explored and repaired primarily, with minimal debridement, spatulation where needed and tension-free closure over a catheter. Delayed repair is reserved for blunt injuries, unstable patients or extensive tissue loss. Marsupialisation is used when a long defect cannot be closed. Free grafts should not be used in acute contaminated wounds. A catheter alone leaves the laceration to heal by fibrosis, risking stricture.",
    },
    {
      id: "q8",
      question: "A house officer catheterises a 70-year-old man for retention. On inflating the balloon, the patient cries out in severe pain, no urine drains and blood appears at the meatus. What should be done next?",
      options: [
        "Inflate the balloon fully and apply traction to seat it in the bladder neck",
        "Flush the catheter with saline to clear blood clot",
        "Leave the catheter in place and give analgesia",
        "Remove the catheter without deflating the balloon",
        "Deflate the balloon, remove the catheter and arrange drainage by a senior, endoscopically guided or suprapubic route",
      ],
      correctAnswer: 4,
      explanation: "Severe pain on inflation with no urine and meatal bleeding indicates the balloon is in the prostatic or bulbar urethra. Deflate it at once and remove the catheter; drainage should then be achieved by a senior clinician, with a catheter over a guidewire under cystoscopic control or a suprapubic catheter. Further inflation or traction ruptures the urethra. Flushing does not address the cause, and leaving it in place continues the injury. Removing it with the balloon inflated tears the urethra.",
    },
    {
      id: "q9",
      question: "A 26-year-old man had a complete posterior urethral injury managed with a suprapubic catheter four months ago. A combined antegrade and retrograde study shows a 2 cm gap between the bulbar and prostatic urethra with a closed bladder neck. What is the definitive treatment of choice?",
      options: [
        "Repeated direct vision internal urethrotomy",
        "Excision of scar with tension-free anastomotic urethroplasty by a perineal approach",
        "Regular urethral dilatation",
        "Tubularised buccal mucosal graft urethroplasty",
        "Long-term suprapubic catheter as the only option",
      ],
      correctAnswer: 1,
      explanation: "A pelvic fracture distraction defect is best treated by delayed excision of the scar and spatulated, tension-free anastomosis of healthy urethral ends, usually by the progressive perineal approach, with high success rates. Internal urethrotomy and dilatation rarely succeed and, when repeated, make repair harder. Tubularised grafts are not needed because the gap can be bridged by mobilisation, and they fail more often. A permanent suprapubic catheter is reserved for those unfit or unwilling.",
    },
    {
      id: "q10",
      question: "During anastomotic urethroplasty for a pelvic fracture distraction defect, the gap cannot be bridged without tension after mobilising the bulbar urethra. What is the next step in the progressive perineal approach?",
      options: [
        "Supracrural rerouting of the urethra",
        "Inferior wedge pubectomy",
        "Conversion to a tubularised skin flap",
        "Separation of the proximal corpora cavernosa in the midline",
        "Abandon the repair and leave a suprapubic catheter",
      ],
      correctAnswer: 3,
      explanation: "The progressive perineal approach adds steps in sequence: bulbar urethral mobilisation, then separation of the proximal corpora (crural separation), then inferior pubectomy, then supracrural rerouting. After mobilisation, crural separation is the next step because it straightens the path of the urethra with little morbidity. Pubectomy and rerouting follow only if needed. Tubularised flaps are not used for this purpose, and abandoning the repair is premature when further steps are available.",
    },
    {
      id: "q11",
      question: "A 38-year-old man presents with a poor stream for one year. Uroflowmetry shows a maximum flow of 7 mL/s with a box-shaped plateau curve. Retrograde urethrogram shows a single 1 cm bulbar stricture. He has had no previous treatment. Which option is most appropriate to offer first?",
      options: [
        "Staged buccal mucosal graft urethroplasty",
        "Direct vision internal urethrotomy or excision and primary anastomosis",
        "Perineal urethrostomy",
        "Long-term suprapubic catheter",
        "Penile skin flap urethroplasty",
      ],
      correctAnswer: 1,
      explanation: "A short, single, previously untreated bulbar stricture is the situation in which internal urethrotomy has its best results, and excision with primary anastomosis offers a higher chance of permanent cure; guidelines allow either. Staged repairs and flaps are for long, complex or penile strictures. Perineal urethrostomy is for frail patients or complex panurethral disease. A long-term suprapubic catheter is inappropriate for a fit young man with a simple stricture.",
    },
    {
      id: "q12",
      question: "A 42-year-old man has had three internal urethrotomies in two years for a bulbar stricture, each followed by recurrence within months. Urethrogram now shows a dense 1.5 cm proximal bulbar stricture. What is the best next step?",
      options: [
        "A fourth internal urethrotomy with a longer catheter period",
        "Laser urethrotomy",
        "Urethral stent insertion",
        "Weekly dilatation in the clinic",
        "Excision and primary anastomotic urethroplasty",
      ],
      correctAnswer: 4,
      explanation: "Repeated endoscopic treatment of a recurrent stricture has very low long-term success and lengthens the scar; guidelines advise offering urethroplasty after failed urethrotomy or dilatation. A short proximal bulbar stricture is ideal for excision and primary anastomosis, which has high long-term success. Changing the energy source to laser does not improve results meaningfully. Urethral stents have high complication rates and are largely abandoned. Weekly clinic dilatation is palliative and burdensome.",
    },
    {
      id: "q13",
      question: "A 52-year-old man has a 5 cm stricture of the penile and distal bulbar urethra. The meatus is white and scarred, and the foreskin shows whitish sclerotic patches. Biopsy confirms lichen sclerosus. Which tissue is preferred for urethral reconstruction?",
      options: [
        "Buccal (oral) mucosa",
        "Penile skin flap",
        "Preputial skin graft",
        "Scrotal skin flap",
        "Bladder mucosa from the dome",
      ],
      correctAnswer: 0,
      explanation: "Lichen sclerosus recurs in genital skin, so penile, preputial and scrotal skin should not be used for reconstruction in this condition. Oral mucosa is the substitute of choice: it resists the disease, is hairless, adapts to a wet environment and has a vascular lamina propria that helps graft take. Scrotal skin also carries hair. Bladder mucosa is difficult to harvest, tends to protrude at the meatus and is now rarely used.",
    },
    {
      id: "q14",
      question: "A 60-year-old man from a rural community has had a poor stream for 15 years after untreated urethral discharge in his youth. He now has multiple discharging sinuses on the perineum and scrotum through which urine dribbles. What is the most likely diagnosis?",
      options: [
        "Perianal Crohn disease",
        "Fournier's gangrene",
        "Watering-can perineum from an inflammatory urethral stricture",
        "Hidradenitis suppurativa",
        "Tuberculous epididymitis",
      ],
      correctAnswer: 2,
      explanation: "Multiple perineal and scrotal fistulae draining urine after a long history of obstructive voiding and untreated urethritis is the classic watering-can perineum, caused by repeated periurethral abscesses proximal to a post-gonococcal stricture. Crohn disease and hidradenitis cause sinuses but do not discharge urine with micturition. Fournier's gangrene is an acute necrotising infection. Tuberculous epididymitis can form a scrotal sinus but does not explain multiple urinary fistulae.",
    },
    {
      id: "q15",
      question: "A 32-year-old man presents with acute retention. He has a known bulbar stricture. Two attempts by a nurse with a 16 Fr catheter have failed. The bladder is distended to the umbilicus. No urologist or cystoscope is available for several hours. What is the best course?",
      options: [
        "Continue attempts with a 20 Fr catheter, which is stiffer",
        "Forceful dilatation with metal sounds by the house officer",
        "Give an alpha blocker and wait for spontaneous voiding",
        "Suprapubic catheterisation, ideally ultrasound-guided, with the bladder confirmed full",
        "Needle aspiration of the bladder repeated every six hours",
      ],
      correctAnswer: 3,
      explanation: "With a known stricture and failed catheterisation, the safe option is suprapubic drainage; a full, palpable bladder makes percutaneous insertion safe, ideally confirmed by ultrasound. Larger or stiffer catheters and blind sounding by inexperienced hands cause false passages, bleeding and infection. An alpha blocker does not relieve a fixed stricture. Repeated needle aspiration is a temporary measure that is inferior to a secure suprapubic catheter, which also rests the urethra before definitive treatment.",
    },
    {
      id: "q16",
      question: "A 29-year-old woman involved in a crash has an open-book pelvic fracture and bleeding from the introitus. Examination under anaesthesia shows a vaginal laceration and a tear of the proximal urethra extending to the bladder neck. She is now haemodynamically stable. What is the most appropriate management?",
      options: [
        "Suprapubic catheter and delayed repair after six months",
        "Urethral catheter alone and observation",
        "Endoscopic realignment only",
        "Vaginal packing and review in a week",
        "Early primary repair of the urethra, bladder neck and vagina with urinary drainage",
      ],
      correctAnswer: 4,
      explanation: "Female urethral and bladder neck injuries are usually associated with vaginal lacerations and carry high risks of urethrovaginal fistula, stenosis and incontinence if left. Guidelines favour early primary repair of the urethra, bladder neck and vagina in a stable patient, with urinary drainage. Delayed repair, as used for male distraction defects, results in fistula and loss of urethral length. A catheter alone, realignment alone or packing do not repair the bladder neck and vaginal injury.",
    },
    {
      id: "q17",
      question: "A 35-year-old man with a complete posterior urethral injury awaits urethroplasty. On the preoperative combined antegrade and retrograde study, the bladder neck is open when he strains. What is the main significance of this finding?",
      options: [
        "He is at increased risk of urinary incontinence after the urethra is reconstructed",
        "It indicates a bulbar rather than posterior urethral injury",
        "It confirms that the external sphincter is intact",
        "It is a contraindication to any form of urethroplasty",
        "It indicates an associated rectal injury",
      ],
      correctAnswer: 0,
      explanation: "After pelvic fracture urethral injury the external sphincter mechanism is usually damaged, so continence after repair depends on a competent bladder neck. An open bladder neck on cystography predicts a risk of incontinence after urethroplasty, which should be explained and may require bladder neck assessment or later procedures. It does not localise the injury to the bulbar urethra, does not show an intact sphincter and does not imply rectal injury. Urethroplasty is still performed, with appropriate counselling.",
    },
    {
      id: "q18",
      question: "A 40-year-old man undergoing excision and primary anastomosis of the bulbar urethra had prior hypospadias repairs as a child that damaged the distal penile blood supply. Why is extensive bulbar urethral transection and mobilisation risky in this man?",
      options: [
        "The bulbar arteries are always absent after hypospadias surgery",
        "After transection the distal urethra depends on retrograde flow from the dorsal penile arteries through the glans, which may be inadequate",
        "Mobilisation will divide the pudendal nerve",
        "The membranous urethra cannot be anastomosed to the bulbar urethra",
        "The external sphincter lies in the bulbar urethra",
      ],
      correctAnswer: 1,
      explanation: "The bulbar urethra is supplied proximally by the bulbar arteries and distally by retrograde flow from the dorsal penile arteries through the glans. Transection divides the proximal supply, so the distal urethra survives on retrograde flow; if previous hypospadias surgery or injury has damaged this, the mobilised urethra may become ischaemic. Bulbar arteries are not always absent. Careful mobilisation does not divide the pudendal nerve. The external sphincter is at the membranous urethra.",
    },
    {
      id: "q19",
      question: "A 24-year-old man presents with a penile fracture after intercourse. He has a swollen, deviated penis, blood at the meatus and difficulty voiding. What is the best management?",
      options: [
        "Conservative management with cold compresses and anti-inflammatory drugs",
        "Insertion of a urethral catheter and delayed exploration after three months",
        "Aspiration of the haematoma",
        "Early surgical exploration with repair of the tunica albuginea and evaluation and repair of the urethra",
        "Suprapubic catheter alone",
      ],
      correctAnswer: 3,
      explanation: "Penile fracture is a surgical emergency; early exploration and repair of the tunica albuginea gives the best erectile outcome. Blood at the meatus and voiding difficulty suggest urethral involvement, which should be evaluated by urethrography or urethroscopy and repaired primarily at the same operation. Conservative treatment and aspiration lead to curvature, plaques and erectile dysfunction. Delayed exploration and suprapubic drainage alone leave both the tunical and urethral injuries unrepaired.",
    },
    {
      id: "q20",
      question: "A 7-year-old boy has a pelvic fracture after being hit by a car. There is blood at the meatus and he cannot void. Compared with an adult with a similar injury, which statement is most accurate?",
      options: [
        "A high-riding prostate on rectal examination is more reliable in boys",
        "The injury is usually confined to the bulbar urethra",
        "The injury more often extends into the prostatic urethra and bladder neck",
        "Immediate open urethroplasty is the preferred treatment",
        "Continence is rarely at risk",
      ],
      correctAnswer: 2,
      explanation: "In children, the prostate is small and the bladder partly abdominal, so pelvic fracture urethral injuries more often involve the prostatic urethra and bladder neck, are more often complete and have longer gaps, putting continence at greater risk. Rectal examination for prostatic position is unreliable in young boys. The bulbar urethra is the site of straddle injury, not pelvic fracture injury. Suprapubic drainage with delayed specialist repair, rather than immediate open urethroplasty, is the usual pathway.",
    },
    {
      id: "q21",
      question: "Which of the following is the most important reason why immediate open urethroplasty through the pelvic haematoma is not recommended for a routine pelvic fracture urethral injury?",
      options: [
        "Higher rates of bleeding, erectile dysfunction, incontinence and failure compared with delayed repair",
        "It always requires a transpubic approach",
        "The urethra heals spontaneously in most complete injuries",
        "Antibiotics cannot be given in the acute phase",
        "Retrograde urethrography cannot be performed in the acute phase",
      ],
      correctAnswer: 0,
      explanation: "In the acute phase the tissues are oedematous and bruised, the extent of devitalised urethra cannot be judged and disturbing the haematoma restarts pelvic bleeding. Historical series of immediate open repair showed more erectile dysfunction, incontinence and failure than suprapubic drainage with delayed urethroplasty. It does not always require a transpubic approach. Complete injuries almost never heal without stricture. Antibiotics and urethrography are both possible acutely.",
    },
    {
      id: "q22",
      question: "A 55-year-old man presents with poor stream and a urethrogram shows a 7 cm stricture of the bulbar urethra. His urine is sterile, the tissues are healthy and he has not had previous surgery. Which operation is most appropriate?",
      options: [
        "Excision and primary anastomosis",
        "Direct vision internal urethrotomy",
        "Urethral stent insertion",
        "Oral mucosal graft onlay urethroplasty",
        "Tubularised penile skin graft",
      ],
      correctAnswer: 3,
      explanation: "Long bulbar strictures are best treated by substitution urethroplasty, with oral mucosa as the graft of choice placed as an onlay dorsally, ventrally or dorsolaterally. Excision and anastomosis of 7 cm would shorten the urethra excessively, causing tension and chordee. Internal urethrotomy has very poor results in long strictures. Urethral stents are largely abandoned because of complications. Tubularised grafts have high failure rates and should be avoided where an onlay is possible.",
    },
    {
      id: "q23",
      question: "A 35-year-old man with a 3 cm stricture of the pendulous (penile) urethra asks why his surgeon will not simply cut out the stricture and join the ends, as was done for his friend's bulbar stricture. What is the best explanation?",
      options: [
        "The penile urethra has no blood supply after transection",
        "The penile urethra cannot be reached through a perineal incision",
        "The penile urethra is not surrounded by corpus spongiosum, so an anastomosis cannot heal",
        "An anastomosis in the penile urethra always forms a urethrocutaneous fistula",
        "Excising and anastomosing the penile urethra shortens it and causes ventral chordee",
      ],
      correctAnswer: 4,
      explanation: "The pendulous urethra is not elastic enough to bridge a gap without shortening the ventral aspect of the penis, so excision and primary anastomosis of a 3 cm segment produces ventral curvature (chordee) on erection. Substitution urethroplasty with an oral mucosal graft or skin flap is preferred. The penile urethra keeps a blood supply through the glans and spongiosum, which surrounds the whole anterior urethra. Access is through a penile incision. Fistula is a recognised complication of penile surgery, but it is not inevitable.",
    },
    {
      id: "q24",
      question: "A 19-year-old man presents with epididymo-orchitis. He reports a thin stream and straining for two years since a fall astride a bicycle crossbar at age 12. Which investigation is most useful as an initial screen for urethral stricture?",
      options: [
        "Serum prostate-specific antigen",
        "Intravenous urography",
        "Uroflowmetry with post-void residual measurement",
        "CT of the pelvis",
        "Scrotal ultrasound alone",
      ],
      correctAnswer: 2,
      explanation: "Epididymo-orchitis in a young man with obstructive voiding and a history of straddle injury suggests a bulbar stricture. Uroflowmetry with post-void residual is a simple screening test: a low plateau curve strongly suggests stricture, after which urethrography and urethroscopy define it. PSA is irrelevant at his age. Intravenous urography and CT do not show urethral strictures well. Scrotal ultrasound evaluates the epididymitis but not its cause.",
    },
    {
      id: "q25",
      question: "A 78-year-old frail man with heart failure and diabetes has a long, dense, recurrent stricture involving the penile and bulbar urethra after several failed urethrotomies. He wants a durable solution with a single short operation. Which option best suits him?",
      options: [
        "Two-stage buccal mucosal graft urethroplasty",
        "Perineal urethrostomy",
        "Further internal urethrotomy",
        "Combined penile skin flap and buccal graft one-stage repair",
        "Urethral stent insertion",
      ],
      correctAnswer: 1,
      explanation: "For a frail older man with long, complex disease who wants a single durable operation, perineal urethrostomy creates a permanent perineal opening of the healthy proximal bulbar urethra, with good long-term patency; he will void sitting down. Staged repairs need two operations and a long recovery. Complex one-stage flap and graft repairs are long operations with higher morbidity. Further urethrotomy is futile after several failures, and stents are associated with migration, encrustation and recurrence.",
    },
  ],
};

export default article;
