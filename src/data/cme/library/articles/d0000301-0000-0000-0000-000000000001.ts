import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hirschsprung's Disease: Comprehensive Management Guide from Diagnosis to Definitive Surgery`,

  overview: `A three-day-old boy is referred from a mission hospital with abdominal distension and green vomiting. He was born at term by spontaneous vaginal delivery, breastfed well on the first day, but has not passed meconium. On examination he is mildly dehydrated, the abdomen is distended and tympanitic with visible loops of bowel, and there is no hernia. The anus is normally sited and of normal calibre. On gentle digital rectal examination the rectum is empty and grips the finger, and as the finger is withdrawn a gush of gas and offensive liquid meconium follows. The distension settles for a few hours and then returns. A plain radiograph shows multiple dilated loops with no gas in the rectum. The admitting resident must now decide: is this Hirschsprung's disease, how is it proven, how should the baby be kept safe until definitive surgery, and which operation, at what time, offers him the best chance of normal bowel function for life?

**Hirschsprung's disease (HD)**, also called congenital aganglionic megacolon, is a congenital disorder of the enteric nervous system in which ganglion cells are absent from the myenteric (Auerbach) and submucosal (Meissner) plexuses of a variable length of distal bowel. The aganglionosis always begins at the internal anal sphincter and extends proximally in a continuous segment. The aganglionic bowel cannot relax, so it behaves as a functional obstruction; the normally innervated bowel above it dilates and hypertrophies, producing the megacolon that gives the disease its older name.

The condition was described in 1886 by Harald Hirschsprung, a Copenhagen paediatrician, who reported two infants who died with massive colonic distension. For six decades the dilated colon was wrongly blamed and was often resected, with predictably poor results. The decisive insight came in the 1940s, when Whitehouse, Kernohan, Zuelzer and Wilson showed that the narrow distal segment lacked ganglion cells, and Orvar Swenson and Alexander Bill demonstrated that removing the narrow aganglionic segment, not the dilated proximal colon, cured the obstruction. Swenson's rectosigmoidectomy of 1948 was followed by the Duhamel retrorectal pull-through (1956) and the Soave endorectal pull-through (1964), and in the 1990s by laparoscopic-assisted and then purely transanal endorectal pull-through, which today allow many infants to be treated in a single stage without a stoma.

In Nigeria and across sub-Saharan Africa, Hirschsprung's disease is one of the commonest causes of neonatal and infantile intestinal obstruction seen by paediatric surgeons. Our practice differs from that described in high-income textbooks in important ways: many children present late, after the neonatal period and sometimes in late childhood with gross megacolon, malnutrition or enterocolitis; histochemistry and immunohistochemistry are often unavailable, so diagnosis depends on careful full-thickness or suction biopsy read on haematoxylin and eosin; and many units still rely on a staged approach with a colostomy before the pull-through. This lecture covers the condition from embryology to long-term outcome, with emphasis on the clinical judgement needed in the final MBBS examination, the decisions that residents make every week on call, and the operative principles examined in the WACS and NPMCN Part I and Part II examinations.`,

  learningObjectives: [
    `Describe the embryology of the enteric nervous system and explain how failure of neural crest cell migration, proliferation or differentiation produces aganglionosis.`,
    `Explain the pathophysiology of functional obstruction in Hirschsprung's disease, including the role of the absent rectoanal inhibitory reflex and the transition zone.`,
    `Classify Hirschsprung's disease by length of aganglionosis and list its important genetic and syndromic associations.`,
    `Recognise the neonatal and late presentations of Hirschsprung's disease and distinguish it from the main differential diagnoses of delayed passage of meconium and chronic constipation.`,
    `Select and interpret investigations, including plain radiography, contrast enema, anorectal manometry and rectal biopsy with histochemistry and immunohistochemistry.`,
    `Diagnose, grade and manage Hirschsprung-associated enterocolitis before and after surgery.`,
    `Compare the Swenson, Duhamel, Soave and transanal endorectal pull-through operations and state the principles common to all definitive procedures.`,
    `Plan a staged or single-stage management pathway appropriate to the child's condition and to the facilities available, including in a resource-limited setting.`,
    `Evaluate and manage persistent obstructive symptoms, soiling and recurrent enterocolitis after pull-through using a structured algorithm.`,
    `Counsel families about prognosis, genetic risk, long-term bowel function and the need for structured follow-up into adulthood.`,
  ],

  sections: [
    {
      title: `Definition, History and Epidemiology`,
      content: `Hirschsprung's disease is defined histologically: the **absence of ganglion cells** in both the myenteric and submucosal plexuses of the distal bowel, beginning at the internal anal sphincter and extending proximally for a variable distance. Clinically it is a **functional distal intestinal obstruction** caused by failure of the aganglionic segment to relax.

Three features of the definition deserve emphasis because they are frequently examined:

- The aganglionosis is **continuous**. Skip lesions, in which ganglionated bowel lies between aganglionic segments, are extremely rare and should not influence routine decisions.
- The aganglionosis **always involves the distal rectum**. A rectal biopsy taken at the correct level will therefore always sample abnormal bowel if the child has the disease.
- The dilated proximal bowel is **normal bowel** reacting to a downstream obstruction. It is the narrow distal segment that is diseased.`,
      subsections: [
        {
          title: `Incidence and sex distribution`,
          content: `The disease occurs in approximately **1 in 5,000 live births** worldwide, with some variation between populations; reported incidence is somewhat higher in Asian populations. There is a clear male predominance of roughly **4:1** overall. The ratio narrows as the length of aganglionosis increases, approaching parity in long-segment disease and total colonic aganglionosis.

Most cases are sporadic, but **3–7% have an affected relative**, and the recurrence risk for siblings rises with the length of the proband's aganglionic segment and is higher when the proband is female.`,
        },
        {
          title: `Distribution of disease length`,
          content: `| Extent of aganglionosis | Approximate proportion |
|---|---|
| Rectosigmoid (short-segment, classic) | 75–80% |
| Long-segment (proximal to sigmoid, up to transverse colon) | 10–15% |
| Total colonic aganglionosis (with variable terminal ileum) | 3–8% |
| Total intestinal aganglionosis | Rare (under 1%) |

The term **ultrashort-segment HD** has been applied to children with constipation, absent rectoanal inhibitory reflex and normal ganglion cells on biopsy. Most authorities now regard many of these children as having **internal anal sphincter achalasia**, a separate entity, and the term is best avoided.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Hirschsprung's disease is consistently reported in Nigerian and other West African series as one of the leading causes of neonatal intestinal obstruction, together with anorectal malformations and intestinal atresia. These series share common themes that shape our practice:

- **Late presentation** is common. Many children are first seen after the neonatal period, some in mid or late childhood, often after months or years of chronic constipation managed with herbal or traditional purgatives and enemas.
- **Delayed passage of meconium is often not recognised** by families or birth attendants, particularly after home or traditional births, so the neonatal clue is lost.
- **Enterocolitis and malnutrition** are frequent at presentation and contribute significantly to morbidity and mortality.
- **Staged surgery with a colostomy** has historically been the dominant approach, although single-stage transanal pull-through is now performed in a growing number of Nigerian centres.

Because published local series differ in their definitions and referral patterns, it is safer to describe these as consistent trends than to quote a single national incidence figure, which has not been reliably established.`,
        },
      ],
    },
    {
      title: `Embryology, Genetics and Associated Anomalies`,
      content: `The enteric nervous system (ENS) is the largest part of the peripheral nervous system, with more neurons than the spinal cord. It is derived almost entirely from **vagal neural crest cells**, with a small contribution from sacral neural crest to the distal colon.`,
      subsections: [
        {
          title: `Neural crest migration`,
          content: `Vagal neural crest cells enter the foregut at about the **fifth week** of gestation and migrate in a **craniocaudal** direction, colonising the midgut by about the seventh week and reaching the distal rectum by about the **twelfth week**. They first form the myenteric plexus; the submucosal plexus is then populated by cells migrating inwards across the circular muscle.

Aganglionosis results when this wave of colonisation fails to reach the distal bowel. Several mechanisms contribute:

1. Failure of migration of enteric neural crest cells.
2. Reduced proliferation, so that too few cells are available to complete colonisation.
3. Failure of differentiation into neurons and glia.
4. Abnormalities of the gut microenvironment (extracellular matrix, signalling molecules) that make the distal bowel non-permissive.
5. Death of neurons after normal colonisation, a postulated but less established mechanism.

The craniocaudal direction explains why the disease always involves the rectum and extends proximally for a variable distance: the earlier the arrest, the longer the aganglionic segment.`,
        },
        {
          title: `Molecular genetics`,
          content: `HD is a classic example of a **multigenic disorder with incomplete penetrance and variable expression**. The principal signalling pathways are:

| Gene | Pathway or function | Clinical relevance |
|---|---|---|
| RET | Tyrosine kinase receptor for GDNF | Most important gene; coding mutations in about half of familial and a minority of sporadic cases; common non-coding variants increase susceptibility |
| GDNF, NRTN | Ligands for RET | Rare contributors |
| EDNRB, EDN3 | Endothelin signalling | Associated with Waardenburg–Shah syndrome |
| SOX10 | Transcription factor in neural crest | Waardenburg–Shah syndrome (pigmentary anomaly, deafness, HD) |
| PHOX2B | Autonomic neuron development | Congenital central hypoventilation syndrome (Haddad syndrome) |
| ZEB2 | Transcription factor | Mowat–Wilson syndrome (facial dysmorphism, intellectual disability, HD) |

RET is located on chromosome 10q11.2. **Loss-of-function** RET mutations cause HD, whereas **gain-of-function** RET mutations cause multiple endocrine neoplasia type 2 (MEN2A and MEN2B) and familial medullary thyroid carcinoma. Some RET mutations do both, so a small number of families have HD and MEN2A together. This is why a family history of medullary thyroid carcinoma or phaeochromocytoma in a child with HD should prompt genetic referral.`,
        },
        {
          title: `Associated syndromes and anomalies`,
          content: `Around **a fifth to a third** of children with HD have an associated anomaly. The important ones are:

- **Trisomy 21 (Down syndrome)**, the commonest association, present in roughly 2–10% of children with HD in different series. Children with Down syndrome have a higher risk of enterocolitis and poorer continence outcomes.
- **Waardenburg–Shah syndrome**: white forelock, heterochromia of the iris, sensorineural deafness and HD.
- **Congenital central hypoventilation syndrome**: apnoea and hypoventilation during sleep, often with long-segment HD and risk of neuroblastoma.
- **Mowat–Wilson syndrome**: characteristic facies, microcephaly, intellectual disability, congenital heart disease and HD.
- **MEN2A** (see above).
- Others include Bardet–Biedl syndrome, Smith–Lemli–Opitz syndrome and cartilage–hair hypoplasia.
- Non-syndromic anomalies include **congenital heart disease**, genitourinary anomalies, hearing loss, and occasionally anorectal malformation or intestinal atresia.

Every child with HD should have a **careful general examination, a cardiac assessment where indicated, and a hearing screen**, and the family should be counselled about recurrence.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Pathophysiology`,
      content: `An understanding of normal colorectal motility and the anatomy of the anorectum explains the clinical features of HD, the investigations used to diagnose it and the logic of every pull-through operation.`,
      subsections: [
        {
          title: `The enteric nervous system`,
          content: `The **myenteric (Auerbach) plexus** lies between the circular and longitudinal muscle layers and controls motility. The **submucosal (Meissner) plexus** controls secretion and local blood flow. Within these plexuses, **inhibitory neurons** release nitric oxide and vasoactive intestinal peptide to relax smooth muscle, while **excitatory neurons** release acetylcholine to contract it. Coordinated peristalsis requires both: contraction above a bolus and relaxation below it.

The ENS is modulated by extrinsic nerves. Parasympathetic preganglionic fibres from the vagus and the sacral outflow (S2–S4, the pelvic splanchnic nerves) synapse on enteric ganglion cells. Sympathetic fibres arrive from the lumbar outflow through the hypogastric plexus.`,
        },
        {
          title: `Why the aganglionic segment obstructs`,
          content: `In the aganglionic segment, the intrinsic inhibitory neurons are absent, so the smooth muscle cannot relax. At the same time, extrinsic parasympathetic (cholinergic) fibres, deprived of their ganglionic targets, proliferate as **hypertrophic nerve trunks** in the submucosa and between the muscle layers and release acetylcholine directly onto the muscle, increasing its tone. The interstitial cells of Cajal, the pacemaker cells of the gut, are also reduced in number.

The result is a segment that is **tonically contracted and non-propulsive**. It is usually not anatomically narrow but functionally closed. Proximal normal bowel dilates and develops muscular hypertrophy as it works against this resistance.`,
        },
        {
          title: `The internal sphincter and the RAIR`,
          content: `Normally, distension of the rectum triggers the **rectoanal inhibitory reflex (RAIR)**: transient relaxation of the internal anal sphincter mediated by the intramural nerve plexus. This allows the sensitive anal canal to sample the rectal contents and is part of the normal defecation sequence.

In HD the internal sphincter lacks intrinsic inhibitory innervation, so the **RAIR is absent**. The internal sphincter remains contracted and acts as the final, unyielding point of obstruction. This explains why:

- **Anorectal manometry** showing an absent RAIR supports the diagnosis.
- Children may have obstructive symptoms after a technically perfect pull-through, because the internal sphincter, which is always preserved to protect continence, is itself aganglionic.
- **Botulinum toxin** injection into the internal sphincter, or rarely myectomy, can relieve such residual obstruction.`,
        },
        {
          title: `The transition zone`,
          content: `Between fully ganglionated and aganglionic bowel lies the **transition zone**, a segment of variable length in which ganglion cells are present but reduced in number, often confined to part of the circumference, and accompanied by hypertrophic nerve trunks. The transition zone may be **irregular**, extending further proximally on one side of the bowel than the other.

Transition-zone bowel does not function normally. Pulling it through to the anus (a **transition zone pull-through**) is one of the commonest preventable causes of persistent obstruction and enterocolitis after surgery. Most surgeons therefore resect to a level at least **5–10 cm above** the point where normal ganglion cells first appear on biopsy, or at least well into bowel shown to have a normal circumferential plexus.`,
        },
        {
          title: `Pathogenesis of enterocolitis`,
          content: `**Hirschsprung-associated enterocolitis (HAEC)** is an inflammatory disorder of the bowel that can occur before or after pull-through. Its pathogenesis is multifactorial and incompletely understood. Contributing factors include:

1. Stasis of faeces above a functional obstruction, promoting bacterial overgrowth.
2. Altered gut microbiota (dysbiosis), with reduced diversity.
3. Impaired mucosal barrier function, including abnormal mucin production and reduced secretory immunoglobulin A.
4. Abnormal immune responses in the intestinal wall.
5. Translocation of bacteria and toxins, leading to systemic sepsis.

Clinically, the bowel becomes distended, the mucosa inflamed and ulcerated, and in severe cases the inflammation is transmural, with risk of perforation, septic shock and death.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `The presentation of HD depends on age, the length of aganglionic bowel, and whether enterocolitis has developed. In well-resourced settings the large majority of cases (often quoted as around 90%) are diagnosed in the neonatal period. In our setting a substantial proportion present later.`,
      subsections: [
        {
          title: `Neonatal presentation`,
          content: `The cardinal neonatal features are:

1. **Delayed passage of meconium**: over 90% of normal term infants pass meconium within the first 24 hours, and almost all within 48 hours. Failure to pass meconium within 48 hours in a term baby should prompt evaluation for HD. Note that many infants with HD do pass some meconium, so a history of passing meconium does not exclude the diagnosis.
2. **Abdominal distension**, often progressive, sometimes with visible bowel loops.
3. **Bilious vomiting**, a sign of distal obstruction that always requires urgent assessment.
4. **Feeding intolerance**.

On examination the abdomen is distended and tympanitic. The anus is normally placed, which distinguishes HD from anorectal malformation. **Digital rectal examination** or insertion of a rectal tube may produce an **explosive release of gas and stool** (the blast or squirt sign) followed by temporary decompression. This sign is highly suggestive but not diagnostic. The rectum characteristically feels empty and tight.

Some babies present with **neonatal enterocolitis** (fever, distension, explosive foul diarrhoea, shock) or, rarely, with **perforation**, typically of the caecum or the appendix in long-segment disease. Perforation of the appendix in a neonate should always raise suspicion of HD.`,
        },
        {
          title: `Presentation in infancy and childhood`,
          content: `Children who escape neonatal diagnosis, usually those with short-segment disease, present with:

- **Chronic constipation dating from birth**, often worsening on weaning from breast milk to formula or solid food.
- **Abdominal distension** that may become massive, with a protuberant abdomen and thin limbs.
- **Failure to thrive** and malnutrition, sometimes with hypoalbuminaemia and anaemia.
- **Dependence on enemas, suppositories or purgatives**, including traditional remedies.
- Recurrent episodes of enterocolitis.
- A rectum that is usually **empty** on digital examination despite a loaded colon, with faecal masses palpable in the abdomen.

**Soiling (encopresis) is unusual** in HD, because the internal sphincter is tonically closed. This is a key point in distinguishing HD from functional constipation, where the rectum is packed with stool and overflow soiling is common.`,
        },
        {
          title: `Hirschsprung-associated enterocolitis`,
          content: `HAEC is the most important cause of death in HD and may be the presenting feature. It may occur before diagnosis, while awaiting surgery or at any time after pull-through, most often within the first two years after surgery.

Typical features:

- **Explosive, foul-smelling diarrhoea**, sometimes bloody
- **Abdominal distension**
- **Fever**, lethargy and poor feeding
- Vomiting, dehydration and, in severe cases, **septic shock**
- Radiographs showing dilated bowel loops, air–fluid levels, a cut-off sign in the rectosigmoid, and occasionally pneumatosis or free air

Risk factors include **delayed diagnosis**, **long-segment disease and total colonic aganglionosis**, **trisomy 21**, previous episodes of enterocolitis, and mechanical problems after pull-through such as anastomotic stricture or a retained aganglionic or transition-zone segment.

The paradox that a child with an obstructive disease presents with **diarrhoea** is a frequent source of error: the baby with HAEC may be treated for gastroenteritis while the underlying obstruction is missed.`,
        },
        {
          title: `Differential diagnosis in the neonate`,
          content: `| Condition | Distinguishing features |
|---|---|
| Meconium plug syndrome | Plug passed after enema with resolution; HD must still be excluded by biopsy in many cases |
| Small left colon syndrome | Infant of diabetic mother; contrast shows narrow descending colon with splenic flexure transition; resolves spontaneously |
| Meconium ileus | Associated with cystic fibrosis (rare in West Africa); microcolon; inspissated meconium in terminal ileum |
| Ileal or colonic atresia | Complete obstruction; microcolon on contrast enema; no decompression on rectal examination |
| Anorectal malformation | Abnormal or absent anus on inspection |
| Malrotation with volvulus | Bilious vomiting, often without early distension; upper GI contrast diagnostic; surgical emergency |
| Sepsis and electrolyte imbalance | Ileus with systemic signs; hypokalaemia; resolves with treatment |
| Hypothyroidism | Prolonged jaundice, lethargy, macroglossia; thyroid function tests |
| Maternal drugs | Magnesium sulphate or opioids given to the mother |
| Intestinal neuronal dysplasia and other dysmotility | Ganglion cells present; specialised histology required |`,
        },
        {
          title: `HD versus functional constipation`,
          content: `The older child with constipation is a frequent referral. The following comparison helps decide who needs a biopsy.

| Feature | Hirschsprung's disease | Functional constipation |
|---|---|---|
| Onset | From birth; delayed meconium | After infancy, often at toilet training or school entry |
| Meconium | Often delayed beyond 48 hours | Normal |
| Soiling | Rare | Common (overflow) |
| Stool-withholding behaviour | Absent | Characteristic |
| Growth | Often impaired | Usually normal |
| Abdominal distension | Common, may be gross | Mild or absent |
| Rectal examination | Empty, tight rectum; may release gas and stool | Large rectum loaded with hard stool near the anal verge |
| Enterocolitis | May occur | Does not occur |
| Stool size | Ribbon-like or small | Large, may block the toilet |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations in suspected HD aim to: confirm a distal obstruction; demonstrate the likely level of the transition zone; prove the diagnosis histologically; and assess the child's fitness for surgery. **Rectal biopsy is the only definitive test.** Radiology and manometry are supportive.`,
      subsections: [
        {
          title: `Plain abdominal radiograph`,
          content: `A supine (and, if needed, prone lateral or lateral decubitus) abdominal radiograph typically shows:

- Multiple dilated loops of bowel, suggesting **distal obstruction**
- **Absence of gas in the rectum**, or a paucity of distal gas
- Air–fluid levels on erect or decubitus views
- In the older child, a large faecal-loaded colon

In neonates it is often impossible to distinguish small from large bowel on plain film. Look specifically for **free gas** (perforation) and **pneumatosis intestinalis** (enterocolitis, or necrotising enterocolitis in a preterm baby).`,
        },
        {
          title: `Contrast enema technique`,
          content: `A properly performed contrast enema is the best imaging test for HD and helps plan surgery. Technique matters:

1. Avoid digital rectal examination and rectal washouts for 24–48 hours beforehand where possible, because decompression can obscure the transition zone.
2. Use **water-soluble contrast** in neonates (barium is acceptable in older children if there is no suspicion of perforation).
3. Insert a soft catheter **just inside the anal canal**, without inflating a balloon, which could distend and hide a short aganglionic rectum.
4. Inject slowly by hand and take **early lateral views** to see the rectum properly.
5. Obtain a **delayed film at 24 hours** to assess retention of contrast.`,
        },
        {
          title: `Contrast enema findings`,
          content: `| Finding | Significance |
|---|---|
| Transition zone (narrow distal bowel, funnel or cone to dilated proximal bowel) | Most specific sign; level guides surgical planning |
| Rectosigmoid index under 1 | Rectum narrower than sigmoid; normally the rectum is the widest part |
| Irregular, saw-tooth contractions of the aganglionic segment | Disorganised muscle activity |
| Mucosal irregularity or ulceration | Suggests enterocolitis |
| Retention of contrast on the 24-hour film | Supportive, especially in the neonate |
| Short, normal-calibre or microcolon | Suggests total colonic aganglionosis (or atresia, meconium ileus) |

The **rectosigmoid index** is the ratio of the maximum diameter of the rectum to the maximum diameter of the sigmoid colon. A normal index is greater than 1; an index below 1 suggests HD.

The radiological transition zone corresponds reasonably well to the pathological one in rectosigmoid disease, but it may be absent in the neonate and is often **misleading in total colonic aganglionosis**, where the colon may look nearly normal, short, or have a question-mark configuration. A normal enema does not exclude HD.`,
        },
        {
          title: `Anorectal manometry`,
          content: `Anorectal manometry measures anal canal pressure while a rectal balloon is inflated. In normal children the internal sphincter relaxes (the RAIR). **Absence of the RAIR** is consistent with HD.

- It is most useful in **older children** with chronic constipation, where a normal RAIR effectively excludes HD and may spare the child a biopsy.
- It is **less reliable in neonates and preterm infants**, in whom the reflex may be immature, and requires cooperation or sedation.
- It is not widely available in our setting.
- An absent RAIR with normal ganglion cells on biopsy suggests **internal anal sphincter achalasia**.`,
        },
        {
          title: `Rectal biopsy: the definitive test`,
          content: `**Suction rectal biopsy (SRB)** is the standard in neonates and young infants. It is performed at the bedside without general anaesthesia, using a suction biopsy device that captures mucosa and submucosa. Principles:

- Biopsies must be taken **above the physiological hypoganglionic zone** just above the dentate line, where ganglion cells are normally sparse. Take samples at least **1–2 cm above the dentate line in neonates** and somewhat higher in older children, often at two or three levels.
- The specimen must contain **adequate submucosa**; inadequate samples are a common cause of false positives.
- Risks are small but include bleeding and, rarely, perforation.

**Full-thickness rectal biopsy** under general anaesthesia samples the myenteric plexus as well. It is required in older children, where the mucosa is too thick for suction biopsy, when suction specimens are repeatedly inadequate or equivocal, and in many centres where histochemistry is unavailable and the pathologist relies on haematoxylin and eosin. It is performed transanally, from the posterior wall, at least 2–3 cm above the dentate line, and the defect is closed. It may cause scarring that later complicates the pull-through dissection, so the site should be chosen carefully.`,
        },
        {
          title: `Histopathology of the biopsy`,
          content: `| Technique | Finding in HD |
|---|---|
| Haematoxylin and eosin | **Absence of ganglion cells** in an adequate submucosal sample; hypertrophic nerve trunks (often over 40 micrometres in diameter) |
| Acetylcholinesterase (AChE) histochemistry | **Increased AChE-positive nerve fibres** in the lamina propria and muscularis mucosae; requires a fresh frozen specimen |
| Calretinin immunohistochemistry | **Absence of calretinin-positive nerve fibres** in the lamina propria; works on paraffin sections and is increasingly preferred |
| Frozen section (intraoperative) | Presence or absence of ganglion cells at a chosen level; used for levelling |

Calretinin immunohistochemistry is particularly valuable because it is performed on routine paraffin-embedded tissue and gives a clear positive or negative pattern; normal bowel shows calretinin-positive fibres, while aganglionic bowel does not. Where only haematoxylin and eosin is available, the pathologist must examine many serial sections before declaring ganglion cells absent, and the surgeon should provide **full-thickness or deep, well-orientated specimens**.

Diagnostic pitfalls include biopsies taken too low (false positive), inadequate submucosa (false positive), immature ganglion cells in preterm infants that are hard to recognise, and the transition zone (ganglion cells present but abnormal).`,
        },
        {
          title: `General and preoperative investigations`,
          content: `- **Full blood count**: anaemia and leucocytosis, especially in enterocolitis.
- **Urea, electrolytes and creatinine**: dehydration and electrolyte loss from vomiting, diarrhoea and washouts.
- **Serum albumin** and nutritional assessment in late presenters.
- **Blood culture** and C-reactive protein in suspected enterocolitis.
- **Blood group and crossmatch** before major surgery.
- **Echocardiography** where there is a murmur, Down syndrome or other syndromic features.
- **Thyroid function** where hypothyroidism is a differential.
- **Karyotype** where trisomy 21 or another syndrome is suspected.`,
        },
      ],
    },
    {
      title: `Initial Management and Preoperative Care`,
      content: `Once HD is suspected, the immediate priorities are **resuscitation, decompression, treatment of enterocolitis, confirmation of the diagnosis, and planning of definitive surgery**. A well-decompressed, well-nourished child with no active enterocolitis is the ideal candidate for a primary pull-through.`,
      subsections: [
        {
          title: `Resuscitation and decompression`,
          content: `1. **Nil by mouth** while obstructed, with a **nasogastric tube** on free drainage and regular aspiration.
2. **Intravenous fluids** to correct dehydration and electrolyte deficits, followed by maintenance fluids appropriate to age and weight.
3. **Rectal decompression** with a soft rectal tube and **rectal washouts** (see below).
4. **Broad-spectrum antibiotics** if enterocolitis is suspected.
5. Monitoring of urine output, temperature, abdominal girth and serum electrolytes.
6. Once decompression is effective and the child is well, **feeds are reintroduced**, ideally with breast milk.`,
        },
        {
          title: `Rectal washouts`,
          content: `Rectal washouts (rectal irrigations) are the mainstay of decompression before surgery and are often successful enough that a colostomy can be avoided.

**Technique**

- Use a soft, large-bore catheter (the largest that passes comfortably; sizes used in neonates and infants vary between units, commonly in the 12–20 French range), lubricated and passed gently through the aganglionic segment into the dilated bowel; rotation and gentle advancement help.
- Instil **warm normal saline in aliquots of about 10–20 mL/kg**, then allow it to drain by gravity, massaging the abdomen gently.
- Repeat until the returning fluid is clear; perform washouts **two to four times daily** initially, reducing as the child improves.
- Record the volumes instilled and returned. Large retained volumes risk fluid absorption.

**Safety rules**

- **Never use tap water or hypotonic fluid**, which can cause water intoxication and hyponatraemic seizures.
- **Avoid phosphate enemas** in infants, which can cause dangerous hyperphosphataemia and hypocalcaemia.
- Stop and reassess if there is bleeding, pain or failure to decompress; perforation is a rare but serious risk.

Washouts should be **taught to parents** if surgery is deferred or the child is to be discharged home before the pull-through. Families should be given clear instructions about warning signs of enterocolitis and how to reach the team.`,
        },
        {
          title: `Who needs a stoma first`,
          content: `A diverting stoma before definitive surgery is indicated when washouts cannot safely control the disease. Typical indications:

- **Failure of decompression** despite adequate washouts
- **Severe or recurrent enterocolitis** or septic shock
- **Perforation**
- **Gross dilatation** of the proximal colon in a late presenter, where a pull-through of hypertrophied, thick-walled bowel is technically unsafe
- **Severe malnutrition** or serious comorbidity, such as complex congenital heart disease
- **Total colonic aganglionosis** or long-segment disease when expertise for a primary pull-through is unavailable
- **Inability to perform washouts reliably** at home, or no access to pathology for levelling at the time of a primary procedure

The stoma must be fashioned in **ganglionated bowel**. A stoma in aganglionic bowel will not function and the child will remain obstructed.`,
        },
        {
          title: `Choosing the stoma site`,
          content: `| Stoma | When used | Comments |
|---|---|---|
| Levelling colostomy (at or just above the transition zone) | Standard where frozen section is available | Ganglion cells confirmed by seromuscular biopsies; preserves maximum colon for the pull-through |
| Sigmoid or descending colostomy in biopsy-proven ganglionic bowel | Rectosigmoid disease with clear transition zone | Biopsy the stoma site and confirm on paraffin sections if frozen section is not available |
| Right transverse colostomy | Traditionally used without frozen section, assuming the right colon is ganglionic | Fails in long-segment disease and total colonic aganglionosis; leaves aganglionic distal colon that must be removed later |
| Ileostomy | Total colonic aganglionosis | Ileum confirmed ganglionic; high output with salt and water loss |

The **levelling** procedure is performed at laparotomy or laparoscopy: seromuscular biopsies are taken from serial levels, starting distally, until ganglion cells are confirmed, and the stoma is created at the first normally ganglionated level, usually with a further biopsy of the stoma itself. Always send the biopsies for **formal paraffin histology** as well, to confirm the frozen-section report.`,
        },
      ],
    },
    {
      title: `Hirschsprung-Associated Enterocolitis: Assessment and Treatment`,
      content: `HAEC remains the leading cause of mortality in HD worldwide and is particularly lethal when diagnosis is delayed, as is common in resource-limited settings. Every resident must be able to recognise and treat it.`,
      subsections: [
        {
          title: `Diagnostic criteria and grading`,
          content: `There is no single diagnostic test. Two tools are widely cited:

- The **Delphi HAEC score** (Pastor and colleagues, 2009) combines history (diarrhoea, explosive stools, lethargy, previous enterocolitis), examination (distension, explosive rectal discharge, signs of shock), investigations (leucocytosis, left shift) and radiological findings (dilated loops, air–fluid levels, cut-off sign, pneumatosis, free air). A score of **10 or more** is regarded as indicating HAEC.
- The **APSA Hirschsprung Disease Interest Group guideline** (Gosain and colleagues, 2017) grades enterocolitis by severity and links each grade to treatment.

| Grade | Clinical picture | Usual management |
|---|---|---|
| Suspected or mild | Diarrhoea, mild distension, mild systemic upset | Oral metronidazole, oral fluids, rectal washouts; may be outpatient with close review |
| Definite or moderate | Explosive diarrhoea, distension, fever, radiological signs | Admission, nil by mouth, IV fluids, IV broad-spectrum antibiotics, washouts |
| Severe | Shock, peritonitis, perforation, pneumatosis | Resuscitation, intensive care, IV antibiotics, emergency stoma or laparotomy |`,
        },
        {
          title: `Treatment of enterocolitis`,
          content: `1. **Resuscitate**: airway, breathing, circulation; IV access; fluid boluses (10–20 mL/kg of isotonic crystalloid) for shock, repeated according to response.
2. **Decompress**: nasogastric tube; **rectal tube and saline washouts** to evacuate the infected stasis; this is the single most important local measure.
3. **Antibiotics**: broad-spectrum cover for Gram-negative and anaerobic organisms, for example intravenous ampicillin, gentamicin and metronidazole, or a third-generation cephalosporin with metronidazole, according to local protocols and sensitivities. Mild cases may be treated with oral metronidazole. Doses must follow a neonatal or paediatric formulary by age and weight. **Clostridioides difficile** should be considered and treated where suspected.
4. **Monitor** electrolytes, glucose, acid–base status, urine output and abdominal signs.
5. **Surgery** if there is perforation, peritonitis or failure to respond: a stoma in ganglionated bowel, and resection of non-viable bowel.

After an episode, look for a **mechanical cause**: stricture, retained aganglionosis, transition-zone pull-through, a tight internal sphincter, or a Duhamel spur.`,
        },
        {
          title: `Prevention of enterocolitis`,
          content: `Measures to reduce the risk of HAEC include:

- **Early diagnosis** and decompression before surgery
- **Routine rectal washouts** in the early postoperative period in some units, particularly in high-risk children (trisomy 21, long-segment disease, previous enterocolitis)
- **Anal dilatation** where a stricture is forming, although routine calibrated dilatation is practised in some units and not others
- **Botulinum toxin** injection into the internal sphincter for recurrent enterocolitis or obstructive symptoms due to non-relaxing sphincter
- **Probiotics** have been studied but evidence for routine use is limited and guidelines differ
- **Parental education** so that families recognise early signs (distension, explosive diarrhoea, fever) and seek care immediately`,
        },
      ],
    },
    {
      title: `Principles of Definitive Surgery`,
      content: `All definitive operations for HD share one aim: to **remove the aganglionic (and transition-zone) bowel and bring normally ganglionated bowel down to the anus**, while preserving the anal sphincter mechanism, the sensory anal canal and the pelvic nerves that control bladder and sexual function.`,
      subsections: [
        {
          title: `Principles common to all pull-throughs`,
          content: `1. **Confirm the diagnosis histologically** before any definitive operation.
2. **Confirm the level of normal ganglionated bowel** intraoperatively (frozen section) or from previous levelling biopsies, and resect transition-zone bowel.
3. **Preserve the dentate line and the anal transition zone**, which carry sensation essential for continence; the anastomosis should be placed about 0.5–1 cm above the dentate line in infants (more in older children), never at or below it.
4. **Preserve the internal and external sphincters**, avoiding overstretching during transanal dissection.
5. **Avoid injury to pelvic nerves, ureters, vas deferens, seminal vesicles, vagina and urethra**, especially in perirectal dissection.
6. Ensure a **tension-free, well-vascularised, untwisted** pull-through.
7. **Decompress and prepare the bowel** adequately before surgery; operate when the child is free of active enterocolitis.`,
        },
        {
          title: `Timing and staging`,
          content: `| Approach | Steps | Typical use |
|---|---|---|
| Single-stage (primary) pull-through | Pull-through without a stoma, often in the neonatal period or early infancy | Rectosigmoid disease, decompressed child, no enterocolitis, pathology available |
| Two-stage | Levelling stoma, then pull-through with simultaneous stoma closure | Long-segment disease, severe enterocolitis, late presenter with gross dilatation |
| Three-stage | Stoma; pull-through with protective proximal stoma; stoma closure | Older practice; still used when the pull-through is high-risk or the child is very unwell |

Primary pull-through in the neonatal period or early infancy is now standard in many centres, provided decompression is effective and the diagnosis is secure. There is no consensus on the ideal age; some surgeons prefer to wait until the baby is a few months old, arguing that the anatomy is larger and continence outcomes may be better, while others operate in the first weeks. Late presenters with massively dilated, thick-walled colon usually need a stoma and a period of decompression before a pull-through is safe.`,
        },
        {
          title: `An overall management pathway`,
          content: `The following sequence summarises the decisions from first suspicion to definitive surgery and can be used as a framework in a long case or viva.

1. Suspect HD in any term neonate who has not passed meconium by 48 hours, any neonate with distal obstruction and a normal anus, and any child with constipation dating from birth.
2. Resuscitate: nasogastric decompression, intravenous fluids, correction of electrolytes, and antibiotics if enterocolitis is possible.
3. Image: a plain radiograph for distal obstruction and free gas, then a carefully performed contrast enema before any washout.
4. Decompress with rectal washouts and assess the response over the next few days.
5. Prove the diagnosis with rectal biopsy (suction in the young infant, full-thickness in older children or where only haematoxylin and eosin is available).
6. Screen for associated anomalies: cardiac assessment, hearing, syndromic features, family history.
7. Decide on staging. If washouts work, the child is thriving and pathology support exists, plan a primary pull-through; otherwise create a levelling stoma in proven ganglionated bowel.
8. Perform the definitive pull-through with intraoperative confirmation of a normal proximal margin, then confirm it on paraffin sections of the resected specimen.
9. Educate the family on enterocolitis, skin care and follow-up, and enrol the child in long-term review into adolescence.`,
        },
      ],
    },
    {
      title: `The Definitive Operations`,
      content: `Four operations dominate the history and current practice of HD surgery. Each may be performed open, laparoscopic-assisted or, for the endorectal approach, entirely transanally. Candidates are frequently asked to describe and compare them.`,
      subsections: [
        {
          title: `Swenson rectosigmoidectomy`,
          content: `Described by **Swenson and Bill in 1948**, this was the first successful operation. The aganglionic rectum and sigmoid are mobilised by **full-thickness dissection close to the rectal wall**, prolapsed (intussuscepted) through the anus, and resected; the ganglionated colon is then anastomosed to the anal canal just above the dentate line, often with a slightly oblique anastomosis that is lower posteriorly.

- **Advantages**: removes all aganglionic bowel; anatomically logical; good long-term results in experienced hands; the transanal version (full-thickness transanal dissection) is popular in some centres.
- **Disadvantages**: the extensive perirectal dissection risks **injury to pelvic nerves** (urinary retention, sexual dysfunction), vas deferens and seminal vesicles; this was the main reason other operations were developed.`,
        },
        {
          title: `Duhamel retrorectal pull-through`,
          content: `Described by **Duhamel in 1956**. The aganglionic rectum is divided and closed at the peritoneal reflection and **left in place**. The ganglionated colon is brought down through the **retrorectal (presacral) space** and anastomosed to the posterior wall of the rectum just above the dentate line. The common wall (septum) between the native anterior rectum and the pulled-through posterior colon is divided with a stapler, creating a **neorectum** whose anterior wall is aganglionic and whose posterior wall is ganglionated.

- **Advantages**: avoids anterior pelvic dissection, so less risk to the nerves of bladder and sexual function; creates a large reservoir; **particularly useful in older children, in late presenters with dilated bowel, in redo surgery and in total colonic aganglionosis**; widely used in African and Asian centres.
- **Disadvantages**: a residual **spur** if the septum is not fully divided, which can fill with faeces (**faecaloma**, pouchitis) and cause obstruction or enterocolitis; the retained aganglionic rectal pouch can become dilated over time.`,
        },
        {
          title: `Soave endorectal pull-through`,
          content: `Described by **Soave in 1964** and modified by Boley (primary anastomosis) and others. The rectal **mucosa and submucosa are dissected away from the muscular wall** (endorectal or mucosectomy dissection), leaving a muscular cuff. The ganglionated colon is pulled through **inside this muscular cuff** and anastomosed to the anal canal above the dentate line.

- **Advantages**: the dissection is within the rectal wall, so **pelvic nerves and structures are protected**; avoids the Duhamel spur.
- **Disadvantages**: the muscular cuff may **constrict** the pull-through, causing obstruction or enterocolitis, or harbour a **cuff abscess**. Modern practice uses a **short cuff** (a few centimetres) and **splits the cuff** posteriorly to prevent constriction.`,
        },
        {
          title: `Transanal endorectal pull-through`,
          content: `The **transanal endorectal pull-through (TERPT)**, popularised by **De la Torre and Ortega in 1998**, performs the Soave-type dissection entirely through the anus, without laparotomy or laparoscopy, in children with rectosigmoid disease.

**Key steps**

1. Position the child in lithotomy or prone jack-knife; place stay sutures or a retractor to evert the anus gently.
2. Make a circumferential mucosal incision **0.5–1 cm above the dentate line** in infants.
3. Develop the submucosal plane proximally for a short distance, then incise the rectal muscle circumferentially and continue the dissection **full thickness on the bowel wall**, dividing the mesorectal vessels close to the bowel.
4. Deliver the rectum and colon through the anus until the transition zone and normally ganglionated bowel are reached, confirmed by **frozen-section biopsies**.
5. Split the short muscular cuff posteriorly.
6. Resect the aganglionic and transition-zone bowel and perform a **coloanal anastomosis** with interrupted absorbable sutures, ensuring the colon is not twisted.

**Laparoscopic assistance** (Georgeson, 1995) is added when the transition zone is higher, to take biopsies, mobilise the colon and divide mesenteric vessels under vision.

- **Advantages**: no abdominal incision; less pain, shorter stay, early feeding; good cosmetic result; well suited to settings without laparoscopy.
- **Disadvantages**: risk of **overstretching the sphincters** during prolonged eversion, possibly affecting continence; difficulty judging the transition zone without abdominal access; risk of twisting the pull-through.`,
        },
        {
          title: `Comparison of the operations`,
          content: `| Feature | Swenson | Duhamel | Soave / TERPT |
|---|---|---|---|
| Plane of dissection | Full thickness, outside rectal wall | Retrorectal space | Submucosal, inside muscular cuff |
| Aganglionic rectum | Removed | Anterior wall retained | Muscular cuff retained |
| Pelvic nerve risk | Highest | Low | Low |
| Characteristic complication | Nerve injury, anastomotic leak | Spur, faecaloma, pouch dilatation | Cuff constriction, cuff abscess |
| Best suited to | Experienced surgeon, infant | Older child, late presenter, TCA, redo | Infant with rectosigmoid disease |

No randomised trial has shown one procedure to be clearly superior for long-term continence; outcomes depend more on **surgical experience, accurate histological levelling, and meticulous technique** than on the choice of operation.`,
        },
        {
          title: `Total colonic aganglionosis`,
          content: `Total colonic aganglionosis (TCA) is the most challenging form. Features include:

- Presentation as **distal small bowel obstruction** or neonatal perforation; the contrast enema may be normal, show a **microcolon** or a short, featureless colon.
- Diagnosis is often made at laparotomy when levelling biopsies show aganglionosis throughout the colon; serial ileal biopsies are taken to find the **level of normal ganglion cells**.
- Initial management is usually an **ileostomy** at the level of normal ganglionated ileum.
- Definitive surgery, typically when the child is older and thriving, is an **ileoanal pull-through**: straight ileoanal (Soave or Swenson type) or **Duhamel ileal pull-through**, sometimes with a long side-to-side ileocolic anastomosis (Martin or Kimura modifications) intended to improve water absorption, although these patches of aganglionic colon carry risks of stasis and enterocolitis.

Long-term problems include **high stool output, sodium and water depletion, perianal excoriation, enterocolitis, and failure to thrive**. Children with ileostomies need **sodium supplementation** and careful monitoring of urinary sodium and growth. Mortality and morbidity are higher than in rectosigmoid disease, and lifelong follow-up is essential.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `Postoperative care focuses on early recovery, protection of the anastomosis, detection of complications, and education of the family.`,
      subsections: [
        {
          title: `Routine postoperative care`,
          content: `- Early feeding after transanal procedures, often within 24 hours; later after laparotomy or stoma closure.
- Analgesia, including regional techniques where available.
- **Perianal skin care** with barrier creams; frequent loose stools are common in the first weeks and excoriation is distressing.
- **Anastomotic calibration** with a finger or dilator at about two weeks in some units, with a programme of home dilatation if narrowing is found; practice varies between surgeons.
- **Parental education** on enterocolitis warning signs, washouts and diet.
- Histology review of the resected specimen to confirm that the proximal margin is normally ganglionated.`,
        },
        {
          title: `Early complications`,
          content: `| Complication | Features | Management |
|---|---|---|
| Anastomotic leak | Fever, pelvic sepsis, peritonitis, rectal discharge | Antibiotics, drainage, diverting stoma |
| Bleeding | Rectal bleeding, falling haemoglobin | Transfusion; examination under anaesthesia |
| Wound infection | After open procedures | Drainage and antibiotics |
| Early enterocolitis | Distension, diarrhoea, fever | As for HAEC; check for distal obstruction |
| Retraction or ischaemia of pull-through | Dusky or retracted bowel at anus | Examination under anaesthesia, often a stoma and redo |
| Urinary retention | After extensive pelvic dissection | Catheter; usually transient |
| Adhesive small bowel obstruction | After any abdominal procedure | Conservative initially, laparotomy if it fails |`,
        },
        {
          title: `Late complications`,
          content: `- **Anastomotic stricture**: presents with obstruction or enterocolitis; managed with serial dilatation, rarely revision.
- **Persistent obstructive symptoms**: see the algorithm below.
- **Recurrent enterocolitis**.
- **Faecal incontinence or soiling**: from sphincter damage, loss of the dentate line, overflow from constipation, or hypermotility of the pull-through.
- **Duhamel spur or pouch problems**: faecaloma, pouchitis.
- **Cuff problems** after Soave: constriction, abscess.
- **Urinary and sexual dysfunction**: after extensive pelvic dissection, now uncommon.
- **Retained or acquired aganglionosis**: retained if the surgeon pulled through aganglionic bowel; acquired aganglionosis, a rare event thought to result from ischaemia of the pull-through.`,
        },
      ],
    },
    {
      title: `Persistent Problems After Pull-Through`,
      content: `A significant minority of children continue to have bowel problems after an apparently successful operation. They need a **structured evaluation**, not repeated empirical treatment. The APSA Hirschsprung Disease Interest Group guideline for postoperative obstructive symptoms (Langer and colleagues, 2017) and its companion guideline on soiling provide a framework.`,
      subsections: [
        {
          title: `Causes of persistent obstruction`,
          content: `| Category | Causes | Key test |
|---|---|---|
| Mechanical obstruction | Anastomotic stricture, twisted pull-through, Duhamel spur, Soave cuff constriction | Examination under anaesthesia, contrast enema |
| Abnormal bowel pulled through | Retained aganglionosis, transition-zone pull-through, acquired aganglionosis | Repeat rectal biopsy above the anastomosis |
| Non-relaxing internal sphincter | Aganglionic internal sphincter (always present) | Response to botulinum toxin |
| Dysmotility of proximal bowel | Intestinal neuronal dysplasia or other dysmotility | Colonic motility studies (specialist) |
| Functional constipation and withholding | Behavioural stool-holding after surgery | History and exclusion of the above |`,
        },
        {
          title: `Algorithm for obstructive symptoms`,
          content: `1. **Review the original histology** and operative note: was the proximal margin normally ganglionated around its whole circumference?
2. **Examine under anaesthesia**: look for stricture, twist, spur or cuff; dilate a stricture.
3. **Contrast enema**: shows strictures, twisting, a dilated pouch or a retained narrow segment.
4. **Repeat rectal biopsy** above the anastomosis to look for aganglionosis or transition-zone bowel.
5. If anatomy and histology are normal, consider **botulinum toxin injection** into the internal sphincter; a good response supports a non-relaxing sphincter, and injection may be repeated.
6. If symptoms persist, investigate for **proximal dysmotility** and treat **functional constipation** with laxatives, diet and behavioural measures.
7. **Redo pull-through** is indicated for retained aganglionosis, transition-zone pull-through, severe stricture or major anatomical problems; the Duhamel operation is often chosen for redo surgery.

Remember that **obstruction and enterocolitis are linked**: a child with recurrent HAEC after surgery should be assumed to have a distal obstruction until proven otherwise.`,
        },
        {
          title: `Botulinum toxin and sphincter myectomy`,
          content: `Because the internal anal sphincter is always aganglionic, a non-relaxing sphincter is a common cause of obstructive symptoms and enterocolitis once mechanical and histological causes have been excluded.

- **Botulinum toxin A** is injected under anaesthesia into the internal sphincter, usually in four quadrants. It blocks acetylcholine release and relaxes the sphincter for several months.
- A good response supports the diagnosis and the injection may be repeated; many children need only a few courses before symptoms settle with growth.
- Doses and preparations differ between units and products, so follow a local or published protocol rather than a single quoted figure.
- Side effects are usually minor, with temporary soiling the commonest.
- **Posterior internal sphincter myectomy** was used before botulinum toxin became available and is now reserved for selected children who respond to toxin but relapse repeatedly, because it is irreversible and may affect continence.
- Where botulinum toxin is unavailable, regular anal dilatation, laxatives and washouts are used, with referral to a centre that can provide it if symptoms persist.`,
        },
        {
          title: `Soiling and incontinence`,
          content: `Soiling after pull-through has three broad causes, and treatment depends on which is present:

- **Abnormal sphincter or loss of sensation**: injury to the sphincters or excision of the dentate line. Assessed by examination under anaesthesia and, where available, endoanal ultrasound or manometry.
- **Overflow from constipation**: treated with laxatives and a bowel management programme.
- **Hypermotility**: rapid transit of the pull-through; treated with dietary measures (constipating diet, soluble fibre) and loperamide where appropriate.

A **bowel management programme**, using daily large-volume enemas or, in selected older children, an antegrade continence enema through an appendicostomy (Malone procedure) or caecostomy, can keep a child clean and socially continent even when the anatomy is imperfect. Psychological support for the child and family is an essential part of care.`,
        },
      ],
    },
    {
      title: `Special Groups and Situations`,
      content: `Although HD is a disease of infancy, surgeons encounter it in older children, adolescents and adults, and in children with complex comorbidity.`,
      subsections: [
        {
          title: `Preterm infants and trisomy 21`,
          content: `**Preterm infants** may have immature ganglion cells that are difficult to identify on biopsy and may need repeat biopsy later; delayed passage of meconium is less specific in preterm babies, and necrotising enterocolitis is an important differential.

**Children with trisomy 21** have higher rates of enterocolitis, congenital heart disease, hypotonia and developmental delay, and their continence outcomes are on average worse. Cardiac assessment before surgery is essential, and families should be counselled that achieving continence may take longer.`,
        },
        {
          title: `Variant HD and allied disorders`,
          content: `Some children have Hirschsprung-like symptoms but ganglion cells are present on biopsy. These **allied disorders** are uncommon, their definitions are debated, and their diagnosis requires an experienced pathologist with special stains.

| Disorder | Key features | Usual management |
|---|---|---|
| Internal anal sphincter achalasia | Absent RAIR on manometry with normal ganglion cells on biopsy | Laxatives, botulinum toxin; myectomy in selected cases |
| Intestinal neuronal dysplasia type B | Hyperplastic, giant submucosal ganglia; diagnostic criteria disputed | Mostly conservative bowel management; surgery rarely needed |
| Isolated hypoganglionosis | Sparse, small myenteric ganglia; needs full-thickness biopsy | Often resection and pull-through, as for HD |
| Immature ganglia | Small, hard-to-recognise ganglion cells in preterm infants | Conservative care and repeat biopsy later |
| Chronic intestinal pseudo-obstruction | Diffuse dysmotility of small and large bowel | Nutritional support, decompression, specialist referral |

Allied disorders are also an important cause of persistent symptoms after a technically sound pull-through, which is why a specialist histology review is part of the evaluation of a child who has not done well.`,
        },
        {
          title: `Late presentation in older children`,
          content: `Late presenters, common in Nigerian practice, usually have short-segment disease with **massively dilated, hypertrophied proximal colon** that may be loaded with faecaliths, and are often malnourished.

- **Diagnosis**: full-thickness rectal biopsy is generally needed, because the mucosa is thick and suction biopsy is often inadequate.
- **Preparation**: nutritional rehabilitation; washouts or manual evacuation under anaesthesia of faecal masses; correction of anaemia and hypoalbuminaemia.
- **Strategy**: a staged approach with a levelling colostomy is often safer, allowing the dilated colon to decompress and the child to recover nutritionally. The **Duhamel** procedure is frequently preferred in these children because it handles size discrepancy well and avoids anterior dissection.
- **Resection of grossly dilated colon**: proximal colon that remains grossly dilated and non-functional after decompression may need resection at the pull-through, because pulling through a decompensated, atonic megacolon gives poor function.`,
        },
        {
          title: `Hirschsprung's disease in adults`,
          content: `HD in adults is rare and almost always short-segment. Patients describe **lifelong constipation** from infancy, dependence on laxatives and enemas, abdominal distension and sometimes **sigmoid volvulus** or faecal impaction. The diagnosis is often missed for years because the condition is assumed to be a disease of children.

- Investigations include contrast enema (showing a narrow rectum with dilated proximal colon), anorectal manometry (absent RAIR) and **full-thickness rectal biopsy**.
- The **Duhamel** operation is favoured by many surgeons in adults, sometimes with a temporary diverting stoma because of the size of the proximal bowel.
- Differential diagnosis includes idiopathic megacolon and megarectum, Chagas disease (in South American patients), slow-transit constipation and colonic pseudo-obstruction.`,
        },
        {
          title: `Pregnancy and adulthood after HD`,
          content: `Many children treated for HD now reach adulthood. Long-term issues include:

- **Bowel function**: most achieve acceptable function, but a proportion continue to have constipation, soiling or episodes of urgency, which may affect quality of life and employment.
- **Sexual and urinary function**: generally preserved with modern techniques, but worth asking about in adolescents and adults.
- **Pregnancy**: women who have had a pull-through can conceive and carry pregnancies; the mode of delivery should be decided by the obstetrician with input from the surgeon, and good continence before pregnancy is reassuring. Constipation may worsen during pregnancy.
- **Genetic counselling**: the risk to offspring depends on the sex and segment length of the affected parent and on any identified gene variant.
- **Transition to adult care**: structured handover from paediatric to adult colorectal services is recommended.`,
        },
      ],
    },
    {
      title: `Management in Resource-Limited Settings`,
      content: `Hirschsprung's disease can be treated well in low-resource settings, but the pathway must be adapted to the facilities available. The goal is the same everywhere: a confirmed diagnosis, a safe decompressed child, and a definitive operation that brings ganglionated bowel to the anus.`,
      subsections: [
        {
          title: `Diagnosis without advanced pathology`,
          content: `- Where suction biopsy equipment and histochemistry are unavailable, perform a **full-thickness rectal biopsy** under general anaesthesia, taken posteriorly at an adequate height, orientated on a piece of card or filter paper, and sent with a clear clinical request.
- Discuss with the pathologist in advance: examination of **multiple serial sections** for ganglion cells, and a report of nerve trunk hypertrophy, improves reliability on haematoxylin and eosin.
- **Calretinin immunohistochemistry**, which works on paraffin sections, is increasingly available in referral centres and may be requested on blocks sent from district hospitals.
- Without frozen section, levelling biopsies taken at operation can be sent for paraffin histology and the definitive pull-through planned once results are known; the stoma site itself should be biopsied.`,
        },
        {
          title: `Staging, washouts and the family`,
          content: `- **Home rectal washouts** taught to mothers allow many babies to be maintained safely until surgery, avoiding a colostomy. Families need training, a supply of suitable catheters, and clear instructions to prepare **normal saline**, either from sterile supplies or by a well-explained recipe using boiled, cooled water and measured salt.
- Where follow-up is unreliable or washouts cannot be performed, a **levelling colostomy** may be the safer choice, despite its own morbidity: prolapse, retraction, skin excoriation and stoma care costs.
- A **single-stage transanal endorectal pull-through** requires no laparoscopy and is well suited to district or regional centres with appropriately trained surgeons and pathology support.
- Plan surgery to avoid long waits: delays increase the risk of enterocolitis and death.`,
        },
        {
          title: `Systems and outreach`,
          content: `- **Educate birth attendants, nurses and general practitioners** that failure to pass meconium in 48 hours is abnormal and needs referral.
- Counsel families against **harmful traditional enemas and purgatives**, which can cause perforation, mucosal injury and electrolyte disturbance.
- Build referral links between district hospitals and paediatric surgical centres, including transport of biopsy specimens.
- Keep a **local registry** of cases and outcomes; good local data are scarce and would help plan services.
- Ensure **long-term follow-up**, because problems such as stricture, enterocolitis and soiling can be treated when recognised early.`,
        },
      ],
    },
    {
      title: `Prognosis and Long-Term Follow-Up`,
      content: `With timely diagnosis and appropriate surgery, the majority of children with rectosigmoid HD achieve **satisfactory bowel function**, but "satisfactory" is not the same as normal. Long-term studies from many centres show that a proportion of children have ongoing constipation, soiling or enterocolitis, and that bowel function often **improves with age**, particularly through adolescence.

Factors associated with a poorer outcome include:

- Long-segment disease and **total colonic aganglionosis**
- **Trisomy 21** and other syndromes with developmental delay
- **Delayed diagnosis** and preoperative enterocolitis
- Complications such as anastomotic leak, stricture and retained aganglionosis
- Technical injury to the sphincters or excision of the dentate line

Mortality in high-income settings is now low and is mostly associated with enterocolitis and associated anomalies. In low-resource settings mortality remains higher, chiefly because of **late presentation, enterocolitis and sepsis**, which underlines the importance of early recognition and referral.`,
      subsections: [
        {
          title: `A follow-up schedule`,
          content: `| Stage | Focus |
|---|---|
| First month after surgery | Wound and anastomosis, perianal skin, enterocolitis warning signs, calibration where practised |
| First year | Stool pattern, growth, enterocolitis episodes, stricture |
| Toilet-training age | Continence assessment, constipation, behavioural issues |
| School age | Social continence, bowel management programme if needed, psychological support |
| Adolescence | Body image, sexual and urinary function, transition to adult services |
| Adulthood | Bowel function, fertility and pregnancy, genetic counselling |

Validated bowel function scores, such as the Krickenbeck classification of functional outcome and the Rintala bowel function score, help standardise follow-up and allow units to audit their results.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Hirschsprung's disease is the absence of ganglion cells in the myenteric and submucosal plexuses, beginning at the internal anal sphincter and extending proximally in a continuous segment.`,
    `It results from failure of craniocaudal colonisation of the gut by vagal neural crest cells between the fifth and twelfth weeks of gestation.`,
    `Incidence is about 1 in 5,000 live births with a male predominance of about 4:1; three-quarters or more have rectosigmoid disease.`,
    `RET is the principal gene; associations include trisomy 21, Waardenburg–Shah, Mowat–Wilson and congenital central hypoventilation syndromes, and MEN2A.`,
    `Failure to pass meconium within 48 hours in a term baby, with distension and bilious vomiting, should prompt evaluation for HD.`,
    `The explosive release of gas and stool after rectal examination is suggestive, and an empty tight rectum distinguishes HD from functional constipation, in which the rectum is loaded and soiling is common.`,
    `Contrast enema, performed without prior washout and without a balloon catheter, shows a transition zone and a rectosigmoid index below 1, but a normal study does not exclude HD.`,
    `Rectal biopsy is the only definitive test: absent ganglion cells, hypertrophic nerve trunks, increased acetylcholinesterase staining and absent calretinin-positive fibres.`,
    `Hirschsprung-associated enterocolitis is the main cause of death; treat with resuscitation, rectal washouts and broad-spectrum antibiotics, and look for a mechanical cause.`,
    `Rectal washouts with warm normal saline, never tap water or phosphate enemas, decompress most babies and often avoid a colostomy.`,
    `Any stoma must be placed in biopsy-proven ganglionated bowel.`,
    `All pull-throughs remove aganglionic and transition-zone bowel and anastomose ganglionated bowel just above the dentate line while protecting the sphincters and pelvic nerves.`,
    `Persistent symptoms after pull-through demand a structured search for mechanical obstruction, abnormal pulled-through bowel, a non-relaxing sphincter, dysmotility or functional constipation.`,
  ],

  examTips: [
    `When asked for the definitive diagnostic test, always answer rectal biopsy; contrast enema and manometry are supportive investigations.`,
    `Be able to draw and compare the Swenson, Duhamel and Soave operations with the plane of dissection and the characteristic complication of each.`,
    `In a long case of a late-presenting Nigerian child with HD, discuss nutrition, full-thickness biopsy, the staged approach, levelling colostomy and the choice of Duhamel for dilated bowel.`,
    `State the differences between HD and functional constipation in a table: onset, meconium, soiling, rectal examination, growth and enterocolitis.`,
    `In vivas on enterocolitis, emphasise the paradox of diarrhoea in an obstructive disease and that rectal washout is the key local treatment.`,
    `For Part II, know the APSA guidelines on enterocolitis and postoperative obstructive symptoms, and the causes of failure after pull-through.`,
    `Know the genetic associations, especially the RET loss-of-function versus gain-of-function link to MEN2.`,
  ],

  clinicalPearls: [
    `A neonate with a perforated appendix or caecum has Hirschsprung's disease until proven otherwise.`,
    `A baby who passed some meconium can still have HD; the history of delay, not its complete absence, matters.`,
    `Do not perform a washout or rectal examination just before the contrast enema; you will wash away the transition zone.`,
    `A colostomy that does not work in a child with HD is almost always sited in aganglionic bowel.`,
    `The child with HD who suddenly develops diarrhoea is not getting better; think enterocolitis and start washouts.`,
    `Soiling in a constipated child strongly favours functional constipation; HD children are usually clean because the internal sphincter stays closed.`,
    `Ask the pathologist to read the resected specimen's proximal margin around its whole circumference; transition zones are irregular.`,
    `After any pull-through, recurrent enterocolitis means look for a distal obstruction, whether stricture, spur, twist, retained aganglionosis or a tight sphincter.`,
  ],

  commonMistakes: [
    `Treating a baby with HAEC as simple gastroenteritis and missing the underlying obstruction.`,
    `Taking a suction biopsy too close to the dentate line, where ganglion cells are normally sparse, and making a false diagnosis of HD.`,
    `Using tap water or phosphate enemas for washouts in infants, causing water intoxication or hyperphosphataemia.`,
    `Fashioning a colostomy without biopsy confirmation that the bowel is ganglionated.`,
    `Pulling through transition-zone bowel because the resection stopped at the first ganglion cell seen.`,
    `Excising or anastomosing at the dentate line, destroying the sensory anal canal and causing incontinence.`,
    `Excluding HD because of a normal contrast enema, particularly in total colonic aganglionosis.`,
    `Labelling persistent symptoms after pull-through as behavioural without first excluding a mechanical or histological cause.`,
  ],

  references: [
    `Holcomb GW III, Murphy JP, St Peter SD, editors. Holcomb and Ashcraft's Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020. Chapter on Hirschsprung disease.`,
    `Coran AG, Adzick NS, Krummel TM, Laberge JM, Shamberger RC, Caldamone AA, editors. Pediatric Surgery. 7th ed. Philadelphia: Elsevier Mosby; 2012. Chapters on Hirschsprung disease.`,
    `Ameh EA, Bickler SW, Lakhoo K, Nwomeh BC, Poenaru D, editors. Paediatric Surgery: A Comprehensive Text for Africa. Seattle: Global HELP Organization; 2011. Chapter on Hirschsprung disease.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on paediatric surgery.`,
    `Swenson O, Bill AH. Resection of rectum and rectosigmoid with preservation of the sphincter for benign spastic lesions producing megacolon: an experimental study. Surgery. 1948;24(2):212–220.`,
    `De la Torre-Mondragón L, Ortega-Salgado JA. Transanal endorectal pull-through for Hirschsprung's disease. J Pediatr Surg. 1998;33(8):1283–1286.`,
    `Georgeson KE, Fuenfer MM, Hardin WD. Primary laparoscopic pull-through for Hirschsprung's disease in infants and children. J Pediatr Surg. 1995;30(7):1017–1021.`,
    `Pastor AC, Osman F, Teitelbaum DH, Caty MG, Langer JC. Development of a standardized definition for Hirschsprung's-associated enterocolitis: a Delphi analysis. J Pediatr Surg. 2009;44(1):251–256.`,
    `Gosain A, Frykman PK, Cowles RA, et al. Guidelines for the diagnosis and management of Hirschsprung-associated enterocolitis. Pediatr Surg Int. 2017;33(5):517–521.`,
    `Langer JC, Rollins MD, Levitt M, et al. Guidelines for the management of postoperative obstructive symptoms in children with Hirschsprung disease. Pediatr Surg Int. 2017;33(5):523–526.`,
    `Kenny SE, Tam PK, Garcia-Barcelo M. Hirschsprung's disease. Semin Pediatr Surg. 2010;19(3):194–200.`,
    `Saadai P, Trappey AF, Goldstein AM, et al. Guidelines for the management of postoperative soiling in children with Hirschsprung disease. Pediatr Surg Int. 2019;35(8):829–834.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A term boy aged 60 hours has not passed meconium. He has abdominal distension and two bilious vomits. The anus is normal. Digital rectal examination is followed by an explosive gush of gas and meconium and the abdomen softens. Which investigation will establish the diagnosis?`,
      options: [
        `Plain abdominal radiograph`,
        `Suction rectal biopsy`,
        `Water-soluble contrast enema`,
        `Anorectal manometry`,
        `Upper gastrointestinal contrast study`,
      ],
      correctAnswer: 1,
      explanation: `The picture strongly suggests Hirschsprung's disease, and the only definitive test is rectal biopsy; in a neonate, suction biopsy taken above the hypoganglionic zone is the standard. A contrast enema is valuable to show the transition zone and plan surgery, but it can be normal in HD and is not diagnostic. A plain film only confirms distal obstruction. Manometry is unreliable in neonates. An upper GI study is used to exclude malrotation, which is less likely when distension and decompression dominate.`,
    },
    {
      id: 'q2',
      question: `A suction rectal biopsy from a 10-day-old infant with suspected HD is reported as showing no ganglion cells. The specimen consists mainly of mucosa with very little submucosa, and the operating note records that it was taken 0.5 cm above the dentate line. What is the most appropriate next step?`,
      options: [
        `Proceed to a transanal endorectal pull-through`,
        `Fashion a right transverse colostomy`,
        `Start rectal washouts and discharge without further tests`,
        `Repeat the biopsy at a higher level with adequate submucosa`,
        `Perform anorectal manometry to confirm the diagnosis`,
      ],
      correctAnswer: 3,
      explanation: `Two errors make this result unreliable: the biopsy was taken within the physiological hypoganglionic zone just above the dentate line, and it lacks adequate submucosa. Absence of ganglion cells in such a sample may be a false positive, so the biopsy must be repeated at least 1–2 cm above the dentate line with adequate submucosa. Proceeding to a pull-through or stoma on an unreliable result risks unnecessary major surgery. Manometry is unreliable in neonates and cannot replace histology.`,
    },
    {
      id: 'q3',
      question: `A 2-year-old with rectosigmoid HD awaiting pull-through is brought in with 24 hours of explosive, foul-smelling diarrhoea, abdominal distension, fever of 38.9 °C and lethargy. He is tachycardic with delayed capillary refill. After fluid resuscitation and IV antibiotics, which additional measure is most important?`,
      options: [
        `Rectal tube decompression and saline washouts`,
        `Oral loperamide to reduce stool losses`,
        `Urgent transanal pull-through`,
        `A barium enema to assess the colon`,
        `Withholding all antibiotics until stool culture results are known`,
      ],
      correctAnswer: 0,
      explanation: `This is Hirschsprung-associated enterocolitis. Beyond resuscitation and broad-spectrum antibiotics, the key local treatment is decompression of the stagnant, infected bowel with a rectal tube and saline washouts. Antidiarrhoeal agents such as loperamide worsen stasis and risk toxic dilatation. Definitive surgery should not be performed during active enterocolitis. Barium enema risks perforation of inflamed bowel and adds nothing urgent. Antibiotics must not be delayed for culture results in a septic child.`,
    },
    {
      id: 'q4',
      question: `A mother is being trained to perform home rectal washouts for her 3-week-old baby with confirmed HD while awaiting surgery. Which instruction is correct?`,
      options: [
        `Use cool tap water because it is clean and readily available`,
        `Use a phosphate enema daily to soften the stool`,
        `Use warm normal saline in small aliquots until the return is clear`,
        `Instil a single large volume of fluid once a week`,
        `Insert the catheter only 1 cm into the anal canal to avoid perforation`,
      ],
      correctAnswer: 2,
      explanation: `Washouts use warm normal saline instilled in aliquots of about 10–20 mL/kg and allowed to drain, repeated until the return is clear, usually more than once daily initially. Tap water is hypotonic and can cause water intoxication and hyponatraemic seizures. Phosphate enemas can cause severe hyperphosphataemia and hypocalcaemia in infants. A single weekly washout will not decompress the bowel. The catheter must pass through the aganglionic segment into the dilated bowel; leaving it in the anal canal is ineffective.`,
    },
    {
      id: 'q5',
      question: `A 6-year-old girl has had constipation since the age of 3, when she started school. She soils her underwear most days, hides to pass large hard stools and has normal growth. Her mother recalls that she passed meconium on the first day. Rectal examination shows a large rectum loaded with hard stool just inside the anal verge. What is the most likely diagnosis?`,
      options: [
        `Short-segment Hirschsprung's disease`,
        `Internal anal sphincter achalasia`,
        `Hypothyroidism`,
        `Intestinal neuronal dysplasia`,
        `Functional constipation`,
      ],
      correctAnswer: 4,
      explanation: `Onset after infancy, normal passage of meconium, stool-withholding behaviour, overflow soiling, normal growth and a capacious rectum loaded with stool near the anal verge are classic for functional constipation. Hirschsprung's disease usually begins at birth, soiling is rare and the rectum is typically empty. Internal sphincter achalasia and neuronal dysplasia are uncommon and rarely present with withholding behaviour. Hypothyroidism would usually have other features such as poor growth and lethargy.`,
    },
    {
      id: 'q6',
      question: `A 4-day-old infant is booked for a contrast enema to investigate suspected HD. Which technical point will most improve the chance of demonstrating the transition zone?`,
      options: [
        `Perform a rectal washout immediately before the study`,
        `Avoid rectal examination and washouts beforehand and use a catheter without an inflated balloon`,
        `Use a large balloon catheter to prevent leakage of contrast`,
        `Take only anteroposterior views of the colon`,
        `Use high-pressure injection to fill the caecum rapidly`,
      ],
      correctAnswer: 1,
      explanation: `The transition zone is best seen when the bowel has not been decompressed and the aganglionic rectum is not distended artificially. Washouts and rectal examination beforehand can obscure it, and an inflated balloon can distend and hide a short aganglionic rectum. Early lateral views are needed to assess the rectum and the rectosigmoid index, so AP views alone are inadequate. High-pressure injection risks perforation and may also mask the calibre change.`,
    },
    {
      id: 'q7',
      question: `During a levelling procedure in a 2-month-old with HD, frozen-section biopsies show ganglion cells first appearing in the mid-sigmoid colon. Nerve trunks are still hypertrophic at that level and ganglia are sparse on one side. Where should the colon be divided for the pull-through?`,
      options: [
        `Several centimetres proximal, in bowel with a normal circumferential plexus`,
        `Exactly at the level where ganglion cells first appear`,
        `At the peritoneal reflection`,
        `At the splenic flexure in every case`,
        `At the level of the radiological transition zone regardless of histology`,
      ],
      correctAnswer: 0,
      explanation: `The first level at which ganglion cells appear is often transition-zone bowel, with reduced, eccentric ganglia and hypertrophic nerves. Pulling it through causes persistent obstruction and enterocolitis, so most surgeons resect to bowel with a normal plexus, typically 5–10 cm proximal. Dividing exactly at the first ganglion cells risks a transition-zone pull-through. The peritoneal reflection lies in aganglionic bowel here. The splenic flexure is unnecessarily high. The radiological transition zone does not always match histology.`,
    },
    {
      id: 'q8',
      question: `A 9-year-old Nigerian boy has had constipation since birth, gross abdominal distension and weight below the third centile. A full-thickness rectal biopsy confirms HD. The contrast enema shows a narrow rectum and a massively dilated, thick-walled sigmoid and descending colon. His albumin is 24 g/L. What is the most appropriate initial surgical plan?`,
      options: [
        `Immediate single-stage transanal endorectal pull-through`,
        `Subtotal colectomy and ileorectal anastomosis`,
        `Long-term laxatives and enemas only`,
        `Levelling colostomy with nutritional rehabilitation before a later pull-through`,
        `Anorectal myectomy alone`,
      ],
      correctAnswer: 3,
      explanation: `This late presenter is malnourished and has grossly dilated, hypertrophied colon. A levelling colostomy in biopsy-proven ganglionated bowel allows decompression and nutritional recovery, followed by a pull-through, often a Duhamel, which handles size discrepancy well. A primary transanal pull-through of thick, dilated bowel in a hypoalbuminaemic child carries high risk of leak. Ileorectal anastomosis leaves aganglionic rectum in place and will fail. Conservative treatment alone does not cure HD. Myectomy is inadequate for rectosigmoid disease.`,
    },
    {
      id: 'q9',
      question: `A pathologist reports a suction rectal biopsy from a 3-week-old with suspected HD using calretinin immunohistochemistry. Which finding supports the diagnosis of Hirschsprung's disease?`,
      options: [
        `Abundant calretinin-positive nerve fibres in the lamina propria`,
        `Normal ganglion cells in the submucosa`,
        `Reduced acetylcholinesterase-positive fibres in the lamina propria`,
        `Thin submucosal nerve fibres of normal calibre`,
        `Absence of calretinin-positive nerve fibres in the lamina propria`,
      ],
      correctAnswer: 4,
      explanation: `In normal bowel, calretinin-positive intrinsic nerve fibres are seen in the lamina propria and submucosa. In Hirschsprung's disease these are absent, which is why calretinin is a valuable, paraffin-compatible adjunct. Abundant calretinin fibres indicate ganglionated bowel. Normal submucosal ganglion cells exclude HD at that level. In HD, acetylcholinesterase-positive fibres are increased, not reduced. Hypertrophic, not thin, nerve trunks are a feature of aganglionosis.`,
    },
    {
      id: 'q10',
      question: `A 5-day-old girl with distal intestinal obstruction has a contrast enema showing a short colon of small calibre with no clear transition zone. At laparotomy, seromuscular biopsies from the sigmoid, transverse and ascending colon all lack ganglion cells. What is the most appropriate operation at this stage?`,
      options: [
        `Sigmoid colostomy`,
        `Right transverse colostomy`,
        `Ileostomy at the level of biopsy-proven ganglionated ileum`,
        `Primary Swenson pull-through of the ascending colon`,
        `Caecostomy`,
      ],
      correctAnswer: 2,
      explanation: `This is total colonic aganglionosis. Any stoma must be in ganglionated bowel, so serial ileal biopsies identify the level of normal ganglion cells and an ileostomy is fashioned there. A sigmoid or transverse colostomy, or caecostomy, would be placed in aganglionic bowel and would not function. A primary pull-through of aganglionic ascending colon would fail and is inappropriate in an unstable neonate; definitive ileoanal pull-through is deferred until the child is older and thriving.`,
    },
    {
      id: 'q11',
      question: `A 15-month-old had a transanal endorectal pull-through at 4 months. He now has recurrent abdominal distension and has had three admissions with enterocolitis. Which is the most appropriate first step in evaluation?`,
      options: [
        `Examination under anaesthesia with review of the original histology`,
        `Start long-term oral metronidazole and review in a year`,
        `Diagnose behavioural stool-withholding and refer to a psychologist`,
        `Proceed directly to a redo Duhamel pull-through`,
        `Perform an antegrade continence enema procedure`,
      ],
      correctAnswer: 0,
      explanation: `Recurrent enterocolitis after pull-through implies a distal obstruction until proven otherwise. The structured approach begins with reviewing whether the proximal margin was normally ganglionated and examining under anaesthesia for stricture, twist or cuff problems, then contrast enema and repeat biopsy. Long-term antibiotics alone ignore the cause. A behavioural label is premature without excluding mechanical and histological causes. Redo surgery is appropriate only after a cause is found. An antegrade enema procedure is for soiling, not obstruction.`,
    },
    {
      id: 'q12',
      question: `In the child in the previous scenario, examination under anaesthesia, contrast enema and a repeat biopsy above the anastomosis are all normal. The internal sphincter feels tight. Which treatment is most appropriate next?`,
      options: [
        `Redo pull-through`,
        `Botulinum toxin injection into the internal anal sphincter`,
        `Total colectomy`,
        `Permanent end colostomy`,
        `Daily phosphate enemas`,
      ],
      correctAnswer: 1,
      explanation: `The internal anal sphincter is always aganglionic in HD because it is preserved to protect continence, and in some children it fails to relax and causes obstruction and enterocolitis. When anatomy and histology are normal, botulinum toxin injection into the sphincter is the recommended next step and may be repeated. Redo pull-through is for retained aganglionosis, transition-zone bowel or anatomical problems. Colectomy and permanent stoma are not indicated. Phosphate enemas are dangerous in young children and do not treat sphincter achalasia.`,
    },
    {
      id: 'q13',
      question: `A surgeon is deciding between operations for a 7-year-old with HD and a markedly dilated rectosigmoid who has already had a levelling colostomy. Which operation is particularly well suited to this situation and avoids anterior pelvic dissection?`,
      options: [
        `Swenson rectosigmoidectomy`,
        `Soave endorectal pull-through with a long muscular cuff`,
        `Anterior resection with colorectal anastomosis at the peritoneal reflection`,
        `Posterior anorectal myectomy alone`,
        `Duhamel retrorectal pull-through`,
      ],
      correctAnswer: 4,
      explanation: `The Duhamel operation leaves the aganglionic rectal stump and brings ganglionated colon through the retrorectal space, avoiding anterior dissection near the pelvic nerves. It copes well with size discrepancy and is favoured in older children, late presenters, redo surgery and total colonic aganglionosis. The Swenson dissection carries the highest risk of pelvic nerve injury. A long Soave cuff risks constriction of dilated bowel. Anterior resection leaves aganglionic rectum and will fail. Myectomy alone is inadequate for rectosigmoid disease.`,
    },
    {
      id: 'q14',
      question: `Two years after a Duhamel pull-through, a 5-year-old presents with intermittent obstruction and a firm mass palpable on rectal examination in the anterior rectal wall. Which complication is most likely?`,
      options: [
        `Muscular cuff abscess`,
        `Anastomotic leak`,
        `Acquired aganglionosis of the pull-through`,
        `A faecaloma in a retained spur or rectal pouch`,
        `Recurrent intussusception`,
      ],
      correctAnswer: 3,
      explanation: `A characteristic complication of the Duhamel procedure is incomplete division of the septum between the native rectum and the pulled-through colon, leaving a spur and a blind anterior pouch in which faeces collect and harden into a faecaloma, causing obstruction or pouchitis. Cuff abscess is a complication of the Soave operation. An anastomotic leak presents early, not two years later. Acquired aganglionosis is rare and does not produce an anterior mass. Intussusception is unlikely in this context.`,
    },
    {
      id: 'q15',
      question: `Which statement best explains why soiling is uncommon in untreated Hirschsprung's disease?`,
      options: [
        `The external anal sphincter is hypertrophied`,
        `The stool is always liquid`,
        `The aganglionic internal sphincter remains tonically contracted and does not relax`,
        `Rectal sensation is absent in Hirschsprung's disease`,
        `The colon absorbs all stool water`,
      ],
      correctAnswer: 2,
      explanation: `The internal anal sphincter in HD lacks intrinsic inhibitory innervation, so the rectoanal inhibitory reflex is absent and the sphincter stays closed. Faeces do not reach the anal canal to leak, and the rectum is often empty. In functional constipation, by contrast, a capacious rectum allows overflow soiling. External sphincter hypertrophy is not the mechanism. Stools are not always liquid, and diarrhoea suggests enterocolitis. Rectal sensation is not absent, and colonic absorption does not explain continence.`,
    },
    {
      id: 'q16',
      question: `A neonate with HD has a contrast enema showing a transition zone in the upper sigmoid. Frozen-section pathology is not available. The baby has failed washouts and needs a stoma. Which approach best ensures the stoma will function?`,
      options: [
        `Fashion a colostomy just distal to the radiological transition zone`,
        `Biopsy the proposed stoma site in proximal dilated colon and confirm ganglion cells on paraffin histology`,
        `Fashion a sigmoid colostomy in the narrow segment`,
        `Create a mucous fistula only`,
        `Perform a caecostomy tube without biopsy`,
      ],
      correctAnswer: 1,
      explanation: `A stoma must lie in ganglionated bowel. Without frozen section, the stoma should be sited proximally in bowel expected to be ganglionic, with seromuscular biopsies of the site sent for paraffin histology to confirm ganglion cells. A colostomy distal to the transition zone or in the narrow segment would be aganglionic and would not function. A mucous fistula alone does not divert faeces. A caecostomy without biopsy may still be in aganglionic bowel if disease is long-segment.`,
    },
    {
      id: 'q17',
      question: `A 4-month-old with trisomy 21 has HD confirmed on biopsy. His parents ask how his condition and outlook differ from those of other children with HD. Which statement is most accurate?`,
      options: [
        `He has a higher risk of enterocolitis and a poorer average continence outcome`,
        `He has a lower risk of enterocolitis than other children with HD`,
        `He will not need a cardiac assessment before surgery`,
        `Trisomy 21 is associated with ultrashort-segment disease that needs no surgery`,
        `His continence outcome will be identical to children without Down syndrome`,
      ],
      correctAnswer: 0,
      explanation: `Trisomy 21 is the commonest chromosomal association of HD and carries an increased risk of enterocolitis before and after surgery and, on average, poorer functional and continence outcomes, partly related to hypotonia and developmental delay. Congenital heart disease is common, so cardiac assessment before surgery is essential. Trisomy 21 does not predict ultrashort disease or avoid the need for surgery. Counselling should be realistic that continence may take longer.`,
    },
    {
      id: 'q18',
      question: `A 4-year-old boy with long-segment HD is found to have a father who had thyroidectomy for medullary thyroid carcinoma. Which gene is most likely to explain both conditions in this family?`,
      options: [
        `EDNRB`,
        `SOX10`,
        `PHOX2B`,
        `ZEB2`,
        `RET`,
      ],
      correctAnswer: 4,
      explanation: `RET loss-of-function mutations cause Hirschsprung's disease, while gain-of-function mutations cause multiple endocrine neoplasia type 2 and medullary thyroid carcinoma. Some RET mutations do both, so a few families have both conditions, and this child needs genetic referral. EDNRB and SOX10 are associated with Waardenburg–Shah syndrome. PHOX2B is linked to congenital central hypoventilation syndrome. ZEB2 causes Mowat–Wilson syndrome. None of these is associated with medullary thyroid carcinoma.`,
    },
    {
      id: 'q19',
      question: `A 3-day-old has a contrast enema reported as showing a rectosigmoid index of 0.7. What does this finding mean?`,
      options: [
        `The rectum is wider than the sigmoid colon, which is normal`,
        `The study proves total colonic aganglionosis`,
        `The rectum is narrower than the sigmoid colon, supporting HD`,
        `The colon is of normal calibre and HD is excluded`,
        `There is a microcolon from meconium ileus`,
      ],
      correctAnswer: 2,
      explanation: `The rectosigmoid index is the maximum diameter of the rectum divided by the maximum diameter of the sigmoid. Normally the rectum is the widest part of the distal colon and the index exceeds 1; an index below 1 means the rectum is narrower than the sigmoid and supports HD. It does not prove total colonic aganglionosis, which often lacks a clear transition. A low index supports rather than excludes HD, and a microcolon describes a uniformly small colon, not a rectosigmoid discrepancy.`,
    },
    {
      id: 'q20',
      question: `A surgeon performing a transanal endorectal pull-through in a 3-month-old makes the initial mucosal incision. Where should it be placed?`,
      options: [
        `At the dentate line`,
        `Below the dentate line on the anoderm`,
        `5 cm above the dentate line`,
        `About 0.5–1 cm above the dentate line`,
        `At the peritoneal reflection`,
      ],
      correctAnswer: 3,
      explanation: `The mucosal incision and later anastomosis are placed about 0.5–1 cm above the dentate line in infants, preserving the sensory anal transition zone that is essential for continence while leaving minimal aganglionic mucosa. Incisions at or below the dentate line destroy anal sensation and cause incontinence. An incision 5 cm above leaves a long segment of aganglionic rectum and causes persistent obstruction. The peritoneal reflection is reached from above and is not the starting point of a transanal dissection.`,
    },
    {
      id: 'q21',
      question: `Six weeks after a Soave pull-through with a long muscular cuff, a 9-month-old develops fever, rectal pain and a tender, boggy swelling felt circumferentially above the anastomosis on rectal examination. What is the most likely diagnosis?`,
      options: [
        `Duhamel spur faecaloma`,
        `Retained aganglionic segment`,
        `Acute appendicitis`,
        `Cuff abscess`,
        `Internal anal sphincter achalasia`,
      ],
      correctAnswer: 3,
      explanation: `In the Soave procedure the pulled-through colon passes through a retained rectal muscular cuff. Infection between the cuff and the pulled-through bowel produces a cuff abscess, presenting with fever, pain and a tender circumferential swelling; long cuffs increase the risk, which is why short, split cuffs are now used. A spur faecaloma follows the Duhamel operation. Retained aganglionosis causes obstruction without an acute septic mass. Appendicitis and sphincter achalasia do not cause this examination finding.`,
    },
    {
      id: 'q22',
      question: `A 7-year-old who had a pull-through as an infant has daily soiling. Examination under anaesthesia shows intact sphincters and a preserved dentate line. A plain radiograph shows heavy faecal loading of the colon. What is the most appropriate management?`,
      options: [
        `Laxatives and a structured bowel management programme`,
        `Redo pull-through`,
        `Loperamide to slow transit`,
        `Sphincteroplasty`,
        `Permanent colostomy`,
      ],
      correctAnswer: 0,
      explanation: `With intact sphincters and preserved sensation, soiling in a child with a loaded colon is overflow from constipation. The treatment is disimpaction, laxatives and a bowel management programme, with antegrade enemas considered if this fails. Redo surgery is reserved for anatomical or histological problems. Loperamide would worsen constipation; it is used for hypermotility, where the colon is empty. Sphincteroplasty is for sphincter injury, which has been excluded. A permanent stoma is a last resort, not first-line management.`,
    },
    {
      id: 'q23',
      question: `A 10-day-old with suspected HD develops sudden worsening distension, and an erect radiograph shows free gas under the diaphragm. At laparotomy there is a perforation. Which is the most likely site of perforation in Hirschsprung's disease?`,
      options: [
        `The aganglionic rectum`,
        `The duodenum`,
        `The caecum or appendix`,
        `The stomach`,
        `The jejunum`,
      ],
      correctAnswer: 2,
      explanation: `Perforation in Hirschsprung's disease occurs in dilated bowel proximal to the obstruction and is most commonly caecal or appendiceal, especially with long-segment disease, because the caecum has the widest diameter and the greatest wall tension. The aganglionic rectum is contracted rather than distended and rarely perforates, except from instrumentation. Gastric, duodenal and jejunal perforation are not characteristic of HD. Neonatal appendiceal perforation should always prompt rectal biopsy for HD.`,
    },
    {
      id: 'q24',
      question: `A 28-year-old man reports lifelong constipation since infancy, dependence on enemas and a recent episode of sigmoid volvulus that was decompressed endoscopically. Anorectal manometry shows absent rectoanal inhibitory reflex. Which test will confirm the most likely diagnosis?`,
      options: [
        `Colonic transit study with radio-opaque markers`,
        `Defaecating proctogram`,
        `Suction rectal biopsy`,
        `Serum thyroid-stimulating hormone`,
        `Full-thickness rectal biopsy`,
      ],
      correctAnswer: 4,
      explanation: `Adult Hirschsprung's disease is rare, usually short-segment, and presents with lifelong constipation, megacolon and sometimes volvulus. Absent RAIR supports the diagnosis, which is confirmed by full-thickness rectal biopsy, because the adult mucosa and submucosa are too thick for reliable suction biopsy and the myenteric plexus must be examined. Transit studies and proctography assess other constipation disorders and do not prove aganglionosis. Thyroid function excludes hypothyroidism but cannot confirm HD.`,
    },
    {
      id: 'q25',
      question: `Which feature most clearly distinguishes the Swenson operation from the Soave and Duhamel operations?`,
      options: [
        `It leaves the aganglionic rectum in place`,
        `It involves full-thickness dissection of the rectum outside its wall, with the highest risk of pelvic nerve injury`,
        `It is performed only in total colonic aganglionosis`,
        `It creates a neorectum with a common wall divided by a stapler`,
        `It retains a muscular cuff through which the colon is pulled`,
      ],
      correctAnswer: 1,
      explanation: `The Swenson rectosigmoidectomy removes the aganglionic rectum by full-thickness dissection close to its outer wall, which risks injury to the pelvic nerves, vas deferens and seminal vesicles; this concern drove the development of the other procedures. The Duhamel leaves the anterior aganglionic rectum and divides a common wall with a stapler. The Soave retains a muscular cuff. None is restricted to total colonic aganglionosis, although Duhamel modifications are often used there.`,
    },
  ],
};

export default article;
