import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Anorectal Disorders: Diagnosis and Management of Benign Anorectal Disease`,

  overview: `Anorectal complaints fill a large part of every general surgical outpatient clinic. Bleeding per rectum, a painful bottom, a lump at the anus, discharge, itching and "something coming down" are among the commonest reasons adults consult a surgeon, and almost every patient arrives having already self-diagnosed "piles". In Nigeria the problem is compounded by embarrassment, by long periods of treatment with herbal enemas, pharmacy suppositories and traditional practitioners, and by the fact that the same symptoms are produced by rectal and anal cancer, tuberculosis, HIV-related disease and sexually transmitted infections. The surgeon's first duty is therefore diagnostic: to take a focused history, to examine the patient properly with inspection, digital rectal examination and proctoscopy, and to decide who needs endoscopy of the whole colon.

The benign anorectal disorders covered in this lecture are haemorrhoids, anal fissure, anorectal abscess, fistula-in-ano, pilonidal disease and rectal prolapse, together with the commoner perianal conditions that mimic them, such as pruritus ani, anal warts, perianal haematoma and hidradenitis. They share a common foundation: the anatomy of the anal canal, the sphincter complex and the perianal spaces. A surgeon who understands where the dentate line lies, how the internal and external sphincters differ, and how pus spreads through the intersphincteric, ischioanal and supralevator spaces can predict symptoms, choose the right operation and, above all, avoid the complication patients fear most, which is faecal incontinence.

The lecture follows the order in which the subject is examined and practised. It begins with definitions and epidemiology, then reviews the surgical anatomy and the physiology of continence, and sets out a structured approach to the patient with anorectal symptoms, including the red flags for malignancy and the investigations that answer specific questions. Each condition is then treated in turn: pathophysiology, classification, clinical features, conservative, office and operative management, and complications. The final sections deal with perioperative care and complications of anorectal surgery, special groups (children, pregnancy, the elderly and people living with HIV) and practice in resource-limited settings such as ours. Throughout, the emphasis is on judgement: which patient can be treated in the clinic, which needs examination under anaesthesia, and which operation preserves continence.`,

  learningObjectives: [
    `Describe the surgical anatomy of the anal canal, the internal and external sphincters, the dentate line and the perianal and perirectal spaces, and relate them to the symptoms and spread of anorectal disease`,
    `Take a focused anorectal history, perform inspection, digital rectal examination and proctoscopy, and identify the red-flag features that demand colonoscopy or biopsy to exclude malignancy`,
    `Classify internal haemorrhoids by the Goligher system and select conservative, office (rubber band ligation, sclerotherapy) or operative treatment appropriate to the grade and symptoms`,
    `Diagnose acute and chronic anal fissure, explain the role of internal sphincter hypertonia, and plan stepwise management from medical sphincterotomy to lateral internal sphincterotomy`,
    `Classify anorectal abscess and fistula-in-ano (Parks classification), apply Goodsall's rule, and choose between fistulotomy, seton, ligation of the intersphincteric fistula tract and advancement flap according to the sphincter involved`,
    `Recognise and manage pilonidal disease and full-thickness rectal prolapse, including the choice between perineal and abdominal operations`,
    `Anticipate, prevent and manage the complications of anorectal surgery, including urinary retention, haemorrhage, anal stenosis and incontinence`,
    `Adapt the management of anorectal disorders to children, pregnant women, the elderly, people living with HIV and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `The term anorectal disorders covers diseases of the anal canal, the perianal skin and the lower rectum. This lecture is concerned with the benign conditions that are managed by general and colorectal surgeons; anal and rectal cancer are discussed only as differential diagnoses that must never be missed.

| Condition | Definition |
|---|---|
| Haemorrhoids | Symptomatic enlargement and distal displacement of the normal anal vascular cushions |
| Anal fissure | A longitudinal split in the anoderm of the distal anal canal, below the dentate line |
| Anorectal abscess | A collection of pus in one of the perianal or perirectal spaces, usually from an infected anal gland |
| Fistula-in-ano | An abnormal track lined by granulation tissue connecting the anal canal (internal opening) with the perianal skin (external opening) |
| Pilonidal disease | A chronic inflammatory condition of the natal cleft caused by hair penetrating the skin, with sinus and abscess formation |
| Rectal prolapse | Circumferential, full-thickness protrusion of the rectal wall through the anus (procidentia) |
| Mucosal prolapse | Protrusion of rectal mucosa only, usually with radial folds and less than 3–4 cm |

These conditions are common at every age. Haemorrhoidal symptoms are reported by a large proportion of adults at some point in life, and the peak prevalence is in middle age. Anal fissure affects young and middle-aged adults of both sexes and is the commonest cause of severe anal pain in infants. Anorectal abscess and fistula are more common in men, with a peak in the third to fifth decades. Pilonidal disease is a disease of hairy young adults, more common in men, and in published series it is reported less often in people of African descent than in people of Mediterranean, Middle Eastern or European origin. Full-thickness rectal prolapse has two peaks: young children, and elderly women, in whom it is several times more common than in men.`,
      subsections: [
        {
          title: `The Nigerian and West African picture`,
          content: `Population-based data on anorectal disease in Nigeria are not available, and our knowledge comes from hospital series from teaching hospitals across the country. These series consistently report haemorrhoids as the commonest anorectal diagnosis in surgical outpatient clinics, followed by anal fissure, anorectal abscess and fistula-in-ano. Several features recur in these reports and in our own practice in Enugu:

- Late presentation, often after months or years of self-treatment with herbal preparations, enemas and pharmacy suppositories.
- A strong belief that all anal symptoms are "piles" (often called "jedi-jedi" in south-western Nigeria), so that fissures, fistulas, prolapse and cancers are all presented under this label.
- Rectal and anal cancers presenting late in relatively young adults after being treated as haemorrhoids.
- Tuberculous and HIV-related perianal disease, which must be considered in atypical, recurrent or multiple fistulas and in lateral or non-healing fissures.
- Rectal prolapse in children associated with diarrhoeal disease, malnutrition and intestinal parasites, and in the elderly associated with chronic straining.

The practical lesson is that the label the patient brings is not a diagnosis. Every patient must be examined.`,
        },
        {
          title: `Why the anorectum matters to the surgeon`,
          content: `Benign anorectal surgery is often delegated to the most junior surgeon on the list, yet its complications are among the most life-changing in surgery. A careless fistulotomy that divides too much external sphincter, a four-quadrant haemorrhoidectomy that removes all the anoderm, or an unnecessary sphincter stretch can leave a young person incontinent or with a stenosed anus for life. Conversely, a missed carcinoma treated with banding for a year is an avoidable death. Good anorectal practice is about precise diagnosis and respect for the sphincters.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Anorectum`,
      content: `The rectum begins at the level of the third sacral vertebra, where the taeniae coli splay out, and ends at the anorectal junction, where it passes through the pelvic floor. The anal canal is about 3–4 cm long in adults. Surgeons distinguish the anatomical anal canal (dentate line to anal verge) from the surgical anal canal (anorectal ring to anal verge), and it is the surgical canal, which includes the whole length of the sphincter complex, that matters in operative decisions.`,
      subsections: [
        {
          title: `The dentate line and the anal lining`,
          content: `The dentate (pectinate) line lies about 2 cm from the anal verge and marks the site of the embryological junction between endoderm and ectoderm. It is formed by the anal valves, small folds that join the lower ends of the 8–12 longitudinal anal columns (of Morgagni). Behind each valve is an anal crypt, into which the ducts of the anal glands open. The glands pass through the internal sphincter in many people and end in the intersphincteric space, which is why infection of a gland causes an intersphincteric abscess that can then spread in several directions.

| Feature | Above the dentate line | Below the dentate line |
|---|---|---|
| Embryology | Endoderm (hindgut) | Ectoderm (proctodeum) |
| Epithelium | Columnar, then transitional zone | Modified squamous anoderm, then skin |
| Arterial supply | Superior rectal artery | Inferior rectal artery |
| Venous drainage | Superior rectal vein to portal system | Inferior rectal vein to systemic system |
| Lymphatic drainage | Inferior mesenteric and internal iliac nodes | Superficial inguinal nodes |
| Nerve supply | Autonomic, insensitive to cutting and pinching | Somatic (inferior rectal branch of pudendal nerve), exquisitely sensitive |
| Clinical consequence | Internal haemorrhoids are painless; banding is tolerated | External haemorrhoids, fissures and thromboses are painful |

This table explains a great deal of clinical surgery. A band placed below the dentate line causes immediate severe pain and must be removed. Anal margin tumours spread to the groin nodes, so the inguinal regions must be examined in every patient with an anal lesion.`,
        },
        {
          title: `The sphincter complex`,
          content: `The internal anal sphincter is the thickened, distal continuation of the circular smooth muscle of the rectum. It is involuntary, supplied by autonomic nerves, and in a state of continuous tonic contraction. It provides about 70–85% of the resting anal pressure. It is the muscle that is hypertonic in anal fissure and the muscle divided in lateral internal sphincterotomy. At operation it is pale white and its fibres run circumferentially.

The external anal sphincter is striated, voluntary muscle supplied by the inferior rectal branch of the pudendal nerve (S2–S4). It surrounds the internal sphincter and extends below it, and is often described in subcutaneous, superficial and deep parts, though these are not cleanly separable at operation. It is responsible for the squeeze pressure and for voluntary deferral of defecation. Above, it blends with the puborectalis, part of the levator ani, which forms a sling around the anorectal junction and maintains the anorectal angle. The upper border of the sphincter complex, palpable on digital examination as a firm ring, is the anorectal ring. Division of the anorectal ring causes incontinence.

The intersphincteric groove, palpable between the lower edge of the internal sphincter and the subcutaneous external sphincter, is the surgical plane used for sphincterotomy and for the intersphincteric approach to fistulas. The anterior external sphincter in women is short, and part of the perineal body, and it is frequently damaged by obstetric injury. Any anterior fistula or sphincterotomy in a woman is therefore higher risk for incontinence.`,
        },
        {
          title: `The perianal and perirectal spaces`,
          content: `Knowledge of the potential spaces around the anorectum allows the surgeon to predict where pus will collect and spread.

- The perianal space surrounds the anal verge and is continuous with the intersphincteric space; it contains the external haemorrhoidal plexus and the subcutaneous sphincter.
- The intersphincteric space lies between the internal and external sphincters and continues upwards into the wall of the rectum.
- The ischioanal (ischiorectal) fossa is a large pyramidal fat-filled space lateral to the external sphincter and below the levators. The two fossae communicate behind the anal canal through the deep postanal space, which is why a posterior midline infection can spread to both sides as a horseshoe abscess.
- The supralevator space lies above the levator ani, between the pelvic peritoneum and the levators, on either side of the rectum.
- The submucous space lies between the internal sphincter and the mucosa, above the dentate line.`,
        },
        {
          title: `Blood supply and the anal cushions`,
          content: `The arterial supply is from the superior rectal artery (the terminal branch of the inferior mesenteric artery), the middle rectal arteries (from the internal iliac) and the inferior rectal arteries (from the internal pudendal). The submucosa of the upper anal canal contains three main vascular cushions, classically in the left lateral, right anterior and right posterior positions (3, 7 and 11 o'clock with the patient in lithotomy). They are composed of blood vessels, smooth muscle (Treitz's muscle) and elastic connective tissue. These cushions are normal structures that seal the anal canal and contribute perhaps 15–20% of resting continence. Haemorrhoids are these cushions when they become enlarged, congested and displaced downwards.

The posterior midline of the anoderm is relatively poorly perfused, because the terminal branches of the inferior rectal arteries reach it after passing through the internal sphincter. When the sphincter is hypertonic, perfusion falls further. This is the anatomical basis for the posterior location of most fissures.`,
        },
        {
          title: `Physiology of continence and defecation`,
          content: `Continence depends on several mechanisms acting together: the resting tone of the internal sphincter, the voluntary squeeze of the external sphincter and puborectalis, the anorectal angle, the anal cushions, intact rectal sensation, an adequate and compliant rectal reservoir, and stool of normal consistency. The rectoanal inhibitory reflex relaxes the internal sphincter when the rectum distends, allowing the sensitive transitional zone to sample the contents (sampling reflex) so that the person can distinguish gas, liquid and solid. Defecation requires relaxation of the puborectalis and external sphincter, straightening of the anorectal angle and a rise in intra-abdominal pressure.

