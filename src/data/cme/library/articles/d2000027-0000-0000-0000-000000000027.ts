import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Common Metabolic Bone Diseases: Osteoporosis, Rickets, Osteomalacia, Hyperparathyroidism and Paget's Disease`,

  overview: `Metabolic bone disease is the name given to disorders in which the whole skeleton is abnormal because the processes that build, mineralise and remodel bone have gone wrong. The fault is systemic, not local: every bone is affected, although some show it earlier or more dramatically than others. The surgeon meets these conditions constantly, usually without the label attached. The elderly woman with a hip fracture after a fall from standing height has osteoporosis. The bow-legged toddler brought to the orthopaedic clinic from a rural community may have calcium-deficiency rickets. The middle-aged woman with renal stones, a lytic lesion in the mandible and a raised serum calcium has primary hyperparathyroidism. The patient on haemodialysis with bone pain, itching and calcified arteries has chronic kidney disease–mineral and bone disorder. The older man with a warm, bowed tibia, deafness and a very high alkaline phosphatase has Paget's disease of bone.

These patients come to surgeons because their bones break, bend, hurt or grow tumour-like lesions, and because some of the underlying diseases are cured by an operation. A surgeon who fixes the fracture but misses the disease that caused it has done half the job: the next fracture is likely, sometimes within months. A surgeon who biopsies a brown tumour as if it were a primary bone sarcoma, or who performs a corrective osteotomy on an unhealed rachitic limb, does harm that understanding of the biochemistry would have prevented.

This lecture covers the physiology that makes sense of the diseases, a practical classification, the five conditions that matter most to surgical trainees (osteoporosis, rickets and osteomalacia, hyperparathyroidism in its primary, secondary and tertiary forms, renal bone disease and Paget's disease), the emergencies they produce (hypercalcaemic crisis and post-parathyroidectomy hypocalcaemia), and how to manage them where dual-energy X-ray absorptiometry, sestamibi scanning and parathyroid hormone assays are scarce or expensive. The emphasis is on what the house officer and junior resident must recognise, investigate and begin, and on what the examiner expects a candidate to explain clearly: the biochemical patterns, the radiological signs, the indications for surgery and the principles of drug treatment.`,

  learningObjectives: [
    `Describe bone structure, the remodelling cycle and the hormonal control of calcium and phosphate by parathyroid hormone, vitamin D, FGF23 and calcitonin.`,
    `Classify the common metabolic bone diseases and interpret the characteristic patterns of serum calcium, phosphate, alkaline phosphatase, parathyroid hormone and 25-hydroxyvitamin D.`,
    `Define osteoporosis using the WHO densitometric criteria, assess fracture risk, and outline drug and non-drug management, including secondary prevention after a fragility fracture.`,
    `Distinguish rickets from osteomalacia, list their causes with emphasis on calcium-deficiency rickets in Nigerian children, and plan medical and orthopaedic treatment.`,
    `Explain the presentation, investigation, surgical indications and operative principles of primary hyperparathyroidism, and the differences between primary, secondary and tertiary disease.`,
    `Recognise and manage hypercalcaemic crisis, hungry bone syndrome and acute hypocalcaemia after parathyroidectomy.`,
    `Describe the clinical, radiological and biochemical features of Paget's disease of bone, its complications and its treatment.`,
    `Adapt the investigation and treatment of metabolic bone disease to a resource-limited setting without losing diagnostic accuracy or patient safety.`,
  ],

  sections: [
    {
      title: `Bone as a Living Organ`,
      content: `Bone is a composite tissue designed to be strong, light and repairable. It is also the body's main reservoir of calcium and phosphate. Every metabolic bone disease is a disturbance of one of three things: the amount of bone (mass), the quality of the matrix, or the mineralisation of that matrix. Holding these three ideas in mind makes the classification and the investigations far easier to understand.`,
      subsections: [
        {
          title: `Composition of bone`,
          content: `Bone is about 65% mineral and 35% organic matrix by weight. The organic matrix (osteoid) is roughly 90% type I collagen, with non-collagenous proteins such as osteocalcin, osteonectin and osteopontin. The mineral is mostly calcium hydroxyapatite, laid down in an orderly way along the collagen fibrils. Collagen gives bone its tensile strength and slight flexibility; mineral gives it stiffness and compressive strength. A bone with normal mineral but too little of it is osteoporotic; a bone with plenty of matrix that is poorly mineralised is osteomalacic. Both are weak, but for different reasons and with different treatments.

Two architectural forms exist. **Cortical (compact) bone** makes up about 80% of skeletal mass and forms the shafts of long bones. **Trabecular (cancellous) bone** fills the vertebral bodies, the pelvis, and the ends of long bones. Trabecular bone has a far larger surface area and a remodelling rate several times higher, which is why conditions of high turnover, such as oestrogen deficiency, show first in the spine and the distal radius.`,
        },
        {
          title: `The cells of bone`,
          content: `- **Osteoblasts** derive from mesenchymal stem cells. They synthesise osteoid and direct its mineralisation, and they secrete alkaline phosphatase, which is why a raised serum alkaline phosphatase signals increased bone formation.
- **Osteocytes** are osteoblasts that have become buried in the matrix. They form a network through canaliculi, sense mechanical load, and secrete sclerostin (which inhibits bone formation) and FGF23 (which regulates phosphate).
- **Osteoclasts** are multinucleated cells of the monocyte–macrophage lineage that resorb bone in Howship's lacunae, using acid and enzymes such as cathepsin K.
- **Bone lining cells** are quiescent osteoblasts covering inactive bone surfaces.

The osteoblast controls the osteoclast. Osteoblasts and osteocytes express **RANKL**, which binds the RANK receptor on osteoclast precursors and drives their maturation. They also secrete **osteoprotegerin (OPG)**, a decoy receptor that mops up RANKL. The RANKL to OPG ratio is the final common pathway for most stimuli to resorption: oestrogen deficiency, glucocorticoids, parathyroid hormone and inflammatory cytokines all shift it towards resorption. Denosumab, a monoclonal antibody against RANKL, is the therapeutic expression of this biology, just as romosozumab is the therapeutic expression of sclerostin biology.`,
        },
        {
          title: `The remodelling cycle`,
          content: `The adult skeleton is replaced continuously, about 10% each year, by basic multicellular units that work in a fixed sequence:

1. Activation, in which lining cells retract and osteoclast precursors are recruited.
2. Resorption, in which osteoclasts dig a cavity over about two to three weeks.
3. Reversal, in which mononuclear cells prepare the surface.
4. Formation, in which osteoblasts fill the cavity with osteoid over about three months.
5. Mineralisation, in which the new osteoid is mineralised over the following weeks to months.

In health, formation exactly matches resorption (coupling). Osteoporosis results when resorption outstrips formation in each unit, or when too many units are active at once. Because formation takes much longer than resorption, any increase in the number of active units (high turnover) produces a temporary "remodelling space" of unfilled cavities and a net loss of bone. Drugs that slow turnover, such as bisphosphonates, partly close this space, which explains the early small rise in bone density seen in treated patients.`,
        },
        {
          title: `Peak bone mass and its later loss`,
          content: `Bone mass rises through childhood and adolescence and reaches a peak in the third decade. Peak bone mass is determined chiefly by genetics, but also by nutrition (calcium, protein and vitamin D), physical activity, and the timing of puberty. Each standard deviation of extra peak bone mass postpones the onset of osteoporosis by years, which is why childhood nutrition and exercise are a form of fracture prevention.

After about age 40 bone is lost slowly in both sexes. Women lose bone rapidly for 5–10 years after the menopause because oestrogen withdrawal increases the number of remodelling units and the depth of each resorption cavity. Men lose bone more slowly and start from a larger skeleton, which is one reason osteoporotic fractures occur about a decade later in men. People of African ancestry, on average, have higher bone density and lower hip fracture rates than white Europeans, but this is a population average and does not protect the individual patient.`,
        },
      ],
    },
    {
      title: `Calcium, Phosphate and Their Hormones`,
      content: `About 99% of body calcium is in the skeleton. Of the 1% in the extracellular fluid, about half is ionised (the physiologically active fraction), about 40% is bound to protein, mainly albumin, and the remaining 10% or so is complexed with anions such as citrate and phosphate. The normal total serum calcium is approximately 2.2–2.6 mmol/L and ionised calcium approximately 1.1–1.3 mmol/L, although each laboratory sets its own range.

Because the laboratory usually reports total calcium, a low albumin makes calcium appear low when the ionised calcium is normal. A commonly used correction is: corrected calcium (mmol/L) = measured calcium + 0.02 × (40 − albumin in g/L). The correction is imperfect, especially in critical illness and in kidney failure; where accuracy matters, as after parathyroidectomy, measure ionised calcium directly if a blood gas analyser is available. Acidosis increases the ionised fraction and alkalosis reduces it, which is why hyperventilation can provoke tetany in a patient with borderline calcium.`,
      subsections: [
        {
          title: `Parathyroid hormone`,
          content: `Parathyroid hormone (PTH) is an 84-amino-acid peptide secreted by the chief cells of the parathyroid glands. Its release is controlled minute by minute by the calcium-sensing receptor (CaSR) on the chief cell: a fall in ionised calcium raises PTH within seconds. PTH has a half-life of only 3–5 minutes, a fact exploited during parathyroid surgery, when a fall of more than 50% in intraoperative PTH 10 minutes after the adenoma is removed confirms that the source has gone.

PTH raises serum calcium by three routes:

- In **bone**, it stimulates osteoblasts to express RANKL, increasing osteoclastic resorption and releasing calcium and phosphate. Paradoxically, intermittent low doses of PTH (as with teriparatide) build bone, whereas continuous excess destroys it.
- In the **kidney**, it increases calcium reabsorption in the distal tubule, reduces phosphate reabsorption in the proximal tubule (causing phosphaturia), and stimulates 1-alpha-hydroxylase to make active vitamin D.
- In the **gut**, it acts indirectly through active vitamin D to increase calcium and phosphate absorption.

The net effect of PTH excess is therefore a high calcium and a low phosphate, the biochemical signature of primary hyperparathyroidism.`,
        },
        {
          title: `Vitamin D`,
          content: `Vitamin D3 (cholecalciferol) is made in the skin when ultraviolet B light acts on 7-dehydrocholesterol; vitamin D2 (ergocalciferol) comes from plants and fungi. Dietary sources are few: oily fish, egg yolk and fortified foods. Both forms are hydroxylated in the liver to **25-hydroxyvitamin D (25(OH)D)**, the main circulating form and the best measure of vitamin D status, and then in the kidney by 1-alpha-hydroxylase to **1,25-dihydroxyvitamin D (calcitriol)**, the active hormone.

Calcitriol increases intestinal absorption of calcium and phosphate, permits normal mineralisation of osteoid, and suppresses PTH. Renal 1-alpha-hydroxylase is stimulated by PTH and low phosphate and inhibited by FGF23. Thus in kidney failure, the failing kidney cannot make calcitriol, and in liver failure the first hydroxylation is impaired. Sunlight is abundant in Nigeria, yet vitamin D deficiency still occurs in people who are housebound, heavily veiled, dark-skinned and living indoors in cities, elderly, or obese, and in exclusively breastfed infants of deficient mothers.

Vitamin D status thresholds are debated. Many bodies, including the 2016 global consensus on nutritional rickets, regard a serum 25(OH)D below 30 nmol/L as deficiency, 30–50 nmol/L as insufficiency and above 50 nmol/L as sufficiency. Some endocrine societies use higher cut-offs; say which you are using.`,
        },
        {
          title: `Phosphate, FGF23 and calcitonin`,
          content: `Phosphate is essential for mineralisation, energy metabolism (ATP) and red cell oxygen delivery (2,3-DPG). Serum phosphate is normally about 0.8–1.5 mmol/L in adults and is higher in growing children, a point that matters when interpreting results in rickets. Phosphate is regulated chiefly by the kidney under the control of PTH and **fibroblast growth factor 23 (FGF23)**. FGF23 is secreted by osteocytes; it causes phosphaturia and suppresses calcitriol. Excess FGF23 causes the hereditary hypophosphataemic rickets (for example X-linked hypophosphataemia) and tumour-induced osteomalacia, in which a small mesenchymal tumour secretes FGF23 and its removal cures the disease, a genuinely surgical cure for a metabolic disorder.

**Calcitonin** is secreted by the parafollicular C cells of the thyroid and inhibits osteoclasts. Its physiological role in adult humans is minor: patients who have had a total thyroidectomy do not develop bone disease. It is used therapeutically for its rapid but short-lived calcium-lowering effect in hypercalcaemia, and it is a tumour marker for medullary thyroid carcinoma.`,
        },
        {
          title: `Summary of the hormones`,
          content: `| Hormone | Source | Effect on serum calcium | Effect on serum phosphate | Main stimulus |
|---|---|---|---|---|
| Parathyroid hormone | Parathyroid chief cells | Raises | Lowers (phosphaturia) | Low ionised calcium |
| Calcitriol | Kidney (1-alpha-hydroxylation) | Raises | Raises | PTH, low phosphate |
| FGF23 | Osteocytes | Little direct effect | Lowers | High phosphate, calcitriol |
| Calcitonin | Thyroid C cells | Lowers (minor) | Lowers (minor) | High calcium |
| Oestrogen | Ovary, peripheral aromatisation | Indirect, protects bone | Little | Not applicable |`,
        },
      ],
    },
    {
      title: `Classification and Biochemical Approach`,
      content: `A practical classification groups metabolic bone diseases by the underlying fault. Remember that a patient can have more than one, for example an elderly housebound woman with both osteoporosis and osteomalacia, or a dialysis patient with hyperparathyroid bone disease superimposed on osteoporosis.

| Group | Fault | Examples |
|---|---|---|
| Reduced bone mass, normal mineralisation | Resorption exceeds formation | Postmenopausal, senile and secondary osteoporosis |
| Defective mineralisation | Lack of calcium, phosphate or active vitamin D | Rickets (children), osteomalacia (adults) |
| Excess PTH | Increased osteoclastic resorption | Primary, secondary and tertiary hyperparathyroidism |
| Mixed renal bone disease | CKD causes several faults at once | CKD–mineral and bone disorder (renal osteodystrophy) |
| Disordered remodelling | Focal, chaotic, high turnover | Paget's disease of bone |
| Rarer disorders | Genetic or enzymatic faults | Hypophosphatasia, X-linked hypophosphataemia, osteopetrosis, osteogenesis imperfecta |

Osteogenesis imperfecta is strictly a collagen disorder rather than a metabolic one, but it is often taught alongside these conditions because it presents as fragile bones.`,
      subsections: [
        {
          title: `The five core blood tests`,
          content: `Five tests answer most questions: serum calcium (corrected or ionised), phosphate, alkaline phosphatase (ALP), PTH and 25(OH)D. Creatinine (with eGFR) and albumin are needed to interpret them, and a 24-hour urine calcium helps in hypercalcaemia. Learn the patterns, because examiners present them as data-interpretation questions.

| Condition | Calcium | Phosphate | ALP | PTH | 25(OH)D |
|---|---|---|---|---|---|
| Osteoporosis | Normal | Normal | Normal (raised briefly after fracture) | Normal | Normal or low |
| Vitamin D deficiency osteomalacia or rickets | Low or normal | Low | Raised | Raised | Low |
| Calcium-deficiency rickets | Low or normal | Low or normal | Raised | Raised | Normal or mildly low |
| X-linked hypophosphataemia | Normal | Low | Raised | Normal or mildly raised | Normal |
| Primary hyperparathyroidism | Raised | Low or low normal | Normal or raised | Raised or inappropriately normal | Normal or low |
| Secondary hyperparathyroidism (CKD) | Low or normal | Raised | Raised | Raised | Often low |
| Tertiary hyperparathyroidism | Raised | Variable | Raised | Markedly raised | Variable |
| Hypercalcaemia of malignancy | Raised | Variable | Variable | Suppressed | Variable |
| Paget's disease | Normal | Normal | Markedly raised | Normal | Normal |`,
        },
        {
          title: `Reading the pattern`,
          content: `A few rules make the table easier to remember.

- **Osteoporosis has normal biochemistry.** If calcium, phosphate, ALP or PTH is abnormal in a patient labelled osteoporotic, look for another or an additional disease.
- **ALP tracks osteoblast activity.** It is raised in rickets, osteomalacia, Paget's disease, hyperparathyroid bone disease, healing fractures and growing children. In a child, always compare with age-specific ranges; normal adolescent ALP may be three to four times the adult upper limit.
- **PTH must be read against calcium.** A "normal" PTH with a high calcium is inappropriate and indicates primary hyperparathyroidism; a suppressed PTH with a high calcium points away from the parathyroids, usually to malignancy.
- **Phosphate separates parathyroid from renal disease.** PTH excess with a normal kidney lowers phosphate; in kidney failure phosphate is retained and rises.
- **Very high ALP with normal calcium and phosphate in an older adult** is Paget's disease until proved otherwise, once liver disease has been excluded (check gamma-glutamyl transferase or ALP isoenzymes).`,
        },
        {
          title: `Imaging and histology`,
          content: `Plain radiographs remain the workhorse. They show osteopenia only after about 30–40% of bone mineral has been lost, so a "normal" film does not exclude osteoporosis. Characteristic radiological signs are covered under each disease: vertebral wedge and codfish deformities in osteoporosis, Looser zones in osteomalacia, cupping and fraying of the metaphyses in rickets, subperiosteal resorption and brown tumours in hyperparathyroidism, and the "cotton wool" skull and bowed, thickened long bones in Paget's disease.

**Dual-energy X-ray absorptiometry (DXA)** measures areal bone mineral density at the lumbar spine and hip and is the reference test for osteoporosis. **Isotope bone scanning** shows areas of high turnover and maps the extent of Paget's disease. **Bone biopsy** after double tetracycline labelling, taken from the iliac crest, is the definitive test for osteomalacia and for classifying renal bone disease, but it is rarely needed in practice and is unavailable in most Nigerian centres.`,
        },
      ],
    },
    {
      title: `Osteoporosis: Definition, Burden and Causes`,
      content: `Osteoporosis is a systemic skeletal disease characterised by low bone mass and microarchitectural deterioration of bone tissue, with a consequent increase in bone fragility and susceptibility to fracture. It is the commonest metabolic bone disease by far. The disease itself is silent; its clinical expression is the **fragility fracture**, defined as a fracture resulting from a fall from standing height or less, or from no identifiable trauma.`,
      subsections: [
        {
          title: `The WHO densitometric definition`,
          content: `In 1994 a WHO study group defined osteoporosis in postmenopausal women by bone mineral density measured with DXA and expressed as a **T-score**: the number of standard deviations above or below the mean of young healthy adults of the same sex.

| Category | T-score |
|---|---|
| Normal | −1.0 or higher |
| Osteopenia (low bone mass) | Between −1.0 and −2.5 |
| Osteoporosis | −2.5 or lower |
| Severe (established) osteoporosis | −2.5 or lower with one or more fragility fractures |

The **Z-score** compares the patient with people of the same age and sex. It is used in children, premenopausal women and men under 50, in whom T-scores should not be used to diagnose osteoporosis. A Z-score of −2.0 or lower is described as "below the expected range for age" and should prompt a search for a secondary cause.

Two clinical points follow. First, a patient who has had a hip or vertebral fragility fracture can be treated as osteoporotic without a DXA scan; most guidelines accept this, which matters greatly where DXA is unavailable. Second, most fragility fractures occur in people whose T-score is in the osteopenic range, simply because there are many more of them, which is why fracture risk tools combine density with clinical risk factors.`,
        },
        {
          title: `Epidemiology`,
          content: `Worldwide, osteoporosis was estimated to cause about 9 million fractures a year in the early 2000s (Johnell and Kanis, 2006), and the International Osteoporosis Foundation estimates that about one in three women and one in five men over 50 will have an osteoporotic fracture. The hip fracture is the most serious: about 20–30% of patients die within a year in many series, and many survivors never regain their previous independence.

Data for sub-Saharan Africa are sparse. Recorded hip fracture incidence in black African populations has historically been much lower than in Europe and North America, reflecting higher bone density, shorter life expectancy and under-ascertainment. That picture is changing as life expectancy rises and urban lifestyles spread, and Nigerian orthopaedic units now see a steady stream of elderly patients with hip and wrist fractures after trivial falls. Do not assume your patient is protected because published African incidence is low.`,
        },
        {
          title: `Primary and secondary osteoporosis`,
          content: `**Primary osteoporosis** includes postmenopausal osteoporosis (type I, oestrogen-related, affecting mainly trabecular bone and producing vertebral and distal radius fractures) and age-related or senile osteoporosis (type II, affecting cortical and trabecular bone in both sexes and producing hip fractures). Idiopathic juvenile osteoporosis is a rare primary form in children.

**Secondary osteoporosis** results from a definable cause. Up to half of men and a substantial minority of women with osteoporosis have one, so a search is part of every assessment.

| Category | Causes |
|---|---|
| Drugs | Glucocorticoids (the commonest drug cause), excess thyroxine, aromatase inhibitors, androgen deprivation therapy, long-term heparin, some anticonvulsants, proton pump inhibitors (weak association) |
| Endocrine | Hypogonadism in either sex, hyperthyroidism, primary hyperparathyroidism, Cushing's syndrome, type 1 diabetes |
| Gastrointestinal | Malabsorption, coeliac disease, inflammatory bowel disease, gastrectomy, bariatric surgery, chronic liver disease |
| Inflammatory | Rheumatoid arthritis, systemic lupus, ankylosing spondylitis |
| Haematological and malignant | Multiple myeloma, systemic mastocytosis, sickle cell disease, thalassaemia |
| Lifestyle | Smoking, alcohol excess, low body weight, immobility, low calcium intake |
| Other | Chronic kidney disease, HIV infection and some antiretroviral regimens, anorexia nervosa, prolonged bed rest, spinal cord injury |

Glucocorticoid-induced osteoporosis deserves emphasis. Fracture risk is dose-related and rises within the first few months of treatment, mainly because osteoblasts are suppressed. Prednisolone 7.5 mg daily or more for three months or longer is the conventional high-risk threshold in many guidelines, but risk is increased even at lower doses, and some guidelines (for example the American College of Rheumatology) act from 2.5 mg daily. Fractures occur at higher bone density than in postmenopausal osteoporosis, so treatment thresholds are lower and bone protection should start with the steroid course, not after the first fracture.`,
        },
      ],
    },
    {
      title: `Osteoporosis: Clinical Features and Assessment`,
      content: `Osteoporosis causes no symptoms until a bone breaks. The surgeon's opportunity is therefore twofold: to recognise the fracture as a fragility fracture, and to treat the patient so that the next one does not happen. After one fragility fracture the risk of another is roughly doubled, and the risk is greatest in the first one to two years (the "imminent risk" period).`,
      subsections: [
        {
          title: `The typical fragility fractures`,
          content: `- **Vertebral fractures** are the commonest, but about two-thirds never come to clinical attention. They present with acute back pain after minimal strain, or silently as loss of height (more than 4 cm from young adult height), thoracic kyphosis (the "dowager's hump"), protuberant abdomen, early satiety and breathlessness from reduced thoracic volume.
- **Distal radius fractures** (Colles type) in women from the mid-fifties are often the first sentinel fracture.
- **Proximal femoral (hip) fractures**, intracapsular or extracapsular, peak in the eighth and ninth decades and carry the highest morbidity and mortality.
- **Proximal humerus, pelvic, rib and ankle fractures** are also fragility fractures when the energy was low.

A mid-thoracic or lumbar vertebral fracture with no history of trauma in an older patient is usually osteoporotic, but a fracture in the upper thoracic spine (classically above T4, and some texts say above T7), a lytic or destructive appearance, pedicle destruction, a soft tissue mass, or systemic symptoms should raise suspicion of myeloma or metastasis. Check full blood count, ESR, serum protein electrophoresis and calcium, and image appropriately before labelling it osteoporotic.`,
        },
        {
          title: `History and examination`,
          content: `Take a focused history: the mechanism of the fracture, previous fractures, falls in the past year, height loss, menopausal age, hysterectomy and oophorectomy, glucocorticoid and other drug use, smoking, alcohol, diet (dairy and other calcium sources), sunlight exposure, mobility, and parental hip fracture. Ask about symptoms of secondary causes: weight loss, diarrhoea, thyroid symptoms, renal stones, bone pain and menstrual history.

Examine for height, weight and body mass index, kyphosis, spinal tenderness, the gap between the lower ribs and iliac crest (reduced when vertebrae have collapsed), signs of thyroid disease or Cushing's syndrome, and the patient's gait and balance. Assess the causes of falls, which matter as much as bone strength: poor vision, postural hypotension, sedative drugs, cognitive impairment, poor footwear and household hazards.`,
        },
        {
          title: `Investigations`,
          content: `The baseline work-up of a patient with suspected osteoporosis is:

1. Full blood count and ESR (myeloma, inflammatory disease).
2. Serum calcium, phosphate, albumin and alkaline phosphatase.
3. Renal function (eGFR), which also determines drug choice.
4. Liver function tests.
5. Thyroid-stimulating hormone.
6. Serum 25(OH)D, where available.
7. PTH if calcium is abnormal or renal disease is present.
8. Serum protein electrophoresis and free light chains in vertebral fracture or unexplained anaemia.
9. Testosterone in men, and coeliac serology where malabsorption is suspected.
10. Lateral thoracic and lumbar spine radiographs, or vertebral fracture assessment on DXA, to find silent vertebral fractures.
11. DXA of the lumbar spine and hip, where available.

Interpret DXA with care. Degenerative disease, aortic calcification and previous vertebral fractures falsely raise spinal density in older patients, so the hip is often more reliable after age 65.`,
        },
        {
          title: `Fracture risk assessment`,
          content: `The **FRAX** tool, developed at the University of Sheffield under WHO auspices, estimates the ten-year probability of a hip fracture and of a major osteoporotic fracture (spine, hip, forearm, humerus) from age, sex, body mass index, previous fracture, parental hip fracture, smoking, glucocorticoid use, rheumatoid arthritis, secondary osteoporosis and alcohol, with or without femoral neck density. FRAX models exist for some African countries; where there is no country-specific model, clinicians sometimes use one from a population with similar fracture epidemiology, accepting the inaccuracy. Treatment thresholds based on FRAX differ between national guidelines.

In practice, recommend treatment for: anyone with a hip or vertebral fragility fracture; anyone with a T-score of −2.5 or lower; patients on long-term glucocorticoids with additional risk factors; and patients whose FRAX probability exceeds the local intervention threshold.`,
        },
      ],
    },
    {
      title: `Osteoporosis: Management`,
      content: `Management has four aims: treat the fracture, prevent falls, strengthen the skeleton, and correct any secondary cause. The single most effective intervention a surgical team can make is to ensure that every patient with a fragility fracture leaves with a plan for bone protection. **Fracture liaison services**, in which a nurse or doctor systematically identifies such patients and starts treatment, are endorsed by the International Osteoporosis Foundation and are an achievable model for Nigerian teaching hospitals.`,
      subsections: [
        {
          title: `Non-drug measures`,
          content: `- **Calcium**: aim for a total intake of about 1000–1200 mg daily, preferably from food (milk, yoghurt, cheese, small fish eaten with bones, leafy vegetables, fortified foods). Give supplements only to make up a shortfall, because large supplement doses slightly increase the risk of renal stones.
- **Vitamin D**: 800–1000 IU of colecalciferol daily is a common maintenance dose in older adults; correct deficiency before starting antiresorptive drugs, especially intravenous zoledronic acid or denosumab, which can otherwise precipitate hypocalcaemia.
- **Exercise**: weight-bearing and resistance exercise, and balance training such as tai chi, reduce falls.
- **Falls prevention**: review sedative and antihypertensive drugs, correct vision, treat postural hypotension, improve lighting and remove floor hazards. Hip protectors help in institutional care but compliance is poor.
- **Lifestyle**: stop smoking, limit alcohol, maintain body weight and adequate protein intake.`,
        },
        {
          title: `Drug treatment`,
          content: `| Drug | Class and action | Usual regimen | Notes |
|---|---|---|---|
| Alendronic acid | Oral bisphosphonate, antiresorptive | 70 mg orally once weekly | First line in most guidelines; cheap; reduces vertebral and hip fractures |
| Risedronate | Oral bisphosphonate | 35 mg orally once weekly | Alternative to alendronate |
| Zoledronic acid | Intravenous bisphosphonate | 5 mg IV infusion over at least 15 minutes once yearly | For intolerance of oral drugs or poor adherence; reduced death after hip fracture in one trial |
| Denosumab | Anti-RANKL monoclonal antibody | 60 mg subcutaneously every 6 months | Usable at lower eGFR; never stop without follow-on therapy |
| Teriparatide | PTH analogue, anabolic | 20 micrograms subcutaneously daily, usually for up to 24 months | For severe osteoporosis or multiple vertebral fractures; follow with an antiresorptive |
| Romosozumab | Anti-sclerostin antibody, anabolic and antiresorptive | 210 mg subcutaneously monthly for 12 months | Avoid after recent myocardial infarction or stroke |
| Raloxifene | Selective oestrogen receptor modulator | 60 mg orally daily | Reduces vertebral but not hip fractures; increases venous thrombosis risk |
| Hormone replacement therapy | Oestrogen with or without progestogen | Various | Reasonable in younger postmenopausal women with menopausal symptoms |

Oral bisphosphonates are poorly absorbed (less than 1%). They must be taken on an empty stomach with a full glass of plain water, and the patient must remain upright and take nothing else for at least 30 minutes, to ensure absorption and to avoid oesophagitis. They are generally avoided when eGFR is below about 30–35 mL/min.`,
        },
        {
          title: `Monitoring, drug holidays and adverse effects`,
          content: `Review adherence and side effects at one year, and repeat DXA after 2–3 years where available. Because bisphosphonates are retained in bone for years, many guidelines suggest reassessing after 5 years of oral or 3 years of intravenous treatment; lower-risk patients may take a "drug holiday", whereas those with previous hip or vertebral fractures or very low density usually continue.

Two rare but important adverse effects concern surgeons directly:

- **Atypical femoral fracture**: a transverse or short oblique fracture of the subtrochanteric region or femoral shaft after minimal trauma, with lateral cortical thickening ("beaking"), often preceded by weeks of thigh pain, and often bilateral. Image the opposite femur. Stop the bisphosphonate, and fix complete fractures with an intramedullary nail; incomplete fractures with pain are often nailed prophylactically.
- **Osteonecrosis of the jaw**: exposed bone in the maxillofacial region for more than eight weeks, most often after dental extraction. The risk is far higher with the high doses used in cancer than with osteoporosis doses. Complete necessary dental work before starting treatment where possible.

Denosumab has a specific hazard: when it is stopped, bone turnover rebounds and multiple vertebral fractures can occur within months. It must be followed by a bisphosphonate, not simply discontinued.`,
        },
        {
          title: `The fragility hip fracture: surgical principles`,
          content: `A hip fracture in an older patient is a medical and surgical emergency. Best practice standards include analgesia (including a fascia iliaca or femoral nerve block) in the emergency department, surgery within 36–48 hours once reversible problems are corrected, orthogeriatric co-management, early mobilisation on the day after surgery, delirium prevention and assessment of bone health before discharge.

Osteoporotic bone holds screws poorly, which shapes the choice of implant:

- Displaced intracapsular fractures in older patients are usually treated by arthroplasty (hemiarthroplasty, or total hip replacement in fit, active, cognitively intact patients), because fixation often fails and the femoral head may become avascular.
- Extracapsular trochanteric fractures are fixed with a sliding hip screw or a cephalomedullary nail; unstable and subtrochanteric patterns favour a nail.
- Implants that share load (intramedullary devices), locking plates, and cement augmentation help in poor-quality bone.

Before discharge, give vitamin D, start or plan an antiresorptive, and address the causes of the fall. Zoledronic acid is commonly given from about two weeks after hip fracture surgery.`,
        },
      ],
    },
    {
      title: `Rickets and Osteomalacia`,
      content: `Rickets and osteomalacia are the same disease at different ages: a failure to mineralise newly formed osteoid. **Rickets** occurs in the growing skeleton, where the growth plate is affected as well as the bone, so deformity and growth disturbance dominate. **Osteomalacia** is the adult form after the growth plates have fused, in which bone pain, muscle weakness and fractures dominate. Both share the biochemical theme of too little calcium or phosphate reaching the bone, usually with secondary hyperparathyroidism.`,
      subsections: [
        {
          title: `Causes`,
          content: `| Mechanism | Causes |
|---|---|
| Vitamin D deficiency | Lack of sunlight (indoor life, covering clothing, dark skin in high latitudes), exclusive prolonged breastfeeding by deficient mothers, poor diet, obesity |
| Calcium deficiency | Very low dietary calcium (common in parts of Nigeria and other tropical countries even when vitamin D is adequate), diets rich in phytates that bind calcium |
| Malabsorption | Coeliac disease, small bowel resection, gastrectomy, bariatric surgery, pancreatic insufficiency, cholestatic liver disease |
| Abnormal vitamin D metabolism | Chronic liver disease, chronic kidney disease, anticonvulsants (phenytoin, phenobarbital), vitamin D-dependent rickets types 1 and 2 |
| Phosphate wasting | X-linked hypophosphataemia (FGF23 excess), tumour-induced osteomalacia, Fanconi syndrome, some antiretroviral drugs (tenofovir) |
| Mineralisation inhibitors | Hypophosphatasia (low ALP), aluminium, high-dose etidronate, fluoride |

**Calcium-deficiency rickets in Nigeria.** In the 1990s, studies from Jos in Plateau State showed that many Nigerian children with rickets had normal or only modestly low vitamin D but very low dietary calcium intake, typically from diets based on cereals with little dairy. A randomised trial by Thacher and colleagues (New England Journal of Medicine, 1999) found that calcium alone, or calcium with vitamin D, healed rickets in these children better than vitamin D alone. This is why calcium is a central part of rickets treatment in Nigeria, and why a child with rickets and a "normal" vitamin D level should not be dismissed.`,
        },
        {
          title: `Clinical features of rickets`,
          content: `Rickets usually appears between about 6 months and 3 years, when growth is fastest, or in adolescence. Features include:

- **Skull**: delayed closure of the anterior fontanelle, craniotabes (a "ping-pong ball" feel of the parietal or occipital bones in infants), frontal bossing.
- **Chest**: the "rachitic rosary" (swelling of the costochondral junctions), Harrison's sulcus (a groove at the diaphragmatic attachment), pigeon chest.
- **Limbs**: widening of the wrists and ankles from metaphyseal flaring, bowing of the legs (genu varum) in toddlers or knock knees (genu valgum) in older children, anterior tibial bowing, "windswept" deformity.
- **Spine and pelvis**: kyphosis, scoliosis and a contracted pelvis, which in girls can later cause obstructed labour.
- **Systemic**: delayed walking, hypotonia and a waddling gait, delayed dentition and enamel hypoplasia, short stature, irritability, and in infants hypocalcaemic seizures, tetany or laryngospasm, and dilated cardiomyopathy.

Physiological bowing of the legs is common up to about 2 years and physiological knock knees up to about 7 years. Features that suggest a pathological cause include asymmetry, severity beyond the normal range, short stature, progression, and the other signs above.`,
        },
        {
          title: `Clinical features of osteomalacia`,
          content: `Osteomalacia is often missed because its features are vague. Patients describe diffuse bone pain and tenderness, especially of the pelvis, ribs, spine and long bones, and proximal muscle weakness that produces a waddling gait and difficulty rising from a chair or climbing stairs. They are frequently labelled as having "body pains", fibromyalgia or depression.

Insufficiency fractures occur, particularly in the pubic rami, femoral neck and ribs. In a patient with a femoral neck fracture and a raised ALP, think of osteomalacia before fixation, because the bone will heal poorly until the mineral deficit is corrected. The muscle weakness responds dramatically to treatment.`,
        },
        {
          title: `Investigations in rickets and osteomalacia`,
          content: `**Biochemistry** typically shows low or normal calcium, low phosphate, raised ALP and raised PTH, with low 25(OH)D in vitamin D deficiency. A normal ALP for age makes active nutritional rickets very unlikely. A **low** ALP for age, usually with a normal or high phosphate, suggests hypophosphatasia.

**Radiographs** of the wrist and knee (the fastest-growing physes show the changes best) show:

- Widening of the growth plate.
- Cupping (concavity), splaying and fraying (loss of the sharp zone of provisional calcification) of the metaphysis.
- Generalised osteopenia with coarse trabeculae.
- Bowing deformities and, in severe cases, greenstick fractures.

In adults the characteristic sign is the **Looser zone** (pseudofracture): a narrow transverse band of lucency, often bilateral and symmetrical, running at right angles to the cortex, typically in the pubic rami, medial femoral neck, axillary border of the scapula, ribs and metatarsals. Biopsy, rarely needed, shows widened osteoid seams and delayed mineralisation on tetracycline labelling.`,
        },
        {
          title: `Treatment of nutritional rickets`,
          content: `The 2016 global consensus (Munns and colleagues) recommends daily oral vitamin D for a minimum of 12 weeks, with doses by age:

| Age | Daily vitamin D for at least 12 weeks | Single large dose alternative |
|---|---|---|
| Under 3 months | 2000 IU | Not recommended |
| 3–12 months | 2000 IU | 50,000 IU |
| Over 12 months to 12 years | 3000–6000 IU | 150,000 IU |
| Over 12 years | 6000 IU | 300,000 IU |

Treatment is followed by maintenance vitamin D (400 IU daily in infants, 600 IU daily thereafter). Calcium, about 500 mg daily of elemental calcium from diet or supplements, should be given with vitamin D in all cases. Where calcium deficiency is the main problem, as is frequent in Nigeria, the Thacher trial used about 1000 mg of elemental calcium daily, and many Nigerian clinicians give calcium with vitamin D for every child. Hypocalcaemic seizures or tetany require intravenous calcium gluconate under monitoring before oral therapy.

Monitor ALP, calcium and phosphate, and repeat the wrist or knee radiograph after about three months to confirm healing: a dense line of mineralisation appears at the metaphysis. In adult osteomalacia from vitamin D deficiency, a loading regimen of oral colecalciferol followed by maintenance, plus calcium, is used. A widely used UK regimen (National Osteoporosis Society guidance) gives a total of about 300,000 IU over 6–10 weeks, for example 50,000 IU once weekly for six weeks, followed by 800–2000 IU daily; regimens vary between guidelines. Check calcium about one month after loading, because vitamin D can unmask primary hyperparathyroidism. Osteomalacia due to malabsorption or liver disease may need much higher doses, and phosphate-wasting disorders need specialist treatment with phosphate and calcitriol or burosumab.`,
        },
        {
          title: `Orthopaedic management of rachitic deformity`,
          content: `Most bowing in young children with nutritional rickets improves substantially, sometimes completely, with medical treatment alone, because the growing bone remodels once mineralisation returns. The orthopaedic principles are:

1. Treat the metabolic disease first and confirm biochemical and radiological healing.
2. Observe for 6–12 months of growth after healing before deciding on surgery, unless the deformity is severe and fixed.
3. In children with significant residual deformity and open growth plates, **guided growth** (temporary hemiepiphysiodesis with small plates or staples on the convex side of the physis) corrects angular deformity gradually with minimal surgery.
4. In older children, adolescents or severe multiplanar deformity, **corrective osteotomy** is performed, fixed with plates, intramedullary devices or external fixators, with careful planning of the centre of rotation of angulation.
5. Continue vitamin D and calcium during and after surgery, because operating on unhealed rachitic bone risks poor fixation, non-union and recurrence.

In X-linked hypophosphataemia deformities recur frequently, so surgery is best timed with the metabolic disease well controlled and is often deferred until near skeletal maturity.`,
        },
      ],
    },
    {
      title: `Primary Hyperparathyroidism`,
      content: `Primary hyperparathyroidism (pHPT) is autonomous overproduction of PTH by one or more abnormal parathyroid glands. It is the commonest cause of hypercalcaemia in outpatients, whereas malignancy is the commonest cause in hospital inpatients; together they account for about 90% of hypercalcaemia. In countries with routine biochemical screening, most cases are now found incidentally and are mild. In many African series, including reports from Nigeria and South Africa, patients more often present late with overt bone disease, renal stones or very high calcium, as was the case in Europe and North America before automated calcium testing became routine.`,
      subsections: [
        {
          title: `Surgical anatomy and pathology`,
          content: `Most people have four parathyroid glands, each about 5 × 3 × 1 mm and 30–50 mg, yellow-brown, lying on the posterior surface of the thyroid. The **superior glands** arise from the fourth pharyngeal pouch, migrate little and are fairly constant in position, usually posterior to the upper thyroid pole near the cricothyroid junction and above the inferior thyroid artery. The **inferior glands** arise from the third pharyngeal pouch with the thymus, migrate further, and are more variable: usually near the lower thyroid pole but may lie in the thyrothymic ligament, the thymus, the anterior mediastinum, the carotid sheath or high in the neck. Supernumerary glands occur in a minority of people. Both glands are usually supplied by the inferior thyroid artery, which must be preserved at thyroidectomy.

| Pathology | Approximate frequency | Notes |
|---|---|---|
| Single adenoma | 80–85% | Suitable for focused (minimally invasive) surgery if localised |
| Multigland hyperplasia | 10–15% | Suspect in MEN 1, MEN 2A, familial disease, lithium use |
| Double adenoma | 2–5% | Reason to measure intraoperative PTH |
| Parathyroid carcinoma | Under 1% | Very high calcium, palpable neck mass, very high PTH; needs en bloc resection |`,
        },
        {
          title: `Clinical features`,
          content: `The classical mnemonic is **"bones, stones, abdominal groans and psychic moans"**, to which fatigue and polyuria should be added.

- **Bones**: bone pain, fractures, osteoporosis (especially at the cortical distal third of the radius), and in severe long-standing disease osteitis fibrosa cystica with brown tumours.
- **Stones**: renal calculi (calcium oxalate or phosphate), nephrocalcinosis, renal impairment.
- **Abdominal groans**: constipation, nausea, anorexia, peptic ulcer, acute pancreatitis.
- **Psychic moans**: depression, poor concentration, fatigue, confusion and, in crisis, coma.
- **Others**: polyuria and polydipsia (nephrogenic diabetes insipidus), hypertension, short QT interval, band keratopathy, gout and pseudogout.

**Brown tumours** are well-demarcated lytic lesions filled with fibrous tissue, haemorrhage (which gives the brown colour from haemosiderin) and osteoclast-like giant cells. They occur in the jaw, long bones, ribs and pelvis. Histologically they resemble giant cell tumour, so a lytic lesion with giant cells on biopsy should always prompt measurement of calcium and PTH. They usually regress after parathyroidectomy and rarely need excision.`,
        },
        {
          title: `Diagnosis`,
          content: `The diagnosis is biochemical: raised (corrected or ionised) calcium with a raised or inappropriately normal PTH. Phosphate is usually low or low normal. Then:

1. Measure 25(OH)D, because coexisting vitamin D deficiency is common and should be corrected cautiously.
2. Measure 24-hour urine calcium, or the calcium to creatinine clearance ratio, to exclude **familial hypocalciuric hypercalcaemia (FHH)**. FHH is a benign inherited CaSR disorder with mild hypercalcaemia, normal or slightly raised PTH and a clearance ratio usually below 0.01. Parathyroidectomy does not cure it and must be avoided.
3. Check renal function and image the kidneys (ultrasound) for stones and nephrocalcinosis.
4. Assess the skeleton: DXA where available, including the distal radius; radiographs of symptomatic areas.
5. Review drugs: thiazide diuretics and lithium can raise calcium.
6. Consider genetic testing or family screening in young patients (thresholds vary, commonly under about 30–40 years), with multigland disease, or with a family history (MEN 1, MEN 2A, hyperparathyroidism–jaw tumour syndrome).

Radiographic signs of advanced disease include subperiosteal bone resorption on the radial aspect of the middle phalanges of the index and middle fingers (pathognomonic), tuft resorption, the "salt and pepper" or "pepper-pot" skull, loss of the lamina dura around the teeth, and lytic brown tumours.`,
        },
        {
          title: `Indications for parathyroidectomy`,
          content: `Surgery is the only cure and is recommended for all symptomatic patients. For asymptomatic patients, the International Workshop guidelines (most recently the fifth workshop, 2022) recommend surgery when any of the following is present:

| Domain | Indication |
|---|---|
| Serum calcium | More than 0.25 mmol/L (1 mg/dL) above the upper limit of normal |
| Skeleton | T-score −2.5 or lower at the spine, hip or distal radius, or a vertebral fracture on imaging |
| Kidney | eGFR below 60 mL/min, renal stones or nephrocalcinosis on imaging, or 24-hour urinary calcium above about 250 mg (6.25 mmol) in women or 300 mg (7.5 mmol) in men |
| Age | Under 50 years |

Surgery is also reasonable in patients who cannot or will not attend long-term surveillance, which is the reality for many patients in resource-limited settings. Patients who do not have surgery are monitored with calcium, renal function and bone density, are kept well hydrated, avoid thiazides, and maintain normal calcium intake (restricting dietary calcium is not advised). Cinacalcet lowers calcium but does not improve bone density; bisphosphonates protect bone but do not lower calcium substantially in the long term.`,
        },
        {
          title: `Localisation and operation`,
          content: `Localisation studies do not make the diagnosis; they plan the operation once the biochemical diagnosis and the decision to operate have been made. Neck ultrasound (cheap, widely available, and also assesses the thyroid) and technetium-99m **sestamibi** scintigraphy, ideally with SPECT-CT, are the standard first-line studies; four-dimensional CT and choline PET are used when these disagree or are negative.

- **Focused parathyroidectomy**: when two concordant studies identify a single adenoma, the gland is removed through a small incision, with intraoperative PTH monitoring where available. A fall of more than 50% from the highest pre-excision value at 10 minutes predicts cure.
- **Bilateral neck exploration**: the traditional operation, still the standard when localisation is negative or discordant, in suspected multigland disease, and where intraoperative PTH is unavailable. All four glands are identified; the enlarged gland or glands are removed.
- **Multigland hyperplasia**: subtotal parathyroidectomy (removing three and a half glands, leaving a well-vascularised remnant of about 50 mg marked with a clip) or total parathyroidectomy with autotransplantation into the forearm or sternomastoid muscle; transcervical thymectomy is often added.
- **Parathyroid carcinoma**: en bloc resection including the ipsilateral thyroid lobe, avoiding capsular rupture, which causes local seeding.

In experienced hands, cure rates exceed 95%. Complications include recurrent laryngeal nerve injury, haematoma, persistent or recurrent disease, and hypocalcaemia, discussed below.`,
        },
      ],
    },
    {
      title: `Secondary and Tertiary Hyperparathyroidism and CKD-MBD`,
      content: `Secondary hyperparathyroidism is an appropriate parathyroid response to a chronically low calcium or high phosphate. The glands are normal at first but become hyperplastic with time. Causes include vitamin D deficiency, calcium deficiency, malabsorption and, most importantly for surgeons, chronic kidney disease. Tertiary hyperparathyroidism is the development of autonomous, hypercalcaemic hyperparathyroidism after long-standing secondary disease, classically after a successful renal transplant, when the hyperplastic glands no longer respond to normal calcium.`,
      subsections: [
        {
          title: `Pathophysiology of renal bone disease`,
          content: `As glomerular filtration falls, phosphate is retained. Osteocytes respond by producing FGF23, which promotes phosphaturia but also suppresses renal 1-alpha-hydroxylase, so calcitriol falls. Low calcitriol reduces calcium absorption, calcium falls, and both low calcium and high phosphate drive PTH upwards. The parathyroid glands enlarge and down-regulate their calcium-sensing and vitamin D receptors, becoming progressively resistant to suppression. Metabolic acidosis, uraemic toxins and, historically, aluminium from dialysate and phosphate binders add further damage.

KDIGO uses the term **chronic kidney disease–mineral and bone disorder (CKD-MBD)** for the whole syndrome, which includes three components: abnormal biochemistry (calcium, phosphate, PTH, vitamin D), abnormal bone (renal osteodystrophy) and vascular and soft tissue calcification. The calcification component matters because it contributes heavily to the very high cardiovascular mortality of dialysis patients.`,
        },
        {
          title: `Types of renal osteodystrophy`,
          content: `| Type | Turnover | Typical setting | Features |
|---|---|---|---|
| Osteitis fibrosa (hyperparathyroid bone disease) | High | Uncontrolled secondary HPT | Very high PTH and ALP, subperiosteal erosions, brown tumours, "rugger jersey" spine |
| Adynamic bone disease | Low | Oversuppression of PTH, diabetes, peritoneal dialysis, older patients | Low PTH, fractures, hypercalcaemia with calcium loads, vascular calcification |
| Osteomalacia | Low, with mineralisation defect | Historically aluminium toxicity; vitamin D deficiency | Bone pain, fractures, Looser zones |
| Mixed uraemic osteodystrophy | Variable | Combination of the above | Features of both |

The "rugger jersey" spine is the alternating bands of sclerosis at the vertebral end plates and lucency in the mid-body seen on lateral spine films.`,
        },
        {
          title: `Clinical features and medical management`,
          content: `Patients complain of bone pain, proximal muscle weakness, pruritus, fractures and tendon rupture, and may develop **calciphylaxis** (calcific uraemic arteriolopathy), a painful necrotising skin condition with livedo and ulceration, mainly on the thighs and abdomen, that carries high mortality. Children with CKD develop renal rickets and growth failure.

Medical management, coordinated by the nephrologist, follows the KDIGO 2017 update:

- Lower raised phosphate towards normal with dietary restriction, adequate dialysis and phosphate binders (calcium-based binders in limited doses, sevelamer or lanthanum where affordable).
- Correct vitamin D deficiency with colecalciferol and use active vitamin D analogues (calcitriol or alfacalcidol) for progressive PTH elevation, avoiding hypercalcaemia.
- Use calcimimetics (cinacalcet, etelcalcetide) to lower PTH in dialysis patients.
- Avoid oversuppression of PTH, which produces adynamic bone disease. KDIGO suggests keeping PTH in dialysis patients at roughly two to nine times the upper limit of normal for the assay.`,
        },
        {
          title: `Surgery for secondary and tertiary HPT`,
          content: `Parathyroidectomy is indicated in secondary hyperparathyroidism that fails medical management: persistently very high PTH with hypercalcaemia or hyperphosphataemia, intractable pruritus or bone pain, progressive bone disease, calciphylaxis, or when calcimimetics are unavailable or unaffordable, which is common in Nigeria. Because all four glands are hyperplastic, the options are subtotal parathyroidectomy, total parathyroidectomy with autotransplantation, or total parathyroidectomy alone (which risks permanent hypoparathyroidism and adynamic bone, and is generally avoided in potential transplant candidates).

In tertiary hyperparathyroidism after transplantation, hypercalcaemia often settles in the first year. Parathyroidectomy is offered for persistent hypercalcaemia beyond about 12 months, severe or symptomatic hypercalcaemia, or deterioration of graft function. These patients are particularly prone to severe hungry bone syndrome after surgery, and calcium and calcitriol must be planned in advance.`,
        },
        {
          title: `Comparing the three forms`,
          content: `| Feature | Primary | Secondary | Tertiary |
|---|---|---|---|
| Cause | Autonomous gland (adenoma usually) | Response to low calcium or high phosphate | Autonomy after long secondary stimulation |
| Serum calcium | High | Low or normal | High |
| Serum phosphate | Low | High in CKD; low in vitamin D deficiency | Variable |
| PTH | High or inappropriately normal | High | Very high |
| Glands | Usually one | All four, hyperplastic | All four, often nodular |
| Usual surgery | Removal of the abnormal gland | Subtotal or total with autotransplant | Subtotal or total with autotransplant |`,
        },
      ],
    },
    {
      title: `Hypercalcaemic Crisis and Post-Parathyroidectomy Hypocalcaemia`,
      content: `Both disorders of calcium can kill. Severe hypercalcaemia causes dehydration, renal failure, arrhythmia and coma; severe hypocalcaemia causes tetany, laryngospasm, seizures and cardiac arrhythmia. Surgeons managing parathyroid, thyroid and cancer patients must be confident with both.`,
      subsections: [
        {
          title: `Recognising hypercalcaemic crisis`,
          content: `Symptoms appear as calcium rises above about 3.0 mmol/L and are usually severe above 3.5 mmol/L, although the rate of rise matters as much as the level. The patient is dehydrated (hypercalcaemia causes nephrogenic diabetes insipidus and vomiting), confused or drowsy, constipated, with abdominal pain and sometimes pancreatitis, and may show a short QT interval, bradycardia or arrhythmia on the ECG.

The commonest causes are malignancy (through PTH-related peptide, bone metastases, myeloma, or calcitriol-producing lymphoma) and primary hyperparathyroidism; less common causes include sarcoidosis and tuberculosis, vitamin D toxicity, thiazides, immobilisation and thyrotoxicosis. PTH separates them: suppressed in malignancy and granulomatous disease, raised in pHPT.`,
        },
        {
          title: `Emergency management of hypercalcaemia`,
          content: `1. Resuscitate with intravenous 0.9% sodium chloride, typically 3–6 litres in the first 24 hours as cardiac and renal function allow, aiming for a urine output of about 100–150 mL per hour. Monitor fluid balance closely in the elderly and in heart or kidney failure.
2. Stop drugs that raise calcium or impair its excretion (thiazides, lithium, calcium and vitamin D supplements) and nephrotoxins.
3. Give an intravenous bisphosphonate once rehydration is under way: zoledronic acid 4 mg IV over at least 15 minutes, or pamidronate 30–90 mg IV by slow infusion, adjusted for renal function. The effect begins after 2–4 days and lasts weeks.
4. For a rapid but temporary fall while the bisphosphonate takes effect, give calcitonin 4 IU/kg subcutaneously or intramuscularly every 12 hours; tachyphylaxis develops within about 48 hours.
5. Consider denosumab for hypercalcaemia that is refractory to bisphosphonates or when renal function precludes them, glucocorticoids for granulomatous disease, lymphoma or vitamin D toxicity, and haemodialysis for life-threatening hypercalcaemia with renal failure.
6. Loop diuretics are used only to manage fluid overload after full rehydration, not as primary treatment.
7. Treat the cause: urgent parathyroidectomy for parathyroid crisis once the patient is stabilised; oncological treatment for malignancy.`,
        },
        {
          title: `Hypocalcaemia after neck surgery`,
          content: `Hypocalcaemia after parathyroidectomy has three causes:

- **Temporary suppression** of the remaining normal glands, which have been switched off by the adenoma; this is usually mild and resolves within days.
- **Hypoparathyroidism** from removal or devascularisation of the remaining parathyroid tissue, also a risk after total thyroidectomy.
- **Hungry bone syndrome**: after removal of a long-standing hyperfunctioning gland, the demineralised skeleton avidly takes up calcium, phosphate and magnesium. It causes profound and prolonged hypocalcaemia with low phosphate and low magnesium despite normal or high PTH. Risk factors are large adenomas, high preoperative ALP and PTH, radiological bone disease (brown tumours, osteitis fibrosa), older age, vitamin D deficiency and secondary or tertiary disease. It can last weeks to months.

Symptoms include perioral and fingertip tingling, muscle cramps, carpopedal spasm, **Trousseau's sign** (carpal spasm when a blood pressure cuff is inflated above systolic pressure for up to three minutes), **Chvostek's sign** (twitching of the facial muscles on tapping the facial nerve in front of the ear, which is present in some normal people), laryngospasm, seizures, and a prolonged QT interval.`,
        },
        {
          title: `Treating acute hypocalcaemia`,
          content: `- **Severe or symptomatic hypocalcaemia** (tetany, seizures, laryngospasm, arrhythmia, or corrected calcium below about 1.9 mmol/L): give 10–20 mL of 10% calcium gluconate in 50–100 mL of 5% glucose or 0.9% saline intravenously over about 10 minutes with ECG monitoring, then a continuous infusion of calcium gluconate, adjusting to calcium measured every 4–6 hours. Avoid extravasation, which causes tissue necrosis, and do not give calcium in the same line as bicarbonate or phosphate.
- **Correct magnesium**: hypomagnesaemia impairs PTH secretion and action, and calcium will not stay up until magnesium is replaced.
- **Start oral calcium and active vitamin D early**: oral calcium carbonate several grams a day in divided doses plus calcitriol (often 0.5–2 micrograms daily, titrated) or alfacalcidol. Plain colecalciferol is too slow and needs renal activation, so it does not treat hypoparathyroidism acutely.
- **Prevention in high-risk patients**: correct vitamin D deficiency before surgery, and in patients with severe bone disease or secondary hyperparathyroidism start calcitriol a few days before the operation and calcium immediately after it.

Monitoring is guided by risk: calcium on the evening of surgery and the next morning after a focused parathyroidectomy; more frequent measurement, often for days, after bilateral surgery, total thyroidectomy, or when hungry bone syndrome is anticipated.`,
        },
      ],
    },
    {
      title: `Paget's Disease of Bone`,
      content: `Paget's disease of bone (osteitis deformans) is a focal disorder of bone remodelling in which overactive, abnormal osteoclasts resorb bone excessively, followed by disorganised compensatory formation of woven bone. The result is bone that is enlarged, deformed, vascular and mechanically weak. It may affect one bone (monostotic) or several (polyostotic), but it does not spread from bone to bone after diagnosis.`,
      subsections: [
        {
          title: `Epidemiology and cause`,
          content: `Paget's disease is a disease of older adults, rare before 40 and increasingly common thereafter, and slightly more common in men. It is most prevalent in people of British descent and in populations that emigrated from Britain to Australia, New Zealand and North America, and it is uncommon in Africa, Asia and Scandinavia. Its prevalence and severity have fallen in the UK over recent decades. Reported cases among black Africans are few, so in a Nigerian clinic the diagnosis is made only after more common causes of sclerotic or lytic bone lesions and raised ALP, such as metastatic prostate cancer, have been excluded.

The cause is a combination of genetic predisposition and environmental factors. Mutations in the **SQSTM1** gene, which encodes the protein sequestosome 1 (p62) involved in osteoclast signalling, are found in a substantial proportion of familial cases. A slow viral infection of osteoclasts (paramyxoviruses) has been proposed but remains unproven.`,
        },
        {
          title: `Phases and pathology`,
          content: `Three overlapping phases are described:

1. A lytic phase of intense osteoclastic resorption, with large osteoclasts containing many nuclei.
2. A mixed phase in which osteoblasts lay down disorganised woven bone.
3. A sclerotic (burnt-out) phase of dense, thickened but weak bone with a characteristic **mosaic pattern** of irregular cement lines.

The affected bone is highly vascular. Commonly affected sites are the pelvis, lumbar spine, femur, skull, tibia and thoracic spine; the small bones of the hands and feet are rarely involved.`,
        },
        {
          title: `Clinical features and complications`,
          content: `Most patients are asymptomatic and are discovered because of a raised ALP or an incidental radiograph. Symptomatic patients have:

- **Bone pain**, deep and aching, often worse at night and at rest, over the affected bone.
- **Deformity**: anterolateral bowing of the femur, anterior bowing of the tibia ("sabre tibia"), enlargement of the skull with frontal bossing, kyphosis.
- **Warmth** over affected bone from increased vascularity.
- **Secondary osteoarthritis** of the hip and knee because of altered joint mechanics.
- **Fractures**: transverse "chalk-stick" fractures of long bones and fissure fractures on the convex surface.
- **Neurological complications**: deafness (cochlear involvement or ossicular compression, in up to a third of patients with skull disease), cranial nerve palsies, basilar invagination, spinal stenosis and cord compression.
- **High-output cardiac failure**, rarely, when disease is extensive.
- **Hypercalcaemia** when a patient with active disease is immobilised, for example after a fracture.
- **Sarcomatous change** (Paget's sarcoma, usually osteosarcoma) in less than 1%, presenting as new, severe, unremitting pain or swelling in a pagetic bone. Prognosis is poor.`,
        },
        {
          title: `Investigations`,
          content: `- **Biochemistry**: markedly raised ALP with normal calcium and phosphate. The ALP reflects the extent and activity of disease and is used to monitor treatment. In monostotic disease ALP may be normal; a bone-specific ALP or a marker of resorption may help.
- **Radiographs**: in the lytic phase, a "flame-shaped" or "blade of grass" leading edge of lysis advancing along a long bone, and osteoporosis circumscripta in the skull; later, cortical thickening, coarse trabeculae, bone enlargement and bowing; in the skull, the "cotton wool" appearance; in the spine, the "picture frame" vertebra; in the pelvis, thickening of the iliopectineal line.
- **Isotope bone scan**: intense uptake shows the full extent of disease at diagnosis.
- **Biopsy**: needed only when the diagnosis is uncertain or sarcoma is suspected.

The main differential diagnosis is sclerotic metastasis, particularly from the prostate in men and the breast in women. Pagetic bone is enlarged and its trabeculae are coarse; metastatic bone is not enlarged. When in doubt, measure prostate-specific antigen and obtain a biopsy.`,
        },
        {
          title: `Treatment and surgery in Paget's disease`,
          content: `The 2019 Paget's Association clinical guideline (Ralston and colleagues) recommends treatment mainly for **bone pain** caused by active disease. Treating asymptomatic patients solely to normalise ALP or to "prevent" complications has not been shown to improve outcomes.

- **Zoledronic acid 5 mg** as a single intravenous infusion is the treatment of choice, producing long remissions; oral risedronate or alendronate are alternatives where infusion is unavailable. Ensure adequate calcium and vitamin D first, because hypocalcaemia can follow.
- Analgesics and NSAIDs control pain from secondary arthritis.
- Hearing aids for deafness.

**Surgical principles**:

1. Give bisphosphonate treatment before elective surgery on pagetic bone where possible, to reduce bone vascularity and blood loss.
2. Expect heavy bleeding and have blood available.
3. Bone is hard, sclerotic and bowed, so intramedullary nailing may require a corrective osteotomy, reaming may be difficult, and plates with long screws may be used where nails cannot be passed.
4. Total hip and knee replacements give good pain relief; heterotopic ossification is more frequent.
5. Fractures heal, though sometimes slowly, and non-union occurs particularly in the femur.
6. Decompressive surgery is needed for cord compression that does not respond rapidly to medical therapy.
7. Paget's sarcoma is treated as for other high-grade sarcomas, with poor results.`,
        },
      ],
    },
    {
      title: `Other Metabolic Bone Disorders the Surgeon Meets`,
      content: `Several less common conditions present to surgeons with fractures, deformity or abnormal biochemistry. They should be recognised, because the wrong operation or a missed diagnosis can cause lasting harm.`,
      subsections: [
        {
          title: `Renal and drug-induced phosphate wasting`,
          content: `**X-linked hypophosphataemia (XLH)**, caused by mutations in the PHEX gene, leads to high FGF23, renal phosphate wasting and low calcitriol. Children develop rickets that does not respond to nutritional vitamin D, with bowing, short stature and dental abscesses; adults develop enthesopathy, osteoarthritis and pseudofractures. Biochemistry shows low phosphate, normal calcium, raised ALP and normal or only mildly raised PTH. Treatment is with oral phosphate and calcitriol or with burosumab, an anti-FGF23 antibody, under specialist care.

**Tumour-induced osteomalacia** produces the same biochemistry in an adult, caused by a small, often hidden, phosphaturic mesenchymal tumour that secretes FGF23. Localisation can be difficult; complete excision cures the patient.

**Tenofovir disoproxil**, widely used in HIV and hepatitis B treatment in Nigeria, can cause proximal tubular dysfunction (Fanconi syndrome) with phosphate wasting and osteomalacia. An adult on antiretroviral therapy with bone pain, low phosphate and glycosuria should prompt review of the regimen.`,
        },
        {
          title: `Scurvy, hypophosphatasia and osteopetrosis`,
          content: `- **Scurvy** (vitamin C deficiency) impairs collagen synthesis. In children it causes painful limbs with pseudoparalysis, subperiosteal haemorrhage, gum bleeding and characteristic radiographic signs (Frankel's line, Wimberger's ring, the Trümmerfeld zone). It still occurs in children with very restricted diets, including some with autism or neurological disability.
- **Hypophosphatasia** is a genetic deficiency of tissue-nonspecific alkaline phosphatase. The key clue is a **low** ALP in a patient with rickets, osteomalacia, premature loss of teeth or recurrent metatarsal stress fractures. Bisphosphonates are contraindicated; enzyme replacement (asfotase alfa) exists for severe disease.
- **Osteopetrosis** (marble bone disease) results from failure of osteoclast function, producing dense but brittle bones, fractures that are difficult to fix, osteomyelitis of the jaw, and in severe infantile forms bone marrow failure and cranial nerve compression.`,
        },
        {
          title: `Hyperthyroidism, glucocorticoids and immobilisation`,
          content: `Thyrotoxicosis increases bone turnover and can cause osteoporosis and mild hypercalcaemia; excessive thyroxine replacement after thyroidectomy does the same. Glucocorticoids, whether from Cushing's syndrome or treatment, suppress bone formation and cause vertebral and rib fractures and avascular necrosis of the femoral head. Prolonged immobilisation, for example after spinal cord injury or major trauma, causes rapid bone loss and sometimes hypercalcaemia, particularly in adolescents and in patients with Paget's disease.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Metabolic bone disease presents differently, and must be managed differently, at the extremes of age and in pregnancy.`,
      subsections: [
        {
          title: `Children`,
          content: `In children, nutritional rickets is the dominant metabolic bone disease in Nigeria, and both vitamin D and calcium deficiency contribute. Preterm infants are at risk of **metabolic bone disease of prematurity** (osteopenia of prematurity), because most fetal mineral accrual happens in the third trimester; it presents with fractures during handling and a raised ALP and is prevented with mineral-enriched feeds. Children with cerebral palsy, Duchenne muscular dystrophy, chronic glucocorticoid use, sickle cell disease, malabsorption or chronic kidney disease develop low bone density and fractures.

Always consider **non-accidental injury** in an infant with unexplained fractures. Rickets and osteogenesis imperfecta are part of the differential diagnosis, but they do not explain fractures with the classic patterns of abuse (metaphyseal corner fractures, posterior rib fractures) when biochemistry and bone density are normal. By International Society for Clinical Densitometry criteria, osteoporosis in a child is diagnosed either by one or more low-trauma vertebral compression fractures, or by a Z-score of −2.0 or lower together with a clinically significant fracture history; T-scores are never used.`,
        },
        {
          title: `Older adults`,
          content: `Older adults often have several bone diseases at once: osteoporosis, vitamin D deficiency osteomalacia from being housebound, and sarcopenia. Falls are the immediate cause of most fractures, so falls prevention is as important as bone medication. Kidney function limits drug choice (bisphosphonates are avoided below an eGFR of about 30–35 mL/min, whereas denosumab can be used with care, watching for hypocalcaemia). Polypharmacy, swallowing difficulty and cognitive impairment complicate oral bisphosphonate regimens, which is why a once-yearly zoledronic acid infusion is often the practical choice after hip fracture.`,
        },
        {
          title: `Pregnancy and lactation`,
          content: `Pregnancy and breastfeeding transfer large amounts of calcium to the fetus and infant. Maternal adaptations (increased calcium absorption in pregnancy and bone resorption during lactation) usually protect the mother, and the bone lost during lactation is regained after weaning. Rarely, **pregnancy- and lactation-associated osteoporosis** presents with vertebral fractures in late pregnancy or soon after delivery. Transient osteoporosis of the hip causes hip pain in the third trimester and may progress to femoral neck fracture.

Maternal vitamin D deficiency predisposes to neonatal hypocalcaemia and to infantile rickets, especially in exclusively breastfed infants. Primary hyperparathyroidism in pregnancy causes maternal complications and neonatal hypocalcaemia (from suppression of the fetal parathyroid glands); when surgery is needed, it is best performed in the second trimester. Bisphosphonates are avoided in women who may become pregnant because they cross the placenta and persist in the skeleton for years.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals have no DXA scanner, limited access to PTH and 25(OH)D assays, no sestamibi imaging, and patients who pay out of pocket. Good care is still possible if investigations are chosen thoughtfully and treatment is prioritised by benefit and cost.`,
      subsections: [
        {
          title: `Diagnosis with limited resources`,
          content: `- **A fragility fracture is a diagnosis.** A hip or vertebral fracture after a fall from standing height justifies osteoporosis treatment without DXA.
- **Calcium, phosphate, ALP, albumin and creatinine** are cheap and available in almost every laboratory. Together they distinguish osteoporosis (normal), osteomalacia and rickets (low phosphate, high ALP), hyperparathyroidism (high calcium, low phosphate) and Paget's disease (very high ALP alone) in most cases.
- **Plain radiographs** show rickets, Looser zones, subperiosteal resorption, brown tumours, Paget's disease and vertebral fractures; a lateral spine film is an inexpensive screen for silent vertebral fractures.
- **A therapeutic trial** of calcium and vitamin D in a child with clinical and radiological rickets is both diagnostic and therapeutic; failure to heal should prompt referral for hypophosphataemic or other rare rickets.
- **FRAX without density** can still estimate fracture risk where a model is applicable.
- **Neck ultrasound** by an experienced operator can localise many parathyroid adenomas; where no localisation is available, bilateral neck exploration by an experienced surgeon remains a highly successful operation.`,
        },
        {
          title: `Treatment priorities and safety`,
          content: `- Generic alendronate and calcium with vitamin D are relatively cheap and should be the default for osteoporosis; anabolic drugs are rarely affordable.
- Counsel carefully about how to take oral bisphosphonates, because incorrect use wastes the drug and causes oesophagitis.
- Teach families about dietary calcium sources that are locally available and affordable; in children, preventing calcium-deficiency rickets with diet is cheaper and more effective than surgery later.
- Avoid operating on an unhealed rachitic limb; it is a common and avoidable cause of failed corrective surgery.
- Plan calcium monitoring before parathyroidectomy: ensure a laboratory can return calcium results in time, stock calcium gluconate and oral calcium on the ward, and obtain calcitriol in advance for patients at risk of hungry bone syndrome.
- Where calcimimetics are unaffordable, parathyroidectomy may be the most cost-effective treatment of severe secondary hyperparathyroidism in dialysis patients.
- Build simple fracture liaison pathways: a sticker in the notes, a discharge checklist, and a referral to an endocrine or orthogeriatric clinic.`,
        },
        {
          title: `Prognosis`,
          content: `Prognosis depends on the disease. Untreated osteoporosis leads to recurrent fractures, and hip fracture carries substantial one-year mortality; treatment reduces vertebral fractures by roughly half to two-thirds and hip fractures by up to about 40% in trials. Nutritional rickets heals with medical treatment and most deformities in young children resolve, although severe untreated disease leaves permanent deformity, short stature and, in girls, pelvic contraction. Primary hyperparathyroidism is cured by surgery in more than 95% of patients, with improvement in bone density and fewer stones; established brown tumours usually regress. Renal bone disease tracks kidney function and improves after successful transplantation. Paget's disease responds well to bisphosphonates, but deformity and deafness, once established, do not reverse.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Metabolic bone diseases affect the whole skeleton; the fault lies in bone mass (osteoporosis), mineralisation (rickets and osteomalacia), PTH excess (hyperparathyroidism) or remodelling (Paget's disease).`,
    `Osteoporosis has normal serum calcium, phosphate, ALP and PTH; abnormal results mean another or an additional disease.`,
    `The WHO defines osteoporosis as a DXA T-score of −2.5 or lower; a hip or vertebral fragility fracture justifies treatment without DXA.`,
    `A fragility fracture roughly doubles the risk of the next, so every such patient needs bone protection and falls assessment before discharge.`,
    `Oral bisphosphonates are first-line treatment; correct vitamin D before zoledronic acid or denosumab, and never stop denosumab without follow-on therapy.`,
    `Rickets is defective mineralisation of the growing skeleton; osteomalacia is the adult form, with bone pain, proximal weakness and Looser zones.`,
    `In Nigeria, calcium deficiency is a major cause of childhood rickets, so calcium belongs in treatment even when vitamin D is normal.`,
    `Primary hyperparathyroidism shows high calcium with a raised or inappropriately normal PTH and low phosphate; exclude familial hypocalciuric hypercalcaemia with urinary calcium.`,
    `Localisation studies plan parathyroid surgery; they do not make the diagnosis, and a negative scan does not stop a bilateral exploration.`,
    `Hungry bone syndrome causes severe prolonged hypocalcaemia after removing a long-standing overactive parathyroid; anticipate it in patients with bone disease.`,
    `Hypercalcaemic crisis is treated with intravenous saline first, then an intravenous bisphosphonate, with calcitonin for a rapid temporary effect.`,
    `Paget's disease gives a very high ALP with normal calcium and phosphate, enlarged bowed bones and a small risk of sarcoma; zoledronic acid treats bone pain.`,
  ],

  examTips: [
    `Learn the biochemical patterns table thoroughly: data-interpretation questions on calcium, phosphate, ALP and PTH appear in almost every final MBBS and Part I examination.`,
    `When asked to define osteoporosis, give both the conceptual definition (low mass and microarchitectural deterioration causing fragility) and the WHO T-score criterion.`,
    `For rickets, describe signs systematically from head to toe (craniotabes, frontal bossing, rosary, Harrison's sulcus, wrist widening, bowing) and give the radiological triad of widened physis, cupping and fraying.`,
    `In a hyperparathyroidism question, state that the diagnosis is biochemical and that imaging is for localisation only; mention FHH as the condition to exclude before surgery.`,
    `List the indications for parathyroidectomy in asymptomatic patients as calcium, skeleton, kidney and age; it is a neat four-part answer examiners like.`,
    `Distinguish primary, secondary and tertiary hyperparathyroidism by calcium, phosphate and gland pathology in a comparison table.`,
    `For Paget's disease, mention sarcoma as the complication signalled by new, severe pain, and sclerotic metastasis as the main differential diagnosis.`,
  ],

  clinicalPearls: [
    `A lytic bone lesion with giant cells on biopsy may be a brown tumour; always check calcium and PTH before treating it as a giant cell tumour or sarcoma.`,
    `A normal PTH in the presence of hypercalcaemia is abnormal: it is inappropriately unsuppressed and points to primary hyperparathyroidism.`,
    `A low ALP in a child with rickets-like features suggests hypophosphatasia, and bisphosphonates must then be avoided.`,
    `An older patient with a fractured neck of femur and a raised ALP may have osteomalacia; correct the deficit or the fracture may heal poorly.`,
    `Thigh pain in a patient on long-term bisphosphonates is a warning of an impending atypical femoral fracture; image both femurs.`,
    `In a dialysis patient, a very low PTH is not good news: it suggests adynamic bone disease and a high risk of fractures and vascular calcification.`,
    `After parathyroidectomy, a falling calcium with a low phosphate and low magnesium despite a normal PTH is hungry bone syndrome, not hypoparathyroidism.`,
    `Physiological genu varum resolves by about age 2 years; bowing that is asymmetrical, progressive or accompanied by short stature or wrist widening needs investigation for rickets.`,
  ],

  commonMistakes: [
    `Fixing a fragility fracture and discharging the patient without any assessment or treatment of bone health.`,
    `Labelling a vertebral collapse as osteoporotic without excluding myeloma or metastasis when there are atypical features.`,
    `Using T-scores to diagnose osteoporosis in children and young adults, in whom Z-scores must be used.`,
    `Performing corrective osteotomy on rachitic limbs before the metabolic disease has been treated and healing confirmed.`,
    `Treating rickets in Nigerian children with vitamin D alone and ignoring dietary calcium deficiency.`,
    `Operating on familial hypocalciuric hypercalcaemia because urinary calcium was not measured.`,
    `Ordering a sestamibi scan to diagnose hyperparathyroidism, or abandoning surgery because the scan is negative.`,
    `Using furosemide before rehydration in hypercalcaemia, which worsens dehydration and renal failure.`,
    `Treating post-parathyroidectomy hypocalcaemia with plain colecalciferol instead of calcitriol, or failing to correct magnesium.`,
    `Stopping denosumab abruptly, which can provoke multiple rebound vertebral fractures.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Blom A, Warwick D, Whitehouse M, editors. Apley and Solomon's System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.`,
    `World Health Organization. Assessment of fracture risk and its application to screening for postmenopausal osteoporosis. WHO Technical Report Series 843. Geneva: WHO; 1994.`,
    `Compston JE, McClung MR, Leslie WD. Osteoporosis. Lancet. 2019;393(10169):364–376.`,
    `Kanis JA, Cooper C, Rizzoli R, Reginster JY. European guidance for the diagnosis and management of osteoporosis in postmenopausal women. Osteoporos Int. 2019;30(1):3–44.`,
    `Johnell O, Kanis JA. An estimate of the worldwide prevalence and disability associated with osteoporotic fractures. Osteoporos Int. 2006;17(12):1726–1733.`,
    `Munns CF, Shaw N, Kiely M, et al. Global consensus recommendations on prevention and management of nutritional rickets. J Clin Endocrinol Metab. 2016;101(2):394–415.`,
    `Thacher TD, Fischer PR, Pettifor JM, et al. A comparison of calcium, vitamin D, or both for nutritional rickets in Nigerian children. N Engl J Med. 1999;341(8):563–568.`,
    `Bilezikian JP, Khan AA, Silverberg SJ, et al. Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. J Bone Miner Res. 2022;37(11):2293–2314.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) CKD-MBD Update Work Group. KDIGO 2017 clinical practice guideline update for the diagnosis, evaluation, prevention, and treatment of chronic kidney disease–mineral and bone disorder (CKD-MBD). Kidney Int Suppl. 2017;7(1):1–59.`,
    `Ralston SH, Corral-Gudino L, Cooper C, et al. Diagnosis and management of Paget's disease of bone in adults: a clinical guideline. J Bone Miner Res. 2019;34(4):579–604.`,
    `Black DM, Rosen CJ. Postmenopausal osteoporosis. N Engl J Med. 2016;374(3):254–262.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old woman has recurrent renal stones and constipation. Corrected calcium is 2.85 mmol/L, phosphate 0.70 mmol/L, PTH at the upper limit of the reference range, creatinine normal, and 24-hour urinary calcium high. What is the most likely diagnosis?`,
      options: [
        `Primary hyperparathyroidism`,
        `Familial hypocalciuric hypercalcaemia`,
        `Hypercalcaemia of malignancy`,
        `Secondary hyperparathyroidism`,
        `Vitamin D intoxication`,
      ],
      correctAnswer: 0,
      explanation: `High calcium with a PTH that is not suppressed is inappropriate and indicates primary hyperparathyroidism; the low phosphate and stones fit. A high urinary calcium argues strongly against familial hypocalciuric hypercalcaemia, which has a very low calcium to creatinine clearance ratio. Malignancy and vitamin D intoxication both suppress PTH. Secondary hyperparathyroidism is a response to low or normal calcium, not hypercalcaemia, so it cannot explain a raised serum calcium with a normal kidney.`,
    },
    {
      id: 'q2',
      question: `A 2-year-old boy from a rural community in northern Nigeria has bowed legs, widened wrists and a rachitic rosary. He eats mainly maize-based meals with almost no milk. ALP is high, calcium low-normal, phosphate low and 25-hydroxyvitamin D is 45 nmol/L. Which treatment is most appropriate?`,
      options: [
        `Vitamin D alone at high dose for 12 weeks`,
        `Referral for immediate corrective osteotomy`,
        `Oral calcium with vitamin D, and dietary calcium advice`,
        `Oral phosphate with calcitriol`,
        `Observation, because the bowing is physiological`,
      ],
      correctAnswer: 2,
      explanation: `The child has clinical rickets with a very low calcium diet and only modestly low vitamin D, the classic picture of calcium-deficiency rickets described in Nigeria. The Thacher trial showed calcium, with or without vitamin D, heals it better than vitamin D alone, so vitamin D monotherapy is inadequate. Osteotomy is premature before medical healing. Phosphate with calcitriol is for hypophosphataemic rickets. Wrist widening and a rosary exclude physiological bowing.`,
    },
    {
      id: 'q3',
      question: `A 72-year-old woman sustains an intertrochanteric femoral fracture after tripping at home. It is fixed with a cephalomedullary nail. Calcium, phosphate, ALP and renal function are normal. No DXA scanner is available. What is the best plan for her bone health?`,
      options: [
        `No treatment until DXA confirms osteoporosis`,
        `Calcium alone, as her biochemistry is normal`,
        `Hormone replacement therapy for five years`,
        `Teriparatide for 24 months as first-line therapy`,
        `Vitamin D and calcium, then an antiresorptive such as zoledronic acid or alendronate, with falls assessment`,
      ],
      correctAnswer: 4,
      explanation: `A hip fragility fracture establishes the clinical diagnosis of osteoporosis, so treatment should not wait for DXA. Vitamin D repletion followed by a bisphosphonate is the standard, affordable approach, and falls prevention addresses the immediate cause. Calcium alone does not prevent fractures adequately. HRT is not appropriate first-line therapy at 72 because of cardiovascular and thrombotic risks. Teriparatide is reserved for severe disease and is costly, so it is not the usual first-line choice.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old man presents with a painful swelling of the mandible. Radiograph shows a well-defined lytic lesion; biopsy shows haemosiderin and multinucleated giant cells. He also reports polyuria and depression. What is the most important next investigation?`,
      options: [
        `CT of the chest for metastases`,
        `Serum calcium and parathyroid hormone`,
        `Serum protein electrophoresis`,
        `Isotope bone scan`,
        `Repeat biopsy for cytogenetic analysis`,
      ],
      correctAnswer: 1,
      explanation: `A lytic jaw lesion with giant cells and haemosiderin in a patient with polyuria and depression strongly suggests a brown tumour of hyperparathyroidism. Brown tumours mimic giant cell tumours histologically, so calcium and PTH must be measured before any radical treatment. Chest CT, protein electrophoresis and a bone scan address metastasis and myeloma, which do not fit the histology. Repeat biopsy delays the simple blood test that makes the diagnosis and could lead to unnecessary resection.`,
    },
    {
      id: 'q5',
      question: `A 68-year-old man has deep pain in the right tibia, which is warm and anteriorly bowed. ALP is 820 U/L (normal up to 130), gamma-glutamyl transferase normal, calcium and phosphate normal. Radiograph shows a thickened cortex and coarse trabeculae with an enlarged bone. Which treatment is most appropriate?`,
      options: [
        `Calcitonin injections for six months`,
        `Wide excision of the tibia as for sarcoma`,
        `Oral phosphate supplements`,
        `A single intravenous infusion of zoledronic acid 5 mg after ensuring adequate vitamin D`,
        `Long-term oral prednisolone`,
      ],
      correctAnswer: 3,
      explanation: `An enlarged, bowed, warm tibia with very high bone ALP and normal calcium and phosphate is Paget's disease. Bone pain from active disease is the main indication for treatment, and a single 5 mg zoledronic acid infusion is the treatment of choice, after correcting vitamin D to avoid hypocalcaemia. Calcitonin is weaker and largely obsolete. Excision is for sarcoma, suggested by new unremitting pain or a mass, not present here. Phosphate and prednisolone have no role.`,
    },
    {
      id: 'q6',
      question: `On the second day after removal of a 4 cm parathyroid adenoma in a woman with brown tumours and very high preoperative ALP, she develops perioral tingling and carpopedal spasm. Calcium is 1.75 mmol/L, phosphate low, magnesium low, PTH normal. What is the most likely cause?`,
      options: [
        `Hungry bone syndrome`,
        `Permanent hypoparathyroidism from devascularisation`,
        `Persistent hyperparathyroidism`,
        `Hyperventilation from anxiety`,
        `Laboratory error from haemolysis`,
      ],
      correctAnswer: 0,
      explanation: `Severe hypocalcaemia with low phosphate and magnesium and a normal PTH after removing a large adenoma in a patient with radiological bone disease is hungry bone syndrome: the demineralised skeleton takes up mineral avidly. Hypoparathyroidism would give a low PTH and usually a high phosphate. Persistent hyperparathyroidism causes hypercalcaemia, not tetany. Hyperventilation lowers ionised calcium but does not explain a total calcium of 1.75 mmol/L with low phosphate. Haemolysis tends to raise potassium and phosphate.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old woman with breast cancer is brought in confused and vomiting. Corrected calcium is 3.8 mmol/L, she is clinically dehydrated and creatinine is mildly raised. What is the first step in management?`,
      options: [
        `Intravenous furosemide`,
        `Intravenous zoledronic acid as a bolus before fluids`,
        `Oral prednisolone`,
        `Intravenous 0.9% sodium chloride with careful fluid balance`,
        `Urgent neck exploration`,
      ],
      correctAnswer: 3,
      explanation: `Rehydration with intravenous saline is the first step in hypercalcaemic crisis because hypercalcaemia causes dehydration, which reduces renal calcium excretion. A bisphosphonate follows once rehydration is under way, infused over at least 15 minutes and adjusted for renal function, not given as a bolus. Furosemide before rehydration worsens dehydration. Steroids are for granulomatous disease, lymphoma or vitamin D toxicity. Neck exploration is irrelevant here because malignancy, with suppressed PTH, is the likely cause.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old woman is found incidentally to have corrected calcium 2.72 mmol/L and PTH slightly raised. Twenty-four-hour urinary calcium is very low, and the calcium to creatinine clearance ratio is 0.005. Her brother has a similar result. What is the most appropriate next step?`,
      options: [
        `Bilateral neck exploration`,
        `Reassurance and consideration of genetic testing for a calcium-sensing receptor mutation`,
        `Sestamibi scan to localise an adenoma`,
        `Start cinacalcet`,
        `Start alendronic acid`,
      ],
      correctAnswer: 1,
      explanation: `Mild hypercalcaemia with a normal or slightly raised PTH, a clearance ratio below 0.01 and a similar family result indicates familial hypocalciuric hypercalcaemia, a benign inherited CaSR disorder. Parathyroidectomy does not cure it and is avoided, so neck exploration and localisation are inappropriate. Cinacalcet is not usually needed in uncomplicated FHH. Alendronate addresses osteoporosis, which has not been shown. Reassurance with genetic confirmation is correct.`,
    },
    {
      id: 'q9',
      question: `A 38-year-old woman on haemodialysis for 8 years has bone pain and intractable itching. Calcium is 2.65 mmol/L, phosphate 2.4 mmol/L and PTH more than 15 times the upper limit of normal despite cinacalcet and calcitriol. Hand radiographs show subperiosteal resorption. What is the best management?`,
      options: [
        `Increase calcium-based phosphate binders`,
        `Total thyroidectomy`,
        `Excision of a single parathyroid gland`,
        `Stop all vitamin D therapy and observe`,
        `Subtotal parathyroidectomy or total parathyroidectomy with autotransplantation`,
      ],
      correctAnswer: 4,
      explanation: `Severe secondary hyperparathyroidism refractory to calcimimetic and vitamin D therapy, with bone disease and pruritus, is an indication for parathyroidectomy. All four glands are hyperplastic, so subtotal parathyroidectomy or total parathyroidectomy with autotransplantation is required; removing a single gland would fail. More calcium binder would worsen hypercalcaemia and vascular calcification. Thyroidectomy is irrelevant. Stopping therapy would not reverse established autonomous hyperplasia.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old woman has a DXA lumbar spine T-score of −2.7 and total hip T-score of −2.1. She has never had a fracture. Biochemistry is normal. How is she best classified?`,
      options: [
        `Normal bone density`,
        `Osteopenia`,
        `Osteoporosis`,
        `Severe (established) osteoporosis`,
        `Osteomalacia`,
      ],
      correctAnswer: 2,
      explanation: `The WHO classification uses the lowest T-score at a standard site. A spinal T-score of −2.7 is at or below −2.5, so she has osteoporosis. She would be classified as osteopenic only if all sites were between −1.0 and −2.5. Severe or established osteoporosis requires a fragility fracture as well, which she has not had. Osteomalacia is a mineralisation defect with abnormal biochemistry, such as low phosphate and raised ALP, and cannot be diagnosed by DXA.`,
    },
    {
      id: 'q11',
      question: `A 67-year-old woman has taken alendronic acid for 7 years. She now has 6 weeks of aching in the left thigh and then a femoral shaft fracture while walking. Radiograph shows a transverse subtrochanteric fracture with lateral cortical beaking. What is the most important additional step?`,
      options: [
        `Switch to zoledronic acid`,
        `Radiograph the opposite femur and stop the bisphosphonate`,
        `Treat in skeletal traction for 12 weeks`,
        `Perform a bone scan for metastases before any fixation`,
        `Start oral prednisolone`,
      ],
      correctAnswer: 1,
      explanation: `Prodromal thigh pain, a transverse subtrochanteric fracture after minimal trauma and lateral cortical beaking in a long-term bisphosphonate user describe an atypical femoral fracture. These are often bilateral, so the opposite femur must be imaged, and the bisphosphonate should be stopped. Zoledronic acid is also a bisphosphonate and would continue the problem. Intramedullary nailing, not prolonged traction, is the treatment. The features are characteristic, so a metastasis work-up should not delay fixation.`,
    },
    {
      id: 'q12',
      question: `A 4-year-old girl has bowed legs and short stature that have not improved after two well-documented courses of adequate vitamin D and calcium. Calcium is normal, phosphate low, ALP raised, PTH normal and 25-hydroxyvitamin D normal. Her mother is also short with bowed legs. What is the most likely diagnosis?`,
      options: [
        `Nutritional vitamin D deficiency rickets`,
        `Calcium-deficiency rickets`,
        `Hypophosphatasia`,
        `Physiological genu varum`,
        `X-linked hypophosphataemia`,
      ],
      correctAnswer: 4,
      explanation: `Rickets with low phosphate, normal calcium, normal vitamin D and normal PTH, failing to respond to vitamin D and calcium and running in the family, points to X-linked hypophosphataemia, a disorder of FGF23 excess and renal phosphate wasting. Nutritional and calcium-deficiency rickets should have responded and usually raise PTH. Hypophosphatasia causes a low, not raised, ALP. Physiological bowing does not cause biochemical abnormalities or short stature.`,
    },
    {
      id: 'q13',
      question: `A 52-year-old woman with biochemically proven primary hyperparathyroidism has a negative sestamibi scan and an inconclusive neck ultrasound. Calcium is 3.0 mmol/L and she has renal stones. What is the most appropriate management?`,
      options: [
        `Bilateral neck exploration by an experienced parathyroid surgeon`,
        `Conclude that she does not have hyperparathyroidism`,
        `Focused unilateral parathyroidectomy on the side of the larger thyroid lobe`,
        `Lifelong cinacalcet instead of surgery`,
        `Repeat the sestamibi scan every six months until positive`,
      ],
      correctAnswer: 0,
      explanation: `Localisation scans plan the operation; they do not make the diagnosis. She has clear surgical indications (calcium more than 0.25 mmol/L above normal and stones), so a negative scan should lead to bilateral neck exploration by an experienced surgeon, which has high cure rates. A negative scan does not exclude the disease. A blind focused operation risks missing the adenoma. Cinacalcet does not protect bone or prevent stones as well as surgery. Repeated scans only delay cure.`,
    },
    {
      id: 'q14',
      question: `A 76-year-old man has a new thoracic (T3) vertebral collapse after lifting a bucket. He reports weight loss and has anaemia and an ESR of 95 mm/h. Calcium is 2.9 mmol/L. Which investigation is most important before labelling this osteoporotic?`,
      options: [
        `DXA scan of the hip`,
        `FRAX calculation`,
        `Serum 25-hydroxyvitamin D`,
        `Serum protein electrophoresis with serum free light chains`,
        `Thyroid function tests`,
      ],
      correctAnswer: 3,
      explanation: `A high thoracic fracture, weight loss, anaemia, a very high ESR and hypercalcaemia strongly suggest multiple myeloma, which must be excluded with serum protein electrophoresis and free light chains, together with imaging. DXA and FRAX assume osteoporosis and would mislead. Vitamin D and thyroid function belong to the osteoporosis work-up but do not address the red flags. Osteoporosis should never be assumed when there are features of malignancy.`,
    },
    {
      id: 'q15',
      question: `An 81-year-old housebound woman complains of generalised bone pain and difficulty rising from a chair. She has a waddling gait. ALP is raised, calcium low-normal, phosphate low and PTH raised. Pelvic radiograph shows bilateral symmetrical transverse lucent bands in the pubic rami. What is the diagnosis?`,
      options: [
        `Paget's disease of the pelvis`,
        `Primary hyperparathyroidism`,
        `Osteomalacia`,
        `Postmenopausal osteoporosis`,
        `Metastatic breast cancer`,
      ],
      correctAnswer: 2,
      explanation: `Bone pain, proximal myopathy, low phosphate, raised ALP and PTH and bilateral Looser zones (pseudofractures) in a housebound elderly woman describe osteomalacia, most likely from vitamin D deficiency. Osteoporosis has normal biochemistry and does not cause myopathy. Primary hyperparathyroidism causes high calcium. Paget's disease has normal calcium and phosphate and causes bone enlargement. Metastases cause destructive lesions rather than symmetrical lucent bands at right angles to the cortex.`,
    },
    {
      id: 'q16',
      question: `A 65-year-old woman with osteoporosis has received denosumab 60 mg every 6 months for 4 years. She wishes to stop treatment because her latest DXA has improved. What is the most appropriate advice?`,
      options: [
        `Stop denosumab with no further treatment`,
        `Double the dose for one more year then stop`,
        `Switch to calcium supplements alone`,
        `Continue denosumab indefinitely without review`,
        `Stop denosumab only with transition to a bisphosphonate such as zoledronic acid or alendronate`,
      ],
      correctAnswer: 4,
      explanation: `When denosumab is stopped, bone turnover rebounds above baseline and multiple vertebral fractures can occur within months. If treatment is to stop, a bisphosphonate must be given to consolidate the gain. Simply stopping, or using calcium alone, exposes her to rebound fractures. Doubling the dose is not a recognised regimen. Indefinite treatment without review ignores her wishes and the need to reassess risk, although continuing is an option after discussion.`,
    },
    {
      id: 'q17',
      question: `A 3-year-old boy treated for nutritional rickets has had biochemical and radiological healing for 4 months, but bilateral genu varum persists. The growth plates are open and the deformity appears to be improving slowly. What is the most appropriate next step?`,
      options: [
        `Continue observation with maintenance vitamin D and calcium, reviewing growth and alignment`,
        `Bilateral high tibial osteotomy now`,
        `Bilateral long-leg casts for 12 weeks`,
        `Permanent epiphysiodesis of both proximal tibiae`,
        `Stop all supplements since healing is complete`,
      ],
      correctAnswer: 0,
      explanation: `Rachitic bowing in young children often improves substantially with growth once the disease has healed, so observation for 6–12 months with maintenance supplements is appropriate. Osteotomy is premature while correction is still occurring. Casting does not correct angular deformity. Permanent epiphysiodesis would cause growth arrest; guided growth uses temporary hemiepiphysiodesis if correction stalls. Stopping supplements risks recurrence, particularly where dietary calcium remains poor.`,
    },
    {
      id: 'q18',
      question: `A 44-year-old renal transplant recipient with a functioning graft for 18 months has persistent calcium of 2.95 mmol/L, PTH six times the upper limit and declining graft function. Before transplantation he had long-standing secondary hyperparathyroidism. What is the diagnosis?`,
      options: [
        `Primary hyperparathyroidism from a single adenoma`,
        `Recurrent secondary hyperparathyroidism`,
        `Tertiary hyperparathyroidism`,
        `Familial hypocalciuric hypercalcaemia`,
        `Hypercalcaemia of immobilisation`,
      ],
      correctAnswer: 2,
      explanation: `Persistent hypercalcaemia with high PTH more than 12 months after a successful transplant in a patient with long-standing secondary hyperparathyroidism is tertiary hyperparathyroidism: the hyperplastic glands have become autonomous. Secondary disease would have a low or normal calcium. Primary disease from a single adenoma is less likely in this context; the glands are usually all hyperplastic. FHH is inherited and lifelong. He is not immobilised. Declining graft function is an indication for parathyroidectomy.`,
    },
    {
      id: 'q19',
      question: `A 70-year-old man with known polyostotic Paget's disease, stable for years, develops new severe unremitting night pain and a tender swelling of the left femur over 6 weeks. ALP has risen sharply. What should be suspected?`,
      options: [
        `A flare of active Paget's disease only`,
        `Paget's sarcoma (osteosarcoma)`,
        `Osteoarthritis of the hip`,
        `Hypercalcaemia of immobilisation`,
        `Atypical femoral fracture`,
      ],
      correctAnswer: 1,
      explanation: `New, severe, unremitting pain with a swelling in a pagetic bone is the classic presentation of sarcomatous change, which occurs in less than 1% of patients and carries a poor prognosis. It requires urgent imaging and biopsy. A flare of disease causes pain but not a new mass. Osteoarthritis causes joint pain with movement. Immobilisation hypercalcaemia requires immobility and causes systemic symptoms. Atypical femoral fracture is linked to long-term bisphosphonates and causes thigh pain without a swelling.`,
    },
    {
      id: 'q20',
      question: `A 55-year-old man with rheumatoid arthritis has been on prednisolone 10 mg daily for 4 months and is expected to continue for at least a year. He has no fractures. What is the best approach to his bone health?`,
      options: [
        `No action until he sustains a fracture`,
        `Wait until he has taken steroids for 2 years and then perform DXA`,
        `Calcium supplements alone`,
        `Assess fracture risk now and start bone protection, typically vitamin D and calcium with a bisphosphonate`,
        `Stop prednisolone abruptly`,
      ],
      correctAnswer: 3,
      explanation: `Prednisolone of 7.5 mg daily or more for three months or longer rapidly increases fracture risk, and fractures occur at higher bone density than in postmenopausal osteoporosis. Bone protection should start with the steroid course, usually with a bisphosphonate after vitamin D repletion. Waiting for a fracture or for two years of treatment misses the period of fastest bone loss. Calcium alone is insufficient. Stopping steroids abruptly risks adrenal crisis and a rheumatoid flare.`,
    },
    {
      id: 'q21',
      question: `Within hours of a total thyroidectomy, a 40-year-old woman develops tingling and carpopedal spasm. Calcium is 1.70 mmol/L with a low PTH and normal magnesium. ECG shows a prolonged QT interval. What is the immediate treatment?`,
      options: [
        `10–20 mL of 10% calcium gluconate intravenously over about 10 minutes with ECG monitoring, followed by an infusion`,
        `Oral colecalciferol 50,000 IU`,
        `Intravenous magnesium sulphate alone`,
        `Oral calcium carbonate alone and recheck the next day`,
        `Intravenous sodium bicarbonate through the same cannula as calcium`,
      ],
      correctAnswer: 0,
      explanation: `Symptomatic hypocalcaemia with QT prolongation requires intravenous calcium gluconate under ECG monitoring, followed by an infusion and early oral calcium plus calcitriol. Colecalciferol is too slow and needs PTH-dependent renal activation, so it fails in hypoparathyroidism. Magnesium is needed only when it is low, which it is not here. Oral calcium alone is too slow for tetany with ECG changes. Bicarbonate precipitates with calcium and alkalosis worsens ionised hypocalcaemia.`,
    },
    {
      id: 'q22',
      question: `A 3-month-old infant has unexplained fractures of several posterior ribs and a metaphyseal corner fracture of the distal femur. Calcium, phosphate, ALP, PTH and vitamin D are normal and the skeleton appears normally mineralised. What is the most likely explanation?`,
      options: [
        `Nutritional rickets`,
        `Osteogenesis imperfecta type II`,
        `Scurvy`,
        `Hypophosphatasia`,
        `Non-accidental injury`,
      ],
      correctAnswer: 4,
      explanation: `Posterior rib fractures and metaphyseal corner fractures in an infant are highly specific for non-accidental injury, and normal biochemistry and normally mineralised bone exclude rickets and hypophosphatasia, which would give a raised or low ALP respectively. Scurvy is rare at this age and causes subperiosteal haemorrhage with characteristic signs. Osteogenesis imperfecta type II is usually lethal in the perinatal period. The child must be safeguarded and the full child-protection pathway followed.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old man on long-term antiretroviral therapy including tenofovir disoproxil complains of bone pain and weakness. Phosphate is low, calcium normal, ALP raised, and urinalysis shows glucose with normal blood glucose. What is the most likely cause of his bone disease?`,
      options: [
        `Primary hyperparathyroidism`,
        `Drug-induced proximal tubulopathy with phosphate-wasting osteomalacia`,
        `Paget's disease of bone`,
        `Postmenopausal-type osteoporosis`,
        `Osteopetrosis`,
      ],
      correctAnswer: 1,
      explanation: `Tenofovir disoproxil can cause proximal tubular dysfunction (Fanconi syndrome), producing glycosuria with normal blood glucose, renal phosphate wasting and osteomalacia with bone pain, weakness and raised ALP. Primary hyperparathyroidism would cause hypercalcaemia. Paget's disease has normal phosphate and focal enlarged bones. Osteoporosis has normal biochemistry and causes no pain without fracture. Osteopetrosis is a congenital disorder of dense bones. Reviewing the regimen with the HIV team is the key step.`,
    },
    {
      id: 'q24',
      question: `A 70-year-old woman with an eGFR of 22 mL/min sustains a vertebral fragility fracture. Calcium and PTH are normal and 25-hydroxyvitamin D is replete. Which drug is most suitable to reduce her fracture risk?`,
      options: [
        `Alendronic acid 70 mg weekly`,
        `Zoledronic acid 5 mg yearly`,
        `Risedronate 35 mg weekly`,
        `Denosumab 60 mg subcutaneously every 6 months with calcium monitoring`,
        `Raloxifene as first choice for hip protection`,
      ],
      correctAnswer: 3,
      explanation: `Bisphosphonates, both oral and intravenous, are generally avoided when eGFR is below about 30–35 mL/min because they are renally excreted and can worsen kidney function. Denosumab is not renally cleared and can be used in reduced kidney function, but hypocalcaemia is a risk, so calcium must be monitored and adequate vitamin D ensured. Raloxifene reduces vertebral but not hip fractures, increases thrombosis risk and is not a first choice in this setting.`,
    },
    {
      id: 'q25',
      question: `An asymptomatic 62-year-old woman has primary hyperparathyroidism with corrected calcium 2.70 mmol/L (upper limit 2.60), eGFR 85 mL/min, normal 24-hour urinary calcium, no renal stones on ultrasound, no vertebral fracture on spine radiographs, and normal-range bone density at all sites including the distal radius. Which is the most appropriate management?`,
      options: [
        `Urgent parathyroidectomy because all primary hyperparathyroidism must be operated on`,
        `Strict dietary calcium restriction`,
        `Surveillance with calcium, renal function and bone density, with surgery if an indication develops or she prefers it`,
        `A thiazide diuretic to increase urinary calcium loss`,
        `Long-term cinacalcet to protect bone density`,
      ],
      correctAnswer: 2,
      explanation: `She meets none of the International Workshop indications: calcium is less than 0.25 mmol/L above normal, eGFR is above 60, there are no stones, bone density is normal and she is over 50 years. Surveillance is reasonable, although surgery remains an option if she prefers it or cannot attend follow-up. Calcium restriction is not advised. Thiazides reduce urinary calcium and raise serum calcium. Cinacalcet lowers calcium but does not improve bone density.`,
    },
  ],
};

export default article;
