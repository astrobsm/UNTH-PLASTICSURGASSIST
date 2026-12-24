import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Benign Diseases of the Anus: Haemorrhoids, Fissure, Abscess, Fistula, Pilonidal Disease and Prolapse`,

  overview: `Benign anorectal disease fills a large part of every general surgical outpatient clinic and a steady share of the emergency theatre list. Haemorrhoids, anal fissure, anorectal abscess, fistula-in-ano, pilonidal disease and rectal prolapse are rarely fatal, but they cause pain, bleeding, soiling, embarrassment and loss of work, and the operations used to treat them can leave a patient permanently incontinent if they are done without a clear understanding of the anatomy of the sphincters.

In Nigeria, as elsewhere, patients often present late. Many have treated themselves for months with herbal remedies, purgatives or enemas for what they call "piles" or "jedi jedi", a lay label that is applied to almost any anal symptom. Some arrive with an abscess that has been left to "ripen", with a fistula that has been laid open repeatedly by non-specialists, or with a rectal carcinoma that was assumed to be haemorrhoids. For this reason the first rule of anorectal practice is simple: **every patient with rectal bleeding or a change in bowel habit deserves a digital rectal examination and proctoscopy, and the over-40 patient, or anyone with red-flag features, deserves assessment of the whole colon** before a benign cause is accepted.

The second rule concerns continence. The internal anal sphincter provides most of the resting tone, the external sphincter and puborectalis provide voluntary squeeze, and the anal cushions seal the canal. Every operation in this lecture divides, stretches, excises or displaces one of these structures. A surgeon who understands which structure is being sacrificed, and how much can be sacrificed safely in a given patient, will rarely make a patient incontinent.

This lecture begins with the applied anatomy and physiology of the anal canal and a structured approach to the patient with anorectal symptoms. It then deals in turn with haemorrhoids, anal fissure, anorectal sepsis and fistula-in-ano, pilonidal disease and rectal prolapse, followed by the less common benign conditions (pruritus ani, anal warts, anal stenosis, specific infections), special patient groups and practice in resource-limited settings. Anal cancer, inflammatory bowel disease and colorectal cancer are covered in companion articles and appear here only as differential diagnoses that must never be missed.`,

  learningObjectives: [
    `Describe the applied anatomy of the anal canal, including the dentate line, anal cushions, sphincter complex and perianal spaces, and relate it to symptoms and operations`,
    `Take a focused anorectal history, perform inspection, digital rectal examination and proctoscopy, and recognise red-flag features that demand colonoscopy or biopsy`,
    `Classify haemorrhoids, anal fissures, anorectal abscesses, fistulae-in-ano and rectal prolapse using standard systems, and use the classification to choose treatment`,
    `Outline evidence-based stepwise management of haemorrhoids and chronic anal fissure, including office procedures, pharmacological sphincterotomy and operative options`,
    `Manage anorectal abscess as a surgical emergency and plan definitive treatment of fistula-in-ano that balances cure against continence`,
    `Describe the presentation and operative options for pilonidal disease and rectal prolapse, and select perineal or abdominal repair according to patient fitness`,
    `Recognise and manage the complications of anorectal surgery, including bleeding, urinary retention, stenosis, recurrence and incontinence`,
    `Adapt the management of benign anal disease to children, pregnant women, the elderly, people living with HIV and practice in resource-limited settings`,
  ],

  sections: [
    {
      title: `Applied Anatomy and Physiology of the Anal Canal`,
      content: `The anal canal is the terminal 3–4 cm of the gastrointestinal tract. It begins at the anorectal junction, where the puborectalis sling pulls the rectum forward to create the anorectal angle, and ends at the anal verge, where the anoderm meets the hair-bearing perianal skin. Almost every benign anal disease is explained by the structures described below.`,
      subsections: [
        {
          title: `The dentate line and its significance`,
          content: `The dentate (pectinate) line lies about 2 cm above the anal verge. It marks the fusion of the endoderm of the hindgut with the ectoderm of the proctodeum, and it is the single most important landmark in anal surgery.

| Feature | Above the dentate line | Below the dentate line |
|---|---|---|
| Embryology | Endoderm (hindgut) | Ectoderm (proctodeum) |
| Epithelium | Columnar, then transitional | Non-keratinised squamous anoderm, then skin |
| Sensation | Autonomic; stretch only, painless to cutting | Somatic (inferior rectal nerve); exquisitely painful |
| Arterial supply | Superior rectal artery | Inferior rectal artery |
| Venous drainage | Superior rectal vein to portal system | Inferior rectal vein to systemic system |
| Lymph drainage | Inferior mesenteric and internal iliac nodes | Superficial inguinal nodes |
| Clinical example | Internal haemorrhoids, banding is painless | Fissure, thrombosed external pile, painful |

The practical lessons follow directly. Rubber bands and sclerosant injections are placed above the dentate line, where they are painless; a band placed on anoderm causes severe pain. A lesion below the line drains to the groin, so a patient with a suspicious anal lesion must have the inguinal nodes examined.

At the dentate line lie the anal crypts, small pockets into which open the ducts of 4–10 anal glands. Many glands extend into the internal sphincter and some reach the intersphincteric plane. Infection of these glands is the origin of most anorectal abscesses and fistulae (the cryptoglandular theory). Above the crypts, the columns of Morgagni are longitudinal mucosal folds containing terminal branches of the superior rectal vessels.`,
        },
        {
          title: `The anal cushions`,
          content: `The anal cushions are normal structures. Each is a submucosal pad of blood vessels (arteriovenous communications without capillaries), smooth muscle (Treitz muscle) and elastic connective tissue. They are classically described in the left lateral, right anterior and right posterior positions, at 3, 7 and 11 o'clock with the patient in the lithotomy position, although many people have additional smaller cushions.

The cushions contribute an estimated 15–20% of resting anal pressure and provide a fine seal that prevents leakage of fluid and flatus. **Haemorrhoids are not varicose veins; they are cushions that have become enlarged, congested and displaced downward** because their supporting tissue has weakened. This is why the aim of modern treatment is to fix the cushion back in place or reduce its blood flow, not simply to cut away all anal tissue.`,
        },
        {
          title: `The sphincter complex`,
          content: `The internal anal sphincter (IAS) is the thickened distal continuation of the circular smooth muscle of the rectum. It is in a state of continuous tonic contraction, supplied by autonomic nerves, and provides about 70–85% of resting anal pressure. It cannot be contracted voluntarily. It relaxes reflexly when the rectum distends (the rectoanal inhibitory reflex), allowing the sensitive upper canal to "sample" rectal contents.

The external anal sphincter (EAS) is striated muscle supplied by the inferior rectal branch of the pudendal nerve (S2–S4). It is under voluntary control and blends above with puborectalis, the innermost part of levator ani. Puborectalis maintains the anorectal angle, which is about 90 degrees at rest and straightens during defecation.

Between the IAS and EAS is the intersphincteric plane, which contains the conjoint longitudinal muscle and the deep anal glands. This plane is where intersphincteric abscesses form, where the LIFT operation is performed and where the surgeon dissects during haemorrhoidectomy to preserve the sphincters.

In women the anterior EAS is short and thin, and may already have been damaged at childbirth. **Anterior anal operations in women carry a higher risk of incontinence**, which is why anterior fistulae in women are rarely treated by simple fistulotomy and why sphincterotomy is approached with extra care after vaginal delivery.`,
        },
        {
          title: `Perianal and pararectal spaces`,
          content: `Pus from an infected anal gland spreads along tissue planes into potential spaces. Knowing these spaces predicts where the abscess will point and how a fistula will run.

| Space | Boundaries | Clinical relevance |
|---|---|---|
| Perianal | Subcutaneous tissue around the anal verge | Commonest abscess; tender lump at the anal margin |
| Intersphincteric | Between IAS and EAS | Deep pain with little to see externally; felt on DRE |
| Ischioanal (ischiorectal) | Lateral to EAS and levator, medial to obturator internus | Large, diffuse buttock swelling; can cross midline |
| Deep postanal | Behind the anal canal, below the anococcygeal ligament | Route for horseshoe spread to both ischioanal fossae |
| Supralevator | Above levator ani, below pelvic peritoneum | Pelvic pain, fever, minimal perineal signs; may come from pelvic disease |

The two ischioanal fossae communicate posteriorly through the deep postanal space, so a posterior midline gland infection can produce a horseshoe abscess or fistula involving both sides.`,
        },
        {
          title: `Physiology of continence and defecation`,
          content: `Continence depends on several mechanisms acting together: stool consistency, rectal capacity and compliance, intact rectal sensation, the anorectal angle, resting tone from the IAS and anal cushions, and voluntary squeeze from the EAS and puborectalis. Damage to one component may be compensated by the others, which is why a small sphincter division may be tolerated by a young man with formed stool but not by an elderly woman with loose stools and an obstetric sphincter injury.

Defecation requires a coordinated increase in intra-abdominal pressure, relaxation of puborectalis and the EAS, and straightening of the anorectal angle. Chronic straining against an unrelaxed pelvic floor (dyssynergic defecation) contributes to haemorrhoids, fissure, solitary rectal ulcer and prolapse. Incontinence is commonly graded with the Wexner (Cleveland Clinic) score, which records the frequency of incontinence to solid, liquid and gas, pad use and lifestyle alteration, giving a total from 0 (perfect continence) to 20 (complete incontinence).`,
        },
      ],
    },
    {
      title: `Clinical Approach to the Patient with Anal Symptoms`,
      content: `Most benign anal conditions are diagnosed by a careful history and examination. The most important job of the examining doctor is not to label every symptom as piles, but to recognise the pattern of each condition and to identify the patient who may have cancer or inflammatory bowel disease.`,
      subsections: [
        {
          title: `History: the five key symptoms`,
          content: `- **Bleeding**: bright red blood on the paper or dripping into the pan after defecation suggests a distal source (haemorrhoids, fissure). Blood mixed with stool, dark blood, clots or mucus suggests a proximal lesion and needs colonoscopy.
- **Pain**: painless bleeding suggests internal haemorrhoids. Severe pain during and after defecation, lasting minutes to hours, suggests fissure. Constant throbbing pain with swelling and fever suggests abscess. Sudden painful lump suggests a thrombosed external haemorrhoid. Deep rectal pain with little to see suggests intersphincteric abscess.
- **Lump or prolapse**: ask whether it returns on its own, needs to be pushed back or stays out, and whether it appears only at stool or also on walking.
- **Discharge and soiling**: recurrent discharge of pus or blood from a point near the anus suggests fistula; mucus leakage suggests prolapse or prolapsing haemorrhoids.
- **Itching**: pruritus ani is a symptom with many causes, discussed later.

Ask also about bowel habit, straining, diet and fluid intake, previous anal surgery, obstetric history (number of vaginal deliveries, tears, forceps), continence to flatus, liquid and solid stool, weight loss, family history of colorectal cancer, HIV status and risk factors, tuberculosis contacts, anal intercourse and the use of herbal or traditional remedies.`,
        },
        {
          title: `Red-flag features`,
          content: `The following features demand investigation of the colon (usually colonoscopy) and, where a lesion is seen, biopsy, before any benign anal condition is treated as the sole explanation:

- Age over 40–50 years with new rectal bleeding (age thresholds vary between guidelines)
- Change in bowel habit persisting for more than a few weeks
- Blood mixed with stool, dark blood or mucus
- Weight loss, anaemia or a palpable abdominal or rectal mass
- Family history of colorectal cancer or polyposis
- Tenesmus or a sensation of incomplete evacuation
- An atypical fissure (lateral, multiple, painless, indurated or non-healing)
- A complex or recurrent fistula, especially with diarrhoea, perianal skin tags or weight loss (consider Crohn disease)
- An indurated, ulcerated or fungating anal lesion (consider anal cancer)

Iron deficiency anaemia must never be attributed to haemorrhoids until the colon and upper gut have been examined.`,
        },
        {
          title: `Examination technique`,
          content: `Explain the examination, obtain consent and offer a chaperone. The left lateral (Sims) position is used in most clinics; the lithotomy and prone jack-knife positions are used in theatre. Positions on the anal circumference must be described by clock face **and** by anatomical terms (anterior, posterior, left lateral, right lateral), because clock positions mean different things in different positions.

