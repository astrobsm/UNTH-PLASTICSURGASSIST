import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Undescended Testis (Cryptorchidism): Diagnosis and Management',

  overview: `The undescended testis is the commonest congenital anomaly of the male genitalia and one of the conditions a surgeon who looks after children meets every week in clinic. It looks simple: a testis is missing from the scrotum and an operation puts it there. In practice it tests clinical skill more than most childhood conditions. The surgeon must decide, with nothing more than warm hands and patience, whether the testis is truly undescended, merely retractile, ectopic, ascending or absent; must decide when to operate and how; must recognise the baby whose "undescended testes" are in fact the first clue to a disorder of sex development or to life-threatening congenital adrenal hyperplasia; and must counsel parents honestly about fertility and cancer.

The word cryptorchidism comes from the Greek kryptos (hidden) and orchis (testis). Strictly it means a hidden testis, but in everyday use it covers every testis that is not resting in the scrotum and cannot be brought there and kept there. About one in every 25–30 term boys is born with an undescended testis, and many more preterm boys. Most of those testes come down during the first few months of life, so that by one year about one boy in a hundred still has one. Those boys need an operation, and the modern consensus, built on histological and outcome studies, is that the operation should be done early: from six months of age and ideally by eighteen months.

In Nigeria and much of West Africa the commonest problem is not the technique but the timing. Many boys reach a surgeon late, often at school age, at puberty or as adults, because the condition is painless, because parents and even primary health workers are told that the testis will "come down by itself", or because the newborn examination did not include the genitalia. A late orchidopexy is technically harder, has less benefit for fertility and leaves a higher cancer risk; after puberty the right operation for a unilateral undescended testis may be removal rather than repositioning.

This lecture takes the condition from embryology to adult follow-up. It covers the definitions and classification you must use precisely, the epidemiology and risk factors, the anatomy of testicular descent and why it fails, the pathophysiology of germ cell damage, the clinical examination (the single most important investigation), the very limited role of imaging, the approach to the impalpable and the bilateral impalpable testis, hormonal treatment and why most guidelines no longer advise it, the operations (inguinal, scrotal, laparoscopic and Fowler–Stephens orchidopexy, and orchidectomy), their complications, long-term outcomes for fertility and malignancy, special groups, and practice in a resource-limited setting. The aim is that a final-year student can examine and counsel confidently, a house officer can make a correct referral and prepare a child for theatre, and a junior resident can explain every decision in the algorithm in a membership examination viva.`,

  learningObjectives: [
    'Define undescended, retractile, ascending, ectopic, vanishing and absent testis, and use the palpable versus impalpable classification correctly',
    'Describe the two phases of normal testicular descent, the hormones and structures that control each phase, and the points at which descent can fail',
    'Explain the pathophysiology of germ cell damage in the undescended testis and the evidence that supports orchidopexy between 6 and 18 months of age',
    'Examine a boy for an undescended testis using a reliable technique, and distinguish a retractile testis from a true undescended testis',
    'Outline the investigation of the impalpable and the bilateral impalpable testis, including when to suspect a disorder of sex development, and explain why ultrasound is not routinely recommended',
    'Describe the principles and steps of inguinal orchidopexy, scrotal orchidopexy, diagnostic laparoscopy and Fowler–Stephens orchidopexy, and list their complications',
    'Counsel parents accurately about the effect of undescended testis and its treatment on fertility, malignancy, torsion, hernia and body image',
    'Adapt the management of late-presenting boys and adults in a resource-limited setting, including the indications for orchidectomy',
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `Precise words matter in this condition because each label leads to a different decision. A child labelled "retractile" is reviewed; a child labelled "undescended" is booked for theatre; a child labelled "impalpable" goes to laparoscopy. Mislabelling is the commonest cause of both unnecessary operations and missed testes.`,
      subsections: [
        {
          title: 'Core definitions',
          content: `- **Undescended testis (cryptorchidism):** a testis that has stopped somewhere along the normal path of descent (abdomen, internal ring, inguinal canal, external ring or high scrotum) and cannot be manipulated to the bottom of the scrotum, or can be brought down only under tension and returns immediately on release.
- **Retractile testis:** a testis that has descended normally but is pulled up towards the groin by an active cremasteric reflex. It can be brought easily to the bottom of the scrotum and stays there after traction is released, at least until the cremaster contracts again. It is a normal variant but needs follow-up.
- **Ascending (acquired undescended) testis:** a testis documented in the scrotum earlier in childhood that later comes to lie outside it, usually because the spermatic cord fails to elongate as the child grows, often with a fibrous remnant of the processus vaginalis.
- **Ectopic testis:** a testis that has left the normal path of descent below the external ring and lies in an abnormal position: the superficial inguinal pouch, the perineum, the femoral triangle, the base of the penis (prepenile or pubopenile), or the opposite hemiscrotum (transverse testicular ectopia).
- **Impalpable (non-palpable) testis:** a testis that cannot be felt on careful examination, ideally confirmed under anaesthesia. It may be intra-abdominal, deep in the inguinal canal (a "peeping" testis at the internal ring), atrophic, or absent.
- **Vanishing testis:** a testis that was present early in fetal life and was later lost, usually from antenatal torsion and infarction, leaving blind-ending vessels and a vas with or without a small fibrous nubbin.
- **Agenesis (true absence):** failure of the testis to form at all; very rare and usually associated with absence of the ipsilateral vas and sometimes the ipsilateral kidney.
- **Iatrogenic (trapped) undescended testis:** a testis pulled up and fixed in scar tissue after inguinal surgery, most often a hernia or hydrocele repair in infancy.`,
        },
        {
          title: 'Why the distinctions matter',
          content: `The undescended testis that sits along the normal path is surrounded by a patent processus vaginalis in most cases and has a short cord; the operation must deal with both. The ectopic testis usually has a cord of ample length and is easy to bring down. The retractile testis needs no operation at the first visit, but a proportion of retractile testes (up to about a third in some series) later ascend, so it must never be dismissed with "it is normal, do not come back". The impalpable testis needs a different pathway: examination under anaesthesia and laparoscopy, not an inguinal incision made in hope. Bilateral impalpable testes in a newborn are a medical emergency until a disorder of sex development, especially congenital adrenal hyperplasia in a virilised 46,XX baby, has been excluded.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Risk Factors',
      content: `Undescended testis is common, and its prevalence depends heavily on gestational age, birth weight and the age at which the child is examined. Published figures vary between countries and between studies because of differences in definitions and in examiners.`,
      subsections: [
        {
          title: 'Prevalence',
          content: `- At birth, about 1–4.6% of full-term boys have an undescended testis; some carefully conducted European cohorts have reported higher figures.
- Preterm and low-birth-weight boys are affected far more often; figures of up to about 30% are quoted for preterm infants, and the lower the birth weight the higher the prevalence.
- Most testes that are undescended at birth descend spontaneously during the first three months of life, driven by the postnatal surge of gonadotrophins and testosterone known as mini-puberty. Descent after about six months of corrected age is uncommon.
- By one year of age the prevalence falls to about 1%, and this figure stays roughly constant thereafter; these are the boys who need surgery.
- About two thirds of cases are unilateral and one third bilateral in most series; the right side is affected somewhat more often than the left in unilateral cases.
- About 80% of undescended testes are palpable and about 20% impalpable. Of the impalpable group, roughly half or more are intra-abdominal or at the internal ring, and most of the remainder are vanishing testes; the exact split differs between series.`,
        },
        {
          title: 'Nigerian and West African practice',
          content: `Reliable population-based birth prevalence figures from Nigeria are scarce, and you should not quote a "Nigerian rate" as if one were firmly established. What is consistently reported in hospital series from Nigeria and other West African countries is late presentation: a large proportion of boys undergo orchidopexy well after the recommended age, many after five years and a considerable number around puberty or in adulthood. Reasons include the absence of routine genital examination at birth and at immunisation visits, home deliveries without a trained examiner, the belief that the testis will descend with time, cost of surgery, and cultural reluctance to discuss the genitalia. Every opportunity to examine a boy (birth, the six-week check, immunisation clinics, any paediatric admission) should include the scrotum, and every primary health worker should know that a testis not in the scrotum by six months needs a surgical opinion.`,
        },
        {
          title: 'Risk factors and associations',
          content: `| Category | Examples |
|---|---|
| Perinatal | Prematurity, low birth weight, small for gestational age, twinning |
| Maternal | Maternal diabetes, smoking and alcohol in pregnancy (associations reported, not all consistent), pre-eclampsia, placental insufficiency |
| Familial | Affected father or brother increases the risk several-fold |
| Genital anomalies | Hypospadias, micropenis, patent processus vaginalis and inguinal hernia |
| Abdominal wall defects | Prune belly (Eagle–Barrett) syndrome, gastroschisis, exomphalos, bladder exstrophy |
| Neurological | Cerebral palsy, spina bifida and other neural tube defects |
| Endocrine | Hypogonadotrophic hypogonadism (including Kallmann syndrome), androgen insensitivity, defects of testosterone synthesis |
| Chromosomal and syndromic | Klinefelter syndrome, Down syndrome, Noonan syndrome, Prader–Willi syndrome |
| Environmental | Endocrine-disrupting chemicals are suspected as part of testicular dysgenesis syndrome; evidence is incomplete |

The concept of **testicular dysgenesis syndrome** links cryptorchidism, hypospadias, reduced semen quality and testicular germ cell tumours as possible expressions of a common disorder of fetal testicular development. It helps explain why the risk of cancer and subfertility is not removed completely by putting the testis in the scrotum, and why the contralateral, normally descended testis in unilateral cases is also slightly affected.`,
        },
      ],
    },
    {
      title: 'Embryology of Testicular Descent',
      content: `Understanding descent explains where testes stop, why the processus vaginalis stays open, and why hormones affect only some cases. The testis develops on the posterior abdominal wall and must travel to the scrotum in two mechanically and hormonally distinct phases.`,
      subsections: [
        {
          title: 'Gonadal development',
          content: `The gonad arises from the genital (gonadal) ridge on the medial side of the mesonephros at about the fifth week of gestation, and is colonised by primordial germ cells migrating from the yolk sac. Under the influence of the SRY gene on the Y chromosome and downstream genes such as SOX9, the indifferent gonad becomes a testis from about the seventh week. Sertoli cells secrete anti-Müllerian hormone (AMH, also called Müllerian inhibiting substance), which causes regression of the Müllerian ducts. Leydig cells secrete testosterone, which maintains the Wolffian ducts as the epididymis, vas deferens and seminal vesicles, and is converted to dihydrotestosterone (DHT) to masculinise the external genitalia. Leydig cells also secrete insulin-like peptide 3 (INSL3), which is central to the first phase of descent.

Two ligaments hold the gonad: the cranial suspensory ligament above and the gubernaculum below, which runs from the lower pole of the testis to the region of the future inguinal canal and scrotum.`,
        },
        {
          title: 'Transabdominal phase (about 8–15 weeks)',
          content: `In the male, the cranial suspensory ligament regresses under androgen influence while the gubernaculum enlarges and swells (the "swelling reaction") under the influence of INSL3 acting through its receptor RXFP2, with a contribution from AMH. The swollen gubernaculum anchors the testis near the future internal ring while the abdomen grows away from it, so that the testis effectively stays low while the kidney ascends. By the end of this phase the testis lies at the internal inguinal ring. Failure of this phase, for example from INSL3 pathway defects, leaves an intra-abdominal testis.`,
        },
        {
          title: 'Inguinoscrotal phase (about 25–35 weeks)',
          content: `This phase is androgen dependent. The processus vaginalis, an outpouching of peritoneum, extends through the abdominal wall to form the inguinal canal, carrying muscle layers that become the coverings of the cord. The gubernaculum migrates out of the canal and across the pubic region to the scrotum. Androgens are believed to act partly through the genitofemoral nerve, which releases calcitonin gene-related peptide (CGRP) and appears to guide gubernacular migration; this explains the long-observed link with spina bifida and neurological disease. Raised intra-abdominal pressure pushes the testis along the processus; when abdominal muscle is deficient, as in prune belly syndrome, or the abdominal wall is open, as in gastroschisis, descent often fails. Most testes reach the scrotum by 35 weeks, which explains why boys born before this are so often affected.

After descent, the processus vaginalis normally obliterates in late fetal life or the first year, leaving the tunica vaginalis around the testis. Failure of closure produces the spectrum of hernia and hydrocele, and is found in most undescended testes.`,
        },
        {
          title: 'Points of failure',
          content: `| Failure | Resulting position | Typical mechanism |
|---|---|---|
| Transabdominal phase | Intra-abdominal, often near the internal ring | INSL3 or AMH pathway defects, abdominal wall defects |
| Inguinoscrotal phase | Inguinal canal, external ring, high scrotum | Androgen deficiency or resistance, gubernacular or genitofemoral nerve abnormality |
| Gubernaculum misdirected | Ectopic: superficial inguinal pouch, perineum, femoral, prepenile | Abnormal gubernacular migration beyond the external ring |
| Cord fails to elongate | Ascending testis in later childhood | Fibrous processus vaginalis remnant tethering the cord |
| Fetal torsion or vascular accident | Vanishing testis, nubbin | Intrauterine torsion, often after descent |`,
        },
      ],
    },
    {
      title: 'Anatomy Relevant to the Surgeon',
      content: `The operation for undescended testis is an exercise in applied anatomy. The surgeon must gain length for the cord without damaging its blood supply or the vas, and must close the processus vaginalis without injuring either.`,
      subsections: [
        {
          title: 'Blood supply and its collaterals',
          content: `The testis has three arterial supplies:
- The **testicular artery**, from the aorta just below the renal arteries, which runs retroperitoneally on psoas and enters the deep inguinal ring; it is the dominant supply and is usually the structure that limits length.
- The **artery to the vas (deferential artery)**, usually from the superior or inferior vesical artery, which runs with the vas.
- The **cremasteric artery**, from the inferior epigastric artery, which supplies the cremaster and coverings.

These vessels anastomose near the testis. The Fowler–Stephens principle rests on this collateral network: if the testicular vessels are divided high, well away from the testis, the testis can survive on the deferential and cremasteric supply, provided the vas and its mesentery and the peritoneal strip between the vas and the testicular vessels are preserved. Venous drainage is through the pampiniform plexus to the testicular vein, which ends in the inferior vena cava on the right and the left renal vein on the left.`,
        },
        {
          title: 'The inguinal canal in a child',
          content: `In an infant the inguinal canal is short and the internal and external rings lie almost on top of each other, so a groin incision gives access to both at once. The incision is made in a skin crease above and lateral to the pubic tubercle. The external oblique aponeurosis is thin, and the ilioinguinal nerve lies on the cord beneath it and must be protected. The cremasteric fibres envelop the cord and the processus vaginalis lies anteromedial to the vessels and vas, closely adherent to them. The vas in a small boy is thin and easily crushed by forceps; it should never be grasped directly.`,
        },
        {
          title: 'Factors that limit length',
          content: `The structures that tether an undescended testis, in rough order of how much length is gained by freeing them, are:
1. The gubernacular attachments and fibrous bands at the lower pole.
2. The cremasteric fibres around the cord.
3. The patent processus vaginalis, which must be separated from the vessels and vas and ligated at the internal ring.
4. Lateral peritoneal bands tethering the testicular vessels in the retroperitoneum.
5. The inferior epigastric vessels, under which the cord can be passed more medially (the Prentiss manoeuvre) to take a straighter, shorter route.
6. Finally the testicular vessels themselves; when they remain too short despite all of the above, the options are a staged operation or Fowler–Stephens division.`,
        },
        {
          title: 'Laparoscopic anatomy',
          content: `At laparoscopy the internal ring lies lateral to the medial umbilical ligament (obliterated umbilical artery) and the inferior epigastric vessels. The vas is seen crossing the external iliac vessels and running towards the ring from the pelvis, and the testicular vessels run down from the retroperitoneum lateral to it. The convergence of vas and vessels at the internal ring is the key landmark: the surgeon does not stop searching until the vessels, not merely the vas, have been identified, because the vas and epididymis may be separated from a testis lying higher up.`,
        },
      ],
    },
    {
      title: 'Pathophysiology of the Undescended Testis',
      content: `The testis is kept in the scrotum because spermatogenesis needs a temperature about 2–4 °C below core body temperature. An undescended testis is exposed to body temperature, and in addition many undescended testes are intrinsically abnormal. Both factors contribute to germ cell loss, subfertility and malignant risk.`,
      subsections: [
        {
          title: 'Germ cell maturation in infancy',
          content: `At birth the germ cells are mainly gonocytes. During mini-puberty, between roughly the first and sixth months of life, the hypothalamic–pituitary–gonadal axis is transiently active: luteinising hormone (LH), follicle-stimulating hormone (FSH), testosterone, AMH and inhibin B rise. During this window gonocytes transform into adult dark (Ad) spermatogonia, the stem cell pool for future spermatogenesis. In undescended testes this transformation is impaired, gonocytes persist abnormally, and the number of germ cells per tubule falls progressively. Histological studies show germ cell depletion and loss of Ad spermatogonia from the second half of the first year, becoming more marked through the second year, and Leydig cell changes and tubular fibrosis appear later. These observations underpin the recommendation to operate from six months and before eighteen months.`,
        },
        {
          title: 'Heat, intrinsic dysgenesis and the contralateral testis',
          content: `Two theories coexist and are probably both true. The heat theory holds that a normal testis is damaged by being in the wrong place, which explains why early orchidopexy improves germ cell counts. The dysgenesis theory holds that the testis was abnormal from the outset, which explains why some boys remain subfertile and at increased cancer risk despite early surgery, and why the normally descended contralateral testis in unilateral cases shows a small increase in cancer risk and sometimes reduced germ cell counts. In bilateral cases both testes are exposed and the effect on fertility is much greater.`,
        },
        {
          title: 'Malignant transformation',
          content: `Testicular germ cell tumours arise from germ cell neoplasia in situ (GCNIS, previously called carcinoma in situ or intratubular germ cell neoplasia), believed to be derived from gonocytes that failed to mature normally in fetal or early postnatal life. Persistence of immature gonocytes in the undescended testis provides a plausible pathway for the increased cancer risk. Seminoma is the most frequent tumour in an uncorrected undescended testis. The risk is highest in intra-abdominal and bilateral cases and when the testis is left undescended into adolescence.`,
        },
        {
          title: 'Mechanical consequences',
          content: `A testis in the inguinal canal is fixed against the pubic bone and is vulnerable to blunt trauma. Abnormal or absent gubernacular attachment and a bell-clapper-like mobility within a patent processus increase the risk of torsion, and torsion of an undescended testis is often diagnosed late because the scrotum looks empty rather than swollen. The patent processus vaginalis predisposes to clinical inguinal hernia, which may present first and lead to the diagnosis.`,
        },
      ],
    },
    {
      title: 'Classification',
      content: `Several overlapping classifications are in use. The one that drives management, and that every guideline uses, is whether the testis is palpable or impalpable. Position along the path of descent and the distinction from ectopic and retractile testes then refine the plan.`,
      subsections: [
        {
          title: 'Clinical classification',
          content: `| Group | Subtype | Approximate share | Usual management |
|---|---|---|---|
| Palpable | Inguinal canal | Commonest | Inguinal orchidopexy |
| Palpable | Suprascrotal or high scrotal | Common | Inguinal or scrotal orchidopexy |
| Palpable | Ectopic (superficial inguinal pouch, perineal, femoral, prepenile, transverse) | Uncommon | Orchidopexy; cord usually long |
| Palpable | Retractile | Common in clinic referrals | Observe, review yearly |
| Impalpable | Intra-abdominal or peeping at internal ring | About half of impalpable | Laparoscopic orchidopexy, one or two stages |
| Impalpable | Vanishing testis (blind-ending vessels or nubbin) | Most of the rest | No further surgery, or excise nubbin |
| Impalpable | Atrophic intracanalicular testis | Some | Exploration, excision of remnant |
| Impalpable | Agenesis | Rare | None; check kidneys |`,
        },
        {
          title: 'Positions of the ectopic testis',
          content: `- **Superficial inguinal pouch** (the commonest ectopic site): the testis lies anterior to the external oblique aponeurosis, lateral to the external ring, in a space beneath Scarpa fascia. It is easily mistaken for an inguinal testis; at operation it is found outside the canal.
- **Perineal:** felt between the scrotum and anus, beside the median raphe; the scrotum on that side is empty and underdeveloped.
- **Femoral:** in the upper thigh, below the inguinal ligament.
- **Prepenile or pubopenile:** at the root of the penis.
- **Transverse (crossed) ectopia:** both testes in one hemiscrotum or one inguinal canal; often associated with persistent Müllerian duct syndrome, which must be looked for at operation.`,
        },
        {
          title: 'Laparoscopic classification of the impalpable testis',
          content: `| Laparoscopic finding | Interpretation | Next step |
|---|---|---|
| Vas and vessels enter a closed internal ring | Testis or nubbin in the canal or scrotum | Inguinal or scrotal exploration; remove nubbin or fix a viable testis |
| Vas and vessels enter an open internal ring | Peeping or canalicular testis | Laparoscopic or inguinal orchidopexy |
| Testis within the abdomen near the ring | Low intra-abdominal testis | Single-stage laparoscopic orchidopexy with vessels preserved, if length allows |
| Testis high in the abdomen, short vessels | High intra-abdominal testis | Two-stage (or one-stage) Fowler–Stephens orchidopexy, or microvascular transfer in specialist centres |
| Blind-ending testicular vessels above the ring | Vanishing testis | Stop; diagnosis made |
| Vas alone ends blindly, vessels not seen | Incomplete search | Continue the search along the vessels towards the kidney |
| No vas and no vessels | Possible agenesis | Search carefully; image kidneys; consider DSD |`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `The diagnosis of undescended testis is clinical. A skilled examination answers the three questions that determine management: is there a testis on each side, where is it, and can it be brought to the bottom of the scrotum and does it stay there? No imaging test answers these questions better.`,
      subsections: [
        {
          title: 'History',
          content: `- **Birth details:** gestational age, birth weight, place of delivery, and whether the testes were documented in the scrotum at the newborn or six-week check (if they were, a now-empty scrotum suggests an ascending or retractile testis).
- **Age at which the parents noticed:** many parents note that the testis is visible in the bath and "disappears" when cold or upset, a strong pointer to retractility.
- **Previous groin surgery:** hernia or hydrocele repair raises the possibility of iatrogenic ascent.
- **Symptoms:** usually none. Pain and a tender groin lump suggest torsion or an incarcerated hernia; a reducible groin swelling suggests a hernia.
- **Family history:** undescended testes, infertility, hypospadias, unexplained neonatal deaths (which may point to salt-wasting congenital adrenal hyperplasia), consanguinity.
- **Associated conditions:** prematurity, neurological disease, syndromes, renal anomalies.
- **Maternal history:** medications in pregnancy, including progestogens or androgens, and virilisation in the mother.`,
        },
        {
          title: 'Examination technique',
          content: `The examination is best done in a warm room, with warm hands, in a relaxed child, and repeated if the first attempt is inconclusive. A crying, cold child with an active cremaster is the commonest reason for a wrong diagnosis.

1. Inspect the whole genitalia first: phallus size and stretched length, position of the urethral meatus (hypospadias), scrotal development and symmetry (a hypoplastic hemiscrotum suggests a testis that was never there), and the groins and perineum.
2. Examine supine, with the legs relaxed and slightly abducted ("frog-leg"). Older boys can also be examined squatting or sitting cross-legged, positions that relax the cremaster.
3. Place the non-dominant hand at the anterior superior iliac spine and sweep firmly but gently medially and downwards along the line of the inguinal canal towards the pubic tubercle and scrotum. This milks the testis ahead of the hand.
4. Catch the testis with the fingers of the other hand as it emerges at the external ring or upper scrotum, and try to bring it gently to the bottom of the scrotum.
5. Hold it there for about a minute to fatigue the cremaster, then release and observe: a retractile testis stays down; an undescended testis springs back up at once.
6. If no testis is felt along the canal, examine the perineum, the femoral triangle, the base of the penis and the opposite hemiscrotum for an ectopic testis.
7. Soap or gel on the examining fingers reduces friction and helps detect a small mobile testis in the canal.
8. Examine the contralateral testis and estimate its size (an orchidometer or calipers help); compensatory hypertrophy of a solitary testis supports, but does not prove, absence of the other.
9. Look for an associated hernia, and in all cases examine the abdomen, spine and general features for syndromes.`,
        },
        {
          title: 'Recording the findings',
          content: `Record each side separately as palpable or impalpable, the lowest position the testis reaches, whether it stays there after release, its estimated size, and the state of the scrotum. A good note reads, for example: "Right testis palpable at the external ring, can be brought to the upper scrotum only under tension and returns immediately; normal size. Left testis in the scrotum, normal. No hernia. Normal phallus and meatus." Such precision allows another examiner, or the anaesthetised examination in theatre, to be compared directly.`,
        },
        {
          title: 'When the examination is uncertain',
          content: `If the examiner cannot decide whether a testis is retractile or undescended, the child should be re-examined after an interval, by the most experienced person available, and if still uncertain, under anaesthesia at the start of the planned operation. An impalpable testis in clinic is often palpable under anaesthesia, which changes the operation from laparoscopy to an inguinal approach, so examination under anaesthesia (EUA) is always the first step of surgery for an "impalpable" testis.`,
        },
        {
          title: 'Differential diagnosis: the main entities',
          content: `An empty or underdeveloped scrotum is not always an undescended testis. The differential diagnosis includes normal variants, other positions of the testis, and conditions in which the gonads are abnormal or the child is not genetically male.

| Feature | Undescended | Retractile | Ascending | Ectopic |
|---|---|---|---|---|
| Previously in scrotum | No | Often seen in scrotum when warm | Yes, documented | No |
| Brought to bottom of scrotum | No, or only under tension | Yes, easily | No | Usually not, lies off the path |
| Stays after release | No | Yes | No | Not applicable |
| Scrotum on that side | Often underdeveloped | Normal | Normal or slightly small | Underdeveloped |
| Cord length at operation | Short | Not operated | Short, fibrous remnant | Usually long |
| Management | Orchidopexy | Yearly review | Orchidopexy | Orchidopexy |`,
        },
        {
          title: 'Bilateral impalpable testes and DSD',
          content: `A phenotypically male baby with bilateral impalpable gonads must be regarded as possibly a virilised 46,XX infant with congenital adrenal hyperplasia (CAH) until proven otherwise. Salt-wasting CAH can cause a fatal adrenal crisis in the second or third week of life. Other causes include anorchia (bilateral vanishing testes), bilateral intra-abdominal testes, hypogonadotrophic hypogonadism and other disorders of sex development. Features that should trigger a DSD assessment include:
- bilateral impalpable gonads;
- unilateral impalpable testis with hypospadias, especially proximal hypospadias;
- micropenis, a bifid scrotum or ambiguous genitalia;
- discordance between the antenatal karyotype and the genital appearance.

Such babies need early referral to a team including a paediatric endocrinologist, a paediatric surgeon or urologist, and, where available, a geneticist and psychologist. Sex should not be assigned, and the child should not be named or registered in a hurry, until the assessment is complete.`,
        },
        {
          title: 'Other differentials',
          content: `- **Inguinal hernia or hydrocele of the cord:** a groin lump with a normally placed testis; both may coexist with an undescended testis.
- **Inguinal lymph nodes:** usually multiple, firm, and with the testis present in the scrotum.
- **Lipoma of the cord:** soft, with the testis palpable below.
- **Torsion of an undescended testis:** a tender, firm groin mass with an empty hemiscrotum, often in an infant.
- **Persistent Müllerian duct syndrome:** undescended or transverse ectopic testes with a uterus and tubes found at operation, in a 46,XY boy with normal external genitalia.`,
        },
      ],
    },
    {
      title: 'Investigations',
      content: `For the great majority of boys, investigation adds nothing to a good examination. Guidelines from the American Urological Association (AUA) and the European Association of Urology/European Society for Paediatric Urology (EAU/ESPU) recommend against routine imaging before referral. Investigations matter in two situations: the impalpable testis, where the answer is usually laparoscopy, and the bilateral impalpable testis or suspected DSD, where hormonal and genetic tests are essential.`,
      subsections: [
        {
          title: 'Imaging and its limits',
          content: `**Ultrasound** is widely available, cheap and often requested by referring doctors, which is why its limits must be understood. It can sometimes identify a testis in the inguinal canal, but a testis there is usually palpable to an experienced examiner anyway. For the impalpable testis, especially the intra-abdominal one, ultrasound has poor sensitivity: a systematic review by Tasian and Copp found that ultrasound did not reliably localise impalpable testes, and that a negative scan cannot exclude a viable intra-abdominal testis. A scan therefore almost never changes the operation: whatever it shows, the child still needs examination under anaesthesia and, if the testis remains impalpable, laparoscopy. Unnecessary scans delay referral and cost families money.

**MRI** is more sensitive than ultrasound but still misses testes, usually needs sedation or anaesthesia in a young child, and is expensive; it is not recommended routinely. **CT** involves radiation and has no place in children. Imaging retains a limited role in the obese older child or adult in whom examination is difficult, and in DSD assessment to define internal anatomy (for example a uterus), where pelvic ultrasound is the first test.`,
        },
        {
          title: 'Hormonal and genetic tests',
          content: `| Test | When | Interpretation |
|---|---|---|
| Karyotype (rapid FISH or QF-PCR where available, then full karyotype) | Bilateral impalpable gonads, hypospadias with undescended testis, ambiguous genitalia | 46,XX suggests CAH or another 46,XX DSD; 46,XY points to anorchia, bilateral intra-abdominal testes or a 46,XY DSD |
| Serum electrolytes and 17-hydroxyprogesterone | Bilateral impalpable gonads in a newborn | Raised 17-OHP with hyponatraemia and hyperkalaemia indicates salt-wasting CAH; urgent endocrine care |
| AMH and inhibin B | Bilateral impalpable testes in a 46,XY boy | Detectable levels indicate testicular tissue is present; undetectable AMH with raised gonadotrophins strongly suggests anorchia |
| LH, FSH, testosterone during mini-puberty (about 1–3 months of age) | Bilateral cases, suspected hypogonadism | Low gonadotrophins suggest hypogonadotrophic hypogonadism; raised gonadotrophins with low testosterone suggest testicular failure |
| hCG stimulation test | Bilateral impalpable testes outside the mini-puberty window | A rise in testosterone confirms functioning testicular tissue; protocols vary between centres and the test should be run with an endocrinologist |

17-OHP is physiologically high in the first 24–48 hours of life and in preterm or sick babies, so a sample taken too early can mislead; electrolytes may be normal in the first days and must be repeated daily or every other day until salt wasting has been excluded. Interpretation of these tests depends on age because of mini-puberty, and on local laboratory reference ranges; specialist advice is needed. In a resource-limited setting, karyotype and AMH may need to be sent away, but serum electrolytes in a newborn with bilateral impalpable gonads can and must be done at once.`,
        },
        {
          title: 'Diagnostic laparoscopy',
          content: `Laparoscopy is both the gold standard for diagnosis and the platform for treatment of the impalpable testis. Its accuracy approaches certainty in experienced hands, it shows whether a testis is present, its position and the length of the vessels, and it allows an orchidopexy at the same anaesthetic. Where laparoscopy is not available, a careful inguinal exploration, extended into the retroperitoneum through the opened internal ring if necessary, is an acceptable alternative, but it is less complete and makes a high intra-abdominal testis harder to manage.`,
        },
        {
          title: 'Testicular biopsy',
          content: `Biopsy is not part of routine orchidopexy. It may be considered in research settings, in bilateral cases for fertility prognosis in some centres, in adolescents and adults undergoing late orchidopexy, and in DSD when the gonadal histology affects management. Any abnormal-looking testis found at operation in an older patient should be considered for biopsy.`,
        },
      ],
    },
    {
      title: 'Management: Timing and Overall Strategy',
      content: `The goals of treatment are to place a viable testis in the scrotum where it can be examined, to optimise fertility potential, to reduce the cancer risk and allow early detection, to repair the associated processus vaginalis, to reduce the risk of torsion and trauma, and to give a normal scrotal appearance. Management depends on the age of the child, whether the testis is palpable, and whether the condition is unilateral or bilateral.`,
      subsections: [
        {
          title: 'Timing of surgery',
          content: `The AUA guideline (Kolon and colleagues, 2014) recommends referral to a surgical specialist if the testis has not descended by six months of corrected age, and surgery within the next year, that is by about eighteen months. The EAU/ESPU guideline recommends surgery between six and twelve months and at the latest by eighteen months. The Nordic consensus (Ritzén and colleagues, 2007) recommended surgery between six and twelve months, or at diagnosis if later. All agree that:
- waiting beyond six months corrected age for spontaneous descent is futile, because descent after that is rare;
- surgery before six months gains little, because many testes are still descending, and the anaesthetic risk is slightly higher;
- surgery should never be deferred until school age or puberty "in case it comes down";
- a boy who presents late should have surgery soon after diagnosis rather than waiting further.

Evidence for the timing comes from histology (germ cell loss from the second half of the first year), from a randomised trial showing better testicular growth after surgery at nine months than at three years, and from large cohort data showing lower cancer risk when orchidopexy is done before puberty.`,
        },
        {
          title: 'Hormonal therapy',
          content: `Human chorionic gonadotrophin (hCG) and gonadotrophin-releasing hormone (GnRH, given intranasally in some countries) have been used to induce descent. Success rates in controlled studies are low, most often quoted at about 20% or less, higher for testes that are already low and probably including some retractile testes; a proportion of successfully descended testes re-ascend. hCG may cause penile enlargement, pubic hair and behavioural change during treatment, and there are concerns that it may increase germ cell apoptosis.

For these reasons the AUA guideline advises against hormonal therapy to induce descent, and the Nordic consensus also advises against it. The EAU/ESPU guideline likewise does not recommend hormones for descent, but notes that some centres use GnRH as an adjunct before or after orchidopexy in bilateral cases to try to improve fertility potential; this practice is not universal and the evidence is limited. In practice in Nigeria, parents sometimes ask for "the injection" instead of surgery; they should be told that it rarely works, may delay the effective treatment, and does not avoid the need for an operation in most children.`,
        },
        {
          title: 'Management algorithm',
          content: `1. Newborn with an empty scrotum: examine carefully; if bilateral impalpable, or if hypospadias or ambiguous genitalia coexist, start DSD assessment immediately, including electrolytes and karyotype.
2. Unilateral or bilateral palpable undescended testis in an otherwise normal newborn: re-examine at the six-week to three-month review.
3. Testis still undescended at six months corrected age: refer to a paediatric surgeon or urologist; no imaging is needed.
4. Retractile testis: reassure, explain, and review at least yearly until puberty; operate if it becomes ascending.
5. Palpable undescended testis: inguinal orchidopexy (or scrotal orchidopexy for a low testis) between six and eighteen months, as a day case where possible.
6. Impalpable testis: examination under anaesthesia; if now palpable, proceed as for a palpable testis; if still impalpable, diagnostic laparoscopy and act on the findings.
7. Bilateral impalpable testes in a 46,XY boy: hormonal assessment (AMH, inhibin B, gonadotrophins, hCG stimulation) with the endocrinologist, then laparoscopy if testicular tissue is present.
8. Post-pubertal unilateral undescended testis with a normal contralateral testis: orchidectomy is generally preferred, particularly for intra-abdominal testes, after counselling; orchidopexy is an alternative in selected cases.
9. All boys: teach testicular self-examination from puberty, and explain fertility and cancer implications in an age-appropriate way.`,
        },
      ],
    },
    {
      title: 'Operative Management',
      content: `Orchidopexy is one of the commonest operations in paediatric surgery and is usually done as a day case under general anaesthesia, supplemented by a caudal block or an ilioinguinal–iliohypogastric nerve block. The principles are the same whatever the approach: adequate mobilisation of the testis and cord, separation and high ligation of the processus vaginalis, tension-free placement of the testis in a dartos pouch, and preservation of the blood supply and vas.`,
      subsections: [
        {
          title: 'Preoperative preparation',
          content: `- Confirm the diagnosis and side, and mark the side with the parents present.
- Assess fitness for anaesthesia; ex-preterm infants may need overnight monitoring for apnoea according to local anaesthetic policy.
- Obtain informed consent that covers the possibility that the testis is absent or atrophic and may be removed, the possibility of a staged operation, the risk of atrophy and re-ascent, and the long-term implications for fertility and cancer.
- Arrange appropriate fasting and plan analgesia: a caudal block (for example 0.25% bupivacaine at 0.5–1 mL/kg) or a nerve block by the anaesthetist, followed by regular oral paracetamol (about 15 mg/kg six-hourly, not exceeding 60 mg/kg per day in children) and, where not contraindicated, ibuprofen (about 5–10 mg/kg eight-hourly, not exceeding 30 mg/kg per day, and generally avoided under three months of age or 5 kg). Doses and maximums should follow the local paediatric formulary and the anaesthetist.
- Routine antibiotic prophylaxis is not needed for a clean inguinal operation.`,
        },
        {
          title: 'Inguinal orchidopexy: steps',
          content: `1. Examine under anaesthesia to confirm the position of the testis, which may be lower or higher than in clinic.
2. Make a transverse incision in the lowest inguinal skin crease, centred over the internal ring or over the testis.
3. Divide Scarpa fascia and identify the external oblique aponeurosis and the external ring; look specifically for a testis in the superficial inguinal pouch before opening the canal.
4. Open the external oblique in the line of its fibres through the external ring, protecting the ilioinguinal nerve.
5. Identify the testis, divide the gubernacular attachments at its lower pole, and deliver it into the wound. Inspect the relationship of the epididymis and vas, which may loop well below the testis (a long-looping vas is easily injured).
6. Strip the cremasteric fibres from the cord.
7. Identify the patent processus vaginalis on the anteromedial aspect of the cord, open it at the testicular end, and carefully separate it from the vessels and vas up to the internal ring, where it is twisted, transfixed and ligated. This step usually gives the most length.
8. If more length is needed, open the internal ring and free the retroperitoneal bands lateral to the vessels, mobilising them proximally. If necessary, pass the cord medial to the inferior epigastric vessels (Prentiss manoeuvre).
9. Create a dartos pouch: make a small transverse incision in the scrotal skin, develop a space between skin and dartos with fine scissors, then pass a finger or clamp from the groin to the scrotum to create a track.
10. Bring the testis down through the track without twisting the cord, place it in the subdartos pouch, and close the dartos neck snugly around the cord (or place a fine fixation suture through the tunica albuginea, avoiding the parenchyma) so that it cannot retract.
11. Check that the testis lies at the bottom of the scrotum without tension and with a healthy colour, then close the scrotal skin, the external oblique, Scarpa fascia and skin with absorbable sutures.`,
        },
        {
          title: 'Findings at operation the surgeon must expect',
          content: `- **Epididymal and vasal anomalies:** are common in undescended testes, more so in high and intra-abdominal ones. They include a long-looping epididymis and vas extending below the testis, separation of the epididymis from the testis (testis–epididymal dissociation), and atresia of part of the epididymis or vas. Identify these before dividing any tissue at the lower pole, and record them, because they affect fertility counselling.
- **Patent processus vaginalis:** present in most cases; a clinical hernia sac is handled exactly as at herniotomy.
- **Testicular appendages:** a torted appendix testis or appendix epididymis is occasionally found and is excised.
- **Small, soft or abnormal testis:** document size and consistency; in an older patient consider biopsy, and in a grossly dysgenetic testis discuss orchidectomy.
- **Müllerian remnants:** a uterus or tubes attached to the testes, especially with transverse ectopia, indicate persistent Müllerian duct syndrome; do not attempt to remove them at the first operation, which risks the vas, but bring the testes down if possible and refer for genetic and endocrine assessment.`,
        },
        {
          title: 'Scrotal (Bianchi) orchidopexy',
          content: `For a low palpable testis that can be brought near the scrotum under anaesthesia, a single high scrotal incision (the approach described by Bianchi and Squire) allows the processus to be ligated and the testis placed in a dartos pouch without a groin incision. Advantages include a single small scar and shorter operating time; the main disadvantage is limited access to the internal ring, so the surgeon must be ready to add an inguinal incision. Selection is the key to success: it is unsuitable for a testis that is high in the canal.`,
        },
        {
          title: 'Laparoscopic orchidopexy',
          content: `For the impalpable testis, laparoscopy is performed through an umbilical port with two working ports. If the testis is near the internal ring and the vessels are long enough, the peritoneum is incised lateral to the vessels and around the testis, preserving a triangle of peritoneum between vessels and vas; the gubernaculum is divided; the vessels are mobilised high towards the kidney; and the testis is brought into the scrotum through a new track created medial to the inferior epigastric vessels, either by a port passed from a scrotal incision or through the internal ring. The testis is then fixed in a dartos pouch. A patent processus is closed or left open depending on the technique.`,
        },
        {
          title: 'Fowler–Stephens orchidopexy',
          content: `Described by Fowler and Stephens in 1959, this operation is used when the testicular vessels are too short for a high intra-abdominal testis to reach the scrotum. The testicular vessels are clipped or ligated well above the testis, and the testis survives on collateral flow from the deferential and cremasteric arteries.

- **Two-stage Fowler–Stephens:** at the first stage the vessels are clipped laparoscopically and nothing else is done; collaterals develop over the following months (typically about six months). At the second stage the testis is mobilised on a broad pedicle of peritoneum carrying the vas and its vessels and brought down. Success rates of about 80–90% are reported.
- **Single-stage Fowler–Stephens:** vessels are divided and the testis brought down at one operation; success rates are somewhat lower in most series.
- **Key technical points:** clip the vessels high, away from the testis; never strip the peritoneum from the vas; preserve the peritoneal strip between vas and vessels; be cautious about Fowler–Stephens after previous groin or retroperitoneal surgery, which may already have divided the collaterals. Some surgeons first test collateral flow by temporarily occluding the testicular vessels and watching for bleeding from a small incision in the tunica albuginea (the Fowler–Stephens test), although its predictive value is uncertain.
- **Alternatives:** staged orchidopexy with vessels preserved (bringing the testis as low as possible and revisiting later), and microvascular testicular autotransplantation, which joins the testicular vessels to the inferior epigastric vessels and requires microsurgical expertise.`,
        },
        {
          title: 'Orchidectomy and prosthesis',
          content: `Orchidectomy is indicated for a vanishing testis remnant (nubbin) found in the groin or scrotum, which often contains haemosiderin and calcification and occasionally viable germ cells; for a grossly atrophic testis that cannot be brought down; and for a post-pubertal unilateral undescended testis, particularly intra-abdominal, when the contralateral testis is normal, because the cancer risk is high and the fertility benefit is small. When orchidectomy is performed for an intra-abdominal testis in an older patient, the cord should be ligated high. Parents and older boys should be offered a testicular prosthesis, usually inserted in adolescence or adulthood when an adult-sized implant can be used, though it can be placed earlier; availability and cost limit this in many Nigerian centres. Whether to fix the contralateral solitary testis to prevent torsion is debated; practice varies between surgeons.`,
        },
      ],
    },
    {
      title: 'Complications of Orchidopexy',
      content: `Orchidopexy is safe, and a well-performed inguinal orchidopexy for a palpable testis places the testis successfully in the scrotum in the large majority of cases, with success rates well over 90% in published series. Complications nevertheless occur, are more frequent with high and intra-abdominal testes and with redo surgery, and must be explained during consent.`,
      subsections: [
        {
          title: 'Early complications',
          content: `- **Haematoma** of the scrotum or groin: usually managed conservatively; a large expanding haematoma needs evacuation.
- **Wound infection:** uncommon in this clean procedure; treated with wound care and antibiotics if cellulitis is present.
- **Injury to the vas or vessels:** the vas is particularly vulnerable during separation of the processus; recognised injury to the vas should be repaired if feasible or documented and discussed with the parents.
- **Ilioinguinal nerve injury:** numbness or neuropathic pain in the groin and scrotum.
- **Torsion** of the cord during placement if the testis is not correctly oriented when brought through the track.
- **Urinary retention** is uncommon and usually related to the caudal block or pain.`,
        },
        {
          title: 'Late complications',
          content: `| Complication | Cause | Prevention and management |
|---|---|---|
| Testicular atrophy | Vascular injury, excessive tension, torsion, Fowler–Stephens without adequate collaterals | Gentle handling, high mobilisation, tension-free placement; atrophic remnant may need excision |
| Re-ascent or retraction | Inadequate mobilisation, incomplete processus division, poor dartos fixation | Thorough retroperitoneal mobilisation; redo orchidopexy, often harder because of scarring |
| Recurrent or missed hernia | Unligated or incompletely ligated processus | High ligation at the internal ring; repair if it occurs |
| Hydrocele | Residual processus vaginalis | Usually resolves; persistent cases need repair |
| Infertility | Underlying testicular abnormality, vas injury, atrophy | Early surgery, careful technique; counselling and later semen analysis |

Follow-up is usually arranged at about six weeks and again at six to twelve months to confirm the position and size of the testis. Atrophy and retraction may not be obvious at the first visit.`,
        },
      ],
    },
    {
      title: 'Long-term Outcomes: Fertility and Malignancy',
      content: `Parents almost always ask two questions: will my son be able to father children, and will he get cancer? The answers must be honest, evidence-based and given without exaggeration.`,
      subsections: [
        {
          title: 'Fertility',
          content: `Fertility is best measured as paternity, the proportion of men who father a child, rather than by semen analysis alone. Long-term studies by Lee and Coughlin from the United States found that after unilateral cryptorchidism paternity rates were close to those of controls (roughly 90% in both groups), whereas after bilateral cryptorchidism paternity was substantially reduced, to roughly two thirds of men. Semen parameters are worse in both groups than in controls, and men with bilateral uncorrected testes are frequently azoospermic. Early orchidopexy is associated with better germ cell counts and testicular growth, although an improvement in paternity has been harder to prove because the follow-up required is so long.

Counselling points:
- unilateral undescended testis: most men father children, though semen quality may be reduced;
- bilateral undescended testes: fertility is significantly reduced, and the earlier the surgery the better the prospects;
- a vanishing or removed testis with a normal contralateral testis is compatible with normal fertility and normal puberty;
- men with azoospermia after bilateral cryptorchidism may still have sperm retrievable by testicular sperm extraction for assisted reproduction, though this is costly and not widely available.`,
        },
        {
          title: 'Malignancy',
          content: `Men with a history of undescended testis have an increased risk of testicular germ cell tumours, most often quoted at about two to eight times that of the general population, depending on the study. The absolute risk remains small, because testicular cancer is uncommon. A large Swedish cohort study by Pettersson and colleagues, published in 2007, found that men who had orchidopexy before 13 years of age had a relative risk of about two compared with the general population, while those operated on at 13 years or older had a relative risk of more than five. Orchidopexy before puberty therefore reduces, but does not abolish, the excess risk.

Additional points:
- the risk is greatest for intra-abdominal testes and for bilateral cases;
- seminoma is the commonest tumour in an uncorrected undescended testis; after orchidopexy non-seminomatous tumours are also seen;
- the contralateral descended testis in unilateral cases carries a small increase in risk;
- orchidopexy places the testis where it can be examined, which allows earlier detection;
- every boy should be taught testicular self-examination from puberty and told to report any lump, swelling or change in size without delay.`,
        },
        {
          title: 'Torsion, trauma, hernia and psychology',
          content: `An undescended testis is more prone to torsion than a scrotal one, and torsion in this situation is often recognised late; any infant or child with a known empty hemiscrotum and a painful, tender groin swelling needs urgent exploration. Placement in the scrotum also removes the vulnerability to compression against the pubic bone. The associated hernia is repaired at the orchidopexy. An empty or asymmetrical scrotum may cause embarrassment in school changing rooms and in adolescence; restoring normal anatomy, or offering a prosthesis when the testis is absent, has real psychological value.`,
        },
      ],
    },
    {
      title: 'Special Groups and Situations',
      content: `Some children and adults do not fit the standard pathway. Recognising them prevents both overtreatment and dangerous omissions.`,
      subsections: [
        {
          title: 'Preterm infants',
          content: `Undescended testes are common in preterm babies and most descend spontaneously as the baby approaches and passes term, so timing is calculated from corrected age. Surgery is planned from six months corrected age, with anaesthetic precautions for ex-preterm infants, who have a higher risk of postoperative apnoea. Inguinal hernia, also common in preterm boys, may need repair earlier; at that operation an undescended testis on the same side can be placed in the scrotum.`,
        },
        {
          title: 'Bilateral undescended testes',
          content: `Bilateral palpable testes are treated by bilateral orchidopexy, either at one sitting or as two operations. Bilateral impalpable testes require the endocrine and genetic assessment described above before surgery. If both testes are intra-abdominal and Fowler–Stephens is needed, many surgeons operate on one side first and the other after confirming the result, so that a single vascular failure does not leave the child anorchic.`,
        },
        {
          title: 'Syndromic and associated conditions',
          content: `- **Prune belly (Eagle–Barrett) syndrome:** deficient abdominal wall musculature, dilated urinary tract and bilateral intra-abdominal testes. Orchidopexy is often combined with abdominal wall or urinary reconstruction; Fowler–Stephens is commonly needed. Fertility is usually severely impaired.
- **Gastroschisis and exomphalos:** a testis may be seen at the defect and can be returned to the abdomen at closure; many descend later.
- **Cerebral palsy and neural tube defects:** acquired ascent is common; spasticity of the cremaster complicates assessment.
- **Hypospadias:** an undescended testis with hypospadias, especially proximal hypospadias or an impalpable testis, is a DSD alert.
- **Klinefelter, Noonan and Prader–Willi syndromes:** associated hypogonadism; involve the endocrinologist.`,
        },
        {
          title: 'The older child, adolescent and adult',
          content: `Late presentation is the norm in many Nigerian hospitals. For a prepubertal boy with a palpable testis, orchidopexy remains indicated at whatever age he presents, because it reduces cancer risk, allows examination and may preserve hormonal function. After puberty the balance changes for a unilateral undescended testis with a normal contralateral testis: the fertility benefit of the abnormal testis is small, the cancer risk is high, and orchidectomy is generally recommended, especially for intra-abdominal testes. Orchidopexy with biopsy and lifelong self-examination is an alternative for a palpable testis in a patient who wishes to keep it, after full discussion. In bilateral cases in adults, every effort is made to preserve testicular tissue for androgen production, with biopsy to look for GCNIS where expertise exists. Older men with intra-abdominal testes must also be assessed for an established tumour (examination of the abdomen, tumour markers, imaging) before surgery if any mass is suspected. In older men the balance shifts again: a decision analysis by Oh and colleagues suggested that in men older than about 50 years, especially with comorbidity, the risk of anaesthesia and surgery may outweigh the benefit of removing an asymptomatic intra-abdominal testis, so observation with clear advice can be reasonable after discussion.`,
        },
        {
          title: 'Acquired, iatrogenic and retractile testes',
          content: `A retractile testis should be reviewed at least yearly until puberty because a proportion ascend; once a retractile testis can no longer be brought into the scrotum it is managed as an undescended testis. An ascending testis that cannot be brought into the scrotum is generally treated by orchidopexy, at which a fibrous processus remnant is usually found; a few centres observe low ascending testes because some descend spontaneously at puberty, but this is not standard advice and needs reliable follow-up. A testis trapped above the scrotum after inguinal hernia repair in infancy needs redo orchidopexy, which is technically harder because of scarring; it is best prevented by checking testicular position at the end of every infant hernia repair.`,
        },
      ],
    },
    {
      title: 'Practice in a Resource-limited Setting',
      content: `Most of the management of undescended testis requires nothing more than clinical skill and a basic theatre, which makes it one of the conditions in which good outcomes are achievable in any district or teaching hospital in Nigeria. The obstacles are mainly late presentation, cost, misplaced investigations and limited access to laparoscopy and endocrine laboratory services.`,
      subsections: [
        {
          title: 'Practical priorities',
          content: `- **Examine every boy:** the genitalia should be part of the newborn examination, the six-week check, immunisation visits and every paediatric admission. Teach midwives, community health extension workers and nurses the simple rule: no testis in the scrotum by six months means referral.
- **Avoid unnecessary scans:** ultrasound for an undescended testis rarely changes management and costs families money and time; refer on clinical findings.
- **Do not rely on injections:** hCG is sometimes offered in private practice; it is not recommended and delays surgery.
- **Day-case surgery:** inguinal orchidopexy in a well child can be done as a day case, reducing cost; ensure safe paediatric anaesthesia.
- **Impalpable testes without laparoscopy:** where laparoscopy is not available, examination under anaesthesia followed by inguinal exploration, extended through the internal ring into the retroperitoneum and, if needed, a lower abdominal approach, can locate and manage most testes. Referral to a centre with laparoscopy is preferable for suspected high intra-abdominal testes when feasible.
- **Bilateral impalpable gonads in a newborn:** measure electrolytes immediately, watch for salt wasting, and refer early to a paediatric endocrinologist; karyotype can be sent to a regional laboratory.
- **Late presenters:** counsel carefully about orchidectomy after puberty; offer prosthesis information even if cost is a barrier.
- **Follow-up:** many families do not return; give clear written advice on testicular self-examination and signs of complications at discharge.`,
        },
        {
          title: 'Counselling and cultural considerations',
          content: `Parents may fear that surgery will affect their son's future manhood or ability to marry and have children, and an older boy may be deeply embarrassed. Explain in plain language, in the family's preferred language where possible, what the condition is, why surgery is advised now, what the operation involves, and what it can and cannot achieve. Use the father or another trusted male relative where culturally appropriate. When a testis is found absent or is removed, explain clearly that one normal testis is enough for normal puberty and, in most cases, normal fertility. Document the counselling.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Undescended testis is the commonest male genital anomaly, affecting about 1–4.6% of term boys at birth and many more preterm boys, falling to about 1% by one year',
    'Spontaneous descent occurs mainly in the first three months of life during mini-puberty; descent after six months of corrected age is rare',
    'Descent has a transabdominal phase controlled mainly by INSL3 and the gubernaculum, and an androgen-dependent inguinoscrotal phase completed by about 35 weeks',
    'About 80% of undescended testes are palpable; the palpable versus impalpable distinction drives management',
    'A retractile testis can be brought to the bottom of the scrotum and stays there; it is a normal variant but needs yearly review because some ascend',
    'Diagnosis is clinical; ultrasound is not recommended routinely because it cannot exclude an intra-abdominal testis and rarely changes management',
    'Bilateral impalpable testes in a newborn mandate urgent DSD assessment, including electrolytes and karyotype, to exclude salt-wasting congenital adrenal hyperplasia',
    'Refer at six months corrected age and operate between six and eighteen months; hormonal therapy is not recommended to induce descent',
    'For an impalpable testis, examination under anaesthesia then diagnostic laparoscopy is the standard pathway; blind-ending vessels confirm a vanishing testis',
    'Fowler–Stephens orchidopexy divides the testicular vessels and relies on deferential and cremasteric collaterals; it is used for high intra-abdominal testes',
    'Orchidopexy before puberty reduces but does not abolish the increased risk of testicular cancer; teach testicular self-examination from puberty',
    'Paternity after unilateral cryptorchidism is near normal; after bilateral cryptorchidism it is substantially reduced',
    'A post-pubertal unilateral undescended testis with a normal contralateral testis is usually best removed',
  ],

  examTips: [
    'In a viva, define retractile testis precisely: it can be brought to the bottom of the scrotum and stays there after release; examiners use this to test whether you understand why it is not operated on',
    'When asked about investigations for undescended testis, start by saying the diagnosis is clinical and that imaging is not routinely recommended, then describe EUA and laparoscopy for the impalpable testis',
    'Always mention congenital adrenal hyperplasia and electrolytes when a newborn with bilateral impalpable testes is presented; missing this is a classic failing answer',
    'Know the guideline timing (refer at six months, operate by eighteen months) and be able to justify it with mini-puberty and germ cell histology',
    'Be able to list the manoeuvres that gain length at orchidopexy in order, ending with the Prentiss manoeuvre and Fowler–Stephens division',
    'For the long case, present the side, position, palpability, contralateral testis, hernia, phallus and meatus; this structure shows a systematic examination',
    'Quote the Pettersson cohort to explain that early orchidopexy lowers but does not remove the cancer risk',
  ],

  clinicalPearls: [
    'A hypoplastic hemiscrotum suggests the testis was never there; a well-formed scrotum with an absent testis suggests retractility or ascent',
    'Examine with soap or gel on your fingers and in the squatting or cross-legged position in older boys; both reduce false impalpability',
    'Look in the superficial inguinal pouch before opening the external oblique: an ectopic testis there is easily mistaken for an inguinal one',
    'The vas may loop well below the testis; identify it before dividing anything at the lower pole',
    'At laparoscopy, a blind-ending vas alone does not prove a vanishing testis; follow the vessels until they end',
    'Check the position of both testes at the end of every infant hernia repair to prevent iatrogenic ascent',
    'A painful groin mass with an empty hemiscrotum in an infant is torsion of an undescended testis until proven otherwise',
    'Compensatory hypertrophy of the contralateral testis supports, but does not prove, absence of the impalpable one',
  ],

  commonMistakes: [
    'Telling parents that the testis will come down by itself and to return at school age, which delays surgery beyond the useful window',
    'Ordering an ultrasound for every undescended testis and delaying referral while waiting for it',
    'Operating on a retractile testis, or discharging a retractile testis without follow-up',
    'Labelling bilateral impalpable gonads in a newborn as simple cryptorchidism and missing salt-wasting congenital adrenal hyperplasia',
    'Making an inguinal incision for an impalpable testis without examination under anaesthesia and without a plan for an intra-abdominal testis',
    'Grasping the vas with forceps or stripping the peritoneum from the vas before a Fowler–Stephens procedure',
    'Using hCG injections as primary treatment in place of surgery',
    'Failing to teach testicular self-examination and to explain residual cancer risk after orchidopexy',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Holcomb GW III, Murphy JP, St Peter SD, editors. Holcomb and Ashcraft\'s Pediatric Surgery. 7th ed. Philadelphia: Elsevier; 2020.',
    'Partin AW, Dmochowski RR, Kavoussi LR, Peters CA, editors. Campbell-Walsh-Wein Urology. 12th ed. Philadelphia: Elsevier; 2020.',
    'Kolon TF, Herndon CDA, Baker LA, et al. Evaluation and treatment of cryptorchidism: AUA guideline. Journal of Urology. 2014;192(2):337–345.',
    'Radmayr C, Dogan HS, Hoebeke P, et al. Management of undescended testes: European Association of Urology/European Society for Paediatric Urology Guidelines. Journal of Pediatric Urology. 2016;12(6):335–343.',
    'Ritzén EM, Bergh A, Bjerknes R, et al. Nordic consensus on treatment of undescended testes. Acta Paediatrica. 2007;96(5):638–643.',
    'Pettersson A, Richiardi L, Nordenskjöld A, Kaijser M, Akre O. Age at surgery for undescended testis and risk of testicular cancer. New England Journal of Medicine. 2007;356(18):1835–1841.',
    'Tasian GE, Copp HL. Diagnostic performance of ultrasound in nonpalpable cryptorchidism: a systematic review and meta-analysis. Pediatrics. 2011;127(1):119–128.',
    'Fowler R, Stephens FD. The role of testicular vascular anatomy in the salvage of high undescended testes. Australian and New Zealand Journal of Surgery. 1959;29:92–106.',
    'Lee PA, Coughlin MT. Fertility after bilateral cryptorchidism: evaluation by paternity, hormone, and semen data. Hormone Research. 2001;55(1):28–32.',
    'Hutson JM, Southwell BR, Li R, et al. The regulation of testicular descent and the effects of cryptorchidism. Endocrine Reviews. 2013;34(5):725–752.',
    'Kollin C, Karpe B, Hesser U, Granholm T, Ritzén EM. Surgical treatment of unilaterally undescended testes: testicular growth after randomization to orchiopexy at age 9 months or 3 years. Journal of Urology. 2007;178(4 Pt 2):1589–1593.',
    'Oh J, Landman J, Evers A, Yan Y, Kibel AS. Management of the postpubertal patient with cryptorchidism: an updated analysis. Journal of Urology. 2002;167(3):1329–1333.',
    'Bianchi A, Squire BR. Transscrotal orchidopexy: orchidopexy revised. Pediatric Surgery International. 1989;4:189–192.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 9-month-old boy is referred because his right hemiscrotum has been empty since birth. In a warm room the right testis is palpable at the external ring. It can be pulled to the upper scrotum only with tension and springs back to the groin as soon as it is released. The left testis is normal. What is the most likely diagnosis?',
      options: [
        'Undescended testis along the normal path of descent',
        'Retractile testis',
        'Ectopic testis in the superficial inguinal pouch',
        'Ascending (acquired) undescended testis',
        'Vanishing testis',
      ],
      correctAnswer: 0,
      explanation: 'A testis on the normal path that reaches the scrotum only under tension and returns immediately on release is a true undescended testis needing orchidopexy. A retractile testis comes easily to the bottom of the scrotum and stays there after release. An ascending testis was documented in the scrotum earlier, which this one never was. A superficial inguinal pouch testis lies outside the canal and is identified at operation. A vanishing testis is not palpable at all.',
    },
    {
      id: 'q2',
      question: 'A 4-month-old boy, born at 33 weeks, has a palpable left testis in the inguinal canal that cannot be brought into the scrotum. He is otherwise well, with a normal phallus and meatus. His mother asks what should happen next. What is the most appropriate plan?',
      options: [
        'Urgent inguinal orchidopexy on the next list',
        'A course of intramuscular hCG to induce descent',
        'Review at six months corrected age and refer for orchidopexy if still undescended',
        'Scrotal and inguinal ultrasound to confirm the position',
        'Reassure and review when he starts school',
      ],
      correctAnswer: 2,
      explanation: 'Born seven weeks early, he is under three months corrected age, and spontaneous descent remains possible until about six months corrected age, so review then and refer for surgery by eighteen months if still undescended. Urgent orchidopexy now is premature and exposes an ex-preterm infant to extra anaesthetic risk. Hormonal therapy is not recommended. Ultrasound adds nothing to a palpable testis. Waiting until school age loses the window for protecting germ cells.',
    },
    {
      id: 'q3',
      question: 'A term baby presumed to be a boy is noted on the second day of life to have a small phallus with a urethral opening at its base and no palpable gonads in either labioscrotal fold or groin. The baby is feeding poorly. What is the most important immediate step?',
      options: [
        'Diagnostic laparoscopy within the first week',
        'hCG stimulation test at six months of age',
        'Scrotal ultrasound to locate the testes',
        'Pelvic MRI under sedation',
        'Urgent karyotype with serum electrolytes and 17-hydroxyprogesterone',
      ],
      correctAnswer: 4,
      explanation: 'Bilateral impalpable gonads with hypospadias suggest a disorder of sex development, and the condition that kills is salt-wasting congenital adrenal hyperplasia in a virilised 46,XX baby, which presents with poor feeding and adrenal crisis in the first weeks. Karyotype, electrolytes and 17-hydroxyprogesterone come first. Laparoscopy, hCG stimulation and imaging may follow but do not address the immediate risk to life, and ultrasound or MRI can mislead.',
    },
    {
      id: 'q4',
      question: 'A 2-year-old boy has an impalpable left testis on repeated careful clinic examination. The right testis is normal in size and position. He is listed for surgery and the left testis remains impalpable at examination under anaesthesia. What is the best next step?',
      options: [
        'Abandon the procedure and arrange an ultrasound scan',
        'Diagnostic laparoscopy',
        'CT scan of the abdomen and pelvis',
        'hCG stimulation test to confirm testicular tissue',
        'Wake him and review at puberty',
      ],
      correctAnswer: 1,
      explanation: 'For a unilateral testis that remains impalpable under anaesthesia, diagnostic laparoscopy is the gold standard: it confirms presence or absence, shows the position and allows orchidopexy at the same anaesthetic. Ultrasound cannot exclude an intra-abdominal testis and would not change the plan. CT exposes a child to radiation without benefit. The hCG stimulation test is for bilateral impalpable testes. Deferring to puberty loses fertility potential and increases cancer risk.',
    },
    {
      id: 'q5',
      question: 'During laparoscopy for an impalpable right testis in a 14-month-old boy, the vas is seen and the right testicular vessels are followed down to a point above the internal ring, where they end blindly. The internal ring is closed. What is the correct action?',
      options: [
        'Inguinal exploration to search for the testis in the canal',
        'Clip the vessels as a first-stage Fowler–Stephens procedure',
        'Extend the search into the retroperitoneum towards the kidney',
        'Conclude that this is a vanishing testis and stop the search',
        'Convert to open laparotomy to explore the pelvis',
      ],
      correctAnswer: 3,
      explanation: 'Blind-ending testicular vessels above the ring are the definitive sign of a vanishing testis, usually from antenatal torsion, so further searching is unnecessary. Inguinal exploration is indicated when vas and vessels enter the internal ring. Fowler–Stephens clipping needs a testis to salvage. Extending the search towards the kidney is required when only the vas ends blindly and the vessels have not been traced. Laparotomy adds morbidity with no possible benefit.',
    },
    {
      id: 'q6',
      question: 'At laparoscopy for an impalpable left testis in a 1-year-old boy, the vas and the testicular vessels are seen to converge and pass together through a closed left internal ring. No testis is seen in the abdomen. What is the most appropriate next step?',
      options: [
        'Inguinal or scrotal exploration, with excision of a nubbin or fixation of a viable testis',
        'End the operation, as the testis is absent',
        'Clip the testicular vessels high as a first-stage Fowler–Stephens procedure',
        'Open the retroperitoneum along the vessels up to the renal hilum',
        'Arrange MRI to locate the testis before further surgery',
      ],
      correctAnswer: 0,
      explanation: 'Vas and vessels entering a closed internal ring mean the testis, or more often a vanishing testis nubbin, lies in the canal or scrotum, so groin or scrotal exploration follows: a nubbin is excised and a viable testis fixed. Stopping would leave possible viable or dysgenetic tissue behind. Clipping vessels for Fowler–Stephens makes no sense when the testis is below the ring. Retroperitoneal dissection is for vessels that have not been traced. MRI adds nothing.',
    },
    {
      id: 'q7',
      question: 'A 15-month-old boy has an impalpable right testis. At laparoscopy a normal-looking testis lies about 3 cm above the internal ring. Gentle traction shows the testicular vessels are too short for it to reach the opposite internal ring. The vas is normal. What is the best management?',
      options: [
        'Standard inguinal orchidopexy through a groin incision',
        'Laparoscopic orchidectomy',
        'Two-stage Fowler–Stephens orchidopexy',
        'A course of hCG and repeat laparoscopy',
        'Scrotal (Bianchi) orchidopexy',
      ],
      correctAnswer: 2,
      explanation: 'A high intra-abdominal testis with short vessels and a normal vas suits Fowler–Stephens orchidopexy; the two-stage version clips the vessels first so collaterals from the deferential and cremasteric arteries can develop, giving the best survival. An inguinal or scrotal approach cannot gain enough length for an intra-abdominal testis. Orchidectomy throws away a normal-looking testis in a toddler. Hormones do not lengthen vessels and are not recommended.',
    },
    {
      id: 'q8',
      question: 'A 17-year-old student presents with a left hemiscrotum that has been empty all his life. The left testis is impalpable, and laparoscopy shows an intra-abdominal testis near the internal ring. The right testis is normal in size and position. Tumour markers are normal. What is the most appropriate treatment?',
      options: [
        'Laparoscopic orchidopexy with testicular biopsy',
        'Two-stage Fowler–Stephens orchidopexy',
        'Leave the testis and arrange yearly ultrasound',
        'hCG therapy to induce descent',
        'Laparoscopic left orchidectomy after counselling',
      ],
      correctAnswer: 4,
      explanation: 'After puberty an intra-abdominal unilateral testis contributes little to fertility, carries a high cancer risk and would be hard to examine, while the normal right testis provides normal puberty and fertility; orchidectomy after counselling is recommended. Orchidopexy with biopsy or Fowler–Stephens is a reasonable choice only if the patient wants to keep it, but it is not the best option. Ultrasound surveillance of an intra-abdominal testis is unreliable. Hormones are ineffective.',
    },
    {
      id: 'q9',
      question: 'A 7-year-old boy is referred by the school doctor because his right testis is in the groin. His health record documents both testes in the scrotum at his 2-year check. The right testis is now felt at the external ring and cannot be brought into the scrotum. What is the most likely diagnosis?',
      options: [
        'Retractile testis',
        'Ascending (acquired) undescended testis',
        'Ectopic femoral testis',
        'Congenital undescended testis missed at earlier checks',
        'Iatrogenic trapped testis',
      ],
      correctAnswer: 1,
      explanation: 'A testis documented in the scrotum earlier that later lies outside it and cannot be brought down is an ascending testis, often from a fibrous processus remnant that stops the cord elongating as the child grows; it needs orchidopexy. A retractile testis can be brought to the bottom of the scrotum. A femoral testis lies below the inguinal ligament. A congenital testis would not have been documented in the scrotum. An iatrogenic testis requires previous groin surgery.',
    },
    {
      id: 'q10',
      question: 'A 3-year-old boy is brought in because his mother sometimes cannot see his left testis. On examination with him sitting cross-legged, the testis is in the upper scrotum and can easily be brought to the bottom of the scrotum, where it stays after release. The scrotum is well developed. What is the most appropriate management?',
      options: [
        'Left orchidopexy at the next convenient list',
        'Scrotal ultrasound to measure testicular volume',
        'A course of hCG injections',
        'Reassurance and yearly review until puberty',
        'Discharge with no follow-up',
      ],
      correctAnswer: 3,
      explanation: 'A testis that comes easily to the bottom of a well-developed scrotum and stays there is retractile, a normal variant needing no operation; because a proportion later ascend, it should be reviewed at least yearly until puberty. Orchidopexy for a retractile testis is unnecessary surgery. Ultrasound adds nothing. Hormones are not indicated. Discharging with no follow-up risks missing ascent, which is why discharge is the strongest distractor and is wrong.',
    },
    {
      id: 'q11',
      question: 'A junior colleague asks why guidelines recommend orchidopexy between six and eighteen months rather than waiting until the child is older and the operation technically easier. Which statement best explains the recommendation?',
      options: [
        'Gonocyte transformation into adult dark spermatogonia is impaired and germ cells are progressively lost from the second half of the first year',
        'The cancer risk becomes zero if surgery is done before one year',
        'Spontaneous descent continues until about two years, so earlier surgery is wasted',
        'Leydig cells stop producing testosterone permanently if the testis is not in the scrotum by one year',
        'The processus vaginalis closes at one year and makes later operation impossible',
      ],
      correctAnswer: 0,
      explanation: 'During mini-puberty gonocytes normally transform into adult dark spermatogonia; in undescended testes this is impaired, and germ cell numbers fall from the second half of the first year, which is the histological basis for early surgery. Early orchidopexy reduces but does not abolish cancer risk. Spontaneous descent after six months corrected age is rare. Leydig cell function usually persists, which is why puberty is normal. The processus often stays open and does not prevent surgery.',
    },
    {
      id: 'q12',
      question: 'The father of a 10-year-old boy who has just had a successful inguinal orchidopexy asks whether his son is now protected from testicular cancer. Which is the most accurate answer?',
      options: [
        'Yes, the cancer risk returns to normal once the testis is in the scrotum',
        'No, the operation has no effect on cancer risk and is done only for appearance',
        'The risk is reduced because surgery was before puberty, but remains above average, so he should learn self-examination',
        'The risk is increased by the operation itself, so he will need yearly ultrasound for life',
        'Cancer risk applies only to the other testis, which should now be removed',
      ],
      correctAnswer: 2,
      explanation: 'The Swedish cohort reported by Pettersson and colleagues found a relative risk of about two after orchidopexy before 13 years, against more than five after later surgery, so early surgery lowers but does not remove the excess risk. He should learn testicular self-examination from puberty. The risk does not return to normal, so the first option is wrong. Surgery does reduce risk and allows examination. Routine lifelong ultrasound is not recommended, and the contralateral testis is not removed.',
    },
    {
      id: 'q13',
      question: 'A general practitioner refers a 1-year-old boy with an impalpable right testis and asks whether an ultrasound should be done first. What is the best reason for advising against routine ultrasound?',
      options: [
        'Ultrasound exposes the child to ionising radiation',
        'Ultrasound always requires general anaesthesia in infants',
        'Ultrasound is more accurate than laparoscopy but too expensive',
        'Ultrasound commonly causes torsion by manipulating the testis',
        'A negative scan cannot exclude an intra-abdominal testis, so the child still needs EUA and laparoscopy whatever it shows',
      ],
      correctAnswer: 4,
      explanation: 'Ultrasound has poor sensitivity for intra-abdominal testes, and a negative scan cannot exclude a viable testis; the child still needs examination under anaesthesia and laparoscopy, so the scan rarely changes management and only delays referral. Ultrasound uses no ionising radiation and needs no anaesthetic. It is far less accurate than laparoscopy, not more. It does not cause torsion. These distractors misstate its properties, whereas the correct answer gives the evidence-based reason guidelines advise against it.',
    },
    {
      id: 'q14',
      question: 'A 2-year-old boy had a right inguinal orchidopexy at 14 months. At review the right testis is normal in size but lies in the groin at the external ring again. Which factor most likely caused this outcome?',
      options: [
        'Division of the gubernaculum at the lower pole',
        'Inadequate separation and high ligation of the processus vaginalis and incomplete cord mobilisation',
        'Use of a dartos pouch instead of a fixation suture',
        'Operating before two years of age',
        'Postoperative wound infection',
      ],
      correctAnswer: 1,
      explanation: 'Re-ascent with a normal-sized testis usually means the cord was not fully freed: the processus vaginalis was not completely separated and ligated at the internal ring, or retroperitoneal bands were left, so tension pulled the testis back. Dividing the gubernaculum is a necessary step. A dartos pouch is the standard, effective fixation. Operating before two years is recommended, not a cause of failure. Infection may cause scarring but is uncommon and would not typically explain re-ascent.',
    },
    {
      id: 'q15',
      question: 'During inguinal orchidopexy in an 18-month-old boy, the processus vaginalis has been separated and ligated at the internal ring and the cremasteric fibres stripped, but the testis still reaches only the pubic tubercle. The vessels are healthy. What should the surgeon do next?',
      options: [
        'Divide the testicular vessels in the groin and bring the testis down',
        'Perform orchidectomy',
        'Fix the testis at the pubic tubercle under tension',
        'Free retroperitoneal bands through the internal ring and pass the cord medial to the inferior epigastric vessels',
        'Close and give hCG before a second attempt',
      ],
      correctAnswer: 3,
      explanation: 'When standard steps fail, length is gained by opening the internal ring, freeing lateral retroperitoneal bands and mobilising the vessels proximally, then taking the cord on a straighter route medial to the inferior epigastric vessels (the Prentiss manoeuvre). Dividing vessels in the groin is too low for collaterals and risks atrophy. Orchidectomy discards a healthy testis. Fixing under tension invites retraction and ischaemia. Hormones do not lengthen the cord.',
    },
    {
      id: 'q16',
      question: 'A 1-year-old boy has an empty, underdeveloped left hemiscrotum. A mobile, normal-sized testis is felt between the left side of the scrotum and the anus, beside the median raphe. It cannot be moved into the scrotum. What is the most likely diagnosis?',
      options: [
        'Perineal ectopic testis',
        'Inguinal undescended testis',
        'Retractile testis',
        'Transverse testicular ectopia',
        'Femoral ectopic testis',
      ],
      correctAnswer: 0,
      explanation: 'A testis between the scrotum and anus off the normal path is a perineal ectopic testis; its cord is usually long, so orchidopexy is straightforward. An inguinal undescended testis lies along the canal, not in the perineum. A retractile testis can be brought into a normal scrotum. Transverse ectopia places both testes on the same side. A femoral testis lies in the upper thigh below the inguinal ligament.',
    },
    {
      id: 'q17',
      question: 'An 18-month-old boy has an impalpable left testis. The right testis is in the scrotum and is clearly larger than expected for age on orchidometer measurement. How should this finding be interpreted?',
      options: [
        'It proves the left testis is absent and no surgery is needed',
        'It indicates a right testicular tumour requiring urgent ultrasound',
        'It suggests absence of the left testis but does not exclude a viable testis, so laparoscopy is still usually advised',
        'It indicates bilateral disease, so DSD assessment is required',
        'It means the left testis is retractile and will descend',
      ],
      correctAnswer: 2,
      explanation: 'Compensatory hypertrophy of a solitary testis makes absence of the impalpable testis likely, but it is not definitive, and most centres still proceed to laparoscopy or exploration to avoid missing viable or dysgenetic tissue. It does not prove absence. Uniform enlargement in a toddler with an impalpable contralateral testis is not a tumour sign. One impalpable testis with a normal phallus is not an indication for DSD work-up. A retractile testis would be palpable.',
    },
    {
      id: 'q18',
      question: 'Parents of a 1-year-old boy with bilateral palpable inguinal undescended testes, listed for bilateral orchidopexy, ask about his future fertility. Which statement is most accurate?',
      options: [
        'Fertility will be normal once both testes are in the scrotum',
        'He will certainly be infertile, so surgery is only for appearance',
        'Fertility is the same as after unilateral undescended testis',
        'Fertility depends only on testosterone levels at puberty',
        'Fertility is significantly reduced compared with unilateral cases, but early surgery gives the best prospects',
      ],
      correctAnswer: 4,
      explanation: 'Long-term paternity studies show near-normal rates after unilateral cryptorchidism but substantially reduced rates after bilateral disease; early surgery improves germ cell preservation and gives the best chance. Normal fertility cannot be promised, and certain infertility is wrong because many men with bilateral treated testes father children. Fertility is not the same as unilateral cases. Testosterone is usually normal, as Leydig cells survive, so it does not predict sperm production.',
    },
    {
      id: 'q19',
      question: 'A 6-month-old boy has a right undescended testis that is impalpable and a penoscrotal hypospadias. The left testis is in the scrotum. Before planning orchidopexy, what is the most important next step?',
      options: [
        'Hypospadias repair first, then reassess the testis',
        'Karyotype and assessment for a disorder of sex development',
        'Ultrasound of the right groin',
        'A course of hCG to enlarge the phallus and induce descent',
        'Proceed directly to laparoscopy',
      ],
      correctAnswer: 1,
      explanation: 'An impalpable testis combined with proximal hypospadias is a recognised alert for a disorder of sex development, such as mixed gonadal dysgenesis or a 46,XY DSD, so karyotype and specialist assessment come before surgery. Hypospadias repair first ignores the possible DSD. Ultrasound will not answer the question. Hormones are not a substitute for assessment. Laparoscopy without knowing the karyotype risks inappropriate gonadal surgery.',
    },
    {
      id: 'q20',
      question: 'A 12-year-old boy in a rural Nigerian district hospital presents with a right testis palpable in the inguinal canal; it has never been in the scrotum. He is prepubertal and the left testis is normal. What is the most appropriate management?',
      options: [
        'Reassure; it will descend at puberty',
        'Right orchidectomy, as orchidopexy is pointless after ten years',
        'hCG injections for six weeks',
        'Right inguinal orchidopexy with counselling about self-examination',
        'Refer for MRI before any decision',
      ],
      correctAnswer: 3,
      explanation: 'A prepubertal boy with a palpable undescended testis should still have orchidopexy whatever his age: surgery before puberty lowers the cancer risk, puts the testis where it can be examined, and may preserve hormonal function; counsel him about testicular self-examination. Descent at puberty will not happen. Orchidectomy is generally reserved for post-pubertal unilateral cases. hCG is ineffective. MRI adds nothing for a palpable testis and delays treatment.',
    },
    {
      id: 'q21',
      question: 'An 8-month-old boy with a known left undescended testis, awaiting orchidopexy, presents with six hours of inconsolable crying and a firm, tender, non-reducible swelling in the left groin. The left hemiscrotum is empty. What is the most appropriate management?',
      options: [
        'Urgent groin exploration',
        'Sedation and an attempt at manual reduction',
        'Antibiotics for inguinal lymphadenitis',
        'Doppler ultrasound and review in 24 hours',
        'Analgesia and elective orchidopexy on the next list',
      ],
      correctAnswer: 0,
      explanation: 'A tender groin mass with an empty hemiscrotum in a boy with a known undescended testis suggests torsion of the undescended testis, or an incarcerated hernia; both need urgent exploration, which allows detorsion and orchidopexy or hernia repair. Manual reduction suits a reducible incarcerated hernia with a scrotal testis, but here could worsen a torsion. Lymphadenitis is unlikely. Waiting for Doppler or elective surgery risks losing the testis.',
    },
    {
      id: 'q22',
      question: 'A newborn boy has a wrinkled, lax abdominal wall with visible bowel loops, a distended bladder on ultrasound with bilateral hydroureteronephrosis, and no palpable testes. What is the most likely position of the testes?',
      options: [
        'Superficial inguinal pouches',
        'Inguinal canals with a patent processus',
        'Intra-abdominal, typically near the bladder',
        'Absent from agenesis',
        'Perineal ectopic positions',
      ],
      correctAnswer: 2,
      explanation: 'Deficient abdominal wall musculature, urinary tract dilatation and bilateral impalpable testes are the triad of prune belly (Eagle–Barrett) syndrome, in which the testes are characteristically intra-abdominal, often near the bladder, because raised intra-abdominal pressure and normal abdominal wall function are missing. Superficial pouch, canalicular and perineal positions do not fit. Agenesis is rare; the testes are present and usually need Fowler–Stephens or combined reconstruction.',
    },
    {
      id: 'q23',
      question: 'A house officer cannot feel the left testis of an anxious 2-year-old boy in clinic. Which examination approach is most likely to detect a testis lying in the inguinal canal?',
      options: [
        'Palpate the scrotum only, with the child standing',
        'Ask the child to cough while palpating the external ring',
        'Arrange ultrasound before any further examination',
        'Examine the opposite scrotum first with cold hands',
        'In a warm room, sweep from the anterior superior iliac spine towards the scrotum with one hand and catch the testis with the other',
      ],
      correctAnswer: 4,
      explanation: 'Sweeping firmly from the anterior superior iliac spine along the canal milks a canalicular testis down to the external ring, where the other hand catches it; warmth, warm hands, a relaxed child and lubricant help. Palpating only the scrotum misses an inguinal testis. Coughing is unreliable in a toddler and is used to elicit a hernia impulse. Ultrasound adds little for an inguinal testis. Cold hands provoke the cremasteric reflex.',
    },
    {
      id: 'q24',
      question: 'Parents of a 10-month-old boy with a palpable inguinal undescended testis have heard that injections can bring the testis down and would prefer to avoid an operation. What is the best advice?',
      options: [
        'Give hCG as first-line therapy and operate only if it fails',
        'Hormonal therapy is not recommended because success is low and descended testes may re-ascend, so orchidopexy is advised',
        'Hormones are effective in most cases if started before one year',
        'Hormones are contraindicated because they cause testicular cancer',
        'Combine hCG with daily testicular massage',
      ],
      correctAnswer: 1,
      explanation: 'Controlled studies show low success rates for hCG or GnRH, often around 20% or less, with some testes re-ascending, and possible harm to germ cells; the AUA and Nordic guidelines advise against hormones to induce descent, and orchidopexy is recommended. Using hCG first delays effective surgery. Hormones are not effective in most cases. They are not known to cause cancer. Massage has no role.',
    },
    {
      id: 'q25',
      question: 'A 3-year-old boy had a right inguinal herniotomy at 4 months of age. His right testis was in the scrotum before that operation but is now fixed in scar tissue in the groin and cannot be moved. What is the appropriate management?',
      options: [
        'Observation, as it will descend with growth',
        'hCG to free the testis from scar tissue',
        'Right orchidectomy',
        'Redo right orchidopexy by an experienced surgeon',
        'Ultrasound every six months',
      ],
      correctAnswer: 3,
      explanation: 'This is an iatrogenic (trapped) undescended testis after infant hernia repair, and it needs a redo orchidopexy, which is technically harder because of scarring and is best done by an experienced surgeon. A trapped testis will not descend with growth. Hormones cannot free scar tissue. Orchidectomy discards a potentially normal testis in a young child. Ultrasound surveillance delays treatment without benefit. Prevention is checking testicular position at the end of every infant hernia repair.',
    },
  ],
};

export default article;