Because continence has many components, damage to one is often compensated, and incontinence after surgery frequently appears only when a second insult occurs, for example childbirth, ageing or diarrhoea. This is why sphincter division that seems harmless in a young man may cause incontinence decades later.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Patient with Anorectal Symptoms`,
      content: `A structured approach prevents the two classic errors: treating a carcinoma as haemorrhoids, and operating on the wrong condition. The assessment has four parts: history, examination, proctoscopy or sigmoidoscopy, and selective further investigation.`,
      subsections: [
        {
          title: `Focused history`,
          content: `Ask specifically about each of the following:

- Bleeding: colour, relation to stool (on the paper, dripping into the pan, or mixed with the stool), amount, and associated mucus. Bright red blood on the paper or dripping after defecation suggests an anal source; dark blood mixed with stool suggests a more proximal source.
- Pain: onset, character and timing. Severe, tearing pain during and after defecation lasting minutes to hours suggests fissure. Constant throbbing pain with fever suggests abscess. Sudden painful lump suggests thrombosed external haemorrhoid (perianal haematoma). Uncomplicated internal haemorrhoids are painless.
- Lump or prolapse: whether it appears on straining, reduces spontaneously, needs manual reduction, or stays out.
- Discharge and soiling: purulent discharge from a point near the anus suggests fistula; mucus suggests prolapse or a villous lesion.
- Bowel habit: constipation, straining, diarrhoea, change in habit, tenesmus and incomplete evacuation.
- Continence: to flatus, liquid and solid; urgency; use of pads. Always record continence before any anorectal operation.
- Systemic features: weight loss, anaemia, fever, night sweats and cough (tuberculosis), and features of inflammatory bowel disease.
- Background: obstetric history, previous anal surgery, HIV status, receptive anal intercourse, diabetes, anticoagulants, liver disease and family history of colorectal cancer.`,
        },
        {
          title: `Examination technique`,
          content: `Explain the examination, offer a chaperone and obtain consent. The left lateral (Sims) position with knees drawn up is standard in our clinics; the prone jack-knife position is used in theatre in many centres, and lithotomy is also common.

1. Inspection: part the buttocks gently and look for skin tags, external haemorrhoids, thrombosis, the distal end of a fissure or sentinel tag, external openings of fistulas, scars, excoriation, warts, ulcers and masses. Ask the patient to strain to demonstrate prolapse; full-thickness prolapse may only be seen with the patient squatting or sitting on a commode.
2. Palpation of the perianal skin for induration, tenderness and fluctuance, and for a cord-like track running from an external opening.
3. Digital rectal examination with a well-lubricated finger: assess resting tone and squeeze, palpate the anorectal ring, feel for masses, indurated tracks and internal openings, and in men assess the prostate. Look at the glove for blood, mucus and stool colour.
4. Proctoscopy: inspect the anal canal and lower rectum while withdrawing the instrument, with the patient straining gently, to see internal haemorrhoids and their grade, papillae, internal openings and mucosal lesions.
5. Rigid or flexible sigmoidoscopy: to examine the rectum and distal colon.
6. Examine the inguinal lymph nodes and the abdomen.

In a patient with a typical acute fissure, digital examination and proctoscopy are often too painful. The diagnosis can be made by gentle parting of the buttocks, and full examination deferred until the fissure has been treated or performed under anaesthesia.`,
        },
        {
          title: `Red flags for colorectal and anal cancer`,
          content: `The following features demand full colonic evaluation (colonoscopy, or CT colonography where colonoscopy is unavailable) and biopsy of any suspicious lesion, whatever the anal findings:

- Age 40–50 years or older with new rectal bleeding (the threshold varies between guidelines; cancers in younger Nigerians are well recognised, so a low threshold is wise).
- Change in bowel habit, especially to looser stools or alternating habit, for more than a few weeks.
- Blood mixed with stool, dark blood or clots.
- Iron deficiency anaemia or weight loss.
- A palpable rectal or abdominal mass.
- Family history of colorectal cancer or a known polyposis syndrome.
- Symptoms persisting despite adequate treatment of an apparent benign cause.
- An indurated, ulcerated, fixed or irregular anal lesion, or palpable groin nodes.

The presence of haemorrhoids does not explain bleeding in a patient with red flags. Haemorrhoids are so common that they coexist with carcinoma frequently.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Main question answered | Comment |
|---|---|---|
| Full blood count | Is there anaemia? | Iron deficiency should not be attributed to haemorrhoids until the colon is examined |
| Colonoscopy | Is there a proximal cause of bleeding? | Indicated for red flags; also in Crohn's disease |
| Examination under anaesthesia (EUA) | What is the exact anatomy? | The definitive assessment for complex fistula, painful anus and suspected malignancy, with biopsy |
| Endoanal ultrasound | Is the sphincter intact? Where is the fistula? | Shows sphincter defects; hydrogen peroxide enhancement improves fistula mapping |
| Pelvic MRI | Where are the tracks, extensions and abscesses? | The best test for complex, recurrent and Crohn's fistulas |
| Anorectal manometry | What are resting and squeeze pressures? | For incontinence, before sphincterotomy in high-risk patients, and in constipation |
| Defecating proctography | Is there intussusception, rectocele or prolapse? | For obstructed defecation and occult prolapse |
| Biopsy and histology | Is this tuberculosis, Crohn's, cancer or a sexually transmitted infection? | Send granulation tissue from atypical fistulas for histology and for mycobacterial culture or GeneXpert |
| HIV serology, VDRL and swabs | Is there an underlying infection? | In atypical ulcers, multiple fistulas and recurrent abscesses |
| Blood glucose | Is the patient diabetic? | Essential in perianal abscess, especially recurrent or necrotising infection |`,
        },
      ],
    },
    {
      title: `Haemorrhoids`,
      content: `Haemorrhoids are the commonest anorectal complaint. The vascular cushions are normal anatomy, so the term "haemorrhoids" should strictly be reserved for symptomatic cushions. Treatment is directed at symptoms, not at appearances: asymptomatic cushions seen at proctoscopy do not need treatment.`,
      subsections: [
        {
          title: `Pathophysiology`,
          content: `The sliding anal cushion theory, developed by Thomson in the 1970s, is now widely accepted. Repeated straining, hard stool and prolonged sitting on the toilet cause the supporting connective tissue and Treitz's muscle to stretch and fragment, so the cushions slide downwards and become congested. The congested, prolapsing cushions bleed from their thin overlying mucosa. Raised resting anal pressure has been demonstrated in some patients. Contributing factors include a low-fibre diet, constipation, pregnancy, prolonged straining, ageing of connective tissue and possibly heredity.

Haemorrhoids are not varicose veins and are not caused by portal hypertension. Anorectal varices in portal hypertension are a distinct condition and are not treated by haemorrhoidectomy.`,
        },
        {
          title: `Classification`,
          content: `Haemorrhoids are classified as internal (above the dentate line, covered by mucosa), external (below the dentate line, covered by anoderm) or mixed (interoexternal). Internal haemorrhoids are graded by the degree of prolapse (Goligher classification):

| Grade | Description | Usual treatment |
|---|---|---|
| I | Bleed but do not prolapse | Dietary fibre, fluids, toilet habits; rubber band ligation or sclerotherapy if bleeding persists |
| II | Prolapse on straining, reduce spontaneously | Conservative measures plus rubber band ligation (first-line office treatment) |
| III | Prolapse on straining, require manual reduction | Banding for some; haemorrhoidal artery ligation, stapled haemorrhoidopexy or excisional haemorrhoidectomy |
| IV | Permanently prolapsed, cannot be reduced | Excisional haemorrhoidectomy (acute thrombosed prolapse may be treated conservatively first or operated on) |

