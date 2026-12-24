import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Hypospadias Repair: Assessment, Techniques and Complications',
  overview: `Hypospadias is a congenital anomaly of the penis in which the urethral meatus opens on the ventral surface of the glans, shaft, scrotum or perineum instead of at the tip of the glans. It is one of the commonest congenital anomalies of the male, and one of the few in which the outcome depends almost entirely on the judgement and technique of the operating surgeon. The anomaly is not just a misplaced hole. It is a field defect of the ventral penis that, in its full expression, comprises an ectopic meatus, a divided and dysplastic spongiosum, ventral curvature (chordee), a hooded dorsal foreskin with a ventral deficiency, an open or flattened glans, and in severe forms penoscrotal transposition, a bifid scrotum and associated anomalies of testicular descent and sexual development.

The aims of repair can be stated simply: a straight penis, a slit-like meatus at the tip of a conical glans, a urethra of uniform calibre that grows with the child, adequate and cosmetically acceptable skin cover, and normal voiding and sexual function in adulthood. Achieving these aims is anything but simple. More than 300 operations have been described, a measure of the fact that no single technique serves every case. The modern surgeon needs a small number of reliable procedures, a clear decision algorithm based on the anatomy found at operation, and the discipline to choose a staged repair when a single stage would be a gamble.

For the senior resident preparing for the Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, hypospadias is examined at several levels: the embryology and the abnormal anatomy; the assessment of a child including when to suspect a disorder of sex development (DSD); the classification and scoring systems; the management of curvature; the indications, steps and pitfalls of the tubularised incised plate (TIP), Mathieu, onlay island flap, transverse preputial island tube and two-stage Bracka repairs; perioperative care including dressings, stents and analgesia; and the recognition and management of complications from fistula to the "hypospadias cripple".

The examiner will also expect you to know the realities of practice in Nigeria and West Africa. Children commonly present late, sometimes after a traditional or hospital circumcision has removed the prepuce that would have provided the best tissue for repair. Some adults present for the first time when they wish to marry or father children. Facilities for karyotyping and hormonal assessment may be distant and expensive, follow-up may be lost, and the surgeon may work with loupes rather than a microscope and with limited suture choice. This lecture covers the whole subject from the embryology to the long-term outcome, with emphasis on the reasoning behind each decision.`,
  learningObjectives: [
    'Describe the embryology of the male urethra and external genitalia and explain how arrested ventral development produces the anatomical components of hypospadias',
    'Summarise the epidemiology and risk factors of hypospadias, including the limits of the data from Nigeria and West Africa, and the commoner associated anomalies',
    'Classify hypospadias by meatal position after degloving and apply the GMS score and other descriptors of glans, urethral plate and curvature to predict operative difficulty',
    'Identify the child with hypospadias who needs evaluation for a disorder of sex development, and outline the investigations and multidisciplinary approach',
    'Construct an operative algorithm for distal and proximal hypospadias, including the assessment and correction of ventral curvature and the choice between single-stage and staged repair',
    'Describe the key steps, indications and pitfalls of the MAGPI, TIP, Mathieu, onlay island flap, transverse preputial island tube and Bracka two-stage repairs',
    'Plan perioperative care, including timing of surgery, preoperative hormonal stimulation, anaesthesia and analgesia, urinary diversion and dressings',
    'Recognise and manage early and late complications, including urethrocutaneous fistula, meatal stenosis, stricture, diverticulum, glans dehiscence, recurrent curvature and balanitis xerotica obliterans',
    'Evaluate outcomes using validated tools such as the HOSE score and the Pediatric Penile Perception Score, and counsel families on long-term function',
    'Adapt hypospadias care to resource-limited settings, including late presentation, post-circumcision cases and adult repair',
  ],
  sections: [
    {
      title: 'Definition and Components of the Anomaly',
      content: `Hypospadias is defined as an abnormal ventral position of the urethral meatus, anywhere from just below the tip of the glans to the perineum, resulting from incomplete development of the anterior urethra, the corpus spongiosum and the ventral prepuce. The word describes the meatus, but the surgeon must think of the whole ventral penis. A penis with a subcoronal meatus and a straight shaft is a very different problem from one with a penoscrotal meatus, 50 degrees of curvature and a small flat glans, even though both carry the same name.`,
      subsections: [
        {
          title: 'The classic triad and its additions',
          content: `The classic description is a triad:

- **Ectopic meatus** on the ventral glans, corona, shaft, penoscrotal junction, scrotum or perineum. The meatus is often stenotic or covered by a thin membrane, and there may be a blind pit (a glanular groove) at the normal site.
- **Ventral curvature (chordee)**, produced by a short ventral skin, tethering dartos fascia, a dysplastic spongiosum fanning out from the meatus and, in severe cases, true disproportion of the corpora cavernosa.
- **Hooded prepuce**, with abundant dorsal foreskin and a ventral deficiency, often with a V-shaped median raphe that deviates around the meatus.

Other components the examiner expects you to mention are:

- **Divided spongiosum**: the corpus spongiosum splits proximal to the meatus into two columns that run distally on either side of the urethral plate into the glans wings. The point of division is usually proximal to the meatus, so the true defect is longer than the meatal position suggests.
- **Urethral plate**: the strip of moist, well vascularised mucosa extending from the meatus to the glans. It is not scar tissue; it has a rich blood supply and nerve supply, and preserving it is the foundation of most modern repairs.
- **Glans morphology**: the glans may be grooved with a deep cleft, or flat and incompletely divided. Glans size matters: a glans width under about 14 mm is associated with more complications after single-stage repair.
- **Penile torsion**, usually counter-clockwise, and deviation of the median raphe.
- **Penoscrotal transposition and bifid scrotum** in proximal forms.
- **Thin distal urethra**: the urethra proximal to the meatus may be thin-walled and poorly supported for some distance and must be inspected after degloving.`,
        },
        {
          title: 'Variants that are commonly misnamed',
          content: `- **Chordee without hypospadias**: ventral curvature with an orthotopic meatus, caused by skin or dartos tethering, a short or thin urethra, or corporal disproportion. It is managed by the same curvature algorithm.
- **Megameatus intact prepuce (MIP)**: a wide, fish-mouth glanular or coronal meatus with a normal, complete foreskin. It is often discovered only at or after circumcision. Curvature is rare. It is repaired by glans approximation (the GAP procedure), the pyramid procedure or a TIP-type repair.
- **Hypospadias sine hypospadias**: a term used for a normally sited meatus with a thin, hypoplastic distal urethra and curvature.
- **Concealed or buried penis with hypospadias** and **penile torsion alone** should be distinguished.

**Epispadias** is a dorsal meatus, part of the exstrophy–epispadias complex, and is a different anomaly with a different embryology; do not confuse the terms.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Risk Factors',
      content: `Hypospadias is among the commonest congenital malformations in boys. In population registries from Europe and North America it is reported at roughly 1 in 200–300 live male births, but there is wide variation between countries and between registries, partly real and partly due to differences in whether minor glanular forms are counted. A systematic review of worldwide prevalence (Springer and colleagues) found the highest reported rates in Europe and North America and markedly lower rates reported from Asia and Africa, while noting the scarcity and poor quality of data from many regions.

Distal forms (glanular, coronal, subcoronal and distal shaft) make up roughly two thirds to three quarters of cases in most series, midshaft forms around one in ten, and proximal forms (proximal shaft, penoscrotal, scrotal and perineal) the remainder. Proximal cases are over-represented in tertiary centres because they are referred.

**Nigeria and West Africa.** There are no reliable population-based prevalence figures for Nigeria. Published Nigerian and West African reports are hospital-based case series, which cannot measure prevalence but consistently describe late presentation, a high proportion of children already circumcised before referral, and repairs carried out in older children and adults. Hospital series from Africa generally report fewer cases than would be expected from European rates, which may reflect a true lower prevalence, under-recognition of mild forms, home births without newborn examination, or non-referral. When asked in the examination, say exactly this rather than quoting a figure you cannot defend.`,
      subsections: [
        {
          title: 'Risk factors and aetiology',
          content: `Hypospadias is multifactorial. Recognised associations include:

- **Genetic and familial factors**: hypospadias clusters in families, and the risk to brothers and sons of an affected male is several times that of the general population. Single gene defects (for example in the androgen receptor, 5 alpha reductase type 2, and genes of testicular development) explain only a small minority of isolated cases, but are more common in proximal hypospadias with other genital anomalies.
- **Placental insufficiency and low birth weight**: being small for gestational age is one of the most consistent associations, suggesting that placental human chorionic gonadotrophin (hCG) drive to the fetal testis in the first trimester is important.
- **Assisted reproduction**: several studies report an increased risk after in vitro fertilisation and intracytoplasmic sperm injection; it is unclear how much is due to parental subfertility.
- **Maternal factors**: maternal progestin exposure in early pregnancy has been implicated, and maternal hypertension or pre-eclampsia is associated, probably via placental dysfunction.
- **Endocrine disruptors**: environmental oestrogenic and anti-androgenic chemicals (some pesticides and phthalates) have been proposed as the explanation for apparent rising rates in some countries. The evidence is inconsistent and the subject remains controversial.

The common pathway is thought to be inadequate androgen production or action during the critical window of genital tubularisation, together with local tissue factors.`,
        },
        {
          title: 'Associated anomalies',
          content: `| Anomaly | Practical relevance |
| --- | --- |
| Undescended testis | Seen in a minority of all cases, more often in proximal forms; with hypospadias raises suspicion of DSD |
| Inguinal hernia or hydrocele | Common, especially in proximal forms; may be repaired at a separate sitting |
| Enlarged prostatic utricle | Mainly in proximal forms; can cause catheter misdirection, infection, stones and pseudo-incontinence |
| Penoscrotal transposition and bifid scrotum | Proximal forms; alters skin planning and may need correction at a separate stage |
| Upper urinary tract anomalies | Uncommon in isolated hypospadias; imaging reserved for proximal cases or other anomalies |
| Syndromes | For example Smith–Lemli–Opitz, WAGR and Denys–Drash spectrum, Opitz G/BBB; look for dysmorphism |

Upper tract imaging is not routinely required in isolated distal hypospadias because the yield is low. In proximal hypospadias, hypospadias with other system anomalies, or a history of urinary infection, a renal and bladder ultrasound is reasonable.`,
        },
      ],
    },
    {
      title: 'Embryology of the Male Urethra and Genitalia',
      content: `Up to about the seventh week of gestation the external genitalia of both sexes are identical. The genital tubercle forms at the cranial end of the cloacal membrane, flanked by the urethral (urogenital) folds and, more laterally, the labioscrotal swellings. The urorectal septum divides the cloaca into the urogenital sinus in front and the anorectum behind. The urethral plate, an endodermal strip derived from the urogenital sinus, lies in the ventral midline of the tubercle.

In the male, masculinisation depends on testosterone from the fetal Leydig cells, driven first by placental hCG and later by fetal pituitary luteinising hormone, and on its conversion in the genital skin to dihydrotestosterone (DHT) by the type 2 isoenzyme of 5 alpha reductase. DHT acting through the androgen receptor causes elongation of the tubercle into the phallus and fusion of the urethral folds over the urethral groove in a proximal to distal direction, between about the eighth and the sixteenth weeks. The fused folds form the penile urethra and the median raphe. The labioscrotal swellings fuse to form the scrotum.

The formation of the glanular urethra has been explained in two ways. The classical theory describes an ectodermal ingrowth from the tip of the glans meeting the endodermal urethra. More recent studies of human fetal tissue support the view that the entire urethra, including the glanular part, forms from the endodermal urethral plate by a process of canalisation and fusion, and that the ectodermal ingrowth theory is incorrect. Either way, the glanular urethra is the last part to form, which explains why distal forms are the commonest.

The prepuce forms as a ridge of tissue that grows over the glans from dorsal to ventral and fuses ventrally; it cannot complete its ventral fusion if the urethra has not closed, hence the hooded foreskin.`,
      subsections: [
        {
          title: 'Embryological basis of each component',
          content: `- **Ectopic meatus**: arrest of urethral fold fusion leaves the urethra opening at the point where fusion stopped.
- **Divided spongiosum and urethral plate**: the tissues that should have fused in the midline remain as two lateral columns flanking an unfused plate.
- **Curvature**: the ventral tissues distal to the meatus are deficient and the corpora may not have completed their normal growth; fetal studies show that ventral curvature is a normal transient feature of early penile development, so hypospadias can be viewed as an arrest of a normal stage.
- **Hooded prepuce**: failure of ventral preputial fusion.
- **Penoscrotal transposition**: failure of the labioscrotal swellings to migrate fully caudal and dorsal to the phallus.
- **Enlarged utricle**: persistence of a Müllerian remnant because of reduced anti-Müllerian hormone action or androgen effect, more common in severe forms.`,
        },
        {
          title: 'Surgical anatomy of the urethral plate',
          content: `Work by Baskin and others on the fetal and hypospadiac penis has shaped modern surgery. The key facts are:

- The urethral plate is richly vascularised and innervated; it can be incised deeply in the midline down to the corpora without devascularising it, which is the basis of the TIP repair.
- The dorsal neurovascular bundles lie at the 11 and 1 o'clock positions on the tunica albuginea, and there are no nerves at the 12 o'clock position. Dorsal plication sutures placed in the dorsal midline therefore spare the nerves.
- The ventral tissues distal to the meatus (the so-called chordee tissue) are dysplastic spongiosum and dartos rather than a fibrous band, and most curvature is corrected by degloving and excision of this tissue without dividing the plate.
- The blood supply of the penile skin and prepuce comes from the external pudendal vessels running in the dartos. This axial supply allows the inner preputial skin to be raised as a vascularised island on a dartos pedicle (the basis of onlay and tube island flaps) and allows a dartos flap to be used as a barrier layer.`,
        },
      ],
    },
    {
      title: 'Classification and Scoring Systems',
      content: `The traditional classification is by meatal position. Barcat emphasised that the meatus should be classified **after** degloving and correction of curvature, because the urethra just proximal to an apparently distal meatus is often thin and must be excised, so the true position is more proximal than it appears in clinic.

| Group | Meatal position | Approximate share of cases |
| --- | --- | --- |
| Anterior (distal) | Glanular, coronal, subcoronal | About half or more |
| Middle | Distal shaft, midshaft, proximal shaft | About one quarter to one third |
| Posterior (proximal) | Penoscrotal, scrotal, perineal | About one fifth |

Series differ in whether distal shaft cases are grouped as distal or middle. For decision making, most surgeons now use a simpler working division into **distal** (glanular to distal shaft, usually without significant curvature) and **proximal** (midshaft and beyond, or any meatal position with curvature that persists after degloving).`,
      subsections: [
        {
          title: 'Why meatal position is not enough',
          content: `Meatal position predicts complications only partly. Two boys with a coronal meatus can face very different operations if one has a large glans with a deep groove and the other a small flat glans with a narrow plate and significant curvature. Modern assessment therefore records:

- **Glans size and quality of the urethral groove** (deep, moderate, shallow or flat).
- **Urethral plate width and quality**: a plate width of about 8 mm or more is favourable for simple tubularisation without incision (the Thiersch–Duplay principle) in some hands; narrower plates can still be tubularised after midline incision, but a very narrow, unhealthy or scarred plate favours an onlay, a graft or staging.
- **Degree of ventral curvature**, measured with a goniometer during an artificial erection after degloving.
- **Penile size**, stretched penile length and the presence of a micropenis.
- **Penoscrotal transposition, torsion and scrotal anatomy**.
- **Prior surgery and prior circumcision**.`,
        },
        {
          title: 'The GMS score',
          content: `The GMS score (Merriman and colleagues) grades three features on a scale of 1–4 each, giving a total of 3–12.

| Score | Glans (G) | Meatus (M) | Shaft curvature (S) |
| --- | --- | --- | --- |
| 1 | Good size, healthy plate, deeply grooved | Glanular | No curvature |
| 2 | Adequate size, adequate plate, grooved | Coronal sulcus | Mild, under 30 degrees |
| 3 | Small, narrow plate, some fibrosis or flat | Midshaft | Moderate, 30–60 degrees |
| 4 | Very small, indistinct or very narrow plate, or flat | Penoscrotal, scrotal or perineal | Severe, over 60 degrees |

Totals are grouped as mild (3–6), moderate (7–9) and severe (10–12), and higher scores predict a higher complication rate. The score is simple to use in clinic and in theatre and is a good structure for describing a case in the clinical examination.`,
        },
        {
          title: 'Outcome scoring tools',
          content: `| Tool | Rated by | What it assesses |
| --- | --- | --- |
| HOSE score (Holland and colleagues) | Surgeon | Meatal location, meatal shape, urinary stream, straightness on erection, fistula; maximum 16, a score of 14 or more is usually taken as acceptable |
| Pediatric Penile Perception Score (PPPS) | Parent, child, surgeon | Appearance of meatus, glans, skin and overall penile appearance |
| HOPE score | Assessor using photographs | Meatal position and shape, glans shape, penile skin and penile axis |
| Uroflowmetry | Objective | Peak and average flow rate, curve shape; useful to detect stricture or stenosis after toilet training |

Using a validated outcome measure in a logbook or audit allows honest comparison of results, which is expected of a fellowship candidate.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment of the Child',
      content: `Most cases are recognised at the newborn examination because of the hooded foreskin. Parents should be told on the first day **not to have the baby circumcised**, because the prepuce is valuable tissue for repair. This single piece of advice, given by midwives, nurses and doctors at birth, would prevent many of the difficult secondary cases seen in Nigerian practice.

The history covers the pregnancy (maternal hormones or progestins, assisted conception, pre-eclampsia, growth restriction), the birth weight and gestation, the family history of hypospadias, infertility, ambiguous genitalia or unexplained neonatal deaths (congenital adrenal hyperplasia), the urinary stream (deviated, spraying, needing to sit) and, in older boys and adults, erections (curvature, pain) and sexual function. Ask specifically about previous circumcision, previous operations and the circumstances of any failure.`,
      subsections: [
        {
          title: 'Systematic examination',
          content: `1. Examine the whole child: growth, dysmorphic features, and other anomalies including anorectal and spinal anomalies.
2. Inspect the penis: size (measure stretched penile length), the hooded prepuce, the median raphe and its deviation, torsion and visible curvature.
3. Locate the meatus, and note whether it is stenotic, covered by a membrane, or accompanied by a blind distal pit. Retract the ventral skin gently to see whether the urethra proximal to the meatus is thin.
4. Assess the glans: size, depth of groove and width of the plate.
5. Examine the scrotum: bifid, transposed or normal.
6. **Palpate both testes carefully**: position, size and consistency. Bilateral impalpable testes with any degree of hypospadias must be treated as a possible DSD until proven otherwise.
7. Watch the child void if possible, or ask the parents to describe or photograph the stream.
8. Look for an inguinal hernia or hydrocele.

Curvature is often underestimated in clinic. Parents of older boys can be asked to photograph an erection from the side. The definitive assessment is an artificial erection at operation.`,
        },
        {
          title: 'When to suspect a disorder of sex development',
          content: `Isolated distal hypospadias with both testes descended does not need hormonal or genetic investigation. A DSD should be suspected and investigated before any surgery when there is:

- Hypospadias with one or both testes impalpable or undescended, especially when the meatus is proximal.
- Proximal (penoscrotal, scrotal or perineal) hypospadias, particularly with a small phallus or bifid scrotum.
- Micropenis, clitoromegaly-like phallus or genital ambiguity.
- A family history of DSD, infertility or unexplained neonatal death.
- Dysmorphism or other anomalies suggesting a syndrome.
- Discordance between antenatal karyotype and external genitalia.

Kaefer and colleagues showed that when hypospadias coexists with an undescended testis, a significant proportion of children have an underlying intersex state, and the proportion is highest when the meatus is proximal and the testis impalpable. The most important diagnosis not to miss is **46,XX congenital adrenal hyperplasia** in an apparently male infant with bilateral impalpable gonads, because salt-wasting crises can be fatal.

The management of DSD follows the Chicago consensus principles: no gender assignment before expert evaluation, a multidisciplinary team (paediatric endocrinologist, geneticist, surgeon, psychologist), and open communication with the family.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `For the great majority of boys with isolated hypospadias and descended testes, no investigation is needed before surgery other than what is required for anaesthesia (for example haemoglobin or packed cell volume, and sickle cell status where relevant in our population). Investigation is targeted at three questions: is there a DSD, is the upper tract abnormal, and is there an enlarged utricle or other lower tract abnormality that will affect surgery.`,
      subsections: [
        {
          title: 'Targeted investigations',
          content: `| Investigation | Indication | Interpretation and use |
| --- | --- | --- |
| Karyotype (and SRY by FISH or PCR if rapid result needed) | Suspected DSD | 46,XX suggests CAH or ovotesticular DSD; 45,X/46,XY suggests mixed gonadal dysgenesis; 46,XY directs investigation of testicular function and androgen action |
| Serum 17-hydroxyprogesterone, electrolytes | Impalpable gonads, ambiguity | Elevated 17-OHP after the first 48–72 hours with or without hyponatraemia and hyperkalaemia indicates 21-hydroxylase deficiency |
| Testosterone, LH, FSH, AMH, inhibin B | 46,XY DSD, minipuberty window (first 2–3 months) or after hCG stimulation | Low testosterone and AMH suggest dysgenesis; normal AMH with poor testosterone suggests a biosynthetic defect |
| Testosterone to DHT ratio after hCG | Suspected 5 alpha reductase deficiency | A raised ratio supports the diagnosis |
| Pelvic and renal ultrasound | DSD, proximal hypospadias, other anomalies, urinary infection | Detects Müllerian structures, gonads, renal anomalies |
| Genitography or cystourethroscopy | Proximal forms, suspected utricle, recurrent infection | Defines a utricle or vaginal remnant; cystoscopy is often done at the start of a proximal repair |
| Uroflowmetry | Older boys and adults after repair, suspected stricture | A flat, plateau-shaped curve suggests stricture; a reduced peak flow may also reflect stenosis |

In many Nigerian centres karyotyping and specialised hormone assays require samples to be sent to distant laboratories. Plan this early, explain the delay to the family, and do not operate on the genitalia of a child with possible DSD before the evaluation is complete.`,
        },
      ],
    },
    {
      title: 'Goals, Timing and Preoperative Preparation',
      content: `The goals of repair are often summarised as: a straight penis; a slit-like, terminal meatus; a conical glans; a urethra of adequate and uniform calibre that is not hair-bearing and that grows with the child; adequate, symmetrical ventral skin cover with a normal-looking circumcised or reconstructed prepuce; and the ability to void standing with a forward stream and to have normal intercourse and ejaculation.`,
      subsections: [
        {
          title: 'Timing of surgery',
          content: `The American Academy of Pediatrics statement on the timing of elective genital surgery recommended repair between 6 and 12 months of age, and most guidelines, including the European Association of Urology paediatric guidelines, advise surgery between about 6 and 18 months. The reasons are:

- Anaesthetic risk for healthy term infants is low after about 6 months.
- Genital awareness and anxiety about the genitals develop from about 18 months onward; early surgery avoids the psychological effects of operation and of the anomaly itself.
- Healing is good, and the child is in nappies, which simplifies diversion and dressing.
- The penis is of adequate size for most distal repairs by this age.

Staged repairs are commonly timed so that the second stage is completed before school age. In practice, many West African children present well after the ideal age; the operation is still worthwhile at any age, but complication rates are higher in older children and adults, and counselling should reflect this.

The question of whether early repair (before 6 months) harms the developing brain through anaesthetic exposure remains under study; current evidence does not justify deferring a necessary repair, but needless repeated anaesthetics should be avoided.`,
        },
        {
          title: 'Preoperative hormonal stimulation',
          content: `Androgen stimulation before repair is used by many surgeons when the glans is small or the penis short, particularly in proximal cases, to increase glans width and penile length and improve vascularity. Options include intramuscular testosterone (for example testosterone enanthate or cypionate, regimens vary, for example 2 mg/kg per dose given 1–3 times at intervals of about 3–4 weeks, with the last dose given several weeks before surgery), topical testosterone or DHT gel, and hCG.

The evidence is conflicting. Some studies show increased glans size and fewer complications; others suggest more bleeding or no benefit, and a few have reported more complications when surgery follows stimulation too closely. Side effects include transient pubic hair, increased erections, skin pigmentation and behavioural change, and there is a theoretical concern about growth plate effects with repeated courses. Guidelines differ, so state that its use is selective and unit-dependent, and that the regimen should be agreed with a paediatric endocrinologist where possible.`,
        },
        {
          title: 'Counselling and consent',
          content: `Parents should understand:

- What hypospadias is, that it is not their fault and that the child will not usually have difficulty with fertility if the testes are normal.
- The operation proposed, whether it is likely to be one or two stages, and that the final decision depends on findings in theatre.
- The likelihood of complications, especially fistula, and the fact that further surgery may be needed; quote your own unit's audited results where available rather than literature figures.
- The catheter or stent and dressing plan, and the importance of follow-up through toilet training and puberty.
- Whether the prepuce will be reconstructed or removed; some families, for cultural or religious reasons, strongly prefer a circumcised appearance, and this should be discussed before surgery.

Be aware of the ethical debate about elective genital surgery in children who cannot consent. Some patient advocacy groups and ethicists argue that non-urgent genital surgery should be deferred until the child can take part in the decision, a view that carries most weight in DSD. For isolated hypospadias most surgical societies still advise early repair, because function and appearance are improved and the psychological burden of later surgery is avoided, but the discussion with parents should be honest that this debate exists and should record their informed choice.`,
        },
      ],
    },
    {
      title: 'Management of Ventral Curvature',
      content: `Correction of curvature comes **before** urethroplasty, because the type of urethroplasty depends on whether the urethral plate can be preserved. Persistent curvature is a common cause of a poor long-term result and of adult dissatisfaction, and the most frequent avoidable error is failing to look for it.

The causes of curvature, from superficial to deep, are: ventral skin deficiency and tethering; dysplastic dartos and spongiosum distal to the meatus; a short urethral plate; and corporal disproportion (the ventral corpora shorter than the dorsal). The operation therefore follows a stepwise sequence, checking after each step.`,
      subsections: [
        {
          title: 'Artificial and pharmacological erection',
          content: `- **Gittes artificial erection test**: a tourniquet is placed at the base of the penis and saline is injected through a fine needle into one corpus cavernosum (the corpora communicate) until full rigidity is reached. Insert the needle through the glans or the lateral shaft avoiding the urethra and neurovascular bundles.
- **Pharmacological erection**: intracavernosal prostaglandin E1 or phenylephrine (used by some to allow repeated assessment). Phenylephrine is used with care because of systemic effects in small children.

Curvature is measured with a goniometer or estimated by photographing the penis against a protractor. Measurement should be repeated after each manoeuvre.`,
        },
        {
          title: 'Stepwise algorithm for curvature',
          content: `1. Deglove the penis to the penoscrotal junction, raising the shaft skin with its dartos and excising the dysplastic ventral tissue lateral to the plate. Repeat the erection test. In most distal cases and many proximal cases, the penis is now straight.
2. If curvature persists but is less than about 30 degrees, perform **dorsal plication** in the midline at the 12 o'clock position, which avoids the neurovascular bundles. Techniques include the Nesbit dorsal wedge excision, simple parallel plication sutures without a tunical incision (as in the 16-dot technique borrowed from Peyronie surgery), and the Heineke–Mikulicz principle of dorsal longitudinal incisions closed transversely. Non-absorbable or long-lasting absorbable sutures are used, with knots buried.
3. If curvature exceeds about 30 degrees after degloving, plication alone shortens the penis noticeably. Dissect the urethral plate off the corpora (which sometimes helps) and, if curvature persists, **divide the urethral plate**. This converts the repair to one in which a new urethra must be built over the whole length, usually as a staged procedure or a tube.
4. If curvature persists after division of the plate, **lengthen the ventral corpora** with one or more transverse ventral corporotomies, either left open or covered with a graft (dermis, tunica vaginalis, small intestinal submucosa or buccal mucosa), or by corporal rotation.

Thresholds differ between authors, and decisions must take account of penile length; in a small penis, plication of a moderate curvature may produce an unacceptably short organ.`,
        },
      ],
    },
    {
      title: 'Operative Principles Common to All Repairs',
      content: `Whatever the technique, the outcome depends on attention to a small number of principles of tissue handling, which are the same principles you apply in any reconstructive procedure.`,
      subsections: [
        {
          title: 'Instruments, sutures and magnification',
          content: `- **Magnification**: optical loupes of about 2.5–4 times magnification are standard; some surgeons prefer an operating microscope for the urethroplasty.
- **Sutures**: fine absorbable monofilament or braided sutures, typically 6-0 or 7-0 polyglactin or polydioxanone for the urethra and glans, with subepithelial, inverting continuous sutures for the neourethra. Rapidly absorbing sutures are used for the skin to avoid removal and suture tracks.
- **Haemostasis**: a tourniquet at the penile base for short periods, dilute adrenaline infiltration, and bipolar diathermy used sparingly. Monopolar diathermy on the penis is avoided.
- **Traction**: a glans traction stitch to hold the penis.
- **Fine instruments**: skin hooks, fine forceps and tenotomy scissors; minimise crush of the plate and flaps.`,
        },
        {
          title: 'Tissue principles',
          content: `- **Preserve the urethral plate whenever the curvature allows**; it is the best tissue for the dorsal wall of the neourethra.
- **Use well vascularised, non-hair-bearing tissue**: inner preputial skin and buccal mucosa are the preferred substitutes; avoid scrotal and hair-bearing skin in the urethra.
- **Uniform calibre**: avoid an oversized neourethra, which leads to diverticulum, or an undersized one, which leads to stricture. A useful guide is to tubularise over an 8 Fr catheter in infants, larger in older boys.
- **Waterproof, non-overlapping suture lines**: use inverting subepithelial sutures and offset the urethral suture line from the overlying skin suture line.
- **Barrier (intermediate) layer**: always cover the urethroplasty with a vascularised layer, such as a dorsal dartos flap transposed ventrally (by button-holing or rotation), a double dartos layer, a spongioplasty using the divergent spongiosal columns, or a tunica vaginalis flap in redo or proximal cases. A barrier layer is one of the most effective measures against fistula.
- **Glans closure without tension**: mobilise the glans wings deeply from the corpora, and close the glans in two layers without strangulating the neourethra.
- **Skin cover**: redistribute the dorsal preputial skin ventrally (Byars flaps) to reconstruct a midline raphe, or reconstruct the prepuce if wanted; excise excess and avoid dog-ears.
- **Urinary diversion and dressing**, discussed below.`,
        },
      ],
    },
    {
      title: 'Repair of Distal Hypospadias',
      content: `Distal hypospadias with no significant curvature after degloving is the commonest situation in practice. The main procedures are the TIP urethroplasty, the Mathieu perimeatal flap, the MAGPI and the glans approximation procedure. Choice depends on the glans, the plate and the surgeon's experience, and an algorithm is more useful than a list of eponyms.

| Situation | Preferred options |
| --- | --- |
| Glanular meatus, mobile distal urethra, shallow groove | MAGPI or GAP; many now prefer a TIP repair for a better slit meatus |
| Megameatus intact prepuce | GAP, pyramid procedure or TIP |
| Coronal to distal shaft, healthy plate of any width | TIP urethroplasty |
| Coronal to distal shaft, flat glans or very narrow plate | Mathieu, onlay island flap, or inlay graft TIP |
| Distal meatus with curvature persisting after degloving | Treat as proximal: plication if mild, otherwise divide plate and stage |`,
      subsections: [
        {
          title: 'Tubularised incised plate (Snodgrass) repair',
          content: `The TIP repair, described by Snodgrass, has become the most widely used operation for distal hypospadias and is used by many for proximal cases with a preserved plate. Its main advantages are a vertical, slit-like meatus and versatility.

Key steps:

1. Traction suture in the glans; mark a U-shaped incision around the meatus and along the edges of the urethral plate to the tip of the glans, and a circumcising incision 5–8 mm below the corona.
2. Deglove the penis and perform an artificial erection; correct curvature as described.
3. Incise along the plate edges and develop the glans wings deeply so that the plate can be tubularised without tension.
4. Make a deep midline relaxing incision in the plate from within the meatus to the end of the plate, stopping short of the tip of the glans, down towards the corpora. This widens the plate and allows a tension-free tube. The incised raw area heals by epithelialisation.
5. Tubularise the plate over a stent with a two-layer subepithelial running suture, starting distally to leave an oval meatus of adequate size, and finishing proximal to the native meatus.
6. Cover the neourethra with a dartos flap from the dorsal prepuce or shaft skin.
7. Close the glans wings over the neourethra in two layers, and reconstruct the mucocutaneous collar.
8. Redistribute skin and close; apply a dressing and leave a stent or catheter.

Pitfalls: a shallow incision that does not relieve tension; carrying the incision onto the tip of the glans, which can cause a meatal stenosis or a gaping meatus; a tight glans closure; omitting the barrier layer; and using TIP for a small, flat glans with a very narrow plate. **Inlay grafting** of the incised plate with inner preputial or buccal mucosa (the Snodgraft or grafted TIP) is used when the plate is narrow or the incised area is likely to scar.

Meatal stenosis and fistula are the commonest complications, and fistula rates are lowest when a barrier layer is used and the surgeon is experienced.`,
        },
        {
          title: 'Mathieu perimeatal-based flap',
          content: `The Mathieu repair uses a rectangular flap of ventral shaft skin proximal to the meatus, based on the meatus, flipped distally and sutured to the edges of the urethral plate to form the ventral wall of the neourethra.

- **Indications**: coronal and distal shaft hypospadias, particularly with a flat glans or a narrow plate, provided there is no significant curvature and healthy ventral skin.
- **Steps**: measure the distance from meatus to the planned glanular meatus and mark a flap of equal length proximal to the meatus; raise the flap with its subcutaneous blood supply; incise the glans wings; flip the flap and suture it to the plate edges on each side over a stent; cover with a dartos layer; close the glans.
- **Advantages**: a well-established repair with low stricture rates.
- **Disadvantages**: a horizontal or rounded meatus that looks less natural than the slit meatus of a TIP repair, and the risk of flap necrosis if the flap is too long or thin. It is not suitable when the proximal skin is thin or scarred.`,
        },
        {
          title: 'MAGPI and glans approximation',
          content: `The **MAGPI** (meatal advancement and glanuloplasty incorporated), described by Duckett, is designed for glanular and some coronal meatuses with a mobile distal urethra and no curvature. The dorsal transverse bar of glans tissue distal to the meatus is incised longitudinally and closed transversely (a Heineke–Mikulicz manoeuvre), which flattens the bar and advances the dorsal meatal edge; the ventral glans wings are then approximated in front of the meatus. The meatus is often not truly terminal, and meatal retraction occurs if the distal urethra is tethered or the case is poorly selected.

The **GAP** (glans approximation procedure), described by Zaontz, is used for a glanular or coronal meatus with a deep glans groove and a wide meatus, as in the megameatus intact prepuce variant. The edges of the groove are de-epithelialised and the glans wings closed over a tubularised groove.

Both are short procedures, often done without urinary diversion, but careful selection is essential.`,
        },
      ],
    },
    {
      title: 'Repair of Proximal Hypospadias',
      content: `Proximal hypospadias is a different operation altogether. The tissues are deficient, the curvature is often significant, the glans is frequently small, and complication rates in all published series are much higher than for distal repairs, often several times higher. There is no consensus on a single best approach; the main choice is between a **single-stage** repair (TIP, onlay island flap, or a transverse preputial island tube) and a **staged** repair (Bracka or Byars), and the decision depends on the curvature after degloving and the quality of the urethral plate.

A practical algorithm:

1. Perform cystoscopy if a utricle is suspected, then deglove and test erection.
2. If the penis is straight or has curvature under about 30 degrees correctable by plication, and the plate is healthy: preserve the plate and perform a TIP repair (with inlay graft if needed) or an onlay island flap.
3. If curvature exceeds about 30 degrees after degloving, divide the plate, correct curvature (with corporotomies and grafting if needed) and perform either a single-stage tube (Duckett or Koyanagi type) or, preferably for many surgeons, a two-stage repair with inner preputial or buccal mucosa grafting.
4. In redo cases, scarred plates, small glans, absence of prepuce or poor general conditions for close follow-up, favour staging.`,
      subsections: [
        {
          title: 'Onlay island flap',
          content: `The onlay island flap (developed by Elder, Duckett and Snyder) preserves the urethral plate as the dorsal wall and uses a rectangle of inner preputial skin, raised as an island on its dartos pedicle, as the ventral wall.

- **Indications**: distal or proximal hypospadias with a preserved but narrow or unhealthy plate, after curvature correction that has not required plate division.
- **Steps**: deglove; mark a transverse rectangle of inner preputial skin of width suitable for the neourethra; separate the dartos pedicle carrying its vessels from the outer preputial skin; button-hole or rotate the pedicle to the ventral side without torsion; suture the flap to each edge of the plate over a stent; cover with the pedicle itself; close glans and skin.
- **Advantages**: a vascularised flap with a low stricture rate; the plate preserves the dorsal blood supply and anchors the urethra.
- **Disadvantages**: technically demanding; risk of diverticulum if the flap is too wide or redundant, ventral skin shortage, penile torsion from the pedicle, and fistula at the proximal anastomosis. A wide flap must be trimmed to the correct width before suturing.`,
        },
        {
          title: 'Transverse preputial island tube',
          content: `When the plate has to be divided, the whole neourethra must be replaced. The **Duckett transverse preputial island flap** tube uses the inner prepuce as a vascularised tube on its dartos pedicle, anastomosed proximally to the native urethra (in an oblique, spatulated fashion to avoid stricture) and brought through a glans tunnel or between the glans wings distally. Modifications include the double-faced island flap (incorporating outer preputial skin), and the **Koyanagi** repair, which uses a parameatal foreskin flap extending around the meatus for very proximal cases.

Tube repairs offer a single-stage solution but are associated with higher rates of proximal anastomotic stricture, diverticulum and fistula than onlay repairs, and many surgeons now reserve them for selected cases or prefer staging. The examiner wants you to know the technique, its indications and its complications, and to show judgement in its use.`,
        },
        {
          title: 'Two-stage repair: Bracka and Byars',
          content: `**Bracka two-stage repair** (popularised by Bracka using free grafts) is the most versatile approach for severe primary and most redo cases.

**First stage**:

1. Deglove and divide the urethral plate and all ventral tethering tissue; split the glans deeply in the midline to create wide glans wings.
2. Correct curvature completely, with corporotomies or grafting if needed.
3. Resite the meatus proximally where the healthy urethra begins if the distal urethra is thin.
4. Lay a full-thickness graft from the inner prepuce (in primary cases with an intact prepuce) or buccal mucosa (when the prepuce is absent or in redo cases, or when lichen sclerosus is present) on the ventral corpora and into the split glans, fixing it with quilting sutures.
5. Apply a tie-over or compressive dressing to immobilise the graft, with catheter drainage for about a week.

**Second stage**, about 6 months later when the graft is soft, supple and well taken: the grafted area is incised in a U shape, tubularised over a stent, covered with a dartos or tunica vaginalis barrier layer, and the glans and skin closed.

Graft contracture or poor take between stages is treated by regrafting before tubularisation. Staging makes each step more predictable, separates the correction of curvature from the urethroplasty, and has lower rates of recurrent curvature, although the total number of anaesthetics is greater and fistula still occurs at the second stage.

The **Byars two-stage repair** uses dorsal preputial flaps transferred ventrally at the first stage (instead of grafts) to provide skin for later tubularisation. It is valuable when grafting is not feasible.`,
        },
        {
          title: 'Torsion, transposition and skin shortage',
          content: `Proximal hypospadias is often accompanied by abnormalities of the shaft skin and scrotum that must be planned for, because they affect the blood supply of flaps and the final appearance.

- **Penile torsion**: most torsion is caused by asymmetric skin and dartos attachments and corrects with complete degloving and realignment of the skin. Persistent torsion can be corrected by rotating a dorsal dartos flap around the shaft in the direction opposite to the twist and fixing it ventrally; corporal derotation sutures are rarely needed.
- **Penoscrotal transposition**: the scrotal halves lie at or above the penile base. Correction uses rotation flaps of the scrotal skin brought below the penis (for example the Glenn–Anderson technique). It is often done at a separate stage, or at the second stage of a staged repair, because simultaneous wide scrotal incisions may compromise the dartos pedicle of an island flap or the vascularity of the neourethra.
- **Bifid scrotum**: a midline scrotoplasty is added when the scrotum is reconstructed.
- **Ventral skin shortage**: dorsal preputial skin is split in the midline and the two halves (Byars flaps) are rotated ventrally to resurface the shaft; after an island flap has used the inner prepuce, the outer prepuce may have to supply this cover.

The examiner may ask you to order these steps. A sensible answer is: correct curvature and torsion first, complete the urethroplasty, and correct marked transposition later unless it is mild and the flap pedicle is not at risk.`,
        },
        {
          title: 'Choosing tissue for urethral substitution',
          content: `| Tissue | Advantages | Disadvantages | Typical use |
| --- | --- | --- | --- |
| Inner preputial skin (flap) | Hairless, thin, vascularised, abundant in uncircumcised boys | Unavailable after circumcision; diverticulum if too wide | Onlay and tube island flaps |
| Inner preputial skin (graft) | Easily harvested, good take | Unavailable after circumcision; contracture | First stage of Bracka, inlay grafts |
| Buccal mucosa (graft) | Hairless, robust, resists lichen sclerosus, used to wet environment | Donor site pain; harvest needs care to avoid Stensen's duct | Redo repairs, post-circumcision cases, lichen sclerosus |
| Bladder mucosa | Abundant | Meatal eversion and prolapse, stenosis | Rarely used now |
| Postauricular skin (graft) | Thin, hairless | Limited supply; less robust in urethra | Occasional salvage |
| Scrotal or hair-bearing skin | Available | Hair, stones, infection; avoid | Not recommended in the urethra |`,
        },
      ],
    },
    {
      title: 'Perioperative Care, Anaesthesia and Dressings',
      content: `Good perioperative care is as important as the urethroplasty. Many fistulae and breakdowns begin with a haematoma, infection, a kinked catheter, bladder spasm or a dislodged dressing.`,
      subsections: [
        {
          title: 'Anaesthesia and analgesia',
          content: `- General anaesthesia with a regional block is standard in children. Options are a **caudal block** (for example bupivacaine 0.25% at 0.5–1 mL/kg, keeping within the maximum safe dose of about 2.5 mg/kg) or a **dorsal penile nerve block**. Some observational studies have reported more complications after caudal blocks for hypospadias repair, possibly from penile engorgement, while others have not; the evidence is conflicting, and both blocks remain in common use.
- Postoperative analgesia: regular paracetamol (15 mg/kg orally every 6 hours; maximum 60–75 mg/kg per day according to the local formulary and never more than 4 g per day; lower limits apply in neonates) and a non-steroidal anti-inflammatory drug such as ibuprofen (5–10 mg/kg orally every 6–8 hours, maximum 30 mg/kg per day, in infants over 3 months) if there is no contraindication.
- **Bladder spasm** is a common cause of distress and leakage around stents; oxybutynin (commonly about 0.1–0.2 mg/kg orally 2–3 times daily, an off-label use in young children, so follow the local formulary) is widely used while the catheter or stent is in place.
- **Adolescents and adults**: postoperative erections can disrupt suture lines and cause pain and bleeding. Measures used include adequate analgesia, ice packs, and in some units anti-androgens or other agents, but practice varies and the evidence is limited.`,
        },
        {
          title: 'Antibiotics',
          content: `A single prophylactic dose of an antibiotic at induction is common practice. Continued postoperative prophylaxis while a stent is in place is widely used, but randomised evidence in distal repairs has not shown a clear reduction in complications, while it does reduce bacteriuria in some studies. Guidelines and units differ. In our setting, where skin preparation, ward hygiene and follow-up may be less controlled, many surgeons give a short postoperative course; whatever you choose, follow your unit protocol and local antibiograms, and avoid prolonged courses without indication.`,
        },
        {
          title: 'Urinary diversion',
          content: `| Option | Use | Notes |
| --- | --- | --- |
| No diversion | Selected very distal repairs (MAGPI, some GAP and TIP) | Some surgeons avoid stents in distal TIP; evidence is mixed |
| Dripping stent (fine feeding tube or silicone stent into the bladder, draining into the nappy) | Most infant repairs | Secured to the glans with a suture; usually left for about 5–10 days |
| Urethral Foley catheter | Older children, adults, proximal and staged repairs | Drains to a bag; risk of balloon-related bladder spasm |
| Suprapubic catheter | Complex redo, adult and selected proximal repairs | Keeps the repair dry; allows trial of voiding before removal |

The stent should be sized to the neourethra (commonly 6–8 Fr in infants) so it does not compress the repair, and it should be well fixed; accidental early removal is a common reason for breakdown.`,
        },
        {
          title: 'Dressings and discharge',
          content: `The ideal dressing provides gentle compression to reduce oedema and haematoma, immobilises the penis against the abdomen, and is easy to remove. Options include a transparent film dressing, a compressive elastic wrap, silicone foam, or a sandwich dressing with the penis held upright on the lower abdomen. Some surgeons use no dressing for distal repairs; randomised studies have not shown that a dressing reduces complications in distal cases, but dressings remain common, especially for proximal repairs and grafts.

Discharge advice covers the care of the stent and nappy (double nappy technique), warning signs of infection, bleeding or a blocked stent, the timing of stent removal, and the follow-up plan. Parents in our setting may live far away and must be told clearly what problems require urgent return.`,
        },
      ],
    },
    {
      title: 'Complications and Their Management',
      content: `Complications are common and must be discussed honestly. They are generally more frequent with proximal hypospadias, a small glans, redo surgery, older age at repair and less experienced surgeons. Long-term follow-up studies show that complications continue to appear after the first year, including at puberty, which is why follow-up should ideally continue until after puberty.

| Complication | Timing | Main causes | Management |
| --- | --- | --- | --- |
| Bleeding and haematoma | Early | Inadequate haemostasis, erections | Compression; evacuation if large |
| Infection and wound breakdown | Early | Poor vascularity, haematoma, contamination | Antibiotics, delay redo at least 6 months |
| Glans dehiscence | Early to late | Small glans, tension, tight closure | Redo glansplasty after healing, often with graft |
| Urethrocutaneous fistula | Early to late | Ischaemia, overlapping suture lines, no barrier layer, distal obstruction | Exclude distal obstruction; layered repair after 6 months |
| Meatal stenosis | Early to late | Tight glans closure, incision onto glans tip, lichen sclerosus | Dilatation, meatotomy or meatoplasty |
| Urethral stricture | Late | Circular anastomosis, ischaemic tube, graft contracture | Urethrotomy rarely effective; staged buccal graft urethroplasty |
| Urethral diverticulum | Late | Oversized flap or tube, distal obstruction | Excise and tailor; relieve obstruction |
| Recurrent or residual curvature | Late, often at puberty | Inadequate correction, scarring | Re-assessment with artificial erection; plication or staged repair |
| Hair in urethra | Late | Hair-bearing tissue used | Depilation, excision and replacement with buccal mucosa |
| Lichen sclerosus (BXO) | Late | Unknown; often after circumcision or repair | Topical steroids early; excision and buccal graft |`,
      subsections: [
        {
          title: 'Urethrocutaneous fistula',
          content: `Fistula is the commonest complication of hypospadias repair. Small fistulae occasionally close spontaneously in the first weeks, but most persist.

Principles of fistula repair:

1. Wait at least 6 months after the last operation for tissues to soften and inflammation to settle.
2. Always assess the **distal urethra and meatus**: a fistula proximal to a stenosis or stricture will recur unless the obstruction is treated. Calibrate the urethra with bougies or a catheter at the start of the repair.
3. Inject fluid through the meatus with proximal compression, or methylene blue, to identify all openings.
4. Excise the fistula tract, close the urethral opening with fine inverting absorbable sutures, and cover with a **vascularised barrier layer** (local dartos flap, de-epithelialised skin or tunica vaginalis).
5. Close the skin with non-overlapping suture lines, using local advancement or rotation flaps.
6. Large fistulae, multiple fistulae, fistulae at the coronal sulcus with a thin glans bridge, and fistulae with a poor surrounding urethra are better treated by redoing the distal urethroplasty (for example a TIP or a staged repair) than by simple closure.

Urinary diversion after fistula repair varies; many surgeons use a short-term stent or catheter, particularly for larger repairs.`,
        },
        {
          title: 'Meatal stenosis and stricture',
          content: `**Meatal stenosis** presents with straining, a thin forceful stream, spraying, or ballooning of the urethra; it may cause a proximal fistula or diverticulum. Early mild stenosis after TIP may respond to gentle dilatation or calibration by the parents with a lubricated catheter tip; persistent stenosis needs a ventral meatotomy or formal meatoplasty, and the repair should be inspected for lichen sclerosus.

**Urethral stricture** usually occurs at the proximal anastomosis of a tube repair or along a contracted graft. Symptoms include poor stream, straining, recurrent urinary infection and incomplete emptying; uroflowmetry shows a plateau curve, and retrograde urethrography or urethroscopy defines the length. Dilatation and internal urethrotomy have poor long-term success in hypospadias strictures, and definitive management is usually a staged excision and buccal mucosa graft urethroplasty.`,
        },
        {
          title: 'Diverticulum and lichen sclerosus',
          content: `A **urethral diverticulum** is a saccular dilatation of the neourethra, causing ballooning during voiding and post-void dribbling. It results from a redundant flap or tube, often aggravated by distal obstruction. Repair involves exclusion or treatment of distal obstruction, excision of the redundant wall, tailoring of the urethra to a uniform calibre, and a barrier layer.

**Balanitis xerotica obliterans**, also called genital lichen sclerosus, causes white, sclerotic, contracting changes of the glans, meatus and neourethra. It is an important cause of late failure, meatal stenosis and stricture, and is more common in redo patients and adolescents. Biopsy confirms it. Early disease may respond to potent topical corticosteroids; established disease is treated by excision of the affected tissue and reconstruction with **buccal mucosa**, which is resistant to recurrence, usually in stages. Genital skin or preputial grafts should not be used in the presence of lichen sclerosus.`,
        },
        {
          title: 'The hypospadias cripple and redo surgery',
          content: `The term **hypospadias cripple**, coined by Horton and Devine in 1970 to describe a patient left with multiple failed repairs, scarring, fistulae, stricture, curvature and a deficient penile skin, is still used, although many prefer a more respectful phrase such as failed hypospadias. These patients are best managed in units with experience of redo surgery.

Principles of redo surgery:

1. Comprehensive assessment of the urethra, glans, skin, curvature and patient expectations, often with examination under anaesthesia and urethroscopy.
2. Wait for the tissues to mature.
3. Excise all scarred and unhealthy urethra and tissue rather than trying to salvage it.
4. Correct curvature completely.
5. Use healthy, vascularised or grafted tissue, most often buccal mucosa, in a staged approach.
6. Provide generous barrier layers, often tunica vaginalis, and fresh skin cover, which may require scrotal or other flaps.
7. Address psychological and sexual concerns, which are frequent in adolescents and adults with failed repairs.`,
        },
      ],
    },
    {
      title: 'Outcomes, Special Groups and Resource-Limited Practice',
      content: `Long-term studies of adults who had hypospadias repair as children report that most are satisfied with function, but there is a measurable rate of dissatisfaction with penile appearance (especially size and meatal appearance), lower urinary flow rates than controls, post-void dribbling and spraying, and in some, ejaculatory problems and psychosexual concerns. Proximal hypospadias carries a higher risk of adult problems, including persistent curvature and lower sexual satisfaction. Fertility is generally preserved when the testes are normal, but men with proximal hypospadias, undescended testes or DSD may have reduced fertility.

Follow-up should ideally continue through toilet training and puberty, with assessment of the stream, the meatus, the presence of fistula and the straightness of erections, using a structured tool such as the HOSE score.`,
      subsections: [
        {
          title: 'Older children, adolescents and adults',
          content: `Late presentation is common in Nigeria and West Africa. Repair in older children and adults is feasible but is associated with higher complication rates. Particular issues are:

- **Nocturnal and spontaneous erections** after puberty, which strain the suture lines and cause pain and bleeding.
- Larger, more scarred penis with greater blood loss and oedema.
- Hair-bearing skin on the ventral shaft, which must not be incorporated in the urethra.
- Higher rates of lichen sclerosus in previously operated patients.
- Psychological issues, including shame, delayed marriage and fear of infertility; sensitive counselling is essential.
- A greater role for staged repairs with buccal mucosa, suprapubic diversion and longer catheterisation.

Adults with distal hypospadias and a straight penis who void well and have satisfactory intercourse may reasonably choose no surgery after counselling; the anomaly is not a disease that must be corrected.`,
        },
        {
          title: 'The circumcised child',
          content: `A child who was circumcised before the hypospadias was recognised, or deliberately circumcised in ignorance, has lost the inner prepuce that would have been used for flaps, grafts and skin cover. Circumcision may also have injured the glans or distal urethra.

Approach:

- If the plate is healthy and the curvature mild, a TIP repair remains possible, using dartos from the shaft for the barrier layer and careful skin redistribution.
- If the plate is unhealthy or curvature requires plate division, use a **staged repair with buccal mucosa**.
- Skin cover may require mobilisation of the remaining shaft skin or scrotal flaps.

Prevention is far better than treatment: every birth attendant, nurse, doctor and traditional circumciser should be taught that a baby with an abnormal foreskin or meatus must not be circumcised but referred. This is a public health message worth repeating in every examination answer about hypospadias in West Africa.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `- **Training and case volume**: outcomes improve with experience; concentrate proximal and redo cases in a few surgeons within a unit, and audit results.
- **Magnification**: surgical loupes are adequate for nearly all repairs; a microscope is not required.
- **Sutures**: fine absorbable sutures (6-0 or 7-0) are essential and should be planned for in advance, as their availability is not always assured; avoid using heavy or non-absorbable sutures on the urethra.
- **Stents**: a sterile fine infant feeding tube can serve as a dripping stent when commercial stents are not available.
- **Investigations**: arrange karyotyping and key hormone assays through regional laboratories for suspected DSD; never operate on ambiguous genitalia before investigation.
- **Follow-up**: give the family a clear written plan, use telephone or messaging follow-up where travel is difficult, and teach parents what a good stream looks like and how to recognise a fistula or a blocked stent.
- **Staging**: in a setting where follow-up may be lost, consider carefully whether a two-stage plan will be completed; a well-executed single-stage repair may be preferable when the anatomy allows, but a gamble on a single-stage repair in severe proximal cases often produces worse results than a completed staged repair.
- **Outreach and surgical missions**: visiting teams should operate within the local unit, involve local surgeons and leave a follow-up plan, so that complications can be managed after they leave.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Hypospadias is a field defect of the ventral penis: ectopic meatus, divided spongiosum, ventral curvature and a hooded prepuce, sometimes with penoscrotal transposition, torsion and a small glans.',
    'It occurs in roughly 1 in 200–300 male births in European and North American registries; there are no reliable population-based figures for Nigeria, and West African series emphasise late presentation and prior circumcision.',
    'Urethral fold fusion under the influence of DHT occurs between about the eighth and sixteenth weeks; arrest at any point produces a meatus at that point, and the glanular urethra forms last, so distal forms are the commonest.',
    'The meatus should be classified after degloving; the GMS score (glans, meatus, shaft curvature, total 3–12) predicts difficulty and complications better than meatal position alone.',
    'Hypospadias with an undescended or impalpable testis, a proximal meatus, micropenis or genital ambiguity requires DSD evaluation before surgery, and 46,XX CAH must be excluded urgently when both gonads are impalpable.',
    'Repair is usually recommended between 6 and 18 months of age; the operation remains worthwhile at any age but complications are more frequent in older children and adults.',
    'Correct curvature before urethroplasty: degloving first, dorsal midline plication for residual curvature under about 30 degrees, and plate division with or without corporotomy for greater curvature.',
    'The TIP repair is the workhorse for distal hypospadias, giving a slit-like meatus; its success depends on deep plate incision, tension-free tubularisation, a barrier layer and a tension-free glans closure.',
    'Severe proximal and redo cases are generally best managed by a two-stage repair with inner preputial or buccal mucosa grafts, with the second stage about 6 months after the first.',
    'A vascularised barrier layer (dartos, spongioplasty or tunica vaginalis) and non-overlapping suture lines are the most effective ways to reduce fistula.',
    'Before repairing any fistula, exclude distal obstruction; repair after at least 6 months with excision, layered closure and a barrier layer.',
    'Lichen sclerosus is a major cause of late failure and should be treated with excision and buccal mucosa, never with genital skin grafts.',
    'Babies with an abnormal foreskin or meatus must not be circumcised; prevention of post-circumcision hypospadias is a key message in West African practice.',
  ],
  examTips: [
    'In the clinical examination, describe a case systematically: meatal position, stenosis, glans size and groove, plate, curvature, prepuce, raphe, torsion, scrotum, testes, and any hernia; then summarise with a GMS score and an operative plan.',
    'Always palpate the testes and say aloud that you would investigate for a DSD if either is impalpable; examiners frequently test this.',
    'Be prepared to draw the TIP repair incisions, the onlay island flap pedicle and the two stages of a Bracka repair.',
    'State the curvature algorithm in order: degloving, artificial erection, dorsal plication at 12 o\'clock for mild residual curvature, plate division and corporotomy or grafting for severe curvature.',
    'When asked about fistula, start with "exclude distal obstruction" before describing the closure technique.',
    'When asked about epidemiology in Nigeria, say that population data are lacking and describe what hospital series show, rather than inventing figures.',
    'Mention validated outcome tools such as the HOSE score and PPPS when discussing results and audit; it shows maturity.',
  ],
  clinicalPearls: [
    'The urethral plate is healthy, vascularised tissue, not scar; preserving it is usually the best way to build a good urethra.',
    'A thin distal urethra proximal to the meatus is often revealed only after degloving, so the true meatal position may be more proximal than it looked in clinic.',
    'Do not trust the eye for curvature; always perform an artificial erection after degloving and after each corrective step.',
    'Place dorsal plication sutures in the midline at 12 o\'clock, where there are no nerves, to protect the neurovascular bundles at 11 and 1 o\'clock.',
    'A redundant onlay flap or tube becomes a diverticulum; trim flaps to a uniform calibre before suturing.',
    'A fistula appearing years after a successful repair should prompt a search for meatal stenosis or lichen sclerosus.',
    'In the post-circumcision or redo patient, buccal mucosa is the most reliable substitute tissue and resists lichen sclerosus.',
    'A secure stent, a well-placed dressing and control of bladder spasm prevent many early breakdowns.',
  ],
  commonMistakes: [
    'Circumcising a baby with a hooded prepuce or abnormal meatus, destroying the tissue needed for repair.',
    'Operating on a child with hypospadias and impalpable testes without first excluding a disorder of sex development, especially congenital adrenal hyperplasia.',
    'Classifying the meatus in clinic and planning a distal repair without considering that the urethra may need to be excised back after degloving.',
    'Failing to perform an artificial erection, leaving residual curvature that becomes obvious at puberty.',
    'Plicating a severe curvature in a small penis, producing a straight but noticeably short organ, when plate division and staging were indicated.',
    'Omitting a barrier layer or overlapping the urethral and skin suture lines, which greatly increases fistula risk.',
    'Repairing a fistula without calibrating the distal urethra and treating meatal stenosis, so the fistula recurs.',
    'Using hair-bearing scrotal skin for the neourethra, or genital skin grafts in a patient with lichen sclerosus.',
    'Attempting a single-stage repair in a severe proximal or multiply operated case when a staged repair would be more reliable.',
  ],
  references: [
    'Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020 (chapters on hypospadias and disorders of sex development).',
    'Neligan PC, editor. Plastic Surgery. 4th ed. Elsevier; 2018 (chapters on hypospadias and genital reconstruction).',
    'Hadidi AT, Azmy AF, editors. Hypospadias Surgery: An Illustrated Guide. Berlin: Springer; 2004.',
    'Snodgrass W. Tubularized, incised plate urethroplasty for distal hypospadias. J Urol. 1994;151(2):464–465.',
    'Bracka A. Hypospadias repair: the two-stage alternative. Br J Urol. 1995;76 Suppl 3:31–41.',
    'Duckett JW. Transverse preputial island flap technique for repair of severe hypospadias. Urol Clin North Am. 1980;7(2):423–430.',
    'Baskin LS, Ebbers MB. Hypospadias: anatomy, etiology, and technique. J Pediatr Surg. 2006;41(3):463–472.',
    'Merriman LS, Arlen AM, Broecker BH, Smith EA, Kirsch AJ, Elmore JM. The GMS hypospadias score: assessment of inter-observer reliability and correlation with post-operative complications. J Pediatr Urol. 2013;9(6):707–712.',
    'Holland AJ, Smith GH, Ross FI, Cass DT. HOSE: an objective scoring system for evaluating the results of hypospadias surgery. BJU Int. 2001;88(3):255–258.',
    'Kaefer M, Diamond D, Hendren WH, et al. The incidence of intersexuality in children with cryptorchidism and hypospadias: stratification based on gonadal palpability and meatal position. J Urol. 1999;162(3 Pt 2):1003–1006.',
    'American Academy of Pediatrics. Timing of elective surgery on the genitalia of male children with particular reference to the risks, benefits, and psychological effects of surgery and anesthesia. Pediatrics. 1996;97(4):590–594.',
    'Lee PA, Houk CP, Ahmed SF, Hughes IA. Consensus statement on management of intersex disorders. Pediatrics. 2006;118(2):e488–e500.',
    'Springer A, van den Heijkant M, Baumann S. Worldwide prevalence of hypospadias. J Pediatr Urol. 2016;12(3):152.e1–152.e7.',
    'European Association of Urology / European Society for Paediatric Urology. EAU Guidelines on Paediatric Urology: Hypospadias. Arnhem: EAU; updated annually.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A 9-month-old boy has a subcoronal meatus, a hooded prepuce and both testes descended. His growth is normal and there is no family history of genital anomalies. His mother asks what tests are needed before surgery. What is the most appropriate response?`,
      options: [
        'Karyotype and serum 17-hydroxyprogesterone',
        'Renal and bladder ultrasound and micturating cystourethrogram',
        'No specific investigation beyond routine preanaesthetic assessment',
        'Serum testosterone and DHT after hCG stimulation',
        'Genitogram to exclude an enlarged prostatic utricle',
      ],
      correctAnswer: 2,
      explanation: `Isolated distal hypospadias with both testes descended and no other anomalies needs no endocrine, genetic or imaging work-up; the yield is very low. Karyotype and 17-OHP are indicated when a testis is impalpable or the genitalia are ambiguous. Upper tract imaging is reserved for proximal cases, other anomalies or urinary infection. hCG stimulation tests belong to the evaluation of 46,XY DSD. A genitogram is considered in proximal hypospadias when a utricle is suspected, not in a subcoronal case.`,
    },
    {
      id: 'q2',
      question: `A 3-day-old baby has a penoscrotal meatus, a bifid scrotum and no palpable gonads in the scrotum or inguinal canals. He is feeding poorly. Which is the most urgent priority?`,
      options: [
        'Serum electrolytes and 17-hydroxyprogesterone with urgent paediatric endocrine review',
        'Book a first-stage hypospadias repair at 6 months',
        'Inguinal exploration to locate the testes',
        'Advise circumcision to improve hygiene',
        'Give intramuscular testosterone to enlarge the phallus',
      ],
      correctAnswer: 0,
      explanation: `Proximal hypospadias with bilateral impalpable gonads must be treated as a possible 46,XX congenital adrenal hyperplasia, which can present with a life-threatening salt-wasting crisis in the first weeks; poor feeding is a warning sign. Electrolytes, 17-OHP and karyotype, with endocrine input, come first. Planning repair or exploring the groin before diagnosis is premature. Circumcision is contraindicated. Testosterone would be inappropriate before the diagnosis and sex of rearing are established.`,
    },
    {
      id: 'q3',
      question: `During a distal hypospadias repair, degloving and artificial erection reveal 20 degrees of residual ventral curvature with a healthy urethral plate in a normal-sized penis. What is the most appropriate next step?`,
      options: [
        'Divide the urethral plate and convert to a two-stage repair',
        'Ventral corporotomy with dermal graft',
        'Accept the curvature as it will correct with growth',
        'Dorsal midline plication and proceed with plate-preserving urethroplasty',
        'Transverse preputial island tube urethroplasty',
      ],
      correctAnswer: 3,
      explanation: `Residual curvature under about 30 degrees after degloving is corrected by dorsal plication in the midline, where there are no nerves, allowing the plate to be preserved for a TIP or onlay repair. Dividing the plate and corporotomy with grafting are reserved for more severe curvature. Curvature does not reliably correct with growth and often becomes more obvious at puberty. A tube repair is needed only when the plate has been divided, which is unnecessary here.`,
    },
    {
      id: 'q4',
      question: `A resident asks why dorsal plication sutures for chordee should be placed at the 12 o'clock position on the tunica albuginea. Which anatomical fact best explains this?`,
      options: [
        'The deep dorsal vein lies laterally at 3 and 9 o\'clock',
        'The dorsal neurovascular bundles lie at about 11 and 1 o\'clock, sparing the midline',
        'The tunica albuginea is thickest at 6 o\'clock',
        'The cavernosal arteries run in the dorsal midline',
        'The urethral plate lies dorsally in hypospadias',
      ],
      correctAnswer: 1,
      explanation: `Anatomical studies of the fetal and hypospadiac penis show the dorsal nerves fanning out from about 11 and 1 o'clock, leaving the 12 o'clock position free of nerves, so midline plication protects sensation. The deep dorsal vein is midline, not lateral. Tunica thickness at 6 o'clock is irrelevant to dorsal plication. The cavernosal arteries run centrally within each corpus. The urethral plate lies ventrally in hypospadias, not dorsally.`,
    },
    {
      id: 'q5',
      question: `An 8-month-old boy has a coronal meatus, a well-grooved glans of good size and a healthy urethral plate 6 mm wide. There is no curvature after degloving. Which operation is most appropriate?`,
      options: [
        'MAGPI',
        'Bracka two-stage repair',
        'Transverse preputial island tube',
        'Koyanagi repair',
        'Tubularised incised plate urethroplasty',
      ],
      correctAnswer: 4,
      explanation: `A coronal meatus with a healthy, grooved plate and no curvature is ideal for a TIP repair; the midline relaxing incision allows a narrow plate to be tubularised without tension and gives a slit-like meatus. MAGPI is for glanular meatuses with a mobile urethra and has a high retraction rate at the corona. Two-stage, tube and Koyanagi repairs are for severe proximal cases or when the plate must be divided, and would be excessive here.`,
    },
    {
      id: 'q6',
      question: `Six months after a TIP repair, a 2-year-old has a small urethrocutaneous fistula at the coronal sulcus. His mother reports a thin, forceful stream and straining. What is the most important step before closing the fistula?`,
      options: [
        'Calibrate the meatus and distal urethra and treat any stenosis',
        'Start a course of oral antibiotics for 6 weeks',
        'Inject methylene blue to confirm a single fistula',
        'Wait a further 12 months for spontaneous closure',
        'Perform a renal ultrasound',
      ],
      correctAnswer: 0,
      explanation: `A thin, forceful stream with straining suggests meatal stenosis, which raises intraurethral pressure and both causes and sustains fistulae. Unless the distal obstruction is treated, fistula closure will fail. Methylene blue helps to find all openings but is secondary. Prolonged antibiotics have no role without infection. A fistula persisting at 6 months will rarely close spontaneously. Renal ultrasound does not address the cause of this complication.`,
    },
    {
      id: 'q7',
      question: `During a proximal hypospadias repair, curvature of 50 degrees persists after complete degloving and dissection of the urethral plate off the corpora. The prepuce is intact. What is the most appropriate strategy?`,
      options: [
        'Multiple dorsal plications and a TIP repair',
        'Mathieu perimeatal flap',
        'Divide the plate, correct curvature fully and perform a staged repair with inner preputial graft',
        'Onlay island flap over the preserved plate',
        'Accept the curvature and complete a TIP repair',
      ],
      correctAnswer: 2,
      explanation: `Curvature over about 30 degrees after degloving requires division of the plate, with corporotomies or grafting if needed, followed by a substitution urethroplasty; a staged Bracka repair with inner preputial graft is a reliable choice. Plicating 50 degrees shortens the penis considerably. A Mathieu flap is a distal repair with no curvature correction. An onlay needs a preserved plate, which is incompatible with this curvature. Accepting the curvature guarantees a poor adult result.`,
    },
    {
      id: 'q8',
      question: `Which factor is most consistently associated with an increased risk of hypospadias in epidemiological studies?`,
      options: [
        'High birth weight',
        'Maternal sickle cell trait',
        'Maternal multiparity',
        'Paternal age over 40 years',
        'Fetal growth restriction and low birth weight',
      ],
      correctAnswer: 4,
      explanation: `Being small for gestational age is one of the most consistent associations with hypospadias, thought to reflect placental insufficiency and reduced placental hCG stimulation of fetal testosterone production during urethral development. High birth weight is not a risk factor. Maternal sickle cell trait has no established link. Multiparity and advanced paternal age are not consistently associated, unlike assisted reproduction, family history and maternal progestin exposure, which have been reported.`,
    },
    {
      id: 'q9',
      question: `A 4-year-old was circumcised by a traditional circumciser in infancy. He has a midshaft meatus, a scarred narrow urethral plate and 40 degrees of curvature after degloving. Which approach is most appropriate?`,
      options: [
        'Onlay island flap from the residual shaft skin',
        'Plate division, curvature correction and two-stage repair with buccal mucosa graft',
        'Transverse preputial island tube',
        'MAGPI with dorsal plication',
        'Mathieu flap with dorsal plication',
      ],
      correctAnswer: 1,
      explanation: `The prepuce has been lost, the plate is scarred and curvature exceeds 30 degrees, so the plate must be divided and a substitute provided; buccal mucosa in a staged repair is the most reliable option. An onlay and a preputial tube require preputial tissue that no longer exists. MAGPI and Mathieu are distal repairs for straight penises with healthy tissue, and plicating 40 degrees would shorten the penis.`,
    },
    {
      id: 'q10',
      question: `Four years after an onlay island flap repair, a boy has ballooning of the ventral penis during voiding and post-void dribbling. Calibration shows a normal-calibre meatus. What is the most likely diagnosis?`,
      options: [
        'Urethrocutaneous fistula',
        'Lichen sclerosus of the meatus',
        'Proximal anastomotic stricture',
        'Urethral diverticulum from a redundant flap',
        'Recurrent ventral curvature',
      ],
      correctAnswer: 3,
      explanation: `Ventral ballooning on voiding with post-void dribbling and a normal meatus indicates a urethral diverticulum, typically from an onlay flap or tube that was too wide. A fistula leaks urine through the skin rather than ballooning. Lichen sclerosus and meatal stenosis would show a narrowed meatus. An onlay over a preserved plate has no circumferential anastomosis, so an anastomotic stricture is unlikely. Recurrent curvature is noted during erection, not voiding.`,
    },
    {
      id: 'q11',
      question: `A 14-year-old with three failed hypospadias repairs has a white, sclerotic, narrowed meatus and distal urethra. Biopsy confirms lichen sclerosus. Which tissue is preferred for reconstruction?`,
      options: [
        'Penile shaft skin flap',
        'Buccal mucosa graft',
        'Postauricular skin graft',
        'Scrotal skin flap',
        'Bladder mucosa graft',
      ],
      correctAnswer: 1,
      explanation: `In lichen sclerosus the affected tissue must be excised and replaced with buccal mucosa, which is hairless, adapted to a wet environment and resistant to recurrence of the disease. Genital skin, including shaft and scrotal skin, is prone to recurrence, and scrotal skin is also hair-bearing. Postauricular skin is less robust in the urethra. Bladder mucosa tends to prolapse and stenose at the meatus and is now rarely used.`,
    },
    {
      id: 'q12',
      question: `A visiting surgeon proposes a single-stage repair for a 2-year-old with perineal hypospadias and severe curvature at a hospital where families often fail to return. Which statement best reflects sound judgement?`,
      options: [
        'Single-stage repair is always superior because it avoids a second anaesthetic',
        'Staged repair should be abandoned in all low-resource settings',
        'Defer surgery until adulthood when follow-up is easier',
        'Perform a MAGPI to improve the stream first',
        'Weigh the risks of each option; a single-stage gamble often fails, so a staged repair with a firm follow-up plan is usually more reliable',
      ],
      correctAnswer: 4,
      explanation: `Severe proximal hypospadias has high complication rates with single-stage repairs, and failure in a setting with poor follow-up may leave a worse problem. A staged repair, planned with a robust follow-up arrangement, is usually more predictable. Single-stage repair is not always superior. Abandoning staging everywhere ignores its value. Deferring to adulthood increases complications and psychological harm. MAGPI is a glanular procedure with no role here.`,
    },
    {
      id: 'q13',
      question: `A healthy term boy has distal shaft hypospadias. His parents ask about the ideal age for repair. Which recommendation is most appropriate?`,
      options: [
        'Between about 6 and 18 months of age',
        'In the neonatal period before discharge',
        'After toilet training, at about 4 years',
        'At school entry, around 6 years',
        'After puberty, when the penis has grown',
      ],
      correctAnswer: 0,
      explanation: `Most guidelines, following the American Academy of Pediatrics statement, recommend repair between about 6 and 18 months, when anaesthesia is safe, healing is good, nappies simplify care and genital awareness has not developed. Neonatal repair carries higher anaesthetic risk and offers no advantage. Delaying to toilet training or school age exposes the child to psychological effects of surgery and the anomaly. Post-pubertal repair has more complications from erections.`,
    },
    {
      id: 'q14',
      question: `In the GMS hypospadias score, a boy has a small glans with a narrow plate (3), a coronal meatus (2) and 40 degrees of curvature (3). How is his total best interpreted?`,
      options: [
        'Total 6, mild, low risk',
        'Total 7, mild, low risk',
        'Total 9, severe, high risk',
        'Total 8, moderate, intermediate risk',
        'Total 10, severe, high risk',
      ],
      correctAnswer: 3,
      explanation: `The GMS score adds glans, meatus and shaft components, each scored 1–4. Here 3 plus 2 plus 3 gives 8, which lies in the moderate group (7–9) with an intermediate complication risk. Totals of 3–6 are mild and 10–12 severe. Totals of 6 or 7 reflect miscounting, and calling 9 severe misplaces the upper limit of the moderate band. The example shows that a coronal meatus can still be a moderately difficult repair.`,
    },
    {
      id: 'q15',
      question: `Which statement about the urethral plate in hypospadias is most accurate?`,
      options: [
        'It is fibrous scar tissue and the main cause of chordee',
        'It should always be excised to achieve straightening',
        'It is well vascularised and innervated and can be incised deeply in the midline without devascularisation',
        'It is derived from the labioscrotal swellings',
        'It lies dorsal to the corpora cavernosa',
      ],
      correctAnswer: 2,
      explanation: `Anatomical studies show that the urethral plate has a rich blood and nerve supply, which allows a deep midline relaxing incision, the basis of the TIP repair. It is not fibrous scar, and most curvature is due to skin, dartos and dysplastic spongiosum rather than the plate, so routine excision is unnecessary. The plate derives from the urogenital sinus endoderm, not the labioscrotal swellings, and lies ventral to the corpora.`,
    },
    {
      id: 'q16',
      question: `A 22-year-old man with untreated subcoronal hypospadias, a straight penis on erection, a forward stream and a satisfactory sexual life asks whether he must have surgery before his wedding. What is the best advice?`,
      options: [
        'Surgery is mandatory because the condition causes infertility',
        'He should have a two-stage buccal graft repair',
        'He needs a karyotype before any decision',
        'Surgery is optional after counselling, since function is satisfactory and adult repair carries more complications',
        'He should have a MAGPI to prevent future renal damage',
      ],
      correctAnswer: 3,
      explanation: `Distal hypospadias with a straight penis and good voiding and sexual function does not require repair; adult surgery has higher complication rates, so the decision should rest on informed choice after counselling. Distal hypospadias with normal testes does not cause infertility. A two-stage buccal repair is excessive. Karyotype is not needed for isolated distal hypospadias with descended testes. Distal hypospadias does not damage the kidneys.`,
    },
    {
      id: 'q17',
      question: `After a first-stage Bracka repair with an inner preputial graft, when is the second stage usually performed?`,
      options: [
        'About 6 months later, once the graft is soft and supple',
        'Two weeks later, after graft take is confirmed',
        'At the time of stent removal',
        'After puberty, to allow penile growth',
        'Only if the first stage results in a fistula',
      ],
      correctAnswer: 0,
      explanation: `The second stage of a Bracka repair is generally performed about 6 months after the first, when the graft has matured and is soft, supple and well vascularised, which allows tubularisation without tension. Operating at two weeks would handle immature, oedematous tissue. Stent removal is not a stage of the repair. Waiting until puberty leaves a boy with a proximal meatus through childhood. The second stage is a planned part of the repair, not a salvage.`,
    },
    {
      id: 'q18',
      question: `Which measure is most effective in reducing the risk of urethrocutaneous fistula after a TIP repair?`,
      options: [
        'Routine use of a urethral Foley catheter for 3 weeks',
        'Prolonged postoperative antibiotic prophylaxis',
        'Covering the neourethra with a vascularised dartos or spongiosal barrier layer',
        'Use of non-absorbable skin sutures',
        'Preoperative testosterone for every child',
      ],
      correctAnswer: 2,
      explanation: `A vascularised barrier layer between the urethroplasty and the skin, such as a dartos flap or spongioplasty, consistently reduces fistula rates by preventing overlapping suture lines and supporting healing. Prolonged catheterisation and long antibiotic courses have not been shown to reduce fistula in distal repairs. Non-absorbable skin sutures add removal difficulty and suture tracks. Preoperative testosterone is selective and its effect on complications is uncertain.`,
    },
    {
      id: 'q19',
      question: `A 2-year-old has a glanular meatus with a wide fish-mouth opening, discovered at circumcision of an apparently normal foreskin. There is no curvature. What is this variant and its typical repair?`,
      options: [
        'Chordee without hypospadias; dorsal plication',
        'Epispadias; Cantwell–Ransley repair',
        'Penoscrotal hypospadias; Koyanagi repair',
        'Hypospadias sine hypospadias; urethral plate division',
        'Megameatus intact prepuce; glans approximation or pyramid procedure',
      ],
      correctAnswer: 4,
      explanation: `A wide glanular or coronal meatus with a complete, normal foreskin, usually discovered at circumcision and without curvature, is the megameatus intact prepuce variant, repaired by GAP, the pyramid procedure or a TIP-type repair. Chordee without hypospadias has an orthotopic meatus with curvature. Epispadias is dorsal. A Koyanagi repair is for very proximal cases. Hypospadias sine hypospadias features a normally sited meatus with a hypoplastic urethra and curvature.`,
    },
    {
      id: 'q20',
      question: `An infant is having a distal hypospadias repair. Regarding the choice of regional block, which statement is most accurate?`,
      options: [
        'Caudal block is contraindicated in all hypospadias repairs',
        'Both caudal and dorsal penile blocks are used; studies linking caudal block to complications are conflicting',
        'Dorsal penile block causes glans necrosis and should be avoided',
        'Regional blocks are unnecessary because hypospadias repair is painless',
        'Only intravenous opioids are acceptable for analgesia',
      ],
      correctAnswer: 1,
      explanation: `Caudal and dorsal penile blocks are both widely used. Some observational studies associated caudal blocks with more complications, perhaps from penile engorgement, but others found no difference, so the evidence remains conflicting rather than prohibitive. Dorsal penile block does not cause glans necrosis when performed correctly with plain local anaesthetic. The operation is painful and regional anaesthesia reduces opioid needs, so relying on intravenous opioids alone is inferior practice.`,
    },
    {
      id: 'q21',
      question: `Five years after a Duckett transverse preputial island tube repair, a boy has a poor stream and recurrent urinary infection. The meatus calibrates easily with a bougie appropriate for his age, and uroflowmetry shows a flat plateau-shaped curve. Where is the most likely site of the problem?`,
      options: [
        'The glans wings',
        'The bladder neck',
        'The prostatic utricle',
        'The meatus',
        'The proximal anastomosis between the tube and the native urethra',
      ],
      correctAnswer: 4,
      explanation: `A plateau-shaped flow curve indicates a fixed stricture, and in a tube repair the commonest site is the circumferential proximal anastomosis between the island tube and the native urethra. Meatal stenosis also occurs after tube repairs but has been excluded here by easy calibration. Glans dehiscence causes a proximal meatus, not obstruction. The bladder neck and utricle are not the usual sites of obstruction after hypospadias repair.`,
    },
    {
      id: 'q22',
      question: `A 16-year-old has a successful distal repair but complains that his penis bends downward on erection. As a child, no artificial erection test was performed. What is the most likely explanation and next step?`,
      options: [
        'Peyronie disease; observe',
        'Psychogenic perception; reassure only',
        'Residual ventral curvature; assess with artificial erection and correct by plication or staged repair',
        'Urethral diverticulum; excise',
        'Penile torsion; detorsion by skin rerouting',
      ],
      correctAnswer: 2,
      explanation: `Curvature that was never measured with an artificial erection is often missed in childhood and becomes evident at puberty. It should be assessed objectively with an artificial or pharmacological erection and corrected by plication if mild, or by plate division and staged repair if severe. Peyronie disease is rare at this age. Reassurance alone ignores a real deformity. A diverticulum causes ballooning on voiding, and torsion produces rotation rather than ventral bending.`,
    },
    {
      id: 'q23',
      question: `Which embryological event is primarily responsible for formation of the penile urethra?`,
      options: [
        'Fusion of the labioscrotal swellings',
        'Fusion of the urethral folds over the urethral groove under the influence of DHT',
        'Descent of the testes through the inguinal canal',
        'Regression of the Müllerian ducts under AMH',
        'Division of the cloaca by the urorectal septum',
      ],
      correctAnswer: 1,
      explanation: `The penile urethra forms when the urethral folds fuse over the urethral groove in a proximal to distal direction between about the eighth and sixteenth weeks, driven by DHT acting through the androgen receptor. Labioscrotal fusion forms the scrotum. Testicular descent is a later, separate process. AMH causes Müllerian regression, and its deficiency may leave a utricle but does not form the urethra. Division of the cloaca precedes genital tubercle development.`,
    },
    {
      id: 'q24',
      question: `A 10-month-old with a proximal shaft meatus has a small glans, 12 mm wide, and a short penis. The surgeon is considering preoperative hormonal stimulation. Which statement is most accurate?`,
      options: [
        'Its use is selective and evidence on complications is conflicting; regimens differ between units',
        'It is mandatory before every hypospadias repair',
        'It has been proven to halve the fistula rate in randomised trials',
        'It is contraindicated in all children under 2 years',
        'It permanently increases adult penile length',
      ],
      correctAnswer: 0,
      explanation: `Preoperative androgens are used selectively when the glans is small or the penis short, to increase glans size, but studies disagree on whether they reduce complications, and some report more bleeding or complications if surgery follows too closely. Regimens differ between units. It is not mandatory. No robust trial evidence shows it halves fistula rates. It is commonly used in infants, so it is not contraindicated under 2 years, and it does not increase adult length.`,
    },
    {
      id: 'q25',
      question: `A surgeon is auditing her hypospadias results and wants a validated, surgeon-rated tool that scores meatal location and shape, stream, straightness on erection and fistula. Which tool should she use?`,
      options: [
        'Pediatric Penile Perception Score',
        'GMS score',
        'Glasgow Outcome Scale',
        'HOSE score',
        'Barcat classification',
      ],
      correctAnswer: 3,
      explanation: `The HOSE score, described by Holland and colleagues, is a surgeon-rated outcome tool scoring meatal location, meatal shape, urinary stream, straightness on erection and fistula, with a maximum of 16. The PPPS assesses perceived appearance by parents, children and surgeons. The GMS score grades preoperative anatomy to predict difficulty, not outcome. The Glasgow Outcome Scale is for brain injury. The Barcat classification describes meatal position after degloving.`,
    },
  ],
};

export default article;