1. Inspect the perianal skin while gently parting the buttocks: look for skin tags, a fissure at the posterior midline, an external opening of a fistula, warts, excoriation, scars, a patulous anus or an abscess.
2. Ask the patient to strain: prolapsing haemorrhoids, mucosal or full-thickness prolapse and perineal descent may become visible. Full-thickness prolapse may only appear when the patient strains sitting on a commode.
3. Perform digital rectal examination with a well-lubricated gloved finger, assessing resting tone, voluntary squeeze, tenderness, induration (a fistula tract feels like a cord), masses, the prostate or cervix, and blood or mucus on the glove.
4. Perform proctoscopy to see haemorrhoids, the dentate line, internal openings, papillae and the distal rectal mucosa.
5. Perform rigid or flexible sigmoidoscopy when indicated.

**If the patient has a typical acute fissure and is in severe pain, do not force a finger or proctoscope.** Inspection with gentle parting of the buttocks is usually enough; DRE and proctoscopy can be done after treatment or under anaesthesia.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Main indications | What it shows |
|---|---|---|
| Full blood count | Bleeding, sepsis | Anaemia (needs further work-up), leucocytosis |
| Blood glucose, HbA1c | Abscess, recurrent sepsis, Fournier gangrene | Undiagnosed diabetes is common in perianal sepsis |
| HIV serology (with consent) | Atypical, recurrent or severe perianal disease | Changes wound healing and differential diagnosis |
| Flexible sigmoidoscopy or colonoscopy | Red flags, age thresholds, before haemorrhoid surgery | Excludes proximal neoplasia and colitis |
| Endoanal ultrasound | Complex fistula, sphincter defect after delivery or surgery | Sphincter integrity, fistula tracts, collections |
| Pelvic MRI | Complex or recurrent fistula, suspected Crohn disease, supralevator sepsis | Gold standard for mapping fistula anatomy |
| Anorectal manometry | Incontinence, before sphincter surgery in high-risk patients, constipation | Resting and squeeze pressures, reflexes, sensation |
| Defecating proctography | Obstructed defecation, suspected internal prolapse | Intussusception, rectocele, perineal descent |
| Biopsy | Atypical fissure, ulcer, mass, chronic fistula | Carcinoma, Crohn granulomas, tuberculosis |

In many Nigerian centres endoanal ultrasound and manometry are not available and MRI is costly. Careful examination under anaesthesia (EUA) by an experienced surgeon, with gentle probing and hydrogen peroxide or dilute methylene blue injection into the external opening, remains the most widely used way of defining a fistula.`,
        },
        {
          title: `Differential diagnosis by presenting complaint`,
          content: `| Presenting complaint | Common benign causes | Must not miss |
|---|---|---|
| Painless bright red bleeding | Internal haemorrhoids | Rectal cancer, polyps, proctitis |
| Painful bleeding at defecation | Anal fissure | Anal cancer, Crohn fissure, herpes |
| Acute painful perianal lump | Thrombosed external haemorrhoid, perianal abscess | Strangulated prolapse, necrotising infection |
| Chronic discharging opening | Fistula-in-ano, pilonidal sinus | Crohn disease, tuberculosis, hidradenitis, carcinoma |
| Lump on straining | Prolapsing haemorrhoids, rectal prolapse | Prolapsing rectal polyp or tumour |
| Severe deep anal pain, nothing to see | Intersphincteric abscess, proctalgia fugax | Supralevator abscess, rectal cancer |
| Itching | Pruritus ani, poor hygiene, warts | Intraepithelial neoplasia, Paget disease |`,
        },
      ],
    },
    {
      title: `Haemorrhoids: Pathophysiology and Classification`,
      content: `Haemorrhoids (piles) are symptomatic, enlarged and distally displaced anal cushions. Everybody has anal cushions; only those with symptoms have haemorrhoidal disease. They are among the commonest conditions seen in surgical outpatients worldwide and in Nigeria, but published prevalence figures vary widely because many people never seek care and because "piles" is used loosely by patients for many different complaints.`,
      subsections: [
        {
          title: `Pathogenesis: the sliding anal lining theory`,
          content: `Thomson's work in the 1970s established that haemorrhoids are cushions whose supporting connective tissue and Treitz muscle have stretched and fragmented, allowing the cushion to slide down the canal (the sliding anal lining theory). Repeated straining, hard stools and prolonged sitting on the toilet push the cushions down; once outside the canal, they become congested and bleed, and the IAS may squeeze them further.

Contributory factors include:
- Chronic constipation and straining, low-fibre diets and low fluid intake
- Chronic diarrhoea
- Pregnancy (raised intra-abdominal pressure, hormonal laxity of connective tissue, pressure of the gravid uterus on pelvic veins)
- Ageing of supporting tissue
- Prolonged sitting or squatting at stool, including reading or using a phone on the toilet
- Raised resting anal pressure in some younger patients

**Portal hypertension does not cause haemorrhoids.** It causes anorectal varices, which are distinct portosystemic collaterals; bleeding from them is managed differently and should not be treated by haemorrhoidectomy.`,
        },
        {
          title: `Internal, external and mixed haemorrhoids`,
          content: `- **Internal haemorrhoids** arise above the dentate line, are covered by columnar or transitional mucosa, and are therefore painless unless they prolapse and thrombose or strangulate.
- **External haemorrhoids** arise from the inferior haemorrhoidal plexus below the dentate line and are covered by anoderm or skin. They are usually asymptomatic until they thrombose, when they cause acute pain.
- **Mixed (interno-external) haemorrhoids** have components on both sides of the dentate line.
- **Skin tags** are redundant folds of perianal skin, often the residue of a previous thrombosed external haemorrhoid or a fissure. They cause hygiene problems but are not haemorrhoids.`,
        },
        {
          title: `Goligher classification of internal haemorrhoids`,
          content: `The most widely used grading system describes the degree of prolapse.

| Grade | Description | Usual first-line treatment |
|---|---|---|
| First degree | Bleed, do not prolapse | Diet, fibre, fluids; sclerotherapy or banding if persistent |
| Second degree | Prolapse at defecation, reduce spontaneously | Rubber band ligation |
| Third degree | Prolapse, require manual reduction | Banding for some; haemorrhoidectomy or other operation if banding fails |
| Fourth degree | Permanently prolapsed, cannot be reduced | Operative treatment |

