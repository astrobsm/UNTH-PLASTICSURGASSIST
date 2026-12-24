import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Scrotal Swellings and Pain: The Acute Scrotum and the Scrotal Mass`,

  overview: `It is two o'clock in the morning in the Children's Emergency Room at UNTH. A 14-year-old boy from Abakaliki was woken from sleep by severe pain in his left testis and has vomited twice. His mother first took him to a patent medicine store, where he was given an analgesic injection, and they arrived at the hospital five hours after the pain began. Down the corridor in the adult emergency unit, a 58-year-old diabetic trader has a black, foul-smelling patch on his scrotum and a heart rate of 124 per minute. On the surgical outpatient list later that morning there will be a 45-year-old farmer with a hydrocele the size of a football that he has carried for twelve years, a 26-year-old man with a painless hard lump in his right testis, and a 31-year-old man referred from the fertility clinic with a "bag of worms" above his left testis. Each of these men has a "scrotal swelling", and the house officer who sees them must decide, quickly and correctly, which of them is about to lose a testis, which is about to lose his life, which has cancer and which can safely wait for an elective operation.

Scrotal swellings and scrotal pain are among the commonest presentations in general surgery, paediatric surgery and urology. The underlying conditions range from the trivial (a sebaceous cyst of the scrotal skin) to the time-critical (testicular torsion, where every hour of delay costs testicular tissue) and the life-threatening (Fournier's gangrene, a necrotising soft tissue infection with substantial mortality). Between those extremes lie the large group of chronic painless swellings, hydrocele, epididymal cyst, varicocele and inguinoscrotal hernia, and the small but crucial group of testicular tumours, which are the commonest solid malignancy in young adult men in many parts of the world and are curable in the great majority when treated correctly.

Two simple principles organise the whole subject. First, the acute painful scrotum in a child or young man is testicular torsion until proven otherwise, and the proof usually comes from surgical exploration, not from waiting or from imaging. Second, a solid swelling arising from the body of the testis is a malignant tumour until proven otherwise, and it must be approached through the groin, never through the scrotum. Most of the clinical skill in this field lies in a careful, systematic examination that answers four questions: can I get above the swelling, can I feel the testis separately, does the swelling transilluminate, and is it tender?

This lecture is written for students on the Surgery 2 posting, house officers and junior residents. The core is pitched at the MBBS final examination; the subsections on scoring systems, operative detail, Fournier's gangrene severity scoring, varicocele grading and filarial disease give the depth needed for the WACS and NPMCN Part I examinations. Inguinal hernia, undescended testis and testicular cancer each have their own library articles; here they are discussed only as they bear on the diagnosis of a scrotal swelling and on the decisions a surgeon must make at the bedside.`,

  learningObjectives: [
    `Describe the surgical anatomy and embryology of the scrotum, testis, epididymis, spermatic cord and processus vaginalis, and relate them to the common scrotal swellings`,
    `Perform and interpret a systematic examination of a scrotal swelling, including the "get above it" test, separation from the testis, transillumination, cough impulse and the cremasteric reflex`,
    `Construct a differential diagnosis for the acute scrotum and the chronic scrotal mass by age group, and choose investigations appropriately`,
    `Recognise testicular torsion clinically, explain why exploration must not be delayed for imaging, and outline the operative steps of exploration, detorsion and fixation`,
    `Diagnose and treat epididymo-orchitis, torsion of the testicular appendages and idiopathic scrotal oedema with standard antimicrobial regimens where indicated`,
    `Recognise Fournier's gangrene early and describe its resuscitation, debridement, antimicrobial therapy and reconstruction`,
    `Classify hydroceles and describe the management of paediatric, adult idiopathic, secondary and filarial hydroceles, including the Jaboulay and Lord procedures`,
    `Grade a varicocele and state the accepted indications and options for its treatment`,
    `Explain why a solid testicular mass is managed by radical inguinal orchidectomy after tumour markers, and why trans-scrotal approaches are dangerous`,
    `Adapt the assessment and management of scrotal disease to resource-limited settings in Nigeria`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `A **scrotal swelling** is any enlargement of the scrotum or its contents. It may arise from the scrotal skin and subcutaneous tissue, from the tunica vaginalis, from the testis, from the epididymis, from the spermatic cord, or from structures that descend into the scrotum from the abdomen, most importantly an inguinoscrotal hernia. **Scrotal pain** may arise from any of these structures, and it may also be referred to the scrotum from the ureter, the retroperitoneum or the inguinal canal along the genitofemoral and ilioinguinal nerves.

The **acute scrotum** is the clinical syndrome of acute scrotal pain, swelling and tenderness, usually of less than 24 hours' duration. It is a surgical emergency because its most important cause, testicular torsion, can destroy the testis within hours.`,
      subsections: [
        {
          title: `How common are these conditions?`,
          content: `Reliable population figures come mainly from high-income countries, and the following should be read in that light.

- **Testicular torsion** has an incidence of roughly 3.8 per 100,000 males under 18 years per year in a large United States population study. It has a bimodal age distribution, with a small neonatal peak and a much larger peak at puberty, between about 12 and 18 years.
- **Torsion of the appendix testis** is the commonest cause of the acute scrotum in prepubertal boys in most paediatric series, and is more common than torsion of the testis itself in the 7–12 year age group.
- **Epididymo-orchitis** is the commonest cause of acute scrotal pain in adult men.
- **Congenital hydrocele** is present in a substantial proportion of newborn boys and most resolve spontaneously within the first one to two years of life.
- **Varicocele** is found in about 15% of the general adult male population and in a much higher proportion of men attending infertility clinics.
- **Testicular cancer** is the commonest solid malignancy in men aged 15–35 years in Europe and North America. Its incidence is markedly lower in men of black African ancestry, which is one reason why a testicular tumour in a young Nigerian man is easily missed or misattributed to infection or trauma.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Several features of scrotal disease in Nigeria differ from the textbook picture written in temperate countries.

- **Lymphatic filariasis** caused by Wuchereria bancrofti is endemic across much of Nigeria, which carries one of the largest burdens of the disease in Africa. Filarial hydrocele, chylocele and scrotal lymphoedema are therefore common, often bilateral, frequently very large and often long-standing by the time of presentation.
- **Late presentation** is the rule rather than the exception. Boys with torsion are often seen first by a chemist, a traditional healer or a primary care facility, and arrive after the window for testicular salvage has closed. Orchidectomy rates for torsion in Nigerian series are therefore higher than in high-income settings.
- **Fournier's gangrene** is encountered regularly in Nigerian teaching hospitals, frequently in men with poorly controlled or undiagnosed diabetes, HIV infection, urethral stricture with periurethral extravasation, or perianal sepsis.
- **Genitourinary tuberculosis**, sometimes with HIV coinfection, is an important cause of a chronic, craggy epididymal swelling.
- **Inguinoscrotal hernias** are often huge and long-standing, reaching to or below the knee in some rural patients, and inguinoscrotal hernia must be excluded in every scrotal swelling.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy and Embryology`,
      content: `Almost every scrotal diagnosis follows from the anatomy. A clinician who understands how the testis descends, how the tunica vaginalis is formed and how the testis is supplied and drained can predict the physical signs of each condition.`,
      subsections: [
        {
          title: `Layers of the scrotum and cord`,
          content: `From superficial to deep, the scrotal wall consists of skin, dartos muscle and fascia (continuous with Colles' fascia of the perineum and Scarpa's fascia of the abdominal wall), external spermatic fascia (from the external oblique aponeurosis), cremasteric muscle and fascia (from the internal oblique), internal spermatic fascia (from the transversalis fascia), and the parietal layer of the tunica vaginalis.

The continuity of the dartos with Colles' and Scarpa's fasciae explains two clinical facts. Extravasated urine from a ruptured bulbar urethra spreads into the scrotum, the penis and the anterior abdominal wall but not into the thighs, because Colles' fascia is attached posteriorly to the perineal membrane and laterally to the ischiopubic rami, and Scarpa's fascia fuses with the fascia lata just below the inguinal ligament. Fournier's gangrene spreads along the same fascial planes, from the perineum to the scrotum, penis and abdominal wall.

The spermatic cord contains the vas deferens, the testicular artery, the artery to the vas, the cremasteric artery, the pampiniform plexus of veins, lymphatics, the genital branch of the genitofemoral nerve and sympathetic fibres, together with the remnant of the processus vaginalis.`,
        },
        {
          title: `Descent of the testis and the processus vaginalis`,
          content: `The testis develops on the posterior abdominal wall and descends, guided by the gubernaculum, through the inguinal canal into the scrotum, usually by the end of the third trimester. As it descends it is preceded by a diverticulum of peritoneum, the **processus vaginalis**. Normally the processus obliterates between the deep inguinal ring and the upper pole of the testis, leaving only the tunica vaginalis around the testis.

Failure of obliteration gives a family of conditions that the examiner loves to test.

| Pattern of the processus | Resulting condition | Key clinical feature |
|---|---|---|
| Patent throughout, wide | Indirect inguinal hernia (inguinoscrotal) | Cannot get above it, cough impulse, reducible |
| Patent throughout, narrow | Communicating hydrocele | Size varies through the day, may empty on lying down |
| Closed above, open around testis only | Vaginal hydrocele | Can get above it, testis impalpable within it |
| Closed above and below, open in the middle | Encysted hydrocele of the cord | Smooth oval swelling on the cord, moves with traction on the testis |
| Patent in the canal only (in the female) | Hydrocele of the canal of Nuck | Labial or groin swelling |

The testis is normally anchored posteriorly to the scrotal wall because the tunica vaginalis covers only its anterior and lateral surfaces. In the **bell-clapper deformity**, the tunica vaginalis is attached abnormally high on the cord and surrounds the testis and epididymis completely, so the testis hangs freely like the clapper of a bell and can rotate on the cord within the tunica. This is the anatomical basis of intravaginal torsion, and it is bilateral in a large majority of affected boys, which is why the opposite testis must be fixed.`,
        },
        {
          title: `Blood supply, venous and lymphatic drainage`,
          content: `The testicular artery arises from the abdominal aorta just below the renal arteries. The testis also receives collateral flow from the artery to the vas (from the inferior vesical artery) and the cremasteric artery (from the inferior epigastric artery). These collaterals explain why a testis sometimes survives division of the testicular artery in a Fowler–Stephens orchidopexy, but they are not enough to save a testis whose whole cord has been twisted.

The pampiniform plexus drains into the testicular vein. The **right testicular vein** enters the inferior vena cava obliquely; the **left testicular vein** enters the left renal vein at a right angle, is longer, and may be compressed between the aorta and the superior mesenteric artery (the "nutcracker" phenomenon). These differences explain why about 90% of varicoceles are left-sided, and why a new right-sided or a non-decompressing varicocele should prompt imaging of the abdomen.

**Lymphatic drainage of the testis** follows the testicular vessels to the para-aortic (retroperitoneal) nodes at the level of the renal hilum, not to the inguinal nodes. **Lymphatic drainage of the scrotal skin** is to the superficial inguinal nodes. This distinction underpins the rule that a testicular tumour must be removed through the groin: a scrotal incision disrupts the scrotal lymphatics and opens a route of spread to the inguinal nodes.`,
        },
        {
          title: `The testicular appendages`,
          content: `Four small embryological remnants are found around the testis. The **appendix testis** (hydatid of Morgagni), a Müllerian duct remnant, lies at the upper pole of the testis and is present in most males. The **appendix epididymis**, a Wolffian duct remnant, lies on the head of the epididymis. The paradidymis and the vas aberrans are less clinically important. The pedunculated appendix testis can twist, infarct and cause acute scrotal pain, the "blue dot" of torsion of the appendix.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of a Scrotal Swelling`,
      content: `The history and examination usually give the diagnosis before any investigation is ordered. A systematic approach is essential, and the opposite side and both groins must always be examined.`,
      subsections: [
        {
          title: `History`,
          content: `- **Onset and duration**: sudden onset of severe pain, especially waking the patient from sleep or after exercise, suggests torsion. Gradual onset over one or two days suggests epididymo-orchitis. A painless swelling present for months or years suggests hydrocele, cyst or hernia.
- **Pain**: its severity, radiation to the groin or lower abdomen, and whether it has been present before. Previous brief self-resolving episodes suggest **intermittent torsion**.
- **Associated symptoms**: nausea and vomiting are strongly associated with torsion. Dysuria, frequency, urethral discharge and fever suggest infection.
- **Variation in size**: a swelling that enlarges on standing or straining and disappears on lying down is a hernia or communicating hydrocele.
- **Sexual history**: new or multiple partners, urethral discharge, insertive anal intercourse.
- **Urological history**: lower urinary tract symptoms, recent catheterisation or instrumentation, known urethral stricture.
- **Trauma**: mechanism, timing and severity.
- **Systemic and risk-factor history**: diabetes, HIV, tuberculosis contact, mumps, residence in a filarial area, undescended or previously fixed testis, fertility concerns, weight loss, back pain or breathlessness (metastatic testicular cancer).`,
        },
        {
          title: `Examination: the four key questions`,
          content: `Examine the patient standing and then lying, in good light, with a chaperone. Inspect both sides of the scrotum, the groins, the penis and the perineum. Then answer four questions in order.

1. Can I get above the swelling? Grasp the neck of the scrotum between finger and thumb above the swelling. If the cord can be felt as a normal, thin structure above it, the swelling is confined to the scrotum. If the swelling continues up into the inguinal canal so that the examining fingers cannot get above it, it is an inguinoscrotal hernia (or, rarely, an infantile hydrocele extending into the canal).
2. Can I feel the testis and epididymis separately from the swelling? If the swelling is separate from the testis, it arises from the epididymis or cord (epididymal cyst, spermatocele, varicocele, encysted hydrocele of the cord). If the testis cannot be felt separately, the swelling either surrounds the testis (vaginal hydrocele, haematocele) or is the testis (tumour, orchitis).
3. Does it transilluminate? Shine a bright pen torch through the swelling in a darkened room. Clear fluid (hydrocele, epididymal cyst) transilluminates brilliantly; blood, pus, thick-walled filarial or chylous fluid, solid tissue and bowel do not.
4. Is it tender, and is there a cough impulse? Tenderness implies inflammation, ischaemia or trauma. A cough impulse implies continuity with the peritoneal cavity.

Finally examine the abdomen for masses (para-aortic lymph nodes, renal mass), the groins for lymph nodes, the chest for gynaecomastia and the supraclavicular fossae for nodes.`,
        },
        {
          title: `Special signs in the acute scrotum`,
          content: `| Sign | How to elicit | Interpretation |
|---|---|---|
| Cremasteric reflex | Stroke the inner thigh; the ipsilateral testis normally rises | Absent in nearly all torsions; present in most other causes, but may be absent normally, especially in infants |
| High-riding testis | Compare levels with the patient standing | Torsion shortens the cord and pulls the testis up |
| Horizontal lie (bell-clapper) | Inspect the opposite testis with the patient standing | Suggests the anatomical predisposition to torsion |
| Prehn's sign | Elevate the scrotum | Relief of pain suggests epididymitis; no relief in torsion; unreliable, never use it to exclude torsion |
| Blue dot sign | Transilluminate or inspect the upper pole | A blue or black nodule at the upper pole indicates an infarcted appendix testis |
| Localised upper pole tenderness | Palpate gently | Torsion of an appendage when the rest of the testis is non-tender |

No single sign is reliable enough to exclude torsion. The absence of the cremasteric reflex is the most sensitive single sign, but its presence does not rule torsion out.`,
        },
      ],
    },
    {
      title: `Classification and Differential Diagnosis`,
      content: `Scrotal swellings may be classified by their **anatomical origin**, by their **clinical behaviour** (acute painful or chronic painless) and by the **age** of the patient. The anatomical classification is the most useful at the bedside because it follows directly from the four examination questions.`,
      subsections: [
        {
          title: `Anatomical classification`,
          content: `| Origin | Conditions |
|---|---|
| Scrotal skin and wall | Sebaceous (epidermoid) cyst, idiopathic scrotal calcinosis, scrotal abscess, Fournier's gangrene, lymphoedema (filarial, post-infective), idiopathic scrotal oedema, squamous cell carcinoma |
| Tunica vaginalis | Vaginal hydrocele, haematocele, pyocele, chylocele, mesothelioma (rare) |
| Testis | Torsion, orchitis (mumps, bacterial), germ cell and other tumours, testicular rupture, gumma (rare), lymphoma in the elderly |
| Epididymis | Epididymitis, epididymal cyst, spermatocele, tuberculous epididymitis, sperm granuloma, adenomatoid tumour |
| Spermatic cord | Varicocele, encysted hydrocele of the cord, lipoma of the cord, sarcoma (rare), torsion |
| From the abdomen | Indirect inguinoscrotal hernia, communicating hydrocele, ascites through a patent processus |
| Appendages | Torsion of the appendix testis or appendix epididymis |`,
        },
        {
          title: `The chronic painless swelling: comparison`,
          content: `| Feature | Inguinoscrotal hernia | Vaginal hydrocele | Epididymal cyst | Varicocele | Testicular tumour |
|---|---|---|---|---|---|
| Get above it | No | Yes | Yes | Yes, but cord is thickened | Yes |
| Testis felt separately | Usually yes | No (lies within) | Yes, cyst lies above and behind | Yes | No, the mass is the testis |
| Transillumination | No (unless infant) | Yes, unless thick-walled | Yes, brilliantly | No | No |
| Cough impulse | Yes | No | No | Yes (venous filling) | No |
| Consistency | Soft, may gurgle | Fluctuant, tense | Tense, often multilocular | Bag of worms | Hard, heavy, irregular |
| Lying down | Reduces | No change | No change | Empties | No change |

Two traps deserve emphasis. A tense hydrocele can hide a testicular tumour that has caused it, so the testis must be imaged whenever it cannot be palpated. A long-standing hydrocele with a thickened, calcified wall may not transilluminate at all.`,
        },
        {
          title: `The acute painful scrotum by age`,
          content: `| Age group | Commonest causes | Must not miss |
|---|---|---|
| Neonate | Extravaginal (perinatal) torsion, incarcerated hernia, idiopathic scrotal haematoma | Bilateral torsion, incarcerated hernia |
| Prepubertal boy (1–11 years) | Torsion of the appendix testis, idiopathic scrotal oedema, incarcerated hernia | Testicular torsion, Henoch–Schönlein purpura |
| Adolescent (12–18 years) | Testicular torsion, torsion of an appendage, epididymitis | Torsion |
| Young adult (18–35 years) | Epididymo-orchitis (sexually transmitted), torsion, trauma | Torsion, tumour presenting with haemorrhage |
| Older adult | Epididymo-orchitis (urinary organisms), strangulated hernia, Fournier's gangrene | Fournier's gangrene, tumour, referred pain from aortic aneurysm or ureteric stone |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations are chosen according to the clinical question. For the chronic scrotal mass, ultrasound is the key investigation. For suspected torsion, **imaging must never delay surgical exploration** when the clinical picture is typical.`,
      subsections: [
        {
          title: `Scrotal ultrasound and colour Doppler`,
          content: `High-frequency scrotal ultrasound distinguishes intratesticular from extratesticular lesions with high accuracy, and colour Doppler shows testicular perfusion.

| Finding | Interpretation |
|---|---|
| Anechoic fluid surrounding a normal testis | Simple hydrocele |
| Fluid with septations or echoes | Haematocele, pyocele, chylocele or old infected hydrocele |
| Anechoic cyst in the epididymal head | Epididymal cyst or spermatocele |
| Dilated veins over 3 mm with reflux on Valsalva | Varicocele |
| Hypoechoic intratesticular mass with internal flow | Testicular tumour until proven otherwise |
| Enlarged hyperaemic epididymis, increased flow | Epididymitis |
| Absent or reduced intratesticular flow compared with the other side | Torsion |
| Spiral twist of the cord above the testis ("whirlpool sign") | Torsion, the most specific sign |
| Disrupted tunica albuginea, heterogeneous parenchyma | Testicular rupture |
| Bowel loops or omentum in the scrotum | Hernia |

Doppler has important limitations in torsion. Partial or intermittent torsion can leave residual or even increased flow, and small prepubertal testes are hard to assess. Accuracy depends on the operator and the machine. A normal Doppler scan does not exclude torsion when the clinical picture strongly suggests it.`,
        },
        {
          title: `Laboratory tests`,
          content: `- **Urinalysis and urine microscopy and culture**: pyuria supports epididymo-orchitis but does not exclude torsion; a positive dipstick is found in some boys with torsion.
- **First-void urine nucleic acid amplification test** (NAAT) for Neisseria gonorrhoeae and Chlamydia trachomatis, and a Gram stain of urethral discharge where available, in sexually active men with epididymitis.
- **Full blood count and C-reactive protein**: a raised white cell count and CRP favour infection but overlap with torsion.
- **Serum tumour markers** for any solid testicular mass, taken **before** orchidectomy: alpha-fetoprotein (AFP), beta human chorionic gonadotrophin (beta-hCG) and lactate dehydrogenase (LDH).
- **HIV test, blood glucose and HbA1c** in every patient with Fournier's gangrene, abscess or tuberculous epididymitis.
- **Filarial antigen test** (immunochromatographic card test) or night blood film for microfilariae in suspected filarial disease. Many men with chronic filarial hydrocele are antigen-positive but have no circulating microfilariae.
- **Early-morning urine samples for acid-fast bacilli and GeneXpert MTB/RIF**, and a chest radiograph, when tuberculous epididymitis is suspected.
- **Mumps serology** is rarely needed; the diagnosis is clinical in an epidemic or with parotitis.`,
        },
        {
          title: `Other imaging`,
          content: `- **Abdominal ultrasound** for a new varicocele in a man over about 40 years, a right-sided varicocele, or a varicocele that does not decompress when lying down, to exclude a renal tumour or retroperitoneal mass.
- **CT of the chest, abdomen and pelvis** for staging of a confirmed testicular germ cell tumour.
- **CT** of the perineum and abdomen in Fournier's gangrene if the patient is stable and the extent or source is uncertain; it must never delay debridement.
- **MRI** of the scrotum is a problem-solving tool for indeterminate lesions and is rarely needed.`,
        },
      ],
    },
    {
      title: `Testicular Torsion`,
      content: `**Testicular torsion** is the twisting of the testis on its spermatic cord, which obstructs first the venous return and then the arterial supply, leading to haemorrhagic infarction of the testis. It is the most important cause of the acute scrotum because it is time-critical: salvage depends on how quickly the blood supply is restored.`,
      subsections: [
        {
          title: `Types and pathophysiology`,
          content: `- **Intravaginal torsion**, by far the commonest type, occurs within the tunica vaginalis in a testis with a bell-clapper deformity. It is typical of adolescents and young adults and the predisposition is usually bilateral.
- **Extravaginal torsion** occurs in the fetus and neonate, before the tunica vaginalis has become fixed to the scrotal wall, so that the testis, tunica and cord twist together as a unit above the tunica. It is often already established at birth.
- **Torsion of the testis on its mesorchium**, between the testis and epididymis, is rare.

The degree of rotation varies from 180 degrees to several complete turns. Venous obstruction causes oedema and congestion, raising pressure within the inelastic tunica albuginea until arterial inflow ceases. Germ cells are the most sensitive to ischaemia, and spermatogenesis may be impaired even when the testis survives. Triggers include sleep (nocturnal cremasteric contraction), exercise, cold and minor trauma.

**Time and salvage.** The relationship between the duration of symptoms and testicular survival is the most important fact in this lecture. Salvage is very likely when the testis is untwisted within about 6 hours of the onset of pain, falls progressively between 6 and 24 hours, and is unusual after 24 hours, although some testes survive longer because the degree of twist differs. Duration of pain is therefore a guide, never a reason to decline exploration.`,
        },
        {
          title: `Clinical features and the TWIST score`,
          content: `The classical presentation is the sudden onset of severe unilateral scrotal pain, often radiating to the groin or lower abdomen, in a boy or young man, frequently with nausea and vomiting. Some boys complain only of lower abdominal pain, and the scrotum must therefore be examined in every boy with abdominal pain. On examination the testis is exquisitely tender, swollen, high-riding and may lie horizontally; the cremasteric reflex is usually absent; elevating the testis does not relieve the pain. Later, a reactive hydrocele and scrotal oedema and erythema obscure the anatomy.

The **TWIST score** (Testicular Workup for Ischaemia and Suspected Torsion) was developed to help risk-stratify boys with the acute scrotum.

| Feature | Points |
|---|---|
| Testicular swelling | 2 |
| Hard testis | 2 |
| Absent cremasteric reflex | 1 |
| Nausea or vomiting | 1 |
| High-riding testis | 1 |

In the original derivation and validation work, a high score (5 or more) was associated with a very high probability of torsion and supports going straight to theatre; a low score (0–2) made torsion unlikely; intermediate scores need ultrasound or exploration. The score is a support for judgement, not a replacement for it, and its performance is less certain when used by non-urologists and in infants.`,
        },
        {
          title: `Management algorithm`,
          content: `1. Suspect torsion in any boy or young man with acute scrotal pain, and in any boy with lower abdominal pain whose scrotum has not been examined.
2. Give adequate analgesia, keep the patient nil by mouth and inform the surgical registrar and theatre immediately.
3. If the clinical picture is typical, proceed directly to scrotal exploration without imaging. Do not wait for a Doppler scan, a radiologist or a urine result.
4. If the diagnosis is genuinely uncertain and Doppler ultrasound can be performed immediately by an experienced operator, it may be used, but any doubt after imaging means exploration.
5. While theatre is being prepared, manual detorsion may be attempted by an experienced clinician under analgesia, but it does not replace surgery.
6. Obtain consent for exploration, detorsion, bilateral fixation and possible orchidectomy, explaining the possibility of losing the testis.
7. Explore, untwist, assess viability, fix both testes or remove a non-viable testis and fix the other.

**Manual detorsion.** Most testes twist inwards, towards the midline, so detorsion is usually attempted by rotating the testis outwards, towards the thigh, like opening a book. Relief of pain and descent of the testis suggest success, but untwisting is often incomplete, and a proportion of testes twist the other way. Even after apparently successful manual detorsion, surgical exploration and bilateral fixation remain necessary.`,
        },
        {
          title: `Operative technique of scrotal exploration`,
          content: `- Under general anaesthesia, open the scrotum through a midline raphe incision (which allows access to both sides) or a transverse incision over the affected side.
- Open the tunica vaginalis, deliver the testis and note the direction and number of twists.
- Untwist the cord and wrap the testis in warm, saline-soaked swabs for 10–15 minutes while the opposite side is fixed.
- Reassess the colour, consistency and bleeding. A testis that becomes pink and bleeds promptly from a small incision in the tunica albuginea is viable. A uniformly black testis that does not bleed after an incision in the tunica albuginea is non-viable. Some surgeons grade the time to bleeding after incision of the tunica albuginea to guide the decision.
- A viable testis is fixed in the scrotum. Common techniques are three-point fixation with fine sutures between the tunica albuginea and the dartos, or placement in a dartos pouch. Practice varies on whether absorbable or non-absorbable sutures are used.
- A non-viable testis is removed by orchidectomy, transfixing the cord with absorbable sutures. Leaving a necrotic testis risks infection, chronic pain and, some authorities suggest, damage to the contralateral testis through an immune mechanism.
- The **contralateral testis is always fixed** at the same operation, because the bell-clapper deformity is usually bilateral.
- Close the scrotum in layers with absorbable sutures and apply a scrotal support.

Counsel the family that a salvaged testis may later atrophy, that fertility is usually preserved with one normal testis, and that a testicular prosthesis can be offered after puberty where available.`,
        },
        {
          title: `Neonatal and intermittent torsion`,
          content: `**Perinatal (neonatal) torsion** presents as a firm, non-tender, discoloured hemiscrotum at birth (prenatal torsion), or as acute swelling and discoloration in the first month (postnatal torsion). Prenatal torsion is rarely salvageable; postnatal torsion is managed as an emergency in many centres because salvage is possible and bilateral torsion, although uncommon, can cause anorchia. Practice on the urgency of exploration for prenatal torsion varies between centres and is a matter for senior paediatric surgical judgement; most surgeons agree the contralateral testis should be fixed.

**Intermittent torsion** presents as recurrent short episodes of acute scrotal pain that resolve spontaneously, sometimes with a horizontal lie of the testis. Elective bilateral fixation is recommended, because the next episode may not untwist.`,
        },
        {
          title: `Complications, outcome and follow-up`,
          content: `- **Loss of the testis**: orchidectomy rates rise steeply with delay, and in late-presenting series a large share of explored testes are already non-viable.
- **Late atrophy**: a testis that looked viable at operation may shrink over the following months, especially after a long duration of ischaemia or a testis that bled slowly after incision. Families should be told this at discharge.
- **Subfertility**: semen quality may be reduced even when one normal testis remains. The mechanism is uncertain; ischaemic damage, pre-existing abnormality of both testes and an immune response have all been proposed.
- **Retorsion after fixation**: uncommon, but reported after every fixation technique. A boy with a "fixed" testis and new acute pain still needs assessment for torsion.
- **Wound haematoma and infection**: usually minor.
- **Medicolegal consequences**: missed or delayed torsion is a well-recognised cause of litigation in paediatric surgery and emergency medicine; clear documentation of the time of onset, the time of assessment and the reasons for every decision protects both the patient and the doctor.

Follow-up at about 6 weeks and again some months later checks wound healing and the size and consistency of the salvaged testis. Adolescents should be taught testicular self-examination, and those who have lost a testis can be offered a prosthesis when growth is complete.`,
        },
      ],
    },
    {
      title: `Other Causes of the Acute Scrotum`,
      content: `Once torsion has been considered and either excluded or treated, the remaining causes of acute scrotal pain are usually managed without surgery.`,
      subsections: [
        {
          title: `Torsion of the testicular appendages`,
          content: `Torsion of the appendix testis or appendix epididymis typically affects boys aged about 7–12 years. Pain is often less severe and more gradual than in testicular torsion, and early on the tenderness is localised to a small nodule at the upper pole. A **blue dot sign** may be visible through the skin. The cremasteric reflex is usually preserved. Later a reactive hydrocele and oedema make the whole hemiscrotum tender and the condition indistinguishable from testicular torsion.

When the diagnosis is certain clinically or on ultrasound, management is conservative: rest, scrotal support and non-steroidal anti-inflammatory analgesia, with resolution over about a week. When there is any doubt, explore: excision of the twisted appendage gives rapid pain relief, and the operation excludes testicular torsion.`,
        },
        {
          title: `Epididymo-orchitis: causes and features`,
          content: `**Epididymitis** is inflammation of the epididymis; when the testis is also involved it is called **epididymo-orchitis**. It usually results from ascending infection from the urethra or bladder through the vas.

| Patient group | Usual organisms |
|---|---|
| Sexually active men, usually under 35 years | Chlamydia trachomatis, Neisseria gonorrhoeae, Mycoplasma genitalium |
| Men who practise insertive anal intercourse | Sexually transmitted organisms and enteric organisms such as Escherichia coli |
| Older men, men with bladder outflow obstruction, catheter or instrumentation | Escherichia coli and other Enterobacterales, Pseudomonas |
| Prepubertal boys | Often associated with urinary tract anomalies or post-viral; bacterial cultures frequently negative |
| Immunosuppressed and endemic areas | Mycobacterium tuberculosis, Brucella, fungi |
| Non-infective | Amiodarone, vasculitis such as Behçet's disease |

The onset is usually gradual over one or two days, with pain, swelling, fever, dysuria or urethral discharge. Early on the epididymis is tender and thickened behind a normal testis; later the whole hemiscrotum becomes swollen and red, and an abscess or reactive hydrocele may form.`,
        },
        {
          title: `Epididymo-orchitis: treatment`,
          content: `Treatment includes scrotal elevation, analgesia and antibiotics started empirically after samples are taken. Representative regimens from the 2021 United States CDC sexually transmitted infection guidelines are:

- **Likely chlamydia or gonorrhoea**: ceftriaxone 500 mg intramuscularly as a single dose (1 g if weight is 150 kg or more) plus doxycycline 100 mg orally twice daily for 10 days.
- **Likely sexually transmitted plus enteric organisms** (insertive anal intercourse): ceftriaxone 500 mg intramuscularly once plus levofloxacin 500 mg orally once daily for 10 days.
- **Likely enteric organisms only** (older men, outflow obstruction, instrumentation): levofloxacin 500 mg orally once daily for 10 days, adjusted to culture results.

Guidelines differ in detail: the British (BASHH) guideline uses ceftriaxone 1 g intramuscularly with doxycycline, and local resistance patterns, availability and cost will shape the choice in Nigerian practice. Sexual partners should be notified and treated, the patient tested for HIV and syphilis, and intercourse avoided until treatment is complete.

Admit men who are systemically unwell, vomiting, diabetic or immunosuppressed, or who fail to improve in 48–72 hours, for intravenous therapy and ultrasound to look for an abscess, which needs drainage. A man who has not improved after two weeks, or who has a persisting hard testis, needs ultrasound to exclude a tumour or tuberculosis. Older men with enteric epididymitis should have their lower urinary tract assessed for outflow obstruction or stricture.`,
        },
        {
          title: `Mumps orchitis`,
          content: `Mumps orchitis complicates mumps in roughly a fifth to a third of postpubertal males and is rare before puberty. It typically follows parotitis by about 4–8 days, though it may occur without parotitis. The testis is swollen and very tender, with fever. It is bilateral in a minority of cases. Treatment is supportive: rest, scrotal support, analgesia and anti-inflammatory drugs. Testicular atrophy is common afterwards, but complete sterility is uncommon and is a risk mainly after bilateral involvement. Mumps vaccine (given as MMR) has not been part of the routine Nigerian national immunisation schedule, which uses measles or measles–rubella vaccine, so mumps and mumps orchitis are still seen in adolescents and young men. Corticosteroids have not been shown to prevent atrophy or subfertility and are not routinely recommended.`,
        },
        {
          title: `Idiopathic scrotal oedema and vasculitis`,
          content: `**Acute idiopathic scrotal oedema** affects boys, usually under 10 years. There is rapidly developing, often bilateral, red oedematous swelling of the scrotal skin that may extend to the perineum, groin or penis, with little pain, a non-tender testis and no fever. It is thought to be allergic and resolves in a few days with an antihistamine or no treatment.

**Henoch–Schönlein purpura** (IgA vasculitis) can cause scrotal pain and swelling that mimics torsion. Look for the purpuric rash on the buttocks and legs, abdominal pain, arthralgia and haematuria. Where torsion cannot be excluded, ultrasound or exploration is still required.`,
        },
        {
          title: `Incarcerated and strangulated inguinoscrotal hernia`,
          content: `An irreducible, tender inguinoscrotal swelling is an incarcerated hernia until proven otherwise, and it may present as an "acute scrotum". The examiner cannot get above the swelling, there is no cough impulse once the neck of the sac is tight, and the patient may have colicky abdominal pain, vomiting, distension and absolute constipation if bowel is obstructed. Tachycardia, fever, skin erythema over the hernia and peritonism suggest strangulation.

- **Infants**: incarceration is common, especially in premature babies. Gentle taxis under analgesia, sometimes with sedation, usually succeeds when there are no signs of strangulation; herniotomy is then performed within a day or two, once oedema settles, because re-incarceration is common. Compression of the cord by the hernia can infarct the testis, so testicular viability is checked at operation.
- **Adults**: resuscitate, decompress the stomach with a nasogastric tube if obstructed, and operate urgently. Forced reduction is avoided because it risks returning dead bowel to the abdomen or reduction en masse.
- **At operation**: open the sac before reducing its contents, inspect the bowel, resect non-viable bowel, and repair the hernia. Mesh is generally avoided when the field is contaminated by resected bowel, although practice on mesh in clean-contaminated fields varies.

Very large, long-standing inguinoscrotal hernias, often seen in rural Nigerian men, carry a risk of loss of domain and of respiratory compromise when the contents are returned to the abdomen; these are best repaired electively, with planning, before an emergency occurs. Inguinal hernia is covered in detail in its own library article.`,
        },
        {
          title: `Scrotal and testicular trauma`,
          content: `Scrotal trauma may be **blunt** (sports, road traffic crashes, assault, falls astride) or **penetrating** (gunshot, stab wounds, animal bites, self-mutilation). Degloving injuries occur in machinery accidents and, in Nigeria, motorcycle crashes. The testis is protected by its mobility and the cremasteric reflex, but a forceful blow against the pubic bone can rupture the tunica albuginea.

The aims of assessment are to identify **testicular rupture**, a large **haematocele**, and associated urethral injury. Examination is often limited by pain and swelling. Ultrasound shows a heterogeneous testicular parenchyma, loss of the smooth contour of the tunica albuginea and an associated haematocele; a disrupted tunica albuginea is the key sign of rupture, although ultrasound can miss it. Blood at the urethral meatus or inability to void raises the possibility of urethral injury, and a urethral catheter should not be passed blindly.

| Injury | Usual management |
|---|---|
| Scrotal skin laceration only, testis intact | Wash out and close in layers, tetanus prophylaxis |
| Small haematocele, intact testis | Conservative: rest, elevation, ice, analgesia, review |
| Large or expanding haematocele | Exploration and evacuation, as conservative management often leads to infection, pain and orchidectomy |
| Suspected or confirmed testicular rupture | Early exploration, debridement of extruded tubules and closure of the tunica albuginea |
| Penetrating injury | Exploration in almost all cases |
| Degloving of scrotal skin | Debride, preserve the testes, early skin cover with grafts or flaps |

Early exploration of a ruptured testis gives a much higher salvage rate than delayed surgery, which is why the guideline position is to explore when rupture is suspected rather than to wait. A testicular tumour can present after minor trauma, so an intratesticular mass found incidentally after a trivial injury must be followed up until it resolves or is explained.`,
        },
      ],
    },
    {
      title: `Fournier's Gangrene and Scrotal Sepsis`,
      content: `**Fournier's gangrene** is a necrotising fasciitis of the perineum, scrotum and penis. It is a polymicrobial synergistic infection, usually involving aerobic Gram-negative bacilli, streptococci, staphylococci and anaerobes, that spreads rapidly along the fascial planes described earlier, causing thrombosis of subcutaneous vessels and necrosis of the overlying skin. It is a surgical emergency with a substantial mortality, and in published series that mortality ranges widely, from under 10% in some population studies to well over 20% in others, depending on case mix and delay.`,
      subsections: [
        {
          title: `Sources and risk factors`,
          content: `| Source | Examples |
|---|---|
| Anorectal | Perianal or ischiorectal abscess, fistula, rectal injury or carcinoma, haemorrhoid banding |
| Urogenital | Urethral stricture with periurethral extravasation, urethral trauma or instrumentation, prolonged catheterisation, epididymo-orchitis |
| Skin | Scrotal abscess, infected hair follicles, trauma, insect bites, injections, circumcision or traditional procedures |
| Iatrogenic | Hernia repair, hydrocelectomy, vasectomy, haemorrhoidectomy |

Risk factors include diabetes mellitus (the most frequent association in most series), alcohol misuse, HIV infection and other immunosuppression, obesity, malnutrition, chronic kidney or liver disease and old age. In Nigerian practice, urethral stricture with neglected periurethral abscess and undiagnosed diabetes are particularly common associations.`,
        },
        {
          title: `Clinical features`,
          content: `Early disease may present with scrotal or perineal pain and swelling that is **disproportionate to the visible skin changes**, with fever and malaise. Later signs are dusky or black skin, blistering, crepitus from subcutaneous gas, a foul "dishwater" discharge, and loss of sensation as cutaneous nerves die. Systemic sepsis, septic shock and acute kidney injury may develop within hours. The testes are usually spared, because their blood supply comes from the testicular artery within the cord rather than from the scrotal skin; testicular involvement suggests a retroperitoneal or intra-abdominal source.

The **Fournier's Gangrene Severity Index** (FGSI), adapted from the APACHE II score, combines temperature, heart rate, respiratory rate, serum sodium, potassium, creatinine, bicarbonate, haematocrit and white cell count. In the original study a score above 9 was associated with a high probability of death. It is a prognostic tool and must never delay treatment. The LRINEC score, derived for necrotising fasciitis in general, is insensitive and should not be used to exclude the diagnosis.`,
        },
        {
          title: `Management of Fournier's gangrene`,
          content: `1. Resuscitate following sepsis principles: oxygen, wide-bore intravenous access, crystalloid, early vasopressors if hypotension persists, urinary catheter (suprapubic if there is a urethral cause) and blood glucose control.
2. Take blood cultures and start broad-spectrum intravenous antibiotics immediately, covering Gram-positive, Gram-negative and anaerobic organisms. Representative combinations include piperacillin–tazobactam or a carbapenem, plus clindamycin for its antitoxin effect, with vancomycin or linezolid where MRSA is a concern. Adjust to culture results and local antibiograms.
3. Take the patient to theatre as soon as possible for **radical debridement** of all necrotic skin, subcutaneous tissue and fascia back to healthy, bleeding tissue. Send tissue for culture. Delay in debridement is the strongest modifiable predictor of death.
4. Return to theatre in 24–48 hours, and repeatedly as needed, for re-look and further debridement until the wound is clean.
5. Consider **faecal diversion** (defunctioning colostomy) when the anal sphincter is involved or faecal contamination of the wound is unavoidable; faecal management systems are an alternative in selected patients.
6. Treat the source: drain the perianal abscess, manage the urethral stricture with suprapubic diversion.
7. Provide nutritional support, thromboprophylaxis and glycaemic control throughout.

The testes, if exposed, can be wrapped in moist dressings, placed in subcutaneous thigh pockets, or covered later. Negative pressure wound therapy is useful once the wound is free of necrosis. Hyperbaric oxygen is used in some centres but evidence for it is limited.`,
        },
        {
          title: `Reconstruction after debridement`,
          content: `The scrotal skin is remarkably elastic, and many defects involving less than about half of the scrotum can be closed by delayed primary closure or local advancement once granulation is healthy. Larger defects are commonly covered with **meshed split-thickness skin grafts**, which take well on granulating tissue and on the tunica vaginalis, give an acceptable result and are achievable in most Nigerian teaching hospitals. Local flaps, such as medial thigh fasciocutaneous flaps or pudendal thigh flaps, give more durable cover with better contour and are preferred by many plastic surgeons for total scrotal loss. Burying the testes in thigh pockets is a quick option in unstable patients but raises the testicular temperature. Penile skin defects are usually grafted with unmeshed sheet grafts to reduce contracture.`,
        },
        {
          title: `Simple scrotal abscess and pyocele`,
          content: `A **scrotal wall abscess** arises from an infected hair follicle or sebaceous cyst and is managed by incision and drainage with antibiotics if there is cellulitis. An **intrascrotal abscess** may complicate epididymo-orchitis, tuberculosis or an infected hydrocele (**pyocele**). Ultrasound defines it. Treatment is drainage; a pyocele needs drainage of the tunica and, once infection has settled, may need excision of the sac. A destroyed, infected testis may need orchidectomy. Every scrotal abscess should prompt a check of blood glucose and HIV status and careful examination for early signs of necrotising infection.`,
        },
      ],
    },
    {
      title: `Hydrocele`,
      content: `A **hydrocele** is an abnormal collection of serous fluid within the tunica vaginalis (vaginal hydrocele), or within a remnant of the processus vaginalis (hydrocele of the cord). The fluid is a clear, straw-coloured transudate containing albumin and fibrinogen. Hydroceles are classified as congenital (communicating) or acquired, and acquired hydroceles as primary (idiopathic) or secondary.`,
      subsections: [
        {
          title: `Classification of hydroceles`,
          content: `| Type | Mechanism | Typical patient |
|---|---|---|
| Congenital (communicating) | Patent processus vaginalis allows peritoneal fluid into the tunica | Infants and children |
| Primary (idiopathic) vaginal | Imbalance between secretion and absorption by the tunica, cause unknown | Middle-aged and older men |
| Secondary | Underlying testicular tumour, epididymo-orchitis, torsion, trauma, after hernia repair or varicocelectomy | Any age, often rapid onset, often lax |
| Filarial | Lymphatic obstruction and inflammation by Wuchereria bancrofti | Adults in endemic areas, often bilateral and large |
| Encysted hydrocele of the cord | Isolated segment of processus | Children and young men |
| Hydrocele en bisac | Two communicating sacs, one in the scrotum and one in the abdomen or canal | Rare |
| Infantile | Tunica and processus extend to the deep ring but do not communicate with the peritoneum | Children |

Variants of the fluid include **haematocele** (blood, after trauma or tumour, or following aspiration), **pyocele** (pus) and **chylocele** (lymph, in filarial disease, milky fluid rich in chylomicrons).`,
        },
        {
          title: `Clinical features and the tumour trap`,
          content: `A vaginal hydrocele is a painless, smooth, fluctuant scrotal swelling above which the cord can be felt; the testis cannot usually be felt separately because the fluid surrounds it anteriorly, and it transilluminates brilliantly unless the wall is thick. Very large hydroceles cause discomfort, dragging, difficulty walking and sitting, a buried penis with urinary soiling and sexual difficulty, and in filarial disease significant social stigma and loss of work.

Because the testis cannot be felt, a secondary hydrocele hiding a tumour is easily missed. A hydrocele in a young man, a hydrocele of recent onset, a lax hydrocele, or any hydrocele in which the testis cannot be felt should have a **scrotal ultrasound before any treatment**, and blind aspiration must not be done before the testis has been imaged.`,
        },
        {
          title: `Paediatric hydrocele`,
          content: `Most congenital hydroceles seen in the first months of life resolve as the processus closes. Surgery is generally recommended if the hydrocele persists beyond about 1–2 years of age (guidelines vary within this range), if it is clearly communicating and enlarging, or if there is an associated hernia. The operation is an **inguinal herniotomy**, ligating the patent processus at the deep ring and draining the distal sac, through a groin skin-crease incision. Scrotal operations such as Jaboulay's procedure are not appropriate in children because they do not treat the patent processus. A hydrocele that appears for the first time in an older child or adolescent may be secondary and needs ultrasound.`,
        },
        {
          title: `Adult hydrocele: operative options`,
          content: `Asymptomatic small hydroceles in adults, once a tumour has been excluded, may be observed. Surgery is indicated for symptoms, size, cosmetic concern or complications. The operations are performed through a scrotal incision, under spinal, general or local anaesthesia with a spermatic cord block.

| Operation | Technique | Best suited to | Notes |
|---|---|---|---|
| Lord's plication | The sac is opened without dissection from the dartos and plicated with a series of radial absorbable sutures, bunching it behind the testis | Small to moderate, thin-walled hydroceles | Minimal dissection, lower risk of haematoma |
| Jaboulay's procedure (eversion) | The sac is dissected free, opened, excess excised and the edges everted and sutured behind the testis and cord | Larger hydroceles with a moderately thick sac | Leave the everted edges loose enough to avoid constricting the cord |
| Subtotal excision of the sac | The sac is dissected and excised, leaving a cuff near the testis and epididymis, with careful haemostasis | Very large, thick-walled, calcified, filarial or recurrent hydroceles | Most dissection, highest haematoma risk, lowest recurrence |
| Aspiration and sclerotherapy | Fluid aspirated and a sclerosant (for example tetracycline derivatives or polidocanol) injected | Elderly or unfit men | Pain and recurrence common; repeated treatment often needed |

Aspiration alone almost always recurs and risks haematocele and infection; it has a limited role for temporary relief in the unfit.

**Complications of hydrocelectomy** include scrotal haematoma (the commonest and most troublesome, prevented by meticulous haemostasis and sometimes a drain), infection, recurrence, chronic pain, oedema, and injury to the epididymis or vas with subsequent obstructive infertility, a particular concern in young men. Postoperative scrotal swelling may take weeks to settle, and patients should be warned of this.`,
        },
        {
          title: `Filarial hydrocele and scrotal lymphoedema`,
          content: `Filarial hydrocele results from damage to lymphatics by adult Wuchereria bancrofti worms in the spermatic cord lymphatics, with recurrent episodes of acute adenolymphangitis and funiculitis. The sac is often thick, fibrotic and adherent, the fluid may be chylous, and the condition is often bilateral and associated with lymphoedema of the scrotal skin and penis. In these hydroceles eversion or plication tends to recur, and WHO guidance on the surgical management of filarial disease favours **excision of the sac** with careful haemostasis, usually with a drain. Antifilarial drugs do not make an established hydrocele disappear, but treatment of the infected individual and the community is part of the national elimination programme; in Nigeria, where onchocerciasis is co-endemic, community mass drug administration uses ivermectin with albendazole rather than diethylcarbamazine.

**Scrotal lymphoedema (elephantiasis)**, from filariasis, chronic infection or, less often, lymphogranuloma venereum or donovanosis, produces massive thickening of the scrotal and penile skin, sometimes weighing many kilograms. Management is **reduction scrotoplasty**: excision of the lymphoedematous tissue while preserving the testes, cords and penile structures, with reconstruction using the posterior scrotal skin, which is usually spared, or skin grafts. Recurrence is possible, and the testes and their blood supply must be identified before the excision.`,
        },
      ],
    },
    {
      title: `Epididymal Cysts, Varicocele and Other Cord Swellings`,
      content: `These swellings lie separate from the testis and are usually painless. Their management depends on symptoms and, for varicocele, on fertility.`,
      subsections: [
        {
          title: `Epididymal cyst and spermatocele`,
          content: `**Epididymal cysts** are common, usually multiple and bilateral, and arise from the collecting tubules of the epididymal head. They form a smooth, tense, often lobulated swelling lying above and behind the testis, which can be felt separately below it. They transilluminate brilliantly, sometimes described as a "Chinese lantern" appearance when multilocular. A **spermatocele** is a unilocular retention cyst of the epididymis containing milky fluid with spermatozoa; it is clinically very similar and the distinction is usually made only on aspiration or at operation.

Most need no treatment beyond reassurance once ultrasound has confirmed the diagnosis. Excision is offered for pain or large size, but in young men who wish to father children the patient must be warned that excision may obstruct the epididymis on that side. Aspiration recurs.`,
        },
        {
          title: `Varicocele: grading and significance`,
          content: `A **varicocele** is dilatation and tortuosity of the pampiniform plexus of veins. It is usually left-sided, appears after puberty, and produces the classical "bag of worms" feel above the testis, more obvious on standing and with a Valsalva manoeuvre and disappearing when the patient lies down. It may cause a dragging ache, testicular atrophy and impaired semen quality, through raised scrotal temperature, venous stasis and oxidative stress.

| Grade (Dubin and Amelar) | Definition |
|---|---|
| Subclinical | Not palpable; detected only on ultrasound or Doppler |
| Grade 1 | Palpable only during the Valsalva manoeuvre |
| Grade 2 | Palpable at rest in the standing position, but not visible |
| Grade 3 | Visible through the scrotal skin at rest |

**Red flags**: a varicocele that appears suddenly in an older man, an isolated right varicocele, or one that does not empty on lying down should prompt abdominal ultrasound or CT, because it may result from a renal tumour (for example a left renal cell carcinoma extending into the left renal vein) or a retroperitoneal mass compressing the testicular vein.`,
        },
        {
          title: `Varicocele: indications and treatment`,
          content: `Commonly accepted indications for treatment, as reflected in European Association of Urology guidance, are:

- An infertile couple in which the man has a clinical (palpable) varicocele and abnormal semen parameters, and the female partner has normal or treatable fertility.
- Adolescents with a varicocele and a persistent reduction in the size of the ipsilateral testis, or abnormal semen analysis when that can be obtained.
- Persistent pain attributed to the varicocele after other causes are excluded.

Treatment of subclinical varicoceles, or of varicoceles in men with normal semen, is not recommended for fertility.

| Option | Features |
|---|---|
| Microsurgical subinguinal or inguinal varicocelectomy | Veins ligated under the operating microscope, sparing the artery and lymphatics; lowest recurrence and hydrocele rates; needs microscope and training |
| Open inguinal (Ivanissevich) or high retroperitoneal (Palomo) ligation | Widely available; higher rates of hydrocele (lymphatic division) and recurrence |
| Laparoscopic ligation | Useful for bilateral cases; similar issues to the Palomo approach |
| Percutaneous radiological embolisation or sclerotherapy | Day case, no incision; needs interventional radiology |

In most Nigerian centres open inguinal or retroperitoneal ligation is the usual choice, and the surgeon should try to preserve the lymphatics to reduce postoperative hydrocele.`,
        },
        {
          title: `Other cord and epididymal swellings`,
          content: `- **Encysted hydrocele of the cord**: a smooth, oval, transilluminating swelling on the cord that moves downwards when the testis is pulled gently. It is treated by excision through an inguinal incision with ligation of any patent processus.
- **Lipoma of the cord**: a soft, non-transilluminating swelling, often found at hernia repair; it can mimic a hernia.
- **Tuberculous epididymitis**: a chronic, firm, craggy, often painless epididymal swelling, sometimes with a beaded vas, a cold abscess or a posterior scrotal sinus. Diagnosis rests on urine testing for mycobacteria, GeneXpert, imaging of the urinary tract and chest, and sometimes biopsy. Treatment is standard anti-tuberculous therapy for at least 6 months, with surgery for abscess, sinus or failure to respond.
- **Sperm granuloma**: a small tender nodule at the cut end of the vas after vasectomy.
- **Adenomatoid tumour**: the commonest benign tumour of the epididymis, a small firm nodule.
- **Paratesticular sarcoma** (rhabdomyosarcoma in children, liposarcoma in adults): rare, solid, enlarging cord masses, managed by radical inguinal excision.`,
        },
        {
          title: `Chronic scrotal pain (orchialgia)`,
          content: `Chronic scrotal pain is intermittent or constant pain for 3 months or more that interferes with daily life. Causes include varicocele, hydrocele, epididymal cyst, chronic epididymitis, previous surgery (hernia repair, vasectomy), referred pain from the ureter, hip or spine, nerve entrapment, and intermittent torsion. Many cases have no clear cause. Evaluation includes careful examination, urine tests, scrotal ultrasound and, where relevant, imaging of the urinary tract. Treatment begins conservatively with analgesia, anti-inflammatory drugs, treatment of infection, and drugs for neuropathic pain. A spermatic cord block that relieves the pain predicts success of microsurgical denervation of the cord; orchidectomy is a last resort and does not always relieve the pain.`,
        },
      ],
    },
    {
      title: `The Solid Testicular Mass`,
      content: `A solid swelling arising from the body of the testis is a **malignant tumour until proven otherwise**. Testicular cancer is covered in detail in its own library article; this section emphasises the decisions the junior doctor must get right when a scrotal swelling turns out to be testicular.`,
      subsections: [
        {
          title: `Recognising a testicular tumour`,
          content: `The typical patient is a young man aged 15–35 years with a painless, hard, heavy, irregular swelling of the testis, often noticed after minor trauma or by a partner. The testis cannot be felt separately from the mass; the swelling does not transilluminate; the cord above is normal. A secondary lax hydrocele may be present. Around a tenth present with acute pain from haemorrhage into the tumour and may be misdiagnosed as epididymo-orchitis or torsion. Metastatic disease may cause back pain (para-aortic nodes), breathlessness or haemoptysis (lung metastases), gynaecomastia (hCG secretion) or a supraclavicular node.

Risk factors include undescended testis (even after orchidopexy), a previous testicular tumour, a family history in a father or brother, germ cell neoplasia in situ, and infertility. In men over 60 years, the commonest testicular tumour is **lymphoma**, often bilateral.`,
        },
        {
          title: `Tumour markers and staging essentials`,
          content: `| Marker | Produced by | Notes |
|---|---|---|
| Alpha-fetoprotein (AFP) | Yolk sac elements, embryonal carcinoma | Never raised by pure seminoma; a raised AFP means non-seminomatous elements; half-life about 5–7 days |
| Beta-hCG | Syncytiotrophoblast (choriocarcinoma, some seminomas) | Very high levels suggest choriocarcinoma; half-life about 24–36 hours |
| Lactate dehydrogenase (LDH) | Many tumours | Reflects tumour bulk; non-specific |

Markers are taken **before** orchidectomy and repeated afterwards; their decline at the expected rate, or failure to normalise, contributes to staging and risk grouping. Germ cell tumours account for about 95% of testicular cancers and are divided into seminoma and non-seminomatous germ cell tumours, which differ in their behaviour, marker patterns and treatment.`,
        },
        {
          title: `Radical inguinal orchidectomy`,
          content: `The diagnostic and first therapeutic step is **radical inguinal orchidectomy**:

- Inguinal incision as for hernia repair, opening the external oblique aponeurosis.
- Early clamping or ligation of the spermatic cord at the deep inguinal ring, before the testis is manipulated, to prevent dissemination of tumour cells along the venous and lymphatic channels.
- Delivery of the testis from the scrotum into the wound with its coverings, and division of the cord at the deep ring with a non-absorbable suture left long to aid later retroperitoneal identification.
- Offer of a testicular prosthesis, and of sperm banking before surgery where available.

Trans-scrotal orchidectomy, scrotal biopsy and fine-needle aspiration of a testicular mass are contraindicated because they breach the scrotal lymphatic barrier, risking local recurrence and inguinal node metastasis, and may necessitate more extensive treatment. When a testicular tumour has been removed through the scrotum in error, the patient must be referred promptly to a uro-oncology team. Testis-sparing surgery is reserved for specialist centres in selected cases, such as a tumour in a solitary testis or bilateral tumours.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The same scrotal findings carry different meanings at different ages and in different patient groups.`,
      subsections: [
        {
          title: `Neonates and infants`,
          content: `- **Hydrocele** is common and usually resolves; observe and reassure the parents.
- **Inguinal hernia** in infants has a high risk of incarceration, particularly in premature babies, and should be repaired promptly by herniotomy rather than observed. An irreducible tender groin swelling in an infant is an emergency.
- **Perinatal torsion** presents as a firm, discoloured hemiscrotum; discuss urgent exploration with a paediatric surgeon.
- **Scrotal haematoma** can follow breech delivery or adrenal haemorrhage tracking down a patent processus.
- **Meconium periorchitis** is a rare cause of a scrotal mass with calcification after antenatal bowel perforation.
- An **empty scrotum** is not a scrotal swelling, but every examination of an infant scrotum should confirm that both testes are descended.`,
        },
        {
          title: `Children and adolescents`,
          content: `Torsion and torsion of the appendages dominate the acute presentations. Adolescents are often embarrassed and delay reporting pain, or describe it only as abdominal pain, so ask directly and examine the scrotum in every boy with lower abdominal pain or vomiting. Epididymitis in a prepubertal boy is uncommon and should be diagnosed only after torsion has been excluded; recurrent epididymitis in a child warrants ultrasound of the urinary tract to look for an anomaly such as an ectopic ureter. Varicocele in adolescents is common and needs only follow-up of testicular size in most.`,
        },
        {
          title: `Older men`,
          content: `In older men an acute scrotum is usually epididymo-orchitis from urinary organisms, often secondary to bladder outflow obstruction, urethral stricture or catheterisation, or a strangulated inguinoscrotal hernia. Torsion is uncommon but does occur and must still be considered. Fournier's gangrene is more common and more lethal in older diabetic men. Chronic hydroceles are common and frequently idiopathic, but an ultrasound is still needed when the testis cannot be felt. Lymphoma is the commonest testicular tumour after 60 years. Surgical fitness, anticoagulant use and the option of local anaesthesia for hydrocelectomy all need attention.`,
        },
        {
          title: `HIV, diabetes and immunosuppression`,
          content: `Men living with HIV or diabetes are at higher risk of scrotal abscess, Fournier's gangrene, and atypical epididymo-orchitis including tuberculous, fungal and cytomegalovirus infection. Infections may present with fewer local signs and more systemic upset. Every man with scrotal sepsis should be tested for diabetes and HIV, and those with known HIV infection should have their CD4 count and antiretroviral therapy reviewed. Kaposi sarcoma and lymphoma can involve the scrotum and testis in advanced HIV disease.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most Nigerian patients with scrotal disease are first seen at primary or secondary level, often without ultrasound, sometimes without a surgeon, and frequently after a delay. Good outcomes depend on clinical judgement and on robust referral pathways.`,
      subsections: [
        {
          title: `The acute scrotum without Doppler`,
          content: `- Doppler ultrasound is not needed to diagnose torsion, and its absence must never delay exploration. The decision to explore is clinical, supported where useful by the TWIST score.
- A general surgeon or a medical officer with surgical training who is competent to explore the scrotum should do so locally rather than refer a boy with suspected torsion on a long journey; the time lost in transfer is often the difference between salvage and orchidectomy.
- If transfer is unavoidable, a trained clinician may attempt manual detorsion before transfer, with the understanding that exploration and fixation are still required.
- Community and primary health care education matters: parents, teachers, patent medicine vendors and nurses should know that sudden testicular pain in a boy is an emergency that needs a hospital within hours, not an analgesic injection.`,
        },
        {
          title: `Hydrocele and filarial disease programmes`,
          content: `Hydrocelectomy is one of the commonest elective operations in rural Nigerian practice and can be performed safely under local anaesthesia with a spermatic cord block and infiltration of the scrotal skin, allowing day-case surgery and outreach camps. Key safety points in camp settings are careful patient selection, preoperative assessment of the testis (clinically and with portable ultrasound where available), meticulous haemostasis, appropriate drainage for large filarial sacs and follow-up arrangements for haematoma and infection. The lymphatic filariasis elimination programme includes morbidity management and disability prevention, of which hydrocele surgery is an explicit component, alongside mass drug administration.`,
        },
        {
          title: `Fournier's gangrene with limited resources`,
          content: `- Early recognition and early debridement save more lives than any expensive adjunct. A patient with suspected Fournier's gangrene should be in theatre within hours, even if blood tests and imaging are incomplete.
- Antibiotic choice will be constrained by availability and cost: a combination such as a third-generation cephalosporin with metronidazole, with an aminoglycoside where kidney function allows, or clindamycin where available, is a pragmatic regimen pending cultures, and should be escalated according to the patient's response and the local antibiogram.
- Simple wound care with frequent saline or dilute antiseptic dressings is acceptable where negative pressure therapy is unavailable; locally improvised negative pressure systems are used in some centres.
- Skin grafting can usually be done locally once the wound is clean, avoiding long and costly referral.
- Glycaemic control, nutrition and the cost of prolonged admission are often the deciding factors in outcome, and early involvement of the medical team, dietitian and social welfare services is part of surgical care.`,
        },
        {
          title: `Testicular tumours and late diagnosis`,
          content: `Testicular cancer is relatively uncommon in Nigerian men, which makes it easy to miss. Solid swellings treated for months as "orchitis" with repeated antibiotics are a recurring pattern in referrals. Any testicular swelling that has not resolved after a course of treatment for epididymo-orchitis should have ultrasound and tumour markers. Where markers cannot be measured locally, blood should still be taken before orchidectomy and sent to a reference laboratory. The orchidectomy must be inguinal wherever it is performed. Early referral to an oncology centre for staging and chemotherapy is essential, because germ cell tumours are among the most curable solid cancers even when advanced.`,
        },
      ],
    },
    {
      title: `Putting It Together: A Bedside Algorithm`,
      content: `The following sequence summarises the approach to any patient with a scrotal swelling or scrotal pain.

1. Is the scrotum acutely painful? If yes, think torsion first in any boy or young man. Typical clinical picture or high TWIST score: go to theatre. Uncertain: immediate Doppler or exploration; if in doubt, explore.
2. Is the patient septic with skin discoloration, crepitus or pain out of proportion? Treat as Fournier's gangrene: resuscitate, give antibiotics and debride urgently.
3. Is the swelling irreducible, tender, with vomiting or distension? Treat as an incarcerated or strangulated inguinoscrotal hernia and operate urgently.
4. Is there a history of trauma? Ultrasound for rupture or large haematocele; explore if either is present.
5. For a painless swelling, can you get above it? If not, it is an inguinoscrotal hernia; arrange repair.
6. If you can get above it, is the testis felt separately? If yes, the lesion is epididymal or in the cord: cyst, spermatocele, varicocele or encysted hydrocele.
7. If the testis is not felt separately, does it transilluminate? If yes, it is probably a hydrocele, but ultrasound the testis before treatment. If not, it may be a solid testicular mass, a haematocele or a thick-walled hydrocele: ultrasound and, if a solid testicular lesion, tumour markers and radical inguinal orchidectomy.
8. Is there a red flag? A new right or non-decompressing varicocele needs abdominal imaging; a persisting hard testis after "epididymitis" needs ultrasound and markers; a chronic craggy epididymis needs investigation for tuberculosis.

| Clinical clue | Diagnosis to consider first |
|---|---|
| Sudden severe pain with vomiting, high-riding testis, absent cremasteric reflex | Testicular torsion |
| Upper pole tenderness and blue dot in a 9-year-old | Torsion of the appendix testis |
| Gradual pain with dysuria or urethral discharge and fever | Epididymo-orchitis |
| Painless, transilluminating, can get above it, testis not felt | Vaginal hydrocele |
| Painless, transilluminating, above and behind a palpable testis | Epididymal cyst |
| Bag of worms that empties when lying down | Varicocele |
| Hard, heavy, painless testis in a young man | Germ cell tumour |
| Black scrotal skin and crepitus in a diabetic man | Fournier's gangrene |`,
    },
  ],

  keyPoints: [
    `The acute painful scrotum in a boy or young man is testicular torsion until proven otherwise, and the proof usually comes from exploration.`,
    `Testicular salvage after torsion is highest when the blood supply is restored within about 6 hours of the onset of pain and falls steeply thereafter; duration alone must never be a reason not to explore.`,
    `Doppler ultrasound must not delay exploration when the clinical features of torsion are typical, and a normal scan does not exclude partial or intermittent torsion.`,
    `At exploration for torsion the contralateral testis is always fixed, because the bell-clapper deformity is usually bilateral.`,
    `The four bedside questions are: can I get above it, can I feel the testis separately, does it transilluminate, and is it tender or does it have a cough impulse?`,
    `A swelling that one cannot get above is an inguinoscrotal hernia until proven otherwise.`,
    `A solid swelling of the testis is a malignant tumour until proven otherwise; take AFP, beta-hCG and LDH and perform a radical inguinal orchidectomy, never a scrotal biopsy or trans-scrotal orchidectomy.`,
    `A hydrocele that hides the testis must have scrotal ultrasound before treatment to exclude an underlying tumour.`,
    `Paediatric hydroceles are treated, if they persist beyond about 1–2 years, by inguinal herniotomy, not by scrotal procedures.`,
    `Filarial hydroceles are often thick-walled and bilateral; excision of the sac is preferred over eversion.`,
    `Fournier's gangrene is a necrotising fasciitis of the perineum and genitalia; early radical debridement, broad-spectrum antibiotics and resuscitation are the cornerstones, and the testes are usually spared.`,
    `About 90% of varicoceles are left-sided because of the drainage of the left testicular vein into the left renal vein; a new right-sided or non-decompressing varicocele needs abdominal imaging.`,
    `Epididymo-orchitis in young sexually active men is usually due to chlamydia or gonorrhoea; in older men it is usually due to enteric organisms associated with urinary tract pathology.`,
  ],

  examTips: [
    `When asked to describe the examination of a scrotal swelling, always state the four questions in a logical order and finish with examination of the abdomen, the groins and the supraclavicular nodes; examiners look for the search for para-aortic nodes in a suspected tumour.`,
    `In a viva on testicular torsion, say early and clearly that exploration must not be delayed for investigations, then describe the operation including fixation of the opposite testis.`,
    `Know the anatomical reason for every key rule: bell-clapper deformity for bilateral fixation, testicular lymph drainage to para-aortic nodes for the inguinal approach to orchidectomy, and left testicular vein drainage into the renal vein for left varicocele.`,
    `For the classification of hydrocele, draw the processus vaginalis and its patterns of closure; a sketch with labelled hernia, communicating hydrocele, vaginal hydrocele and encysted hydrocele of the cord earns marks quickly.`,
    `Be able to compare Lord's plication, Jaboulay's procedure and excision of the sac, and to say which you would use for a thin-walled sac, a large sac and a thick filarial sac.`,
    `Remember the TWIST score components and their weights, and the Dubin and Amelar grades of varicocele; both appear in Part I examinations.`,
    `In Fournier's gangrene questions, state the fascial planes involved, why the testes are spared, and that the FGSI predicts outcome but must not delay debridement.`,
  ],

  clinicalPearls: [
    `Always examine the scrotum of a boy who presents with lower abdominal pain or vomiting; adolescents often do not volunteer testicular pain.`,
    `An analgesic injection given elsewhere may mask the severity of torsion; a boy who is comfortable on arrival can still have a dead testis.`,
    `Prehn's sign is unreliable and should never be used to exclude torsion.`,
    `A horizontal lie of the unaffected testis on standing is a useful pointer to a bell-clapper deformity on both sides.`,
    `A boy with "epididymitis" before puberty has torsion or appendage torsion until proven otherwise.`,
    `In Fournier's gangrene, pain and systemic upset out of proportion to the visible skin changes is the early warning; the skin is the last tissue to show the necrosis beneath.`,
    `A hydrocele that suddenly appears in a young man, or is lax, suggests a secondary cause; scan the testis.`,
    `Taking tumour markers before orchidectomy is easy to forget in a busy unit; a baseline sample is needed to interpret the postoperative decline.`,
    `In a hydrocelectomy, haemostasis decides the outcome; most complications follow a missed bleeding vessel in the dartos or the cut edge of the sac.`,
  ],

  commonMistakes: [
    `Sending a boy with suspected torsion for Doppler ultrasound, or waiting for a radiologist in the morning, instead of proceeding to exploration.`,
    `Diagnosing epididymo-orchitis in an adolescent with sudden pain because the urine dipstick shows leucocytes, and missing torsion.`,
    `Fixing only the affected testis after torsion and leaving the opposite bell-clapper testis at risk.`,
    `Aspirating or operating on a hydrocele through the scrotum without imaging the testis, and later finding a tumour.`,
    `Biopsying a testicular mass through the scrotum or performing a trans-scrotal orchidectomy for a suspected tumour.`,
    `Performing Jaboulay's procedure on a child with a communicating hydrocele, leaving the patent processus untreated.`,
    `Treating early Fournier's gangrene as simple cellulitis with oral antibiotics, or delaying debridement to obtain a CT scan.`,
    `Repeated courses of antibiotics for a hard testicular swelling that does not resolve, without ultrasound or tumour markers.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the testis and scrotum.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021. Chapters on scrotal and testicular disorders and on paediatric scrotal conditions.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Barbosa JA, Tiseo BC, Barayan GA, et al. Development and initial validation of a scoring system to diagnose testicular torsion in children. Journal of Urology. 2013;189(5):1859–1864.`,
    `Zhao LC, Lautz TB, Meeks JJ, Maizels M. Pediatric testicular torsion epidemiology using a national database: incidence, risk of orchiectomy and possible measures toward improving the quality of care. Journal of Urology. 2011;186(5):2009–2013.`,
    `Workowski KA, Bachmann LH, Chan PA, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recommendations and Reports. 2021;70(4):1–187.`,
    `Laor E, Palmer LS, Tolia BM, Reid RE, Winter HI. Outcome prediction in patients with Fournier's gangrene. Journal of Urology. 1995;154(1):89–92.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clinical Infectious Diseases. 2014;59(2):e10–e52.`,
    `European Association of Urology. EAU Guidelines on Paediatric Urology. Arnhem: EAU Guidelines Office; current edition.`,
    `European Association of Urology. EAU Guidelines on Sexual and Reproductive Health (male infertility and varicocele). Arnhem: EAU Guidelines Office; current edition.`,
    `European Association of Urology. EAU Guidelines on Urological Trauma. Arnhem: EAU Guidelines Office; current edition.`,
    `European Association of Urology. EAU Guidelines on Testicular Cancer. Arnhem: EAU Guidelines Office; current edition.`,
    `Dubin L, Amelar RD. Varicocele size and results of varicocelectomy in selected subfertile men with varicocele. Fertility and Sterility. 1970;21(8):606–609.`,
    `World Health Organization. Surgical approaches to the urogenital manifestations of lymphatic filariasis: report of an informal consultation. Geneva: WHO; 2002 (WHO/CDS/CPE/CEE/2002.33).`,
    `World Health Organization. Lymphatic filariasis: managing morbidity and preventing disability. An aide-mémoire for national programme managers. Geneva: WHO; 2013.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 14-year-old boy is woken from sleep by severe left testicular pain and vomits twice. He arrives 4 hours after onset. The left testis is high-riding, very tender and swollen, and the left cremasteric reflex is absent. Urine dipstick shows a trace of leucocytes. The hospital ultrasound service opens in 5 hours. What is the most appropriate next step?`,
      options: [
        `Admit for intravenous antibiotics and scrotal elevation`,
        `Wait for colour Doppler ultrasound when the service opens`,
        `Proceed to urgent scrotal exploration with consent for bilateral fixation`,
        `Send urine for culture and review after the result`,
        `Discharge with analgesia and review in clinic in 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `The history (sudden pain from sleep, vomiting) and signs (high-riding tender testis, absent cremasteric reflex) give a TWIST score of at least 5, which strongly predicts torsion. Exploration must not be delayed for imaging; waiting 5 hours for Doppler would take him well past the 6-hour salvage window. A trace of leucocytes is common and does not establish epididymitis, so treating with antibiotics or awaiting urine culture risks losing the testis. Discharge is unsafe.`,
    },
    {
      id: 'q2',
      question: `At scrotal exploration for right testicular torsion in a 16-year-old, the testis is untwisted 720 degrees and wrapped in warm swabs for 15 minutes. It becomes pink and bleeds briskly from a small incision in the tunica albuginea. The left testis has not yet been examined. What should the surgeon do next?`,
      options: [
        `Fix the right testis and also fix the left testis at the same operation`,
        `Fix the right testis and arrange elective fixation of the left in six weeks`,
        `Perform right orchidectomy because it was twisted 720 degrees`,
        `Fix the right testis only, as the left side is not symptomatic`,
        `Return the right testis to the scrotum without fixation and observe`,
      ],
      correctAnswer: 0,
      explanation: `A testis that turns pink and bleeds promptly is viable and should be fixed. The bell-clapper deformity is usually bilateral, so the contralateral testis is fixed during the same anaesthetic; delaying it to a second operation leaves it at risk and needs a second anaesthetic. The number of twists does not decide viability; bleeding and colour do. Leaving either testis unfixed risks recurrent or contralateral torsion, which could leave the patient anorchic.`,
    },
    {
      id: 'q3',
      question: `A 9-year-old boy has had right scrotal pain for 18 hours. He is not vomiting. There is a tender pea-sized nodule at the upper pole of the right testis with a bluish discoloration seen through the skin; the rest of the testis is non-tender and lies normally, and the cremasteric reflex is present. Doppler ultrasound shows normal testicular flow. What is the most appropriate management?`,
      options: [
        `Emergency scrotal exploration and bilateral fixation`,
        `Intravenous ceftriaxone and oral doxycycline`,
        `Inguinal exploration with early cord clamping`,
        `Aspiration of the nodule under ultrasound guidance`,
        `Analgesia with a non-steroidal anti-inflammatory drug, rest and scrotal support`,
      ],
      correctAnswer: 4,
      explanation: `The blue dot sign, localised upper pole tenderness, preserved cremasteric reflex and normal Doppler flow indicate torsion of the appendix testis, which settles within about a week with rest, analgesia and support. Exploration is reserved for diagnostic doubt; here the diagnosis is secure. Antibiotics with doxycycline treat sexually transmitted epididymitis, which is not the picture in a prepubertal boy. Inguinal exploration with cord clamping is the approach for a testicular tumour. Aspiration has no role.`,
    },
    {
      id: 'q4',
      question: `A 24-year-old man has a two-day history of gradually increasing left scrotal pain, fever and dysuria after a new sexual partner. The left epididymis is swollen and tender behind a normal-lying testis, and the cremasteric reflex is present. Doppler shows increased epididymal flow. Which empirical regimen is most appropriate according to the 2021 CDC guideline?`,
      options: [
        `Oral levofloxacin 500 mg once daily for 10 days alone`,
        `Ceftriaxone 500 mg intramuscularly once plus doxycycline 100 mg orally twice daily for 10 days`,
        `Oral amoxicillin 500 mg three times daily for 5 days`,
        `Intravenous metronidazole 500 mg three times daily for 7 days`,
        `Oral azithromycin 1 g single dose alone`,
      ],
      correctAnswer: 1,
      explanation: `In a young sexually active man, epididymitis is usually caused by Chlamydia trachomatis or Neisseria gonorrhoeae, and the CDC 2021 regimen is ceftriaxone 500 mg intramuscularly once with doxycycline 100 mg twice daily for 10 days. Levofloxacin alone is for enteric organisms in older men or after instrumentation, and quinolone-resistant gonorrhoea makes it unreliable here. Amoxicillin and metronidazole do not cover the likely organisms. Single-dose azithromycin alone is inadequate for epididymitis and does not cover gonorrhoea reliably.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old man has noticed a painless, heavy swelling of his right testis for three months. The testis is hard and irregular, cannot be felt separately from the swelling, and does not transilluminate. The cord above is normal. Ultrasound shows a 3 cm hypoechoic intratesticular mass with internal vascularity. What is the most appropriate next step?`,
      options: [
        `Fine-needle aspiration cytology of the mass`,
        `Trans-scrotal biopsy under local anaesthesia`,
        `A six-week course of antibiotics and repeat ultrasound`,
        `Serum AFP, beta-hCG and LDH followed by radical inguinal orchidectomy`,
        `Trans-scrotal orchidectomy through a midline raphe incision`,
      ],
      correctAnswer: 3,
      explanation: `A solid, vascular intratesticular mass in a young man is a germ cell tumour until proven otherwise. Tumour markers are taken before surgery for staging and follow-up, and radical inguinal orchidectomy with early cord control is both diagnostic and therapeutic. Fine-needle aspiration, scrotal biopsy and trans-scrotal orchidectomy all breach the scrotal lymphatic barrier and risk inguinal spread and local recurrence. Prolonged antibiotics for a painless hard mass delay diagnosis, a common pattern in late referrals.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man has a painless left scrotal swelling for two years. The examiner can get above it; the testis cannot be felt separately, and the swelling transilluminates brilliantly. There is no cough impulse. What is the most appropriate step before planning surgery?`,
      options: [
        `Scrotal ultrasound to assess the testis`,
        `Diagnostic aspiration of the fluid in clinic`,
        `Serum tumour markers only`,
        `Herniography`,
        `Proceed to Jaboulay's procedure without investigation`,
      ],
      correctAnswer: 0,
      explanation: `This is a vaginal hydrocele: one can get above it, it transilluminates and the testis is hidden within it. Because the testis cannot be palpated, ultrasound is needed to exclude an underlying tumour or other secondary cause before treatment. Aspiration before imaging risks haematocele and, if a tumour is present, seeding. Tumour markers alone cannot exclude a non-secreting tumour. Herniography is unnecessary when one can get above the swelling. Operating without imaging the testis risks missing a secondary hydrocele.`,
    },
    {
      id: 'q7',
      question: `A 3-year-old boy has a right scrotal swelling present since infancy that is smaller in the morning and larger by evening. It transilluminates and one can just get above it. The testis is normal on ultrasound. Which operation is most appropriate?`,
      options: [
        `Lord's plication through a scrotal incision`,
        `Jaboulay's eversion of the sac`,
        `Inguinal herniotomy with ligation of the patent processus vaginalis`,
        `Aspiration and sclerotherapy`,
        `Subtotal excision of the tunica vaginalis through the scrotum`,
      ],
      correctAnswer: 2,
      explanation: `Diurnal variation in size shows a communicating hydrocele, caused by a patent processus vaginalis. Persisting beyond 2 years, it should be treated by inguinal herniotomy, ligating the processus at the deep ring. Scrotal operations such as Lord's plication, Jaboulay's procedure or excision of the sac treat the tunica but leave the communication open, so the hydrocele recurs and a hernia may develop. Sclerotherapy is contraindicated with a patent processus because sclerosant may reach the peritoneum.`,
    },
    {
      id: 'q8',
      question: `A 31-year-old man attends a fertility clinic. On standing, there is a mass of dilated veins above the left testis that is palpable without a Valsalva manoeuvre but not visible through the skin. It empties on lying down. Using the Dubin and Amelar system, what grade is this varicocele?`,
      options: [
        `Subclinical`,
        `Grade 1`,
        `Grade 3`,
        `Grade 4`,
        `Grade 2`,
      ],
      correctAnswer: 4,
      explanation: `In the Dubin and Amelar classification, grade 2 is palpable at rest when standing but not visible. Grade 1 is palpable only during a Valsalva manoeuvre, grade 3 is visible through the scrotal skin, and subclinical varicoceles are detected only on ultrasound or Doppler. There is no grade 4 in this system. The grade matters because only clinical, palpable varicoceles with abnormal semen are considered for treatment in infertile men.`,
    },
    {
      id: 'q9',
      question: `A 56-year-old man presents with a right-sided varicocele that appeared over six weeks and does not decompress when he lies down. He has also noticed some loss of weight. What is the most appropriate next investigation?`,
      options: [
        `Semen analysis`,
        `Scrotal thermography`,
        `Serum testosterone`,
        `Abdominal ultrasound or CT to look for a renal or retroperitoneal mass`,
        `Venography of the left testicular vein`,
      ],
      correctAnswer: 3,
      explanation: `Most varicoceles are left-sided and decompress on lying down. A new right-sided or non-decompressing varicocele in an older man suggests obstruction of venous drainage by a renal tumour, retroperitoneal mass or caval thrombus, and weight loss adds concern. Abdominal imaging is the priority. Semen analysis and testosterone are relevant to fertility, not to this red flag. Thermography has no diagnostic role, and left testicular venography investigates the wrong side.`,
    },
    {
      id: 'q10',
      question: `A 62-year-old man with poorly controlled diabetes has had perineal pain for two days. Pulse is 122 per minute and blood pressure 88/54 mmHg. The scrotal skin is dusky with a black patch, crepitus is felt, and pain is much worse than the skin appearance suggests. Apart from resuscitation, what is the most important determinant of his survival?`,
      options: [
        `Hyperbaric oxygen therapy within 48 hours`,
        `Urgent radical surgical debridement of all necrotic tissue`,
        `Computed tomography to define the extent before surgery`,
        `Calculation of the Fournier's Gangrene Severity Index`,
        `Oral antibiotics and daily dressings`,
      ],
      correctAnswer: 1,
      explanation: `This is Fournier's gangrene with septic shock. Alongside resuscitation and broad-spectrum intravenous antibiotics, urgent radical debridement is the key determinant of survival, and delay is the strongest modifiable predictor of death. Hyperbaric oxygen is an adjunct with limited evidence and is rarely available. CT may help in stable patients but must not delay surgery. The FGSI predicts outcome but does not change it. Oral antibiotics and dressings are wholly inadequate.`,
    },
    {
      id: 'q11',
      question: `During debridement for Fournier's gangrene in a 50-year-old man, the entire scrotal skin is necrotic and is excised, but both testes appear healthy and well perfused. What is the best explanation for this finding?`,
      options: [
        `The testes are protected by the external oblique aponeurosis`,
        `The testicular blood supply arises from the aorta via the spermatic cord, independent of the scrotal skin`,
        `The organisms in Fournier's gangrene cannot invade the tunica vaginalis`,
        `The cremasteric muscle forms an impermeable barrier to bacteria`,
        `The testes receive blood mainly from the internal pudendal artery`,
      ],
      correctAnswer: 1,
      explanation: `The testes are usually spared in Fournier's gangrene because their blood supply comes from the testicular arteries arising from the aorta and running in the cord, separate from the scrotal skin supplied by branches of the pudendal arteries. The external oblique contributes only a fascial layer and is no barrier. The organisms can invade any tissue with compromised blood supply. The cremaster is not a bacterial barrier. The internal pudendal artery supplies the scrotal skin, not the testis.`,
    },
    {
      id: 'q12',
      question: `A 45-year-old farmer from a filaria-endemic area of Nigeria has bilateral long-standing hydroceles, each larger than a mango. At operation the sacs are thick, fibrotic and adherent, and the fluid is slightly milky. Which operative approach is most appropriate?`,
      options: [
        `Lord's plication of both sacs`,
        `Aspiration of both sacs and injection of a sclerosant`,
        `Bilateral inguinal herniotomy`,
        `Bilateral orchidectomy`,
        `Excision of both sacs with careful haemostasis and drainage`,
      ],
      correctAnswer: 4,
      explanation: `Thick, fibrotic filarial sacs with chylous fluid recur after plication or eversion, and WHO guidance favours excision of the sac with meticulous haemostasis, often with a drain. Lord's plication suits thin-walled, small to moderate sacs. Aspiration and sclerotherapy have high recurrence and are a poor choice in fit adults. Herniotomy treats a patent processus, which is not the mechanism of filarial hydrocele. Orchidectomy removes healthy testes unnecessarily.`,
    },
    {
      id: 'q13',
      question: `A 35-year-old man has a painless swelling in the left hemiscrotum. One can get above it. It lies above and behind the testis, which is felt separately below it. It is tense, lobulated and transilluminates brilliantly. What is the most likely diagnosis?`,
      options: [
        `Epididymal cyst`,
        `Vaginal hydrocele`,
        `Varicocele`,
        `Indirect inguinal hernia`,
        `Seminoma`,
      ],
      correctAnswer: 0,
      explanation: `A tense, lobulated, brilliantly transilluminating swelling above and behind a separately palpable testis is an epididymal cyst. In a vaginal hydrocele the testis is enclosed by the fluid and usually cannot be felt separately. A varicocele feels like a bag of worms and does not transilluminate. One cannot get above an inguinoscrotal hernia. A seminoma is a solid testicular mass that does not transilluminate and is not separate from the testis.`,
    },
    {
      id: 'q14',
      question: `A 22-year-old man has a large right scrotal swelling. The examiner cannot get above it. It has a cough impulse, does not transilluminate and becomes smaller when he lies down. What is the most likely diagnosis?`,
      options: [
        `Encysted hydrocele of the cord`,
        `Large vaginal hydrocele`,
        `Indirect inguinoscrotal hernia`,
        `Grade 3 varicocele`,
        `Lipoma of the cord`,
      ],
      correctAnswer: 2,
      explanation: `Inability to get above a swelling, a cough impulse and reduction on lying down indicate an inguinoscrotal hernia through a patent processus. A vaginal hydrocele allows the examiner to get above it and transilluminates. An encysted hydrocele of the cord is a discrete swelling above which the cord is felt. A varicocele empties on lying down and has a cough impulse but the cord can be felt above it, and it feels like a bag of worms. A lipoma has no cough impulse.`,
    },
    {
      id: 'q15',
      question: `A 13-year-old boy has had severe right scrotal pain for 3 hours. He lives 6 hours by road from the nearest hospital with a surgeon. The local doctor, trained in the technique, gives analgesia and attempts manual detorsion. The pain settles and the testis descends. What is the most appropriate further management?`,
      options: [
        `No further action because detorsion was successful`,
        `Review in clinic in two weeks with ultrasound`,
        `Elective fixation of the right testis only, in six months`,
        `Urgent transfer for scrotal exploration and bilateral fixation`,
        `Antibiotics for presumed epididymitis`,
      ],
      correctAnswer: 3,
      explanation: `Manual detorsion buys time but is often incomplete, and the bell-clapper deformity remains on both sides, so retorsion can occur at any time. Exploration with bilateral fixation is still required, and it should be arranged urgently to confirm full untwisting. Doing nothing, delayed review or delayed unilateral fixation leaves both testes at risk. Antibiotics are inappropriate because the history and response to detorsion confirm torsion, not infection.`,
    },
    {
      id: 'q16',
      question: `A 19-year-old man was kicked in the scrotum during a football match 6 hours ago. The right hemiscrotum is swollen and tender. Ultrasound shows a moderate haematocele, a heterogeneous testicular parenchyma and a break in the tunica albuginea. What is the most appropriate management?`,
      options: [
        `Ice packs, scrotal support and review in one week`,
        `Aspiration of the haematocele under ultrasound guidance`,
        `Antibiotics and repeat ultrasound in 48 hours`,
        `Early scrotal exploration, debridement and repair of the tunica albuginea`,
        `Radical inguinal orchidectomy`,
      ],
      correctAnswer: 3,
      explanation: `A disrupted tunica albuginea with heterogeneous parenchyma indicates testicular rupture. Early exploration with debridement of extruded tubules and closure of the tunica albuginea gives much higher salvage than delay. Conservative management or waiting for repeat imaging risks infection, atrophy and later orchidectomy. Aspiration does not treat the rupture and may introduce infection. Radical inguinal orchidectomy is the operation for a suspected tumour, not for trauma, and would remove a salvageable testis.`,
    },
    {
      id: 'q17',
      question: `A 68-year-old man with a long-term urethral catheter for urinary retention develops a painful, swollen right hemiscrotum over two days with fever. The epididymis is tender and thickened. What is the most likely causative organism?`,
      options: [
        `Escherichia coli`,
        `Chlamydia trachomatis`,
        `Neisseria gonorrhoeae`,
        `Mumps virus`,
        `Treponema pallidum`,
      ],
      correctAnswer: 0,
      explanation: `In older men with bladder outflow obstruction, catheterisation or instrumentation, epididymo-orchitis is usually caused by enteric Gram-negative organisms, most often Escherichia coli, which ascend from infected urine. Chlamydia and gonorrhoea are typical of sexually active younger men. Mumps orchitis follows parotitis, mainly in adolescents and young men, and affects the testis rather than primarily the epididymis. Syphilis produces a painless gumma rather than an acute epididymitis.`,
    },
    {
      id: 'q18',
      question: `A 17-year-old boy develops painful swelling of both testes five days after bilateral parotid swelling. He is febrile. Both testes are swollen and tender. What is the most appropriate management?`,
      options: [
        `Bilateral scrotal exploration`,
        `Rest, scrotal support, analgesia and anti-inflammatory drugs`,
        `Intramuscular ceftriaxone and oral doxycycline`,
        `Oral corticosteroids for six weeks to prevent sterility`,
        `Radical inguinal orchidectomy of the larger testis`,
      ],
      correctAnswer: 1,
      explanation: `Bilateral orchitis a few days after parotitis in an adolescent is mumps orchitis. Management is supportive with rest, scrotal support and analgesia. Bilateral torsion is extremely rare and the history is typical of mumps, so exploration is not needed. Antibiotics do not treat a viral infection. Corticosteroids have not been shown to prevent atrophy or subfertility. Orchidectomy has no role. He should be counselled that atrophy may follow, though complete sterility is uncommon.`,
    },
    {
      id: 'q19',
      question: `A 7-year-old boy has developed a red, swollen scrotum over 12 hours. The swelling extends into the perineum and right groin. He is afebrile and plays happily; both testes are of normal size, lie normally and are non-tender, and both cremasteric reflexes are present. What is the most likely diagnosis?`,
      options: [
        `Testicular torsion`,
        `Fournier's gangrene`,
        `Epididymo-orchitis`,
        `Incarcerated inguinal hernia`,
        `Acute idiopathic scrotal oedema`,
      ],
      correctAnswer: 4,
      explanation: `Rapid red oedema of the scrotal skin spreading to the perineum and groin, in a well, afebrile young boy with normal non-tender testes and present reflexes, is acute idiopathic scrotal oedema, probably allergic, which settles in a few days. Torsion produces a tender, high-riding testis. Fournier's gangrene causes systemic toxicity and skin necrosis. Epididymo-orchitis is uncommon in prepubertal boys and the epididymis would be tender. An incarcerated hernia causes a tender, irreducible groin swelling.`,
    },
    {
      id: 'q20',
      question: `Which anatomical fact best explains why a testicular tumour must be removed through an inguinal rather than a scrotal incision?`,
      options: [
        `The testicular artery arises from the internal iliac artery`,
        `The scrotal skin drains to the para-aortic lymph nodes`,
        `The testis drains to the para-aortic nodes, whereas the scrotal skin drains to the inguinal nodes`,
        `The tunica vaginalis communicates with the peritoneal cavity in adults`,
        `The cremaster muscle carries tumour cells to the inguinal canal`,
      ],
      correctAnswer: 2,
      explanation: `The testis develops on the posterior abdominal wall, so its lymphatics follow the testicular vessels to the para-aortic nodes. The scrotal skin drains to the superficial inguinal nodes. A scrotal incision through a tumour opens a new route of spread to the inguinal nodes and risks local recurrence. The testicular artery arises from the aorta, not the internal iliac. The tunica normally does not communicate with the peritoneum in adults. The cremaster does not carry tumour cells.`,
    },
    {
      id: 'q21',
      question: `A 2-day-old boy has a firm, non-tender, dark blue swelling of the left hemiscrotum noticed at birth. The swelling does not transilluminate. Which type of torsion is most likely?`,
      options: [
        `Intravaginal torsion due to a bell-clapper deformity`,
        `Torsion of the appendix testis`,
        `Extravaginal torsion of the testis and its coverings`,
        `Torsion between the testis and the epididymis`,
        `Torsion of an undescended testis in the inguinal canal`,
      ],
      correctAnswer: 2,
      explanation: `Perinatal torsion is extravaginal: before the tunica vaginalis is fixed to the scrotal wall, the testis, tunica and cord twist together above the tunica, often before birth, producing a firm, discoloured, non-tender hemiscrotum. Intravaginal torsion with a bell-clapper deformity is typical of adolescents. Appendage torsion affects older prepubertal boys and spares the testis. Mesorchial torsion is rare. The testis here lies in the scrotum, so torsion of an undescended testis does not fit.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old man has a chronic, painless, firm and craggy enlargement of the right epididymis for three months that has not responded to two courses of antibiotics. The vas feels beaded and there is a small discharging sinus on the posterior scrotal wall. He is HIV positive. What is the most likely diagnosis?`,
      options: [
        `Tuberculous epididymo-orchitis`,
        `Chlamydial epididymitis`,
        `Epididymal cyst`,
        `Adenomatoid tumour of the epididymis`,
        `Sperm granuloma`,
      ],
      correctAnswer: 0,
      explanation: `A chronic, craggy epididymal mass with a beaded vas and a posterior scrotal sinus, failing to respond to antibiotics in a man with HIV, is classical tuberculous epididymo-orchitis. It needs urine testing for mycobacteria, GeneXpert, chest imaging and standard anti-tuberculous therapy. Chlamydial epididymitis is acute and responds to treatment. An epididymal cyst transilluminates and does not form sinuses. An adenomatoid tumour is a small smooth nodule. A sperm granuloma follows vasectomy.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man underwent Jaboulay's procedure for a large hydrocele yesterday. This morning the scrotum is tensely swollen, purple and painful, and the dressing is bloodstained. Which complication is most likely, and how is it best prevented?`,
      options: [
        `Recurrence of the hydrocele; prevented by Lord's plication`,
        `Testicular torsion; prevented by fixation of the testis`,
        `Wound infection; prevented by prophylactic antibiotics`,
        `Fournier's gangrene; prevented by daily dressings`,
        `Scrotal haematoma; prevented by meticulous haemostasis, with a drain when dissection is extensive`,
      ],
      correctAnswer: 4,
      explanation: `A tense, purple, painful scrotum within a day of hydrocelectomy is a scrotal haematoma, the commonest significant complication, especially after dissection of a large sac. It is prevented by meticulous haemostasis of the dartos and cut edges and, after extensive dissection, a drain. Recurrence presents months later. Torsion after hydrocelectomy is very rare. Infection appears later with fever and discharge. Fournier's gangrene causes necrosis and toxicity, not acute swelling on the first day.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old man treated for "epididymo-orchitis" four weeks ago with ceftriaxone and doxycycline still has a firm, painless, enlarged left testis. The epididymis is no longer tender. What is the most appropriate next step?`,
      options: [
        `A further four-week course of a fluoroquinolone`,
        `Reassurance and review in six months`,
        `Trans-scrotal biopsy of the testis`,
        `Scrotal ultrasound and serum AFP, beta-hCG and LDH`,
        `Treatment for mumps orchitis`,
      ],
      correctAnswer: 3,
      explanation: `A testicular swelling that persists after treatment of presumed epididymo-orchitis may be a tumour; a minority of germ cell tumours present with pain mistaken for infection. Ultrasound and tumour markers are required now. Repeated antibiotics and prolonged observation are the common errors that delay diagnosis of testicular cancer. Trans-scrotal biopsy is contraindicated because of lymphatic spread. Mumps orchitis follows parotitis, settles in weeks, and does not explain a persisting firm painless mass.`,
    },
    {
      id: 'q25',
      question: `A 15-year-old boy with acute left scrotal pain has a TWIST score of 2: he has nausea and a high-riding testis, but no swelling or hardness and the cremasteric reflex is present. A skilled sonographer is available immediately. What is the most appropriate approach?`,
      options: [
        `Immediate exploration without imaging, as for a high score`,
        `Immediate Doppler ultrasound, with exploration if the scan or clinical course raises any doubt`,
        `Discharge home because the score excludes torsion`,
        `Start antibiotics and reassess the score in 24 hours`,
        `Manual detorsion followed by discharge`,
      ],
      correctAnswer: 1,
      explanation: `Nausea and a high-riding testis score one point each, a total of two, in the low-risk band. Low scores make torsion less likely but do not exclude it, so with an experienced sonographer immediately available, Doppler ultrasound is reasonable, with exploration if any doubt remains. Immediate exploration is reserved for high scores or a typical picture. Discharge, antibiotics with delayed review, or blind detorsion without confirmation are unsafe.`,
    },
  ],
};

export default article;
