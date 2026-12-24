import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Urolithiasis: Urinary Stone Disease from Renal Colic to Prevention`,

  overview: `Urolithiasis is the formation of solid concretions (calculi) within the urinary tract. The term covers stones in the kidney (nephrolithiasis), the ureter (ureterolithiasis), the bladder (cystolithiasis) and the urethra. It is one of the oldest diseases recorded in medicine: bladder stones have been found in Egyptian mummies, and "cutting for the stone" is the only operation named in the Hippocratic oath, which told physicians to leave it to those who practised it.

For the surgeon on call, urolithiasis matters for three reasons. First, renal colic is among the most painful conditions a patient can suffer and is a frequent cause of attendance at the emergency room; the house officer must relieve that pain quickly and safely. Second, a stone that obstructs an infected kidney can kill within hours through urosepsis, and the correct response (drainage of the kidney, not an attempt to remove the stone) is a classic examination question and a classic cause of avoidable death. Third, stone disease recurs: roughly half of first-time stone formers will form another stone within about ten years if nothing is done, so every episode is an opportunity to find a cause and prevent the next.

The management of stones has changed more in the last forty years than almost any other area of surgery. Open pyelolithotomy and ureterolithotomy, once routine, have largely been replaced in well-equipped centres by extracorporeal shock wave lithotripsy (SWL), ureteroscopy with laser lithotripsy (URS) and percutaneous nephrolithotomy (PCNL). In many hospitals in Nigeria and across West Africa, however, endourological equipment is limited, expensive or intermittently available, and open stone surgery remains a necessary and respectable skill. A junior resident must therefore understand both the modern algorithm and how to adapt it when the ideal tool is not on the shelf.

This lecture begins with definitions and epidemiology, then covers the applied anatomy of the urinary tract, the physical chemistry and pathogenesis of stone formation, the types of stone and their risk factors, clinical presentation, investigation, emergency management, conservative and medical expulsive therapy, the interventional options and how to choose among them, bladder and urethral stones, complications, metabolic evaluation and prevention, and finally special groups and practice in resource-limited settings. Haematuria and urinary tract trauma, and scrotal conditions, have their own articles in this library and are discussed here only where they overlap with stones.`,

  learningObjectives: [
    `Define urolithiasis and its anatomical subtypes, and describe its epidemiology globally and in West Africa, including the historical pattern of endemic paediatric bladder stones.`,
    `Explain the physical chemistry of stone formation (supersaturation, nucleation, growth, aggregation, inhibitors and promoters) and relate it to each major stone type.`,
    `Describe the clinical features of renal colic, distinguish it from its important differential diagnoses, and recognise the red flags of the obstructed infected kidney.`,
    `Select and interpret investigations, including non-contrast CT KUB, ultrasound, plain radiography, urinalysis, culture, renal function and a metabolic screen.`,
    `Manage acute renal colic with evidence-based analgesia, and outline the indications for medical expulsive therapy, for emergency decompression and for definitive stone removal.`,
    `Compare SWL, ureteroscopy, PCNL and open surgery in terms of indications, contraindications, results and complications, and apply a treatment algorithm by stone size and site.`,
    `Plan metabolic evaluation and stone prevention, including fluid, dietary and drug measures tailored to stone type.`,
    `Adapt management to pregnancy, children, the elderly, the solitary kidney and resource-limited practice.`,
  ],

  sections: [
    {
      title: `Definitions, Burden and Epidemiology`,
      content: `A **urinary calculus** is a crystalline concretion with an organic matrix that forms in the urinary tract. Most stones form in the kidney (in the renal papillae and collecting system) and then either stay there or move down into the ureter. Bladder stones may form primarily in the bladder (usually because of outflow obstruction, stasis, infection or a foreign body) or may be renal stones that have passed down and then grown. Urethral stones are almost always stones from above that lodge on the way out.

Several terms are used precisely and are worth learning:

- **Nephrolithiasis**: stones within the renal collecting system or parenchyma.
- **Nephrocalcinosis**: diffuse calcification within the renal parenchyma itself, typical of medullary sponge kidney, distal renal tubular acidosis and hyperparathyroidism. It is not the same as a stone in the collecting system.
- **Staghorn calculus**: a branched stone filling the renal pelvis and extending into two or more calyces. A partial staghorn occupies the pelvis and some calyces; a complete staghorn fills most of the collecting system.
- **Renal colic**: severe pain caused by acute obstruction of the upper urinary tract, usually by a stone, with distension of the collecting system and ureteric spasm.
- **Stone free**: no residual fragments on imaging after treatment. Many series accept "clinically insignificant residual fragments" of up to about 4 mm, but residual fragments can grow, so the strict definition is better.
- **Recurrent stone former**: a patient who has formed more than one stone episode; the risk of recurrence guides how intensively to investigate.

**Global burden.** Stone disease is common. Lifetime prevalence is estimated at roughly 1–15% depending on region, with the highest figures in hot, dry countries and in industrialised societies with high animal protein and salt intake. The prevalence has risen in many countries over recent decades, in parallel with obesity, diabetes and the metabolic syndrome. Men have traditionally been affected about two to three times as often as women, although the gap is narrowing. Peak incidence is between the third and fifth decades of life.

**Recurrence.** Without preventive measures, about half of patients form a further stone within about five to ten years. This is why a single episode of colic should be followed by at least a basic metabolic assessment, and recurrent or high-risk stone formers by a full one.

**Africa and Nigeria.** Upper tract stone disease was historically described as less common in black Africans than in white or Asian populations, and published Nigerian series from teaching hospitals have generally reported it as a less frequent urological admission than in Europe or the Middle East. Reliable population prevalence data for Nigeria do not exist, so be careful of any precise figure. What is clear from clinical practice is that stone disease is being seen more often in our cities as diets and lifestyles change, that patients frequently present late with large stones, hydronephrosis, infection or impaired renal function, and that infection-related stones remain important.

**Endemic bladder stones.** In parts of North Africa, the Middle East, the Indian subcontinent and South-East Asia (and historically in Europe), primary bladder stones in young boys from poor communities were a major problem, linked to diets low in animal protein and phosphate and high in cereal, with chronic dehydration and diarrhoea. These "endemic" stones are typically ammonium urate and calcium oxalate. Their incidence has fallen wherever nutrition has improved. In adults today, bladder stones are mostly secondary to bladder outlet obstruction, neurogenic bladder, catheters or foreign bodies, and in our setting to urethral stricture and benign prostatic enlargement; in areas where urinary schistosomiasis is endemic, a fibrotic, calcified bladder adds to stasis and infection.`,
    },
    {
      title: `Applied Anatomy of the Upper Urinary Tract`,
      content: `Understanding where stones form, where they stop and where their pain is felt depends on anatomy that every examination candidate must be able to describe.`,
      subsections: [
        {
          title: `Kidney and collecting system`,
          content: `The kidneys lie retroperitoneally on the posterior abdominal wall, from about the twelfth thoracic to the third lumbar vertebra, the right slightly lower than the left because of the liver. Each kidney has 8–18 renal pyramids whose apices (papillae) project into minor calyces. Minor calyces join to form two or three major calyces (upper, middle or interpolar, lower), which join to form the renal pelvis. The pelvis narrows at the pelviureteric junction (PUJ) to become the ureter.