The Goligher grade does not capture symptom severity, bleeding volume or the number of piles involved, and guidelines increasingly emphasise treating the patient's symptoms rather than the grade alone. A large fourth-degree pile that has become oedematous and thrombosed is sometimes called "strangulated" or "acutely prolapsed thrombosed" haemorrhoids, and is managed as a separate emergency.`,
        },
        {
          title: `Clinical features`,
          content: `The typical patient complains of bright red, painless bleeding at the end of defecation, seen on the paper or splashing in the pan, sometimes with a prolapsing lump, mucus discharge, soiling or itching. Pain is not a feature of uncomplicated internal haemorrhoids; a patient who complains of severe pain usually has another diagnosis (fissure, thrombosis, abscess) as well.

On examination, uncomplicated internal haemorrhoids are not palpable on DRE because they are soft and compressible. They are seen at proctoscopy as purple bulges above the dentate line that bulge further into the instrument when the patient strains. Chronic bleeding can produce iron deficiency anaemia, but the anaemic patient needs full investigation before haemorrhoids are blamed.`,
        },
      ],
    },
    {
      title: `Haemorrhoids: Stepwise Management`,
      content: `Treatment is chosen according to symptoms, grade, patient preference, fitness and local resources. Most patients improve with simple measures and office procedures; only a minority need operation. The ASCRS 2018 guideline and the Bailey & Love approach agree on the broad ladder below, although they differ in detail about the place of newer operations.`,
      subsections: [
        {
          title: `Conservative and medical treatment`,
          content: `Every patient, whatever the grade, should receive advice on bowel habit, because this treats the cause and prevents recurrence after any procedure:

- Increase dietary fibre (vegetables, fruit, legumes, whole grains) and fluid intake; an ispaghula husk supplement is useful if diet alone fails
- Avoid straining and prolonged sitting on the toilet; respond promptly to the call to stool
- Stool softeners for patients with hard stools
- Warm sitz baths for symptomatic relief

Topical creams and suppositories containing local anaesthetics, mild corticosteroids or astringents may relieve symptoms briefly but do not alter the disease; steroid-containing preparations should not be used for more than about a week because they thin the perianal skin. Oral flavonoids (for example micronised purified flavonoid fraction) are widely used in Europe, Asia and Africa for acute bleeding and in pregnancy, but the evidence is modest and they are not universally recommended. Herbal remedies used by many Nigerian patients are of unknown composition; some cause diarrhoea, chemical burns or delay diagnosis.`,
        },
        {
          title: `Office procedures`,
          content: `**Rubber band ligation (RBL)** is the most effective office treatment for second-degree and selected third-degree haemorrhoids. A band is applied to the redundant mucosa at the apex of the pile, at least 1–2 cm above the dentate line, using a suction or forceps ligator through a proctoscope. The tissue necroses and sloughs in about 7–10 days, leaving a fixing scar. One to three piles may be banded per session, at intervals of about 4–6 weeks. Patients should be warned of a dull ache for a day or two, slight bleeding when the band separates, and the rare but serious complications of delayed haemorrhage at about 5–14 days, when the band and necrotic tissue separate, pelvic sepsis (presenting as severe pain, fever and urinary retention, which needs urgent assessment) and, if the band is placed too low, severe pain requiring removal. Anticoagulated patients have a higher risk of secondary bleeding.

**Injection sclerotherapy** is used for first-degree and small second-degree piles. About 3–5 mL of 5% phenol in almond oil is injected into the submucosa at the base of each pile, above the dentate line, producing fibrosis. Too deep an injection, particularly anteriorly in men, can damage the prostate or urethra and cause haematuria, prostatitis or abscess. Patients with nut allergy should not receive almond oil preparations.

**Infrared coagulation and bipolar diathermy** coagulate the submucosal vessels and are alternatives for small bleeding piles where the equipment is available.

**Lord's anal dilatation** is obsolete. Uncontrolled stretching causes unpredictable sphincter tears and incontinence.`,
        },
        {
          title: `Operative treatment`,
          content: `Indications for operation include failure of office procedures, large third-degree and fourth-degree haemorrhoids, large external components or skin tags, mixed disease, and acutely thrombosed prolapsed haemorrhoids in selected cases.

| Operation | Principle | Advantages | Disadvantages |
|---|---|---|---|
| Milligan–Morgan (open) haemorrhoidectomy | Excision of each pile with ligation of the pedicle; wounds left open with mucocutaneous bridges | Most durable result; little equipment needed | Postoperative pain; wounds take 4–6 weeks to heal |
| Ferguson (closed) haemorrhoidectomy | As above, but wounds sutured closed | Faster healing in some studies | Pain similar; wound breakdown possible |
| Energy-device haemorrhoidectomy | Excision with bipolar or ultrasonic sealing devices | Less bleeding and pain in some trials | Cost of devices |
| Stapled haemorrhoidopexy (PPH) | Circumferential excision of a mucosal ring above the piles, lifting them back | Less early pain, quicker return to work | Higher recurrence; rare serious complications (rectovaginal fistula, pelvic sepsis, chronic pain) |
| Haemorrhoidal artery ligation with or without mucopexy (HAL, THD) | Doppler-guided ligation of feeding arteries, suture lift of prolapse | Less pain | Higher recurrence than excision; equipment cost |

The HubBLe trial found haemorrhoidal artery ligation was not superior to repeat banding for second and third degree piles, and the eTHoS trial found conventional excisional haemorrhoidectomy gave better symptom control and lower recurrence than stapled haemorrhoidopexy, at the cost of more early pain. **For most patients in our setting, open or closed excisional haemorrhoidectomy remains the standard operation.**`,
        },
        {
          title: `Principles of excisional haemorrhoidectomy`,
          content: `1. Confirm the diagnosis and exclude proximal pathology; treat anaemia; plan for anticoagulants.
2. Use spinal, caudal, general or local anaesthesia with sedation; position in lithotomy or prone jack-knife.
3. Grasp the external component of each pile with artery forceps and draw it out; the classic triangle of forceps displays the three primary piles.
4. Incise the skin in a V shape around the external component, and dissect the pile off the underlying internal sphincter, whose white transverse fibres must be identified and preserved.
5. Transfix and ligate the pedicle above the dentate line with an absorbable suture, then excise the pile.
6. **Preserve adequate mucocutaneous bridges between wounds**; excising too much anoderm causes anal stenosis.
7. Check haemostasis and the calibre of the canal (it should comfortably admit two fingers at the end).

Postoperatively prescribe regular oral analgesia (paracetamol and a non-steroidal agent if not contraindicated, with opioids sparingly because they constipate), a stool softener or bulk laxative from day one, sitz baths, and metronidazole by mouth for about a week, which some trials have found reduces pain, although its use varies. Patients should be warned that the first bowel action is painful and that wounds take several weeks to heal.`,
        },
        {
          title: `Complications of haemorrhoid surgery`,
          content: `| Complication | Timing | Management |
|---|---|---|
| Reactionary haemorrhage | First 24 hours | Usually a slipped ligature; return to theatre |
| Secondary haemorrhage | About 7–14 days, from infection of the pedicle | Resuscitation, antibiotics, tamponade with a Foley catheter balloon; theatre if severe |
| Urinary retention | First 24–48 hours | Commonest early complication; limit IV fluids, good analgesia, catheterise if needed |
| Severe pain, faecal impaction | First week | Analgesia, laxatives, enemas or manual evacuation |
| Anal stenosis | Weeks to months | Avoided by preserving bridges; dilators or anoplasty |
| Incontinence | Late | Usually minor; avoided by protecting the IAS |
| Recurrence or residual skin tags | Months to years | Bowel advice; repeat banding or excision |`,
        },
        {
          title: `Thrombosed and strangulated haemorrhoids`,
          content: `**Thrombosed external haemorrhoid** (often called perianal haematoma) presents as a sudden, very painful, tense, bluish lump at the anal margin, frequently after straining or a bout of diarrhoea. If the patient presents within about 72 hours, excision of the thrombosed pile under local anaesthesia (not simple incision, which allows re-thrombosis) gives rapid relief and fewer recurrences. After about three days the pain is already settling, and conservative treatment with analgesia, stool softeners and sitz baths is preferred; the lump resolves over a few weeks, sometimes leaving a skin tag.

**Acutely prolapsed thrombosed (strangulated) internal haemorrhoids** present with severe pain and an irreducible, oedematous, sometimes ulcerated or gangrenous mass. Most centres treat them initially with bed rest, analgesia, ice packs or cold compresses, laxatives and sometimes topical granulated sugar or hypertonic saline to reduce oedema, followed by interval haemorrhoidectomy. Emergency haemorrhoidectomy in experienced hands is also acceptable and is preferred when there is extensive necrosis. Forcible reduction under anaesthesia is avoided.`,
        },
      ],
    },
    {
      title: `Anal Fissure`,
      content: `An anal fissure is a longitudinal tear in the anoderm distal to the dentate line. It is a common cause of severe anal pain in young and middle-aged adults and the commonest cause of rectal bleeding in infants. Men and women are affected about equally.`,
      subsections: [
        {
          title: `Pathophysiology`,
          content: `The initiating event is usually trauma from the passage of a hard stool, although fissures also follow diarrhoea. Most patients with a chronic fissure have a raised resting anal pressure due to hypertonia of the internal sphincter. The pain of the fissure causes further spasm, which squeezes the small vessels passing through the IAS to the anoderm.

The posterior midline anoderm has a relatively poor blood supply, because the terminal branches of the inferior rectal arteries are sparse there, and spasm reduces it further. A fissure is therefore best understood as an **ischaemic ulcer kept open by sphincter spasm**. This explains why all effective treatments, medical or surgical, work by lowering sphincter pressure.

About 90% of idiopathic fissures lie in the posterior midline. About 10% of fissures in women, and a smaller proportion in men, lie in the anterior midline, often related to childbirth. **A fissure that lies off the midline, is multiple, painless, very large or fails to heal is atypical** and suggests Crohn disease, tuberculosis, syphilis, herpes, HIV-related ulceration, leukaemia or carcinoma; it needs EUA and biopsy.`,
        },
        {
          title: `Clinical features and classification`,
          content: `The patient describes a sharp, tearing or burning pain on defecation, often likened to passing broken glass, that persists for minutes to several hours afterwards. A small amount of bright red blood is seen on the paper. Many patients become afraid to open their bowels, which hardens the stool and worsens the cycle.

On gentle parting of the buttocks the fissure, or its distal end, is usually visible; in a chronic fissure a sentinel skin tag may be seen first.

| Feature | Acute fissure | Chronic fissure |
|---|---|---|
| Duration | Less than about 6 weeks | More than 6–8 weeks |
| Appearance | Superficial, clean edges, pink base | Deep, indurated rolled edges |
| Base | Mucosa or superficial tissue | White transverse fibres of the IAS exposed |
| Associated features | None | Sentinel pile distally, hypertrophied anal papilla proximally |
| Response to conservative treatment | Most heal | Usually need pharmacological or surgical sphincterotomy |

The triad of a chronic fissure is the fissure itself, a sentinel skin tag at its distal end and a hypertrophied anal papilla at the dentate line above it.`,
        },
        {
          title: `Conservative and pharmacological treatment`,
          content: `First-line treatment for acute fissures, and for most chronic fissures, is non-operative:

- Bulk-forming laxatives, high-fibre diet and adequate fluid to produce a soft stool
- Warm sitz baths after defecation and when painful
- Topical lignocaine (lidocaine) 2–5% gel before defecation for symptom relief, used for short periods

Many acute fissures heal with these measures within a few weeks. For chronic fissures, or acute fissures that do not settle, pharmacological ("chemical") sphincterotomy is added:

| Agent | Typical regimen | Healing and side effects |
|---|---|---|
| Glyceryl trinitrate (GTN) ointment 0.2–0.4% | Applied to the anal margin twice daily for 6–8 weeks | Heals roughly half to two-thirds of chronic fissures; headache is common and limits use; recurrence is frequent |
| Diltiazem 2% ointment | Applied twice daily for 6–8 weeks | Similar healing to GTN with fewer headaches; may cause perianal itching |
| Nifedipine 0.2–0.3% ointment | Applied two to three times daily | An alternative calcium channel blocker where available |
| Botulinum toxin A | Injected into the IAS; doses vary widely between studies (commonly 20–100 units) | Temporary chemical denervation for about 3 months; transient incontinence to flatus in some |

GTN acts as a nitric oxide donor, relaxing smooth muscle; calcium channel blockers inhibit calcium entry into smooth muscle cells. GTN must not be used by patients taking phosphodiesterase type 5 inhibitors (such as sildenafil) because of the risk of severe hypotension. Guidelines differ in which agent they prefer first: many European units start with diltiazem because it is better tolerated, while GTN is often cheaper and more widely available in Nigeria.`,
        },
        {
          title: `Lateral internal sphincterotomy`,
          content: `Lateral internal sphincterotomy (LIS) is the most effective treatment for chronic anal fissure, with healing rates above 90% in most series. It is offered to patients whose fissure persists after a course of pharmacological treatment, or as first-line treatment in selected patients after counselling.

Principles:
1. Exclude an atypical fissure and assess continence and obstetric history before operating.
2. Under local, regional or general anaesthesia, identify the intersphincteric groove laterally (left or right lateral, never in the midline, where division causes a keyhole deformity).
3. Divide the distal internal sphincter, using either a closed technique (a narrow blade introduced through a small stab incision) or an open technique (direct vision through a radial incision).
4. Limit the division to the length of the fissure or to the dentate line, whichever is shorter (the "tailored" sphincterotomy), rather than dividing routinely up to the dentate line.
5. The fissure itself is left alone, though a large sentinel tag or papilla may be excised.

The main disadvantage is incontinence, usually to flatus or minor soiling, reported in a minority of patients; the risk is higher in women, in those with previous obstetric injury and after over-generous division. **In women with a history of difficult vaginal delivery, in patients with low resting pressure, and in those with existing incontinence, sphincter-sparing options (botulinum toxin, fissurectomy, advancement flap) are preferred.** Manual anal dilatation should not be used.`,
        },
        {
          title: `Fissure algorithm`,
          content: `1. Confirm the diagnosis by inspection; if the fissure is atypical, arrange EUA and biopsy.
2. Start stool softening, fibre, sitz baths and topical anaesthetic.
3. If symptoms persist beyond a few weeks or the fissure is chronic, add GTN or diltiazem ointment for 6–8 weeks.
4. If the fissure fails to heal, offer a second agent or botulinum toxin, or proceed to LIS in suitable patients.
5. If continence is at risk, choose botulinum toxin, fissurectomy or anal advancement flap rather than sphincterotomy.
6. If the fissure recurs after LIS, investigate (endoanal ultrasound where available, biopsy) before further surgery.`,
        },
      ],
    },
    {
      title: `Anorectal Abscess`,
      content: `Anorectal abscess is a common surgical emergency and the acute phase of a disease whose chronic phase is fistula-in-ano. It is more common in men and in the third to fifth decades. In our practice diabetes mellitus, HIV infection and late presentation after traditional treatment are frequent associations.`,
      subsections: [
        {
          title: `Aetiology: the cryptoglandular theory`,
          content: `About 90% of anorectal abscesses arise from infection of an anal gland that opens into a crypt at the dentate line (cryptoglandular origin). Obstruction of the gland duct allows bacteria, usually mixed gut flora including Escherichia coli, Bacteroides and enterococci, to multiply in the gland in the intersphincteric plane. From there pus spreads downward to the perianal space, laterally through the EAS into the ischioanal fossa, upward in the intersphincteric plane to the supralevator space, or circumferentially around the canal.

The remaining abscesses have specific causes, which must be considered whenever the presentation is unusual:
- Crohn disease
- Tuberculosis, which remains important in Nigeria and other endemic areas
- HIV infection and other immunosuppression
- Trauma, foreign bodies and previous surgery
- Malignancy of the anal canal or rectum, and haematological malignancy
- Pelvic sepsis (diverticulitis, appendicitis, salpingitis) presenting as supralevator abscess
- Hidradenitis suppurativa and infected sebaceous cysts or pilonidal sinus (not true anorectal abscesses)

Skin organisms such as Staphylococcus aureus on culture suggest a skin-derived abscess that is less likely to be associated with a fistula, whereas gut organisms suggest a cryptoglandular origin.`,
        },
        {
          title: `Classification and clinical features`,
          content: `| Type | Approximate frequency | Clinical features |
|---|---|---|
| Perianal | Commonest, roughly half or more | Tender, red, fluctuant swelling at the anal margin; throbbing pain worse on sitting |
| Ischioanal | Second commonest | Diffuse, indurated, tender swelling of the buttock; fever and systemic upset; fluctuance late |
| Intersphincteric | Less common | Severe deep anal pain, little external sign; tender bulge on DRE |
| Supralevator | Rare | Pelvic or rectal pain, fever, urinary symptoms; tender mass above the anorectal ring on DRE |
| Horseshoe | Uncommon | Bilateral ischioanal or deep postanal involvement, usually from a posterior midline gland |

Frequencies vary between series and should be taken as approximate. Systemic upset, fever and tachycardia are more marked with deeper abscesses. Pain that prevents sitting or walking, with nothing to see externally, should prompt examination under anaesthesia.`,
        },
        {
          title: `Management principles`,
          content: `**The treatment of an anorectal abscess is prompt surgical drainage.** Antibiotics alone do not cure an abscess and, by delaying drainage, allow pus to track through tissue planes, damaging the sphincters and creating complex fistulae. Waiting for fluctuance is wrong: deep abscesses may never become fluctuant.

1. Resuscitate if septic; check blood glucose, renal function and, with consent, HIV status.
2. Drain urgently, the same day. A small superficial perianal abscess can be drained under local anaesthesia in a cooperative patient; most others need EUA under regional or general anaesthesia.
3. At EUA, examine the whole canal, perform proctoscopy and sigmoidoscopy, and note the site of any internal opening.
4. Make a cruciate or elliptical incision over the point of maximal fluctuance, as close to the anal verge as possible, to keep any subsequent fistula short. Remove the skin edges (deroofing) so the cavity cannot close early.
5. Break down loculi gently with a finger, irrigate and leave the wound open; light packing may be used for haemostasis, but routine painful repacking is not necessary and many units now avoid it.
6. Send pus for culture, including for acid-fast bacilli when tuberculosis is possible, and biopsy the cavity wall if the appearance is unusual.
7. Do not probe aggressively for an internal opening in acute inflamed tissue, because a false passage can be created.

**Antibiotics** are an adjunct, indicated for extensive cellulitis, systemic sepsis, diabetes, immunosuppression, prosthetic heart valves or implants, and for patients in whom drainage is delayed. A typical choice covers gut aerobes and anaerobes, for example a cephalosporin or amoxicillin–clavulanate with metronidazole, adjusted to local resistance patterns.

**Primary fistulotomy** at the time of drainage is appropriate only when an experienced surgeon finds an obvious low fistula involving minimal sphincter. Otherwise a loose draining seton is placed if a tract is found, and definitive treatment is deferred.

**Special types**: an intersphincteric abscess is drained into the anal canal by dividing the overlying IAS. A supralevator abscess is drained according to its origin: into the rectum if it came from upward intersphincteric extension, through the ischioanal fossa if it came from an ischioanal abscess, and via the abdomen or by radiological drainage if it arises from pelvic disease. A horseshoe abscess is drained through the posterior midline into the deep postanal space (the Hanley approach) with counter-incisions over each ischioanal fossa.`,
        },
        {
          title: `Necrotising perineal infection`,
          content: `Untreated anorectal sepsis in diabetic, immunosuppressed, elderly or malnourished patients may progress to necrotising soft tissue infection of the perineum and genitalia (Fournier gangrene). Warning signs are pain out of proportion to visible findings, rapidly spreading erythema or dusky skin, crepitus, foul watery discharge, skin necrosis and systemic toxicity.

This is a life-threatening emergency. Resuscitation, broad-spectrum intravenous antibiotics and urgent, radical surgical debridement of all non-viable tissue, repeated every 24–48 hours as needed, are the cornerstones of treatment. A diverting colostomy may be needed to control faecal contamination of large perineal wounds. Reconstruction, often with skin grafts or flaps, is planned once the wound is clean.`,
        },
        {
          title: `Outcome after drainage`,
          content: `After drainage, roughly a third or more of patients go on to develop a fistula-in-ano, and others have recurrent abscesses; reported proportions vary between series. Patients should therefore be reviewed after the wound has healed and warned to return if discharge persists or swelling recurs. Recurrence suggests inadequate drainage, a missed loculus, a persisting fistula or a specific cause such as Crohn disease, tuberculosis or HIV.`,
        },
      ],
    },
    {
      title: `Fistula-in-Ano`,
      content: `A fistula-in-ano is an abnormal tract lined by granulation tissue, connecting an internal opening in the anal canal, usually at a crypt on the dentate line, with an external opening on the perianal skin. Most are the chronic sequel of a cryptoglandular abscess. The patient complains of intermittent discharge of pus, blood or faecal material from an opening near the anus, with episodes of pain and swelling when the external opening closes and pus re-accumulates.`,
      subsections: [
        {
          title: `Parks classification`,
          content: `Parks, Gordon and Hardcastle (1976) classified fistulae by the relationship of the primary tract to the sphincters. This classification determines treatment.

| Type | Course of the primary tract | Approximate frequency | Sphincter involved |
|---|---|---|---|
| Intersphincteric | Through the IAS, down the intersphincteric plane to the perianal skin | Commonest (about half to two-thirds) | IAS only |
| Trans-sphincteric | Through both IAS and EAS into the ischioanal fossa, then to skin | Common (about a quarter to a third) | IAS and a variable portion of EAS |
| Suprasphincteric | Up the intersphincteric plane, over puborectalis, down through levator to the ischioanal fossa | Uncommon | Entire sphincter complex |
| Extrasphincteric | From the rectum above the levators, through levator, to the skin, outside the sphincters | Rare | Not crossing the sphincter; often from pelvic disease, trauma or iatrogenic |

A **superficial (subcutaneous) fistula** that runs beneath the anoderm without crossing any sphincter is often added as a separate category. Fistulae may have secondary extensions (blind tracts) and horseshoe components, and these must be found and drained, or the fistula will recur.

Imaging-based classification, such as the St James's University Hospital MRI classification (grades 1–5, from a simple linear intersphincteric tract to supralevator or translevator disease), is used where MRI is available.`,
        },
        {
          title: `Simple versus complex fistulae`,
          content: `For practical decisions the key question is: **how much sphincter will be divided if this fistula is laid open, and can this patient afford to lose it?**

A fistula is usually regarded as **complex** if any of the following apply:
- Trans-sphincteric fistula involving more than about a third of the EAS, or high trans-sphincteric
- Suprasphincteric or extrasphincteric fistula
- Anterior fistula in a woman
- Multiple tracts, horseshoe extension or supralevator extension
- Recurrent fistula after previous surgery
- Pre-existing incontinence, previous obstetric injury or low sphincter pressures
- Associated Crohn disease, tuberculosis, HIV, radiation or malignancy

All other low intersphincteric and low trans-sphincteric fistulae in patients with normal continence are **simple**.`,
        },
        {
          title: `Goodsall's rule and locating the internal opening`,
          content: `Goodsall's rule describes the relationship between the external and internal openings, using a transverse line drawn across the anus with the patient in lithotomy:

- An external opening **anterior** to the line usually connects with the nearest crypt by a short, straight, radial tract.
- An external opening **posterior** to the line usually follows a curved tract to an internal opening in the posterior midline.
- Exception: an anterior external opening more than about 3 cm from the anal verge may also track round to the posterior midline.

The rule is a guide, not a law. Cirocco and Reilly found it reasonably accurate for posterior openings but less so for anterior openings. The internal opening is confirmed at EUA by:
1. Palpation for an indurated cord running towards the canal, and for a dimple or nodule at the dentate line
2. Gentle probing from the external opening, never forced
3. Injection of hydrogen peroxide, dilute methylene blue or saline into the external opening while watching the dentate line through a proctoscope
4. Following the granulation tissue as the tract is opened

Pre-operative MRI or endoanal ultrasound is valuable for recurrent or complex fistulae where available.`,
        },
        {
          title: `Operative options`,
          content: `| Procedure | Principle | Best suited to | Main drawbacks |
|---|---|---|---|
| Fistulotomy (laying open) | Tract opened along its length over a probe, curetted and left to heal by secondary intention | Superficial, intersphincteric and low trans-sphincteric simple fistulae | Divides any muscle crossed; incontinence risk rises with the amount divided |
| Fistulectomy | Tract cored out entirely | Selected cases; allows histology | Larger wounds and more muscle loss than fistulotomy |
| Loose (draining) seton | Non-absorbable thread or vessel loop through the tract, tied loosely | Acute sepsis, complex fistulae, Crohn disease, bridge to definitive repair | Not curative on its own in most patients |
| Cutting seton | Seton tightened progressively to cut slowly through muscle, allowing fibrosis behind | High fistulae where sphincter-sparing options are unavailable | Pain; incontinence still occurs; practice is declining |
| LIFT (ligation of the intersphincteric fistula tract) | Tract ligated and divided in the intersphincteric plane | Trans-sphincteric fistulae with a mature tract | Reported healing varies widely, commonly about 60–90%, and falls with longer follow-up; failure may leave a simpler intersphincteric tract |
| Endorectal advancement flap | Internal opening closed by a flap of mucosa, submucosa and some IAS | High or complex fistulae, anterior fistulae in women | Flap failure, recurrence; needs expertise |
| Fibrin glue, anal fistula plug, VAAFT, laser (FiLaC) | Tract obliteration without cutting muscle | Selected complex fistulae | Lower and variable success; cost |

The guiding principle is **cure the sepsis first, then preserve continence**. A fistula that is left draining through a loose seton causes far less harm than incontinence produced by over-enthusiastic fistulotomy.`,
        },
        {
          title: `Management algorithm`,
          content: `1. Take a history of continence, obstetric injury, bowel disease and previous surgery; examine, and arrange colonoscopy if Crohn disease or neoplasia is suspected.
2. Image complex or recurrent fistulae (MRI or endoanal ultrasound) where available.
3. At EUA, define the internal opening, primary tract and any extensions; drain any sepsis.
4. If the fistula is simple, lay it open (fistulotomy) and send tissue for histology.
5. If it is complex, insert a loose seton, allow sepsis to settle over at least 6–8 weeks, and then plan a sphincter-preserving operation (LIFT, advancement flap) or a staged approach.
6. If Crohn disease, tuberculosis or HIV is found, treat the underlying disease alongside the fistula; long-term setons are often the safest option in perianal Crohn disease.
7. Follow up for healing, recurrence and continence.

Recurrence after fistula surgery is commonly due to a missed internal opening, missed secondary tract, inadequate drainage or an unrecognised specific cause. Chronic fistulae of very long duration rarely undergo malignant change, which is one reason why tissue from long-standing or unusual tracts should be sent for histology.`,
        },
        {
          title: `Specific fistulae`,
          content: `- **Tuberculous fistula**: suspect when there are multiple openings, undermined bluish edges, profuse watery discharge, recurrence after adequate surgery, or pulmonary or abdominal tuberculosis. Histology shows caseating granulomas; culture or GeneXpert testing of tissue supports the diagnosis. Antituberculous chemotherapy is the main treatment, with surgery to drain sepsis and lay open simple tracts.
- **Crohn disease**: suspect with multiple, complex or recurrent fistulae, oedematous skin tags, fissures and diarrhoea. Treatment is medical (antibiotics, immunomodulators, biologics where available) with loose setons; aggressive fistulotomy is dangerous.
- **HIV-associated perianal sepsis**: may be extensive and slow to heal, and may coexist with tuberculosis, herpes or anal neoplasia. Treat sepsis, test and start antiretroviral therapy, and biopsy atypical ulcers.
- **Rectovaginal fistula**: from obstetric injury, Crohn disease, radiation, cancer or surgery; covered in obstetric and colorectal texts.`,
        },
      ],
    },
    {
      title: `Pilonidal Disease`,
      content: `Pilonidal disease (from Latin pilus, hair, and nidus, nest) is a chronic inflammatory condition of the skin and subcutaneous tissue of the natal cleft, in which shed hairs penetrate the skin and provoke a foreign body reaction, sinus formation and recurrent infection. Although it is not a disease of the anus, it presents with perianal symptoms, is managed by the same surgeons and is examined alongside anal conditions. It affects mainly young adults after puberty, more often men, and is commoner in hirsute, overweight people and those who sit for long periods. It has been reported less often in African populations than in Caucasian populations, but it is seen in Nigerian practice.`,
      subsections: [
        {
          title: `Pathogenesis`,
          content: `Pilonidal disease is now regarded as acquired rather than congenital. Loose hairs collect in the deep natal cleft and are drilled into the skin by the friction and suction of the buttocks moving against each other. Midline pits form at the hair follicles, and the inserted hair causes a foreign-body granulomatous reaction, abscess and a chronic sinus tract running cranially and sometimes laterally. The deep cleft is moist, poorly ventilated and difficult to clean, which favours infection. The same process explains pilonidal disease between the fingers of barbers and hairdressers and at other unusual sites.`,
        },
        {
          title: `Clinical presentation`,
          content: `- **Asymptomatic midline pits** in the natal cleft, about 5 cm above the anus, found incidentally
- **Acute pilonidal abscess**: a painful, tender, fluctuant swelling in or beside the natal cleft
- **Chronic pilonidal sinus**: recurrent discharge from one or more midline pits and lateral openings, with hairs often protruding from the pits

The key differentiation is from perianal fistula and hidradenitis suppurativa. A pilonidal sinus lies over the sacrum and coccyx with midline pits and no connection to the anal canal; a fistula has an internal opening in the canal and an indurated tract running towards the anus on DRE. Hidradenitis involves multiple areas of apocrine skin (perineum, groins, axillae) with bridged scars and comedones.`,
        },
        {
          title: `Management`,
          content: `**Asymptomatic pits** need no surgery; hair removal and hygiene are advised.

**Acute abscess**: incision and drainage, placing the incision lateral to the midline where possible because midline wounds heal poorly. Definitive treatment of the sinus is usually deferred until inflammation has settled.

**Chronic sinus**: several options exist and none is perfect.

| Procedure | Principle | Comments |
|---|---|---|
| Excision and healing by secondary intention | Midline tract excised, wound left open | Simple; low recurrence in some series but slow healing over weeks to months with prolonged dressings |
| Excision and midline primary closure | Excision and direct closure in the cleft | Quick, but high rates of wound breakdown and recurrence; generally discouraged |
| Pit picking (Bascom I) and minimally invasive techniques | Small excisions of pits, lateral drainage incision; EPSiT, laser or phenol variants | Small wounds, rapid return to work; suits limited disease |
| Bascom cleft lift | Flattening of the cleft and off-midline closure | Good results for recurrent disease in experienced hands |
| Karydakis flap | Asymmetric excision with advancement of a flap to bring the suture line off the midline | Low recurrence; widely used |
| Rhomboid (Limberg) flap | Rhomboid excision with transposition flap from the buttock | Low recurrence; for larger or recurrent disease |

The ASCRS 2019 guideline favours off-midline closure over midline closure when primary closure is chosen. Whichever technique is used, hair control (shaving, depilatory creams or laser where available), hygiene and avoidance of prolonged sitting are advised during healing. Recurrence remains a problem after all techniques and is commonest after midline closure.`,
        },
      ],
    },
    {
      title: `Rectal Prolapse`,
      content: `Rectal prolapse (procidentia) is the protrusion of the rectum through the anus. It occurs at the extremes of life: in young children, where it is usually mucosal and self-limiting, and in the elderly, where it is usually full-thickness and most common in women. Men with prolapse tend to be younger and may have associated psychiatric or neurological disease, or chronic straining. In tropical practice prolapse in children has also been associated with malnutrition, diarrhoeal disease and helminth infestations.`,
      subsections: [
        {
          title: `Types and pathophysiology`,
          content: `| Type | Layers involved | Examination findings |
|---|---|---|
| Mucosal (partial) prolapse | Mucosa and submucosa only | Short prolapse, usually less than 3–4 cm, with radial folds; often confused with prolapsing piles |
| Full-thickness (complete) prolapse | All layers of the rectal wall | Long prolapse with concentric circular folds; double layer of muscle palpable between the fingers; a sulcus between prolapse and anal margin |
| Internal intussusception (occult prolapse) | Full-thickness infolding that does not pass through the anus | Obstructed defecation; seen on defecating proctography |

Full-thickness prolapse is thought to begin as an internal intussusception of the rectum that gradually lengthens. Associated anatomical findings include a deep pouch of Douglas, a redundant sigmoid colon, a lax and atonic pelvic floor, a patulous anus, loss of the normal sacral attachment of the rectum and weakness of the sphincters. Chronic straining, multiparity, pelvic floor neuropathy and old age contribute.`,
        },
        {
          title: `Clinical features and assessment`,
          content: `Patients describe a mass protruding from the anus at defecation, which may later appear on standing or walking, with mucus discharge, bleeding from ulceration, and faecal incontinence in a large proportion. Others have constipation or obstructed defecation. The prolapse should be demonstrated by asking the patient to strain, preferably sitting on a commode or toilet.

Assessment includes:
- Distinguishing full-thickness prolapse from prolapsing haemorrhoids (piles are separated by grooves, prolapse is circumferential) and from a prolapsing polyp or tumour
- Colonoscopy or at least flexible sigmoidoscopy to exclude a lead-point tumour and synchronous neoplasia
- Assessment of continence and fitness for surgery; manometry and proctography where available
- Gynaecological and urological assessment, because many women have coexisting uterine or bladder prolapse

**Incarcerated prolapse**: a prolapse that cannot be reduced becomes oedematous and may strangulate. Gentle sustained pressure, often after applying granulated sugar to the oedematous mucosa to draw out fluid by osmosis, usually allows reduction under sedation. Gangrene requires emergency perineal rectosigmoidectomy.`,
        },
        {
          title: `Operative treatment of full-thickness prolapse`,
          content: `Surgery is the only effective treatment for full-thickness prolapse in adults. The choice lies between perineal and abdominal approaches. Abdominal operations have lower recurrence rates; perineal operations are better tolerated by frail patients.

| Approach | Procedure | Principle | Best suited to |
|---|---|---|---|
| Perineal | Delorme procedure | Stripping of the mucosa from the prolapsed rectum and plication of the muscular wall like a concertina | Elderly or high-risk patients, short prolapse |
| Perineal | Altemeier perineal rectosigmoidectomy | Full-thickness excision of the prolapsed rectum and sigmoid with coloanal anastomosis, often with levatoroplasty | Elderly or high-risk patients, long prolapse, incarcerated or gangrenous prolapse |
| Perineal | Thiersch anal encirclement | Subcutaneous suture or band placed around the anus | Historical; only for very frail patients; complications common |
| Abdominal | Suture rectopexy | Rectum mobilised and sutured to the sacral promontory | Fit patients |
| Abdominal | Resection rectopexy (Frykman–Goldberg) | Rectopexy with sigmoid resection | Fit patients with constipation and redundant sigmoid |
| Abdominal | Ventral mesh rectopexy | Limited anterior dissection and mesh fixation from the anterior rectum to the sacral promontory | Fit patients; preserves autonomic nerves, less postoperative constipation |

Abdominal operations are increasingly performed laparoscopically. The PROSPER trial compared abdominal and perineal approaches and did not demonstrate a clear overall winner, so the choice should be individualised according to fitness, symptoms (constipation favours resection) and surgeon experience. Recurrence after perineal procedures is higher than after abdominal ones.`,
        },
        {
          title: `Prolapse in children`,
          content: `Rectal prolapse in children usually begins before the age of 4 years and is usually mucosal. It is associated with constipation and straining, diarrhoea, malnutrition, helminth infestation (for example Trichuris trichiura) and, importantly, **cystic fibrosis**, which should be considered in children of appropriate background with recurrent prolapse, poor growth or respiratory symptoms.

Most children are cured by treating the cause: correcting constipation or diarrhoea, deworming, improving nutrition and teaching the child not to strain on a potty with the legs dangling. The prolapse is reduced manually. Surgery (sclerotherapy, or rarely rectopexy) is reserved for the small number who fail conservative treatment.`,
        },
      ],
    },
    {
      title: `Other Benign Anal Conditions`,
      content: `Several other benign conditions present to the surgeon with anal symptoms. Each has a characteristic history, and some are markers of systemic disease.`,
      subsections: [
        {
          title: `Pruritus ani`,
          content: `Pruritus ani is persistent itching of the perianal skin. It is a symptom, not a diagnosis. In many patients it is idiopathic, perpetuated by an itch–scratch cycle, over-washing with soaps and the application of irritating topical preparations.

Causes to consider:
- Faecal soiling from haemorrhoids, prolapse, fistula, skin tags or poor hygiene
- Excessive wiping or washing with perfumed soaps; contact dermatitis to creams
- Infection: threadworm (Enterobius vermicularis, especially in children), candida, dermatophytes, erythrasma, warts, scabies
- Skin disease: psoriasis, eczema, lichen sclerosus, lichen planus
- Systemic disease: diabetes, jaundice, chronic renal failure
- Neoplasia: anal intraepithelial neoplasia, extramammary Paget disease, Bowen disease

Management is to treat any cause, keep the area clean and dry (gentle washing with water after defecation, patting dry, cotton underwear), stop unnecessary creams, and break the itch–scratch cycle. A short course of mild topical steroid may help. Persistent or atypical changes, such as plaques, ulcers or pigmentation, need biopsy.`,
        },
        {
          title: `Anal warts (condylomata acuminata)`,
          content: `Anal warts are caused by human papillomavirus, mostly the low-risk types 6 and 11, and are sexually transmitted, although perianal warts also occur without anal intercourse. They are more common, more extensive and more recurrent in people living with HIV. Patients present with lumps, itching, bleeding or discharge.

Assessment includes proctoscopy (intra-anal warts are common), screening for other sexually transmitted infections including HIV and syphilis, and examination of sexual partners. **Condylomata lata of secondary syphilis** are flat, moist plaques that must not be mistaken for warts; serology is diagnostic.

Treatment options include topical podophyllotoxin or imiquimod for limited external warts, cryotherapy, and surgical excision or diathermy (scissor excision) for extensive or intra-anal disease. Recurrence is common. Giant condyloma (Buschke–Löwenstein tumour) is locally destructive and may contain carcinoma; it requires wide excision and histology. Vaccination with the quadrivalent or nine-valent HPV vaccine prevents warts and reduces HPV-related anal neoplasia; the bivalent vaccine does not protect against warts.`,
        },
        {
          title: `Anal stenosis`,
          content: `Anal stenosis is narrowing of the anal canal, most often a complication of haemorrhoidectomy in which too much anoderm was removed. Other causes include chronic laxative abuse, inflammatory bowel disease, radiation, trauma, sexually transmitted infections (lymphogranuloma venereum), tuberculosis, traditional caustic or herbal treatments, and in children anorectal malformations and their repair.

Patients have difficult, painful defecation with narrow stools and bleeding. Mild stenosis responds to stool softeners and graduated anal dilators used by the patient. Severe stenosis needs surgery: limited LIS for a muscular component, or anoplasty using advancement flaps (V–Y, house, rhomboid or Y–V flaps) to bring new skin into the canal. Prevention, by preserving mucocutaneous bridges at haemorrhoidectomy, is far better than cure.`,
        },
        {
          title: `Specific infections and ulcers`,
          content: `| Condition | Features | Diagnosis |
|---|---|---|
| Herpes simplex proctitis | Severe pain, vesicles and shallow ulcers, tenesmus, sometimes urinary retention | Clinical, viral PCR swab |
| Syphilis | Painless or painful anal chancre, condylomata lata | Serology, dark-ground microscopy |
| Lymphogranuloma venereum | Proctitis, later strictures and fistulae | Chlamydia testing, serology |
| Anal tuberculosis | Ulcers with undermined edges, recurrent fistulae | Histology, acid-fast bacilli, GeneXpert |
| Amoebiasis | Ulceration and mass (amoeboma) with bloody diarrhoea | Stool microscopy, biopsy, serology |
| HIV-associated ulcer | Deep, painful idiopathic ulcers | Biopsy to exclude infection and neoplasia |

These conditions are uncommon individually, but together they explain why any atypical anal ulcer or fistula needs biopsy and culture rather than repeated empirical surgery.`,
        },
        {
          title: `Functional anorectal pain`,
          content: `**Proctalgia fugax** consists of sudden, severe, cramping rectal pain lasting seconds to minutes, often waking the patient at night, with completely normal examination between attacks. It is benign and is managed by reassurance; inhaled salbutamol or topical GTN have been used.

**Levator ani syndrome** (chronic proctalgia) causes a dull ache or pressure lasting hours, worse on sitting, with tenderness of the levator muscles on DRE. Treatment includes warm sitz baths, pelvic floor physiotherapy and biofeedback. Both diagnoses are made only after structural disease, especially intersphincteric abscess and cancer, has been excluded.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `The same diseases behave differently, and need different treatment, in children, pregnant women, the elderly and immunocompromised patients.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Anal fissure** is the commonest cause of rectal bleeding in infants and toddlers, usually associated with constipation. Treatment is with stool softeners (for example lactulose or polyethylene glycol in weight-appropriate doses), dietary advice and toilet routines. Surgery is almost never needed. Multiple fissures or fissures with bruising should prompt consideration of sexual abuse and of Crohn disease, handled sensitively and in line with child protection procedures.
- **Perianal abscess and fistula in infants** occur mainly in boys under one year; they are often superficial, and many are treated by simple drainage and may resolve, with fistulotomy for persistent fistulae.
- **Rectal prolapse** in children is managed conservatively as described above; cystic fibrosis should be considered.
- **Haemorrhoids** are rare in children; a child with bleeding "piles" more often has a fissure, a juvenile polyp or, rarely, anorectal varices from portal hypertension.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Haemorrhoids and fissures are common in late pregnancy and after delivery, due to constipation, raised intra-abdominal pressure, venous congestion and the effort of the second stage of labour. Treatment is conservative: fibre, fluids, bulk laxatives and stool softeners that are safe in pregnancy, sitz baths, and topical preparations for short periods. Symptoms often resolve after delivery. Thrombosed external haemorrhoids may be excised under local anaesthesia if pain is severe and presentation is early.

Surgical treatment of haemorrhoids during pregnancy is reserved for acute complications such as strangulation or severe bleeding. Topical GTN is generally avoided in pregnancy and breastfeeding because of limited safety data, and LIS is deferred until after delivery. **Obstetric anal sphincter injury** should be identified and repaired at delivery; it is a major cause of later incontinence, and a history of it changes the operative plan for any future anal surgery.`,
        },
        {
          title: `The elderly`,
          content: `In older patients new anal symptoms are more likely to be due to neoplasia, so colonoscopy should be performed before attributing bleeding to haemorrhoids. Continence reserve is reduced, and sphincter-dividing operations carry a greater risk; LIS and fistulotomy should be applied cautiously. Faecal impaction can present as overflow diarrhoea and soiling. For rectal prolapse in frail elderly patients, perineal operations under regional anaesthesia are usually preferred. Anticoagulant and antiplatelet use increases bleeding after banding and surgery and must be planned for.`,
        },
        {
          title: `Immunocompromised patients and HIV`,
          content: `People living with HIV, diabetes, malignancy or on immunosuppressive drugs may present with extensive perianal sepsis with few local signs, slow wound healing, atypical ulcers and opportunistic infections. Drain sepsis early, limit elective sphincter surgery when CD4 counts are very low, treat the underlying condition and biopsy atypical lesions. Anal intraepithelial neoplasia and anal cancer are more common in people living with HIV, particularly men who have sex with men, and should be borne in mind when examining any anal lesion. Neutropenic patients may have anorectal sepsis without pus; they need early broad-spectrum antibiotics and careful surgical review.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Complications of Anal Surgery`,
      content: `Most anal operations are performed as day cases or with a short stay. Good outcomes depend as much on preparation and aftercare as on the operation itself.`,
      subsections: [
        {
          title: `Preparation and anaesthesia`,
          content: `- Confirm the diagnosis, exclude proximal disease when indicated, and document continence before surgery
- Obtain informed consent that includes pain, bleeding, urinary retention, recurrence and incontinence
- Plan anticoagulant and antiplatelet management with the prescribing team
- Bowel preparation is not usually needed; a phosphate enema may be given before haemorrhoidectomy or fistula surgery
- Anaesthesia can be local with sedation, spinal (saddle block), caudal or general. Local perianal infiltration with a long-acting agent reduces postoperative pain whatever the main anaesthetic
- Position: lithotomy is commonest in our theatres; prone jack-knife gives excellent access for anterior lesions and is preferred by many colorectal surgeons`,
        },
        {
          title: `Postoperative care`,
          content: `1. Give regular multimodal analgesia: paracetamol, an NSAID if not contraindicated, and limited opioids.
2. Start a bulk laxative and stool softener on the day of surgery to avoid a hard first stool.
3. Advise warm sitz baths two to three times daily and after each bowel action.
4. Restrict intravenous fluids and ensure the patient has voided before discharge after spinal anaesthesia.
5. Use simple pads or gauze for wounds healing by secondary intention; avoid tight painful packing.
6. Review at 4–6 weeks for healing, continence and recurrence.`,
        },
        {
          title: `Faecal incontinence after anal surgery`,
          content: `Incontinence after anal surgery ranges from occasional loss of flatus or minor soiling to frank loss of stool. It results from division of the IAS (sphincterotomy, fistulotomy), damage to the EAS, excessive dilatation, keyhole deformity after midline division, or removal of the anal cushions.

Prevention is the main strategy: tailored sphincterotomy, recognition of complex fistulae, use of setons and sphincter-sparing procedures, and avoidance of manual dilatation. Established incontinence is assessed with a Wexner score, endoanal ultrasound and manometry where available, and managed with stool-bulking agents, loperamide, pelvic floor exercises and biofeedback, and, for a discrete sphincter defect, overlapping sphincteroplasty. Sacral nerve stimulation is used in high-resource centres.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `In Nigeria and much of West Africa, benign anal disease is managed with limited access to colonoscopy, MRI, endoanal ultrasound, manometry and specialist colorectal surgeons. Good outcomes are still achievable with careful clinical practice.`,
      subsections: [
        {
          title: `Late presentation and traditional remedies`,
          content: `Many patients present after months or years of self-treatment. Some herbal preparations and enemas cause severe diarrhoea, chemical injury to the anoderm or anal stenosis; some practitioners incise or cauterise perianal lumps. Patients may delay seeking care because of embarrassment or the belief that all anal symptoms are "jedi jedi" caused by sweet food. Health education, discreet clinic arrangements and a non-judgemental approach improve presentation.

The doctor must not repeat the same error by treating every patient symptomatically without examination. **A DRE and proctoscopy cost almost nothing and detect most rectal cancers within reach of the finger.** Where colonoscopy is unavailable, rigid or flexible sigmoidoscopy combined with appropriate referral for patients with red flags is the minimum standard.`,
        },
        {
          title: `Choosing procedures for local resources`,
          content: `- **Haemorrhoids**: rubber band ligation needs only a proctoscope, a ligator and bands, and should be available in every surgical clinic. Open (Milligan–Morgan) haemorrhoidectomy with ligatures and scissors or diathermy is safe, effective and cheap; stapled and Doppler-guided procedures add cost without better long-term results.
- **Fissure**: GTN ointment is inexpensive, and diltiazem can be compounded by hospital pharmacies where commercial preparations are unavailable. LIS is a short procedure that can be done under local anaesthesia.
- **Abscess**: early drainage requires no special equipment; the key resource is a surgeon willing to operate the same day.
- **Fistula**: clinical examination and EUA with probes and dye can define most fistulae. Loose setons made of non-absorbable sutures or sterile rubber bands are cheap and protect continence while referral to a colorectal surgeon is arranged for complex cases.
- **Pilonidal disease**: off-midline flap operations require skill rather than expensive equipment and reduce repeated dressings and lost workdays.
- **Prolapse**: Delorme and Altemeier procedures can be done under spinal anaesthesia, avoiding the need for laparoscopic equipment.`,
        },
        {
          title: `Systems and teaching`,
          content: `Unit protocols for anorectal sepsis (same-day drainage, glucose and HIV testing, culture including for tuberculosis), a simple continence score recorded before and after operations, and audit of recurrence and incontinence rates help units improve. House officers should be trained to perform proctoscopy and banding under supervision, and residents should learn to classify fistulae accurately at EUA, because accurate documentation of the first operation determines the success of any later one.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The dentate line divides the painless, viscerally innervated upper anal canal from the exquisitely sensitive, somatically innervated anoderm below; banding and injection must be placed above it.`,
    `Haemorrhoids are enlarged, distally displaced anal cushions, not varicose veins; portal hypertension causes anorectal varices, not haemorrhoids.`,
    `The Goligher classification grades internal haemorrhoids by prolapse: bleeding only, spontaneous reduction, manual reduction, and irreducible.`,
    `Rubber band ligation is the most effective office treatment for second-degree and selected third-degree haemorrhoids; excisional haemorrhoidectomy is the most durable operation.`,
    `A thrombosed external haemorrhoid seen within about 72 hours is best excised under local anaesthesia; later presentations are managed conservatively.`,
    `An anal fissure is an ischaemic ulcer maintained by internal sphincter spasm; about 90% lie in the posterior midline, and off-midline fissures need biopsy.`,
    `Chronic fissure is treated first with GTN or diltiazem ointment for 6–8 weeks; lateral internal sphincterotomy heals more than 90% but carries a small risk of incontinence.`,
    `Most anorectal abscesses arise from infected anal glands; treatment is same-day surgical drainage, and antibiotics alone are inadequate.`,
    `Parks classified fistulae as intersphincteric, trans-sphincteric, suprasphincteric and extrasphincteric; the amount of sphincter crossed determines treatment.`,
    `Simple low fistulae are laid open; complex fistulae are drained with a loose seton and then repaired by sphincter-preserving techniques.`,
    `Recurrent or atypical anal sepsis, fissures and fistulae should prompt a search for Crohn disease, tuberculosis, HIV, diabetes and malignancy.`,
    `Full-thickness rectal prolapse shows concentric folds; abdominal rectopexy has lower recurrence, while perineal Delorme or Altemeier operations suit frail patients.`,
    `Off-midline closure for pilonidal sinus has lower recurrence than midline closure.`,
    `Any patient with rectal bleeding needs DRE and proctoscopy, and those with red flags need colonoscopy before a benign anal cause is accepted.`,
  ],

  examTips: [
    `In clinical examinations, describe anal lesions by both clock position and anatomical position, and state the position of the patient; examiners penalise "at 6 o'clock" without context.`,
    `When asked about a patient with rectal bleeding, always mention DRE, proctoscopy and the indications for colonoscopy before discussing haemorrhoid treatment; missing a rectal cancer is the classic failure.`,
    `Be able to draw the anal canal in coronal section, showing the IAS, EAS, puborectalis, intersphincteric plane, perianal, ischioanal and supralevator spaces, and the four Parks fistula types on the same diagram.`,
    `For anal fissure, know the triad of chronic fissure, the ischaemia theory, the mechanism of GTN and calcium channel blockers, and why sphincterotomy is lateral and not midline.`,
    `For anorectal abscess, the examiner wants to hear "urgent drainage without waiting for fluctuance"; also mention testing glucose and HIV, sending pus for culture, and warning about subsequent fistula.`,
    `State Goodsall's rule correctly, including its exception for anterior openings far from the anus, and note that it is only a guide.`,
    `For rectal prolapse, contrast mucosal and full-thickness prolapse (radial versus concentric folds), and justify choosing a perineal or abdominal operation by patient fitness.`,
  ],

  clinicalPearls: [
    `Severe anal pain with nothing to see on inspection is an intersphincteric abscess until proved otherwise; a tender bulge on DRE and EUA confirm it.`,
    `If a patient with "piles" complains of severe pain, look for something else: fissure, thrombosis, abscess or cancer. Uncomplicated internal haemorrhoids do not hurt.`,
    `Do not force a proctoscope into a patient with an acute fissure; gentle parting of the buttocks usually shows it, and painful examination destroys trust.`,
    `Excise a thrombosed external haemorrhoid; do not merely incise it, because the clot re-forms in the residual vessels.`,
    `A cord felt running from an external opening towards the anus on DRE confirms a fistula and distinguishes it from a pilonidal sinus or hidradenitis.`,
    `When in doubt about a fistula, put in a loose seton. A draining seton never made anyone incontinent; an overambitious fistulotomy often has.`,
    `Granulated table sugar applied to an oedematous incarcerated rectal prolapse can shrink it within minutes and allow gentle reduction.`,
    `In a child with recurrent rectal prolapse and poor weight gain, think of cystic fibrosis and of heavy worm infestation.`,
  ],

  commonMistakes: [
    `Attributing rectal bleeding or iron deficiency anaemia to haemorrhoids without DRE, proctoscopy and, where indicated, colonoscopy, so that a rectal carcinoma is missed.`,
    `Treating an anorectal abscess with antibiotics and waiting for fluctuance, allowing pus to spread into the ischioanal or supralevator spaces and creating a complex fistula.`,
    `Performing fistulotomy on a complex, anterior or high fistula, especially in a woman, and causing faecal incontinence.`,
    `Placing a rubber band or sclerosant injection at or below the dentate line, producing severe pain.`,
    `Performing manual anal dilatation for fissure or haemorrhoids, which causes uncontrolled sphincter damage and incontinence.`,
    `Excising too much anoderm at haemorrhoidectomy without preserving mucocutaneous bridges, leading to anal stenosis.`,
    `Treating an off-midline, painless or non-healing fissure as idiopathic instead of biopsying it to exclude Crohn disease, tuberculosis, syphilis, HIV-related ulcer or carcinoma.`,
    `Closing a pilonidal wound in the midline cleft, with high rates of breakdown and recurrence.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the anus and anal canal.`,
    `Gordon PH, Nivatvongs S, editors. Principles and Practice of Surgery for the Colon, Rectum, and Anus. 3rd ed. New York: Informa Healthcare; 2007.`,
    `Davis BR, Lee-Kong SA, Migaly J, Feingold DL, Steele SR. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of hemorrhoids. Dis Colon Rectum. 2018;61(3):284–292.`,
    `Stewart DB Sr, Gaertner W, Glasgow S, Migaly J, Feingold D, Steele SR. Clinical practice guideline for the management of anal fissures. Dis Colon Rectum. 2017;60(1):7–14.`,
    `Gaertner WB, Burgess PL, Davids JS, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of anorectal abscess, fistula-in-ano, and rectovaginal fistula. Dis Colon Rectum. 2022;65(8):964–985.`,
    `Johnson EK, Vogel JD, Cowan ML, et al. The American Society of Colon and Rectal Surgeons' clinical practice guidelines for the management of pilonidal disease. Dis Colon Rectum. 2019;62(2):146–157.`,
    `Bordeianou L, Paquette I, Johnson E, et al. Clinical practice guidelines for the treatment of rectal prolapse. Dis Colon Rectum. 2017;60(11):1121–1131.`,
    `Parks AG, Gordon PH, Hardcastle JD. A classification of fistula-in-ano. Br J Surg. 1976;63(1):1–12.`,
    `Thomson WH. The nature of haemorrhoids. Br J Surg. 1975;62(7):542–552.`,
    `Brown SR, Tiernan JP, Watson AJM, et al. Haemorrhoidal artery ligation versus rubber band ligation for the management of symptomatic second-degree and third-degree haemorrhoids (HubBLe): a multicentre, open-label, randomised controlled trial. Lancet. 2016;388(10042):356–364.`,
    `Watson AJM, Hudson J, Wood J, et al. Comparison of stapled haemorrhoidopexy with traditional excisional surgery for haemorrhoidal disease (eTHoS): a pragmatic, multicentre, randomised controlled trial. Lancet. 2016;388(10058):2375–2385.`,
    `Senapati A, Gray RG, Middleton LJ, et al. PROSPER: a randomised comparison of surgical treatments for rectal prolapse. Colorectal Dis. 2013;15(7):858–868.`,
    `Cirocco WC, Reilly JC. Challenging the predictive accuracy of Goodsall's rule for anal fistulas. Dis Colon Rectum. 1992;35(6):537–542.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 52-year-old man has had intermittent bright red rectal bleeding for 4 months. He attributes it to "piles" and has used herbal remedies. His haemoglobin is 9.8 g/dL with microcytic indices. Proctoscopy shows second-degree internal haemorrhoids. What is the most appropriate next step?`,
      options: [
        `Rubber band ligation of the haemorrhoids and oral iron`,
        `Open haemorrhoidectomy because the haemorrhoids are causing anaemia`,
        `Colonoscopy before any treatment of the haemorrhoids`,
        `Injection sclerotherapy and review in 6 weeks`,
        `Oral flavonoids and a high-fibre diet`,
      ],
      correctAnswer: 2,
      explanation: `A man over 50 with rectal bleeding and iron deficiency anaemia has red flags for colorectal cancer, and haemorrhoids seen at proctoscopy do not exclude a proximal lesion. Colonoscopy must come first. Banding, sclerotherapy, haemorrhoidectomy or flavonoids would treat the visible piles but could leave a caecal or rectosigmoid cancer undiagnosed. Haemorrhoids can cause anaemia, but this is a diagnosis of exclusion that is accepted only after the colon has been examined.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old woman describes severe tearing pain on defecation lasting about two hours afterwards, with streaks of fresh blood on the paper, for 3 months. Gentle parting of the buttocks shows a posterior midline ulcer with a skin tag at its distal end and exposed transverse muscle fibres in its base. What has she most likely got?`,
      options: [
        `Chronic anal fissure`,
        `Thrombosed external haemorrhoid`,
        `Intersphincteric abscess`,
        `Anal carcinoma`,
        `Fistula-in-ano with an external opening`,
      ],
      correctAnswer: 0,
      explanation: `Pain during and after defecation with fresh bleeding, a posterior midline ulcer of over 6–8 weeks, a sentinel tag and exposed internal sphincter fibres are classic for chronic anal fissure. A thrombosed external pile is a tense bluish lump of sudden onset. An intersphincteric abscess causes constant deep pain with little visible. Anal carcinoma is usually indurated or fungating and off the midline. A fistula causes intermittent discharge from an external opening rather than defecation pain.`,
    },
    {
      id: 'q3',
      question: `The chronic fissure in a 35-year-old man has failed to heal after 8 weeks of topical diltiazem 2% ointment and stool softeners. He has normal continence and no other medical history. Examination confirms a typical posterior midline fissure. What is the most appropriate definitive treatment?`,
      options: [
        `Manual anal dilatation under general anaesthesia`,
        `Posterior midline internal sphincterotomy through the fissure base`,
        `Fissurectomy with excision of the sentinel tag only`,
        `Continue diltiazem indefinitely and review annually`,
        `Lateral internal sphincterotomy tailored to the length of the fissure`,
      ],
      correctAnswer: 4,
      explanation: `In a continent man with a typical chronic fissure that has failed pharmacological treatment, lateral internal sphincterotomy gives healing in over 90% with a low risk of minor incontinence; tailoring it to the fissure length reduces that risk. Manual dilatation causes uncontrolled sphincter tears and is obsolete. Midline sphincterotomy causes a keyhole deformity and soiling. Fissurectomy alone without lowering sphincter pressure has higher failure. Continuing an agent that has already failed is unlikely to help.`,
    },
    {
      id: 'q4',
      question: `A 27-year-old man presents with a sudden, very painful, tense, bluish 1.5 cm lump at the anal margin that appeared 36 hours ago after straining. He is otherwise well. What is the best management?`,
      options: [
        `Rubber band ligation of the lump`,
        `Excision of the thrombosed haemorrhoid under local anaesthesia`,
        `Simple incision and expression of the clot, then discharge`,
        `Emergency formal three-pile haemorrhoidectomy`,
        `Injection sclerotherapy into the lump`,
      ],
      correctAnswer: 1,
      explanation: `This is a thrombosed external haemorrhoid presenting within 72 hours. Excision under local anaesthesia gives rapid pain relief and lowers recurrence. Banding and sclerotherapy act above the dentate line on internal piles and would be extremely painful applied to this skin-covered lesion. Simple incision allows the clot to re-form in the remaining vessels. Formal haemorrhoidectomy is unnecessary for a single thrombosed external pile in an otherwise asymptomatic patient.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old man with poorly controlled diabetes has had 4 days of throbbing pain in the left buttock and fever of 38.6 °C. There is a diffuse, indurated, very tender swelling lateral to the anus, without fluctuance. He was started on oral ciprofloxacin by a pharmacist 2 days ago. What is the most appropriate management?`,
      options: [
        `Change to intravenous antibiotics and wait for fluctuance before drainage`,
        `Ultrasound of the buttock and review in 48 hours`,
        `Continue oral antibiotics and arrange outpatient review`,
        `Incision and drainage the same day, with glucose control and antibiotics as an adjunct`,
        `Needle aspiration of the swelling in clinic`,
      ],
      correctAnswer: 3,
      explanation: `This is an ischioanal abscess in a diabetic patient. Deep abscesses may never become fluctuant, and delay allows spread and necrotising infection. Same-day drainage under anaesthesia is required, with glucose control and antibiotics justified by diabetes and systemic upset. Waiting for fluctuance, continuing oral antibiotics or arranging imaging before acting are all dangerous delays. Needle aspiration does not adequately drain a loculated ischioanal abscess and leads to recurrence.`,
    },
    {
      id: 'q6',
      question: `During examination under anaesthesia for a recurrent discharging sinus, a 38-year-old man is found to have an external opening 2 cm from the anal verge at the 5 o'clock position in lithotomy. A probe passes through only the lower internal sphincter and subcutaneous tissue to a crypt at the dentate line. He has normal continence. What is the most appropriate procedure?`,
      options: [
        `Fistulotomy (laying open of the tract)`,
        `Endorectal advancement flap`,
        `Cutting seton tightened weekly`,
        `Defunctioning colostomy`,
        `Fibrin glue injection`,
      ],
      correctAnswer: 0,
      explanation: `This is a low intersphincteric fistula in a continent man, a simple fistula involving only the distal internal sphincter. Fistulotomy has the highest cure rate and minimal effect on continence here. An advancement flap is for high or complex fistulae and is unnecessary. A cutting seton is reserved for high tracts and causes pain. A colostomy has no role. Fibrin glue preserves the sphincter but has much lower and variable success, so it is not the first choice for a simple low tract.`,
    },
    {
      id: 'q7',
      question: `A 32-year-old woman, para 3 with a history of a third-degree perineal tear, has an anterior fistula-in-ano. At EUA the tract crosses about half of the external sphincter. Any sepsis has been drained. Which is the most appropriate management?`,
      options: [
        `Immediate fistulotomy, as the tract is short`,
        `Fistulectomy with primary sphincter repair at the same sitting`,
        `Loose draining seton now, then a sphincter-preserving repair such as an advancement flap or LIFT`,
        `Lateral internal sphincterotomy`,
        `Antibiotics alone for 6 weeks`,
      ],
      correctAnswer: 2,
      explanation: `An anterior trans-sphincteric fistula involving half the external sphincter in a woman with previous obstetric sphincter injury is complex, and fistulotomy would risk major incontinence. A loose seton controls sepsis and allows the tract to mature before a sphincter-preserving procedure. Fistulectomy with immediate repair divides even more muscle. Lateral sphincterotomy treats fissures, not fistulae, and would further weaken continence. Antibiotics alone do not heal an epithelialised or granulation-lined tract.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old man has a chronic discharging opening in the perianal skin posterior to a transverse line drawn across the anus, about 3 cm from the verge in the left posterolateral position. According to Goodsall's rule, where is the internal opening most likely to be?`,
      options: [
        `In the nearest crypt by a straight radial tract`,
        `In the anterior midline`,
        `Above the anorectal ring in the rectum`,
        `In the right lateral position`,
        `In the posterior midline by a curved tract`,
      ],
      correctAnswer: 4,
      explanation: `Goodsall's rule states that external openings posterior to the transverse anal line usually follow a curved course to an internal opening in the posterior midline. A straight radial tract to the nearest crypt applies to anterior openings near the anus. An anterior midline opening would be unusual for a posterior external opening. An opening above the anorectal ring suggests an extrasphincteric fistula, which is rare. The rule is a guide only and must be confirmed at examination under anaesthesia.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old man complains of severe constant deep rectal pain for 3 days, worse on defecation, with fever. External inspection of the perianal region is normal. Digital rectal examination is very painful and reveals a tender, fluctuant bulge in the left lateral wall of the anal canal. What is the most likely diagnosis?`,
      options: [
        `Acute anal fissure`,
        `Intersphincteric abscess`,
        `Proctalgia fugax`,
        `Thrombosed internal haemorrhoid`,
        `Perianal abscess`,
      ],
      correctAnswer: 1,
      explanation: `Severe deep anal pain with fever, normal external appearance and a tender bulge within the canal on DRE is typical of an intersphincteric abscess. It is drained into the anal canal by dividing the overlying internal sphincter. A perianal abscess is visible and palpable at the anal margin. An acute fissure is visible on parting the buttocks and has no fever. Proctalgia fugax lasts seconds to minutes with a normal examination. A thrombosed internal pile is visible and does not cause fever.`,
    },
    {
      id: 'q10',
      question: `A 24-year-old hirsute man has recurrent discharge from two midline pits in the natal cleft, 6 cm above the anus, with hairs protruding from one. DRE is normal and no tract runs towards the anus. The acute infection has settled. Which definitive operation carries the lowest recurrence risk among these options?`,
      options: [
        `Excision with primary midline closure`,
        `Fistulotomy towards the anus`,
        `Repeated incision and drainage when it flares`,
        `Excision with an off-midline closure such as a Karydakis or Limberg flap`,
        `Systemic antibiotics for 6 weeks`,
      ],
      correctAnswer: 3,
      explanation: `This is a chronic pilonidal sinus. Off-midline closure techniques, such as the Karydakis advancement flap or the rhomboid Limberg flap, flatten the cleft and keep the scar out of the midline, giving lower recurrence than midline closure, which has high rates of breakdown. Fistulotomy is for fistula-in-ano, and there is no anal connection here. Repeated drainage treats flares but not the sinus. Antibiotics cannot remove the hair and granulation tissue that sustain the disease.`,
    },
    {
      id: 'q11',
      question: `A 78-year-old woman with severe chronic obstructive pulmonary disease and heart failure has a 10 cm full-thickness rectal prolapse with concentric mucosal folds, which she now cannot keep reduced. Colonoscopy shows no other lesion. Which operation is most appropriate?`,
      options: [
        `Laparoscopic ventral mesh rectopexy`,
        `Perineal rectosigmoidectomy (Altemeier procedure) under spinal anaesthesia`,
        `Open resection rectopexy under general anaesthesia`,
        `Rubber band ligation of the prolapse`,
        `Injection sclerotherapy of the prolapse`,
      ],
      correctAnswer: 1,
      explanation: `A frail patient with a long full-thickness prolapse is best treated by a perineal operation that can be done under regional anaesthesia; the Altemeier procedure suits long prolapses. Abdominal operations, laparoscopic or open, have lower recurrence but require general anaesthesia and pneumoperitoneum, poorly tolerated with severe cardiorespiratory disease. Banding and sclerotherapy are treatments for haemorrhoids or minor mucosal prolapse and cannot control a 10 cm full-thickness prolapse.`,
    },
    {
      id: 'q12',
      question: `A 3-year-old boy has had repeated episodes of a red mass protruding from the anus at defecation for 2 months, reducing spontaneously. He has poor weight gain and recurrent chest infections. Examination shows a short mucosal prolapse with radial folds. Which additional investigation is most important?`,
      options: [
        `Barium enema`,
        `Anorectal manometry`,
        `Defecating proctography`,
        `Pelvic MRI`,
        `Sweat chloride test`,
      ],
      correctAnswer: 4,
      explanation: `Rectal prolapse in a young child with poor weight gain and recurrent chest infections should prompt testing for cystic fibrosis, for which the sweat chloride test is the standard investigation. Most childhood prolapses are mucosal and settle when the underlying cause, such as constipation, diarrhoea or worms, is treated. Barium enema, manometry, proctography and MRI are adult investigations of pelvic floor or colonic disease and do not identify the systemic cause suggested here.`,
    },
    {
      id: 'q13',
      question: `A house officer bands a second-degree internal haemorrhoid in clinic. The patient immediately complains of severe, sharp pain at the anus, far more than the expected dull ache. What is the most likely cause and correct action?`,
      options: [
        `The band has been placed at or below the dentate line and should be removed`,
        `Normal response to banding; reassure and send home`,
        `Pelvic sepsis; start antibiotics and admit`,
        `Secondary haemorrhage; arrange theatre`,
        `Acute fissure from the proctoscope; prescribe GTN`,
      ],
      correctAnswer: 0,
      explanation: `Immediate severe sharp pain after banding means the band has caught somatically innervated anoderm at or below the dentate line; it should be removed and reapplied higher. A dull ache is normal, but severe pain is not. Pelvic sepsis after banding presents days later with increasing pain, fever and urinary retention. Secondary haemorrhage occurs roughly 5–14 days later. A proctoscope-induced fissure is possible but would not explain such instant, severe pain after band application.`,
    },
    {
      id: 'q14',
      question: `On the evening after an open three-pile haemorrhoidectomy under spinal anaesthesia, a 46-year-old man has not passed urine for 9 hours and has suprapubic discomfort. He received 3 litres of intravenous fluid. What is the most likely diagnosis?`,
      options: [
        `Reactionary haemorrhage`,
        `Pelvic sepsis`,
        `Anal stenosis`,
        `Acute urinary retention`,
        `Faecal impaction`,
      ],
      correctAnswer: 3,
      explanation: `Urinary retention is the commonest early complication of anal surgery, favoured by spinal anaesthesia, pain, anal packing and generous intravenous fluids. Management is analgesia, encouragement to void and catheterisation if needed; fluid restriction helps prevent it. Reactionary haemorrhage presents with bleeding and tachycardia. Pelvic sepsis is a later event with fever. Anal stenosis develops over weeks to months. Faecal impaction occurs after several days without a bowel action, not on the first evening.`,
    },
    {
      id: 'q15',
      question: `A 29-year-old man has a painless, indurated anal ulcer in the right lateral position and recurrent perianal discharge. He reports 3 months of diarrhoea, weight loss and night sweats. Which is the most appropriate next step?`,
      options: [
        `Lateral internal sphincterotomy`,
        `Topical GTN ointment for 8 weeks`,
        `Examination under anaesthesia with biopsy and culture, and HIV testing with consent`,
        `Fistulotomy of any tract found`,
        `Excisional haemorrhoidectomy`,
      ],
      correctAnswer: 2,
      explanation: `A lateral, painless, indurated ulcer with discharge, diarrhoea, weight loss and night sweats is atypical and suggests Crohn disease, tuberculosis, HIV-related ulceration or carcinoma. EUA with biopsy (histology and acid-fast bacilli or GeneXpert), culture and HIV testing are needed before treatment. Sphincterotomy and GTN treat idiopathic fissures and would be inappropriate. Fistulotomy in Crohn disease or tuberculosis may cause non-healing wounds and incontinence. Haemorrhoidectomy addresses none of these findings.`,
    },
    {
      id: 'q16',
      question: `A 33-year-old woman at 34 weeks' gestation has painful bleeding at defecation from a posterior midline fissure. She is constipated. Which management is most appropriate now?`,
      options: [
        `Lateral internal sphincterotomy under spinal anaesthesia`,
        `Botulinum toxin injection into the internal sphincter`,
        `Bulk laxatives, stool softener, sitz baths and short-term topical anaesthetic, with review after delivery`,
        `Glyceryl trinitrate 0.4% ointment with sildenafil`,
        `Manual anal dilatation`,
      ],
      correctAnswer: 2,
      explanation: `Fissures in pregnancy are managed conservatively with stool softening, fibre, fluids, sitz baths and short-term topical anaesthetic; many heal, and surgery is deferred until after delivery. Sphincterotomy in late pregnancy risks complications and future obstetric sphincter injury compounds continence risk. Botulinum toxin has limited safety data in pregnancy. GTN is generally avoided in pregnancy, and combining it with a phosphodiesterase inhibitor such as sildenafil risks severe hypotension. Manual dilatation is obsolete.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old diabetic man had a perianal abscess drained 5 days ago. He now has spreading dusky discoloration of the scrotum and perineum, crepitus, severe pain, a heart rate of 124 per minute and blood pressure of 88/50 mmHg. What is the most important immediate step after starting resuscitation and intravenous broad-spectrum antibiotics?`,
      options: [
        `Urgent radical surgical debridement of all non-viable tissue`,
        `Change of dressings twice daily on the ward`,
        `CT scan and review in 24 hours`,
        `Hyperbaric oxygen therapy before any surgery`,
        `Primary closure of the drainage wound`,
      ],
      correctAnswer: 0,
      explanation: `Dusky skin, crepitus, pain out of proportion and septic shock after perianal sepsis in a diabetic patient indicate necrotising perineal infection (Fournier gangrene). After resuscitation and antibiotics, urgent radical debridement is life-saving, often repeated within 24–48 hours. Ward dressing changes and delayed imaging allow fatal spread. Hyperbaric oxygen, where available, is an adjunct and must never delay surgery. Closing the drainage wound would trap infection and worsen the condition.`,
    },
    {
      id: 'q18',
      question: `A 50-year-old man with third-degree circumferential haemorrhoids and large external components asks which operation gives the most durable long-term symptom control and lowest recurrence. Based on trial evidence, which is the best answer?`,
      options: [
        `Stapled haemorrhoidopexy`,
        `Doppler-guided haemorrhoidal artery ligation`,
        `Repeated injection sclerotherapy`,
        `Excisional (Milligan–Morgan or Ferguson) haemorrhoidectomy`,
        `Lord's manual anal dilatation`,
      ],
      correctAnswer: 3,
      explanation: `Excisional haemorrhoidectomy gives the most durable control and lowest recurrence, especially when external components are large. The eTHoS trial showed better symptom control and fewer recurrences with excisional surgery than with stapled haemorrhoidopexy, at the cost of more early pain. Artery ligation has higher recurrence and HubBLe found it no better than repeated banding. Sclerotherapy is for small first-degree and second-degree piles. Lord's dilatation causes incontinence and is obsolete.`,
    },
    {
      id: 'q19',
      question: `A 41-year-old man is found at EUA to have a fistula whose primary tract passes up the intersphincteric plane, loops over the puborectalis and descends through the levator ani to the ischioanal fossa and skin. How is this fistula classified by Parks?`,
      options: [
        `Intersphincteric`,
        `Trans-sphincteric`,
        `Extrasphincteric`,
        `Superficial`,
        `Suprasphincteric`,
      ],
      correctAnswer: 4,
      explanation: `A tract that rises in the intersphincteric plane, passes over puborectalis and then down through levator ani to the skin encircles the whole sphincter complex and is suprasphincteric. An intersphincteric tract stays between the sphincters. A trans-sphincteric tract crosses the external sphincter below puborectalis. An extrasphincteric tract runs from the rectum above the levators, outside the sphincters entirely, and often arises from pelvic disease. A superficial fistula does not cross sphincter muscle at all.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old man has painful bleeding at stool. Gentle inspection shows a typical posterior midline fissure but he is in great pain and resists examination. What is the most appropriate approach to further examination?`,
      options: [
        `Insist on proctoscopy to complete the examination today`,
        `Defer DRE and proctoscopy, treat the fissure, and complete examination at review or under anaesthesia if needed`,
        `Perform rigid sigmoidoscopy at the same visit to exclude proximal disease`,
        `Order pelvic MRI before any treatment`,
        `Arrange colonoscopy under no sedation the same day`,
      ],
      correctAnswer: 1,
      explanation: `When an acute typical fissure is visible and the patient is in severe pain, forcing a finger or instrument causes intense pain, sphincter spasm and loss of trust, and adds little. Treat first and complete the examination when pain has settled, or under anaesthesia if symptoms persist or red flags exist. Insisting on proctoscopy or sigmoidoscopy is unkind and unnecessary. MRI has no role in a typical fissure. Unsedated colonoscopy is unnecessary without red flags and would be poorly tolerated.`,
    },
    {
      id: 'q21',
      question: `A 36-year-old man living with HIV, not on antiretroviral therapy, has multiple soft cauliflower-like perianal lumps that itch and bleed. Which statement about his management is most appropriate?`,
      options: [
        `Apply topical imiquimod to the visible lesions and review in 3 months`,
        `Excise the visible lesions under anaesthesia without further assessment`,
        `Perform haemorrhoidectomy, as these are external haemorrhoids`,
        `Prescribe oral metronidazole for anal infection`,
        `Proctoscopy, screening for syphilis and other infections, antiretroviral therapy and histology`,
      ],
      correctAnswer: 4,
      explanation: `These are anal warts caused by human papillomavirus, which are more extensive and recurrent in HIV. Assessment includes proctoscopy for intra-anal disease, screening for other sexually transmitted infections (flat condylomata lata of syphilis can mimic warts), starting antiretroviral therapy and histology, because anal intraepithelial neoplasia is more common. Topical treatment or excision of the visible lesions alone misses intra-anal disease, syphilis and neoplasia. These are not haemorrhoids, and metronidazole has no effect on viral lesions.`,
    },
    {
      id: 'q22',
      question: `A 44-year-old man had a perianal abscess drained 3 months ago. The wound healed, but he now has a small opening beside the scar that intermittently discharges pus. What is the most likely explanation?`,
      options: [
        `Development of a fistula-in-ano from the original infected anal gland`,
        `A retained surgical swab`,
        `A pilonidal sinus`,
        `Normal wound healing`,
        `Hidradenitis suppurativa`,
      ],
      correctAnswer: 0,
      explanation: `Many patients develop a fistula-in-ano after drainage of a cryptoglandular abscess, because the infected gland at the dentate line continues to communicate with the drainage site. Persistent intermittent discharge from an opening near the healed scar is typical. A retained swab is possible but rare and would usually cause continuous discharge earlier. A pilonidal sinus lies in the natal cleft over the sacrum. Hidradenitis involves multiple areas of apocrine skin. Healed wounds do not discharge pus.`,
    },
    {
      id: 'q23',
      question: `A 65-year-old woman reports a lump protruding from the anus on straining, with mucus soiling. When she strains on a commode, a 6 cm circumferential mass appears with concentric rings and a palpable double thickness of bowel wall. What is the most likely diagnosis?`,
      options: [
        `Fourth-degree internal haemorrhoids`,
        `Full-thickness rectal prolapse`,
        `Mucosal rectal prolapse`,
        `Prolapsing rectal polyp`,
        `Hypertrophied anal papilla`,
      ],
      correctAnswer: 1,
      explanation: `Concentric circular folds and a palpable double layer of muscle in a long circumferential protrusion indicate full-thickness rectal prolapse. Mucosal prolapse is short, under about 4 cm, with radial folds and no muscle layer. Fourth-degree haemorrhoids appear as separate cushions divided by grooves, not a continuous ring. A prolapsing polyp is a discrete mass on a stalk. A hypertrophied papilla is a small fibrous projection at the dentate line, usually with a chronic fissure.`,
    },
    {
      id: 'q24',
      question: `A 23-year-old man has a 2-day history of a painful, tender, fluctuant swelling 3 cm to the left of the midline in the upper natal cleft, over the sacrum. DRE is normal. What is the most appropriate immediate management?`,
      options: [
        `Karydakis flap reconstruction as an emergency`,
        `Oral antibiotics and review in a week`,
        `Incision and drainage through an off-midline incision, with definitive surgery later if a sinus persists`,
        `Fistulotomy with a probe passed into the anal canal`,
        `Excision with primary midline closure`,
      ],
      correctAnswer: 2,
      explanation: `This is an acute pilonidal abscess. Drainage through an incision placed lateral to the midline relieves pain quickly and heals better than a midline wound; definitive surgery for the underlying sinus is deferred until inflammation settles. Flap reconstruction in acutely infected tissue risks failure. Antibiotics alone delay drainage of established pus. Fistulotomy is for fistula-in-ano, and the normal DRE and sacral site argue against anal origin. Midline closure carries high breakdown and recurrence rates.`,
    },
    {
      id: 'q25',
      question: `A 70-year-old woman with a long-standing full-thickness rectal prolapse presents with a 12-hour history of an irreducible, oedematous but pink prolapse. She is haemodynamically stable. What is the best initial management?`,
      options: [
        `Emergency abdominal resection rectopexy`,
        `Immediate perineal rectosigmoidectomy`,
        `Forceful manual reduction without analgesia`,
        `Sedation and analgesia, topical granulated sugar to reduce oedema, then gentle sustained manual reduction and elective repair`,
        `Diverting colostomy`,
      ],
      correctAnswer: 3,
      explanation: `An incarcerated but viable prolapse can usually be reduced after sedation and analgesia; sprinkling granulated sugar on the oedematous mucosa draws out fluid osmotically and eases gentle reduction. Elective repair follows when the patient is optimised. Emergency perineal rectosigmoidectomy is reserved for gangrenous or truly irreducible prolapse. Emergency abdominal surgery is unnecessary for viable tissue. Forceful reduction without analgesia is painful and traumatic. A colostomy does not treat the prolapse.`,
    },
  ],
};

export default article;