The Goligher grade guides but does not dictate treatment. Symptom severity, the size of the external component and the patient's preference matter equally, and many patients with large external components are not helped by banding.`,
        },
        {
          title: `Clinical features and differential diagnosis`,
          content: `The cardinal symptom is painless, bright red bleeding at the end of defecation, on the paper or dripping into the pan. Other symptoms include prolapse, mucus discharge, soiling, pruritus and a sense of incomplete evacuation. Pain is not a feature of uncomplicated internal haemorrhoids, and a patient presenting with "painful piles" usually has a fissure, a thrombosed external haemorrhoid, an abscess or a thrombosed, strangulated prolapse.

| Diagnosis | Distinguishing features |
|---|---|
| Internal haemorrhoids | Painless bleeding, reducible prolapse, cushions at 3, 7 and 11 o'clock on proctoscopy |
| Anal fissure | Severe pain on defecation, small amount of blood, posterior midline split |
| Perianal haematoma | Sudden painful blue lump at the anal margin |
| Mucosal or full-thickness rectal prolapse | Radial folds (mucosal) or concentric rings (full-thickness), mucus, incontinence |
| Hypertrophied anal papilla or fibroepithelial polyp | Firm, pale, non-bleeding, arises at the dentate line |
| Rectal polyp or carcinoma | Blood mixed with stool, change in habit, mass on examination or sigmoidoscopy |
| Anal carcinoma | Indurated ulcer or mass, pain, bleeding, groin nodes |
| Condylomata acuminata | Warty lesions, often multiple, associated with HPV and HIV |`,
        },
        {
          title: `Conservative and medical treatment`,
          content: `Conservative treatment is the basis of all management and is sufficient for many patients with grade I and II haemorrhoids:

- Increase dietary fibre (fruits, vegetables, whole grains, beans; traditional Nigerian diets are often adequate until urbanisation changes them) or prescribe a bulk-forming agent such as ispaghula husk, with adequate fluid intake. Fibre supplementation reduces bleeding and the risk of persisting symptoms.
- Toilet habits: avoid straining and prolonged sitting on the toilet, including reading or using a phone on the toilet.
- Treat diarrhoea or constipation.
- Topical preparations containing local anaesthetic, astringents or steroids relieve symptoms briefly but do not alter the disease; prolonged steroid use thins the perianal skin.
- Oral flavonoids (micronised purified flavonoid fraction) are widely used in Europe, Asia and Nigeria and meta-analyses suggest some benefit for bleeding, though the evidence is of limited quality and guidelines differ in their endorsement.`,
        },
        {
          title: `Office procedures`,
          content: `Office procedures are performed through a proctoscope without anaesthesia, because they are applied above the dentate line.

**Rubber band ligation** is the most effective office treatment for grade I–III haemorrhoids. A band is applied with a suction or forceps applicator to the redundant mucosa at the apex of the haemorrhoid, at least 1 cm above the dentate line. The banded tissue necroses and sloughs in about 5–7 days, leaving a scar that fixes the mucosa. One to three haemorrhoids can be banded per session, and sessions are repeated at intervals of about 4–6 weeks. Complications include pain (if the band is too low, remove it), vasovagal reaction, bleeding when the slough separates (usually at 7–10 days, occasionally severe), urinary retention, thrombosis of external haemorrhoids, and rarely pelvic sepsis. Pelvic sepsis presents with increasing pain, fever and urinary retention after banding and is a surgical emergency requiring examination under anaesthesia, broad-spectrum intravenous antibiotics and debridement. Banding should be used with caution in patients on anticoagulants or antiplatelet agents and in immunocompromised patients.

**Injection sclerotherapy** injects 3–5 mL of 5% phenol in almond oil (or another sclerosant) into the submucosa at the base of each haemorrhoid above the dentate line. It is useful for bleeding grade I and II haemorrhoids, especially in patients on anticoagulants. Injection too deep can cause prostatitis, urethral injury, abscess or necrosis; injection into the mucosa produces a white bleb and sloughing.

**Infrared coagulation** and bipolar diathermy coagulate the submucosa and are effective for small bleeding haemorrhoids, with less pain but more need for repeat treatment than banding.`,
        },
        {
          title: `Operative treatment`,
          content: `Indications for surgery include failure of office treatment, grade III–IV haemorrhoids with symptoms, large external components, mixed haemorrhoids with skin tags, and complicated haemorrhoids (strangulation, gangrene).

**Excisional haemorrhoidectomy** is the most effective treatment with the lowest recurrence rate, but the most painful. In the Milligan–Morgan (open) operation each haemorrhoid is grasped, a V-shaped incision is made in the perianal skin, the haemorrhoid is dissected off the internal sphincter up to its pedicle, and the pedicle is transfixed and ligated. Skin bridges of at least 1 cm between wounds, and preserving mucosal bridges, are essential to prevent stenosis. In the Ferguson (closed) operation the wounds are closed with absorbable sutures. Energy devices can be used for dissection. No more than three primary haemorrhoids should be excised.

**Stapled haemorrhoidopexy (procedure for prolapse and haemorrhoids, PPH)** excises a circumferential band of mucosa and submucosa above the haemorrhoids with a circular stapler, lifting the cushions back into the canal and interrupting their blood supply. It is less painful in the short term but has higher recurrence than excisional surgery, and rare serious complications (rectovaginal fistula, staple-line bleeding, pelvic sepsis, persistent pain and urgency). The purse-string must be placed about 4 cm above the dentate line (in the submucosa, not through the muscle wall), and in women the posterior vaginal wall must be checked before firing.

**Doppler-guided haemorrhoidal artery ligation (HAL)** with or without mucopexy (recto-anal repair) ligates the terminal branches of the superior rectal artery located with a Doppler probe. It is less painful, but recurrence is higher than after excision.

Two large United Kingdom trials frame current choices: HubBLe found that haemorrhoidal artery ligation was not more effective than repeat rubber band ligation for grade II–III disease, and eTHoS found that excisional haemorrhoidectomy gave better quality of life and fewer recurrences than stapled haemorrhoidopexy.`,
        },
        {
          title: `Complicated haemorrhoids`,
          content: `**Thrombosed external haemorrhoid (perianal haematoma)** presents as a sudden, painful, tense blue swelling at the anal margin. If seen within about 72 hours, when pain is severe, excision of the thrombosed haemorrhoid under local anaesthetic gives faster relief and less recurrence than simple incision and evacuation. After this, pain is subsiding and conservative treatment (analgesia, stool softeners, warm sitz baths) is appropriate as the clot resolves over 1–2 weeks, often leaving a skin tag.

**Prolapsed, thrombosed, strangulated internal haemorrhoids** present with an irreducible, oedematous, painful mass, sometimes with ulceration or gangrene. Management is with bed rest, analgesia, stool softeners, cold or warm compresses, elevation of the foot of the bed, and topical applications; many surgeons now perform emergency excisional haemorrhoidectomy, which is safe in experienced hands. Forcible manual reduction under anaesthesia is not recommended. Necrosis, sepsis or urinary retention mandates surgery.

**Severe bleeding** causing anaemia is uncommon and should prompt a search for another cause and for a coagulopathy or portal hypertension.`,
        },
      ],
    },
    {
      title: `Anal Fissure`,
      content: `An anal fissure is a tear in the anoderm of the distal anal canal, extending from just below the dentate line to the anal verge. It is the commonest cause of acute anal pain in young adults and infants.`,
      subsections: [
        {
          title: `Pathophysiology and location`,
          content: `A fissure begins with trauma from a hard stool (or occasionally diarrhoea). In most patients the internal sphincter is hypertonic, with raised resting anal pressure. Spasm reduces blood flow to the posterior midline anoderm, which is already the least well-perfused part of the canal, and the fissure becomes an ischaemic ulcer that cannot heal. Pain causes further spasm, fear of defecation leads to constipation and harder stools, and the cycle continues.

About 90% of fissures are in the posterior midline. About 10% are anterior, and anterior fissures are relatively more common in women, especially after childbirth, where sphincter tone may be normal or low. Fissures in a lateral position, multiple fissures, and fissures that are painless, large, deep or non-healing are atypical and suggest a secondary cause: Crohn's disease, tuberculosis, HIV, syphilis, herpes, leukaemia, or anal carcinoma. These require examination under anaesthesia with biopsy.`,
        },
        {
          title: `Acute and chronic fissure`,
          content: `| Feature | Acute fissure | Chronic fissure |
|---|---|---|
| Duration | Less than about 6 weeks | More than about 6–8 weeks |
| Appearance | Superficial linear split, clean edges | Deep ulcer with exposed transverse fibres of internal sphincter, indurated rolled edges |
| Associated features | None | Sentinel skin tag at the distal end, hypertrophied anal papilla at the proximal end |
| Healing with conservative treatment | Common | Uncommon without sphincter relaxation |

The sentinel tag, the fissure and the hypertrophied papilla together form the classical triad of a chronic fissure. The sentinel tag is often mistaken by patients and doctors for a "pile".`,
        },
        {
          title: `Clinical features`,
          content: `The typical patient describes severe, sharp, tearing or burning pain during defecation, which may persist as a deep ache for minutes to hours afterwards. There is often a small amount of bright red blood on the paper. The patient fears opening the bowels and becomes constipated. In children, fissures cause crying on defecation, stool withholding and blood streaks on the stool.

The diagnosis is clinical. Gentle parting of the buttocks usually reveals the distal end of the fissure or the sentinel tag. Digital examination and proctoscopy are usually too painful and are not necessary to make the diagnosis, though sigmoidoscopy is needed later in older patients or those with red flags.`,
        },
        {
          title: `Stepwise management`,
          content: `1. First-line measures for all fissures: dietary fibre or a bulk-forming agent, adequate fluids, a stool softener if needed, warm sitz baths, and topical lidocaine for pain. Many acute fissures heal with these measures alone.
2. Pharmacological (chemical) sphincterotomy for chronic fissures, and for acute fissures that do not settle:
- Glyceryl trinitrate (GTN) 0.2–0.4% ointment applied to the anal margin two or three times daily for 6–8 weeks. It is a nitric oxide donor that relaxes the internal sphincter. Headache is common and is the main reason for stopping treatment. Healing rates are moderate, and recurrence after stopping is common.
- Calcium channel blocker ointment (diltiazem 2%, or nifedipine 0.2–0.3%) applied twice daily for 6–8 weeks. Healing rates are similar to GTN, with fewer headaches; many guidelines now prefer it as first choice where available.
3. Botulinum toxin injection into the internal sphincter produces a reversible chemical sphincterotomy lasting about 2–3 months. Doses and injection sites vary widely in published studies, and guidelines do not agree on a standard dose. Temporary incontinence of flatus occurs in a minority.
4. Lateral internal sphincterotomy (LIS) is the surgical gold standard for chronic fissure that fails medical treatment, with healing rates of about 90–95%. Under anaesthesia, the internal sphincter is divided in the lateral position, for a length equal to that of the fissure or to the dentate line, whichever is shorter, by open or closed (subcutaneous) technique. The fissure itself is not excised, though a large sentinel tag or papilla may be removed. The principal risk is incontinence, mostly minor and to flatus, reported in a wide range of rates across studies.
5. Anal advancement flap (fissurectomy with a V-Y or house advancement flap) is used for fissures with normal or low sphincter tone, including postpartum anterior fissures, and for recurrent fissures after sphincterotomy, to avoid further sphincter division.

Manual anal dilatation (Lord's stretch) causes uncontrolled sphincter disruption and unacceptable rates of incontinence and should not be performed. Sphincterotomy should be avoided or approached with great caution in women with previous obstetric injury, in patients with existing incontinence or diarrhoea, and in Crohn's disease.`,
        },
      ],
    },
    {
      title: `Anorectal Abscess`,
      content: `Most anorectal abscesses arise from infection of an anal gland at the dentate line (the cryptoglandular theory). Infection begins in the intersphincteric space and spreads downwards, laterally across the external sphincter, or upwards. Less common causes include Crohn's disease, tuberculosis, malignancy, trauma, foreign bodies, hidradenitis suppurativa, and infection in immunocompromised patients (HIV, diabetes, neutropenia). An abscess is the acute phase, and a fistula the chronic phase, of the same disease process.`,
      subsections: [
        {
          title: `Classification by anatomical space`,
          content: `| Type | Approximate frequency | Clinical features |
|---|---|---|
| Perianal | Most common (over half) | Tender, red, fluctuant swelling at the anal margin |
| Ischioanal (ischiorectal) | Common (about a quarter) | Diffuse, brawny, tender swelling of the buttock, fever; fluctuance appears late |
| Intersphincteric | Uncommon | Severe pain with little external sign; tender bulge felt on digital examination |
| Supralevator | Rare | Pelvic or rectal pain, fever, urinary symptoms; tender mass above the anorectal ring; may come from pelvic disease |
| Horseshoe | Uncommon | Spread from the deep postanal space to one or both ischioanal fossae |

A supralevator abscess may arise from upward spread of an intersphincteric abscess, from upward spread of an ischioanal abscess, or from pelvic disease (diverticulitis, appendicitis, Crohn's). The source determines the route of drainage: an abscess from intersphincteric spread is drained into the rectum, one from ischioanal spread through the ischioanal fossa, and one from pelvic disease is managed by treating the pelvic source. Draining by the wrong route can create an iatrogenic extrasphincteric fistula.`,
        },
        {
          title: `Clinical features and investigation`,
          content: `The usual presentation is with progressive, constant, throbbing perianal pain that is worse on sitting and walking, with fever and malaise. Examination shows a tender, erythematous swelling, which may or may not be fluctuant. Deep abscesses have few external signs, and severe pain with fever and a normal-looking perineum should raise suspicion of an intersphincteric or supralevator abscess.

Most abscesses are diagnosed clinically. Imaging (MRI, endoanal ultrasound or CT) is reserved for suspected deep or recurrent abscesses and for Crohn's disease. Always check blood glucose: undiagnosed diabetes is a common association, and diabetes predisposes to necrotising infection.`,
        },
        {
          title: `Management`,
          content: `The treatment of an anorectal abscess is prompt surgical drainage. Antibiotics alone are not adequate treatment, and waiting for fluctuance allows the pus to spread and destroy tissue.

1. Drainage is performed under anaesthesia in our setting for most patients, though small superficial abscesses may be drained under local anaesthetic.
2. For perianal and ischioanal abscesses, make a cruciate or elliptical incision over the point of maximal fluctuance, as close to the anal verge as possible (to keep any subsequent fistula short), break down loculi gently with a finger, and send pus for culture.
3. Examine under anaesthesia to identify an internal opening. If an obvious low fistula is found in a patient with no risk factors for incontinence, an experienced surgeon may perform primary fistulotomy, which reduces recurrence. If the fistula involves significant sphincter, place a loose draining seton and plan definitive treatment later. Do not probe aggressively for an internal opening in acute inflamed tissue, because false passages are easily created.
4. Packing is traditional; small studies suggest that avoiding routine packing reduces pain without increasing recurrence, though practice varies.
5. Antibiotics are indicated in addition to drainage for extensive cellulitis, systemic sepsis, diabetes and immunosuppression, prosthetic heart valves and other high-risk conditions.

After drainage of a cryptoglandular abscess, roughly a quarter to a half of patients develop a fistula-in-ano. Patients should be warned and reviewed.`,
        },
        {
          title: `Necrotising perineal infection`,
          content: `Perianal sepsis in a diabetic, immunocompromised or elderly patient can progress to necrotising soft tissue infection of the perineum (Fournier's gangrene). Warning signs are pain out of proportion to the visible findings, rapidly spreading erythema, skin discoloration or crepitus, foul discharge and systemic toxicity. This is a surgical emergency: resuscitate, start broad-spectrum intravenous antibiotics, and perform radical debridement of all necrotic tissue without delay, with planned re-look procedures. A diverting colostomy may be needed for extensive perianal involvement. Mortality remains high, and delay is the main avoidable factor.`,
        },
      ],
    },
    {
      title: `Fistula-in-Ano`,
      content: `A fistula-in-ano is a chronic track, lined by granulation tissue, between an internal opening in the anal canal (usually at the dentate line in a crypt) and an external opening on the perianal skin. Most are cryptoglandular, following an abscess. Patients present with intermittent purulent or bloody discharge from a point near the anus, recurrent abscesses, perianal irritation and pain when the external opening closes and pus accumulates.`,
      subsections: [
        {
          title: `Parks classification`,
          content: `The classification of Parks, Gordon and Hardcastle (1976) describes the relation of the primary track to the external sphincter:

| Type | Course of the track | Relative frequency |
|---|---|---|
| Intersphincteric | Through the internal sphincter and down the intersphincteric space to the perianal skin | Most common |
| Trans-sphincteric | Through both internal and external sphincters into the ischioanal fossa, then to the skin | Common |
| Suprasphincteric | Up the intersphincteric space above the puborectalis, then down through the levators and ischioanal fossa | Uncommon |
| Extrasphincteric | From the rectum through the levators to the skin, outside the whole sphincter complex | Rare; often due to trauma, Crohn's, pelvic sepsis or iatrogenic |

A superficial (subcutaneous) fistula below the sphincters, often from a fissure, is sometimes added. The frequencies in published series vary with whether the series comes from a general or a tertiary referral unit.

For practical decision-making, fistulas are divided into simple and complex. A **simple fistula** is low (intersphincteric or low trans-sphincteric involving less than about a third of the external sphincter), single, and not associated with risk factors. A **complex fistula** involves more than about a third of the external sphincter, is suprasphincteric or extrasphincteric, is anterior in a woman, has multiple tracks or horseshoe extensions, is recurrent, or occurs with Crohn's disease, radiation, tuberculosis, HIV, malignancy or pre-existing incontinence.`,
        },
        {
          title: `Goodsall's rule`,
          content: `Goodsall's rule predicts the position of the internal opening from that of the external opening, using a transverse line drawn across the anus:

- An external opening anterior to the transverse line usually leads by a short, straight, radial track to the nearest crypt.
- An external opening posterior to the transverse line usually leads by a curved track to an internal opening in the posterior midline.
- Exception: anterior external openings more than about 3 cm from the anal verge may curve back to the posterior midline, particularly in horseshoe fistulas.

The rule is a guide and is least reliable for anterior fistulas. The internal opening must be confirmed at examination under anaesthesia.`,
        },
        {
          title: `Assessment`,
          content: `Clinical examination shows the external opening, often with granulation tissue, and a palpable cord running towards the anus. Digital examination may feel the internal opening as an indurated pit and allows assessment of sphincter tone.

Examination under anaesthesia is the key step. Techniques for finding the internal opening include gentle probing from the external opening, injection of dilute hydrogen peroxide or methylene blue through the external opening while watching the dentate line, and following the granulation tissue (Goodsall's rule helps). A probe must never be forced, because false passages convert a simple fistula into a complex one.

MRI of the pelvis is the best imaging for complex, recurrent and Crohn's fistulas. The St James's University Hospital classification grades MRI findings from simple linear intersphincteric fistula (grade 1) to supralevator and translevator disease (grade 5). Endoanal ultrasound, with hydrogen peroxide enhancement, is a cheaper alternative where expertise exists. In atypical, multiple or recurrent fistulas, send tissue for histology and mycobacterial testing, test for HIV, and consider colonoscopy for Crohn's disease.`,
        },
        {
          title: `Operative options`,
          content: `The aim is to eradicate sepsis and heal the fistula while preserving continence. These goals compete, and in a complex fistula continence takes priority.

| Operation | Principle | Use |
|---|---|---|
| Fistulotomy (lay-open) | Divide the tissue over the track, curette, leave open to heal by secondary intention; marsupialise edges if wide | Simple intersphincteric and low trans-sphincteric fistulas; highest cure rate |
| Loose (draining) seton | Non-cutting suture or silicone loop through the track, tied loosely | Controls sepsis; first stage for complex fistulas and Crohn's; may be left long term |
| Cutting seton | Tightened progressively to cut through the sphincter slowly | Largely abandoned in many centres because of pain and incontinence rates similar to fistulotomy |
| LIFT (ligation of intersphincteric fistula tract) | Through the intersphincteric groove, ligate and divide the track, excise intersphincteric part, preserving both sphincters | Trans-sphincteric fistulas; sphincter-sparing |
| Endorectal advancement flap | Excise or close internal opening and cover it with a flap of mucosa, submucosa and some internal sphincter | High trans-sphincteric and suprasphincteric fistulas, anterior fistulas in women |
| Fibrin glue, fistula plug, VAAFT, laser | Fill or ablate the track | Sphincter-sparing; lower and variable success rates |
| Diverting stoma | Faecal diversion | Rarely, for severe complex disease, rectovaginal fistula or extensive sepsis |

Staged surgery is common in complex fistulas: first drain sepsis with a loose seton, allow the track to mature over about 6–12 weeks, then perform a definitive sphincter-preserving operation. Recurrence is related to failure to identify the internal opening, missed secondary tracks and extensions, and the type of operation chosen.`,
        },
        {
          title: `Special forms: Crohn's and tuberculosis`,
          content: `**Crohn's perianal fistulas** are often complex, multiple and associated with proctitis. The principles are to control sepsis (drainage and loose setons), to treat the underlying disease medically (antibiotics such as metronidazole or ciprofloxacin in the short term, and immunomodulators and anti-TNF agents for long-term healing, in collaboration with gastroenterologists), and to avoid division of sphincter except for simple low fistulas without active proctitis. Proctectomy may eventually be required for refractory disease.

**Tuberculous fistulas** are recognised in Nigeria and other high-burden countries. Suspect them when there are multiple external openings, undermined edges, watery discharge, recurrence after adequate surgery, or associated pulmonary disease or HIV. Diagnosis rests on histology showing caseating granulomas, together with microbiology (acid-fast bacilli, culture, GeneXpert). Treatment is a standard course of antituberculous chemotherapy under the national programme; many fistulas heal with drugs alone, and surgery is reserved for residual tracks or abscesses. Always test for HIV.`,
        },
      ],
    },
    {
      title: `Pilonidal Disease`,
      content: `Pilonidal disease (pilonidal sinus) is a chronic inflammatory condition of the natal cleft. Despite the older congenital theory, it is now regarded as an acquired disease: loose hairs are drawn into the skin of the deep natal cleft by friction and suction during movement, causing a foreign-body reaction, midline pits and sinus tracks, and recurrent abscesses. Risk factors include male sex, young age (late teens to thirties), hirsutism, a deep natal cleft, obesity, prolonged sitting (the "jeep disease" of the Second World War) and poor hygiene. Similar disease occurs in the finger webs of barbers and hairdressers.`,
      subsections: [
        {
          title: `Clinical presentations`,
          content: `- Asymptomatic midline pits in the natal cleft, found incidentally.
- Acute pilonidal abscess: a painful, tender, fluctuant swelling, usually to one side of the midline at the top of the natal cleft.
- Chronic pilonidal sinus: recurrent discharge from midline pits and lateral openings, often with hairs projecting from the openings.
- Recurrent disease after previous surgery, often with a non-healing midline wound.

The differential diagnosis includes perianal fistula (an opening closer to the anus with a track to the anal canal), hidradenitis suppurativa, furuncle, sacrococcygeal teratoma or dermoid in children, and rarely tuberculosis or actinomycosis.`,
        },
        {
          title: `Management of the acute abscess`,
          content: `An acute pilonidal abscess is treated by incision and drainage. The incision should be made off the midline (lateral to the cleft), because midline wounds in the natal cleft heal poorly. Hair and debris are removed and the cavity is left open or loosely packed. Antibiotics alone are not adequate. Definitive treatment of the underlying sinus is deferred until the acute inflammation has settled.`,
        },
        {
          title: `Treatment of chronic disease`,
          content: `There is no single best operation, and the American Society of Colon and Rectal Surgeons practice guideline acknowledges that many approaches are acceptable. The options, in rough order of extent, are:

| Approach | Description | Comments |
|---|---|---|
| Hair removal and hygiene | Shaving, depilatory creams or laser epilation around the cleft | Adjunct to all treatments; may reduce recurrence |
| Minimally invasive pit excision | Removal of pits (pit picking, Bascom procedure, sinusectomy, endoscopic treatment) or phenol injection of the tracks | Small wounds, quick return to work; suitable for limited disease |
| Wide excision, laid open | Excision of all tracks down to sacral fascia, healing by secondary intention | Low recurrence but slow healing over weeks to months with prolonged dressings |
| Excision and primary midline closure | Simple closure in the midline | Avoid: high rates of wound breakdown and recurrence |
| Excision and off-midline closure | Karydakis flap, Bascom cleft lift, Limberg (rhomboid) flap | Flatten the cleft and move the scar out of the midline; lower recurrence than midline closure |

The key principle, well supported by evidence, is that when a wound is closed it should be closed off the midline. Recurrence is common with all techniques and is often related to persisting hair and a deep cleft. Chronic, long-standing disease rarely undergoes malignant change (squamous cell carcinoma), so atypical or long-standing lesions should be sent for histology.`,
        },
      ],
    },
    {
      title: `Rectal Prolapse`,
      content: `Rectal prolapse may be mucosal (partial), in which only the mucosa protrudes, or full-thickness (complete, procidentia), in which all layers of the rectal wall protrude through the anus. Internal intussusception (occult prolapse) is infolding of the rectal wall that does not pass through the anus. Full-thickness prolapse in adults is most common in elderly women, and is associated with chronic straining, constipation, multiparity, pelvic floor weakness, neurological disease, psychiatric illness and connective tissue disorders. In young adults it is associated with chronic constipation, learning difficulties and psychiatric illness.`,
      subsections: [
        {
          title: `Anatomical features and grading`,
          content: `Features commonly found in full-thickness prolapse include a deep rectovaginal or rectovesical pouch (pouch of Douglas), a redundant sigmoid colon, a mobile rectum with loss of its sacral attachments, a lax and atonic pelvic floor, and a patulous anus with weak sphincters. Whether these are causes or consequences is debated.

The Oxford rectal prolapse grade, based on defecating proctography, classifies the descent:

| Oxford grade | Description |
|---|---|
| I | High rectorectal intussusception, not descending to the top of the rectocele or anal canal |
| II | Low rectorectal intussusception, descending to the level of the rectocele but not to the anal canal |
| III | High rectoanal intussusception, reaching the anal canal |
| IV | Low rectoanal intussusception, reaching into the anal canal |
| V | External (full-thickness) rectal prolapse through the anus |`,
        },
        {
          title: `Clinical features`,
          content: `Patients describe a mass protruding from the anus on straining or walking, which may reduce spontaneously, require manual reduction, or remain out. Associated symptoms include mucus discharge, bleeding from ulcerated mucosa, faecal incontinence (in more than half of adults) or constipation and obstructed defecation, and a feeling of incomplete evacuation.

On examination, full-thickness prolapse shows concentric circular folds of mucosa and a double thickness of rectal wall can be felt between finger and thumb. Mucosal prolapse shows radial folds and is shorter. Prolapsed haemorrhoids show separate cushions with grooves between them. If the prolapse is not visible in the left lateral position, ask the patient to strain while sitting or squatting on a commode. Assess anal tone and squeeze, and in women look for associated uterovaginal prolapse and urinary incontinence.

Complications include ulceration, bleeding, irreducibility, incarceration and strangulation, and rarely rupture with evisceration of small bowel.`,
        },
        {
          title: `Investigation`,
          content: `Colonoscopy (or at least sigmoidoscopy and imaging of the colon) is needed to exclude a lead point such as a polyp or carcinoma and to look for a solitary rectal ulcer. Defecating proctography confirms occult prolapse and associated rectocele or enterocele. Anorectal manometry and colonic transit studies help in selected patients with incontinence or constipation, where available, and influence the choice of operation.`,
        },
        {
          title: `Treatment of full-thickness prolapse in adults`,
          content: `Conservative measures (treating constipation, avoiding straining, pelvic floor exercises) do not cure full-thickness prolapse but are useful in frail patients and as preparation for surgery. Surgery is the definitive treatment. The main choice is between a perineal and an abdominal approach.

| Feature | Perineal operations | Abdominal operations (open or laparoscopic) |
|---|---|---|
| Examples | Delorme's mucosal sleeve resection and muscle plication; Altemeier's perineal rectosigmoidectomy | Suture rectopexy; resection rectopexy (Frykman–Goldberg); ventral mesh rectopexy |
| Anaesthesia | Regional or general; suitable for frail elderly | General anaesthesia |
| Recurrence | Higher | Lower |
| Morbidity | Lower | Higher, though laparoscopy reduces it |
| Typical patient | Elderly, frail, high anaesthetic risk; Delorme for short prolapse, Altemeier for long or incarcerated prolapse | Fit patients; resection added when constipation is prominent; ventral mesh rectopexy avoids posterior mobilisation |

The PROSPER trial compared operations for rectal prolapse and did not show clear superiority of any single perineal or abdominal procedure in its randomisations, which supports individualised choice. Ventral mesh rectopexy is popular in Europe because it avoids the autonomic nerve injury and post-operative constipation associated with posterior rectal mobilisation. Posterior mobilisation with division of the lateral ligaments increases post-operative constipation.

An incarcerated or strangulated prolapse may be reduced after sedation and the application of granulated sugar to reduce oedema; strangulation with gangrene requires urgent perineal rectosigmoidectomy (Altemeier). Thiersch wiring (a subcutaneous encircling suture) is now largely of historical interest but may still be considered for the extremely frail patient where nothing else is possible.`,
        },
        {
          title: `Rectal prolapse in children`,
          content: `In children rectal prolapse is common in the first few years of life and is usually mucosal or a short full-thickness prolapse. It is associated with diarrhoeal disease, malnutrition, intestinal parasites (including Trichuris trichiura and schistosomiasis), constipation and straining, whooping cough, and cystic fibrosis (rare in our population but important elsewhere, where a sweat test is advised). Treatment is directed at the cause: treat diarrhoea, worms and malnutrition, correct constipation, and avoid prolonged sitting on the potty. Most cases resolve spontaneously as the child grows. Injection sclerotherapy or surgery is rarely needed for persistent cases.`,
        },
      ],
    },
    {
      title: `Other Common Perianal Conditions`,
      content: `Several other conditions present to the surgeon as "piles" and must be recognised.`,
      subsections: [
        {
          title: `Pruritus ani`,
          content: `Pruritus ani is itching of the perianal skin. Primary (idiopathic) pruritus is common and is related to faecal soiling, excessive moisture and over-zealous cleaning or use of topical agents. Secondary causes include haemorrhoids, fissure, fistula, prolapse, skin tags, threadworm infestation (especially in children), fungal infection, contact dermatitis, psoriasis, lichen sclerosus, diabetes, sexually transmitted infections and, rarely, perianal Paget's disease or Bowen's disease. Management is to treat any cause and to advise gentle cleansing with water, keeping the area dry, avoiding soaps and medicated creams, cotton underwear, and fibre to produce a formed stool. A short course of mild topical steroid may help. Persistent pruritus with skin change needs biopsy.`,
        },
        {
          title: `Anal warts and sexually transmitted disease`,
          content: `Condylomata acuminata are caused by human papillomavirus (HPV), mainly types 6 and 11, and are commoner in people who practise receptive anal intercourse and in people living with HIV. They range from small papules to large cauliflower masses (giant condyloma of Buschke–Löwenstein). Treatment options include topical podophyllotoxin or imiquimod for small external warts, cryotherapy, and surgical excision or diathermy for extensive or intra-anal disease, preserving skin bridges. Recurrence is common. Biopsy atypical lesions because high-risk HPV types (16, 18) cause anal intraepithelial neoplasia and anal squamous cell carcinoma. Screen for other sexually transmitted infections, including HIV and syphilis; the condyloma lata of secondary syphilis may be mistaken for warts. HPV vaccination prevents anogenital warts and HPV-related cancers.`,
        },
        {
          title: `Hidradenitis and skin tags`,
          content: `Hidradenitis suppurativa is a chronic inflammatory disease of hair follicles in apocrine-bearing skin. In the perianal and perineal region it produces recurrent painful nodules, abscesses, sinus tracks and scarring, and can be mistaken for fistula-in-ano. Unlike a cryptoglandular fistula, the tracks are superficial and do not communicate with the anal canal. Management combines medical therapy with surgical deroofing or excision.

Anal skin tags are folds of perianal skin, often the residue of previous thrombosed external haemorrhoids or a fissure (sentinel tag), or a sign of Crohn's disease (large, oedematous, bluish tags). They are usually harmless and need excision only if they cause hygiene problems or are uncertain in nature; tags in Crohn's disease should usually be left alone.`,
        },
        {
          title: `Faecal incontinence: assessment basics`,
          content: `Faecal incontinence is the involuntary loss of liquid or solid stool; incontinence of flatus alone is often grouped with it. It is under-reported because of shame, so it must be asked about directly. The commonest causes in women are obstetric sphincter injury and pudendal neuropathy; other causes are previous anorectal surgery (fistulotomy, sphincterotomy, manual dilatation), rectal prolapse, diarrhoea, faecal impaction with overflow, neurological disease and ageing.

Severity should be recorded with a validated score so that change can be measured. The Cleveland Clinic (Jorge–Wexner) score rates incontinence to solid, liquid and gas, pad use and lifestyle alteration, each from 0 (never) to 4 (always), giving a total from 0 (perfect continence) to 20 (complete incontinence). The St Mark's (Vaizey) score adds urgency and antidiarrhoeal use.

Assessment includes examination of the perineum (scars, gaping anus, perineal body), digital assessment of resting tone and squeeze, sigmoidoscopy, and where available endoanal ultrasound to define sphincter defects and anorectal manometry. First-line treatment is conservative: correct stool consistency with fibre and loperamide, treat impaction, pelvic floor exercises and biofeedback. Overlapping sphincter repair is considered for a defined anterior defect, and sacral nerve stimulation or a stoma for refractory cases.`,
        },
        {
          title: `Proctalgia fugax and levator syndrome`,
          content: `Functional anorectal pain is a diagnosis of exclusion after a careful examination. Proctalgia fugax is sudden, severe, fleeting rectal pain lasting seconds to minutes, often at night, with complete relief between attacks. Levator ani syndrome causes a chronic dull ache or pressure, often worse on sitting, with tenderness of the levators on digital examination. Management is reassurance, warm baths, treatment of constipation, and in selected cases biofeedback. Surgery has no role.`,
        },
      ],
    },
    {
      title: `Perioperative Care and Complications of Anorectal Surgery`,
      content: `Most benign anorectal operations can be performed as day cases. Good outcomes depend on correct positioning, careful consent, attention to analgesia and bowel function, and early recognition of complications.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- Confirm the diagnosis and exclude malignancy; colonoscopy where indicated.
- Document continence and sphincter function before surgery, especially before any operation that divides sphincter.
- Obtain informed consent that includes recurrence, bleeding, pain, urinary retention, infection, stenosis and incontinence.
- A phosphate enema before surgery is used by many surgeons to empty the rectum; full bowel preparation is not routinely needed for benign anal surgery.
- Review diabetes control, anticoagulants and antiplatelet drugs.
- Choose anaesthesia: spinal (saddle block) or general anaesthesia, or local anaesthetic with sedation; a perianal local anaesthetic block reduces post-operative pain whichever anaesthetic is used.`,
        },
        {
          title: `Post-operative care`,
          content: `- Multimodal analgesia: regular paracetamol and a non-steroidal anti-inflammatory drug unless contraindicated, topical agents, and opioids only sparingly because they cause constipation. Topical GTN or diltiazem and metronidazole have been used to reduce pain after haemorrhoidectomy, with evidence of modest benefit; practice varies.
- Bulk-forming laxatives and stool softeners from the day of surgery, with adequate fluids. The first bowel motion is often feared and should not be delayed by opioids.
- Warm sitz baths two or three times daily and after defecation for comfort and hygiene.
- Limit intravenous fluids during and after surgery to reduce urinary retention.
- Explain that wounds will discharge and bleed slightly for several weeks.`,
        },
        {
          title: `Specific complications`,
          content: `| Complication | Features and management |
|---|---|
| Urinary retention | Common after anorectal surgery, especially haemorrhoidectomy under spinal anaesthesia in men; reduce with fluid restriction, good analgesia and early mobilisation; catheterise if needed |
| Primary haemorrhage | Within hours of surgery, usually a slipped ligature or missed vessel; return to theatre |
| Secondary haemorrhage | Typically at 7–14 days, due to infection or sloughing; may be brisk; resuscitate, examine, tamponade with a balloon catheter in the rectum or return to theatre |
| Faecal impaction | Due to pain and opioids; prevent with laxatives; may need enema or manual evacuation under anaesthesia |
| Wound infection and abscess | Uncommon given the blood supply; drain any collection |
| Anal stenosis | From excessive removal of anoderm; prevent with skin bridges; treat with dilators, or anoplasty (V-Y or house flap) for established stenosis |
| Faecal incontinence | From sphincter division or injury; assess with endoanal ultrasound; manage with diet, bulking agents, loperamide, biofeedback, and sphincter repair for defined defects |
| Recurrence | Of haemorrhoids, fissure, fistula or prolapse; reassess for missed pathology or underlying disease |
| Keyhole deformity | Gutter in the canal after posterior midline division, causing soiling; avoid posterior midline sphincterotomy |`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Some patient groups need a modified approach because the causes, risks or priorities differ.`,
      subsections: [
        {
          title: `Children`,
          content: `- Anal fissure is the commonest cause of rectal bleeding in infants; treat constipation and use emollients, and reserve surgery for rare refractory cases.
- Perianal abscess in infants, almost always in boys under one year, often forms a fistula-in-ano; most resolve with simple drainage, and low fistulas can be laid open.
- Rectal prolapse is usually managed conservatively by treating the cause.
- Juvenile polyps cause painless bleeding and may prolapse; they are excised endoscopically.
- Always consider sexual abuse when a child has unexplained anal injuries, fissures in unusual positions, warts or sexually transmitted infections, and follow child-protection procedures.
- Anorectal malformations and Hirschsprung's disease are separate subjects covered elsewhere.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Haemorrhoids and fissures are common in late pregnancy and after delivery, owing to constipation, raised intra-abdominal pressure and straining during labour. Management is conservative: fibre, fluids, stool softeners, topical soothing agents and treatment of thrombosed external haemorrhoids with excision under local anaesthetic when pain is severe. Office procedures and elective haemorrhoidectomy are generally deferred until after the puerperium, because many symptoms resolve after delivery. Postpartum anterior fissures may occur with low sphincter tone and should not be treated by sphincterotomy. Obstetric anal sphincter injury is the commonest cause of faecal incontinence in women and must be recognised and repaired at delivery.`,
        },
        {
          title: `The elderly`,
          content: `New anorectal symptoms in older patients have a higher likelihood of malignancy, so colonic evaluation is particularly important. Sphincter reserve declines with age, and sphincter-dividing operations carry a greater risk of incontinence. Frail elderly women with rectal prolapse are best served by perineal procedures under regional anaesthesia. Constipation, faecal impaction and overflow incontinence are common and must be distinguished from primary anorectal disease.`,
        },
        {
          title: `People living with HIV and the immunocompromised`,
          content: `Anorectal disease is common in people living with HIV, including abscesses, fistulas, atypical fissures and ulcers, warts, herpes, syphilis, tuberculosis, lymphoma, Kaposi's sarcoma and anal squamous cell carcinoma. Wound healing is impaired in advanced immunosuppression, particularly at low CD4 counts. Ulcers and atypical lesions require biopsy and culture. Abscesses must be drained promptly; definitive fistula surgery is more conservative, with greater use of setons. Antiretroviral therapy and treatment of opportunistic infection are central to healing. In neutropenic patients, perianal infection may present with pain and induration without pus and requires early antibiotics and careful surgical judgement.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the anorectal conditions in this lecture can be diagnosed with a good history, a gloved finger, a proctoscope and a light. Resource limitation should not lower the standard of examination, which costs almost nothing.`,
      subsections: [
        {
          title: `Adapting diagnosis and investigation`,
          content: `- Every surgical outpatient clinic should have a working proctoscope, a rigid sigmoidoscope and a light source. These allow diagnosis of most haemorrhoids, fissures and fistulas and of low rectal cancers.
- Where colonoscopy is unavailable or unaffordable, a careful history, digital examination, rigid sigmoidoscopy and, where possible, barium enema or CT can be used to evaluate patients with red flags, with referral for colonoscopy when the index of suspicion is high.
- MRI for fistula is expensive and not universally available; careful examination under anaesthesia by an experienced surgeon, hydrogen peroxide injection, and a staged approach with setons remain effective.
- Histology of all excised atypical tissue, and testing for tuberculosis and HIV, are essential and affordable.`,
        },
        {
          title: `Adapting treatment`,
          content: `- Rubber band ligation is cheap, effective, needs no anaesthesia and can be performed in clinic. Sclerotherapy with phenol in almond oil is equally inexpensive.
- Stapled devices, Doppler-guided artery ligation, laser and plugs are expensive; conventional excisional haemorrhoidectomy, sphincterotomy, fistulotomy, setons, LIFT and advancement flaps require only standard instruments.
- Topical GTN and diltiazem are not always available in Nigerian pharmacies; where they are not, lateral internal sphincterotomy, a short and inexpensive day-case procedure, is a reasonable early option for chronic fissure in suitable patients.
- Patient education about fibre, fluids and avoiding straining reduces recurrence and costs nothing.
- Discourage the use of herbal enemas, caustic applications and traditional "piles cutting", which cause chemical proctitis, stenosis, sepsis and delayed cancer diagnosis.`,
        },
        {
          title: `A practical algorithm for the clinic`,
          content: `1. Take the history: bleeding, pain, lump, discharge, bowel habit, continence, red flags.
2. Examine: inspection, digital rectal examination, proctoscopy and rigid sigmoidoscopy (defer in acute fissure).
3. If red flags are present, investigate the colon and biopsy any suspicious lesion before treating apparent benign disease.
4. Painless bleeding with cushions on proctoscopy: fibre, then banding for grade I–III, surgery for grade III–IV or failure.
5. Pain on defecation with a posterior midline split: fibre, sitz baths, topical sphincter relaxant; sphincterotomy for chronic failure. Atypical site: EUA and biopsy.
6. Constant throbbing pain with swelling or fever: drain the abscess the same day.
7. Recurrent discharge from an external opening: EUA, define the track, fistulotomy if simple, seton and staged repair if complex; test for TB and HIV if atypical.
8. Natal cleft pits or abscess: off-midline drainage, then definitive off-midline surgery.
9. Mass with concentric folds: full-thickness prolapse, colonic evaluation, perineal or abdominal repair according to fitness.`,
        },
      ],
    },
    {
      title: `Prognosis and Follow-up`,
      content: `Most benign anorectal disorders have an excellent prognosis when correctly diagnosed and treated, but recurrence is common and must be anticipated.

| Condition | Usual outcome | Main long-term issues |
|---|---|---|
| Haemorrhoids | Most controlled with conservative measures and banding | Recurrence after office treatment; lowest after excisional surgery |
| Anal fissure | Most acute fissures heal; chronic fissures heal in most after sphincterotomy | Recurrence after medical therapy; minor incontinence after sphincterotomy |
| Anorectal abscess | Cured by drainage in many | Fistula formation in a substantial minority; recurrent abscess |
| Fistula-in-ano | High cure with fistulotomy for simple fistulas | Recurrence and incontinence trade-off in complex fistulas |
| Pilonidal disease | Heals with most techniques | Recurrence, slow healing of open wounds |
| Rectal prolapse | Corrected by surgery in most | Recurrence (higher after perineal surgery), persistent incontinence or constipation |

Follow-up should confirm healing, check continence, ensure that the diagnosis was correct (histology, colonoscopy results), and reinforce dietary and toilet advice. A patient whose symptoms persist after treatment needs re-examination, not a repeat prescription.`,
    },
  ],

  keyPoints: [
    `The dentate line divides the anal canal into an insensitive upper part (autonomic nerves, portal venous drainage, internal iliac and mesenteric lymphatics) and an exquisitely sensitive lower part (somatic pudendal innervation, systemic drainage, inguinal lymphatics).`,
    `The internal anal sphincter is involuntary smooth muscle that provides most of the resting pressure; the external sphincter and puborectalis are voluntary striated muscle that provide squeeze and the anorectal angle; division of the anorectal ring causes incontinence.`,
    `Haemorrhoids are symptomatic, displaced anal vascular cushions; uncomplicated internal haemorrhoids cause painless bright red bleeding and prolapse, not pain.`,
    `Internal haemorrhoids are graded I–IV by the Goligher classification; fibre is the basis of all treatment, rubber band ligation is the best office treatment for grade I–III, and excisional haemorrhoidectomy has the lowest recurrence.`,
    `Red flags (age, change in habit, dark or mixed blood, anaemia, weight loss, mass, family history) mandate colonic evaluation regardless of visible haemorrhoids.`,
    `About 90% of anal fissures are in the posterior midline; lateral, multiple or painless fissures suggest Crohn's disease, tuberculosis, HIV, syphilis or carcinoma and need examination under anaesthesia with biopsy.`,
    `Chronic fissure is treated by chemical sphincterotomy (GTN or diltiazem), botulinum toxin, or lateral internal sphincterotomy, which heals about 90–95%; manual anal dilatation should not be performed.`,
    `Anorectal abscess is treated by prompt surgical drainage; antibiotics alone are inadequate, and a substantial minority of patients later develop a fistula.`,
    `The Parks classification (intersphincteric, trans-sphincteric, suprasphincteric, extrasphincteric) and Goodsall's rule guide fistula surgery, but the internal opening must be confirmed at examination under anaesthesia without forcing a probe.`,
    `Simple low fistulas are laid open; complex fistulas are managed with loose setons and sphincter-preserving operations (LIFT, advancement flap), with MRI to define anatomy.`,
    `Pilonidal abscesses are drained off the midline, and definitive wounds that are closed should be closed off the midline.`,
    `Full-thickness rectal prolapse shows concentric folds; perineal operations suit frail patients but recur more, while abdominal rectopexy suits fit patients.`,
    `Urinary retention, secondary haemorrhage at 7–14 days, anal stenosis and incontinence are the key complications of anorectal surgery, and most are preventable.`,
  ],

  examTips: [
    `In clinical examinations, describe positions of anal lesions by the clock face and always state the patient's position (left lateral or lithotomy), because the same lesion has different clock positions in each.`,
    `When asked about "piles", examiners expect you to mention excluding colorectal cancer, to give the Goligher grade, and to link the grade to treatment; a list of operations without the conservative basis loses marks.`,
    `Be able to draw the anal canal in coronal section showing the internal and external sphincters, puborectalis, the dentate line, an anal gland, and the four types of fistula in the Parks classification.`,
    `For anal fissure, state the triad (fissure, sentinel tag, hypertrophied papilla), explain the ischaemic theory with internal sphincter hypertonia, and give the stepwise management ending in lateral, not posterior, internal sphincterotomy.`,
    `Know the routes of drainage of a supralevator abscess according to its source; this is a favourite Part II question and tests real understanding of anatomy.`,
    `In long and short cases, always mention digital rectal examination, proctoscopy and sigmoidoscopy, examination of the inguinal nodes, and assessment of continence; omitting continence is a common reason for failing a fistula case.`,
    `Compare perineal and abdominal operations for rectal prolapse in a table: indications, recurrence and morbidity.`,
  ],

  clinicalPearls: [
    `"Painful piles" is usually not piles: think of fissure, thrombosed external haemorrhoid, abscess, or a strangulated prolapse.`,
    `Severe anal pain and fever with a normal-looking perineum suggests an intersphincteric or supralevator abscess; examine under anaesthesia rather than sending the patient home with antibiotics.`,
    `A band that causes immediate severe pain is below the dentate line and must be removed at once; pain, fever and urinary retention days after banding suggest pelvic sepsis.`,
    `Incise a perianal abscess as close to the anal verge as safely possible, so that any resulting fistula is short.`,
    `Never force a fistula probe: a false passage through the sphincter turns a simple fistula into a complex one.`,
    `Multiple external openings, undermined edges and recurrence after good surgery should prompt histology, mycobacterial testing and an HIV test.`,
    `In a woman, any anterior fistula or anterior sphincter operation carries a high risk of incontinence because the anterior external sphincter is short and often damaged by childbirth.`,
    `A thrombosed external haemorrhoid seen within about 72 hours is best excised under local anaesthetic; after that, conservative treatment is usually best.`,
    `Leave skin and mucosal bridges of at least 1 cm between haemorrhoidectomy wounds to prevent stenosis.`,
  ],

  commonMistakes: [
    `Attributing rectal bleeding or anaemia to haemorrhoids without examining the rest of the colon in a patient with red flags.`,
    `Prescribing suppositories and creams for "piles" without inspecting the anus, digital examination and proctoscopy.`,
    `Treating an anorectal abscess with antibiotics alone, or waiting for fluctuance before draining.`,
    `Dividing a significant portion of the external sphincter in a high or anterior fistula, causing incontinence; or performing fistulotomy without documenting preoperative continence.`,
    `Performing manual anal dilatation for fissure or haemorrhoids, or sphincterotomy in a patient with low sphincter tone or postpartum anterior fissure.`,
    `Missing a lateral or atypical fissure as a sign of Crohn's disease, tuberculosis, HIV or carcinoma.`,
    `Closing a pilonidal excision wound in the midline, leading to breakdown and recurrence.`,
    `Excising all three haemorrhoids with no intervening skin bridges, causing anal stenosis.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Steele SR, Hull TL, Hyman N, Maykel JA, Read TE, Whitlow CB (eds). The ASCRS Textbook of Colon and Rectal Surgery. 4th ed. Cham: Springer; 2022.`,
    `Corman ML. Corman's Colon and Rectal Surgery. 6th ed. Philadelphia: Lippincott Williams and Wilkins; 2013.`,
    `Davis BR, Lee-Kong SA, Migaly J, Feingold DL, Steele SR. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of hemorrhoids. Dis Colon Rectum. 2018;61(3):284–292.`,
    `Stewart DB, Gaertner W, Glasgow S, Migaly J, Feingold D, Steele SR. Clinical practice guideline for the management of anal fissures. Dis Colon Rectum. 2017;60(1):7–14.`,
    `Gaertner WB, Burgess PL, Davids JS, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of anorectal abscess, fistula-in-ano, and rectovaginal fistula. Dis Colon Rectum. 2022;65(8):964–985.`,
    `Johnson EK, Vogel JD, Cowan ML, Feingold DL, Steele SR. The American Society of Colon and Rectal Surgeons' clinical practice guidelines for the management of pilonidal disease. Dis Colon Rectum. 2019;62(2):146–157.`,
    `Parks AG, Gordon PH, Hardcastle JD. A classification of fistula-in-ano. Br J Surg. 1976;63(1):1–12.`,
    `Thomson WH. The nature of haemorrhoids. Br J Surg. 1975;62(7):542–552.`,
    `Brown SR, Tiernan JP, Watson AJM, et al. Haemorrhoidal artery ligation versus rubber band ligation for the management of symptomatic second-degree and third-degree haemorrhoids (HubBLe): a multicentre, open-label, randomised controlled trial. Lancet. 2016;388(10042):356–364.`,
    `Watson AJM, Hudson J, Wood J, et al. Comparison of stapled haemorrhoidopexy with traditional excisional surgery for haemorrhoidal disease (eTHoS): a pragmatic, multicentre, randomised controlled trial. Lancet. 2016;388(10058):2375–2385.`,
    `Senapati A, Gray RG, Middleton LJ, et al. PROSPER: a randomised comparison of surgical treatments for rectal prolapse. Colorectal Dis. 2013;15(7):858–868.`,
    `Morris J, Spencer JA, Ambrose NS. MR imaging classification of perianal fistulas and its implications for patient management. Radiographics. 2000;20(3):623–635.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old trader presents with intermittent painless bright red bleeding that drips into the pan after defecation, and a lump that comes down on straining and goes back on its own. She has no change in bowel habit and no weight loss. Proctoscopy shows enlarged cushions at 3, 7 and 11 o'clock in lithotomy that prolapse on straining and reduce spontaneously. What is the best initial management?`,
      options: [
        `Excisional haemorrhoidectomy`,
        `Stapled haemorrhoidopexy`,
        `Dietary fibre and fluids, with rubber band ligation if bleeding persists`,
        `Manual anal dilatation under anaesthesia`,
        `Colonoscopy followed by injection sclerotherapy`,
      ],
      correctAnswer: 2,
      explanation: `These are grade II internal haemorrhoids (prolapse on straining, reduce spontaneously) in a young woman with no red flags. Fibre and fluids are the basis of treatment, and rubber band ligation is the most effective office procedure for grade I–III disease. Excisional haemorrhoidectomy and stapled haemorrhoidopexy are reserved for failure of office treatment or grade III–IV disease. Manual anal dilatation causes incontinence and is obsolete. Colonoscopy is not needed without red flags, and sclerotherapy is less effective than banding.`,
    },
    {
      id: 'q2',
      question: `A 28-year-old man complains of severe tearing anal pain during defecation for three weeks, lasting an hour afterwards, with a streak of fresh blood on the tissue. He now avoids opening his bowels. On parting the buttocks, a superficial linear split is seen in the posterior midline. Digital examination is not tolerated. What is the most appropriate management?`,
      options: [
        `Fibre, fluids, warm sitz baths and topical lidocaine, adding a topical sphincter relaxant if it does not settle`,
        `Examination under anaesthesia and lateral internal sphincterotomy`,
        `Rubber band ligation of the posterior haemorrhoid`,
        `Oral metronidazole and review in two weeks`,
        `Fissurectomy with an anal advancement flap`,
      ],
      correctAnswer: 0,
      explanation: `This is an acute posterior midline anal fissure (under six weeks, superficial, no sentinel tag). Many heal with stool softening, fibre, sitz baths and topical anaesthetic, with GTN or diltiazem added if needed. Lateral internal sphincterotomy is reserved for chronic fissure that fails medical therapy. Banding is for haemorrhoids, and a band near a fissure would be agonising. Antibiotics do not treat a fissure. Advancement flaps are used for fissures with low sphincter tone or recurrence after sphincterotomy, not first-line treatment.`,
    },
    {
      id: 'q3',
      question: `A 26-year-old man living with HIV presents with anal pain for three months. Examination shows a deep ulcer with undermined margins in the left lateral position of the anal canal. Which is the most appropriate next step?`,
      options: [
        `Topical glyceryl trinitrate for eight weeks`,
        `Lateral internal sphincterotomy`,
        `Botulinum toxin injection into the internal sphincter`,
        `Diltiazem 2% ointment and stool softeners`,
        `Examination under anaesthesia with biopsy and culture of the ulcer`,
      ],
      correctAnswer: 4,
      explanation: `A lateral, deep, non-healing ulcer with undermined margins is an atypical fissure. In a person living with HIV the differential includes tuberculosis, syphilis, herpes, cytomegalovirus, lymphoma and anal carcinoma, so examination under anaesthesia with biopsy, histology and cultures is required before treatment. Topical GTN, diltiazem and botulinum toxin treat the sphincter hypertonia of a typical idiopathic fissure and would delay diagnosis. Sphincterotomy is inappropriate for an undiagnosed atypical ulcer and risks a non-healing wound and incontinence.`,
    },
    {
      id: 'q4',
      question: `A 40-year-old diabetic man has had constant throbbing perianal pain for four days with fever of 38.6 °C. There is a tender, indurated, red swelling of the right buttock lateral to the anus without obvious fluctuance. What is the most appropriate management?`,
      options: [
        `Oral amoxicillin-clavulanate and review when the swelling becomes fluctuant`,
        `Incision and drainage of the ischioanal abscess under anaesthesia the same day, with glucose control`,
        `Needle aspiration in the clinic and oral antibiotics`,
        `MRI of the pelvis before any intervention`,
        `Primary fistulotomy without draining the abscess`,
      ],
      correctAnswer: 1,
      explanation: `A diffuse, brawny, tender buttock swelling with fever is an ischioanal abscess, where fluctuance appears late because the pus is deep in the fat. Prompt surgical drainage is the treatment, and in a diabetic delay risks necrotising infection. Antibiotics alone and waiting for fluctuance are classic errors. Needle aspiration does not adequately drain the cavity. MRI is reserved for suspected deep, complex or recurrent disease and should not delay drainage. Fistulotomy without draining the abscess leaves sepsis uncontrolled.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old man has had a discharging opening 2 cm from the anal verge at 7 o'clock (lithotomy) for eight months after an abscess was drained. According to Goodsall's rule, where is the internal opening most likely to be?`,
      options: [
        `At 7 o'clock, by a straight radial track`,
        `At 12 o'clock in the anterior midline`,
        `At 3 o'clock in the left lateral position`,
        `In the posterior midline at 6 o'clock, by a curved track`,
        `In the rectum above the anorectal ring`,
      ],
      correctAnswer: 3,
      explanation: `In lithotomy, 7 o'clock lies posterior to the transverse anal line. Goodsall's rule states that external openings posterior to this line usually lead by a curved track to an internal opening in the posterior midline, at 6 o'clock. A straight radial track to the nearest crypt is expected with anterior openings. An anterior midline or lateral opening would not fit the rule. An internal opening above the anorectal ring suggests an extrasphincteric fistula, which is rare and usually secondary to other disease.`,
    },
    {
      id: 'q6',
      question: `At examination under anaesthesia, a 30-year-old man with a single fistula has a track that passes through the lower part of the internal sphincter and the intersphincteric space only, to an external opening near the anal verge. He has normal continence. What is the treatment of choice?`,
      options: [
        `Fistulotomy (laying open of the track)`,
        `Endorectal advancement flap`,
        `Diverting loop colostomy`,
        `Long-term loose seton`,
        `Fibrin glue injection`,
      ],
      correctAnswer: 0,
      explanation: `A simple intersphincteric fistula in a continent man divides only part of the internal sphincter if laid open, so fistulotomy carries a low risk of incontinence and has the highest cure rate. Advancement flaps are sphincter-preserving operations for high trans-sphincteric or anterior fistulas in women. A colostomy is unnecessary. A long-term loose seton controls sepsis but does not cure a simple fistula, and is used mainly in complex and Crohn's disease. Fibrin glue is sphincter-sparing but has low and variable success.`,
    },
    {
      id: 'q7',
      question: `A 38-year-old woman with three vaginal deliveries, one with a third-degree tear, has an anterior fistula whose track crosses the upper half of the external sphincter. MRI confirms a single high trans-sphincteric track with no abscess. She already has occasional incontinence of flatus. What is the most appropriate definitive operation?`,
      options: [
        `Fistulotomy with primary sphincter repair`,
        `Cutting seton tightened every two weeks`,
        `Ligation of the intersphincteric fistula tract or an endorectal advancement flap`,
        `Laying open of the track and healing by secondary intention`,
        `Lateral internal sphincterotomy`,
      ],
      correctAnswer: 2,
      explanation: `An anterior high trans-sphincteric fistula in a woman with previous obstetric injury and existing incontinence is a complex fistula, and continence takes priority. A sphincter-preserving operation such as LIFT or an advancement flap is appropriate. Laying open, with or without primary repair, divides a large portion of a short, already damaged anterior sphincter and risks major incontinence. A cutting seton has incontinence rates similar to fistulotomy and is largely abandoned. Lateral sphincterotomy treats fissure, not fistula.`,
    },
    {
      id: 'q8',
      question: `A 35-year-old man has a recurrent fistula after two previous lay-open operations. He has three external openings with undermined bluish edges and a thin watery discharge. He has lost 6 kg and has a chronic cough. What is the most useful investigation?`,
      options: [
        `Anorectal manometry`,
        `Defecating proctography`,
        `Barium enema`,
        `Serum carcinoembryonic antigen`,
        `Histology and mycobacterial testing of the track tissue, with chest radiograph and HIV test`,
      ],
      correctAnswer: 4,
      explanation: `Multiple openings, undermined edges, watery discharge and recurrence after adequate surgery in a patient with weight loss and cough strongly suggest tuberculous fistula, which is well recognised in Nigeria. Tissue histology for caseating granulomas and mycobacterial testing (smear, culture, GeneXpert), chest radiography and an HIV test establish the diagnosis, and antituberculous chemotherapy is the main treatment. Manometry and proctography assess function, not cause. Barium enema and CEA do not diagnose tuberculosis.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old man was told by a pharmacy that he has piles and has used suppositories for nine months. He reports dark blood mixed with stool, looser stools and weight loss. Haemoglobin is 8.9 g/dL with microcytosis. Proctoscopy shows grade II haemorrhoids. What is the most appropriate next step?`,
      options: [
        `Rubber band ligation and oral iron`,
        `Colonoscopy`,
        `Excisional haemorrhoidectomy`,
        `Injection sclerotherapy and review in six weeks`,
        `Oral flavonoids for three months`,
      ],
      correctAnswer: 1,
      explanation: `He has several red flags: age, dark blood mixed with stool, change in bowel habit, weight loss and iron deficiency anaemia. Haemorrhoids are common and frequently coexist with colorectal cancer, so their presence explains nothing. Colonoscopy is needed before any haemorrhoid treatment. Banding, haemorrhoidectomy, sclerotherapy and flavonoids all treat the visible haemorrhoids while a probable carcinoma progresses, which is the classic error of delayed cancer diagnosis in our setting.`,
    },
    {
      id: 'q10',
      question: `A 24-year-old man presents with a sudden, very painful, tense, bluish lump at the anal margin that appeared 36 hours ago after heavy lifting. What is the most appropriate treatment?`,
      options: [
        `Rubber band ligation of the lump`,
        `Emergency stapled haemorrhoidopexy`,
        `Oral antibiotics and analgesia`,
        `Excision of the thrombosed external haemorrhoid under local anaesthetic`,
        `Injection sclerotherapy`,
      ],
      correctAnswer: 3,
      explanation: `This is a thrombosed external haemorrhoid (perianal haematoma) presenting within 72 hours with severe pain. Excision under local anaesthetic gives faster pain relief and fewer recurrences than conservative treatment or simple incision. Banding and sclerotherapy are applied above the dentate line; on this somatically innervated area they are painful and inappropriate. Stapled haemorrhoidopexy treats prolapsing internal haemorrhoids. Antibiotics have no role because the lesion is a thrombus, not an infection.`,
    },
    {
      id: 'q11',
      question: `Two hours after rubber band ligation, a 42-year-old woman returns with severe, constant anal pain that began immediately after the procedure. She is afebrile and passing urine normally. What is the most likely cause and correct action?`,
      options: [
        `Pelvic sepsis; give intravenous antibiotics and arrange urgent examination under anaesthesia`,
        `A band placed at or below the dentate line; remove the band`,
        `Thrombosis of an external haemorrhoid; excise it under local anaesthetic`,
        `Secondary haemorrhage; insert a balloon catheter for tamponade`,
        `Expected post-banding discomfort; reassure and discharge`,
      ],
      correctAnswer: 1,
      explanation: `Severe pain starting immediately after banding indicates a band placed on sensitive anoderm at or below the dentate line, which has somatic innervation. The band must be removed. Pelvic sepsis presents days later with increasing pain, fever and urinary retention. External thrombosis produces a visible tender lump. Secondary bleeding typically occurs at 7–10 days as the slough separates. Mild ache is common after banding, but severe immediate pain is not expected and should not be dismissed.`,
    },
    {
      id: 'q12',
      question: `A 30-year-old woman has a chronic posterior fissure with a sentinel tag. She has used diltiazem 2% ointment correctly for eight weeks, then GTN for six weeks, without healing. She has no children, normal continence and normal resting tone on examination under anaesthesia. What is the most appropriate definitive treatment?`,
      options: [
        `Manual anal dilatation`,
        `Posterior midline sphincterotomy through the fissure`,
        `Fissurectomy and primary closure`,
        `Excision of the sentinel tag only`,
        `Lateral internal sphincterotomy`,
      ],
      correctAnswer: 4,
      explanation: `Lateral internal sphincterotomy is the gold standard for chronic fissure that fails medical treatment, healing about 90–95%, with a mainly minor incontinence risk in a continent patient without obstetric injury. Manual dilatation causes uncontrolled sphincter damage and should not be performed. Posterior midline sphincterotomy produces a keyhole deformity and soiling. Primary closure of a fissurectomy does not address hypertonia and breaks down. Excising the tag alone treats a symptom of the fissure but not its cause.`,
    },
    {
      id: 'q13',
      question: `A 29-year-old woman developed a painful anterior anal fissure four months after a prolonged vaginal delivery. Topical diltiazem has failed. Anorectal manometry shows low resting pressure and endoanal ultrasound shows a small anterior external sphincter defect. What is the most appropriate surgical option?`,
      options: [
        `Fissurectomy with an anal advancement flap`,
        `Lateral internal sphincterotomy`,
        `Bilateral internal sphincterotomy`,
        `Manual anal dilatation`,
        `Botulinum toxin to both sphincters`,
      ],
      correctAnswer: 0,
      explanation: `Postpartum anterior fissures may occur with low sphincter tone and occult sphincter injury, so dividing more sphincter risks incontinence. A fissurectomy with advancement flap covers the defect with healthy tissue without sphincter division. Lateral, and especially bilateral, sphincterotomy further weakens a damaged sphincter complex. Manual dilatation is contraindicated. Botulinum toxin acts by relaxing the sphincter, which offers little in a patient whose tone is already low, and injecting the external sphincter would worsen continence.`,
    },
    {
      id: 'q14',
      question: `A 50-year-old man has severe rectal pain and fever for five days. External examination of the perineum is normal. Digital examination reveals a tender, fluctuant swelling above the anorectal ring on the right. MRI shows a supralevator abscess arising from upward extension of an intersphincteric abscess. How should it be drained?`,
      options: [
        `Through the skin of the right ischioanal fossa`,
        `By laparotomy and pelvic drainage`,
        `By percutaneous drainage through the buttock under CT guidance`,
        `Into the rectum through the rectal wall`,
        `By oral antibiotics alone, as it is not accessible surgically`,
      ],
      correctAnswer: 3,
      explanation: `A supralevator abscess that has spread up the intersphincteric space should be drained into the rectum, the route by which it arose. Draining it through the ischioanal fossa would cross the levators and sphincters and create an iatrogenic extrasphincteric fistula. Laparotomy is needed only when the source is pelvic or abdominal disease. Percutaneous buttock drainage has the same problem as the ischioanal route. Antibiotics alone do not treat an established abscess.`,
    },
    {
      id: 'q15',
      question: `A 21-year-old hairy male student presents with a painful, fluctuant swelling 2 cm to the left of the midline at the upper end of the natal cleft, with two midline pits. What is the most appropriate immediate treatment?`,
      options: [
        `Wide excision of the sinus and primary midline closure`,
        `Oral antibiotics and shaving, with review in two weeks`,
        `Incision and drainage through an off-midline incision`,
        `Limberg rhomboid flap reconstruction as an emergency`,
        `Phenol injection into the midline pits`,
      ],
      correctAnswer: 2,
      explanation: `This is an acute pilonidal abscess. The immediate treatment is incision and drainage, placed off the midline because midline wounds in the natal cleft heal poorly; definitive treatment of the sinus follows once inflammation settles. Primary midline closure has high breakdown and recurrence and should be avoided. Antibiotics alone do not treat an abscess. Flap reconstruction is a definitive elective procedure not performed in acutely infected tissue. Phenol is used for chronic disease, not an abscess.`,
    },
    {
      id: 'q16',
      question: `An 82-year-old frail woman with severe chronic obstructive pulmonary disease has a 4 cm full-thickness rectal prolapse showing concentric folds, which she reduces manually several times a day. Colonoscopy is normal. What is the most appropriate operation?`,
      options: [
        `Laparoscopic resection rectopexy under general anaesthesia`,
        `Open posterior suture rectopexy`,
        `Excisional haemorrhoidectomy`,
        `Stapled haemorrhoidopexy`,
        `Delorme's procedure under regional anaesthesia`,
      ],
      correctAnswer: 4,
      explanation: `Full-thickness prolapse in a frail elderly patient with significant lung disease is best treated by a perineal operation under regional anaesthesia. Delorme's mucosal sleeve resection with muscle plication suits a short prolapse such as this and has low morbidity (Altemeier's rectosigmoidectomy is preferred for longer or incarcerated prolapse), though recurrence is higher than after abdominal surgery. Abdominal rectopexy, open or laparoscopic, offers lower recurrence but requires general anaesthesia and greater physiological reserve. Haemorrhoidectomy and stapled haemorrhoidopexy treat haemorrhoids, not full-thickness rectal prolapse.`,
    },
    {
      id: 'q17',
      question: `A 3-year-old boy from a rural community has had a red mass protruding from his anus during defecation for two weeks, reducing spontaneously. He has had recurrent watery diarrhoea and is underweight. Examination shows a short mucosal prolapse. Stool microscopy shows Trichuris ova. What is the most appropriate management?`,
      options: [
        `Abdominal rectopexy`,
        `Treat the diarrhoea, worms and malnutrition, correct straining habits, and review`,
        `Delorme's procedure`,
        `Thiersch wiring`,
        `Urgent examination under anaesthesia and biopsy`,
      ],
      correctAnswer: 1,
      explanation: `Rectal prolapse in young children is usually mucosal and related to diarrhoea, malnutrition, parasites and straining. Treating the cause, here Trichuris, diarrhoea and undernutrition, with advice about toileting, results in resolution in most children. Surgery, whether rectopexy, Delorme's or Thiersch wiring, is rarely needed and reserved for persistent prolapse. Biopsy is not indicated for a typical reducible mucosal prolapse in a child; malignancy is not a consideration here.`,
    },
    {
      id: 'q18',
      question: `On the first evening after a three-quadrant excisional haemorrhoidectomy under spinal anaesthesia, a 48-year-old man is in pain and has not passed urine. He received 3 litres of intravenous fluid. A tender, palpable bladder is found. What is the most appropriate immediate action?`,
      options: [
        `Urethral catheterisation to drain the bladder`,
        `Return to theatre to look for haemorrhage`,
        `Further intravenous fluid challenge`,
        `Give oral tamsulosin and wait until the next morning`,
        `Insert a rectal balloon catheter for tamponade`,
      ],
      correctAnswer: 0,
      explanation: `Acute urinary retention is common after haemorrhoidectomy, especially in men after spinal anaesthesia, with pain and generous intravenous fluids as contributing factors. A tender palpable bladder needs immediate drainage by urethral catheterisation, with improved analgesia. There is no evidence of bleeding to justify theatre or a rectal balloon. More fluid worsens bladder distension. An alpha-blocker may help prevention or a trial without catheter, but waiting overnight with a painful, distended bladder is inappropriate.`,
    },
    {
      id: 'q19',
      question: `Ten days after an excisional haemorrhoidectomy, a 40-year-old man presents with brisk fresh rectal bleeding, pulse 112 per minute and blood pressure 100/64 mmHg. What is the most likely cause?`,
      options: [
        `A slipped pedicle ligature from technical error at the operation`,
        `Bleeding from a previously undiagnosed rectal carcinoma`,
        `Portal hypertensive anorectal varices`,
        `Secondary haemorrhage related to infection and sloughing at the wound`,
        `Haemorrhage from a newly formed anal fissure`,
      ],
      correctAnswer: 3,
      explanation: `Bleeding at 7–14 days after haemorrhoidectomy is secondary haemorrhage, related to infection and separation of slough from a pedicle. It can be brisk and needs resuscitation, examination and tamponade with a rectal balloon catheter or return to theatre. A slipped ligature causes primary (reactionary) bleeding within hours. Carcinoma and varices are possible but much less likely than the classical complication at this timing. A fissure causes small-volume bleeding, not haemodynamic compromise.`,
    },
    {
      id: 'q20',
      question: `A 33-year-old man has a complex trans-sphincteric fistula with an associated abscess cavity and a horseshoe extension on MRI. What is the most appropriate first-stage surgical step?`,
      options: [
        `Fistulotomy of the entire track in one stage`,
        `Endorectal advancement flap at the first operation`,
        `Drainage of sepsis and placement of a loose draining seton`,
        `Abdominoperineal excision of the rectum`,
        `Fibrin glue injection of the track`,
      ],
      correctAnswer: 2,
      explanation: `Complex fistulas with active sepsis are managed in stages. The first step is to drain the abscess and place a loose seton through the primary track, which controls sepsis and allows the track to mature over about 6–12 weeks before definitive sphincter-preserving surgery. One-stage fistulotomy would divide too much sphincter. Flaps and glue fail in the presence of undrained sepsis and extensions. Abdominoperineal excision is not a treatment for cryptoglandular fistula.`,
    },
    {
      id: 'q21',
      question: `A 37-year-old man with known Crohn's ileocolitis develops recurrent perianal discharge. Examination under anaesthesia shows two trans-sphincteric tracks and active proctitis. MRI shows no undrained collection. What is the best management?`,
      options: [
        `Loose setons to control sepsis plus medical therapy for Crohn's disease, including anti-TNF therapy`,
        `Fistulotomy of both tracks`,
        `Endorectal advancement flap despite proctitis`,
        `Cutting setons tightened every two weeks`,
        `Lateral internal sphincterotomy`,
      ],
      correctAnswer: 0,
      explanation: `Crohn's perianal fistulas with active proctitis are managed by controlling sepsis with loose draining setons and treating the disease medically, with antibiotics in the short term and immunomodulators or anti-TNF agents for healing, in partnership with gastroenterology. Fistulotomy of trans-sphincteric tracks risks non-healing wounds and incontinence. Advancement flaps fail on inflamed rectal mucosa. Cutting setons divide sphincter. Sphincterotomy has no role in fistula management and is avoided in Crohn's disease.`,
    },
    {
      id: 'q22',
      question: `A 27-year-old man who has receptive anal intercourse presents with multiple warty, cauliflower-like perianal lesions. He has not had an HIV test. Which statement best describes the correct management?`,
      options: [
        `Excise the lesions widely without testing, as warts are always benign`,
        `Apply a potent topical steroid to shrink the lesions`,
        `Screen for HIV and other sexually transmitted infections, and treat or excise the warts, sending tissue for histology`,
        `Perform a defunctioning colostomy before treating the warts`,
        `Reassure him that the lesions are skin tags and need no treatment`,
      ],
      correctAnswer: 2,
      explanation: `Anogenital warts are caused by HPV and are linked with HIV and other sexually transmitted infections, so screening for HIV, syphilis and others is essential; condylomata lata of syphilis can resemble warts. Treatment is topical, ablative or excisional, and tissue should be examined because high-risk HPV causes anal intraepithelial neoplasia and carcinoma. Wide excision without histology risks stenosis and missed dysplasia. Steroids do not treat warts. A colostomy is unnecessary. These are not skin tags.`,
    },
    {
      id: 'q23',
      question: `A 31-year-old woman at 36 weeks of gestation complains of painless bleeding and a lump that prolapses on straining and reduces spontaneously. She has no other symptoms. What is the most appropriate management?`,
      options: [
        `Excisional haemorrhoidectomy before delivery`,
        `Stapled haemorrhoidopexy under spinal anaesthesia`,
        `Rubber band ligation of all three cushions in one session`,
        `Injection sclerotherapy with phenol in almond oil`,
        `Fibre, fluids, stool softeners and topical soothing agents, with review after the puerperium`,
      ],
      correctAnswer: 4,
      explanation: `Haemorrhoids are common in late pregnancy and many resolve after delivery. Management is conservative: fibre, fluids, safe stool softeners and topical soothing preparations, with reassessment after the puerperium. Elective surgery and office procedures are generally deferred during pregnancy; excision or stapling carry unnecessary risk, and banding is deferred because a symptomatic patient near term may improve after delivery and post-banding bleeding or sepsis would be harder to manage. Sclerotherapy is also generally deferred. Painful thrombosed external haemorrhoids are the main exception and may be excised under local anaesthetic.`,
    },
    {
      id: 'q24',
      question: `A 58-year-old diabetic man presents three days after a perianal abscess was drained elsewhere. He has spreading dusky skin over the scrotum and perineum, crepitus, severe pain and pulse 124 per minute. What is the most important immediate management?`,
      options: [
        `Change oral antibiotics and review in 24 hours`,
        `Pelvic MRI to define the extent of infection before any surgery`,
        `Hyperbaric oxygen therapy as primary treatment`,
        `Resuscitation, broad-spectrum intravenous antibiotics and urgent radical surgical debridement`,
        `Re-incision of the original abscess wound under local anaesthetic`,
      ],
      correctAnswer: 3,
      explanation: `Dusky spreading skin, crepitus, disproportionate pain and tachycardia in a diabetic after perianal sepsis indicate necrotising soft tissue infection (Fournier's gangrene). Resuscitation, broad-spectrum intravenous antibiotics and urgent radical debridement, with planned re-look, are life-saving; delay is the main avoidable cause of death. Oral antibiotics are inadequate. Imaging must not delay surgery when the diagnosis is clinical. Hyperbaric oxygen is at best an adjunct. A limited re-incision under local anaesthetic does not remove the necrotic tissue.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old man asks why internal haemorrhoids can be banded in the clinic without anaesthesia, while banding his skin tag would be very painful. Which anatomical fact best explains this?`,
      options: [
        `The internal sphincter lies only below the dentate line`,
        `The mucosa above the dentate line has autonomic innervation, while the anoderm below it is supplied by somatic fibres of the pudendal nerve`,
        `Venous drainage above the dentate line is to the systemic circulation`,
        `Lymph from above the dentate line drains to the superficial inguinal nodes`,
        `The external sphincter is supplied by autonomic nerves`,
      ],
      correctAnswer: 1,
      explanation: `Above the dentate line the mucosa has visceral autonomic innervation and is insensitive to cutting, pinching and banding; below it the anoderm receives somatic sensory fibres from the inferior rectal branch of the pudendal nerve and is exquisitely sensitive. The internal sphincter extends above the dentate line. Venous drainage above the line is to the portal system and lymph to the mesenteric and internal iliac nodes, not the inguinal nodes. The external sphincter is striated muscle supplied by the pudendal nerve.`,
    },
  ],
};

export default article;
