import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Common Anorectal Disorders: Haemorrhoids, Fissure, Abscess, Fistula and Related Conditions`,

  overview: `Anorectal complaints fill a large part of every general surgical clinic in Nigeria. Patients come with bleeding, pain, a lump, discharge, itching or "something coming down", and most of them have one of four benign conditions: haemorrhoidal disease, anal fissure, anorectal abscess or fistula-in-ano. These conditions are rarely fatal, but they cause a great deal of suffering, embarrassment and lost work, and they are frequently treated badly. Patients often delay for months or years, use herbal or over-the-counter "pile medicines", and arrive with complications. Doctors, for their part, label any rectal bleeding as "piles" without examining the patient, miss the rectal carcinoma that sits a few centimetres higher, operate on a fissure as though it were a haemorrhoid, or divide too much sphincter while laying open a fistula and leave the patient incontinent for life.

Almost all of these errors are avoidable. The anorectum is accessible: a careful history, inspection, digital rectal examination, proctoscopy and rigid or flexible sigmoidoscopy establish the diagnosis in the great majority of patients in the outpatient clinic. What the clinician needs is a sound grasp of the anatomy of the anal canal and sphincters, a clear picture of how each disorder arises, and a disciplined approach to treatment that protects continence above all else.

This lecture begins with definitions, epidemiology and the applied anatomy and physiology of the anorectum, then sets out a systematic clinical assessment, including the red flags that point to malignancy or inflammatory bowel disease. It then deals in turn with haemorrhoidal disease (classification, conservative, office and operative treatment), anal fissure (pharmacological sphincterotomy and lateral internal sphincterotomy), anorectal abscess (the cryptoglandular theory, the anatomical spaces and drainage), and fistula-in-ano (Parks classification, Goodsall's rule, MRI and the sphincter-saving operations). Later sections cover the anorectal emergencies, including Fournier's gangrene and the strangulated pile, other common conditions such as rectal prolapse, pruritus ani and anal warts, the special considerations in children, pregnancy, the elderly and people living with HIV, and the adaptation of practice to a resource-limited hospital.

The core is pitched at the MBBS final examination, where a candidate must take a focused history, examine the anorectum properly, grade haemorrhoids, distinguish fissure from haemorrhoids and abscess, drain an abscess safely and explain why fistulae recur. Senior residents preparing for the WACS and NPMCN Part II examinations will need the deeper material on sphincter physiology, the evidence behind the competing haemorrhoid operations, the management of the complex fistula and the recognition of atypical disease.`,

  learningObjectives: [
    `Describe the applied anatomy of the anal canal, the anal cushions, the sphincter complex and the perianal and perirectal spaces, and relate them to the pathogenesis of haemorrhoids, fissure, abscess and fistula.`,
    `Take a focused anorectal history, perform inspection, digital rectal examination, proctoscopy and sigmoidoscopy, and recognise the red flags that demand colonoscopy or biopsy.`,
    `Grade internal haemorrhoids (Goligher) and select appropriate conservative, office (rubber band ligation, sclerotherapy) or operative treatment, explaining the complications of each.`,
    `Distinguish acute from chronic anal fissure, explain the role of internal sphincter hypertonia and ischaemia, and plan stepwise management from topical therapy to lateral internal sphincterotomy.`,
    `Classify anorectal abscesses by anatomical space, plan prompt drainage, and identify patients who need antibiotics or examination under anaesthesia.`,
    `Classify fistula-in-ano (Parks, simple versus complex), apply Goodsall's rule and the role of MRI, and choose between fistulotomy, seton and sphincter-preserving procedures.`,
    `Recognise and manage anorectal emergencies, including Fournier's gangrene, strangulated haemorrhoids, acute thrombosed external haemorrhoid and incarcerated rectal prolapse.`,
    `Adapt assessment and management to children, pregnant women, the elderly, people living with HIV, patients with Crohn's disease and the resource-limited hospital.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `"Anorectal disorders" covers a broad group of benign, inflammatory, infective and neoplastic conditions of the anal canal, perianal skin and distal rectum. This lecture concentrates on the common benign conditions that every doctor will see:

- **Haemorrhoidal disease:** symptomatic enlargement, congestion or prolapse of the normal anal vascular cushions. Everyone has haemorrhoidal cushions; "haemorrhoids" as a disease means they cause symptoms.
- **Anal fissure:** a longitudinal tear or ulcer in the anoderm of the lower anal canal, below the dentate line.
- **Anorectal abscess:** a collection of pus in one of the potential spaces around the anus and rectum, most often arising from an infected anal gland.
- **Fistula-in-ano:** an abnormal, epithelialised track connecting the anal canal (or rectum) with the perianal skin, usually the chronic phase of an anorectal abscess.
- **Fournier's gangrene:** a necrotising soft tissue infection of the perineum, perianal region and genitalia, a surgical emergency that may arise from an anorectal source.
- **Rectal prolapse:** protrusion of the rectal wall through the anus, either mucosal (partial) or full thickness (procidentia).

Pruritus ani, anal warts, sexually transmitted proctitis, pilonidal disease and anal and rectal cancers enter the differential diagnosis and are covered here only as far as they affect the diagnosis and management of the common disorders.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Haemorrhoidal disease is among the commonest conditions in surgical practice worldwide. Estimates of its prevalence vary enormously with the definition used and with whether people are questioned, examined or counted only when they seek care, and published figures range from a few per cent to over a third of adults. Prevalence rises with age, peaks in middle life and is similar in men and women, although pregnancy produces a well-recognised surge of symptoms in women.

Anal fissure has an estimated lifetime risk of roughly one in ten and affects young and middle-aged adults of both sexes, as well as infants. Anorectal abscess is more common in men, with a peak in the third and fourth decades. Fistula-in-ano follows drainage of a cryptoglandular abscess in a substantial minority of patients; figures of about one in three are commonly cited, with reported rates from about a quarter to a half depending on follow-up and on how the abscess was drained.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population prevalence data for Nigeria are lacking, but hospital series from teaching hospitals across the country consistently place haemorrhoids, fissure, abscess and fistula among the commonest reasons for surgical outpatient attendance and minor theatre procedures. Several features of local practice deserve emphasis:

- **Late presentation:** patients commonly present after months or years, frequently after self-treatment with herbal preparations, enemas, purgatives or "pile" remedies bought from patent medicine vendors.
- **Cultural labels:** in south-western Nigeria the Yoruba term "jedi-jedi" is used loosely for a range of anorectal and abdominal symptoms attributed to piles. Such labels encourage self-diagnosis, and the clinician must not accept the patient's own diagnosis.
- **Young colorectal cancer:** Nigerian series repeatedly report that a substantial proportion of colorectal cancers occur in patients under 40, and many rectal cancers are first treated as haemorrhoids. Rectal bleeding in an adult of any age must be explained by a full examination, not assumed to be from piles.
- **Infective mimics:** tuberculosis, HIV-related ulceration, amoebiasis, schistosomiasis and sexually transmitted infections must be considered in atypical anorectal disease.
- **Fournier's gangrene:** reported regularly from Nigerian centres, frequently in men with diabetes or after delayed treatment of a perianal abscess.

The old observation (popularised by Denis Burkitt and colleagues) that a high-fibre traditional African diet was associated with fewer "Western" bowel diseases remains instructive. Urbanisation and dietary change are reducing fibre intake in Nigerian cities, and constipation and straining are common drivers of haemorrhoidal and fissure disease in our clinics.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology of the Anorectum`,
      content: `The anal canal is the terminal part of the gastrointestinal tract. The **anatomical anal canal** runs from the anal verge to the dentate (pectinate) line and is only about 2 cm long. The **surgical anal canal**, which matters more in practice, runs from the anal verge to the anorectal ring, the palpable upper border of the sphincter complex where the puborectalis slings the rectum forwards; it measures about 3–4 cm and is shorter anteriorly in women. The anorectal angle created by puborectalis is about 80–90 degrees at rest and straightens during defecation.`,
      subsections: [
        {
          title: `The dentate line and the anal glands`,
          content: `The dentate line marks the junction of endoderm and ectoderm. Above it lie 6–14 longitudinal mucosal folds, the **columns of Morgagni**, whose lower ends are joined by small valves forming the **anal crypts**. Into these crypts open the ducts of the **anal glands**, usually 4–10 in number, most concentrated posteriorly. Many glands send branches into the internal sphincter, and a proportion penetrate it to end in the intersphincteric plane. This is the anatomical basis of the cryptoglandular theory of abscess and fistula.

The dentate line divides the canal into two regions with different embryology, epithelium, blood supply, nerve supply and lymphatic drainage, and the differences explain much of the clinical picture.

| Feature | Above the dentate line | Below the dentate line |
|---|---|---|
| Embryological origin | Endoderm (hindgut) | Ectoderm (proctodeum) |
| Epithelium | Columnar, with a transitional zone just above the line | Modified squamous (anoderm), then hair-bearing skin at the verge |
| Sensation | Visceral; insensitive to pinprick and cutting | Somatic (inferior rectal nerve); exquisitely sensitive |
| Arterial supply | Superior rectal artery | Inferior rectal artery |
| Venous drainage | Superior rectal vein to portal system | Inferior rectal vein to systemic (internal iliac) system |
| Lymphatic drainage | Along the rectal vessels to inferior mesenteric and internal iliac nodes | Superficial inguinal nodes |
| Disease arising here | Internal haemorrhoids, adenocarcinoma | External haemorrhoids, fissure, squamous carcinoma |

The practical consequences are that internal haemorrhoids are painless and can be banded or injected without anaesthesia, whereas any procedure below the dentate line hurts; that a fissure is painful because it lies in somatic territory; and that a lesion of the lower canal drains to the groin, so the inguinal nodes must be examined.`,
        },
        {
          title: `The sphincter complex`,
          content: `- **Internal anal sphincter (IAS):** the thickened distal continuation of the circular smooth muscle of the rectum, about 2–3 mm thick, ending a little above the external sphincter at the intersphincteric groove. It is under autonomic control, is tonically contracted, and provides most of the resting anal pressure (usually quoted as about 50–85%). It relaxes reflexly when the rectum distends (the rectoanal inhibitory reflex).
- **External anal sphincter (EAS):** a cylinder of striated muscle surrounding the IAS, traditionally described in subcutaneous, superficial and deep parts and continuous above with puborectalis. It is supplied by the inferior rectal branch of the pudendal nerve (S2–S4), contributes to resting tone, and provides the voluntary "squeeze" pressure.
- **Puborectalis:** part of levator ani, forming a sling around the anorectal junction from the back of the pubis. It maintains the anorectal angle and is essential to continence of solid stool.
- **Conjoined longitudinal muscle:** the continuation of the longitudinal rectal muscle with fibres from levator ani, running in the intersphincteric space and sending fibres through the EAS to the perianal skin (the corrugator cutis ani). Its fibres also support the anal cushions (Treitz's muscle).

Continence depends on all of these together with the anal cushions, rectal compliance, stool consistency, intact sensation and mental function. The cushions are thought to contribute a measurable share of resting pressure and to provide a fine, watertight seal. Any operation that removes cushion tissue or divides sphincter carries a risk to continence, and this risk is additive over a lifetime: a woman who had an obstetric sphincter injury and later undergoes a fistulotomy may become incontinent from a division that would have been harmless in a young man.`,
        },
        {
          title: `The anal cushions`,
          content: `Three main vascular cushions lie in the submucosa of the upper anal canal, classically in the left lateral, right anterior and right posterior positions (3, 7 and 11 o'clock with the patient in the lithotomy position), although smaller secondary cushions are common. Each consists of a plexus of dilated vascular channels, including direct arteriovenous communications, supported by smooth muscle and connective tissue anchored to the IAS. Because of these arteriovenous connections, bleeding from haemorrhoids is bright red and arterial in character, not venous.

The cushions engorge during straining and coughing, sealing the canal, and they protect the sphincters during defecation. They are a normal structure. Treatment aims to restore their position and reduce symptoms, not to remove all haemorrhoidal tissue.`,
        },
        {
          title: `The perianal and perirectal spaces`,
          content: `Pus from an infected anal gland spreads along tissue planes into potential spaces, and the space it reaches determines the type of abscess:

- **Perianal space:** surrounds the lower anal canal, containing the subcutaneous EAS and the external haemorrhoidal plexus; continuous with the intersphincteric space.
- **Intersphincteric space:** between the IAS and EAS, continuous above with the wall of the rectum.
- **Ischioanal (ischiorectal) fossa:** a pyramidal fat-filled space lateral to the EAS and levator ani, bounded laterally by obturator internus and the ischium. The two fossae communicate behind the anal canal through the **deep postanal space** (of Courtney), which allows a horseshoe abscess.
- **Supralevator (pelvirectal) space:** above levator ani, below the pelvic peritoneum, either side of the rectum.
- **Submucosal space:** beneath the mucosa of the upper anal canal.

The pudendal canal (Alcock's canal) in the lateral wall of the ischioanal fossa carries the pudendal vessels and nerve; deep, careless incisions laterally in the fossa are best avoided.`,
        },
        {
          title: `Physiology of defecation and continence`,
          content: `Faecal continence and defecation are coordinated processes, and an understanding of them explains both the pathogenesis of fissure and haemorrhoids and the risks of surgery.

When stool enters the rectum, rectal distension triggers the **rectoanal inhibitory reflex**: the IAS relaxes briefly, allowing rectal contents to reach the sensitive transitional zone, where they are "sampled" and identified as gas, liquid or solid. At the same time the EAS and puborectalis contract reflexly to hold the contents back. If defecation is socially convenient, the person sits or squats, raises intra-abdominal pressure, and voluntarily relaxes puborectalis and the EAS, straightening the anorectal angle; the rectum empties. If not convenient, voluntary contraction of the EAS and puborectalis returns the contents to the rectum, which accommodates them by receptive relaxation until the urge passes.`,
        },
        {
          title: `Relevance to the common disorders`,
          content: `- **Fissure:** most patients with a chronic fissure have a raised resting anal pressure from IAS hypertonia. Spasm both causes pain and reduces blood flow to the posterior commissure, where anodermal perfusion is poorest, producing an ischaemic ulcer that cannot heal. Treatments that lower resting pressure (nitrates, calcium channel blockers, botulinum toxin, sphincterotomy) heal fissures.
- **Haemorrhoids:** prolonged straining and sitting on the toilet impede venous return from the cushions and stretch their supporting tissue. With age, the anchoring fibres (Treitz's muscle and the elastic network) degenerate, the cushions slide down the canal, and venous congestion, bleeding and prolapse follow.
- **Surgery and continence:** because the IAS provides most resting pressure, division of the IAS (as in sphincterotomy or fistulotomy) mainly threatens control of flatus and liquid stool and can produce passive soiling; division of the EAS and puborectalis threatens control of solid stool.

Anorectal physiology testing (manometry, endoanal ultrasound, pudendal nerve terminal motor latency) is not needed for most patients with common disorders but is valuable before surgery in patients with existing incontinence, previous anal surgery or obstetric injury, and in complex fistula disease.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Anorectal Patient`,
      content: `Most anorectal conditions are diagnosed in the clinic. A patient who says "I have piles" has told you a symptom, not a diagnosis.`,
      subsections: [
        {
          title: `History`,
          content: `Ask specifically about each of the cardinal symptoms:

- **Bleeding:** colour (bright red or dark), relation to stool (on the paper, dripping into the pan, streaked on the stool or mixed in it), quantity, and duration. Bright red blood on the paper or dripping after defecation suggests haemorrhoids or fissure; blood mixed with stool or with mucus suggests a proximal lesion, proctitis or tumour.
- **Pain:** a sharp, tearing pain on defecation that lasts minutes to hours afterwards is typical of fissure. Constant throbbing pain with fever suggests abscess. Sudden severe pain with a tender lump suggests a thrombosed external haemorrhoid or strangulated internal haemorrhoids. Uncomplicated internal haemorrhoids are painless.
- **Lump or prolapse:** whether it appears only at defecation, whether it returns spontaneously or must be pushed back, and whether it is permanently down.
- **Discharge:** mucus (prolapse, haemorrhoids), pus (fistula, abscess), or faecal soiling (incontinence, prolapse).
- **Itching:** common to many conditions and seldom diagnostic by itself.
- **Bowel habit:** constipation, straining, change in habit, diarrhoea, tenesmus, incomplete evacuation and continence.

Then ask about red flag features, past anorectal operations and obstetric history (number of vaginal deliveries, forceps, tears), inflammatory bowel disease, HIV status and risk, diabetes, anticoagulant and antiplatelet drugs, family history of colorectal cancer, and anal intercourse. Ask what has already been taken or inserted, including herbal remedies, enemas and suppositories.`,
        },
        {
          title: `Red flags that demand further investigation`,
          content: `- Change in bowel habit, particularly to looser or more frequent stools
- Dark blood, blood mixed with stool, or mucus with blood
- Weight loss, anaemia or iron deficiency
- Tenesmus or a sensation of incomplete evacuation
- A palpable rectal or abdominal mass
- Age over 40–50 with new rectal bleeding (but in Nigeria young age does not exclude cancer)
- Family history of colorectal cancer or polyposis
- Fissure in an atypical (lateral) position, multiple fissures, or a painless fissure
- Recurrent or complex fistulae, or fistula with diarrhoea (consider Crohn's disease)
- Indurated, ulcerated or warty perianal lesions that do not heal

Any of these requires full colonic evaluation (colonoscopy, or flexible sigmoidoscopy with other imaging) and biopsy of suspicious tissue, whatever anorectal "cause" has been found.`,
        },
        {
          title: `Examination`,
          content: `Explain the examination, obtain consent and always have a chaperone. The left lateral (Sims) position with knees drawn up is standard in our clinics; the prone jack-knife position gives a better view where an adjustable couch is available. Examination follows a fixed sequence:

1. Inspection of the perianal skin with the buttocks gently parted: skin tags, external openings of fistulae, excoriation, warts, ulcers, abscess, prolapse and soiling. Gentle eversion of the anal margin reveals a fissure or a sentinel tag.
2. Ask the patient to strain to reveal prolapse of haemorrhoids or rectum; a full-thickness prolapse may be shown only while straining on a commode.
3. Palpation of the perianal skin for induration, tenderness and fistula cords.
4. Digital rectal examination for tone, squeeze, tenderness, induration, masses, the prostate or cervix, and blood or mucus on the glove. Internal haemorrhoids are not palpable unless thrombosed.
5. Proctoscopy to see the lower rectum and anal canal, haemorrhoids (which bulge into the lumen as the instrument is withdrawn), internal fistula openings and anal lesions.
6. Rigid sigmoidoscopy to about 15–20 cm, or flexible sigmoidoscopy, to exclude proctitis and rectal tumour.

When a patient has the typical history of an acute fissure and is in severe pain, digital examination and proctoscopy should be deferred: the diagnosis is made by gentle inspection, and the full examination is completed when pain has settled or under anaesthesia. Never omit a digital examination in a patient with rectal bleeding simply because "it is piles".`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Main use | Points of interpretation |
|---|---|---|
| Full blood count | Bleeding, sepsis | Iron deficiency anaemia is rarely due to haemorrhoids alone; look for another source |
| Blood glucose, HbA1c | Abscess, Fournier's gangrene | Undiagnosed diabetes is common in patients with perianal sepsis |
| HIV test (with consent) | Atypical ulcers, recurrent sepsis, warts | Changes the differential and the healing expectations |
| Colonoscopy | Red flags, age, family history | Required before haemorrhoid surgery when red flags are present |
| Endoanal ultrasound | Sphincter defects, fistula tracks | Operator dependent; excellent for sphincter integrity |
| MRI pelvis (fistula protocol) | Complex or recurrent fistula, Crohn's disease | Reference standard for mapping tracks and hidden extensions |
| CT pelvis | Deep or supralevator abscess, Fournier's gangrene | Shows gas and extent; useful when MRI is unavailable |
| Anorectal manometry | Fissure in women, incontinence, pre-operative assessment | Low pressures warn against sphincter division |
| Biopsy | Atypical fissure, ulcer, chronic fistula, warty lesions | Histology for carcinoma, tuberculosis, Crohn's disease, dysplasia |`,
        },
      ],
    },
    {
      title: `Haemorrhoidal Disease: Pathophysiology and Classification`,
      content: `Haemorrhoids become symptomatic when the anal cushions enlarge, congest and slide downwards. The **sliding anal lining theory** holds that the connective tissue and smooth muscle supporting the cushions degenerate with age and repeated shear stress, so the cushions descend and prolapse. Contributing factors include chronic straining, constipation, prolonged sitting on the toilet (including reading or using a phone), low dietary fibre, pregnancy, raised intra-abdominal pressure, and possibly hereditary weakness of connective tissue. Portal hypertension produces **anorectal varices**, which are distinct from haemorrhoids and must not be treated by haemorrhoidectomy.`,
      subsections: [
        {
          title: `Internal, external and mixed haemorrhoids`,
          content: `- **Internal haemorrhoids** arise above the dentate line and are covered by mucosa. They present with painless bright red bleeding and prolapse, and may cause mucus discharge, soiling and itching.
- **External haemorrhoids** arise from the inferior haemorrhoidal plexus below the dentate line and are covered by anoderm or skin. They are usually symptomless until they thrombose, when they cause sudden, severe pain and a tender bluish lump.
- **Mixed (interno-external) haemorrhoids** involve both plexuses.
- **Skin tags** are fibrosed residues of previous swelling or thrombosis; they cause hygiene problems but do not bleed.`,
        },
        {
          title: `Goligher grading of internal haemorrhoids`,
          content: `| Grade | Description | Usual first-line treatment |
|---|---|---|
| I | Bleed but do not prolapse; visible on proctoscopy | Dietary fibre, fluids, toilet habits; office treatment if bleeding persists |
| II | Prolapse on straining and reduce spontaneously | Conservative measures plus rubber band ligation (or sclerotherapy) |
| III | Prolapse and require manual reduction | Rubber band ligation for many; haemorrhoidectomy or other procedure if this fails or prolapse is large |
| IV | Permanently prolapsed, cannot be reduced | Surgical treatment (usually excisional haemorrhoidectomy) |

The Goligher grade describes only prolapse. It says nothing about bleeding, pain, the size of the external component or the patient's quality of life, which is why treatment is guided by symptoms as well as grade. Alternative scores, such as the BPRST classification and symptom severity scores, are used in research but are not required for clinical practice or examinations.`,
        },
        {
          title: `Differential diagnosis of "piles"`,
          content: `| Condition | Distinguishing features |
|---|---|
| Rectal carcinoma | Blood mixed with stool, change in habit, tenesmus, weight loss, mass on digital examination or sigmoidoscopy |
| Anal carcinoma | Indurated, ulcerated or warty lesion; bleeding and pain; inguinal nodes |
| Anal fissure | Pain on defecation out of proportion to the bleeding; posterior midline tear |
| Rectal prolapse | Concentric mucosal folds, full thickness on palpation, lax sphincter |
| Rectal polyp | Pedunculated or sessile lesion above the canal; may prolapse in children |
| Hypertrophied anal papilla | Firm, white, pointed fibrous projection at the dentate line, often with a fissure |
| Perianal haematoma (thrombosed external haemorrhoid) | Acute, tender, bluish lump at the anal margin, covered by skin |
| Anorectal varices | Portal hypertension; varices in the rectum, separate from the cushions |
| Condylomata acuminata | Multiple warty lesions on perianal skin and in the canal |`,
        },
      ],
    },
    {
      title: `Haemorrhoids: Management and Emergencies`,
      content: `Treatment follows a stepwise ladder from lifestyle and dietary measures to office procedures and then surgery. All patients, whatever the grade, should receive the conservative measures, because they reduce recurrence after any procedure. Before any procedure, make sure that the bleeding is truly from the haemorrhoids, that red flags have been addressed and that coagulation is safe.`,
      subsections: [
        {
          title: `Conservative and medical treatment`,
          content: `- **Fibre and fluids:** increase dietary fibre (vegetables, fruit, beans, whole grains) and add a bulk laxative such as ispaghula husk 3.5 g sachet once or twice daily by mouth with plenty of water. A meta-analysis of randomised trials has shown that fibre reduces bleeding and persisting symptoms by about half.
- **Toilet habits:** avoid straining and prolonged sitting on the toilet; respond promptly to the urge; a footstool to raise the knees mimics squatting.
- **Stool softeners:** lactulose (for example 15 mL twice daily by mouth, adjusted to effect) where fibre alone is insufficient.
- **Topical preparations:** local anaesthetic and mild corticosteroid creams and suppositories give short-term symptom relief but do not treat the cause; prolonged steroid use thins the perianal skin.
- **Phlebotonics (flavonoids):** micronised purified flavonoid fraction and similar agents are widely used, including in Nigeria, and may modestly reduce bleeding and symptoms in acute episodes; guidance on their role differs, with European guidelines more supportive than American ones.
- **Warm sitz baths:** soothe acute symptoms and help relax the sphincter.`,
        },
        {
          title: `Rubber band ligation`,
          content: `Rubber band ligation (RBL) is the most effective office treatment for grade I–III internal haemorrhoids and is the standard first procedure for grade II and many grade III haemorrhoids. Through a proctoscope, the redundant mucosa at the apex of the haemorrhoid, at least 1–2 cm above the dentate line, is drawn into a ligator by forceps or suction, and an elastic band is released around its base. The banded tissue necroses and sloughs after about 5–10 days, leaving a scar that fixes the mucosa to the underlying tissue.

- One to three haemorrhoids may be banded per session; sessions are repeated at intervals of about 4–6 weeks as needed.
- A band placed too low, near or below the dentate line, causes severe pain; it must be removed at once.
- **Complications:** discomfort and a feeling of fullness (common), vasovagal symptoms, secondary bleeding when the slough separates at about 7–10 days (more serious in patients on anticoagulants or antiplatelet drugs), thrombosis of external haemorrhoids, urinary retention, and rarely **pelvic sepsis**.
- **Pelvic sepsis** is rare but potentially fatal. The warning triad is increasing perineal or pelvic pain, fever and urinary retention after banding. It needs urgent assessment, broad-spectrum intravenous antibiotics, imaging and, if necessary, examination under anaesthesia and debridement.
- RBL is relatively contraindicated in patients who cannot stop anticoagulants, in immunosuppressed patients, and in patients with portal hypertension.`,
        },
        {
          title: `Injection sclerotherapy and other office methods`,
          content: `- **Injection sclerotherapy:** 3–5 mL of 5% phenol in almond (or arachis) oil is injected submucosally into the base of each haemorrhoid above the dentate line, producing fibrosis that fixes the mucosa. It is cheap, quick and useful for bleeding grade I and II haemorrhoids, and is relatively safer than banding in patients who cannot stop anticoagulants. Injection must not go too deep: anterior injections in men have caused prostatitis, urinary retention and impotence, and very rarely rectovaginal fistula and necrotising sepsis have been reported. Phenol in arachis oil is avoided in patients with peanut allergy.
- **Infrared coagulation and bipolar diathermy:** coagulate the submucosal vessels; good for bleeding small haemorrhoids, less effective for prolapse.
- **Cryotherapy:** abandoned because of pain and profuse discharge.
- **Manual anal dilatation (Lord's procedure):** abandoned because uncontrolled sphincter disruption causes incontinence.`,
        },
        {
          title: `Excisional haemorrhoidectomy`,
          content: `**Indications:** grade IV haemorrhoids, grade III haemorrhoids that fail or are unsuitable for office treatment, large external components or mixed haemorrhoids, symptomatic recurrence after banding, and coexisting conditions that need surgery (for example a fissure or fistula).

- **Milligan–Morgan (open) haemorrhoidectomy:** the standard operation in most of the Commonwealth. Each of the three primary haemorrhoids is grasped, a V-shaped skin incision is made at its external part, and the haemorrhoid is dissected off the IAS up to its pedicle, which is transfixed and ligated before excision. The wounds are left open to heal by secondary intention.
- **Ferguson (closed) haemorrhoidectomy:** popular in North America; the mucosal and skin defects are closed with absorbable sutures.
- **Energy devices:** bipolar vessel sealing and ultrasonic dissection shorten operating time and may reduce early pain, at greater cost.

**Operative principles** are to identify and preserve the IAS (its white transverse fibres in the wound bed), to preserve adequate **mucocutaneous bridges** of anoderm between the excision sites to prevent stenosis, to ligate pedicles securely, and to excise no more than is needed. A short course of oral metronidazole after surgery has been reported to reduce postoperative pain in some trials, but practice varies.

**Complications:**

| Timing | Complication | Notes |
|---|---|---|
| Early | Pain | Commonest complaint; multimodal analgesia, stool softeners, sitz baths, topical agents |
| Early | Urinary retention | Common after anorectal surgery; limit intravenous fluids, good analgesia, catheterise if needed |
| Early | Reactionary haemorrhage (within 24 hours) | Slipped ligature; return to theatre if heavy |
| About 7–10 days | Secondary haemorrhage | Usually infection of the pedicle; admit, antibiotics, tamponade, sometimes examination under anaesthesia |
| Late | Anal stenosis | Inadequate skin bridges; dilators, or anoplasty for established stricture |
| Late | Incontinence | Sphincter injury or excessive cushion removal; usually minor, to flatus or liquid |
| Late | Recurrence, skin tags, fissure | Recurrence is less frequent than after other procedures |`,
        },
        {
          title: `Stapled and Doppler-guided procedures`,
          content: `- **Stapled haemorrhoidopexy (procedure for prolapse and haemorrhoids, PPH; Longo's operation):** a circumferential band of mucosa and submucosa is excised above the haemorrhoids with a circular stapler, lifting the cushions back into the canal and interrupting some of the feeding vessels. It causes less early pain and allows faster return to work, but recurrence and re-intervention are more frequent than after excisional haemorrhoidectomy. Rare but serious complications include rectovaginal fistula, rectal perforation, pelvic sepsis, persistent pain and urgency. It is unsuitable for large external components.
- **Doppler-guided haemorrhoidal artery ligation (HAL or DG-HAL), with recto-anal repair (mucopexy):** a Doppler probe in a proctoscope locates the terminal branches of the superior rectal artery, which are ligated; prolapse is addressed by a running mucopexy suture. It is relatively painless, but costs more and recurrence is higher than with excision.

**Evidence:** in the UK multicentre eTHoS trial (Lancet 2016), traditional excisional haemorrhoidectomy gave better quality of life and fewer recurrences over two years than stapled haemorrhoidopexy for grade II–IV haemorrhoids, at the cost of more early pain. In the HubBLe trial (Lancet 2016), haemorrhoidal artery ligation for grade II–III haemorrhoids produced fewer recurrences than repeated rubber band ligation, but rubber band ligation was considerably cheaper and was judged the more cost-effective first option. For most Nigerian hospitals, where staplers and Doppler kits are expensive and often unavailable, banding and conventional haemorrhoidectomy remain the mainstays.`,
        },
        {
          title: `Acute thrombosed external haemorrhoid`,
          content: `Also called perianal haematoma, this is thrombosis within the inferior (external) haemorrhoidal plexus, typically after straining or heavy lifting. The patient presents with sudden, severe anal pain and a tense, tender, bluish lump at the anal margin, covered by skin.

- **Within about 72 hours of onset**, when pain is at its peak, excision of the thrombosed haemorrhoid under local anaesthetic (an elliptical excision of the overlying skin and clot) gives faster relief and fewer recurrences than conservative care. Simple incision and evacuation of the clot is less effective because the clot reforms and the skin edges seal.
- **After about 72 hours**, pain is already subsiding and the clot organises; conservative treatment with analgesia, stool softeners, sitz baths and topical agents is preferred.
- Spontaneous rupture with a little bleeding is common and is managed conservatively.`,
        },
        {
          title: `Strangulated (prolapsed, thrombosed) internal piles`,
          content: `Here grade III or IV internal haemorrhoids prolapse and are gripped by the sphincter, so they become oedematous and thrombosed, and may ulcerate or become gangrenous. The patient presents with severe pain, a large irreducible, tense, tender, dusky mass circumferentially at the anus, and often urinary retention.

Management is usually conservative initially: bed rest, analgesia (opioids may be needed), stool softeners, ice packs or cold compresses, elevation of the foot of the bed, and topical applications. Hypertonic solutions such as granulated sugar or magnesium sulphate paste reduce oedema. Many surgeons now perform **urgent haemorrhoidectomy** in fit patients when facilities and expertise allow, because published series suggest that emergency excision is safe in experienced hands and avoids a second admission; the old fear of portal pyaemia has not been borne out. The tissue planes are, however, distorted by oedema, so the surgeon must take particular care to preserve anoderm and avoid stenosis. Gangrene and sepsis require debridement.`,
        },
      ],
    },
    {
      title: `Anal Fissure`,
      content: `An anal fissure is a longitudinal tear or ulcer in the anoderm, extending from just below the dentate line to the anal verge. It is one of the commonest causes of severe anal pain.`,
      subsections: [
        {
          title: `Pathogenesis`,
          content: `The initiating event is usually trauma from passage of a hard stool, but sometimes diarrhoea, childbirth or anal intercourse. In most patients the fissure then fails to heal because of a self-perpetuating cycle:

1. Pain on defecation causes spasm of the internal sphincter and raised resting pressure.
2. Spasm compresses the small arterioles that pass through the IAS to supply the anoderm.
3. The posterior midline is relatively poorly perfused even in normal people, so spasm makes it ischaemic.
4. Ischaemia prevents healing, the ulcer persists, and each defecation renews the pain and spasm.

This explains the classic **posterior midline** location (about 90% of fissures). An anterior midline fissure is more frequent in women, particularly after childbirth, and is often associated with normal or low sphincter pressures rather than hypertonia, which matters when choosing treatment.`,
        },
        {
          title: `Clinical features`,
          content: `The cardinal symptom is sharp, cutting or tearing pain during defecation, often described as "passing broken glass", followed by a deep, burning ache for minutes to hours. There is usually a small amount of bright red blood on the paper. Patients fear defecation, become constipated, and the hard stool aggravates the fissure. Inspection with gentle parting of the buttocks usually shows the tear.

- **Acute fissure:** present for less than about 6 weeks; a fresh, shallow, clean tear with sharp edges.
- **Chronic fissure:** present for more than about 6 weeks (some guidelines say 8), or with chronic features: indurated, rolled edges; visible horizontal white fibres of the IAS in the base; a **sentinel tag** (skin tag) at the lower end; and a **hypertrophied anal papilla** at the upper end. The sentinel tag, fissure and papilla together form the classic triad.

Examination should be gentle; if the patient is in agony, digital examination and proctoscopy may be postponed, but the rectum must be examined later, under anaesthesia if necessary.`,
        },
        {
          title: `Atypical fissures`,
          content: `A fissure that is lateral, multiple, painless, very large or deep, or that fails to heal with appropriate treatment is **atypical** and needs investigation and biopsy. Causes include:

| Cause | Clues |
|---|---|
| Crohn's disease | Broad, painless, undermined ulcers; skin tags; fistulae; bowel symptoms |
| Tuberculosis | Undermined edges, chronic course, pulmonary or abdominal tuberculosis, HIV |
| HIV-associated ulcer | Deep, painful ulcers, often proximal; low CD4 count |
| Syphilis (primary chancre) | Indurated, often painless ulcer; may be multiple or "kissing"; serology |
| Herpes simplex | Multiple painful vesicles and shallow ulcers |
| Anal squamous carcinoma | Indurated, everted or ulcerated mass; inguinal nodes |
| Leukaemia or lymphoma | Systemic features, abnormal blood count |`,
        },
        {
          title: `Management of acute fissure`,
          content: `Most acute fissures heal with conservative treatment, the principle being to soften stool and reduce pain and spasm:

- High-fibre diet, bulk laxative and adequate fluid intake to produce soft, formed stools
- Warm sitz baths two or three times daily and after defecation
- Topical local anaesthetic (for example lidocaine 2–5% gel) before defecation for short-term relief
- Simple oral analgesia; avoid codeine, which constipates

Conservative measures heal roughly half of acute fissures. If symptoms persist beyond a few weeks, pharmacological sphincter relaxation is added.`,
        },
        {
          title: `Pharmacological sphincterotomy`,
          content: `These "chemical sphincterotomy" agents lower resting pressure temporarily, improving blood flow while the fissure heals. They are first-line for chronic fissure in most guidelines.

| Agent | Typical regimen | Advantages | Drawbacks |
|---|---|---|---|
| Glyceryl trinitrate ointment 0.2–0.4% | Applied to the anal margin twice daily for 6–8 weeks | Inexpensive; widely available | Headache in a substantial proportion; postural hypotension; avoid with phosphodiesterase inhibitors; recurrence after stopping |
| Diltiazem 2% (or nifedipine 0.2–0.3%) ointment | Twice daily for 6–8 weeks | Efficacy similar to GTN with fewer headaches | Local itching; often has to be compounded locally |
| Botulinum toxin A | Injected into the IAS under local or brief anaesthesia; doses in trials range widely (roughly 20–100 units) | Effective second-line before surgery; temporary | Transient incontinence to flatus; cost; recurrence |

Healing rates for chronic fissure with topical agents are typically reported at around half to two-thirds, with recurrences after stopping. Topical agents can be combined with fibre and sitz baths. For a resident, the important principles are that these drugs work by relaxing the IAS, that they are reversible, and that they avoid the permanent, if small, risk of incontinence carried by surgery.`,
        },
        {
          title: `Lateral internal sphincterotomy`,
          content: `Lateral internal sphincterotomy (LIS) is the **gold standard operation** for chronic anal fissure that has failed medical treatment, with healing rates generally above 90%, considerably higher than any drug. It may be offered earlier to patients who prefer a definitive procedure after counselling.

- The IAS is divided in the lateral position (usually left or right lateral), not in the midline, because a posterior midline sphincterotomy leaves a groove (the "keyhole deformity") that causes soiling.
- The division is limited to the length of the fissure or to the dentate line, whichever is shorter ("tailored" sphincterotomy), rather than the whole height of the IAS.
- It may be done by an **open** technique (incision in the intersphincteric groove, IAS fibres elevated and divided under vision) or a **closed** (subcutaneous) technique with a narrow blade introduced in the intersphincteric plane.
- The sentinel tag and hypertrophied papilla may be excised at the same time; the fissure itself does not need excision.
- **Complications:** minor incontinence to flatus or soiling (reported in a small but real minority, mostly temporary), haematoma, abscess or fistula at the sphincterotomy site, and recurrence.

**Caution:** women with an anterior or postpartum fissure, patients with previous anal surgery or obstetric sphincter injury, patients with diarrhoea or established incontinence, and the elderly are at higher risk of incontinence. Anorectal manometry and endoanal ultrasound are valuable before surgery in these patients, and those with normal or low pressures are better treated by **anal advancement flap** (fissurectomy with a V–Y or house flap) or botulinum toxin than by LIS.`,
        },
      ],
    },
    {
      title: `Anorectal Abscess`,
      content: `An anorectal abscess is a collection of pus in the perianal or perirectal spaces. It is the acute phase of a disease whose chronic phase is fistula-in-ano. Most are **cryptoglandular**: an anal gland at the dentate line becomes blocked and infected, and pus tracks along the planes described above.`,
      subsections: [
        {
          title: `Aetiology`,
          content: `- **Cryptoglandular (the large majority):** infection of the anal glands. Bacteria are usually mixed gut organisms such as Escherichia coli, Bacteroides and other anaerobes, and enterococci; skin organisms such as Staphylococcus aureus suggest a skin source rather than a gland and a lower chance of fistula.
- **Specific causes:** Crohn's disease, tuberculosis, HIV infection and other immunosuppression, trauma (including foreign bodies and anal intercourse), malignancy, radiotherapy, and post-surgical infection.
- **Predisposing factors:** diabetes mellitus, obesity, immunosuppression (including chemotherapy and steroids), and possibly prolonged sitting.`,
        },
        {
          title: `Classification by anatomical space`,
          content: `| Type | Approximate frequency | Clinical features |
|---|---|---|
| Perianal | Commonest (around half or more) | Tender, fluctuant, red swelling at the anal margin |
| Ischioanal (ischiorectal) | Common (about a quarter) | Diffuse, brawny, tender swelling of the buttock; systemic upset; fluctuation late |
| Intersphincteric | Less common | Severe pain, little external swelling; tender mass on digital examination |
| Supralevator | Rare | Pelvic or rectal pain, fever, urinary symptoms; tender mass high on digital examination; may arise from pelvic disease |
| Submucosal | Rare | Tender swelling of the upper canal felt on digital examination |
| Horseshoe | Uncommon | Spreads from the deep postanal space to one or both ischioanal fossae |

Relative frequencies vary considerably between published series; the order (perianal, then ischioanal, then intersphincteric and supralevator) is the important point.`,
        },
        {
          title: `Clinical features and diagnosis`,
          content: `Patients complain of constant, throbbing perianal pain worsened by sitting and walking, often with fever and malaise. A superficial abscess is obvious as a tender, red, fluctuant swelling. Deep abscesses (intersphincteric, ischioanal, supralevator) may show little on the surface, and the diagnosis rests on severe pain, fever and tenderness or a mass on digital examination. Unexplained severe anal pain with fever is a deep abscess until proved otherwise.

Imaging is unnecessary for the typical perianal abscess. CT or MRI helps when a deep or supralevator abscess is suspected, in recurrent sepsis, in Crohn's disease, or when the examination under anaesthesia is inconclusive. Blood glucose should be checked in every patient, and an HIV test offered.`,
        },
        {
          title: `Management principles`,
          content: `The fundamental rule is that an anorectal abscess requires **prompt surgical drainage**. Waiting for fluctuation is wrong: the fat of the ischioanal fossa is under tension and the pus spreads, sometimes producing necrotising infection. Antibiotics alone do not cure an abscess.

1. Resuscitate and treat sepsis if present; check glucose and control diabetes.
2. Under general or regional anaesthesia (local anaesthesia only for small superficial abscesses), examine the anorectum, including proctoscopy.
3. Make an incision over the point of maximal fluctuation, as close to the anal verge as possible (to keep any subsequent fistula short), large enough to allow free drainage. A cruciate incision with trimming of the skin edges, or a radial incision, are both used.
4. Break down loculi gently with a finger, send pus for culture, and irrigate.
5. Do not probe vigorously for an internal opening in acute sepsis; false passages are easily created. If a superficial, low fistula is obvious, experienced surgeons may perform primary fistulotomy, but this should be avoided by the inexperienced and wherever the sphincter involvement is uncertain.
6. If an obvious track passes through a significant amount of sphincter, place a **loose (draining) seton** and plan definitive treatment later.
7. Packing of the cavity after drainage is traditional, but randomised evidence suggests it is painful and does not improve healing, and many units now avoid routine packing.

Intersphincteric abscesses are drained into the anal canal by dividing the IAS over them. Supralevator abscesses are drained according to their origin: those arising from an intersphincteric source are drained into the rectum, while those arising from an ischioanal source are drained through the perineum; draining by the wrong route creates an iatrogenic extrasphincteric fistula. A supralevator abscess arising from pelvic disease (diverticulitis, appendicitis, Crohn's disease) is drained by an image-guided percutaneous or transabdominal route, and the pelvic cause is treated in its own right.`,
        },
        {
          title: `Antibiotics and aftercare`,
          content: `Antibiotics are added to drainage, not used instead of it, in patients with extensive cellulitis, systemic sepsis, diabetes, immunosuppression (including HIV with a low CD4 count and neutropenia), prosthetic heart valves or other implanted devices, or valvular heart disease. A typical empirical regimen in a septic patient is an intravenous broad-spectrum combination covering gut aerobes and anaerobes (for example a cephalosporin with metronidazole 500 mg intravenously 8-hourly), adjusted to culture and the local antibiogram. Some recent studies suggest that a short postoperative course may reduce later fistula formation after drainage of an uncomplicated abscess, but the evidence is inconsistent and routine use is not established.

After drainage, the patient uses warm sitz baths or showers, takes analgesia and stool softeners, and is reviewed until healed. Recurrence or persistent discharge suggests a fistula or inadequate drainage and requires examination under anaesthesia. Neutropenic patients may have little or no pus because they cannot mount a neutrophil response; they need early broad-spectrum antibiotics and drainage of any collection.`,
        },
      ],
    },
    {
      title: `Fistula-in-Ano: Classification and Assessment`,
      content: `A fistula-in-ano is an abnormal track lined by granulation tissue (and later partly by epithelium) connecting an **internal opening** in the anal canal, usually at a crypt on the dentate line, with one or more **external openings** on the perianal skin. Most arise after a cryptoglandular abscess, either drained surgically or burst spontaneously. The patient complains of intermittent or persistent discharge of pus, blood or faecal material from a small opening near the anus, with recurrent painful swelling when the external opening closes over and an abscess re-forms. There may be a history of an abscess or several.

Not every perianal sinus is a cryptoglandular fistula. Consider Crohn's disease, tuberculosis, hidradenitis suppurativa, pilonidal disease, actinomycosis, lymphogranuloma venereum, trauma, foreign body, radiation, and malignancy (both carcinoma arising in a chronic fistula and a carcinoma presenting as a fistula).`,
      subsections: [
        {
          title: `Parks classification`,
          content: `Parks, Gordon and Hardcastle (1976) classified fistulae by the relationship of the primary track to the sphincters.

| Type | Course of the track | Approximate frequency | Implication |
|---|---|---|---|
| Intersphincteric | In the intersphincteric plane, through the IAS only, to the perianal skin | Commonest (about half or more) | Usually safe for fistulotomy |
| Trans-sphincteric | Through both IAS and EAS into the ischioanal fossa, then to the skin | About a quarter to a third | Low ones may be laid open; high ones need sphincter-saving methods |
| Suprasphincteric | Up the intersphincteric plane, over puborectalis, down through levator ani and the ischioanal fossa | Uncommon (about a fifth in Parks' specialist referral series, far fewer in general practice) | Complex; never lay open |
| Extrasphincteric | From the rectum, outside the whole sphincter complex, through levator ani to the skin | Rare | Usually iatrogenic or from pelvic disease, Crohn's disease or trauma |

A **superficial (subcutaneous)** fistula, running beneath the anoderm without involving sphincter muscle, is often added. Secondary extensions are important: tracks may branch, run upwards in the intersphincteric plane, or form a horseshoe through the deep postanal space.`,
        },
        {
          title: `Simple versus complex fistula`,
          content: `For practical decisions the most useful division is between **simple** and **complex** fistulae.

- **Simple:** low intersphincteric or low trans-sphincteric fistulae crossing less than about 30% of the external sphincter, with a single track, in a patient with normal continence and no risk factors.
- **Complex:** trans-sphincteric fistulae involving more than about 30% of the EAS, suprasphincteric and extrasphincteric fistulae, horseshoe fistulae, multiple tracks, anterior fistulae in women (where the sphincter is short), recurrent fistulae, and those associated with Crohn's disease, tuberculosis, radiation, malignancy, existing incontinence or HIV with poor immune function.

The surgeon's single most important decision in fistula surgery is how much sphincter lies below the track, because only that portion can be divided safely.`,
        },
        {
          title: `Goodsall's rule`,
          content: `Goodsall's rule predicts the position of the internal opening from that of the external opening. Imagine a transverse line drawn through the centre of the anus with the patient in the lithotomy position:

- An external opening **anterior** to the line usually leads by a short, **straight, radial** track to the nearest crypt.
- An external opening **posterior** to the line usually leads by a **curved** track to an internal opening in the **posterior midline**.
- **Exception:** an anterior external opening more than about 3 cm from the anal verge may behave like a posterior one, curving back to the posterior midline.

Studies show that the rule is reasonably accurate for posterior openings but less reliable for anterior ones, particularly in women and in Crohn's disease. It is a guide to where to look, not a substitute for careful examination.`,
        },
        {
          title: `Assessment of a fistula`,
          content: `- **Clinical examination:** note the number and position of external openings, the distance from the verge, palpable cords, induration and the internal opening on digital examination (often felt as a small nodule or pit), and sphincter tone. Perform proctosigmoidoscopy to exclude proctitis.
- **Examination under anaesthesia (EUA):** the definitive assessment for most fistulae. Gentle probing from the external opening, injection of hydrogen peroxide or dilute methylene blue through the external opening to reveal the internal opening, and palpation to assess sphincter involvement. Never force a probe; false passages create new fistulae.
- **MRI (pelvic, fistula protocol):** the reference standard for complex, recurrent and Crohn's fistulae; it shows the primary track, secondary extensions, horseshoe spread and hidden abscesses. The St James's University Hospital MRI classification (grades 1–5) relates MRI findings to Parks types and abscesses.
- **Endoanal ultrasound:** a cheaper alternative in experienced hands, enhanced by hydrogen peroxide injection; excellent for sphincter integrity.
- **Fistulography:** largely superseded; still useful for extrasphincteric tracks and in centres without MRI.
- **Biopsy of the track** in chronic or atypical disease, to exclude Crohn's disease, tuberculosis and carcinoma.`,
        },
      ],
    },
    {
      title: `Fistula-in-Ano: Operative Management`,
      content: `The aims of fistula surgery are to eradicate the primary track and its extensions, to prevent recurrence and, above all, to **preserve continence**. A cured fistula in an incontinent patient is a failure. The choice of operation depends on the anatomy of the track, the amount of sphincter involved, the sex and obstetric history of the patient, previous surgery, pre-existing continence, and the presence of Crohn's disease or other specific disease.`,
      subsections: [
        {
          title: `Fistulotomy (laying open)`,
          content: `Fistulotomy remains the most effective treatment for **simple** fistulae, with healing rates above 90% in most series. A probe is passed through the track from external to internal opening, and the tissue overlying it is divided, laying the track open. The granulation tissue is curetted, and the wound edges are trimmed so it heals from the base. **Marsupialisation**, suturing the edges of the opened track to the wound edges, reduces wound size and may speed healing.

Fistulotomy is suitable for superficial, intersphincteric and low trans-sphincteric fistulae in patients with normal continence. It should be avoided, or used only after careful assessment, in anterior fistulae in women, in high trans-sphincteric and above, in Crohn's disease with active proctitis, and in patients with existing weakness of the sphincter. Fistulectomy (coring out the track) creates a larger defect and has no clear advantage over fistulotomy.`,
        },
        {
          title: `Setons`,
          content: `A seton is a thread or band passed through the fistula track, around the sphincter, and tied.

- **Loose (draining) seton:** controls sepsis by keeping the track open; used in acute sepsis, as a first stage before a definitive operation, as long-term palliation in Crohn's disease, and in high fistulae where the anatomy is unclear. It allows the track to mature and fibrose.
- **Cutting seton:** tightened progressively (or of elastic material) so that it cuts slowly through the sphincter, allowing fibrosis behind it, in theory reducing separation of the muscle ends. Cure rates are high, but incontinence is not trivial and pain is greater; many colorectal surgeons now use cutting setons sparingly.
- **Kshara sutra:** a seton impregnated with alkaline herbal preparations, derived from Ayurvedic practice in South Asia, acts as a chemical cutting seton; randomised comparisons with fistulotomy have been reported, but it is not standard in Nigerian surgical practice.

Materials include silk, nylon, silastic vessel loops and, in low-resource settings, rubber strips. Setons must be tied loosely enough to be comfortable and replaced if they cut through unintentionally.`,
        },
        {
          title: `Sphincter-preserving procedures`,
          content: `For complex fistulae the surgeon chooses a sphincter-saving technique. None has the cure rate of fistulotomy, and repeated procedures may be needed.

| Procedure | Principle | Comments |
|---|---|---|
| Endorectal (mucosal) advancement flap | Excise or close the internal opening and cover it with a flap of mucosa, submucosa and some IAS advanced from above | Widely used; success often reported in the range of about 60–80%; risk of minor incontinence |
| Ligation of the intersphincteric fistula tract (LIFT) | Through an intersphincteric incision, the track is ligated and divided close to the IAS; the outer track is curetted | Described by Rojanasakul in 2007; avoids muscle division; best for mature trans-sphincteric tracks |
| Fibrin glue | Track curetted and filled with glue | Very safe, but success low and inconsistent |
| Anal fistula plug | Bioprosthetic plug pulled through the track | Safe; variable, generally modest success; expensive |
| Video-assisted anal fistula treatment (VAAFT) | Fistuloscope for diagnosis, cautery of the track and closure of internal opening | Expensive equipment; moderate success |
| Fistula laser closure (FiLaC) | Laser energy obliterates the track | Expensive; moderate success |
| Fistulotomy with primary sphincter repair | Lay open and immediately repair the divided sphincter | Selected patients in specialist units |

The common principle of these procedures is to close the internal opening securely and deal with the track while leaving the sphincters intact. Sepsis must be controlled first, usually with a loose seton for several weeks.`,
        },
        {
          title: `Complications and recurrence`,
          content: `- **Recurrence:** commonly due to a missed internal opening or secondary track, premature skin closure over the wound (bridging), inadequate drainage, or unrecognised specific disease such as Crohn's disease or tuberculosis.
- **Incontinence:** from division of too much sphincter, keyhole deformity after posterior midline division, or flap procedures; more likely in women, the elderly and after previous surgery.
- **Bleeding, urinary retention, wound infection and pain** are usually minor.
- **Carcinoma** arising in a long-standing fistula is rare but should be suspected when a chronic fistula changes character, becomes hard or produces mucinous discharge; biopsy is mandatory.

Healing of a fistulotomy wound takes several weeks. Wounds are kept clean with sitz baths or showers, and the surgeon reviews them to prevent bridging of the skin before the base has filled in.`,
        },
        {
          title: `Crohn's and tuberculous perianal disease`,
          content: `**Perianal Crohn's disease** produces fistulae, abscesses, broad fissures, oedematous skin tags and strictures. Principles are to drain sepsis and place loose setons, treat rectal inflammation medically (antibiotics such as metronidazole or ciprofloxacin, immunomodulators and anti-TNF agents such as infliximab, under gastroenterology care), and avoid aggressive surgery. Fistulotomy is reserved for simple, low fistulae without active proctitis. Faecal diversion and proctectomy are reserved for refractory, destructive disease.

**Tuberculous fistula** is well recognised in Nigeria and other endemic countries and is easily mistaken for cryptoglandular disease. Clues include multiple or recurrent fistulae, undermined edges, profuse discharge and associated pulmonary or abdominal tuberculosis, often with HIV. Biopsy of the track for histology, with culture or molecular testing (such as Xpert MTB/RIF) of tissue, establishes the diagnosis. Treatment is a standard antituberculous regimen, with surgery reserved for residual tracks once the infection is controlled.`,
        },
      ],
    },
    {
      title: `Fournier's Gangrene and Other Anorectal Emergencies`,
      content: `Fournier's gangrene is a polymicrobial **necrotising fasciitis** of the perineum, perianal region and external genitalia. It spreads rapidly along fascial planes (Colles' fascia in the perineum, Dartos fascia of the scrotum and penis, and Scarpa's fascia of the abdominal wall) and is a surgical emergency with substantial mortality, reported widely across series and higher with late presentation, sepsis and comorbidity. The source is anorectal (perianal abscess, fistula, haemorrhoid procedures), urogenital (urethral stricture, catheter trauma, epididymitis) or cutaneous. Risk factors include diabetes mellitus, alcohol misuse, HIV infection, malnutrition, obesity and immunosuppression.`,
      subsections: [
        {
          title: `Recognition`,
          content: `Early features include perineal or scrotal pain out of proportion to the visible signs, swelling, erythema, fever and tachycardia. Late features are crepitus, dusky or black skin, foul-smelling "dishwater" discharge, skin anaesthesia (from destruction of cutaneous nerves), and septic shock. The skin changes understate the extent of fascial necrosis beneath.

Diagnosis is clinical. Plain radiographs or CT may show subcutaneous gas, and CT defines the extent and the source, but imaging must never delay surgery. The **Fournier's Gangrene Severity Index** (FGSI), derived from vital signs and blood tests, has been used to predict mortality, and the LRINEC score has been used to help identify necrotising soft tissue infection, but neither should override clinical judgement.`,
        },
        {
          title: `Management`,
          content: `1. Resuscitate aggressively: intravenous fluids, blood cultures, urinary catheter, correction of hyperglycaemia, and organ support as needed.
2. Start broad-spectrum intravenous antibiotics at once to cover Gram-positive, Gram-negative and anaerobic organisms (for example piperacillin–tazobactam or a carbapenem, with clindamycin to suppress toxin production, adding cover for MRSA where it is prevalent), guided by local resistance patterns.
3. Perform **radical surgical debridement** as soon as possible, excising all necrotic skin and fascia back to healthy, bleeding tissue. The testes, supplied by the testicular arteries, are usually viable and seldom need removal.
4. Return to theatre within 24–48 hours, and as often as needed, for further debridement.
5. Consider **faecal diversion** (sigmoid loop colostomy) selectively when the anal sphincter is involved or extensive perianal wounds would be soiled repeatedly; faecal management systems and careful nursing are alternatives in some patients.
6. Once sepsis is controlled, manage the wounds with dressings or negative pressure wound therapy, and reconstruct with skin grafts, thigh pouches for exposed testes, or local flaps.

Delay in debridement is the major modifiable factor in mortality. In our setting, delayed presentation after self-treatment of a perianal abscess, and uncontrolled diabetes, are recurring themes.`,
        },
        {
          title: `Other anorectal emergencies`,
          content: `- **Strangulated haemorrhoids and acute thrombosed external haemorrhoid:** see the haemorrhoid section.
- **Bleeding after haemorrhoidectomy or banding:** resuscitate, examine under anaesthesia, under-run the bleeding point or tamponade with a balloon catheter.
- **Pelvic sepsis after banding or stapled haemorrhoidopexy:** pain, fever and urinary retention; immediate antibiotics, imaging and surgical review.
- **Incarcerated rectal prolapse:** sedation and analgesia, gentle manual reduction, granulated sugar to reduce oedema; gangrene requires emergency perineal rectosigmoidectomy.
- **Retained rectal foreign body:** plain radiograph, removal under anaesthesia, and exclusion of perforation; consider assault and safeguarding.
- **Massive lower gastrointestinal haemorrhage:** rarely haemorrhoidal; look for a proximal source (diverticular disease, angiodysplasia, tumour, upper GI bleeding) and for portal hypertension with rectal varices.`,
        },
      ],
    },
    {
      title: `Other Common Anorectal Conditions`,
      content: `Several other conditions appear regularly in the anorectal clinic and in examination questions. They also enter the differential diagnosis of the four main disorders.`,
      subsections: [
        {
          title: `Rectal prolapse`,
          content: `**Mucosal (partial) prolapse** involves only the mucosa, protruding less than about 3–4 cm, with radial folds. **Full-thickness prolapse (procidentia)** involves all layers of the rectal wall, protrudes further, and shows concentric folds; a sulcus may be felt between the prolapse and the anal canal, and the sphincter is usually lax.

- **Children:** usually mucosal, between 1 and 5 years of age, associated with diarrhoea, malnutrition, constipation, whipworm (Trichuris trichiura) and cystic fibrosis. Treatment is of the cause, with manual reduction and attention to toilet habits; most resolve, and surgery (sclerotherapy or other procedures) is rarely needed.
- **Adults:** predominantly elderly women, associated with chronic straining, multiparity, pelvic floor weakness and neurological disease; many have faecal incontinence or constipation.
- **Operations:** abdominal approaches (rectopexy, including laparoscopic ventral mesh rectopexy) give lower recurrence and suit fitter patients; perineal approaches (Delorme's mucosal sleeve resection and plication, or Altemeier's perineal rectosigmoidectomy) suit older, frailer patients and have higher recurrence. The Thiersch anal encirclement is now used rarely, for the very frail.`,
        },
        {
          title: `Pruritus ani`,
          content: `Perianal itching is a symptom, not a diagnosis. **Secondary pruritus** arises from haemorrhoids, fissure, fistula, prolapse, warts, threadworm (Enterobius vermicularis), fungal infection, dermatoses (psoriasis, lichen sclerosus, contact dermatitis from creams and soaps), diabetes and, rarely, anal intraepithelial neoplasia or Paget's disease. **Idiopathic pruritus** is related to moisture, faecal contamination, over-zealous cleaning and the itch–scratch cycle.

Treat the cause; otherwise advise gentle cleaning with water, careful drying, avoidance of soaps and perfumed products, cotton underwear, avoidance of scratching, a barrier preparation, and a short course of mild topical steroid. Biopsy persistent or atypical skin changes.`,
        },
        {
          title: `Fistula mimics: pilonidal disease and hidradenitis`,
          content: `Several conditions produce discharging sinuses near the anus and are often labelled "fistula" in error. The key test is whether a track communicates with the anal canal.

| Condition | Distinguishing features | Management principle |
|---|---|---|
| Pilonidal sinus | Midline pits in the natal cleft, often with hair; tracks run upwards and away from the anus; young hairy men | Drain acute abscess off the midline; definitive excision with off-midline closure (for example Karydakis or Bascom procedures) |
| Hidradenitis suppurativa | Multiple sinuses, nodules and scarring in the perineum, buttocks, groins and axillae; tracks superficial to the sphincters | Medical treatment, deroofing or wide excision; no internal opening to treat |
| Infected Bartholin's or sebaceous cyst | Lateral or labial site; no anal communication | Drainage or marsupialisation |
| Crohn's disease, tuberculosis, actinomycosis | Multiple, recurrent or atypical sinuses | Biopsy, culture and treatment of the underlying disease |

Examination under anaesthesia with gentle probing, and MRI where needed, settles the question. Laying open a hidradenitis or pilonidal track as though it were a fistula-in-ano, or dividing sphincter for it, is a recognised and avoidable error.`,
        },
        {
          title: `Functional anorectal pain and anal stenosis`,
          content: `- **Proctalgia fugax:** sudden, severe, cramping rectal pain lasting seconds to minutes, often waking the patient at night, with a normal examination. It is benign; reassurance is the main treatment, and inhaled salbutamol or topical nitrates have been used for frequent attacks.
- **Levator ani syndrome:** a chronic, dull, pressure-like rectal ache lasting hours or longer, worse on sitting, with tenderness of levator ani (usually on the left) on digital examination. Organic disease must first be excluded; treatment includes pelvic floor physiotherapy, biofeedback, sitz baths and simple analgesia.
- **Anal stenosis:** most often follows haemorrhoidectomy with inadequate mucocutaneous bridges, but also occurs with chronic laxative abuse, Crohn's disease, radiotherapy and tumour. Mild stenosis responds to stool bulking and graduated anal dilators; established fibrotic stricture needs anoplasty (for example a V–Y or house advancement flap), and a biopsy if the cause is uncertain.

These diagnoses are made only after a full examination, including sigmoidoscopy, has excluded fissure, abscess, tumour and inflammatory disease.`,
        },
        {
          title: `Anal warts and sexually transmitted disease`,
          content: `**Condylomata acuminata** are caused by human papillomavirus, mostly types 6 and 11, and are more common in people with HIV and in men who have sex with men. They appear as multiple warty lesions on the perianal skin and often within the canal, so proctoscopy is essential. Treatment includes topical podophyllotoxin or imiquimod for external warts, and surgical excision or diathermy (scissor excision) for extensive disease, with screening for other sexually transmitted infections. **Giant condyloma (Buschke–Löwenstein tumour)** is locally destructive and must be widely excised and examined histologically. High-risk HPV types (16 and 18) are associated with anal intraepithelial neoplasia and anal squamous carcinoma.

Gonococcal, chlamydial (including lymphogranuloma venereum), herpetic and syphilitic proctitis cause anorectal pain, discharge and bleeding, and are easily mistaken for fissure or abscess.`,
        },
        {
          title: `Anal and rectal cancer: the essential differential`,
          content: `Every anorectal clinic must be organised so that cancer is not missed. **Rectal adenocarcinoma** presents with bleeding, mucus, change in bowel habit and tenesmus; most are palpable on digital examination or visible at sigmoidoscopy. **Anal squamous cell carcinoma** presents with pain, bleeding, an indurated ulcer or mass, and inguinal lymphadenopathy; risk factors include HPV, HIV and smoking. Standard treatment of anal squamous carcinoma is chemoradiotherapy (the Nigro regimen and its successors), with surgery for salvage, so a biopsy before any radical operation is essential. Any ulcer, indurated fissure or warty lesion that does not behave as expected needs a biopsy.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The common anorectal disorders behave differently in certain groups, and treatment must be adjusted.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Fissure** is the commonest cause of rectal bleeding in infants and young children, usually from hard stools. Treatment is to soften the stool (lactulose or polyethylene glycol in age-appropriate doses), diet and toilet training. Surgery is rarely needed.
- **Perianal abscess and fistula in infants:** seen particularly in boys under 1 year, typically lateral and with straight, radial tracks. Many abscesses resolve after simple drainage, and fistulae in infancy often heal spontaneously or respond to simple fistulotomy, because the tracks are short and superficial.
- **Haemorrhoids** are rare in children; when present, suspect portal hypertension (for example from portal vein thrombosis or schistosomiasis).
- **Juvenile polyps** cause painless bleeding and may prolapse.
- **Rectal prolapse:** see above.
- **Sexual abuse** must be considered in children with unexplained anal injuries, fissures, warts or sexually transmitted infections, and handled according to local safeguarding procedures.
- In older children and adolescents with recurrent fistulae, fissures or skin tags, consider Crohn's disease.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Haemorrhoids and thrombosed external haemorrhoids are common in late pregnancy and after delivery because of raised intra-abdominal pressure, pelvic venous congestion, constipation (worsened by oral iron) and straining during labour. Anal fissure, particularly anterior, is common after delivery.

- Management is conservative in almost all cases: fibre, fluids, bulk laxatives, sitz baths, and short-term topical analgesic preparations. Most symptoms resolve after delivery.
- An acutely thrombosed external haemorrhoid in the third trimester can be excised under local anaesthetic if pain is severe and the presentation is early.
- Haemorrhoidectomy is avoided in pregnancy except for strangulation or uncontrollable bleeding.
- Safety data for topical GTN and calcium channel blockers in pregnancy and breastfeeding are limited; conservative treatment is preferred, and drugs are used only after weighing benefits.
- Perianal abscess still needs drainage, with appropriate anaesthetic and obstetric care.
- Obstetric anal sphincter injury (third- and fourth-degree tears) is a major cause of later incontinence; record it in the history, because it is a contraindication to further sphincter division.`,
        },
        {
          title: `The elderly`,
          content: `New anorectal symptoms in an older patient are more likely to be due to neoplasia, and full colonic evaluation is mandatory. Sphincter function declines with age, so sphincter-dividing operations carry a higher risk of incontinence; sphincterotomy and fistulotomy should be planned cautiously and botulinum toxin, flaps and setons considered. Rectal prolapse and faecal impaction with overflow are common. Anticoagulants and antiplatelet drugs increase bleeding after banding and surgery and must be managed with the prescriber.`,
        },
        {
          title: `People living with HIV and the immunocompromised`,
          content: `People living with HIV have more anal warts, anal intraepithelial neoplasia and anal carcinoma, more perianal sepsis, and a range of atypical ulcers (HIV-associated idiopathic ulcers, herpes, cytomegalovirus, tuberculosis and syphilis). Patients on antiretroviral therapy with good immune function heal normally and can be treated like other patients. In those with low CD4 counts or neutropenia, wound healing is slower, sepsis may present without pus, and atypical lesions require biopsy and culture. Drain abscesses promptly, add antibiotics, and work with the HIV clinic.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the management of common anorectal disorders needs very little equipment, and the outcome depends far more on careful clinical method than on technology. In a Nigerian general hospital or teaching hospital the following principles apply:

- **Equip every clinic for examination:** a couch, a good light, gloves, lubricant, a proctoscope (re-usable metal instruments sterilised between patients are adequate) and a rigid sigmoidoscope. A clinic that cannot examine the anorectum cannot treat anorectal disease.
- **Office treatment:** rubber band ligation with a simple suction or forceps ligator, and injection sclerotherapy with phenol in oil, are cheap and effective, and avoid admissions and theatre time for most grade II and III haemorrhoids.
- **Fissure drugs:** GTN ointment and diltiazem ointment may need to be prepared by the hospital pharmacy; where unavailable, a well-performed tailored lateral internal sphincterotomy, after counselling, is a cost-effective first definitive treatment for chronic fissure in appropriate patients.
- **Abscesses:** drain promptly in the minor or main theatre; do not send patients away with antibiotics alone. Check blood glucose in every patient.
- **Fistulae:** where MRI is not available or affordable, careful examination under anaesthesia by an experienced surgeon, hydrogen peroxide or methylene blue injection, and staged surgery with loose setons achieve good results. Refer complex fistulae, particularly in women and in Crohn's disease, to a colorectal surgeon rather than "having a go".
- **Fournier's gangrene:** early debridement saves lives and does not require advanced technology; delay for imaging, transfer or payment kills.
- **Histology:** send tissue from atypical lesions, chronic fistulae and suspicious fissures for histology, even when it is inconvenient.
- **Health education:** counter self-medication with purgatives, herbal enemas and "pile cures", and encourage early presentation, particularly of rectal bleeding.`,
      subsections: [
        {
          title: `A practical outpatient algorithm`,
          content: `1. Take a focused history and screen for red flags.
2. Inspect, perform digital examination, proctoscopy and sigmoidoscopy (defer in an acute fissure).
3. If red flags are present, arrange colonoscopy and biopsy before treating the "obvious" benign lesion.
4. For haemorrhoids, start fibre and toilet advice; band or inject grade I–III disease that persists; refer grade IV disease or failures for haemorrhoidectomy.
5. For fissure, start stool softening and sitz baths; add topical GTN or diltiazem for 6–8 weeks if not healing; offer lateral internal sphincterotomy for chronic fissure that fails, after excluding atypical causes and assessing continence risk.
6. For an abscess, drain on the same day; add antibiotics only for the specific indications.
7. For a fistula, plan examination under anaesthesia, with MRI when the fistula is complex or recurrent; lay open simple fistulae and use setons and sphincter-saving procedures for complex ones.
8. Review every patient until healed, and investigate any lesion that does not behave as expected.`,
        },
      ],
    },
    {
      title: `Prognosis and Outcomes`,
      content: `Most patients with the common anorectal disorders do well when treated correctly. Prognosis depends on the condition, the treatment chosen and the patient's sphincter reserve.

| Condition | Usual outcome | Main long-term risks |
|---|---|---|
| Haemorrhoids, conservative or banding | Most improve; recurrence common over years, often treatable by repeat banding | Recurrence; complications of banding are rare |
| Haemorrhoids, excisional surgery | Lowest recurrence of the available procedures | Early pain, anal stenosis, minor incontinence |
| Acute fissure | Most heal with conservative treatment | Progression to chronicity |
| Chronic fissure | Topical agents heal about half to two-thirds; sphincterotomy heals the large majority | Recurrence after medical treatment; minor incontinence after surgery |
| Anorectal abscess | Resolves with drainage | Recurrence or fistula in a substantial minority |
| Simple fistula | Fistulotomy cures the large majority | Small risk of minor incontinence |
| Complex fistula | Often needs staged and repeated procedures | Recurrence, incontinence, chronic seton |
| Fournier's gangrene | Survival depends on early debridement and comorbidity | Death, prolonged hospital stay, reconstruction needs |

Patients should be warned honestly before surgery about pain, recurrence and the risk to continence, and the counselling recorded.`,
    },
  ],

  keyPoints: [
    `Anal cushions are normal structures; haemorrhoidal disease is their symptomatic enlargement and prolapse, and treatment aims to relieve symptoms, not to remove all cushion tissue.`,
    `The dentate line divides the anal canal into a painless, portal-draining, internally drained upper part and a sensitive, systemically drained lower part that drains to the inguinal nodes.`,
    `The internal sphincter provides most resting pressure; dividing it threatens control of flatus and liquid stool, while dividing the external sphincter and puborectalis threatens solid stool continence.`,
    `Rectal bleeding must never be attributed to haemorrhoids without digital examination, proctoscopy and sigmoidoscopy; in Nigeria colorectal cancer is common in young adults.`,
    `Goligher grading (I–IV) describes prolapse of internal haemorrhoids; rubber band ligation is the standard office treatment for grade I–III disease and excisional haemorrhoidectomy for grade IV and failures.`,
    `Pelvic sepsis after banding presents with pain, fever and urinary retention and is an emergency.`,
    `A chronic fissure is an ischaemic ulcer kept open by internal sphincter spasm; treatments that lower resting pressure heal it, and lateral internal sphincterotomy is the gold standard after failed medical therapy.`,
    `Fissures that are lateral, multiple, painless or non-healing are atypical and require biopsy to exclude Crohn's disease, tuberculosis, HIV-related ulcers, syphilis and carcinoma.`,
    `Anorectal abscesses require prompt drainage; antibiotics are an adjunct for cellulitis, sepsis, diabetes, immunosuppression and valve disease, never a substitute.`,
    `Parks classification (intersphincteric, trans-sphincteric, suprasphincteric, extrasphincteric) and the simple versus complex division guide fistula surgery, whose first priority is continence.`,
    `Goodsall's rule predicts straight radial tracks from anterior openings and curved tracks to the posterior midline from posterior openings, with exceptions for distant anterior openings.`,
    `Fournier's gangrene needs resuscitation, broad-spectrum antibiotics and early radical debridement, repeated as necessary; delay is the main modifiable cause of death.`,
  ],

  examTips: [
    `Draw the coronal section of the anal canal showing the IAS, EAS, puborectalis, the dentate line and the anal glands, then add the four Parks fistula types; examiners reward a clear, labelled diagram.`,
    `When asked about rectal bleeding, always state that you would perform digital rectal examination, proctoscopy and sigmoidoscopy, and list the red flags that require colonoscopy.`,
    `Know the Goligher grades and the matching first-line treatment, and be ready to describe rubber band ligation and Milligan–Morgan haemorrhoidectomy step by step, including complications and their timing.`,
    `For fissure, explain the cycle of pain, spasm and ischaemia; this single explanation justifies every treatment from sitz baths to sphincterotomy and wins marks in viva and essay.`,
    `In an abscess question, the expected answer is prompt incision and drainage under anaesthesia, with antibiotics only for specified indications; "antibiotics and review" will fail the question.`,
    `For the fellowship examinations, be able to discuss the evidence comparing excisional, stapled and Doppler-guided haemorrhoid operations (eTHoS and HubBLe) and the options for a high trans-sphincteric fistula (seton, advancement flap, LIFT).`,
    `In a clinical short case of a perianal opening, describe the position with clock face and distance from the verge, apply Goodsall's rule aloud, and mention the differential diagnoses including tuberculosis and Crohn's disease.`,
  ],

  clinicalPearls: [
    `Pain is the key discriminator: uncomplicated internal haemorrhoids do not hurt, so a patient with "painful piles" usually has a fissure, a thrombosed external haemorrhoid, strangulated piles or an abscess.`,
    `Severe anal pain with fever and little to see externally is an intersphincteric or deep ischioanal abscess until an examination under anaesthesia proves otherwise.`,
    `Make the drainage incision for a perianal abscess as close to the anal verge as is safe: if a fistula follows, it will be shorter and easier to treat.`,
    `Never force a probe through a fistula; if the probe will not pass easily, inject hydrogen peroxide or methylene blue and look for the internal opening instead of creating a false passage.`,
    `Before any operation that divides sphincter, ask every woman about vaginal deliveries, forceps and tears; an occult obstetric sphincter injury turns a "safe" sphincterotomy into incontinence.`,
    `Iron deficiency anaemia should not be blamed on haemorrhoids until the colon and upper gut have been examined.`,
    `In a patient with recurrent fistulae, profuse discharge and undermined edges, send the track for histology and mycobacterial testing; tuberculous fistula is common in our setting and will not heal with surgery alone.`,
    `In a child with "piles", think of portal hypertension, a juvenile polyp or prolapse; true haemorrhoids are rare in children.`,
  ],

  commonMistakes: [
    `Attributing rectal bleeding to haemorrhoids without a digital examination and sigmoidoscopy, and missing a rectal carcinoma, sometimes in a young adult.`,
    `Treating a perianal abscess with antibiotics alone, or waiting for fluctuation, allowing pus to spread and occasionally progress to Fournier's gangrene.`,
    `Performing a posterior midline sphincterotomy, or dividing the internal sphincter beyond the length of the fissure, and causing a keyhole deformity or incontinence.`,
    `Laying open a high trans-sphincteric or anterior fistula in a woman without assessing how much sphincter lies below the track.`,
    `Placing a rubber band at or below the dentate line, which causes severe pain, or ignoring the triad of pain, fever and urinary retention after banding.`,
    `Performing haemorrhoidectomy on anorectal varices in a patient with portal hypertension.`,
    `Failing to biopsy an atypical fissure, chronic non-healing ulcer or long-standing fistula that has changed character.`,
    `Excising too much anoderm at haemorrhoidectomy without leaving mucocutaneous bridges, leading to anal stenosis.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapter on the anus and anal canal).`,
    `Steele SR, Hull TL, Hyman N, Maykel JA, Read TE, Whitlow CB, eds. The ASCRS Textbook of Colon and Rectal Surgery. 4th ed. Cham: Springer; 2022.`,
    `Keighley MRB, Williams NS. Keighley and Williams' Surgery of the Anus, Rectum and Colon. 4th ed. Boca Raton: CRC Press; 2019.`,
    `Davis BR, Lee-Kong SA, Migaly J, Feingold DL, Steele SR. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of hemorrhoids. Dis Colon Rectum. 2018;61(3):284–292.`,
    `van Tol RR, Kleijnen J, Watson AJM, et al. European Society of ColoProctology: guideline for haemorrhoidal disease. Colorectal Dis. 2020;22(6):650–662.`,
    `Stewart DB, Gaertner W, Glasgow S, Migaly J, Feingold D, Steele SR. Clinical practice guideline for the management of anal fissures. Dis Colon Rectum. 2017;60(1):7–14.`,
    `Gaertner WB, Burgess PL, Davids JS, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of anorectal abscess, fistula-in-ano, and rectovaginal fistula. Dis Colon Rectum. 2022;65(8):964–985.`,
    `Parks AG, Gordon PH, Hardcastle JD. A classification of fistula-in-ano. Br J Surg. 1976;63(1):1–12.`,
    `Watson AJM, Hudson J, Wood J, et al. Comparison of stapled haemorrhoidopexy with traditional excisional surgery for haemorrhoidal disease (eTHoS): a pragmatic, multicentre, randomised controlled trial. Lancet. 2016;388:2375–2385.`,
    `Brown SR, Tiernan JP, Watson AJM, et al. Haemorrhoidal artery ligation versus rubber band ligation for the management of symptomatic second-degree and third-degree haemorrhoids (HubBLe): a multicentre, open-label, randomised controlled trial. Lancet. 2016;388:356–364.`,
    `Rojanasakul A, Pattanaarun J, Sahakitrungruang C, Tantiphlachiva K. Total anal sphincter saving technique for fistula-in-ano; the ligation of intersphincteric fistula tract. J Med Assoc Thai. 2007;90(3):581–586.`,
    `Laor E, Palmer LS, Tolia BM, Reid RE, Winter HI. Outcome prediction in patients with Fournier's gangrene. J Urol. 1995;154(1):89–92.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old trader presents with severe pain during defecation for the past 3 months, "like passing broken glass", lasting about two hours afterwards, with a streak of bright red blood on the tissue. Gentle parting of the buttocks shows a posterior midline ulcer with exposed transverse muscle fibres and a skin tag at its lower end. What is the underlying mechanism that prevents healing?`,
      options: [
        `Venous congestion of the inferior haemorrhoidal plexus`,
        `Ischaemia of the posterior anoderm from internal sphincter hypertonia`,
        `Infection of an anal gland in the intersphincteric space`,
        `Weakness of the external anal sphincter from pudendal neuropathy`,
        `Degeneration of the supporting tissue of the anal cushions`,
      ],
      correctAnswer: 1,
      explanation: `This is a chronic anal fissure (more than six weeks, exposed internal sphincter fibres, sentinel tag). Healing fails because internal sphincter hypertonia raises resting pressure and compresses the arterioles supplying the posterior anoderm, which is already poorly perfused, producing an ischaemic ulcer. Venous congestion and cushion degeneration explain haemorrhoids, not fissure. Anal gland infection causes abscess and fistula. External sphincter weakness is associated with incontinence, and hypotonia, not weakness, characterises the uncommon low-pressure fissure.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old civil servant has had painless bright red bleeding on the toilet paper for a year. Haemorrhoids prolapse during defecation and he has to push them back with his finger each time. Digital examination and sigmoidoscopy are normal, and he has no red flag symptoms. Fibre supplements for 8 weeks have reduced the bleeding but not the prolapse. What is the most appropriate next step?`,
      options: [
        `Continue fibre and add a topical steroid suppository`,
        `Milligan–Morgan haemorrhoidectomy`,
        `Stapled haemorrhoidopexy`,
        `Rubber band ligation in the clinic`,
        `Manual anal dilatation under anaesthesia`,
      ],
      correctAnswer: 3,
      explanation: `These are grade III internal haemorrhoids (prolapse needing manual reduction) that have not responded to conservative measures. Rubber band ligation is the appropriate next step for most grade I–III haemorrhoids, being effective, cheap and done in the clinic. Haemorrhoidectomy is kept for grade IV disease, large external components or failure of banding. Stapled haemorrhoidopexy has higher recurrence than excision and is not the first option. Topical steroids do not treat prolapse, and manual dilatation has been abandoned because it causes incontinence.`,
    },
    {
      id: 'q3',
      question: `A 38-year-old man returns 36 hours after rubber band ligation of two internal haemorrhoids with increasing perineal and lower abdominal pain, fever of 38.6 °C and inability to pass urine. What is the most appropriate immediate management?`,
      options: [
        `Admission, intravenous broad-spectrum antibiotics, urgent imaging and examination under anaesthesia`,
        `Oral analgesia, a urinary catheter and review in a week`,
        `Removal of the bands in the clinic and discharge with sitz baths`,
        `Oral amoxicillin and outpatient review`,
        `Reassurance, since pain and retention are expected after banding`,
      ],
      correctAnswer: 0,
      explanation: `Pain, fever and urinary retention after banding is the warning triad of pelvic sepsis, a rare but potentially fatal complication. The patient needs admission, intravenous broad-spectrum antibiotics covering gut organisms, imaging and examination under anaesthesia with debridement if necessary. Catheterisation and analgesia alone miss the sepsis. Removing the bands does not treat an established infection, oral amoxicillin is inadequate in spectrum and route, and these symptoms are not an expected part of recovery.`,
    },
    {
      id: 'q4',
      question: `A 29-year-old woman presents 30 hours after the sudden onset of severe anal pain after heavy lifting. There is a 1.5 cm tense, tender, bluish swelling at the anal margin covered by skin. She is otherwise well. What is the best management?`,
      options: [
        `Rubber band ligation of the swelling`,
        `Injection sclerotherapy`,
        `Incision and drainage with packing`,
        `Emergency excisional haemorrhoidectomy of all three cushions`,
        `Excision of the thrombosed external haemorrhoid under local anaesthetic`,
      ],
      correctAnswer: 4,
      explanation: `This is an acute thrombosed external haemorrhoid presenting within 72 hours, when pain is at its worst. Excision of the thrombosed haemorrhoid with its overlying skin under local anaesthetic gives faster relief and fewer recurrences than conservative care. Simple incision and evacuation is less effective because the clot reforms. Banding and sclerotherapy are for internal haemorrhoids above the dentate line and would be extremely painful here. Formal three-quadrant haemorrhoidectomy is excessive for an isolated external thrombosis.`,
    },
    {
      id: 'q5',
      question: `A 52-year-old man has had fever and severe, constant rectal pain for 4 days, worse on sitting. The perianal skin looks normal, but digital examination reveals a very tender, boggy swelling in the left upper anal canal. Blood glucose is 14 mmol/L. What is the most likely diagnosis?`,
      options: [
        `Acute anal fissure`,
        `Strangulated internal haemorrhoids`,
        `Intersphincteric abscess`,
        `Perianal haematoma`,
        `Fournier's gangrene`,
      ],
      correctAnswer: 2,
      explanation: `Severe constant pain and fever with little external sign but a tender swelling on digital examination is typical of an intersphincteric abscess, which lies between the sphincters and does not reach the skin early. It is drained into the anal canal by dividing the internal sphincter over it. A fissure is visible and its pain is related to defecation. Strangulated piles and a perianal haematoma are visible at the anal margin. Fournier's gangrene produces skin changes, swelling and systemic toxicity in the perineum or genitalia.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man presents with a 3-day history of a painful, red, fluctuant swelling 2 cm from the anal verge at 4 o'clock (lithotomy). He is afebrile, not diabetic, and HIV negative. What is the most appropriate management?`,
      options: [
        `Incision and drainage under anaesthesia, as close to the verge as is safe`,
        `Oral amoxicillin–clavulanate and review when the swelling points`,
        `Needle aspiration and oral antibiotics`,
        `Immediate MRI of the pelvis before any intervention`,
        `Primary fistulotomy with probing for the internal opening`,
      ],
      correctAnswer: 0,
      explanation: `A perianal abscess needs prompt incision and drainage. Placing the incision close to the verge keeps any subsequent fistula short. Antibiotics alone, or waiting for the abscess to point, allow pus to spread. Needle aspiration does not drain adequately and recurrence is common. MRI is unnecessary for an uncomplicated perianal abscess. Vigorous probing for an internal opening in acute sepsis risks creating false passages; primary fistulotomy is reserved for obvious, low tracks in experienced hands.`,
    },
    {
      id: 'q7',
      question: `A 47-year-old man with poorly controlled diabetes presents with a 5-day history of a perianal abscess treated with herbal preparations at home. He now has a swollen, dusky scrotum with crepitus, foul discharge, a pulse of 124/min and blood pressure of 88/52 mmHg. After starting resuscitation and intravenous broad-spectrum antibiotics, what is the most important next step?`,
      options: [
        `CT scan of the abdomen and pelvis to define the extent of necrosis`,
        `Defunctioning colostomy as the first operation`,
        `Hyperbaric oxygen therapy`,
        `Urgent radical surgical debridement of all necrotic tissue`,
        `Daily wound dressings with antiseptic solution`,
      ],
      correctAnswer: 3,
      explanation: `This is Fournier's gangrene with septic shock. After resuscitation and antibiotics, urgent radical debridement back to bleeding tissue, repeated within 24–48 hours, is the key intervention, and delay is the main modifiable cause of death. CT must not delay surgery in an obviously necrotising infection. Colostomy may be added selectively for sphincter involvement or soiling but does not control the infection. Hyperbaric oxygen is unproven and rarely available, and dressings alone allow necrosis to progress.`,
    },
    {
      id: 'q8',
      question: `A 31-year-old woman has had a chronic posterior anal fissure for 4 months. Six weeks of fibre, sitz baths and topical glyceryl trinitrate gave partial relief but caused severe headaches. She has never been pregnant, has normal continence and no bowel symptoms, and she would prefer to avoid an operation if a further non-surgical option exists. Which treatment is most appropriate now?`,
      options: [
        `Lateral internal sphincterotomy`,
        `Topical diltiazem 2% twice daily for 6–8 weeks`,
        `Manual anal dilatation`,
        `Fissurectomy with posterior midline sphincterotomy`,
        `Repeat GTN with a higher concentration`,
      ],
      correctAnswer: 1,
      explanation: `GTN has caused troublesome headaches, a common side effect. Topical diltiazem has similar efficacy with fewer headaches and is an appropriate next pharmacological option before surgery. Lateral internal sphincterotomy is the gold standard after failed medical treatment, but she has not yet had an adequate trial of a tolerated agent and wishes to avoid an operation; many surgeons would offer it if diltiazem fails. Anal dilatation and posterior midline sphincterotomy are abandoned because of incontinence and keyhole deformity. A higher GTN concentration would worsen her headaches.`,
    },
    {
      id: 'q9',
      question: `A 28-year-old man presents with a painless ulcer in the right lateral wall of the anal canal for 2 months, with intermittent diarrhoea and weight loss. There are oedematous bluish skin tags and a second ulcer on the left. What is the most appropriate next step?`,
      options: [
        `Lateral internal sphincterotomy`,
        `Topical glyceryl trinitrate for 8 weeks`,
        `Botulinum toxin injection into the internal sphincter`,
        `Fissurectomy and advancement flap`,
        `Examination under anaesthesia with biopsy, and colonoscopy`,
      ],
      correctAnswer: 4,
      explanation: `Multiple, lateral, painless fissures with oedematous skin tags, diarrhoea and weight loss are atypical and suggest Crohn's disease; tuberculosis, HIV-related ulcers, syphilis and carcinoma must also be excluded. Examination under anaesthesia with biopsy and colonoscopy is required before any treatment. Sphincterotomy in Crohn's disease risks non-healing wounds and incontinence. GTN and botulinum toxin treat the hypertonic ischaemic fissure, not these causes. An advancement flap before diagnosis would be inappropriate.`,
    },
    {
      id: 'q10',
      question: `A 36-year-old man has a chronic discharging opening 3 cm from the anal verge at 7 o'clock (lithotomy position). Where would you expect to find the internal opening according to Goodsall's rule?`,
      options: [
        `At 7 o'clock, by a straight radial track`,
        `At 3 o'clock, by a curved track`,
        `In the posterior midline, by a curved track`,
        `In the anterior midline, by a straight track`,
        `At 11 o'clock, by a horseshoe track`,
      ],
      correctAnswer: 2,
      explanation: `In the lithotomy position, 7 o'clock lies posterior to the transverse anal line. Goodsall's rule states that posterior external openings usually lead by a curved track to an internal opening in the posterior midline (6 o'clock). Straight radial tracks to the nearest crypt are expected from anterior openings. Anterior midline openings and horseshoe tracks to the opposite side do not follow from this rule. The rule is more accurate for posterior than for anterior openings.`,
    },
    {
      id: 'q11',
      question: `At examination under anaesthesia, a 42-year-old man's fistula track passes through the internal sphincter and the lower third of the external sphincter into the ischioanal fossa, then to the skin. He has normal continence. How is this fistula classified, and what is the usual treatment?`,
      options: [
        `Intersphincteric; fistulotomy`,
        `Low trans-sphincteric; fistulotomy`,
        `High trans-sphincteric; cutting seton`,
        `Suprasphincteric; advancement flap`,
        `Extrasphincteric; proctectomy`,
      ],
      correctAnswer: 1,
      explanation: `The track crosses both sphincters into the ischioanal fossa, so it is trans-sphincteric; involving only the lower third of the external sphincter makes it low and simple in a man with normal continence. Fistulotomy cures the large majority with little risk to continence. An intersphincteric track crosses only the internal sphincter. High trans-sphincteric fistulae need sphincter-saving methods. Suprasphincteric tracks pass above puborectalis, and extrasphincteric tracks run outside the whole sphincter complex from the rectum.`,
    },
    {
      id: 'q12',
      question: `A 34-year-old woman with three vaginal deliveries (one with a forceps-assisted delivery and a perineal tear) has an anterior fistula at 1 o'clock. MRI shows a trans-sphincteric track crossing about half of the external sphincter. What is the most appropriate operative strategy?`,
      options: [
        `Loose seton followed by a sphincter-preserving procedure such as LIFT or advancement flap`,
        `Primary fistulotomy`,
        `Fistulectomy with excision of the whole track`,
        `Lateral internal sphincterotomy`,
        `Fibrin glue as a single definitive procedure in the presence of sepsis`,
      ],
      correctAnswer: 0,
      explanation: `An anterior fistula in a woman with possible obstetric sphincter injury, crossing half of the external sphincter, is complex. Laying it open, or coring it out by fistulectomy, would risk incontinence. The appropriate approach is to control sepsis with a loose seton, then perform a sphincter-preserving procedure such as LIFT or an endorectal advancement flap. Sphincterotomy is irrelevant to fistula. Fibrin glue is safe but has low success and should not be used while sepsis is uncontrolled.`,
    },
    {
      id: 'q13',
      question: `A 30-year-old man has his third recurrence of a perianal fistula despite two fistulotomies. There are three external openings with undermined bluish edges and profuse thin discharge. He has a chronic cough and has lost weight. What is the most important next step?`,
      options: [
        `A third fistulotomy with wider excision`,
        `Long-term loose seton without further investigation`,
        `Fistula plug insertion`,
        `Defunctioning colostomy`,
        `Biopsy of the track for histology and mycobacterial testing, and a chest radiograph`,
      ],
      correctAnswer: 4,
      explanation: `Recurrent multiple fistulae with undermined edges, profuse discharge, cough and weight loss strongly suggest tuberculous fistula, common in endemic countries such as Nigeria. Biopsy of the track for histology with culture or molecular testing, plus chest radiography and HIV testing, establishes the diagnosis; antituberculous therapy is the treatment. Repeated surgery without a diagnosis will fail. A long-term seton, fistula plug or colostomy does not treat the underlying infection and delays the correct therapy.`,
    },
    {
      id: 'q14',
      question: `A 26-year-old man has been treated for "piles" by three practitioners over 8 months because of rectal bleeding. He now reports blood mixed with stool, mucus, tenesmus and 6 kg weight loss. Which initial step would have prevented the delay in diagnosis?`,
      options: [
        `Full blood count at the first visit`,
        `Faecal occult blood test`,
        `Abdominal ultrasound`,
        `Digital rectal examination, proctoscopy and sigmoidoscopy at the first visit`,
        `A trial of phlebotonic therapy`,
      ],
      correctAnswer: 3,
      explanation: `These symptoms point to rectal carcinoma, which in Nigeria often affects young adults. Most rectal cancers are within reach of the examining finger or rigid sigmoidoscope, so digital examination, proctoscopy and sigmoidoscopy at the first visit would have found it. A full blood count may show anaemia but does not localise the lesion. Faecal occult blood testing is useless in someone already bleeding visibly. Abdominal ultrasound does not assess the rectal mucosa. Phlebotonic therapy treats haemorrhoids and further delays diagnosis.`,
    },
    {
      id: 'q15',
      question: `A 4-year-old boy is brought because of a red mass protruding from the anus during defecation for 2 months, which reduces spontaneously. He has had recurrent diarrhoea, is underweight, and his stool shows whipworm eggs. The mass has radial mucosal folds. What is the most appropriate management?`,
      options: [
        `Delorme's procedure`,
        `Abdominal rectopexy`,
        `Treatment of the worms, diarrhoea and nutrition, with toilet advice`,
        `Injection sclerotherapy under general anaesthesia as first-line`,
        `Thiersch anal encirclement`,
      ],
      correctAnswer: 2,
      explanation: `Rectal prolapse in young children is usually mucosal and associated with diarrhoea, malnutrition, constipation and parasites such as Trichuris trichiura. Treating the cause (anthelminthic therapy, correcting diarrhoea and nutrition) with toilet advice and manual reduction resolves most cases. Sclerotherapy is reserved for persistent prolapse despite conservative care. Delorme's procedure, rectopexy and Thiersch encirclement are adult operations for full-thickness prolapse and are inappropriate first-line treatment here.`,
    },
    {
      id: 'q16',
      question: `A 58-year-old man with liver cirrhosis and portal hypertension has bright red rectal bleeding. Proctoscopy shows tortuous bluish submucosal vessels in the lower rectum, separate from the normal anal cushions. What is the most important principle in managing this lesion?`,
      options: [
        `Rubber band ligation of all three cushions`,
        `Milligan–Morgan haemorrhoidectomy`,
        `Stapled haemorrhoidopexy`,
        `Injection sclerotherapy of the anal cushions`,
        `Treat as anorectal varices and manage the portal hypertension; avoid haemorrhoidectomy`,
      ],
      correctAnswer: 4,
      explanation: `Anorectal varices are portosystemic collaterals, distinct from haemorrhoids. Haemorrhoidectomy, stapling or banding of the cushions risks catastrophic bleeding and does not address the cause. Management focuses on the portal hypertension (non-selective beta-blockers, correction of coagulopathy, and in selected cases endoscopic or radiological interventions such as TIPS) with local measures where needed. Sclerotherapy of the cushions misidentifies the lesion. Recognising the condition prevents a dangerous operation.`,
    },
    {
      id: 'q17',
      question: `Two weeks after a lateral internal sphincterotomy for a chronic fissure, which complication is the patient most likely to report, if any?`,
      options: [
        `Minor incontinence to flatus or slight soiling`,
        `Anal stenosis`,
        `Incontinence of solid stool`,
        `Secondary haemorrhage requiring transfusion`,
        `Pelvic sepsis`,
      ],
      correctAnswer: 0,
      explanation: `Division of the internal sphincter lowers resting pressure, which mainly affects control of flatus and liquid stool; minor incontinence to flatus or soiling is the characteristic complication of sphincterotomy and is usually temporary. Solid stool continence depends on the external sphincter and puborectalis, which are preserved. Anal stenosis follows excessive anoderm excision at haemorrhoidectomy. Serious secondary haemorrhage and pelvic sepsis are rare after sphincterotomy.`,
    },
    {
      id: 'q18',
      question: `A day after an uncomplicated Milligan–Morgan haemorrhoidectomy under spinal anaesthesia, a 50-year-old man cannot pass urine. He received 3 litres of intravenous fluid and has significant wound pain. Which is the most likely contributory cause of this complication?`,
      options: [
        `Damage to the pudendal nerve during dissection`,
        `Inadvertent injury to the urethra`,
        `Pain, spinal anaesthesia and generous intravenous fluids`,
        `Pelvic sepsis from the pedicle ligatures`,
        `Benign prostatic hyperplasia alone`,
      ],
      correctAnswer: 2,
      explanation: `Urinary retention is common after anorectal surgery. Its main contributors are pain and reflex sphincter spasm, spinal anaesthesia and large volumes of intravenous fluid. Prevention includes limiting fluids, good analgesia and early mobilisation; catheterisation may be needed. Pudendal nerve and urethral injuries are rare and not suggested by this history. Pelvic sepsis presents with fever and increasing pain. Prostatic enlargement may contribute in older men but is rarely the sole cause in a 50-year-old after anorectal surgery.`,
    },
    {
      id: 'q19',
      question: `A 26-year-old woman in her second week after a vaginal delivery presents with sharp pain on defecation and bright red blood. Examination shows an anterior midline fissure. Anorectal manometry, if done, would be most likely to show which finding, and what does it imply?`,
      options: [
        `Very high resting pressure; lateral internal sphincterotomy is ideal`,
        `Normal or low resting pressure; sphincterotomy carries a higher risk of incontinence`,
        `Absent rectoanal inhibitory reflex; Hirschsprung's disease must be excluded`,
        `High squeeze pressure; botulinum toxin is contraindicated`,
        `Normal pressures; the fissure must be malignant`,
      ],
      correctAnswer: 1,
      explanation: `Postpartum anterior fissures are often associated with normal or low resting pressures, unlike the classic hypertonic posterior fissure, and occult obstetric sphincter injury is common. Sphincterotomy carries a higher risk of incontinence; conservative treatment, and if necessary an advancement flap, is preferred. An absent rectoanal inhibitory reflex suggests Hirschsprung's disease, which is not relevant here. Squeeze pressure does not contraindicate botulinum toxin, and normal pressures do not imply malignancy.`,
    },
    {
      id: 'q20',
      question: `A 39-year-old man underwent drainage of an ischioanal abscess 4 months ago. He now has a discharging opening at the drainage site that intermittently closes and becomes painful. What proportion of patients develop this complication after drainage of a cryptoglandular abscess?`,
      options: [
        `Fewer than 1%`,
        `About 5%`,
        `About 90%`,
        `Roughly a quarter to a half`,
        `All patients if antibiotics were not given`,
      ],
      correctAnswer: 3,
      explanation: `He has developed fistula-in-ano, the chronic phase of cryptoglandular sepsis. Reported rates after abscess drainage range from about a quarter to a half, with around one in three commonly cited. Figures of under 1% or 5% grossly underestimate the risk, and 90% overstates it. Antibiotics after drainage do not reliably prevent fistula, and their absence does not make fistula inevitable; the persistent link to an infected anal gland is the main cause.`,
    },
    {
      id: 'q21',
      question: `A 33-year-old woman at 36 weeks of gestation has painful prolapsing haemorrhoids and bleeding for two weeks. They reduce spontaneously after defecation. She is constipated on oral iron. What is the most appropriate management?`,
      options: [
        `Fibre, fluids, a bulk laxative, sitz baths and short-term topical analgesia`,
        `Elective Milligan–Morgan haemorrhoidectomy before delivery`,
        `Stapled haemorrhoidopexy`,
        `Rubber band ligation of all three cushions in one session`,
        `Stop oral iron and transfuse instead`,
      ],
      correctAnswer: 0,
      explanation: `Haemorrhoids are common in late pregnancy because of pelvic venous congestion, constipation (worsened by iron) and raised abdominal pressure, and most resolve after delivery. Conservative treatment with fibre, fluids, bulk laxatives, sitz baths and short-term topical preparations is appropriate. Elective haemorrhoidectomy, stapling and multiple banding are avoided in pregnancy except for complications. Stopping iron and transfusing is unjustified; constipation should be managed while iron therapy continues.`,
    },
    {
      id: 'q22',
      question: `A 44-year-old man has a long-standing fistula-in-ano. Over the past 3 months the track has become hard and the discharge has become mucinous, with a new indurated area beside the external opening. What is the most appropriate next step?`,
      options: [
        `Fistulotomy and curettage, discarding the tissue`,
        `Loose seton and review in 6 months`,
        `Long-term metronidazole`,
        `Fibrin glue injection`,
        `Biopsy of the indurated tissue and track for histology`,
      ],
      correctAnswer: 4,
      explanation: `A change in character of a chronic fistula (induration, mucinous discharge, a new mass) raises the possibility of carcinoma arising in the fistula, usually mucinous adenocarcinoma, or of a carcinoma presenting as a fistula. Biopsy for histology is mandatory, followed by staging with MRI if malignancy is found. Fistulotomy without histology loses the diagnosis. A seton, metronidazole or glue delays the diagnosis of a potentially curable cancer.`,
    },
    {
      id: 'q23',
      question: `A 55-year-old woman has bright red bleeding and prolapse of a large circumferential haemorrhoidal mass that remains permanently outside the anus, with a large external component and skin tags. She is fit for surgery. Which operation offers the lowest recurrence?`,
      options: [
        `Repeated rubber band ligation`,
        `Doppler-guided haemorrhoidal artery ligation`,
        `Excisional (Milligan–Morgan) haemorrhoidectomy`,
        `Stapled haemorrhoidopexy`,
        `Injection sclerotherapy`,
      ],
      correctAnswer: 2,
      explanation: `These are grade IV haemorrhoids with a large external component. Excisional haemorrhoidectomy gives the lowest recurrence and treats the external component; in the eTHoS trial, it gave better quality of life and fewer recurrences than stapled haemorrhoidopexy. Stapling and Doppler-guided ligation are unsuitable for large external components and have higher recurrence. Rubber band ligation and sclerotherapy are office treatments for grade I–III internal haemorrhoids and will not control permanent prolapse.`,
    },
    {
      id: 'q24',
      question: `A 37-year-old man has a supralevator abscess. Imaging shows that it arises from upward extension of an intersphincteric abscess. By which route should it be drained?`,
      options: [
        `Through the ischioanal fossa and perianal skin`,
        `By laparotomy`,
        `Through the perineal body anterior to the anus`,
        `Into the rectum`,
        `By needle aspiration only`,
      ],
      correctAnswer: 3,
      explanation: `A supralevator abscess is drained according to its origin. When it arises from an intersphincteric abscess, it should be drained into the rectum (with the internal sphincter divided over the intersphincteric component). Draining it through the ischioanal fossa and skin would cross the levator and create an iatrogenic extrasphincteric fistula. Laparotomy is not needed for this source; transabdominal or image-guided percutaneous drainage is reserved for abscesses arising from pelvic disease. A perineal-body approach risks the sphincter and does not reach the collection directly, and needle aspiration is inadequate.`,
    },
    {
      id: 'q25',
      question: `A 41-year-old woman with a high trans-sphincteric fistula had a loose seton placed 8 weeks ago, and the track is now mature without sepsis. You plan a procedure that avoids dividing any sphincter by approaching the track in the intersphincteric plane, ligating it close to the internal sphincter, and dividing it. Which procedure is this?`,
      options: [
        `Endorectal advancement flap`,
        `Ligation of the intersphincteric fistula tract (LIFT)`,
        `Fistulotomy with primary sphincter repair`,
        `Video-assisted anal fistula treatment`,
        `Fistula laser closure`,
      ],
      correctAnswer: 1,
      explanation: `The LIFT procedure, described by Rojanasakul in 2007, approaches the track through the intersphincteric groove, ligates and divides it close to the internal sphincter, and curettes the outer track, preserving both sphincters. An advancement flap closes the internal opening with a mucosal flap. Fistulotomy with sphincter repair divides and repairs muscle. VAAFT uses a fistuloscope to cauterise the track, and laser closure obliterates it with laser energy, neither involving intersphincteric ligation.`,
    },
  ],
};

export default article;