Stones usually begin at the papilla, either as an interstitial calcium phosphate plaque (Randall's plaque) that erodes through the urothelium, or as a plug within the duct of Bellini. A stone that breaks free lies in a calyx; the **lower pole calyces** are dependent and drain against gravity, so fragments tend to collect there and clear poorly after SWL. This is why lower pole anatomy (infundibular length, width and the infundibulopelvic angle) influences the choice of treatment.

For PCNL, the key anatomy is the **avascular plane of Brödel**, a relatively bloodless zone along the posterolateral convex border of the kidney between the anterior and posterior segmental arterial territories. Puncture is ideally made through the tip of a posterior calyx (end-on through the papilla) to avoid the larger interlobar and arcuate vessels near the infundibulum. The pleura reaches down to the eleventh and twelfth ribs posteriorly, so supracostal punctures carry a risk of pneumothorax and hydrothorax; the colon may lie posterolateral to the kidney (retrorenal colon), especially in thin patients and on the left, and must be identified on CT before puncture.`,
        },
        {
          title: `The ureter and its three narrowings`,
          content: `The ureter is about 25–30 cm long in the adult. It descends on psoas, crosses the pelvic brim anterior to the bifurcation of the common iliac artery, runs down the pelvic side wall and enters the bladder obliquely, passing through the detrusor in a submucosal tunnel of about 1.5–2 cm before opening at the ureteric orifice. This oblique tunnel is the antireflux mechanism.

Stones impact at three classic points of narrowing:

| Site | Anatomical reason | Clinical note |
|---|---|---|
| Pelviureteric junction | Funnel-shaped transition from pelvis to ureter | May coexist with congenital PUJ obstruction |
| Pelvic brim | Ureter angulates over the iliac vessels | Pain often referred to the iliac fossa |
| Vesicoureteric junction | Intramural tunnel is the narrowest part of the ureter | Commonest site of impaction; causes frequency, urgency and strangury |

In women, the ureter also passes under the uterine artery near the cervix, and in men it is crossed by the vas deferens; these are not classic sites of stone impaction but matter in pelvic surgery.`,
        },
        {
          title: `Innervation and patterns of referred pain`,
          content: `The kidney and ureter receive sympathetic fibres from roughly T10 to L2 and parasympathetic fibres from the vagus (upper tract) and pelvic splanchnic nerves (lower ureter). Visceral pain from distension of the renal capsule and collecting system is felt in the loin and costovertebral angle (T10–T12 dermatomes).

As the stone moves down, the pain moves too:

- **Upper ureter and PUJ**: loin pain radiating to the flank and anterior abdomen.
- **Mid ureter**: pain radiating to the iliac fossa and lower abdomen, easily confused with appendicitis on the right and diverticulitis on the left.
- **Lower ureter and vesicoureteric junction**: pain radiating to the groin, the testis or the labium majus (through the genitofemoral and ilioinguinal nerves, L1–L2), with irritative bladder symptoms (frequency, urgency, dysuria, strangury) and sometimes pain at the tip of the penis.

Pain referred to the testis with a normal testis on examination should make you think of a ureteric stone; an abnormal, tender, high-riding testis should make you think of torsion first.

Shared autonomic connections with the coeliac ganglion and gut explain the nausea, vomiting and sometimes reflex ileus that accompany colic.`,
        },
      ],
    },
    {
      title: `Pathophysiology of Stone Formation`,
      content: `A stone forms when the urine holds more of a salt in solution than it can stably dissolve, and when the balance between substances that promote crystallisation and those that inhibit it tips towards crystallisation. The process can be described in stages that recur in every type of stone.`,
      subsections: [
        {
          title: `Supersaturation and the stages of formation`,
          content: `For any salt, urine can be:

- **Undersaturated**: crystals dissolve and no stone forms.
- **Metastable**: supersaturated but below the formation product. Existing crystals can grow, but new crystals do not form spontaneously. Normal urine is usually metastable for calcium oxalate.
- **Unstable (above the formation product)**: crystals form spontaneously (homogeneous nucleation).

The steps of stone formation are:

1. Supersaturation of urine with a stone-forming salt.
2. Nucleation, either homogeneous (pure crystals forming spontaneously) or, much more commonly, heterogeneous, in which crystals form on a surface such as cell debris, another crystal or a Randall's plaque.
3. Crystal growth, as further ions are added to the crystal lattice.
4. Aggregation, in which crystals clump together into larger particles.
5. Retention, when particles become large enough, or attached firmly enough to the urothelium, not to be washed out. A stone is born when a particle is retained long enough to keep growing.

Urine volume is the single most important determinant of supersaturation: halving the volume roughly doubles the concentration of every solute. This is why hot climates, outdoor manual work, fever, diarrhoea and low fluid intake all promote stones.`,
        },
        {
          title: `Promoters, inhibitors and urinary pH`,
          content: `**Promoters** of crystallisation include high urinary calcium, oxalate, uric acid, cystine and phosphate; low urine volume; and urinary stasis and infection.

**Inhibitors** include:

- **Citrate**: binds calcium to form a soluble complex and directly inhibits crystal growth and aggregation. Hypocitraturia is common in stone formers.
- **Magnesium**: forms soluble complexes with oxalate.
- **Macromolecules**: uromodulin (Tamm–Horsfall protein), nephrocalcin, osteopontin and glycosaminoglycans inhibit aggregation and adhesion.
- **Pyrophosphate**: inhibits calcium phosphate crystallisation.

**Urinary pH** has opposite effects on different stones:

| Stone | Effect of acid urine | Effect of alkaline urine |
|---|---|---|
| Uric acid | Favoured (below about pH 5.5) | Dissolves; alkalinisation is a treatment |
| Cystine | Favoured | More soluble only at very high pH (above about 7.5) |
| Calcium oxalate | Largely pH independent | Largely pH independent |
| Calcium phosphate | Less likely | Favoured (above about pH 6.5) |
| Struvite | Does not form | Forms; requires pH above about 7.2 |

This table explains several clinical facts: why potassium citrate (an alkali) dissolves uric acid stones, why over-alkalinisation can produce calcium phosphate stones, and why struvite stones need a urease-producing infection that drives the pH up.`,
        },
        {
          title: `Randall's plaques and the effects of obstruction`,
          content: `In many idiopathic calcium oxalate stone formers, the stone grows on a **Randall's plaque**: a deposit of calcium phosphate (apatite) that begins in the basement membrane of the thin loop of Henle, spreads through the interstitium to the papillary tip and becomes exposed to urine when the overlying urothelium breaks down. Calcium oxalate then deposits on this exposed plaque. In other patients, notably those with distal renal tubular acidosis, enteric hyperoxaluria or cystinuria, crystals form within and plug the collecting ducts instead.

When a stone obstructs the ureter, pressure in the collecting system rises sharply. In the first hours, renal blood flow increases (prostaglandin mediated vasodilatation) and then, over several hours, falls as the afferent arteriole constricts, so that glomerular filtration in the obstructed kidney drops. This is the reason NSAIDs, which block prostaglandin synthesis, both relieve pain (by lowering pelvic pressure) and need caution in renal impairment. Pyelovenous and pyelolymphatic backflow and forniceal rupture can follow, producing perinephric urinoma.

Complete obstruction of a healthy kidney for a few days causes little permanent damage, but prolonged obstruction (weeks) causes progressive loss of function. Obstruction plus infection is far more dangerous: infected urine under pressure enters the bloodstream rapidly, causing bacteraemia and septic shock, and the kidney can become a bag of pus (pyonephrosis) and be destroyed.`,
        },
      ],
    },
    {
      title: `Stone Types and Risk Factors`,
      content: `Knowing the composition of a stone (from stone analysis, or predicted from imaging and urine chemistry) guides prevention and sometimes treatment. The main types are summarised below; the proportions are approximate and vary between populations.

| Stone type | Approximate frequency | Radiological appearance | Key associations |
|---|---|---|---|
| Calcium oxalate (monohydrate and dihydrate) | 60–70% | Radio-opaque, dense | Hypercalciuria, hyperoxaluria, hypocitraturia, low urine volume |
| Calcium phosphate (apatite, brushite) | 10–20% | Radio-opaque | Distal RTA, hyperparathyroidism, alkaline urine |
| Uric acid | 5–10% | Radiolucent on plain film; visible on CT | Gout, metabolic syndrome, diabetes, low urine pH, chemotherapy |
| Struvite (magnesium ammonium phosphate) | 5–15% | Radio-opaque, often staghorn | Urease-producing infection, neurogenic bladder, catheters |
| Cystine | 1–2% | Faintly opaque, ground-glass | Cystinuria (autosomal recessive) |
| Drug and rare stones | Under 1% | Often radiolucent | Indinavir, triamterene, sulfonamides, 2,8-dihydroxyadenine |

Mixed stones are common; calcium oxalate and calcium phosphate often coexist, and struvite stones frequently contain carbonate apatite.`,
      subsections: [
        {
          title: `Calcium stones`,
          content: `Calcium oxalate stones are the commonest type everywhere. The monohydrate form (whewellite) is hard and resistant to SWL; the dihydrate form (weddellite) is more brittle and fragments more easily. Risk factors are:

- **Hypercalciuria**, usually idiopathic (increased gut absorption, renal leak or bone resorption), but also from primary hyperparathyroidism, sarcoidosis, vitamin D excess, immobilisation and high salt intake (sodium increases calcium excretion).
- **Hyperoxaluria**: dietary (spinach, nuts, tea, chocolate, high-dose vitamin C), enteric (fat malabsorption in Crohn's disease, small bowel resection or bariatric bypass, in which unabsorbed fat binds gut calcium and leaves oxalate free to be absorbed in the colon), or primary (rare inherited enzyme defects that present in childhood with nephrocalcinosis and renal failure).
- **Hypocitraturia**: from metabolic acidosis (distal RTA, chronic diarrhoea), hypokalaemia, high animal protein intake and some drugs (topiramate, acetazolamide).
- **Hyperuricosuria**: urate crystals act as nuclei for calcium oxalate (heterogeneous nucleation).

A paradox that examiners like: a **low calcium diet increases** the risk of calcium oxalate stones, because less calcium is available in the gut to bind oxalate, so more oxalate is absorbed and excreted. Patients should take a normal calcium intake (about 1,000–1,200 mg per day from food), not restrict it.

Calcium phosphate stones form in alkaline urine and should prompt a search for distal (type 1) renal tubular acidosis and primary hyperparathyroidism.`,
        },
        {
          title: `Uric acid stones`,
          content: `Uric acid stones form when urine is persistently acidic (pH below about 5.5) rather than mainly because of high urate excretion. Persistently low urine pH is characteristic of insulin resistance, the metabolic syndrome and type 2 diabetes, and of chronic diarrhoea or ileostomy. Other causes are gout, high purine intake (red meat, offal, seafood), and high cell turnover (myeloproliferative disease, tumour lysis after chemotherapy).

Pure uric acid stones are radiolucent on a plain film and have a relatively low density on CT (typically under about 500 Hounsfield units). They are the only common stone that can be **dissolved medically**, by alkalinising the urine to a pH of about 6.5–7.0 with potassium citrate or sodium bicarbonate, with high fluid intake and, where urate excretion is high, allopurinol.`,
        },
        {
          title: `Struvite (infection) stones`,
          content: `Struvite stones form only in the presence of **urease-splitting organisms**: Proteus (the classic), Klebsiella, Providencia, Morganella, some Pseudomonas and Serratia strains, Staphylococcus saprophyticus and Ureaplasma urealyticum. E. coli, the commonest urinary pathogen, does not usually produce urease. Urease splits urea into ammonia and carbon dioxide; ammonia raises the urine pH and provides ammonium ions, which combine with magnesium and phosphate to precipitate as magnesium ammonium phosphate, while carbonate apatite precipitates alongside.

Struvite stones grow quickly, often fill the collecting system as staghorn calculi, and harbour bacteria within the stone, so antibiotics alone cannot sterilise them. Risk groups include women with recurrent urinary tract infection, patients with neurogenic bladder, spinal cord injury, long-term catheters, urinary diversion and anatomical obstruction. Untreated staghorn calculi lead to recurrent sepsis, loss of the kidney and, in old series, a substantial mortality, which is why complete stone clearance is the goal.`,
        },
        {
          title: `Cystine and other stones`,
          content: `**Cystinuria** is an autosomal recessive defect of renal tubular (and intestinal) reabsorption of the dibasic amino acids cystine, ornithine, lysine and arginine (remembered as "COLA"). Only cystine is poorly soluble, and it precipitates in acid urine. Cystine stones present in childhood or early adult life, recur frequently, are hard and resist SWL, and appear as hexagonal crystals on urine microscopy (pathognomonic). Management is very high fluid intake (aim for more than 3 litres of urine per day), alkalinisation to pH 7.5 or above, a low salt and low animal protein diet, and, if needed, thiol drugs such as tiopronin or D-penicillamine, which form soluble disulphide complexes with cystine.

**Drug stones** include indinavir (radiolucent even on CT), triamterene, sulfadiazine, ceftriaxone in children, and guaifenesin or ephedrine. Drugs can also promote stones indirectly: topiramate and acetazolamide (carbonic anhydrase inhibitors) cause calcium phosphate stones; high-dose vitamin C and calcium with vitamin D supplements can increase calcium oxalate risk.`,
        },
        {
          title: `Risk factors at a glance`,
          content: `| Category | Examples |
|---|---|
| Environmental and dietary | Hot climate, outdoor work, low fluid intake, high salt, high animal protein, low calcium intake, high oxalate foods, sugary drinks |
| Metabolic | Hypercalciuria, hyperoxaluria, hypocitraturia, hyperuricosuria, low urine pH, cystinuria |
| Systemic disease | Primary hyperparathyroidism, gout, metabolic syndrome, diabetes, obesity, sarcoidosis, inflammatory bowel disease, bariatric surgery |
| Renal tubular | Distal renal tubular acidosis, medullary sponge kidney |
| Anatomical and stasis | PUJ obstruction, horseshoe kidney, calyceal diverticulum, ureterocele, bladder outlet obstruction, urethral stricture, neurogenic bladder |
| Infection and foreign body | Urease-producing UTI, long-term catheter, forgotten stent, sutures or mesh in the bladder |
| Drugs | Topiramate, acetazolamide, indinavir, triamterene, vitamin C and D excess |
| Family and genetic | Positive family history, cystinuria, primary hyperoxaluria |

A **high-risk stone former** (one who needs full metabolic evaluation) includes children, patients with recurrent stones, a strong family history, solitary kidney, bilateral or large-volume disease, nephrocalcinosis, non-calcium stones (uric acid, cystine, struvite), bowel disease, hyperparathyroidism, gout or renal tubular acidosis.`,
        },
      ],
    },
    {
      title: `Clinical Presentation and Differential Diagnosis`,
      content: `Stones present in several ways: acute renal colic, chronic loin pain, haematuria, urinary tract infection, an incidental finding on imaging, or the consequences of long-standing obstruction (a loin mass, renal failure). Lower tract stones present with bladder symptoms.`,
      subsections: [
        {
          title: `Renal and ureteric colic`,
          content: `The typical history is of sudden onset of very severe, colicky loin pain, building to a crescendo over minutes, with waves of greater intensity superimposed on a constant background ache, radiating from loin to groin. The patient is **restless**, pacing, rolling about or unable to find a comfortable position, in contrast to the patient with peritonitis, who lies still because movement hurts. Nausea and vomiting are common, sweating and pallor may occur, and the patient may report previous similar episodes or passing gravel.

Haematuria, usually microscopic, is found in most patients (commonly quoted as about 80–90%). Its absence does not exclude a stone, especially when the ureter is completely obstructed. As the stone reaches the vesicoureteric junction, frequency, urgency and strangury develop and the pain radiates to the tip of the penis, the scrotum or the labium.

On examination, look for:

- Vital signs: tachycardia from pain is common, but **fever, rigors, hypotension or tachypnoea** suggest infection behind an obstruction and change everything.
- Loin and renal angle tenderness; the abdomen is usually soft without guarding or rebound.
- A palpable kidney, which suggests long-standing hydronephrosis or pyonephrosis.
- A normal testis in a man with groin pain, and a normal pelvic examination and negative pregnancy test in a woman of reproductive age.
- The abdominal aorta in an older patient, because a leaking aneurysm can mimic colic.`,
        },
        {
          title: `Other presentations`,
          content: `- **Chronic loin ache**: large renal stones, staghorn calculi and stones in calyceal diverticula may cause dull, intermittent discomfort rather than colic. Many staghorn calculi are almost painless.
- **Infection**: recurrent UTI, especially with Proteus, should raise suspicion of an infection stone. Pyelonephritis that fails to respond to antibiotics within 48–72 hours should prompt imaging for obstruction or abscess.
- **Pyonephrosis and urosepsis**: fever, rigors, loin tenderness, confusion, hypotension; a medical emergency.
- **Renal impairment**: bilateral obstruction or obstruction of a solitary kidney presents with oliguria or anuria and rising creatinine. Anuria in a patient with colic implies bilateral obstruction or a single functioning kidney until proven otherwise.
- **Incidental**: stones found on imaging done for other reasons.
- **Bladder stones**: interruption of the stream, terminal haematuria, suprapubic pain worse at the end of micturition and on movement, pain referred to the tip of the penis, and in boys pulling at the penis and priapism-like erections; recurrent UTI.
- **Urethral stones**: acute retention, a palpable hard lump along the urethra, dysuria and a poor stream.`,
        },
        {
          title: `Differential diagnosis of acute loin pain`,
          content: `Renal colic has a wide differential. Never accept the diagnosis without considering the conditions that can kill or that need a different operation.

| Condition | Distinguishing features |
|---|---|
| Leaking abdominal aortic aneurysm | Older patient (often over 60), hypotension, pulsatile mass, back pain; get imaging urgently, do not give a diagnosis of colic to a first presentation in this group without excluding it |
| Acute appendicitis | Migratory pain, anorexia, low-grade fever, tenderness and guarding at McBurney's point; patient lies still |
| Ectopic pregnancy | Missed period, positive pregnancy test, vaginal bleeding, shock |
| Ovarian torsion or ruptured cyst | Sudden pelvic pain, adnexal tenderness or mass, ultrasound findings |
| Acute pyelonephritis | Fever, rigors, loin tenderness, pyuria; pain constant rather than colicky |
| Biliary colic and cholecystitis | Right upper quadrant pain after fatty meals, Murphy's sign |
| Diverticulitis | Older patient, left iliac fossa tenderness, fever, change in bowel habit |
| Testicular torsion | Young male, tender high-riding testis, absent cremasteric reflex |
| Bowel obstruction or perforation | Distension, vomiting, absolute constipation, peritonism, free gas |
| Renal infarction or renal vein thrombosis | Atrial fibrillation, thrombophilia, raised LDH, normal CT KUB |
| Musculoskeletal pain and herpes zoster | Pain on movement, dermatomal rash appearing later |
| Sickle cell crisis or papillary necrosis | Known sickle cell disease, analgesic overuse, diabetes; sloughed papillae can obstruct the ureter |
| Drug-seeking behaviour | Repeated presentations demanding opioids, inconsistent history; still exclude a stone |

In Nigeria, remember that a patient with sickle cell disease may have papillary necrosis presenting exactly like colic, and that loin pain with haematuria in an area endemic for schistosomiasis can come from a ureteric stricture or calcified bladder rather than a stone.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `The aims of investigation are to confirm the stone, define its size, site and density, detect obstruction and infection, assess renal function, and, later, find a metabolic cause.`,
      subsections: [
        {
          title: `Bedside and laboratory tests`,
          content: `- **Urinalysis (dipstick)**: blood is present in most patients. Leucocytes and nitrites suggest infection. The pH is a clue: persistently below 5.5 suggests uric acid; above 7 with infection suggests struvite.
- **Urine microscopy**: red cells, white cells, bacteria and crystals (envelope-shaped calcium oxalate dihydrate, coffin-lid struvite, hexagonal cystine, rhomboid uric acid).
- **Midstream urine culture and sensitivity**: in every patient. In a febrile patient also send blood cultures before antibiotics.
- **Full blood count**: leucocytosis suggests infection, although mild leucocytosis can occur from stress alone.
- **Serum urea, creatinine and electrolytes**: baseline renal function, needed before NSAIDs, contrast and intervention.
- **C-reactive protein and lactate**: support a diagnosis of sepsis.
- **Serum calcium (corrected), phosphate and uric acid**: a basic metabolic screen for every first-time stone former; a raised calcium leads to parathyroid hormone measurement.
- **Pregnancy test** in every woman of reproductive age before imaging.
- **Clotting screen** before PCNL, SWL or any procedure in patients on anticoagulants or with liver disease.`,
        },
        {
          title: `Imaging options compared`,
          content: `**Non-contrast CT of the kidneys, ureters and bladder (CT KUB)** is the reference standard for acute flank pain in adults. It detects almost all stones regardless of composition (sensitivity and specificity well above 90%; indinavir stones are the exception), gives exact size and position, measures stone density in Hounsfield units and skin-to-stone distance, shows secondary signs of obstruction (hydronephrosis, perinephric stranding) and identifies alternative diagnoses such as appendicitis or aneurysm. Low-dose protocols reduce radiation substantially and are recommended for most patients other than the very obese.

| Modality | Strengths | Limitations |
|---|---|---|
| Non-contrast CT KUB | Reference standard; all stone types; size, site, density; alternative diagnoses | Radiation; cost and availability; avoided in pregnancy |
| Ultrasound | No radiation; cheap; portable; shows hydronephrosis, renal stones, bladder stones | Operator dependent; poor for mid-ureteric stones; overestimates size of small stones |
| Plain KUB radiograph | Cheap; follows radio-opaque stones over time; plans SWL | Misses radiolucent stones; overlying bowel gas and bone; phleboliths mimic stones |
| Intravenous urography | Anatomy and function; delay in nephrogram suggests obstruction | Contrast risk; largely replaced by CT; still useful where CT is unavailable |
| CT urography (with contrast) | Detailed anatomy of collecting system for PCNL planning | Contrast and higher radiation dose |
| MR urography | No radiation; second-line in pregnancy | Stones appear as filling defects only; expensive; limited availability |
| Diuretic renography (MAG3) | Split renal function; distinguishes obstruction from a baggy non-obstructed system | Not for acute diagnosis |

A pragmatic and well-supported strategy is to start with ultrasound in many patients, particularly the young, the pregnant and children, and to proceed to CT when the diagnosis is uncertain or when intervention is being planned. A large randomised trial in the United States (Smith-Bindman and colleagues, 2014) showed that initial ultrasound did not lead to worse outcomes than initial CT and reduced radiation exposure.

**Reading a plain film.** A stone along the course of the ureter (tips of the transverse processes, over the sacroiliac joint, then curving laterally to the ischial spine and medially to the bladder) is suggestive. **Phleboliths** (calcified pelvic veins) are round, smooth, often have a lucent centre and lie below the line of the ischial spines; ureteric stones are more irregular and lie along the line of the ureter. CT resolves the doubt: a ureteric stone usually shows a **soft tissue rim sign** (a halo of oedematous ureteric wall around the stone), whereas a phlebolith may show a **comet tail sign** (a tapering soft tissue tail, the non-calcified vein, extending from the calcification).`,
        },
        {
          title: `The radiolucent filling defect`,
          content: `On an intravenous urogram or a contrast CT, a filling defect in the renal pelvis or ureter that is not visible on the plain film has a short differential that is a favourite viva question:

| Cause | Pointers |
|---|---|
| Uric acid stone | Gout, metabolic syndrome, acid urine; still visible on non-contrast CT, usually under about 500 HU |
| Urothelial (transitional cell) carcinoma | Older smoker, painless visible haematuria; soft tissue density that enhances; urine cytology and ureteroscopy |
| Blood clot | Recent haematuria, trauma or anticoagulation; changes shape or disappears on repeat imaging |
| Sloughed papilla | Sickle cell disease, diabetes, analgesic overuse; ring shadow or clubbed calyx at the site |
| Fungus ball | Diabetes, immunosuppression, long-term catheters or antibiotics |
| Air | After instrumentation, or emphysematous infection |

Non-contrast CT separates most of these at once, because almost every stone is dense on CT, while tumour, clot and papilla are of soft tissue density.`,
        },
        {
          title: `Findings that predict treatment outcome`,
          content: `When planning intervention, record:

- **Stone size**: maximum diameter, or better stone volume or cumulative diameter for multiple stones. Size is the strongest predictor of spontaneous passage and of treatment success.
- **Site**: upper, mid or lower ureter; renal pelvis; upper, interpolar or lower calyx.
- **Stone density**: stones over about 1,000 Hounsfield units tend to be hard (calcium oxalate monohydrate, brushite, cystine) and respond poorly to SWL.
- **Skin-to-stone distance**: more than about 10 cm reduces SWL success, so very obese patients often do better with endoscopy.
- **Lower pole anatomy**: long, narrow infundibulum and an acute infundibulopelvic angle predict poor clearance of fragments after SWL.
- **Degree of hydronephrosis and renal function**: a poorly functioning kidney (below about 15% split function on renography) with a large stone may be better removed by nephrectomy than by stone surgery.
- **Anatomy and comorbidity**: horseshoe kidney, transplant, spinal deformity, bleeding risk, ability to tolerate anaesthesia.

Scoring systems such as the Guy's stone score and the S.T.O.N.E. nephrolithometry score grade PCNL complexity and help counselling, but they are aids, not rules.`,
        },
      ],
    },
    {
      title: `Emergency Management: Colic and the Obstructed Kidney`,
      content: `The first question in the emergency room is not "how big is the stone?" but "is this kidney obstructed and infected, or is the patient's renal function threatened?" Those patients need decompression. Everyone else needs analgesia and a plan.`,
      subsections: [
        {
          title: `Analgesia for renal colic`,
          content: `**NSAIDs are first-line.** They act at the cause of the pain: by inhibiting prostaglandin synthesis, they reduce renal blood flow and glomerular filtration on the obstructed side, lowering pressure in the collecting system, and they reduce ureteric oedema and spasm. Randomised trials and meta-analyses show that NSAIDs give pain relief at least as good as opioids, with less vomiting and less need for rescue analgesia. A large trial in Qatar (Pathan and colleagues, 2016) found intramuscular diclofenac at least as effective as intravenous morphine and intravenous paracetamol.

Commonly used regimens:

- **Diclofenac** 75 mg by deep intramuscular injection, or 100 mg rectally, with a maximum of 150 mg in 24 hours; then oral diclofenac 50 mg 8 hourly if needed.
- **Intravenous paracetamol** 1 g (15 mg/kg if under 50 kg) as an adjunct or where NSAIDs are contraindicated.
- **Opioids** (morphine titrated intravenously in small increments, or pethidine where it is the only available agent) for pain not controlled by NSAIDs, with an antiemetic.

**Cautions with NSAIDs**: impaired renal function (eGFR below about 30 mL/min), dehydration, peptic ulcer disease, asthma sensitive to aspirin, heart failure, the third trimester of pregnancy and anticoagulation. Correct dehydration, but **do not force fluids**: high-volume intravenous fluids do not speed stone passage and may increase pain by raising pressure above the obstruction. Antispasmodics such as hyoscine butylbromide have not been shown to add benefit.

Prescribe an antiemetic (metoclopramide 10 mg intravenously, or ondansetron) and keep the patient nil by mouth only until the plan is clear.`,
        },
        {
          title: `The obstructed infected kidney`,
          content: `An obstructed kidney with infected urine behind it is a **urological emergency**. The patient may have fever, rigors, loin tenderness, tachycardia, hypotension, confusion, a raised white count and CRP, and imaging showing a stone with hydronephrosis. Sepsis can progress to septic shock within hours, and antibiotics alone cannot reach adequate concentrations in an undrained, obstructed system.

The management is:

1. Resuscitate according to sepsis principles: oxygen, intravenous access, blood and urine cultures, lactate, crystalloid boluses, urinary catheter and fluid balance chart.
2. Give intravenous antibiotics within the first hour, guided by local antibiograms; a common choice is a third-generation cephalosporin (for example ceftriaxone 1–2 g intravenously daily), with or without an aminoglycoside (gentamicin dosed by weight and renal function), escalating to a carbapenem where resistant organisms are common or the patient is in shock.
3. **Decompress the collecting system urgently**, by retrograde ureteric (double J) stent or percutaneous nephrostomy, whichever is available fastest and safest.
4. **Do not attempt definitive stone removal** at this stage. Ureteroscopy or lithotripsy in an infected obstructed system pushes bacteria into the bloodstream under pressure and can precipitate fatal sepsis.
5. Continue antibiotics, guided by culture of the drained urine, for about 7–14 days, then treat the stone definitively once sepsis has resolved.

**Stent or nephrostomy?** A randomised trial (Pearle and colleagues, 1998) found no difference in time to recovery between the two for obstructing infected stones. Choose according to local availability and patient factors:

| Factor | Favours stent | Favours nephrostomy |
|---|---|---|
| Coagulopathy | Yes (avoids renal puncture) | No |
| Pregnancy | Either; stent often chosen | Either |
| Very large or impacted stone | Stent may fail to pass | Yes |
| Severe sepsis, unstable for anaesthesia | No | Yes (local anaesthetic) |
| Need for later PCNL | No | Tract may be used |
| Patient tolerance | Bladder irritation and haematuria common | External bag; risk of dislodgement |

When neither stent nor nephrostomy is available, and the patient is deteriorating, a well-timed open or ultrasound-guided drainage of the kidney is still life-saving; in a hospital without interventional radiology, a surgeon who can insert a nephrostomy under ultrasound or perform an open nephrostomy should be called early.`,
        },
        {
          title: `Other indications for urgent intervention`,
          content: `Apart from infection, the following need urgent decompression or stone removal:

- **Anuria or acute kidney injury** from bilateral obstruction or obstruction of a solitary (anatomical or functional) kidney.
- **Pain that cannot be controlled** with adequate analgesia, or persistent vomiting preventing oral intake.
- **High-grade obstruction with a stone very unlikely to pass**, particularly with deteriorating renal function.
- **Social or occupational factors**: pilots, drivers and those travelling far from medical care may need early definitive treatment.

After decompression in acute kidney injury, watch for **post-obstructive diuresis**: urine output may exceed 200 mL per hour for several hours. Most of this is an appropriate excretion of retained water and salt, but some patients develop a pathological diuresis and need careful replacement of a proportion of the urine output, regular electrolytes and daily weights.`,
        },
        {
          title: `A practical algorithm for acute flank pain`,
          content: `1. Take a history, examine, check vital signs and do a urine dipstick and pregnancy test.
2. Give analgesia early (NSAID first, unless contraindicated).
3. Look for red flags: fever, signs of sepsis, anuria, solitary kidney, raised creatinine, uncontrolled pain, and for alternative diagnoses (aneurysm in the older patient, ectopic pregnancy).
4. Image: CT KUB (low dose) in most adults; ultrasound first in pregnancy, children and young patients where appropriate.
5. Send urine culture, full blood count, renal function, calcium and urate.
6. If there are red flags, decompress urgently and treat sepsis.
7. If there are no red flags and the stone is small (under about 10 mm in the ureter), offer conservative management with or without medical expulsive therapy, with clear return advice.
8. If the stone is large, or conservative management fails, arrange definitive treatment.
9. Arrange follow-up imaging to confirm passage, stone analysis if a stone is retrieved, and metabolic assessment.`,
        },
      ],
    },
    {
      title: `Conservative Management and Medical Expulsive Therapy`,
      content: `Most ureteric stones pass spontaneously. The probability depends mainly on size and, to a lesser extent, on position: the smaller and the more distal, the better.

| Stone size (ureter) | Approximate likelihood of spontaneous passage |
|---|---|
| Under 5 mm | High; most pass, commonly within 4 weeks |
| 5–7 mm | Moderate; around half pass |
| 7–10 mm | Low; a minority pass |
| Over 10 mm | Unlikely |

These figures are approximate and vary between studies; distal stones pass more often than proximal ones of the same size. Most stones that will pass do so within about four to six weeks; beyond that the chance falls and the risk of loss of renal function and of complications rises, so prolonged observation of an obstructing stone is not appropriate.`,
      subsections: [
        {
          title: `Who can be observed`,
          content: `Observation ("watchful waiting") is reasonable when all of the following apply:

- Pain is controlled with oral analgesia.
- There is no infection and no sepsis.
- Renal function is normal and there are two functioning kidneys.
- The stone is of a size likely to pass (generally under 10 mm, and especially under 5–6 mm).
- The patient understands the warning signs (fever, rigors, uncontrolled pain, vomiting, reduced urine output) and can return promptly.

The patient is sent home with an NSAID, paracetamol, an antiemetic if needed, advice to drink normally (not excessively), a sieve or strainer to catch the stone for analysis, and a follow-up appointment with imaging (plain film for a radio-opaque stone, ultrasound or low-dose CT otherwise) at about two to four weeks. Absence of pain does not prove passage: a silently obstructed kidney can lose function, so imaging must confirm that the stone has gone.`,
        },
        {
          title: `Medical expulsive therapy`,
          content: `**Medical expulsive therapy (MET)** uses drugs that relax ureteric smooth muscle, particularly in the distal ureter where alpha-1D adrenoceptors are abundant, to reduce spasm and increase the chance and speed of stone passage. **Tamsulosin 0.4 mg orally once daily** for up to four weeks is the usual regimen; nifedipine was used in the past but is less effective.

The evidence has been debated. The large SUSPEND trial (Pickard and colleagues, 2015) found no benefit of tamsulosin or nifedipine over placebo for stones under 10 mm overall. However, meta-analyses including that trial (for example Hollingsworth and colleagues, 2016) and subgroup analyses suggest **a benefit for distal ureteric stones larger than about 5 mm**, which are the stones least likely to pass alone. Current European Association of Urology guidance supports offering alpha-blockers for distal ureteric stones over 5 mm, while the American guidance also supports MET for distal stones under 10 mm. Guidelines differ in detail, so follow your unit's policy.

Points to tell the patient: tamsulosin can cause dizziness, postural hypotension and retrograde ejaculation; it is used off label in women; and it does not replace the need for follow-up imaging. Alpha-blockers also improve tolerance of a ureteric stent and are sometimes prescribed for that purpose.`,
        },
        {
          title: `Dissolution therapy and asymptomatic renal stones`,
          content: `**Oral chemolysis** works reliably only for uric acid stones. Potassium citrate (commonly 30–60 mEq per day in divided doses) or sodium bicarbonate is used to raise urine pH to about 6.5–7.0, with the patient monitoring pH with dipsticks. Stones can dissolve over weeks to months. Cystine stones dissolve slowly, if at all, with intense alkalinisation and thiol drugs. Struvite stones cannot be dissolved by oral therapy; acetohydroxamic acid, a urease inhibitor, slows their growth but is poorly tolerated and rarely used.

**Asymptomatic renal (calyceal) stones** found incidentally may be observed, with imaging every year or so, because many never cause trouble. However, a substantial proportion eventually grow, move or cause symptoms. Active treatment is favoured when the stone is growing, causes obstruction, infection or pain, is in a solitary kidney, is over about 10–15 mm, or when the patient's occupation or access to care makes an unexpected colic dangerous. The decision should be shared with the patient.`,
        },
      ],
    },
    {
      title: `Interventional Treatment Options`,
      content: `When a stone needs removal, the options are SWL, ureteroscopy (rigid, semirigid or flexible, with laser or pneumatic lithotripsy), PCNL in its various sizes, laparoscopic and open surgery, and, rarely, nephrectomy. Each has a place; the choice depends on the stone, the patient and the equipment and expertise available.`,
      subsections: [
        {
          title: `Extracorporeal shock wave lithotripsy`,
          content: `SWL focuses acoustic shock waves, generated outside the body (electrohydraulic, electromagnetic or piezoelectric sources), on a stone located by fluoroscopy or ultrasound. The waves pass through soft tissue with little energy loss but cause fragmentation at the stone surface by compressive stress, spallation and cavitation. Fragments then pass spontaneously.

**Advantages**: non-invasive, usually done as an outpatient with analgesia or light sedation, no general anaesthetic in most adults.

**Best results**: renal stones under about 20 mm (particularly under 10 mm) outside the lower pole, upper ureteric stones, softer stones (density under about 1,000 HU), slim patients with short skin-to-stone distance.

**Contraindications**:

- Pregnancy.
- Uncorrected bleeding disorder or anticoagulation.
- Untreated urinary tract infection.
- Obstruction distal to the stone (fragments cannot pass).
- Abdominal aortic or renal artery aneurysm near the stone.
- Severe skeletal deformity or obesity preventing targeting.

**Relative limitations**: hard stones (calcium oxalate monohydrate, brushite, cystine), lower pole stones with unfavourable anatomy, large stone burden.

**Technique points**: slower shock wave rates (about 60–90 shocks per minute) give better fragmentation than faster rates; power is ramped up gradually; a stent is not routinely needed for stones under 20 mm.

**Complications**: haematuria (almost universal and transient), renal colic from passing fragments, **steinstrasse** ("stone street", a column of fragments obstructing the ureter), urinary infection and sepsis, perirenal haematoma (uncommon, more frequent with hypertension and anticoagulants) and, rarely, injury to adjacent organs. Repeat sessions are often needed.`,
        },
        {
          title: `Ureteroscopy and retrograde intrarenal surgery`,
          content: `Ureteroscopy passes an endoscope through the urethra and bladder into the ureter. A **semirigid ureteroscope** is best for the distal and mid ureter; a **flexible ureteroscope** reaches the upper ureter and the whole collecting system (retrograde intrarenal surgery, RIRS). Stones are fragmented with the **holmium:YAG laser** (or the newer thulium fibre laser), or with pneumatic (ballistic) lithotripters, and fragments are removed with baskets or "dusted" into fine particles that pass.

**Steps**: cystoscopy, insertion of a safety guidewire up the ureter under fluoroscopy, passage of the ureteroscope (with an access sheath for flexible ureteroscopy), lithotripsy, extraction of fragments, inspection for ureteric injury, and decision on stenting.

**Indications**: most ureteric stones requiring treatment (especially distal and mid ureteric stones, where URS gives higher single-procedure stone-free rates than SWL), renal stones up to about 20 mm, hard stones, lower pole stones, patients on anticoagulants (laser URS can be done with care), obese patients, and pregnancy when intervention is needed.

**Stenting after URS**: a double J stent is not mandatory after an uncomplicated procedure, but is advised after ureteric injury, residual fragments, a solitary kidney, renal impairment, prolonged procedures and preoperative infection. Stents cause frequency, urgency, loin pain on voiding and haematuria; they must be removed or changed (often at one to six weeks, depending on indication), and a **stent register** prevents the disaster of a forgotten, encrusted stent.

**Complications**: urinary infection and sepsis (always treat infection before URS), ureteric mucosal injury and perforation, stone migration into the kidney, ureteric stricture (late), and, rarely, **ureteric avulsion**, which is a serious injury that usually requires open reconstruction.`,
        },
        {
          title: `Percutaneous nephrolithotomy`,
          content: `PCNL removes renal stones through a tract created directly into the collecting system through the loin. It achieves the highest stone-free rates for large renal stones.

**Indications**: renal stones over about 20 mm, staghorn calculi, lower pole stones over about 10 mm with unfavourable anatomy or failed SWL, hard stones, cystine stones, stones in calyceal diverticula, and stones associated with obstruction that must be corrected.

**Steps**:

1. Preoperative urine culture and antibiotic treatment of any infection; clotting screen; CT to plan the access and identify a retrorenal colon.
2. Retrograde ureteric catheter to opacify and distend the collecting system.
3. Prone (or supine) positioning; puncture of a suitable posterior calyx under fluoroscopy or ultrasound, ideally through the papilla.
4. Guidewire passage, dilatation of the tract (balloon, telescopic metal or serial plastic dilators) and placement of an access sheath.
5. Nephroscopy with ultrasonic, pneumatic or laser lithotripsy and removal of fragments.
6. Inspection for residual stones (fluoroscopy, flexible nephroscopy) and drainage by nephrostomy tube, ureteric stent or neither ("tubeless") according to the case.

**Variants**: standard PCNL (tracts about 24–30 Fr) and miniaturised PCNL (mini, ultra-mini, micro) with smaller tracts and less bleeding but slower stone removal. Endoscopic combined intrarenal surgery uses PCNL and flexible ureteroscopy together.

**Contraindications**: uncorrected coagulopathy, untreated infection, pregnancy, and anatomical factors that make safe access impossible.

**Complications**: bleeding (the most important; transfusion is needed in a small minority, and persistent or delayed bleeding suggests an arteriovenous fistula or pseudoaneurysm, treated by selective angiographic embolisation), fever and sepsis (common, especially with infection stones), pleural injury with hydrothorax or pneumothorax (especially supracostal access), colonic injury, urinary leak and, rarely, loss of the kidney.`,
        },
        {
          title: `Open, laparoscopic and robotic surgery`,
          content: `Open surgery was the standard until the 1980s and remains essential where endourology is unavailable, has failed, or the anatomy is complex.

| Operation | Use |
|---|---|
| Pyelolithotomy (simple or extended) | Stone in an extrarenal pelvis; extended version for partial staghorn |
| Anatrophic (Smith–Boyce) nephrolithotomy | Complex staghorn calculi; incision through the avascular plane after arterial clamping and renal cooling |
| Radial nephrotomy | Stone in a dilated calyx or diverticulum |
| Ureterolithotomy | Large or impacted ureteric stone |
| Partial nephrectomy | Stones confined to a poorly draining lower pole |
| Pyeloplasty with stone removal | Stone with PUJ obstruction |
| Nephrectomy | Non-functioning infected kidney (pyonephrosis, xanthogranulomatous pyelonephritis) |
| Cystolithotomy | Large bladder stones, or when endoscopic equipment is absent |

**Principles of open stone surgery**: preoperative control of infection, a plain film on the morning of surgery to confirm the stone has not moved (especially before ureterolithotomy), good exposure (loin incision through the bed of the twelfth rib or below it for the kidney and upper ureter; a muscle-splitting Gibson or lower abdominal incision for the lower ureter), gentle handling of the ureter, removal of all stones (intraoperative radiograph or nephroscope), closure of the collecting system with fine absorbable sutures, ureteric stenting where indicated, and drainage of the operative field.

Laparoscopic and robotic pyelolithotomy and ureterolithotomy reproduce the open operation with less morbidity and are useful for large impacted upper ureteric stones and for stones with coexisting PUJ obstruction.

**Nephrectomy** is the right operation for a kidney that has been destroyed by long-standing obstruction and infection (split function below about 10–15% with recurrent sepsis), and xanthogranulomatous pyelonephritis, typically associated with a staghorn calculus and Proteus infection, usually requires it.`,
        },
      ],
    },
    {
      title: `Choosing Treatment by Stone Size and Site`,
      content: `Treatment choice is a balance between stone-free rate, invasiveness, complication risk, cost, availability and patient preference. The following summaries are based on the European Association of Urology and American Urological Association guidelines; the guidelines broadly agree, but differ in detail and are updated regularly.`,
      subsections: [
        {
          title: `Ureteric stones`,
          content: `| Situation | Preferred approach |
|---|---|
| Under 10 mm, uncomplicated, pain controlled | Observation; MET for distal stones over 5 mm |
| Failed observation (around 4–6 weeks), or persistent pain | URS or SWL |
| Proximal ureter, under 10 mm | SWL or URS (similar results) |
| Proximal ureter, over 10 mm | URS preferred; SWL an option; laparoscopic or open ureterolithotomy for large impacted stones |
| Distal ureter, any size needing treatment | URS gives higher single-session stone-free rates; SWL an option |
| Infection or sepsis | Decompress first; definitive treatment later |
| Pregnancy | Stent or nephrostomy, or URS by an experienced operator; no SWL |

URS usually gives a higher stone-free rate after a single procedure, while SWL is less invasive but more often needs repeat treatment. Patients should be told this and helped to choose.`,
        },
        {
          title: `Renal stones`,
          content: `| Stone burden | First choice | Alternatives |
|---|---|---|
| Under 10 mm, not lower pole | SWL or RIRS | PCNL rarely needed |
| Under 10 mm, lower pole | SWL or RIRS | Observation if asymptomatic |
| 10–20 mm, not lower pole | SWL or RIRS | PCNL |
| 10–20 mm, lower pole, unfavourable anatomy or hard stone | RIRS or PCNL | SWL less effective |
| Over 20 mm | PCNL | RIRS (often staged); open or laparoscopic surgery |
| Staghorn calculus | PCNL (single or multiple tracts, with or without flexible URS) | Anatrophic nephrolithotomy; nephrectomy if non-functioning |

For **staghorn and struvite stones**, the aim is complete clearance, because residual fragments harbour bacteria and regrow; combine stone removal with culture-directed antibiotics and treatment of any underlying cause (obstruction, neurogenic bladder).`,
        },
        {
          title: `Preparing a patient for stone surgery`,
          content: `Whichever operation is chosen, the same preparation applies:

- **Sterile urine**: a negative culture, or a full course of culture-directed antibiotics before the procedure, with a prophylactic dose at induction.
- **Renal function and imaging**: recent imaging (stones move), renal function and, for poorly functioning kidneys, a split-function renogram.
- **Bleeding risk**: stop or bridge anticoagulants and antiplatelet agents as advised by the prescriber; check clotting and platelet count.
- **Consent**: explain the expected stone-free rate, the possible need for further procedures, a stent and its symptoms, and the specific risks of the chosen operation.
- **Anaesthetic assessment**: PCNL and open surgery require general or regional anaesthesia; SWL often needs only analgesia.
- **Plan for stone analysis and metabolic follow-up**, so that the episode is used to prevent the next stone.`,
        },
      ],
    },
    {
      title: `Bladder and Urethral Stones`,
      content: `Bladder stones are now mostly a disease of older men with bladder outlet obstruction and of patients with neurogenic bladders and long-term catheters, but endemic paediatric bladder stones remain a consideration in poor rural communities. In Nigerian practice they are seen with benign prostatic enlargement, urethral stricture and schistosomal bladder disease.`,
      subsections: [
        {
          title: `Causes and presentation of bladder stones`,
          content: `**Causes**:

- Bladder outlet obstruction (benign prostatic enlargement, urethral stricture, bladder neck stenosis), causing stasis.
- Neurogenic bladder and incomplete emptying.
- Foreign bodies: catheters and their balloons, retained sutures, mesh eroding from pelvic surgery, objects inserted through the urethra.
- Chronic infection with urease-producing organisms.
- Bladder diverticula and augmented bladders or urinary diversions.
- Migrated renal stones that grow in the bladder.
- Endemic stones in children associated with diet and dehydration.

**Presentation**: intermittent stream that stops suddenly as the stone falls over the bladder neck and resumes with a change in position, terminal haematuria, suprapubic or perineal pain worse at the end of voiding and with movement, pain referred to the tip of the penis, frequency and recurrent infection. Some are found incidentally during investigation of lower urinary tract symptoms.

**Investigation**: ultrasound shows an echogenic mobile focus with acoustic shadowing; plain film shows most bladder stones (uric acid bladder stones are radiolucent); cystoscopy confirms; assess the underlying cause (prostate size, flow rate, post-void residual, urethrogram for stricture).`,
        },
        {
          title: `Treatment of bladder stones`,
          content: `Treat both the stone and its cause.

- **Transurethral cystolitholapaxy**: fragmentation through a cystoscope (laser, pneumatic, ultrasonic, or the older mechanical lithotrite) and evacuation of fragments; suitable for most stones, often combined with transurethral resection of the prostate in the same session.
- **Percutaneous suprapubic cystolitholapaxy**: useful in children (to avoid urethral trauma) and in large stones.
- **Open cystolithotomy**: for very large stones, multiple stones, or when endoscopic equipment is unavailable, and when an open prostatectomy is planned anyway.
- **SWL**: occasionally used, less effective.

In children with endemic bladder stones, open or percutaneous suprapubic cystolithotomy is often chosen, together with nutritional advice. Correct the outflow obstruction, treat infection and, for catheter-associated stones, improve catheter care or change to intermittent self-catheterisation where possible.`,
        },
        {
          title: `Urethral stones`,
          content: `Urethral stones are uncommon and are usually stones from the bladder or ureter that impact in the prostatic urethra, at the bulbar urethra, or at the external meatus, often above a stricture. They present with acute retention, a poor stream, pain and a palpable hard lump.

Management depends on site: a stone at the meatus can be removed after meatotomy; a stone in the anterior urethra can often be extracted with forceps or a basket, or fragmented endoscopically with laser; a stone in the posterior urethra can be pushed back into the bladder with a catheter or cystoscope and treated there. Open urethrotomy is a last resort because it risks stricture and fistula. A urethral stricture or diverticulum must be looked for and treated.`,
        },
      ],
    },
    {
      title: `Complications of Stones and of Their Treatment`,
      content: `Complications arise from the stone itself and from its treatment. A surgeon must recognise and manage both.`,
      subsections: [
        {
          title: `Complications of the stone`,
          content: `| Complication | Mechanism and notes |
|---|---|
| Obstruction and hydronephrosis | Acute (colic) or chronic; prolonged obstruction leads to loss of renal function |
| Infection, pyelonephritis, pyonephrosis | Obstruction plus infection; urosepsis can be rapidly fatal |
| Urosepsis and septic shock | Requires resuscitation, antibiotics and urgent drainage |
| Perinephric abscess and urinoma | Forniceal rupture or extension of infection |
| Xanthogranulomatous pyelonephritis | Chronic destructive infection with a staghorn stone, lipid-laden macrophages; usually needs nephrectomy |
| Chronic kidney disease | Recurrent obstruction, infection, bilateral disease, cystinuria, primary hyperoxaluria |
| Squamous cell carcinoma | Chronic irritation of the renal pelvis or bladder by a long-standing stone; rare but aggressive |
| Emphysematous pyelonephritis | Gas-forming infection, usually in diabetics; may need drainage or nephrectomy |

**Squamous cell carcinoma** of the renal pelvis in a patient with a long-standing staghorn calculus is uncommon but often advanced at diagnosis; consider it when imaging shows a mass or the kidney behaves unexpectedly.`,
        },
        {
          title: `Complications of treatment`,
          content: `- **Steinstrasse after SWL**: managed by observation (with MET) if uncomplicated, URS to clear the leading fragment, or nephrostomy if infected or obstructed.
- **Sepsis after any procedure**: the commonest serious complication; reduced by preoperative culture and treatment, low irrigation pressures, short procedures and decompression rather than stone removal in infected cases.
- **Ureteric injury**: mucosal tears (stent for a few weeks), perforation (stent; abandon the procedure), avulsion (open reconstruction such as ureteroureterostomy, ureteric reimplantation with a psoas hitch or Boari flap, ileal ureter or autotransplantation, depending on the level).
- **Ureteric stricture**: a late complication of impacted stones and of ureteroscopy; may present months later with silent loss of renal function, so imaging after treatment of impacted stones is wise.
- **Bleeding after PCNL**: tamponade with the nephrostomy tube, clamping, transfusion; persistent bleeding or delayed haematuria with clots suggests pseudoaneurysm or arteriovenous fistula, treated by selective embolisation.
- **Pleural injury**: hydrothorax or pneumothorax after supracostal access; chest drain if significant.
- **Colonic injury**: retroperitoneal colonic perforation, usually managed conservatively with separate drainage of colon and kidney.
- **Stent symptoms and the forgotten stent**: encrustation, infection and obstruction; a forgotten stent can become a massive encrusted stone requiring multiple procedures, so record every stent in a register and give the patient written information.
- **Residual fragments**: may grow and cause recurrence, especially struvite; follow up with imaging.`,
        },
      ],
    },
    {
      title: `Metabolic Evaluation and Prevention of Recurrence`,
      content: `Because stones recur, prevention is as important as removal. The intensity of evaluation depends on risk: all patients deserve basic assessment, and high-risk stone formers need a full metabolic evaluation.`,
      subsections: [
        {
          title: `Basic and full metabolic evaluation`,
          content: `**Basic evaluation (every stone former)**:

- Detailed history: diet, fluid intake, occupation, medications and supplements, bowel disease, gout, family history.
- Stone analysis whenever a stone is retrieved (infrared spectroscopy or X-ray diffraction are preferred methods); it is the single most useful test for planning prevention.
- Serum creatinine, calcium (with albumin), uric acid, sodium, potassium and bicarbonate; parathyroid hormone if calcium is high or high-normal.
- Urinalysis (pH, blood, infection), urine culture and microscopy.

**Full evaluation (high-risk stone formers)**:

- Two 24-hour urine collections on the patient's usual diet, measuring volume, calcium, oxalate, citrate, uric acid, sodium, magnesium, phosphate, creatinine (to check completeness) and, where cystinuria is suspected, cystine.
- Urine pH profile.
- Specific tests as indicated: ammonium chloride loading for incomplete distal RTA, genetic tests for primary hyperoxaluria and cystinuria.

**Interpreting a 24-hour urine**: low volume, hypercalciuria, hyperoxaluria, hypocitraturia, hyperuricosuria and high sodium are the most common abnormalities, and each points to a specific intervention. Repeat the collection after starting treatment to check that it is working.`,
        },
        {
          title: `General measures for all stone formers`,
          content: `- **Fluid**: enough to produce more than 2–2.5 litres of urine a day, which usually means drinking about 2.5–3 litres per day, more in hot climates and in outdoor workers. A randomised trial by Borghi and colleagues (1996) showed that high fluid intake alone roughly halved the recurrence of calcium stones. Urine should be pale throughout the day; advise drinking before bed.
- **Normal dietary calcium** (about 1,000–1,200 mg per day), taken with meals to bind dietary oxalate. Do not restrict calcium. Calcium supplements, if needed, are best taken with food.
- **Reduce salt** (aim for under about 5 g of salt per day), because sodium increases urinary calcium.
- **Moderate animal protein** (about 0.8–1 g/kg/day), because excess protein increases calcium, oxalate and urate excretion and lowers citrate and urine pH.
- **Plenty of fruit and vegetables** (citrate and alkali load), but avoid excessive intake of very high-oxalate foods.
- **Limit sugary and fructose-sweetened drinks**; maintain healthy body weight.

A trial by Borghi and colleagues (2002) showed that in men with idiopathic hypercalciuria a diet with normal calcium, reduced salt and reduced animal protein prevented recurrence better than the traditional low-calcium diet.

Many Nigerian diets are already high in vegetables and fruit, but salt intake (seasoning cubes and processed foods) is often high and fluid intake low among market and outdoor workers; practical, culturally appropriate advice is more effective than a printed Western diet sheet.`,
        },
        {
          title: `Specific drug therapy by abnormality`,
          content: `| Abnormality or stone | Treatment |
|---|---|
| Idiopathic hypercalciuria | Thiazide diuretic (for example hydrochlorothiazide 25 mg once or twice daily, or chlorthalidone or indapamide) with salt restriction; watch for hypokalaemia |
| Hypocitraturia | Potassium citrate, typically 30–60 mEq per day in divided doses |
| Distal renal tubular acidosis | Potassium citrate to correct acidosis and raise citrate |
| Hyperuricosuria with calcium stones | Allopurinol (for example 100–300 mg daily) |
| Uric acid stones | Alkalinise urine to pH 6.5–7.0 with potassium citrate; allopurinol if urate excretion high |
| Enteric hyperoxaluria | Low fat, low oxalate diet, calcium supplements with meals, potassium citrate, fluid |
| Primary hyperparathyroidism | Parathyroidectomy |
| Struvite stones | Complete stone removal, culture-directed antibiotics, correct anatomical or functional cause; acetohydroxamic acid rarely |
| Cystinuria | Fluid over 3 litres urine per day, alkalinise to pH 7.5 or above, salt restriction, tiopronin or D-penicillamine |
| Primary hyperoxaluria | High fluid, pyridoxine in responsive types, specialist care (newer RNA interference drugs); may need liver and kidney transplantation |

Note that potassium citrate should be used cautiously in renal impairment (hyperkalaemia) and that sodium-based alkali may increase calcium excretion.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Several groups need a different approach, and in much of our region the ideal investigations and instruments are not always available. Good judgement adapts the principles rather than abandoning them.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `Stones in pregnancy are uncommon but cause diagnostic difficulty, because physiological hydronephrosis (more marked on the right, from progesterone-induced smooth muscle relaxation and compression by the gravid uterus) is normal from the second trimester. Stones present most often in the second and third trimesters, and colic can precipitate preterm labour.

- **Imaging**: ultrasound first, including transvaginal ultrasound for distal ureteric stones and Doppler assessment of ureteric jets and resistive index. MR urography without gadolinium is second line. Low-dose CT may be used in the second and third trimesters when the diagnosis is unclear and essential to management, after discussion.
- **Analgesia**: paracetamol and opioids. **Avoid NSAIDs**, particularly after about 20 weeks and in the third trimester (risk of premature closure of the ductus arteriosus, oligohydramnios and renal effects in the fetus).
- **Conservative management** succeeds in most, as many stones pass.
- **If intervention is needed** (infection, uncontrolled pain, obstruction of a solitary kidney, threatened preterm labour): ureteric stent or nephrostomy (both usually need changing about every four to six weeks because encrustation is rapid in pregnancy), or ureteroscopy by an experienced operator.
- **Contraindicated**: SWL and, in practice, PCNL.
- Involve the obstetric team and monitor the fetus.`,
        },
        {
          title: `Children`,
          content: `Stones in children are more often due to metabolic disorders (hypercalciuria, hypocitraturia, cystinuria, primary hyperoxaluria), infection associated with anatomical anomalies (PUJ obstruction, vesicoureteric reflux, posterior urethral valves), prematurity and furosemide therapy, ketogenic diet and immobilisation, or to endemic bladder stone disease. Every child with a stone needs a full metabolic evaluation and anatomical assessment.

- **Presentation** is less typical: younger children may have nonspecific abdominal pain, irritability, vomiting, urinary infection or haematuria rather than classic colic.
- **Imaging**: ultrasound first; low-dose CT only when necessary.
- **Analgesia**: weight-based paracetamol and ibuprofen (ibuprofen 5–10 mg/kg orally 6–8 hourly), with opioids for severe pain.
- **Treatment**: children pass stones well, and **SWL is very effective** in children, whose stones and kidneys are smaller; miniaturised ureteroscopes and mini PCNL are used in experienced centres.
- **Endemic bladder stones**: open or percutaneous cystolithotomy, nutritional improvement and treatment of diarrhoea and dehydration.`,
        },
        {
          title: `The elderly and the solitary kidney`,
          content: `**Elderly patients** are more likely to have alternative serious diagnoses (leaking aneurysm, mesenteric ischaemia, diverticulitis), to have reduced renal function and comorbidity that limit NSAIDs, and to be on anticoagulants. A first episode of "renal colic" in a patient over 60 should be imaged to exclude an aneurysm. Treatment is chosen with frailty in mind; URS is often preferred because it can be done safely on antiplatelet drugs.

**Solitary kidney** (congenital, after nephrectomy, or functionally solitary): an obstructing stone can cause anuria and acute kidney injury, so decompression is urgent. The threshold for intervention is lower, and metabolic prevention is essential. In transplant kidneys, stones are painless (the kidney is denervated) and present with rising creatinine or infection.

**Anatomical anomalies** (horseshoe kidney, pelvic kidney, calyceal diverticulum, PUJ obstruction) promote stones through stasis and also complicate treatment; endoscopic or laparoscopic approaches may need modification, and the underlying anomaly may need correction.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many Nigerian and West African hospitals lack some combination of CT, fluoroscopy, lithotripters, flexible ureteroscopes, lasers and interventional radiology, and patients pay out of pocket. Patients also tend to present late, with large stones, infection and hydronephrosis. Principles that hold everywhere:

- **Diagnosis**: a careful history and examination, urinalysis and ultrasound will diagnose and triage most patients. A plain KUB adds information for radio-opaque stones, and intravenous urography remains a reasonable test where CT is unavailable and renal function is normal.
- **Analgesia**: intramuscular diclofenac is cheap, widely available and effective.
- **Infection and obstruction**: the principle of decompression is non-negotiable. If stents and fluoroscopy are unavailable, an ultrasound-guided percutaneous nephrostomy, placed by a trained surgeon or radiologist, or an open nephrostomy, is life-saving. Refer early to a centre with facilities when the patient is stable enough to travel.
- **Open surgery remains valid**: pyelolithotomy, nephrolithotomy, ureterolithotomy and cystolithotomy give good stone clearance when performed carefully, and in centres without endourology they are the standard of care. Residents should learn them well.
- **Develop endourology**: semirigid ureteroscopy with a pneumatic lithotripter is comparatively affordable and treats most ureteric stones; PCNL under ultrasound guidance reduces dependence on fluoroscopy. Equipment maintenance, consumables and training must be planned together.
- **Prevention is cheap**: fluid advice, salt reduction, normal calcium intake and treatment of infection cost little and are often neglected. Stone analysis may not be available; even so, urine pH, crystals, radiodensity and clinical context allow a reasonable guess at composition.
- **Follow-up**: a surprising number of patients are lost to follow-up after their pain settles. Explain clearly that a painless obstructed kidney can be silently destroyed, and keep a register of stents and nephrostomies.`,
        },
        {
          title: `Prognosis`,
          content: `The prognosis of an individual stone episode is excellent: most small stones pass, and modern treatment clears most larger stones with low morbidity. The long-term outlook depends on recurrence, which is common without prevention; on infection, which drives renal damage in struvite and staghorn disease; and on underlying metabolic or genetic disease, such as cystinuria and primary hyperoxaluria, which can lead to chronic kidney disease. Stone formers have higher rates of hypertension, chronic kidney disease and cardiovascular disease than the general population, so stone disease should be seen as a marker of systemic metabolic risk, not only a plumbing problem. Untreated staghorn calculi carry a substantial risk of loss of the kidney, which is why they are treated actively in fit patients.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Calcium oxalate is the commonest stone type everywhere; uric acid stones are radiolucent on plain film but visible on CT.`,
    `Low urine volume is the most important modifiable risk factor; aim for more than 2–2.5 litres of urine a day.`,
    `Stones impact at the PUJ, the pelvic brim and the vesicoureteric junction, the narrowest point of the ureter.`,
    `The patient with renal colic is restless; the patient with peritonitis lies still. Always consider a leaking aneurysm in older patients and ectopic pregnancy in women.`,
    `Low-dose non-contrast CT KUB is the reference standard for diagnosis in adults; ultrasound is first line in pregnancy and children and is a reasonable first test in many others.`,
    `NSAIDs (for example diclofenac 75 mg IM or 100 mg PR) are first-line analgesia for renal colic; avoid them in renal impairment and in pregnancy.`,
    `An obstructed infected kidney is a urological emergency: resuscitate, give antibiotics and decompress with a stent or nephrostomy; do not attempt definitive stone removal.`,
    `Most ureteric stones under 5 mm pass spontaneously; stones over 10 mm rarely do. MET with tamsulosin helps most for distal ureteric stones over 5 mm.`,
    `SWL suits renal stones under 20 mm outside the lower pole in slim patients with softer stones; it is contraindicated in pregnancy, coagulopathy, untreated infection and distal obstruction.`,
    `URS is the most versatile treatment for ureteric stones; PCNL is first choice for renal stones over 20 mm and staghorn calculi.`,
    `Struvite stones need urease-producing bacteria (Proteus classically) and complete clearance, because residual fragments harbour infection and regrow.`,
    `Do not restrict dietary calcium; restrict salt and excess animal protein, and treat specific metabolic abnormalities (thiazide, potassium citrate, allopurinol).`,
    `Open stone surgery remains a valid standard where endourology is unavailable, and decompression of the infected obstructed kidney is never optional.`,
  ],

  examTips: [
    `When asked about an obstructed infected kidney, the examiner wants three words early: resuscitate, antibiotics, drain. Saying "ureteroscopy" or "ESWL" as the first step is a fail.`,
    `Be able to draw and label the course of the ureter with its three narrowings, and explain the pattern of referred pain as the stone descends.`,
    `Know the pH table: uric acid and cystine in acid urine, struvite and calcium phosphate in alkaline urine, calcium oxalate largely independent of pH.`,
    `Memorise the contraindications to SWL (pregnancy, bleeding disorder, untreated infection, distal obstruction, aneurysm near the stone) and the factors predicting its failure (hard stone over 1,000 HU, skin-to-stone distance over 10 cm, lower pole anatomy).`,
    `In a viva on the radiolucent filling defect in the renal pelvis, list uric acid stone, transitional cell carcinoma, blood clot, sloughed papilla, fungal ball and air.`,
    `For prevention questions, start with fluids and the "normal calcium, low salt, moderate protein" message, then tailor drugs to the metabolic abnormality.`,
    `In clinical cases in Nigeria, examiners often expect you to discuss what you would do without CT or endourology: ultrasound, IVU, open surgery and ultrasound-guided nephrostomy.`,
  ],

  clinicalPearls: [
    `A fever with a stone is a different disease: the combination of obstruction and infection needs drainage, and every hour of delay matters.`,
    `Absence of haematuria does not exclude a stone, and the presence of haematuria does not prove one; image the patient.`,
    `Groin or testicular pain with a normal testis is ureteric colic until proved otherwise; a tender high-riding testis is torsion.`,
    `A painless stone is not a harmless stone: a silently obstructed kidney can be lost, so confirm passage with imaging.`,
    `Get a plain film or ultrasound on the morning of ureterolithotomy or ureteroscopy; stones move, and operating on a stone that has passed is embarrassing and avoidable.`,
    `Anuria in a patient with colic means bilateral obstruction or a single functioning kidney; decompress urgently and expect a post-obstructive diuresis.`,
    `Keep a stent register; a forgotten, encrusted stent can cost a patient a kidney and the surgeon several difficult operations.`,
    `In a patient with sickle cell disease, colic may be from papillary necrosis; a sloughed papilla is a radiolucent filling defect.`,
  ],

  commonMistakes: [
    `Attempting ureteroscopy or lithotripsy in a febrile patient with an obstructing stone instead of decompressing the kidney first.`,
    `Diagnosing renal colic in a hypotensive older patient without excluding a leaking abdominal aortic aneurysm.`,
    `Giving large volumes of intravenous fluid to "flush the stone out", which does not help and may worsen pain.`,
    `Advising stone formers to cut down on calcium, which increases oxalate absorption and stone risk.`,
    `Discharging a patient whose pain has settled without arranging imaging to confirm stone passage.`,
    `Prescribing NSAIDs to a dehydrated patient with renal impairment or to a pregnant woman in the third trimester.`,
    `Treating a struvite staghorn with antibiotics alone, or leaving residual fragments, expecting the infection to clear.`,
    `Failing to send a stone for analysis and failing to perform even a basic metabolic screen after a first episode.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the kidneys and ureters.`,
    `Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2021.`,
    `European Association of Urology. EAU Guidelines on Urolithiasis. Arnhem: EAU Guidelines Office; updated annually (available at uroweb.org).`,
    `Assimos D, Krambeck A, Miller NL, et al. Surgical management of stones: American Urological Association/Endourological Society guideline, part I and part II. J Urol. 2016;196(4):1153–1169.`,
    `Pearle MS, Goldfarb DS, Assimos DG, et al. Medical management of kidney stones: AUA guideline. J Urol. 2014;192(2):316–324.`,
    `Pickard R, Starr K, MacLennan G, et al. Medical expulsive therapy in adults with ureteric colic: a multicentre, randomised, placebo-controlled trial (SUSPEND). Lancet. 2015;386(9991):341–349.`,
    `Hollingsworth JM, Canales BK, Rogers MA, et al. Alpha blockers for treatment of ureteric stones: systematic review and meta-analysis. BMJ. 2016;355:i6112.`,
    `Smith-Bindman R, Aubin C, Bailitz J, et al. Ultrasonography versus computed tomography for suspected nephrolithiasis. N Engl J Med. 2014;371(12):1100–1110.`,
    `Pathan SA, Mitra B, Straney LD, et al. Delivering safe and effective analgesia for management of renal colic in the emergency department: a double-blind, multigroup, randomised controlled trial. Lancet. 2016;387(10032):1999–2007.`,
    `Borghi L, Schianchi T, Meschi T, et al. Comparison of two diets for the prevention of recurrent stones in idiopathic hypercalciuria. N Engl J Med. 2002;346(2):77–84.`,
    `Borghi L, Meschi T, Amato F, Briganti A, Novarini A, Giannini A. Urinary volume, water and recurrences in idiopathic calcium nephrolithiasis: a 5-year randomized prospective study. J Urol. 1996;155(3):839–843.`,
    `Pearle MS, Pierce HL, Miller GL, et al. Optimal method of urgent decompression of the collecting system for obstruction and infection due to ureteral calculi. J Urol. 1998;160(4):1260–1264.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old man presents with sudden severe left loin pain radiating to the groin, vomiting and restlessness. Temperature is 36.8 °C, pulse 104/min and blood pressure 130/80 mmHg. Dipstick shows blood 2+, no leucocytes or nitrites. Creatinine is normal. Which is the most appropriate initial analgesic?`,
      options: [
        `Hyoscine butylbromide 20 mg intravenously`,
        `Oral codeine phosphate 30 mg`,
        `Diclofenac 75 mg by deep intramuscular injection`,
        `Intravenous normal saline 2 litres over 1 hour`,
        `Oral tamsulosin 0.4 mg`,
      ],
      correctAnswer: 2,
      explanation: `NSAIDs such as diclofenac are first-line analgesia for renal colic with normal renal function: they reduce pressure in the obstructed collecting system by inhibiting prostaglandin-mediated renal vasodilatation and give relief at least equal to opioids with less vomiting. Hyoscine has not been shown to add benefit. Oral codeine is weak and slow in a vomiting patient. Forced intravenous fluids do not speed passage and may worsen pain. Tamsulosin is medical expulsive therapy, not analgesia, and is considered after the diagnosis is confirmed.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman has right loin pain for two days, rigors and confusion. Temperature is 39.4 °C, pulse 122/min and blood pressure 86/50 mmHg. CT KUB shows a 7 mm stone at the right pelviureteric junction with moderate hydronephrosis. After resuscitation and intravenous antibiotics, what is the most appropriate next step?`,
      options: [
        `Urgent decompression by ureteric stent or percutaneous nephrostomy`,
        `Emergency ureteroscopy with laser lithotripsy`,
        `Extracorporeal shock wave lithotripsy the next morning`,
        `Continue intravenous antibiotics alone for 72 hours and reassess`,
        `Medical expulsive therapy with tamsulosin`,
      ],
      correctAnswer: 0,
      explanation: `This is an obstructed infected kidney with septic shock, a urological emergency. Antibiotics cannot sterilise urine under pressure, so the kidney must be decompressed urgently by stent or nephrostomy, with definitive stone treatment after sepsis resolves. Ureteroscopy and SWL in an infected obstructed system risk forcing bacteria into the circulation and are contraindicated at this stage. Antibiotics alone leave the source undrained and allow deterioration. Tamsulosin is irrelevant in a septic patient.`,
    },
    {
      id: 'q3',
      question: `A 52-year-old man with type 2 diabetes and gout has recurrent stones. Plain film shows no calcification, but CT shows a 12 mm renal pelvic stone of 380 Hounsfield units. Urine pH is consistently 5.0. Which treatment offers the best chance of clearing the stone without any procedure?`,
      options: [
        `Hydrochlorothiazide 25 mg daily`,
        `Extracorporeal shock wave lithotripsy`,
        `Restriction of dietary calcium`,
        `Acetohydroxamic acid`,
        `Oral potassium citrate to raise urine pH to 6.5–7.0`,
      ],
      correctAnswer: 4,
      explanation: `A radiolucent, low-density stone in a patient with insulin resistance, gout and persistently acid urine is almost certainly uric acid, the only common stone that dissolves with oral alkalinisation. Potassium citrate raising urine pH to about 6.5–7.0 can dissolve it over weeks. SWL is possible but is not non-operative dissolution and targeting is hard for a lucent stone. Thiazides treat hypercalciuria. Calcium restriction is harmful for stone formers. Acetohydroxamic acid inhibits urease and is used for struvite stones.`,
    },
    {
      id: 'q4',
      question: `A 68-year-old hypertensive smoker presents with sudden left loin and back pain, sweating and dizziness. Blood pressure is 92/60 mmHg. Dipstick shows a trace of blood. The admitting house officer writes "left renal colic". What is the most important next step?`,
      options: [
        `Give diclofenac and arrange outpatient ultrasound`,
        `Urgent imaging to exclude a leaking abdominal aortic aneurysm`,
        `Start tamsulosin and review in two weeks`,
        `Insert a left ureteric stent`,
        `Send urine for culture and await results`,
      ],
      correctAnswer: 1,
      explanation: `In a hypotensive older smoker with first-presentation loin pain, a leaking abdominal aortic aneurysm must be excluded before accepting renal colic, because aneurysm rupture is rapidly fatal and can produce haematuria from ureteric irritation. Urgent bedside ultrasound or CT, with resuscitation and senior and vascular involvement, is the priority. Discharge with analgesia, tamsulosin or a culture-and-wait strategy all risk death. A stent is not indicated without a confirmed obstructing stone.`,
    },
    {
      id: 'q5',
      question: `A 28-year-old man has had right ureteric colic for three days. CT shows a 6 mm stone at the right vesicoureteric junction with mild hydronephrosis. He is afebrile, pain is controlled with oral NSAIDs, and both kidneys function normally. What is the most appropriate management?`,
      options: [
        `Emergency ureteroscopy`,
        `Percutaneous nephrostomy`,
        `Open ureterolithotomy`,
        `Observation with tamsulosin and follow-up imaging in 2–4 weeks`,
        `Extracorporeal shock wave lithotripsy today`,
      ],
      correctAnswer: 3,
      explanation: `An uncomplicated 6 mm distal ureteric stone in a well patient with controlled pain and normal renal function has a reasonable chance of passing, and alpha-blockers are most likely to help distal stones over 5 mm. Observation with MET, analgesia, return advice and imaging to confirm passage is appropriate. Emergency ureteroscopy is reserved for failure or complications. Nephrostomy is for infection or obstruction needing drainage. Open surgery is unnecessary, and immediate SWL is more invasive than needed at this point.`,
    },
    {
      id: 'q6',
      question: `A 39-year-old woman with recurrent Proteus urinary infections has a complete staghorn calculus in her right kidney, which contributes 45% of total function on renography. She is fit for anaesthesia. What is the treatment of choice?`,
      options: [
        `Percutaneous nephrolithotomy aiming for complete stone clearance`,
        `Long-term suppressive antibiotics alone`,
        `Extracorporeal shock wave lithotripsy as monotherapy`,
        `Right nephrectomy`,
        `Oral potassium citrate dissolution therapy`,
      ],
      correctAnswer: 0,
      explanation: `A staghorn struvite stone in a well-functioning kidney should be cleared completely, and PCNL is the first-line treatment, sometimes with additional tracts or flexible ureteroscopy. Bacteria live inside the stone, so antibiotics alone fail and the kidney is progressively destroyed. SWL monotherapy for a staghorn gives poor clearance and many residual infected fragments. Nephrectomy is for a poorly functioning kidney, not one with 45% function. Alkalinisation dissolves uric acid stones and would promote struvite.`,
    },
    {
      id: 'q7',
      question: `A 31-year-old woman, 26 weeks pregnant, presents with right loin pain and microscopic haematuria. She is afebrile. Which is the most appropriate first imaging investigation?`,
      options: [
        `Standard-dose non-contrast CT KUB`,
        `Intravenous urography`,
        `Renal and transvaginal ultrasound`,
        `Plain KUB radiograph`,
        `MAG3 diuretic renography`,
      ],
      correctAnswer: 2,
      explanation: `Ultrasound is first line in pregnancy because it involves no ionising radiation; transvaginal scanning helps detect distal ureteric stones, and ureteric jets help distinguish obstruction from the physiological hydronephrosis of pregnancy. MR urography is second line and low-dose CT is reserved for diagnostic doubt that will change management. Standard-dose CT, intravenous urography and plain films all expose the fetus to radiation without being first-line. Renography assesses function, not acute diagnosis, and uses a radioisotope.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old man's plain radiograph shows a small round calcific density low in the pelvis, below the line of the ischial spines, with a lucent centre. He has no urinary symptoms. What is this most likely to be?`,
      options: [
        `A vesicoureteric junction stone`,
        `A calcified lymph node`,
        `A bladder stone`,
        `A prostatic calculus`,
        `A phlebolith`,
      ],
      correctAnswer: 4,
      explanation: `Phleboliths are calcified pelvic veins: small, round, smooth, often with a lucent centre, and typically lying below the interspinous line. Ureteric stones are more irregular, lie along the expected course of the ureter and often have no lucent centre. A bladder stone is usually larger and more central. Prostatic calculi lie behind the symphysis in the midline. Calcified nodes are irregular and mottled. When there is doubt, CT resolves it by showing whether the density lies within the ureter.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man has a 14 mm stone in the lower pole calyx of the left kidney. It has a density of 1,250 Hounsfield units, the infundibulopelvic angle is acute and his skin-to-stone distance is 12 cm. He wants active treatment. Which option is least likely to succeed?`,
      options: [
        `Flexible ureteroscopy with laser lithotripsy`,
        `Extracorporeal shock wave lithotripsy`,
        `Percutaneous nephrolithotomy`,
        `Mini percutaneous nephrolithotomy`,
        `Combined flexible ureteroscopy and PCNL`,
      ],
      correctAnswer: 1,
      explanation: `Every adverse predictor of SWL failure is present: a hard stone over 1,000 HU, skin-to-stone distance over 10 cm, and lower pole anatomy with an acute infundibulopelvic angle that prevents fragment clearance. SWL is therefore least likely to clear it. Flexible ureteroscopy and PCNL, including mini PCNL, fragment and remove stones directly regardless of hardness and lower pole drainage, and a combined approach is used for complex cases, so all give better stone-free rates here.`,
    },
    {
      id: 'q10',
      question: `A 24-year-old man has had three stone episodes since age 15. Urine microscopy shows hexagonal crystals and his brother also forms stones. Which preventive regimen is most appropriate?`,
      options: [
        `Thiazide diuretic and calcium restriction`,
        `Allopurinol alone`,
        `Long-term nitrofurantoin prophylaxis`,
        `Fluid intake to produce over 3 litres of urine daily, urinary alkalinisation to pH above 7.5 and, if needed, tiopronin`,
        `Urinary acidification with ammonium chloride`,
      ],
      correctAnswer: 3,
      explanation: `Hexagonal crystals are pathognomonic of cystinuria, an autosomal recessive disorder with early, recurrent and familial stones. Cystine is more soluble in large volumes of alkaline urine, so treatment is a very high fluid intake, alkalinisation to pH 7.5 or more, salt restriction and thiol drugs such as tiopronin. Thiazides treat hypercalciuria and allopurinol treats hyperuricosuria, neither relevant here. Antibiotic prophylaxis is for infection stones. Acidification would reduce cystine solubility and make things worse.`,
    },
    {
      id: 'q11',
      question: `A 42-year-old woman with recurrent calcium oxalate stones asks how to change her diet. She already avoids milk, eats a lot of processed food seasoned with stock cubes and drinks about 1 litre of fluid a day. Which advice is most appropriate?`,
      options: [
        `Stop all dairy foods and calcium-containing foods completely`,
        `Increase fluid intake to about 2.5–3 litres a day, take normal dietary calcium with meals, and reduce salt`,
        `Increase animal protein intake to reduce oxalate`,
        `Take vitamin C 1 g daily to acidify the urine`,
        `Avoid all fruit and vegetables`,
      ],
      correctAnswer: 1,
      explanation: `Low urine volume, low calcium intake and high salt all increase calcium oxalate stone risk. A normal calcium intake with meals binds oxalate in the gut, while sodium increases urinary calcium, so the combination of more fluid, normal calcium and less salt is the evidence-based diet. Calcium restriction increases oxalate absorption. Excess animal protein raises calcium and urate and lowers citrate. High-dose vitamin C is metabolised to oxalate. Fruit and vegetables supply citrate and alkali and are protective.`,
    },
    {
      id: 'q12',
      question: `Two days after left shock wave lithotripsy for an 18 mm renal pelvic stone, a 48-year-old man returns with left loin pain. He is afebrile with normal renal function. A plain film shows a 4 cm column of small fragments in the distal left ureter. What is this complication called?`,
      options: [
        `Ureteric avulsion`,
        `Perirenal haematoma`,
        `Forgotten stent syndrome`,
        `Pyonephrosis`,
        `Steinstrasse`,
      ],
      correctAnswer: 4,
      explanation: `Steinstrasse (German for "stone street") is a column of fragments filling the ureter after SWL, more likely with large stones treated without a stent. An uncomplicated steinstrasse in an afebrile patient with normal function can be observed with analgesia and an alpha-blocker, with ureteroscopy for the leading fragment or nephrostomy if it fails or if infection develops. Avulsion is an endoscopic injury. Perirenal haematoma follows SWL but is not a column of fragments. Pyonephrosis requires infection, and there is no stent here.`,
    },
    {
      id: 'q13',
      question: `A 66-year-old man with benign prostatic enlargement complains that his urinary stream stops suddenly midway and restarts when he changes position, with pain at the tip of the penis at the end of voiding. Ultrasound shows a 3 cm mobile echogenic shadowing focus in the bladder and a 70 g prostate. What is the most appropriate treatment?`,
      options: [
        `Cystolitholapaxy with treatment of the prostatic obstruction`,
        `Oral potassium citrate dissolution`,
        `Long-term urethral catheter`,
        `Tamsulosin alone`,
        `Percutaneous nephrolithotomy`,
      ],
      correctAnswer: 0,
      explanation: `This is a bladder stone secondary to bladder outlet obstruction from prostatic enlargement. Both the stone and its cause must be treated, commonly by transurethral cystolitholapaxy with prostatectomy (transurethral or open, according to size and facilities); a large stone can be removed by open cystolithotomy at open prostatectomy. Dissolution works only for uric acid. A long-term catheter promotes infection and more stones. Tamsulosin alone does not remove the stone. PCNL treats renal, not bladder, stones.`,
    },
    {
      id: 'q14',
      question: `A 37-year-old woman has recurrent calcium phosphate stones and bilateral medullary nephrocalcinosis. Blood tests show a normal anion gap metabolic acidosis with hypokalaemia, and her urine pH stays above 6.5 even when she is acidotic. What is the most likely underlying diagnosis?`,
      options: [
        `Primary hyperparathyroidism`,
        `Cystinuria`,
        `Proximal renal tubular acidosis`,
        `Distal (type 1) renal tubular acidosis`,
        `Enteric hyperoxaluria`,
      ],
      correctAnswer: 3,
      explanation: `Distal renal tubular acidosis causes a hyperchloraemic, hypokalaemic metabolic acidosis with inability to acidify the urine below about pH 5.5, together with hypocitraturia and hypercalciuria; the result is calcium phosphate stones and nephrocalcinosis. Treatment is potassium citrate. Primary hyperparathyroidism causes hypercalcaemia rather than acidosis. Proximal RTA can acidify urine when bicarbonate falls and rarely causes stones. Cystinuria causes cystine stones in acid urine, and enteric hyperoxaluria causes calcium oxalate stones.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old man with a solitary right kidney (left nephrectomy for trauma) presents with right colic and has passed no urine for 14 hours. Creatinine has risen from 90 to 410 micromol/L. CT shows an 8 mm stone in the right mid ureter. He is afebrile. What is the most appropriate management?`,
      options: [
        `Observation with tamsulosin for two weeks`,
        `Intravenous fluids at 250 mL per hour to flush the stone`,
        `Urgent decompression by ureteric stent or nephrostomy`,
        `Diclofenac 75 mg intramuscularly and review in the morning`,
        `Elective SWL in six weeks`,
      ],
      correctAnswer: 2,
      explanation: `Obstruction of a solitary kidney causing anuria and acute kidney injury is an indication for urgent decompression, by stent or nephrostomy (or primary ureteroscopy where safe and available). Observation and delayed elective SWL risk permanent loss of renal function. Forced fluids do not move stones and can cause fluid overload in an anuric patient. NSAIDs are contraindicated in acute kidney injury and would further reduce filtration. After decompression, watch for post-obstructive diuresis.`,
    },
    {
      id: 'q16',
      question: `After placement of a nephrostomy for bilateral obstructing stones causing acute kidney injury, a 59-year-old man passes 450 mL of urine per hour for the next six hours. He is alert and haemodynamically stable. What is the most appropriate management?`,
      options: [
        `Clamp the nephrostomy tubes to reduce output`,
        `Give intravenous furosemide`,
        `Monitor fluid balance, electrolytes and weight, replacing a proportion of the output if he becomes depleted`,
        `Replace every millilitre of output with 0.9% saline indefinitely`,
        `Restrict all fluids to 1 litre a day`,
      ],
      correctAnswer: 2,
      explanation: `This is post-obstructive diuresis, usually an appropriate excretion of retained water and solute. It is managed by careful monitoring (fluid balance, vital signs, daily weights, regular electrolytes) and replacing a proportion of the output (often about half to two thirds) if the patient shows signs of depletion, with oral fluid where possible. Replacing every millilitre perpetuates the diuresis. Clamping the tubes re-creates obstruction. Furosemide worsens losses, and fluid restriction risks hypovolaemia and acute kidney injury.`,
    },
    {
      id: 'q17',
      question: `During flexible ureteroscopy, the urologist notices that the stone-bearing proximal ureter appears to be coming down with the scope, and the ureter has separated from the renal pelvis. What is the most appropriate definitive management of this injury?`,
      options: [
        `Open or laparoscopic reconstruction appropriate to the level and length of the defect`,
        `Insert a double J stent and review in six weeks`,
        `Antibiotics and observation`,
        `Repeat ureteroscopy the following week`,
        `Extracorporeal shock wave lithotripsy to the stone`,
      ],
      correctAnswer: 0,
      explanation: `Ureteric avulsion is a rare but devastating complication of ureteroscopy. The ureter is discontinuous, so a stent cannot bridge it; reconstruction is needed, chosen by level and length of loss, such as ureteroureterostomy, reimplantation with psoas hitch or Boari flap, ileal ureter or autotransplantation, often after initial nephrostomy drainage. A stent is appropriate for minor mucosal injury or perforation, not avulsion. Observation, repeat ureteroscopy and SWL all ignore the urinary leak and loss of continuity.`,
    },
    {
      id: 'q18',
      question: `A 35-year-old man passed a calcium oxalate stone six weeks ago. Serum corrected calcium is 2.85 mmol/L (repeated), phosphate is low and parathyroid hormone is raised. What is the most appropriate definitive measure to prevent further stones?`,
      options: [
        `Hydrochlorothiazide 25 mg daily`,
        `Potassium citrate`,
        `Dietary calcium restriction`,
        `Allopurinol`,
        `Parathyroidectomy`,
      ],
      correctAnswer: 4,
      explanation: `Hypercalcaemia with low phosphate and a raised parathyroid hormone indicates primary hyperparathyroidism, usually a parathyroid adenoma, which causes hypercalciuria and calcium stones. Parathyroidectomy treats the cause and reduces recurrence. Thiazides reduce urinary calcium but raise serum calcium and are inappropriate in hyperparathyroidism. Calcium restriction does not address the cause and increases oxalate absorption. Potassium citrate and allopurinol treat other abnormalities and do not correct the hormone excess.`,
    },
    {
      id: 'q19',
      question: `A 7-year-old boy from a poor rural community presents with strangury, dribbling and pulling at his penis. Ultrasound shows a 2.5 cm bladder stone with normal kidneys. Which statement about this condition is most accurate?`,
      options: [
        `It is usually caused by cystinuria and needs genetic testing only`,
        `It is classically linked to a low animal protein, cereal-based diet and dehydration, and is treated by stone removal with nutritional improvement`,
        `It is best treated by SWL through a full bladder`,
        `Struvite stones from E. coli infection are the usual cause`,
        `It always indicates posterior urethral valves`,
      ],
      correctAnswer: 1,
      explanation: `Endemic paediatric bladder stones occur in poor communities with cereal-based diets low in animal protein and phosphate, often with dehydration and diarrhoea; the stones are mainly ammonium urate and calcium oxalate. Treatment is removal, often by open or percutaneous suprapubic cystolithotomy to avoid urethral trauma, with nutritional advice. Cystinuria causes upper tract stones. SWL is less effective for large bladder stones. E. coli does not produce urease. Valves should be considered but are not always present.`,
    },
    {
      id: 'q20',
      question: `A 46-year-old woman needs treatment for a 22 mm stone in the renal pelvis. Which preoperative finding is the most important reason to postpone percutaneous nephrolithotomy?`,
      options: [
        `A previous episode of colic three years ago`,
        `Body mass index of 29 kg/m²`,
        `Mild hydronephrosis on ultrasound`,
        `Urine culture growing Proteus mirabilis`,
        `Stone density of 1,100 Hounsfield units`,
      ],
      correctAnswer: 3,
      explanation: `An untreated urinary infection is a contraindication to PCNL, because irrigation under pressure and stone fragmentation release bacteria and endotoxin, causing sepsis. The infection must be treated with culture-directed antibiotics and the urine sterilised, or a full course given, before operating. A previous colic, moderate overweight and mild hydronephrosis do not prevent PCNL; hydronephrosis can even make access easier. Stone hardness affects SWL rather than PCNL, which fragments hard stones well.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old woman had ureteroscopy and a right double J stent inserted eight months ago in another hospital. She now presents with recurrent urinary infection and loin pain. Plain film shows heavy calcification along the whole stent, with stone at both coils. What is the main preventable failure in her care?`,
      options: [
        `Use of a laser instead of a pneumatic lithotripter`,
        `Failure to give tamsulosin after surgery`,
        `Inadequate fluid intake advice before ureteroscopy`,
        `Choice of ureteroscopy over SWL`,
        `Absence of a stent register and planned date for stent removal or change`,
      ],
      correctAnswer: 4,
      explanation: `A forgotten, encrusted stent is a preventable complication: stents encrust, become infected and obstruct when left too long, sometimes requiring multiple procedures or even costing the kidney. Every stent should be recorded in a register with a planned removal or change date, and the patient given written information. The choice of energy source, tamsulosin and fluid advice affect comfort or recurrence but not the failure to remove the stent. Ureteroscopy was a reasonable choice and did not cause the encrustation.`,
    },
    {
      id: 'q22',
      question: `In a hospital without CT, fluoroscopy or interventional radiology, a 41-year-old man presents with fever, hypotension and a tender, enlarging left loin. Ultrasound shows gross hydronephrosis with echogenic debris and a large pelvic stone. He has been resuscitated and given antibiotics. What is the most appropriate next step?`,
      options: [
        `Continue antibiotics alone for two weeks before any procedure`,
        `Ultrasound-guided percutaneous nephrostomy or open nephrostomy without delay`,
        `Open pyelolithotomy and stone removal tonight`,
        `Transfer by road to a centre 600 km away before any drainage`,
        `Wait for the stone to pass with tamsulosin`,
      ],
      correctAnswer: 1,
      explanation: `This is pyonephrosis with septic shock. The principle of urgent drainage applies wherever you work: an ultrasound-guided percutaneous nephrostomy, or an open nephrostomy if needed, drains the pus and controls sepsis. Antibiotics alone fail because the collection is undrained. Definitive stone surgery in a septic patient adds risk and should follow recovery. A long transfer of an unstable patient without drainage risks death on the road. A large pelvic stone will not pass with tamsulosin.`,
    },
    {
      id: 'q23',
      question: `A 30-year-old woman at 30 weeks of pregnancy has confirmed left ureteric colic. Her creatinine is normal and she is afebrile. Which analgesic should be avoided?`,
      options: [
        `Diclofenac`,
        `Intravenous paracetamol`,
        `Titrated intravenous morphine`,
        `Oral paracetamol`,
        `Pethidine with an antiemetic`,
      ],
      correctAnswer: 0,
      explanation: `NSAIDs such as diclofenac should be avoided in pregnancy, especially from about 20 weeks and in the third trimester, because they can cause premature closure of the fetal ductus arteriosus, oligohydramnios and fetal renal impairment. Paracetamol, oral or intravenous, is safe, and opioids such as titrated morphine or pethidine with an antiemetic are acceptable for severe pain in the short term. Conservative management succeeds in most, with stent, nephrostomy or ureteroscopy if intervention is needed.`,
    },
    {
      id: 'q24',
      question: `A 58-year-old woman with a long-standing left staghorn calculus has had recurrent Proteus infections. Renography shows left split function of 6%. CT shows an enlarged kidney in which dilated calyces and low-density areas replace the parenchyma (a bear paw appearance), with perinephric inflammation. Which is the most appropriate definitive management?`,
      options: [
        `Percutaneous nephrolithotomy with multiple tracts`,
        `Extracorporeal shock wave lithotripsy`,
        `Long-term antibiotic suppression`,
        `Left nephrectomy`,
        `Oral alkalinisation therapy`,
      ],
      correctAnswer: 3,
      explanation: `A poorly functioning kidney (6% split function) with a staghorn calculus, recurrent Proteus infection and CT features of xanthogranulomatous pyelonephritis is best treated by nephrectomy, which removes the source of infection; preserving such a kidney gains little function and risks continued sepsis. PCNL and SWL are for kidneys worth saving, and SWL is ineffective for staghorn stones. Antibiotics cannot sterilise an infected stone and destroyed kidney. Alkalinisation does not dissolve struvite and may promote it.`,
    },
    {
      id: 'q25',
      question: `A 29-year-old man with no previous stones attends clinic after spontaneously passing a 4 mm stone, which he did not keep. He is otherwise healthy with no family history. Which evaluation is most appropriate?`,
      options: [
        `No investigation, as single stones never recur`,
        `Two 24-hour urine collections and an ammonium chloride loading test`,
        `Basic evaluation: history, serum creatinine, calcium and uric acid, urinalysis and culture, with lifestyle advice`,
        `Genetic testing for cystinuria`,
        `Parathyroid sestamibi scan`,
      ],
      correctAnswer: 2,
      explanation: `A first-time, low-risk stone former needs a basic evaluation (history of diet, fluid and drugs; serum creatinine, calcium and uric acid; urinalysis and culture; stone analysis if a stone is retrieved) and general preventive advice, because recurrence is common. Full 24-hour urine studies and loading tests are reserved for high-risk or recurrent stone formers. Saying stones never recur is wrong. Genetic testing for cystinuria and parathyroid imaging are only indicated when specific clinical or biochemical features suggest them.`,
    },
  ],
};

export default article;
