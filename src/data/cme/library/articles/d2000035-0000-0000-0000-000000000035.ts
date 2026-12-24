import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Keloids and Hypertrophic Scars: Pathogenesis, Prevention and Management',

  overview: `Every wound that breaches the reticular dermis heals with a scar. In most people the scar is red and firm for a few months, then softens, flattens and fades to a pale line. In a minority, and in a much larger minority of people with dark skin, the healing response does not switch off. The result is a **hypertrophic scar** or a **keloid**: a raised, firm, often itchy and painful mass of collagen that can disfigure the face, restrict movement across a joint, and cause real psychological distress.

These two conditions are among the commonest reasons a patient is referred to the plastic surgery clinic in Nigeria. Earlobe keloids after ear piercing, chest and shoulder keloids after acne or minor trauma, keloids at the sites of facial tribal marks and traditional scarification, hypertrophic burn scars with contractures in children, and hypertrophic or keloidal caesarean section and laparotomy scars are seen every week. Many of these patients have already had a keloid excised elsewhere, without any adjuvant treatment, and have returned with a recurrence larger than the original lesion.

The single most important lesson of this lecture is that **a keloid must never be excised alone**. Simple excision is followed by recurrence in roughly half to almost all cases, and the recurrence is often bigger. Surgery for a keloid is only one part of a combined programme that includes intralesional corticosteroid, pressure or silicone, and in selected cases postoperative radiotherapy, with follow-up for at least one to two years.

The second lesson is that hypertrophic scars and keloids are different conditions with different natural histories. A hypertrophic scar stays within the boundary of the original wound, usually appears within weeks, often improves with time, and responds well to pressure, silicone and the release of tension. A keloid grows beyond the original wound into normal skin, may appear months or years after the injury, rarely regresses on its own and recurs readily. Making this distinction at the first visit decides the whole plan of treatment.

The third lesson is that **prevention is easier than cure**. Careful handling of tissue, closure without tension along the lines of minimal tension, early wound healing without infection, and early use of silicone and taping in patients at risk will prevent many abnormal scars. Every surgeon who closes a wound, whatever the specialty, is in the business of scar prevention.

This lecture works from first principles. It begins with definitions and the normal biology of wound healing and scar maturation, then explains what goes wrong in hypertrophic scars and keloids. It sets out the clinical features, classification systems and scar assessment scales, the differential diagnosis (including the malignant lesions that can masquerade as a keloid), and the small role of investigations. It then covers prevention, the evidence for each non-surgical treatment, the principles of keloid surgery, combined treatment algorithms, special groups and the practical realities of managing abnormal scars in a resource-limited setting such as ours.`,

  learningObjectives: [
    `Define hypertrophic scar and keloid and distinguish them from each other and from normal immature scars on history and examination.`,
    `Describe the phases of normal wound healing and scar maturation and explain the cellular and molecular abnormalities that produce hypertrophic scars and keloids.`,
    `List the patient, wound and site risk factors for abnormal scarring, including the high-risk anatomical sites for keloids.`,
    `Use a scar assessment scale (Vancouver Scar Scale or POSAS) and a clinical classification to document a scar and monitor treatment.`,
    `Construct a differential diagnosis for a raised scar or keloid-like lesion and state the indications for biopsy.`,
    `Outline surgical and postoperative measures that prevent abnormal scarring in high-risk patients.`,
    `Describe the indications, technique, doses and complications of silicone, pressure therapy, intralesional triamcinolone, 5-fluorouracil, cryotherapy and radiotherapy.`,
    `Plan the combined management of a hypertrophic scar, a minor keloid and a major keloid, including the principles of keloid excision and the timing of adjuvant therapy.`,
    `Adapt scar management to children, pregnant women, burn survivors and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and the spectrum of scarring',
      content: `A **scar** is the fibrous tissue that replaces normal skin after an injury that reaches the dermis. It is never identical to normal skin: it lacks hair follicles and sweat glands, its collagen is arranged in parallel sheets rather than a basket weave, and even at its best its tensile strength reaches only about 70–80% of uninjured skin.

Scars lie on a spectrum. At one end is the fine, flat, pale mature scar. At the other end are the abnormal raised scars, hypertrophic scars and keloids, and the opposite problem of atrophic scars (for example acne pits and striae). Contractures are a separate but related problem in which the scar shortens and distorts neighbouring structures.`,
      subsections: [
        {
          title: 'Immature and mature scars',
          content: `An **immature scar** is red, raised, firm and sometimes itchy. This is normal in the first weeks to months after injury and reflects active remodelling with increased blood supply. Over 6–18 months (longer in children and in people with dark skin) it becomes a **mature scar**: flat, soft, pale or pigment matched, and no longer symptomatic.

A common error is to label a normal immature scar at six weeks as a keloid and to start aggressive treatment. A red, raised scar that stays within the wound edge and is softening month by month is usually just immature.`,
        },
        {
          title: 'Hypertrophic scar',
          content: `A **hypertrophic scar** is a raised scar that **remains within the boundaries of the original wound**. It usually appears within 4–8 weeks of injury, goes through a phase of rapid growth for up to about six months, and then tends to regress slowly over one to several years, although it may never become a fine scar.

Hypertrophic scars are strongly associated with wounds under tension, wounds that took longer than about two to three weeks to heal (deep partial thickness burns are the classic example), infection and wounds crossing joints or flexion creases. They are often linear (along a surgical incision) or widespread (after burns), and widespread hypertrophic scars frequently cause contractures.`,
        },
        {
          title: 'Keloid',
          content: `A **keloid** is a benign fibroproliferative growth of dermal collagen that **extends beyond the boundaries of the original wound** and invades the surrounding normal skin. The term (originally cheloide) was introduced by the French dermatologist Jean-Louis Alibert in the early nineteenth century, from the Greek chele, a crab's claw, describing the claw-like extensions seen at the edge of many keloids.

Keloids may appear months or even years after the injury, and the injury may have been trivial or forgotten: an insect bite, acne, a vaccination, folliculitis or an ear piercing. Some patients report keloids with no recalled injury at all (so-called spontaneous keloids). Keloids rarely regress without treatment, often continue to grow slowly for years, and recur after simple excision.

Some lesions show features of both, and some scars begin as hypertrophic and later behave as keloids. Many authorities now regard hypertrophic scars and keloids as different expressions of the same underlying process of persistent inflammation in the reticular dermis, differing in intensity and duration. For clinical decisions, however, the distinction remains essential.`,
        },
      ],
    },
    {
      title: 'Epidemiology and risk factors',
      content: `Abnormal scarring is common, but good population data are scarce, and many frequently quoted figures come from old hospital series. They should be read as estimates.

Hypertrophic scars are far more common than keloids. Reported incidence after burns is high, with figures from various series ranging widely, and depending strongly on burn depth, time to healing and the population studied. Hypertrophic scars after surgical incisions are common in the presternal region, shoulders and across joints.

Keloids occur in all races but are much more common in people with darkly pigmented skin. Figures in the region of 4.5–16% have been quoted for people of African and Hispanic descent, against a much lower figure in people of European descent, but these figures come from older studies of varying quality. In Nigerian hospital practice, keloids are among the commonest benign skin lesions treated by plastic surgeons and dermatologists, and the earlobe (after piercing), the presternal area, the shoulders and the face (at tribal marks and scarification sites) are frequent sites. Exact Nigerian prevalence figures from population-based studies are not available.`,
      subsections: [
        {
          title: 'Patient factors',
          content: `- **Skin pigmentation**: people of African descent carry the highest risk of keloids. People with albinism of African descent are reported to develop keloids less often, which suggests that melanocyte related factors play a part, although this is not settled.
- **Age**: keloids most often begin between puberty and about 30 years. They are uncommon in infants and in the elderly. Hypertrophic scars are common in children, especially after burns, partly because children's skin heals with a vigorous inflammatory response and partly because burns in children are often scalds over mobile areas.
- **Genetics and family history**: keloids cluster in families, and both autosomal dominant patterns with incomplete penetrance and polygenic patterns have been described. Genome-wide association studies in Japanese populations have identified susceptibility loci. A positive family history is one of the strongest clinical predictors of keloid formation.
- **Hormonal state**: keloids often appear or enlarge at puberty and during pregnancy, and may soften after the menopause. This supports a hormonal influence.
- **Systemic factors**: hypertension has been associated with more severe keloids in some studies, and certain rare syndromes (for example Rubinstein–Taybi syndrome) are associated with keloids.
- **Previous keloid**: a patient who has one keloid is at high risk of forming another at any new wound in a high-risk site.`,
        },
        {
          title: 'Wound and site factors',
          content: `- **Tension**: the most important local factor. Wounds perpendicular to the lines of minimal tension, or across joints, widen and become hypertrophic.
- **Delayed healing**: a wound that takes longer than about 21 days to epithelialise (for example a deep dermal burn left to heal by itself) has a high risk of hypertrophic scarring.
- **Infection, foreign body and inflammation**: acne, folliculitis, retained sutures and wound infection prolong the inflammatory phase.
- **Depth of injury**: wounds confined to the epidermis and papillary dermis heal without a raised scar. Injury to the reticular dermis is necessary for hypertrophic scars and keloids.
- **Anatomical site**: keloids favour the earlobe, the presternal area, the shoulders and deltoid region, the upper back, the angle of the jaw and the suprapubic region. They are rare on the eyelids, palms, soles, mucous membranes and genitalia (although the scrotum is occasionally affected). Areas that are constantly stretched by movement and breathing, such as the anterior chest, are the most prone.`,
        },
        {
          title: 'Local practices that increase the risk',
          content: `Several local practices in our environment produce wounds in high-risk patients:

- Ear piercing, often multiple and including the upper ear cartilage (helical piercing).
- Facial tribal marks and body scarification, performed with unsterile instruments and often followed by infection.
- Traditional treatment of burns and wounds with herbs, palm oil or other substances, causing delayed healing and infection.
- Late presentation of burns, so that deep dermal burns heal slowly by secondary intention instead of being grafted early.
- Repeated excision of keloids without adjuvant treatment by untrained practitioners.

Recognising these practices helps with counselling and with prevention, especially in children.`,
        },
      ],
    },
    {
      title: 'Normal wound healing and scar maturation',
      content: `To understand abnormal scars we must first understand the normal sequence of healing. Healing of a dermal wound passes through four overlapping phases. The abnormal scar is best understood as a failure of the later phases to switch off.

| Phase | Approximate timing | Main cells | Key events |
| --- | --- | --- | --- |
| Haemostasis | Minutes–hours | Platelets | Clot formation; release of PDGF, TGF-β and other growth factors |
| Inflammation | Days 1–5 approximately | Neutrophils, then macrophages | Clearance of debris and bacteria; macrophages coordinate repair through cytokines |
| Proliferation | About day 3 to week 3 | Fibroblasts, endothelial cells, keratinocytes | Granulation tissue, angiogenesis, type III collagen, re-epithelialisation, wound contraction by myofibroblasts |
| Remodelling (maturation) | Week 3 to 1–2 years | Fibroblasts, myofibroblasts (apoptosis) | Type III replaced by type I collagen; cross-linking; collagen realigned; vessels regress; scar flattens and pales |`,
      subsections: [
        {
          title: 'Collagen synthesis and degradation',
          content: `In the remodelling phase the scar is not inactive. Collagen is constantly laid down by fibroblasts and broken down by **matrix metalloproteinases** (MMPs, especially collagenases), whose activity is balanced by tissue inhibitors of metalloproteinases (TIMPs). A normal scar reaches a steady state in which synthesis and degradation are balanced, the number of fibroblasts falls, and myofibroblasts disappear by programmed cell death (apoptosis).

In normal skin type I collagen predominates over type III by a ratio of about four to one. In early granulation tissue type III is relatively increased, and in the mature scar type I again predominates.`,
        },
        {
          title: 'The role of TGF-β and myofibroblasts',
          content: `**Transforming growth factor beta (TGF-β)** is the master regulator of fibrosis. Isoforms TGF-β1 and TGF-β2 stimulate fibroblasts to make collagen and fibronectin, inhibit collagen breakdown and drive the change of fibroblasts into **myofibroblasts**, which contain alpha smooth muscle actin and contract the wound. TGF-β3 has been associated with reduced scarring in experimental work. Signalling passes through the Smad pathway inside the cell.

In normal healing, myofibroblasts and excess fibroblasts disappear by apoptosis once the wound is closed. Persistence of these cells, and continued TGF-β signalling, are central to hypertrophic scarring.`,
        },
        {
          title: 'Why fetal wounds heal without scars',
          content: `Wounds in the early fetus heal without scars. Fetal wounds have little inflammation, a higher ratio of TGF-β3 to TGF-β1, more hyaluronic acid and type III collagen, and fibroblasts that lay collagen in a normal pattern. This observation underlies much research into scar modification and shows that **inflammation drives scarring**. Clinically, anything that shortens or reduces inflammation in a wound (gentle tissue handling, good haemostasis, removal of foreign material, prevention of infection, rapid closure) reduces scarring.`,
        },
      ],
    },
    {
      title: 'Pathophysiology of hypertrophic scars and keloids',
      content: `Both conditions are disorders of excessive and prolonged dermal fibroproliferation. The current leading model is that they represent **chronic inflammation of the reticular dermis**, sustained by local mechanical, genetic and systemic factors. The intensity and duration of this inflammation determine whether the result is a mild hypertrophic scar, a severe hypertrophic scar or a keloid.`,
      subsections: [
        {
          title: 'Cellular and molecular abnormalities',
          content: `- **Fibroblasts** from keloids proliferate more, make more collagen (especially type I), respond more strongly to TGF-β and resist apoptosis. They behave in some ways like a benign tumour, although keloids do not metastasise.
- **Growth factors**: TGF-β1 and TGF-β2 and their receptors are increased, and Smad signalling is enhanced. Platelet derived growth factor, connective tissue growth factor, vascular endothelial growth factor and interleukins (such as IL-6) are also implicated.
- **Collagen turnover**: synthesis is greatly increased while degradation is relatively reduced, so collagen accumulates.
- **Extracellular matrix**: excess proteoglycans and fibronectin hold water and make the scar bulky.
- **Vascularity**: the scar remains hypervascular, which explains the redness and contributes to continued inflammation.
- **Nerves**: increased nerve fibres and neuropeptides such as substance P contribute to the itch and pain that patients describe.`,
        },
        {
          title: 'Mechanical tension and mechanotransduction',
          content: `Skin is under constant tension from body shape, muscle activity and joint movement. Fibroblasts sense this tension through integrins and the cytoskeleton and convert it into biochemical signals (mechanotransduction), which increase inflammation and collagen production.

This explains several clinical facts. Keloids favour the anterior chest, shoulders and upper back, which are constantly stretched by breathing and arm movement. Chest keloids grow in the direction of the tension, often producing a butterfly or dumbbell shape. The earlobe is the exception: it is under little tension, and earlobe keloids are thought to arise from the inflammation of piercing, foreign material and repeated minor trauma. Hypertrophic scars across joints and flexion creases are explained by tension, and **releasing tension** (for example by Z-plasty or a well planned flap) is a key treatment.`,
        },
        {
          title: 'Why keloids grow beyond the wound',
          content: `The active part of a keloid is its **edge**, where inflammation and fibroblast activity are greatest and where the lesion invades normal dermis. The centre is often less active, relatively hypocellular and may even become paler and softer. This has practical consequences:

- Intralesional injections should target the active, raised margin as well as the body of the lesion.
- Excision that leaves keloid tissue at the margin (intramarginal excision) is used deliberately by some surgeons to avoid creating a new, larger wound in normal skin, but it must be combined with adjuvant therapy.
- The red, itchy, advancing edge is a sign of activity and is used to judge response.`,
        },
      ],
    },
    {
      title: 'Histopathology',
      content: `Diagnosis is clinical in almost all patients, but the histology helps us understand the disease and becomes important when the diagnosis is uncertain.

| Feature | Hypertrophic scar | Keloid |
| --- | --- | --- |
| Collagen bundles | Fine, wavy, mostly parallel to the epidermis | Thick, glassy, eosinophilic hyalinised bundles (keloidal collagen), arranged haphazardly |
| Collagen nodules | Nodules or whorls containing myofibroblasts are typical | Nodules usually absent |
| Alpha smooth muscle actin | Usually present in myofibroblasts | Usually scanty or absent |
| Collagen type | Mainly type III early | Mainly type I with high I to III ratio |
| Epidermis | Normal or flattened | Often thinned, with loss of rete ridges |
| Mucinous ground substance | Present | Often abundant |
| Extension | Confined to wound | Tongues extending into surrounding dermis |

These differences are not absolute, and the histopathologist cannot always tell the two apart on a small biopsy. The value of biopsy lies more in excluding other conditions (see the differential diagnosis section).`,
    },
    {
      title: 'Clinical features',
      content: `A careful history and examination will distinguish a normal immature scar, a hypertrophic scar and a keloid in nearly all patients, and will identify the patient in whom a biopsy is needed.`,
      subsections: [
        {
          title: 'History',
          content: `- **Cause of the wound**: surgery, burn, laceration, piercing, acne, vaccination, insect bite, tribal marks, or none recalled.
- **Time of onset** after the injury: within weeks suggests hypertrophic scar; months or years suggests keloid.
- **Pattern of growth**: growth beyond the wound edge is the hallmark of keloid. Ask whether the lesion is still enlarging.
- **Symptoms**: itching (the commonest symptom, often worse at night), pain, tenderness, a pricking or burning sensation, restricted movement, discharge or recurrent infection (from trapped hair follicles or epidermal cysts within the lesion), and cosmetic and psychological concerns.
- **Previous treatment**: number of injections, their dose and spacing, any surgery and what adjuvant treatment followed, radiotherapy, and response to each. A keloid that has recurred after excision alone is common.
- **Family history** of keloids, and any personal history of other keloids.
- **Relevant medical history**: pregnancy or plans for pregnancy, diabetes (relevant to steroid injections), hypertension, and medications.
- **Impact on life**: concealment, social withdrawal, and effect on schooling or work. Abnormal scars significantly reduce quality of life.`,
        },
        {
          title: 'Examination',
          content: `Examine the scar and the whole patient for other scars and keloids. Describe:

- **Site, size (in two dimensions and height) and shape**: linear, papular, nodular, pedunculated, dumbbell, butterfly or plaque.
- **Relation to the original wound**: confined within it or extending beyond it.
- **Colour**: red or purple (active), hyperpigmented, or hypopigmented.
- **Surface**: shiny, smooth, with telangiectasia, ulceration or sinuses.
- **Consistency**: rubbery, firm or hard. Keloids are typically rubbery hard.
- **Tenderness**, and whether pressure reproduces itching or pain.
- **Mobility** over deeper structures. Keloids are dermal and move with the skin; fixation to deep tissue should raise concern about another diagnosis.
- **Function**: range of movement of nearby joints, contracture bands, ectropion or microstomia in facial burn scars.
- **Regional lymph nodes** if malignancy is a possibility.

Photograph the scar with a ruler in view at the first visit and at intervals. Photographs are the most useful record of progress and are invaluable when deciding whether treatment is working.`,
        },
        {
          title: 'Comparing the two conditions',
          content: `| Feature | Hypertrophic scar | Keloid |
| --- | --- | --- |
| Boundary | Within original wound | Extends beyond wound into normal skin |
| Onset | Within about 4–8 weeks | Months to years; may follow trivial injury |
| Natural history | Grows for months, then often regresses | Rarely regresses; may grow for years |
| Typical cause | Tension, burns, delayed healing, infection | Often minor injury in a predisposed person |
| Typical sites | Across joints, flexion creases, any site after burns | Earlobe, presternal, shoulder, upper back, jaw |
| Contracture | Common | Uncommon |
| Family history | Not usually | Often positive |
| Response to pressure and silicone | Good | Partial |
| Recurrence after excision alone | Low if tension is relieved | High (about 45–100%) |`,
        },
      ],
    },
    {
      title: 'Classification and scar assessment scales',
      content: `Classification serves two purposes: it guides treatment, and it allows the effect of treatment to be measured and compared. No single system is universally accepted, so it is useful to know the main ones.`,
      subsections: [
        {
          title: 'International clinical classification',
          content: `The international clinical recommendations on scar management (Mustoe and colleagues, 2002, updated by Gold and colleagues in 2014) describe scars in practical categories that link directly to treatment:

| Category | Description |
| --- | --- |
| Mature scar | Light coloured, flat |
| Immature scar | Red, sometimes itchy or painful, slightly raised; remodelling, will mature with time |
| Linear hypertrophic scar | Red, raised, sometimes itchy; confined to the border of a surgical or traumatic wound; usually appears within weeks |
| Widespread hypertrophic scar | Large, red, raised, itchy scar over a wide area, typically after burns; remains within the border of the injury |
| Minor keloid | Focally raised, itchy scar extending over normal tissue; may follow minor injury; does not regress spontaneously; excision alone gives high recurrence |
| Major keloid | Large raised scar (often over 0.5 cm in height), possibly painful or itchy, extending over normal tissue, often spreading over years |`,
        },
        {
          title: 'Vancouver Scar Scale',
          content: `The **Vancouver Scar Scale (VSS)**, described by Sullivan and colleagues in 1990 for burn scars, is an observer rated scale that is quick to use at the bedside. It scores four features:

| Feature | Scores |
| --- | --- |
| Vascularity | Normal 0, pink 1, red 2, purple 3 |
| Pigmentation | Normal 0, hypopigmented 1, hyperpigmented 2 (mixed in some versions) |
| Pliability | Normal 0, supple 1, yielding 2, firm 3, banding 4, contracture 5 |
| Height | Flat 0, under 2 mm 1, 2–5 mm 2, over 5 mm 3 |

The total ranges from 0 to 13, with higher scores meaning worse scars. Its weaknesses are that it ignores symptoms such as itch and pain and does not include the patient's view.`,
        },
        {
          title: 'POSAS and the JSW Scar Scale',
          content: `The **Patient and Observer Scar Assessment Scale (POSAS)**, validated by Draaijers and colleagues in 2004, has an observer part (vascularity, pigmentation, thickness, relief, pliability and surface area) and a patient part (pain, itch, colour, stiffness, thickness and irregularity), each item scored from 1 (like normal skin) to 10 (worst imaginable). It is widely used in research and captures symptoms, which matter most to patients.

The **Japan Scar Workshop (JSW) Scar Scale** has a classification part, which uses risk factors (such as family history, number of lesions, site and duration) together with clinical features to help decide whether a lesion behaves more like a keloid or a hypertrophic scar, and an evaluation part used to monitor treatment. It is notable because it treats keloids and hypertrophic scars as a continuum.

In a busy clinic, a practical minimum is a dated photograph with a ruler, the dimensions in centimetres, the VSS total and a note of itch and pain on a 0 to 10 scale.`,
        },
      ],
    },
    {
      title: 'Differential diagnosis and the place of investigations',
      content: `Most keloids look like keloids. The danger lies in the minority of lesions that look like a keloid but are something else, most importantly a malignancy. A lesion that is atypical in history, site, growth or appearance must be biopsied.`,
      subsections: [
        {
          title: 'Differential diagnosis',
          content: `| Condition | Clues that should raise suspicion |
| --- | --- |
| Dermatofibrosarcoma protuberans | Slowly growing firm plaque with nodules, often on the trunk, with no clear history of injury; may be mistaken for keloid and recur after excision |
| Squamous cell carcinoma in a scar (Marjolin ulcer) | Ulceration, everted edges, bleeding or a new nodule in a long-standing burn scar; regional nodes |
| Basal cell carcinoma, cutaneous metastases, lymphoma | Atypical appearance, rapid growth, systemic features |
| Kaposi sarcoma | Purplish nodules or plaques, often multiple; HIV infection |
| Keloidal (nodular) scleroderma and morphoea | Keloid-like nodules with systemic sclerosis features |
| Foreign body granuloma, suture granuloma | Small nodule along a suture line; may discharge suture material |
| Sarcoidosis in scars | Infiltration of old scars and tattoos; systemic features |
| Lobomycosis and other deep fungal infections | Keloid-like nodules in people from endemic areas |
| Dermatofibroma, epidermal cyst, pyogenic granuloma | Small lesions with typical features |
| Acne keloidalis nuchae | Papules and plaques on the occipital scalp and nape of men, with hair loss; a distinct follicular disorder |

**Acne keloidalis nuchae** deserves particular mention because it is common in young African men. It begins as follicular papules after close haircuts and may coalesce into large keloid-like plaques. It is managed by stopping close shaving of the nape, treating the folliculitis and, for large plaques, excision of the whole affected area with healing by secondary intention or primary closure.`,
        },
        {
          title: 'When to biopsy',
          content: `Biopsy is indicated when:

1. There is no history of injury and the lesion is atypical in site or shape.
2. The lesion is ulcerated, bleeding or growing rapidly.
3. A long-standing scar (especially a burn scar) develops a new nodule, ulcer or change.
4. The lesion is fixed to deep structures or there are enlarged regional nodes.
5. The lesion fails to respond, or behaves unusually, during standard treatment.
6. The patient is elderly and presents with a new keloid-like lesion, since true keloids rarely start in old age.

A deep incisional or punch biopsy that includes dermis is needed. Note that a biopsy in a keloid-prone patient can itself trigger keloid at the biopsy site, which is one more reason to biopsy only when there is a real indication, and to inject the biopsy site with triamcinolone afterwards if the diagnosis is confirmed as keloid.`,
        },
        {
          title: 'Other investigations',
          content: `Laboratory tests are not needed for diagnosis. Investigations are directed at the patient's fitness for treatment:

- **Blood glucose** in patients with diabetes or risk factors before repeated corticosteroid injections, which can raise blood glucose.
- **Pregnancy test** in women of childbearing age before 5-fluorouracil or radiotherapy.
- **Haemoglobin and fitness for anaesthesia** before major excision and grafting.
- **HIV test** when Kaposi sarcoma is a possibility.
- **Ultrasound** can measure scar thickness and has been used in research; it is not routine.
- Objective tools (colorimeters, durometers, three-dimensional imaging) are largely research instruments.`,
        },
      ],
    },
    {
      title: 'Prevention of abnormal scars',
      content: `Prevention is the most cost-effective part of scar management. It applies to every surgical incision and every wound, but it is most important in patients with a personal or family history of keloids, in high-risk sites, and in burns.`,
      subsections: [
        {
          title: 'Before and during surgery',
          content: `- **Ask about keloids** before any elective operation, and avoid unnecessary incisions, cosmetic procedures, piercing and minor excisions in keloid formers, especially in high-risk sites such as the presternal area and shoulders.
- **Plan incisions** along the relaxed skin tension lines (lines of minimal tension), or in natural creases and junctional lines. Avoid vertical presternal incisions where possible in keloid formers, recognising that cardiac and other operations sometimes require them.
- **Handle tissue gently** with skin hooks and fine instruments, avoid crushing skin edges and strangulating tissue with diathermy or tight sutures.
- **Achieve haemostasis** and avoid haematoma, which prolongs inflammation.
- **Close in layers without tension on the skin**: place tension in the deep dermis and fascia (for example with absorbable deep dermal sutures), so that the skin edges meet with minimal tension and slight eversion.
- **Remove skin sutures early** in the face, and use absorbable subcuticular sutures elsewhere to avoid suture tracks.
- **Prevent infection** with sound asepsis and appropriate antibiotic prophylaxis.
- Some surgeons inject triamcinolone into the wound edges at the time of closure in known keloid formers. This is widely practised, although the evidence is limited.`,
        },
        {
          title: 'After surgery and after injury',
          content: `- **Tape support**: paper tape (micropore) applied along the scar for 3–6 months reduces tension and is cheap. It is particularly useful for presternal and abdominal scars.
- **Silicone gel or sheeting**: the international recommendations advise silicone as the first-line preventive measure for patients at risk, started once the wound has epithelialised (usually around two weeks after surgery) and continued for at least two to three months. Sheets should be worn for at least 12 hours a day, increasing towards 24 hours a day if tolerated.
- **Pressure garments** for burns that took more than about 2–3 weeks to heal (see below).
- **Moisturisation and massage** of the scar once healed.
- **Sun protection** to reduce hyperpigmentation of immature scars.
- **Early review** of high-risk patients, so that a scar that begins to thicken can be injected early when the response is best.
- In patients who have had keloids excised, the full adjuvant programme described later is part of prevention of recurrence.`,
        },
        {
          title: 'Burns: the largest preventable group',
          content: `The most powerful preventive measure for hypertrophic burn scars is **early wound closure**. Burns that heal within about 2–3 weeks rarely form hypertrophic scars; those that take longer often do. Deep dermal and full thickness burns should therefore be excised and grafted early rather than left to heal slowly under dressings.

After healing, burn survivors need pressure garments, silicone, splinting in the anti-deformity position, physiotherapy and regular follow-up during the year or more of scar maturation. Children need new garments as they grow. In our setting, late presentation and treatment with traditional remedies make hypertrophic burn scars and contractures very common, and education of families and primary health workers is part of prevention.`,
        },
      ],
    },
    {
      title: 'Non-surgical treatment',
      content: `Non-surgical treatments are the foundation of management for both conditions. Most are more effective against active, immature lesions than against old, mature ones, and combinations work better than single treatments. The evidence base is uneven: many studies are small and use different outcome measures, so recommendations rely heavily on consensus statements.`,
      subsections: [
        {
          title: 'Silicone gel and sheeting',
          content: `Silicone is safe, non-invasive and recommended first-line for the prevention and treatment of hypertrophic scars and as part of keloid treatment. Its exact mechanism is uncertain, and a Cochrane review of silicone gel sheeting found the trials to be small and of poor quality, so the evidence for benefit is weak even though consensus statements continue to recommend it as first-line because it is safe. The leading explanation is occlusion and hydration of the stratum corneum, which reduces signalling from keratinocytes to fibroblasts; it is not due to pressure or temperature.

- **Sheets** are worn for 12–24 hours a day, washed daily and replaced when worn out, usually for at least two to three months and often longer.
- **Gels** are more practical on the face, joints and hairy areas and in hot, humid climates. They are applied thinly twice a day.
- Side effects are minor: skin maceration, rash and itching, especially in hot weather. These are common in our climate, and patients should be told to remove the sheet and wash the skin if irritation occurs.

The main practical limitation in Nigeria is cost and availability. Patients should be helped to choose the most affordable product they can use consistently.`,
        },
        {
          title: 'Pressure therapy',
          content: `Pressure has been used for burn scars for decades. It is thought to reduce blood flow and oxygen to the scar, reduce collagen synthesis and encourage collagen realignment.

- Custom-made elastic garments deliver pressure usually in the range of about 15–40 mmHg, with around 20–30 mmHg commonly aimed for.
- Garments must be worn for about **23 hours a day**, removed only for bathing, and continued until the scar matures, usually 6–12 months and sometimes up to two years.
- Inserts of silicone or foam help to apply pressure over concave areas such as the sternum and face.
- For earlobe keloids after excision, **pressure earrings** (clip-on or magnetic) are effective and cheap, and should be worn for many months, often 12 hours a day or more.

Problems include poor adherence (especially in hot weather), skin breakdown, garments losing elasticity and needing replacement every few months, and growth restriction in children if garments are too tight over the face and jaw.`,
        },
        {
          title: 'Intralesional corticosteroid',
          content: `Intralesional **triamcinolone acetonide** is the first-line treatment for keloids and a second-line treatment for hypertrophic scars that do not respond to silicone and pressure. Corticosteroids reduce inflammation, reduce fibroblast proliferation and collagen synthesis, and increase collagen breakdown (in part by reducing alpha-2 macroglobulin, an inhibitor of collagenase).

Typical regimen:

- Triamcinolone acetonide **10–40 mg/mL** injected into the lesion. Lower concentrations (around 10 mg/mL) are used for thin scars and the face, and 40 mg/mL for thick keloids.
- Repeated every **3–6 weeks** (commonly every four weeks) until the lesion is flat, usually needing several sessions.
- The total dose per session should be limited. Many clinicians use a ceiling of about 40 mg per session in adults, with smaller doses scaled to weight in children; protocols differ between units, so follow local guidance.

Technique matters:

1. Explain the procedure and obtain consent, warning about pain and the side effects below.
2. Use a fine needle (for example 25–30 gauge) on a Luer-lock syringe, because the dense tissue requires high pressure and the needle may otherwise detach.
3. Inject **into the substance of the lesion** (the dermal collagen), where resistance is felt and the lesion blanches. Avoid injecting into the subcutaneous fat or surrounding normal skin, which causes atrophy.
4. Distribute the dose through the lesion and along the active margin.
5. Local anaesthetic mixed with the steroid, prior cryotherapy (which softens the lesion and makes injection easier) or a topical anaesthetic can reduce pain.

Response rates reported in different series vary widely, and recurrence after stopping injections is common, especially in keloids. Side effects include **skin and fat atrophy**, **hypopigmentation** (very noticeable in dark skin), telangiectasia, pain, and rarely systemic effects such as raised blood glucose, menstrual disturbance or Cushingoid features after large or frequent doses.`,
        },
        {
          title: '5-fluorouracil and other agents',
          content: `**5-fluorouracil (5-FU)** is an antimetabolite that inhibits fibroblast proliferation. It is used intralesionally for resistant keloids, either alone (commonly 50 mg/mL) or, more often, combined with triamcinolone. A frequently described mixture is 0.9 mL of 5-FU 50 mg/mL with 0.1 mL of triamcinolone (10 mg/mL in the original description, 40 mg/mL in many later protocols), injected at intervals of about one to four weeks. The total 5-FU dose per session should be kept small; protocols differ, so follow local guidance. Combination therapy is reported to work better and cause less atrophy than steroid alone, although trials are small. Side effects include pain, ulceration and hyperpigmentation. 5-FU must be **avoided in pregnancy** and in women who may be pregnant, and blood counts are advised if large doses are used.

Other agents used in resistant cases or in research include:

- **Verapamil** (intralesional), a calcium channel blocker thought to alter fibroblast behaviour.
- **Bleomycin** (intralesional), used in some centres.
- **Botulinum toxin type A**, which may reduce tension in the healing wound and has been studied for facial scars.
- **Interferon** and **mitomycin C**, mainly of historical or limited use.
- Topical treatments such as onion extract or imiquimod have weak evidence.`,
        },
        {
          title: 'Cryotherapy',
          content: `Cryotherapy with liquid nitrogen damages the microvasculature and causes necrosis of the scar tissue. It can be applied by spray or contact, or by an **intralesional cryoprobe** that freezes the lesion from inside.

It is useful for small keloids and as an adjunct before steroid injection. Its main drawback in dark skin is **permanent hypopigmentation**, which is very noticeable and may be more distressing to the patient than the keloid. Patients must be warned clearly. Intralesional cryotherapy is said to cause less surface depigmentation. Pain, blistering and slow healing also occur.`,
        },
        {
          title: 'Lasers and other physical treatments',
          content: `- The **pulsed dye laser** (585–595 nm) targets haemoglobin and reduces redness, itch and thickness of immature hypertrophic scars; its effect in dark skin is limited by melanin absorption and the risk of dyspigmentation.
- **Fractional ablative lasers** (for example carbon dioxide) are used for burn scars, sometimes with laser-assisted drug delivery of triamcinolone.
- Lasers are expensive and are not widely available in Nigeria; they are not first-line in most of our patients.
- **Massage** and **physiotherapy** improve pliability and range of movement in burn scars.
- **Antihistamines** and emollients relieve itch, which is often the most troublesome symptom.`,
        },
        {
          title: 'Radiotherapy',
          content: `Radiotherapy is the most effective single adjuvant after keloid excision. Ionising radiation reduces fibroblast proliferation and angiogenesis in the healing wound. It is given **postoperatively, starting within 24–72 hours of excision** (ideally within the first day or two), because its target is the new fibroblastic response.

Doses vary between centres. Published protocols use total doses in the range of about 10–20 Gy in a few fractions, often adjusted to site. The Japan Scar Workshop recommendations, for example, use lower doses for the earlobe (about 10 Gy in two fractions), higher doses for high-tension sites such as the chest, shoulder and suprapubic area (about 20 Gy in four fractions), and an intermediate dose elsewhere (about 15 Gy in three fractions). Electron beam therapy is usual; brachytherapy is used in some centres.

The theoretical risk of radiation-induced malignancy is very small with these doses but must be discussed. Radiotherapy is generally **avoided in children and adolescents**, in pregnancy, and near radiosensitive organs such as the thyroid and breast where possible. Primary radiotherapy without excision is used occasionally for unresectable keloids in adults. In Nigeria, access is limited to a few radiotherapy centres, and the need to start within a day or two of surgery requires coordination before the operation is booked.`,
        },
      ],
    },
    {
      title: 'Surgical treatment',
      content: `Surgery has very different roles in the two conditions. For **hypertrophic scars**, surgery that releases tension (excision with tension-free closure, Z-plasty, W-plasty, grafts and flaps) is often definitive, especially for contractures, and is best done after the scar has matured unless function is threatened. For **keloids**, surgery reduces the bulk of the lesion but is always combined with adjuvant therapy, because excision alone has a recurrence rate of roughly 45–100%.`,
      subsections: [
        {
          title: 'Indications for keloid surgery',
          content: `- Large keloids unlikely to respond to injection alone.
- Pedunculated or dumbbell earlobe keloids, which respond very well to excision with adjuvant treatment.
- Keloids that have failed an adequate course of injections.
- Keloids that are infected, ulcerated, discharging or causing severe symptoms.
- Diagnostic doubt requiring excisional biopsy.

Before surgery, the patient must understand that recurrence is possible even with ideal care, that the adjuvant programme and follow-up are compulsory, and that a recurrence after excision can be larger than the original lesion. Patients who cannot commit to adjuvant therapy and follow-up are better treated with injections alone.`,
        },
        {
          title: 'Principles of keloid excision',
          content: `1. Plan the excision so that closure is **without tension**. On the chest and shoulders this may need local flaps (such as a Z-plasty or a local transposition flap), because a tight linear closure will recur.
2. Choose between **extramarginal** excision (removing all keloid with a margin of normal skin) and **intramarginal** excision (leaving a thin rim of keloid tissue at the edge). Intramarginal excision avoids creating a fresh wound in normal skin and is favoured by many surgeons, but either technique must be followed by adjuvant therapy.
3. For large keloids, the **core excision** or **keloid fillet flap** technique removes the fibrous core and uses the overlying keloid skin as a flap to close the defect, avoiding a larger wound.
4. Handle tissue gently, avoid strangulating sutures and use fine sutures. Deep dermal closure should take the tension.
5. **Inject triamcinolone into the wound edges** at the end of the operation in most protocols.
6. Arrange **postoperative adjuvant therapy** before the day of surgery: radiotherapy within 24–72 hours, or serial triamcinolone injections starting at about two to four weeks, combined with pressure and silicone.
7. Send the specimen for histology when the diagnosis is in any doubt.`,
        },
        {
          title: 'Counselling and consent before keloid surgery',
          content: `Consent for keloid surgery is a conversation about a long programme, not a single operation. The patient should hear, and the notes should record, the following:

- The aim is control and improvement, not a guaranteed cure. Recurrence can occur even with ideal treatment.
- A recurrence after excision can be larger than the original keloid, especially if the adjuvant programme is not completed.
- The adjuvant plan (radiotherapy, serial injections, pressure, silicone) and its own side effects, including hypopigmentation and atrophy from steroid and the small theoretical cancer risk from radiotherapy.
- The follow-up commitment of at least one to two years, and the need to return early at the first sign of itch or thickening.
- The cost of the whole programme, which in our setting the patient often pays directly, so that treatment is not abandoned halfway.
- Avoidance of new wounds, piercings and cosmetic procedures in high-risk sites.

Dated photographs taken before surgery form part of the record and help the patient judge the result honestly.`,
        },
        {
          title: 'Earlobe keloids',
          content: `Earlobe keloids are among the commonest keloids we treat and have the best outcomes. They are usually anterior, posterior or dumbbell (through and through) after piercing.

- Small lesions may respond to intralesional triamcinolone alone.
- Larger or pedunculated lesions are excised, preserving the earlobe contour; a fillet of keloid skin can be used to reconstruct the lobe.
- After excision, triamcinolone is injected at the end of surgery and repeated at intervals, and a **pressure earring** is worn for many months.
- Radiotherapy is reserved for recurrent or resistant cases in adults.
- Patients must be advised **never to pierce the ears again**, including the other ear and the upper ear. Parents of girls with a family history of keloids should be counselled before ear piercing.`,
        },
        {
          title: 'Surgery for hypertrophic scars and contractures',
          content: `For a mature linear hypertrophic scar, excision with careful layered closure, often reorienting the scar with **Z-plasty** or **W-plasty** so that it lies along the lines of minimal tension, can give a fine scar.

For **burn contractures**, the principle is to release the contracture fully and replace the missing skin:

- Linear bands are released with single or multiple **Z-plasties**, or with jumping man (five flap) plasties.
- Broad contractures need incisional release and resurfacing with a **split or full thickness skin graft**, or a **local or regional flap** when vital structures are exposed or across major joints.
- Postoperative splinting, physiotherapy and pressure garments are continued for months.
- Contractures that threaten function (eyelid ectropion with exposure keratitis, microstomia, neck contractures affecting the airway, hand contractures in a growing child) should be released without waiting for full scar maturation.

Scar tissue left in the wound bed after release can itself become hypertrophic again, so the postoperative pressure programme is as important as the operation.`,
        },
      ],
    },
    {
      title: 'Management algorithms',
      content: `The following algorithms bring together the treatments above. They are based on the international recommendations and Japan Scar Workshop consensus and are adapted to the resources available in a Nigerian teaching hospital. All plans include patient education, photographs and follow-up, and all require consistent adherence over many months.`,
      subsections: [
        {
          title: 'Linear hypertrophic scar',
          content: `1. Confirm the diagnosis: raised, red, within the wound boundary, appeared within weeks.
2. Start silicone gel or sheeting with tape support and massage, and continue for at least two to three months.
3. If the scar is still raised and symptomatic after about one to three months, add intralesional triamcinolone every four weeks.
4. If there is a contracture across a joint or the scar is under tension, plan surgical revision with Z-plasty or W-plasty once the scar has matured, or earlier if function is threatened.
5. Continue silicone and tape after any revision.`,
        },
        {
          title: 'Widespread hypertrophic burn scar',
          content: `1. Prevent by early excision and grafting of deep burns.
2. After healing, start pressure garments (worn about 23 hours a day) with silicone inserts, splinting and physiotherapy.
3. Inject persistent thick or itchy areas with triamcinolone in small, divided doses within the safe total dose.
4. Treat itch with emollients and oral antihistamines.
5. Release contractures surgically when they limit function, then resume pressure and splinting.
6. Follow up until scars mature, and refit garments as children grow.`,
        },
        {
          title: 'Minor keloid',
          content: `1. Start intralesional triamcinolone (for example 10–40 mg/mL depending on thickness) every 3–6 weeks.
2. Combine with silicone gel or sheeting.
3. Consider cryotherapy immediately before injection to soften the lesion, after warning about hypopigmentation.
4. If response is poor after several sessions, add or switch to 5-FU combined with triamcinolone (not in pregnancy).
5. Reserve excision for lesions that fail, followed by the full adjuvant programme.`,
        },
        {
          title: 'Major or recurrent keloid',
          content: `1. Counsel thoroughly about recurrence, the need for adjuvant therapy and the follow-up commitment.
2. Arrange adjuvant therapy before surgery: radiotherapy within 24–72 hours of excision for adults where available, or serial intralesional injections where it is not.
3. Excise with a tension-free closure (intramarginal or fillet flap techniques for large lesions; flaps for high-tension sites).
4. Inject the wound edges with triamcinolone at the end of the operation.
5. Begin silicone and pressure after epithelialisation; continue for at least 6–12 months.
6. Review regularly for at least one to two years. Inject any early recurrence promptly, when it is small.`,
        },
        {
          title: 'Summary of treatment options',
          content: `| Treatment | Main role | Key cautions |
| --- | --- | --- |
| Silicone gel or sheet | First-line prevention and treatment | Maceration and rash in hot weather |
| Pressure garments or earrings | Burn scars; after earlobe excision | Adherence; garment replacement |
| Intralesional triamcinolone | First-line for keloids; second-line for hypertrophic scars | Atrophy, hypopigmentation, dose limits |
| Intralesional 5-FU with steroid | Resistant keloids | Avoid in pregnancy; pain, ulceration |
| Cryotherapy | Small keloids; before injection | Permanent hypopigmentation in dark skin |
| Excision with adjuvant | Large, pedunculated or resistant keloids | Never alone |
| Postoperative radiotherapy | Adjuvant after keloid excision in adults | Avoid in children and pregnancy; timing within 24–72 hours |
| Z-plasty, grafts, flaps | Contractures and tension-related hypertrophic scars | Postoperative pressure still needed |
| Laser | Redness and thickness of hypertrophic scars | Cost; dyspigmentation in dark skin |`,
        },
      ],
    },
    {
      title: 'Special groups',
      content: `Treatment must be adapted to the patient. The three groups that most often need modification are children, pregnant women and burn survivors, but the elderly and patients with diabetes also deserve care.`,
      subsections: [
        {
          title: 'Children',
          content: `- Hypertrophic burn scars and contractures are the main problem. Early grafting, pressure garments and splinting are essential, and garments must be refitted as the child grows. Tight facial garments can impair growth of the mandible and should be monitored.
- Contractures that interfere with growth or function, such as hand, neck or eyelid contractures, are released early.
- Steroid injections are painful; sedation or general anaesthesia may be needed for young children, and doses must be scaled to body weight.
- **Radiotherapy is generally avoided** in children because of growth and malignancy concerns.
- Counsel families with keloid history to avoid ear piercing, tribal marks and other avoidable wounds.`,
        },
        {
          title: 'Pregnancy and breastfeeding',
          content: `Keloids may enlarge during pregnancy. Most treatments can be deferred until after delivery.

- **5-fluorouracil and radiotherapy are contraindicated** in pregnancy.
- Silicone and pressure are safe.
- Intralesional triamcinolone in small doses has been used, but it is reasonable to defer non-urgent injections until after delivery and to discuss with the obstetric team.
- In known keloid formers, the caesarean section incision should be planned and closed with care, and silicone and tape started early afterwards. Women with abdominal keloids from previous operations should be counselled before further surgery.`,
        },
        {
          title: 'The elderly and patients with diabetes',
          content: `New keloids are uncommon in the elderly. A keloid-like lesion that appears for the first time in an older person, or a change in a long-standing scar, should prompt a biopsy to exclude malignancy such as dermatofibrosarcoma protuberans or squamous cell carcinoma.

In patients with diabetes, steroid injections can raise blood glucose for several days. Monitor glucose, use the lowest effective dose and liaise with the physician. Wound healing after keloid excision may also be slower, so the risk of infection and dehiscence is higher.`,
        },
        {
          title: 'Malignant change in chronic scars',
          content: `**Marjolin ulcer**, named after the French surgeon Jean-Nicolas Marjolin who described ulceration in scars in the 1820s, is an aggressive squamous cell carcinoma (less often basal cell carcinoma or sarcoma) that arises in a chronic wound or unstable scar, classically a burn scar that has broken down repeatedly over many years. It is not a complication of keloids, which are benign and do not undergo malignant change in the usual sense, but it is a complication of chronic unstable hypertrophic burn scars and must be considered whenever an old scar ulcerates or develops a new growth.

Typical features are a slowly growing, often relatively painless ulcer (the scar has few nerve endings) with raised, everted or rolled edges, a long latent period of often decades after the original burn, and a tendency to spread to regional lymph nodes. Prevention is by grafting or flap cover of unstable scars. Any non-healing ulcer in an old scar should be biopsied from the edge, and confirmed malignancy needs wide excision, assessment of regional nodes and reconstruction.`,
        },
      ],
    },
    {
      title: 'Complications, prognosis and follow-up',
      content: `Complications arise both from the scars themselves and from their treatment. Patients need clear information about both before starting a long course of therapy.`,
      subsections: [
        {
          title: 'Complications of the scar',
          content: `- **Itch and pain**, which may disturb sleep and are often the main complaint.
- **Contractures** with loss of function, deformity and growth disturbance in children.
- **Infection** and abscess formation within large keloids, with discharging sinuses and offensive odour.
- **Ulceration** of unstable scars and the rare development of Marjolin ulcer in chronic burn scars.
- **Psychological effects**: low self-esteem, depression, social withdrawal and stigma. Keloids on the face and neck are particularly distressing.`,
        },
        {
          title: 'Complications of treatment',
          content: `| Treatment | Complication | Prevention or management |
| --- | --- | --- |
| Triamcinolone | Atrophy and hypopigmentation | Inject into the lesion, not the fat or normal skin; lower concentration for thin lesions; most atrophy improves over months |
| Triamcinolone | Systemic effects | Respect total dose limits; monitor glucose in diabetes |
| 5-FU | Ulceration, pain, hyperpigmentation | Correct dilution; avoid in pregnancy |
| Cryotherapy | Hypopigmentation, blistering | Warn patient; consider intralesional technique |
| Excision | Recurrence, often larger | Never excise alone; full adjuvant programme |
| Radiotherapy | Pigment change, skin damage, theoretical malignancy | Shield nearby organs; avoid in children and pregnancy |
| Pressure garments | Skin breakdown, facial growth restriction | Regular review and refitting |
| Silicone | Maceration, rash | Wash skin and sheet daily; pause treatment if irritation |`,
        },
        {
          title: 'Prognosis',
          content: `**Hypertrophic scars** have a good prognosis. Many improve spontaneously over one to two years, and most respond to silicone, pressure and steroid. Contractures can usually be corrected surgically, although burn survivors may need several operations during growth.

**Keloids** have a guarded prognosis. They can be controlled and often flattened, but recurrence is common. Excision alone recurs in roughly 45–100% of cases. Excision with postoperative radiotherapy gives the lowest recurrence rates in published series, and excision followed by serial steroid injections also reduces recurrence substantially, although reported figures vary widely with site, follow-up and definitions. Earlobe keloids have the best outcomes and presternal and shoulder keloids the worst.

Follow-up should continue for at least one to two years after the end of treatment, because recurrence may be slow. Patients should be taught to return early at the first sign of thickening or itch, when a small recurrence is easily treated with injection.`,
        },
      ],
    },
    {
      title: 'Practice in resource-limited settings',
      content: `Most patients with abnormal scars in Nigeria pay for their treatment themselves, many live far from a plastic surgery unit, and radiotherapy, lasers and silicone products are expensive or unavailable. Good results are still possible if treatment is planned around what the patient can actually obtain and sustain.`,
      subsections: [
        {
          title: 'Making the most of available tools',
          content: `- **Triamcinolone injections** are the most cost-effective treatment for keloids and are widely available. A clinic that injects accurately, at regular intervals and with proper documentation will achieve a great deal.
- **Paper tape** is a cheap substitute where silicone is not affordable, providing tension relief for months.
- **Locally made pressure garments** can be produced by trained tailors or occupational therapists using elastic fabric, and pressure earrings can be made cheaply.
- **Radiotherapy** should be requested only where the patient can reach a centre within a day or two of surgery. Where it is not available, serial steroid injections are the standard adjuvant.
- Cryotherapy with liquid nitrogen may be available through dermatology services; remember the hypopigmentation risk.`,
        },
        {
          title: 'Education and prevention in the community',
          content: `- Teach primary health workers and families to present burns early, avoid harmful traditional remedies and seek grafting for deep burns.
- Counsel known keloid formers and their families about ear piercing, tribal marks, tattoos and cosmetic procedures.
- Discourage repeated excisions without adjuvant therapy by untrained practitioners, and explain why recurrence follows.
- Encourage surgeons in every specialty to ask about keloids before operating and to close wounds without tension.`,
        },
        {
          title: 'Organising a scar clinic',
          content: `A dedicated scar clinic (or session within the plastic surgery clinic) improves care. It should include:

1. A standard proforma recording diagnosis, site, size, VSS or POSAS score and symptoms.
2. Dated photographs with a ruler at each visit.
3. A written record of the drug, concentration and volume injected at each session, and the total dose per session.
4. Fixed review intervals, usually every four weeks during active treatment.
5. Links with physiotherapy, occupational therapy, radiotherapy, dermatology and clinical psychology.
6. Written information for patients on silicone, pressure and the long time course of treatment.

These simple measures improve adherence, allow honest assessment of what works, and provide data for audit and research in our population, where good local outcome data are still scarce.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A hypertrophic scar stays within the boundary of the original wound; a keloid grows beyond it into normal skin.`,
    `Hypertrophic scars appear within weeks and often regress; keloids may appear months or years later and rarely regress without treatment.`,
    `Both conditions reflect prolonged inflammation and fibroproliferation in the reticular dermis, with excess TGF-β signalling and collagen accumulation.`,
    `Mechanical tension is the main local driver, which explains the predilection for the chest, shoulders and joints.`,
    `Keloids are much more common in people with dark skin and often run in families; the earlobe, presternal area, shoulders and upper back are high-risk sites.`,
    `Diagnosis is clinical; biopsy is reserved for atypical, ulcerated, rapidly growing or late-onset lesions to exclude malignancy such as dermatofibrosarcoma protuberans or squamous cell carcinoma.`,
    `Prevention by tension-free closure, gentle tissue handling, infection control, early grafting of deep burns and early silicone or tape is the most effective strategy.`,
    `Silicone is first-line for prevention and hypertrophic scars; intralesional triamcinolone 10–40 mg/mL every 3–6 weeks is first-line for keloids.`,
    `A keloid must never be excised alone, because recurrence after excision alone is roughly 45–100%.`,
    `Postoperative radiotherapy started within 24–72 hours of excision is the most effective adjuvant in adults, but is avoided in children and pregnancy.`,
    `Pressure garments worn about 23 hours a day until scar maturation are the mainstay for hypertrophic burn scars; pressure earrings after earlobe keloid excision.`,
    `Burn contractures are treated by full release and resurfacing with Z-plasties, grafts or flaps, followed by continued pressure and splinting.`,
    `Document every scar with dated photographs, measurements and a scar scale, and follow up keloids for at least one to two years.`,
  ],

  examTips: [
    `When asked to distinguish a keloid from a hypertrophic scar, lead with the boundary (beyond versus within the wound), then onset, natural history, sites and recurrence after excision; a comparison table scores well.`,
    `If asked how you would manage a keloid, always state that excision alone is contraindicated and describe a combined programme with adjuvant therapy and long follow-up.`,
    `Be ready to name the high-risk sites for keloids and the sites where they are rare (eyelids, palms, soles, mucous membranes).`,
    `Know the doses: triamcinolone acetonide 10–40 mg/mL every 3–6 weeks; silicone at least 12 hours a day for two to three months; pressure garments about 23 hours a day for 6–12 months; radiotherapy within 24–72 hours after excision.`,
    `In a long case or short case of a burn scar, describe the contracture, its effect on function and growth, and plan both release and postoperative pressure; mention Marjolin ulcer for chronic unstable scars.`,
    `For a keloid-like lesion without a history of injury, or new in an older patient, say you would biopsy to exclude dermatofibrosarcoma protuberans and other malignancy.`,
    `Mention the role of TGF-β, myofibroblasts and mechanical tension when asked about pathogenesis; examiners at Part I expect basic science links.`,
  ],

  clinicalPearls: [
    `The active part of a keloid is its red, itchy, advancing edge; inject the margin as well as the body, and use the edge to judge response.`,
    `If the needle meets little resistance and the tissue does not blanch, you are probably in the fat; reposition before injecting to avoid atrophy.`,
    `A Luer-lock syringe stops the needle flying off under the high pressure needed to inject dense keloid tissue.`,
    `Warn every dark-skinned patient that steroid injection and especially cryotherapy can leave pale patches; some find this worse than the keloid.`,
    `Book the radiotherapy slot before booking the keloid excision; starting late loses most of the benefit.`,
    `A red, raised scar at six weeks that is softening month by month is usually immature, not a keloid; reassure, start silicone and review.`,
    `Ask every patient about keloids before an elective incision, and move or avoid presternal and shoulder incisions in keloid formers where possible.`,
    `Paper tape along a fresh incision for three to six months is cheap, effective tension relief and is often more affordable than silicone.`,
    `After earlobe keloid excision, advise the patient never to pierce either ear again, including the upper ear cartilage.`,
  ],

  commonMistakes: [
    `Excising a keloid without any adjuvant therapy, leading to recurrence that is often larger than the original lesion.`,
    `Labelling a normal immature scar or a hypertrophic scar as a keloid and starting aggressive treatment, or excising a hypertrophic scar before it has matured without releasing tension.`,
    `Injecting triamcinolone into the subcutaneous fat or surrounding normal skin, causing atrophy and hypopigmentation.`,
    `Exceeding safe total steroid doses at one session, or injecting at intervals that are too short, causing systemic side effects.`,
    `Failing to biopsy an atypical keloid-like lesion, so that dermatofibrosarcoma protuberans or squamous cell carcinoma in a scar is missed.`,
    `Closing incisions in keloid formers under tension, or placing them across high-risk sites when an alternative exists.`,
    `Stopping pressure garments or silicone after a few weeks, before the scar has matured.`,
    `Giving 5-fluorouracil or radiotherapy without excluding pregnancy, or offering radiotherapy to a child.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.`,
    `Neligan PC, editor. Plastic Surgery. 4th ed. London: Elsevier; 2018.`,
    `Mustoe TA, Cooter RD, Gold MH, et al. International clinical recommendations on scar management. Plast Reconstr Surg. 2002;110(2):560–571.`,
    `Gold MH, Berman B, Clementoni MT, Gauglitz GG, Nahai F, Murcia C. Updated international clinical recommendations on scar management: part 1, evaluating the evidence. Dermatol Surg. 2014;40(8):817–824.`,
    `Ogawa R, Akita S, Akaishi S, et al. Diagnosis and treatment of keloids and hypertrophic scars: Japan Scar Workshop Consensus Document 2018. Burns Trauma. 2019;7:39.`,
    `Ogawa R. Keloid and hypertrophic scars are the result of chronic inflammation in the reticular dermis. Int J Mol Sci. 2017;18(3):606.`,
    `Gauglitz GG, Korting HC, Pavicic T, Ruzicka T, Jeschke MG. Hypertrophic scarring and keloids: pathomechanisms and current and emerging treatment strategies. Mol Med. 2011;17(1–2):113–125.`,
    `Sullivan T, Smith J, Kermode J, McIver E, Courtemanche DJ. Rating the burn scar. J Burn Care Rehabil. 1990;11(3):256–260.`,
    `Draaijers LJ, Tempelman FR, Botman YA, et al. The patient and observer scar assessment scale: a reliable and feasible tool for scar evaluation. Plast Reconstr Surg. 2004;113(7):1960–1965.`,
    `Téot L, Mustoe TA, Middelkoop E, Gauglitz GG, editors. Textbook on Scar Management: State of the Art Management and Emerging Technologies. Cham: Springer; 2020.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 22-year-old woman has a firm, raised, itchy lesion on her left earlobe that appeared eight months after ear piercing. It has grown steadily and now measures 3 cm, extending well beyond the piercing site. Which feature most reliably distinguishes this lesion as a keloid rather than a hypertrophic scar?`,
      options: [
        `Itching of the lesion`,
        `Firm, rubbery consistency`,
        `Extension beyond the boundary of the original wound`,
        `Hyperpigmentation of the surface`,
        `Age of the patient at presentation`,
      ],
      correctAnswer: 2,
      explanation: `The defining feature of a keloid is growth beyond the boundary of the original wound into normal skin. Hypertrophic scars, however thick, stay within the wound boundary. Itching and a firm consistency occur in both conditions and do not discriminate. Hyperpigmentation is common in scars in dark skin of either type. Young adult age is typical for keloids but hypertrophic scars also occur at this age, so it supports rather than defines the diagnosis.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man asks for removal of a 4 cm presternal keloid that began after acne five years ago. He lives near a hospital with a radiotherapy centre and is keen on surgery. Which plan is most likely to give a lasting result?`,
      options: [
        `Excision with tension-free closure, triamcinolone into the wound edges, radiotherapy within 24–72 hours, then silicone and follow-up`,
        `Wide excision with a 1 cm margin of normal skin and primary closure under tension, without adjuvant therapy`,
        `Excision and split skin grafting of the defect, without adjuvant therapy`,
        `Cryotherapy alone repeated monthly`,
        `Excision followed by radiotherapy starting six weeks after the operation`,
      ],
      correctAnswer: 0,
      explanation: `A presternal keloid is in a high-tension, high-recurrence site, and excision alone recurs in roughly half to almost all cases. The best results come from tension-free excision combined with early postoperative radiotherapy within 24–72 hours, wound-edge steroid and silicone. Wide excision under tension creates a bigger wound and invites a bigger recurrence. Grafting without adjuvant therapy still recurs, often at the graft edges. Cryotherapy alone is unsuitable for a large lesion. Radiotherapy delayed six weeks misses the early fibroblastic response it targets.`,
    },
    {
      id: 'q3',
      question: `A 6-year-old boy sustained a scald to the front of his chest and neck. The wounds were treated with dressings at home and took five weeks to heal. Which single factor most strongly predicts that he will develop hypertrophic scarring?`,
      options: [
        `His age`,
        `His male sex`,
        `The anatomical site of the burn`,
        `The type of burn (scald rather than flame)`,
        `The time taken for the wounds to heal`,
      ],
      correctAnswer: 4,
      explanation: `The time to healing is the strongest predictor of hypertrophic burn scarring: burns that heal within about two to three weeks rarely scar badly, whereas those that take longer frequently do. Healing over five weeks implies deep dermal injury healing by secondary intention. Childhood and the chest and neck site add risk but are less predictive than healing time. Sex has little effect. Scalds are often more superficial than flame burns, so the burn type alone is not the main predictor here.`,
    },
    {
      id: 'q4',
      question: `A house officer is injecting triamcinolone acetonide 40 mg/mL into a keloid on a patient's shoulder. The plunger moves very easily and the overlying skin does not blanch. What is the most appropriate action?`,
      options: [
        `Continue injecting, as easy flow indicates good distribution`,
        `Withdraw slightly and redirect the needle into the dense dermal tissue of the keloid`,
        `Switch to a larger bore needle to increase the volume injected`,
        `Inject the remaining dose into the normal skin around the keloid`,
        `Abandon the injection and refer for excision`,
      ],
      correctAnswer: 1,
      explanation: `Easy flow without blanching suggests the needle is in subcutaneous fat rather than the keloid. Steroid deposited in fat or normal skin causes atrophy and hypopigmentation, so the needle should be repositioned into the dense lesion where resistance and blanching confirm the correct plane. Continuing or injecting normal skin causes avoidable atrophy. A larger needle makes injection more painful and does not correct the plane. Abandoning treatment is unnecessary because the problem is technical.`,
    },
    {
      id: 'q5',
      question: `A 25-year-old woman with a known history of keloids requires an elective excision of a benign breast lump. Which measure is most important in reducing her risk of a keloid at the incision?`,
      options: [
        `Prescribing oral antibiotics for two weeks after surgery`,
        `Closing the skin with interrupted non-absorbable sutures left for three weeks`,
        `Applying a pressure dressing for 24 hours only`,
        `Tension-free layered closure followed by tape or silicone once the wound has healed`,
        `Routine postoperative radiotherapy to the incision`,
      ],
      correctAnswer: 3,
      explanation: `In keloid formers, the incision should be planned along lines of minimal tension, closed in layers so that the deep dermis carries the tension, and supported with tape or silicone for months after epithelialisation. Prolonged antibiotics do not prevent keloids. Non-absorbable sutures left for three weeks create suture tracks and inflammation. A 24-hour dressing is far too short to influence scarring. Radiotherapy is not used routinely for prevention after an ordinary first incision, and the breast is a radiosensitive organ.`,
    },
    {
      id: 'q6',
      question: `A 58-year-old man presents with a 6 cm firm, nodular plaque on the back of his trunk that has grown slowly over three years. He recalls no injury and has no other scars. It was excised elsewhere two years ago and has recurred. What is the most appropriate next step?`,
      options: [
        `Deep incisional biopsy for histology`,
        `Intralesional triamcinolone every four weeks`,
        `Silicone sheeting for three months`,
        `Re-excision with immediate radiotherapy`,
        `Cryotherapy to the whole lesion`,
      ],
      correctAnswer: 0,
      explanation: `A keloid-like lesion with no history of injury, arising in later life, nodular in form and recurring after excision, raises concern about dermatofibrosarcoma protuberans. Diagnosis must be established by a deep biopsy before any further treatment. Steroid injection, silicone and cryotherapy would delay diagnosis of a malignancy that needs wide excision with clear margins. Re-excision with radiotherapy treats it as a keloid without confirming the diagnosis, risking inadequate oncological surgery.`,
    },
    {
      id: 'q7',
      question: `Which molecular abnormality is most central to the excessive collagen deposition seen in hypertrophic scars and keloids?`,
      options: [
        `Reduced fibroblast responsiveness to growth factors`,
        `Excess matrix metalloproteinase activity in the scar`,
        `Increased TGF-β1 and TGF-β2 signalling through the Smad pathway`,
        `Increased TGF-β3 relative to TGF-β1`,
        `Accelerated apoptosis of myofibroblasts`,
      ],
      correctAnswer: 2,
      explanation: `TGF-β1 and TGF-β2 drive fibroblast proliferation, collagen synthesis and myofibroblast differentiation, and their signalling through Smad proteins is enhanced in abnormal scars. Fibroblasts in keloids are more, not less, responsive to growth factors. Excess metalloproteinase activity would increase collagen breakdown and reduce scarring. A higher TGF-β3 to TGF-β1 ratio is associated with scarless fetal healing. Myofibroblasts persist in hypertrophic scars because apoptosis fails, not because it is accelerated.`,
    },
    {
      id: 'q8',
      question: `A 28-year-old woman who is 16 weeks pregnant has a painful, growing keloid on her abdominal wall from a previous caesarean section. She asks for the most effective treatment now. What is the most appropriate advice?`,
      options: [
        `Intralesional 5-fluorouracil combined with triamcinolone every two weeks`,
        `Excision followed by radiotherapy within 48 hours`,
        `Excision with primary closure during pregnancy`,
        `Contact cryotherapy every two weeks`,
        `Silicone and symptomatic care now, with definitive treatment planned after delivery`,
      ],
      correctAnswer: 4,
      explanation: `Keloids often enlarge in pregnancy, and most treatment can safely wait until after delivery. Silicone and simple symptomatic care are safe meanwhile. 5-fluorouracil and radiotherapy are contraindicated in pregnancy. Elective excision during pregnancy offers no advantage, still needs adjuvant therapy to avoid recurrence and carries surgical risk. Cryotherapy is not suited to a large abdominal keloid and causes hypopigmentation; it is not the best option while waiting.`,
    },
    {
      id: 'q9',
      question: `A 35-year-old man had a sternotomy for valve surgery nine weeks ago. The scar is red, raised, itchy and 1 cm wide, but remains within the line of the incision and is beginning to soften. What is the most appropriate initial management?`,
      options: [
        `Excision of the scar with primary closure now`,
        `Postoperative radiotherapy to the scar`,
        `Intralesional 5-fluorouracil weekly`,
        `Silicone gel or sheeting with tape support and review`,
        `Laser resurfacing of the whole scar`,
      ],
      correctAnswer: 3,
      explanation: `A raised scar within the wound boundary appearing within weeks is a linear hypertrophic scar, or possibly an immature scar, and silicone with tape support is first-line. Intralesional triamcinolone is added if it persists. Excision of an immature hypertrophic scar under the same tension is likely to recur and is premature. Radiotherapy and 5-FU are reserved for keloids, mainly resistant ones. Laser is expensive, not first-line, and of limited value in dark skin.`,
    },
    {
      id: 'q10',
      question: `A 19-year-old woman has a dumbbell keloid through her right earlobe after piercing. It has not responded to three triamcinolone injections. She cannot reach a radiotherapy centre. What is the most suitable plan?`,
      options: [
        `Excision alone with simple closure and discharge`,
        `Excision preserving lobe contour, triamcinolone at operation and at intervals, and a pressure earring for months`,
        `Wedge excision of the entire earlobe without adjuvant therapy`,
        `Cryotherapy alone every week for six months`,
        `Continued triamcinolone injections into the surrounding normal skin`,
      ],
      correctAnswer: 1,
      explanation: `Earlobe keloids have the best surgical outcomes when excision is combined with adjuvant treatment. Where radiotherapy is not available, serial triamcinolone injections and a pressure earring worn for many months are the standard adjuvants. Excision alone or wedge excision without adjuvant therapy carries a high recurrence rate, and wedge excision also deforms the lobe. Weekly cryotherapy is unsuitable for a large dumbbell lesion and causes hypopigmentation. Steroid in normal skin causes atrophy.`,
    },
    {
      id: 'q11',
      question: `A 4-year-old girl has a mature hypertrophic burn scar band across the front of her elbow, limiting extension to 120 degrees. The scar is pale and soft at either end of a narrow tight band. Which operation is most appropriate?`,
      options: [
        `Intralesional triamcinolone injection of the band`,
        `Release with Z-plasty or multiple Z-plasties, followed by splinting and pressure`,
        `Excision of the band and direct closure in a straight line`,
        `Excision of the band and healing by secondary intention`,
        `Radiotherapy to the elbow region`,
      ],
      correctAnswer: 1,
      explanation: `A narrow linear contracture band with good surrounding skin is the classic indication for Z-plasty, which lengthens the line of contracture and redirects the scar. Postoperative splinting and pressure prevent recurrence. Steroid injection softens scar but does not lengthen a contracture. Straight-line excision and closure reproduces the same tension across the joint. Healing by secondary intention causes further contracture. Radiotherapy is not used in children and does not release contractures.`,
    },
    {
      id: 'q12',
      question: `A 26-year-old man has been receiving intralesional triamcinolone 40 mg/mL every four weeks for a chest keloid. At review there are pale, depressed areas of skin around the lesion with visible small vessels. What is the most likely cause?`,
      options: [
        `Recurrence of the keloid`,
        `Infection at the injection site`,
        `Malignant change in the keloid`,
        `Steroid deposited in the surrounding skin and subcutaneous tissue`,
        `An allergic reaction to the local anaesthetic`,
      ],
      correctAnswer: 3,
      explanation: `Pale, depressed skin with telangiectasia around an injected keloid is the typical picture of steroid-induced atrophy and hypopigmentation, caused by triamcinolone leaking into or being injected into normal skin and fat. Recurrence would present as raised, red, itchy tissue. Infection causes pain, warmth and discharge. Keloids do not undergo malignant change in the usual sense, and malignancy would present as growth or ulceration. Allergy to local anaesthetic causes acute swelling or rash, not atrophy.`,
    },
    {
      id: 'q13',
      question: `A clinic wishes to adopt a quick bedside scale for burn scars that is observer rated and scores vascularity, pigmentation, pliability and height. Which scale is this?`,
      options: [
        `Vancouver Scar Scale`,
        `Patient and Observer Scar Assessment Scale`,
        `Japan Scar Workshop Scar Scale`,
        `Visual analogue scale for pain`,
        `Lund and Browder chart`,
      ],
      correctAnswer: 0,
      explanation: `The Vancouver Scar Scale, described for burn scars, scores vascularity, pigmentation, pliability and height, giving a total of 0–13. POSAS includes a patient component scoring pain and itch as well as observer items. The JSW Scar Scale includes risk factors to classify keloids and hypertrophic scars. A visual analogue scale measures a single symptom. The Lund and Browder chart estimates burn surface area in acute burns, not scar quality.`,
    },
    {
      id: 'q14',
      question: `A 45-year-old man has a large, hypertrophic burn scar on his leg from a childhood burn 30 years ago. Over three months a non-healing ulcer with raised, everted edges has developed in the scar, and he has a palpable inguinal lymph node. What is the most appropriate first step?`,
      options: [
        `Silicone sheeting and compression bandaging`,
        `Intralesional triamcinolone into the ulcer edge`,
        `Split skin graft to the ulcer`,
        `Oral antibiotics for two weeks and review`,
        `Biopsy of the ulcer edge`,
      ],
      correctAnswer: 4,
      explanation: `A chronic ulcer with everted edges in a long-standing burn scar, with an enlarged regional node, suggests Marjolin ulcer, usually a squamous cell carcinoma. Biopsy from the ulcer edge confirms the diagnosis before wide excision and nodal assessment. Silicone, compression and steroid injection delay diagnosis and are inappropriate. Grafting an undiagnosed malignant ulcer leaves the tumour in place. Antibiotics alone treat only secondary infection and waste time.`,
    },
    {
      id: 'q15',
      question: `A 32-year-old man had a shoulder keloid excised and wishes to have postoperative radiotherapy to reduce recurrence. When should radiotherapy begin?`,
      options: [
        `Before the operation, as a single dose`,
        `When the wound has fully matured at six months`,
        `Within 24–72 hours of the excision`,
        `Only when a recurrence is first noticed`,
        `Six weeks after surgery, once sutures are removed`,
      ],
      correctAnswer: 2,
      explanation: `Adjuvant radiotherapy targets the early fibroblastic and angiogenic response in the healing wound and should begin within 24–72 hours of excision, ideally within the first day or two. Preoperative radiotherapy is not the standard approach. Waiting six weeks or six months misses the critical early phase and loses most of the benefit. Treating only when recurrence appears turns an adjuvant into a salvage treatment with poorer results.`,
    },
    {
      id: 'q16',
      question: `A 23-year-old woman with dark skin has a 1 cm keloid on her upper arm. She is considering cryotherapy. Which complication must she be warned about most specifically?`,
      options: [
        `Hypertrophic scarring at the treatment site`,
        `Malignant transformation of the keloid`,
        `Systemic absorption causing Cushingoid features`,
        `Permanent loss of sensation in the arm`,
        `Permanent hypopigmentation at the treatment site`,
      ],
      correctAnswer: 4,
      explanation: `Cryotherapy destroys melanocytes as well as scar tissue, and permanent hypopigmentation is its most important drawback in dark skin, sometimes distressing patients more than the keloid. Hypertrophic scarring at the site is not the characteristic risk. Cryotherapy does not cause malignant change. Cushingoid features are a risk of large steroid doses, not cryotherapy. Superficial cryotherapy of a small lesion does not cause permanent sensory loss in the arm.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old woman's chest keloid has responded poorly to six sessions of triamcinolone 40 mg/mL, and she has developed some atrophy at the edges. She is not pregnant and has no plans for pregnancy. Which intralesional option is most appropriate next?`,
      options: [
        `5-fluorouracil combined with a small proportion of triamcinolone`,
        `Increasing the triamcinolone dose to well above the usual per-session limit`,
        `Injection of local anaesthetic alone`,
        `Hyaluronic acid filler into the atrophic areas only`,
        `Injection of botulinum toxin into the keloid as monotherapy`,
      ],
      correctAnswer: 0,
      explanation: `For keloids resistant to steroid alone, intralesional 5-fluorouracil combined with a small amount of triamcinolone is widely used and reported to be more effective with less atrophy than steroid alone. Exceeding dose limits increases atrophy and systemic risk. Local anaesthetic alone has no antifibrotic effect. Filler treats atrophy but not the keloid. Botulinum toxin has been studied mainly for prevention in facial wounds and is not an established treatment for an established chest keloid.`,
    },
    {
      id: 'q18',
      question: `A burn survivor's hypertrophic scars on the forearm and hand have healed. Which pressure garment regimen is most appropriate?`,
      options: [
        `Worn at night only for one month`,
        `Worn for two hours a day until the scars are pale`,
        `Worn about 23 hours a day until scar maturation, usually 6–12 months or longer`,
        `Worn only during physiotherapy sessions`,
        `Worn continuously for one week, then stopped`,
      ],
      correctAnswer: 2,
      explanation: `Pressure garments work only when worn almost continuously, about 23 hours a day with removal only for bathing, and for the whole period of scar maturation, usually 6–12 months and sometimes up to two years. Night-only use, a few hours a day, or wearing them only during therapy gives insufficient pressure time. A single week is far too short to affect remodelling that continues for months. Garments should be replaced as they lose elasticity.`,
    },
    {
      id: 'q19',
      question: `Which histological feature is most characteristic of a keloid rather than a hypertrophic scar?`,
      options: [
        `Nodules of collagen containing myofibroblasts rich in alpha smooth muscle actin`,
        `Thick, glassy, eosinophilic hyalinised collagen bundles arranged haphazardly`,
        `Fine, wavy collagen fibres parallel to the epidermis`,
        `Predominance of type III collagen`,
        `Abundant hair follicles and sweat glands within the lesion`,
      ],
      correctAnswer: 1,
      explanation: `Thick, glassy, hyalinised (keloidal) collagen bundles arranged in a disorganised pattern are the hallmark of keloids. Collagen nodules containing alpha smooth muscle actin-positive myofibroblasts are typical of hypertrophic scars. Fine, wavy parallel fibres also favour hypertrophic scars. Keloids have a high type I to type III ratio rather than type III predominance. All scars lack adnexal structures such as hair follicles and sweat glands.`,
    },
    {
      id: 'q20',
      question: `A 20-year-old woman with a strong family history of keloids asks whether she can have a second ear piercing in her upper ear cartilage. She has never had a keloid. What is the most appropriate advice?`,
      options: [
        `Piercing is safe because she has never had a keloid`,
        `Piercing is safe if she takes oral antibiotics for a week afterwards`,
        `Piercing is safe if done with a gold stud`,
        `She is at increased risk of a keloid and is best advised to avoid further piercing`,
        `Piercing is safe if she applies steroid cream after it`,
      ],
      correctAnswer: 3,
      explanation: `A family history of keloids is one of the strongest predictors of keloid formation, and piercing, especially of the cartilage, is a common trigger. She should be counselled that the risk is increased and that avoiding further piercing is wise. Never having had a keloid does not remove this genetic risk. Antibiotics, the type of stud and topical steroid have not been shown to prevent keloids after piercing in predisposed people.`,
    },
    {
      id: 'q21',
      question: `A 40-year-old man with type 2 diabetes is starting intralesional triamcinolone for multiple chest keloids. Which precaution is most important?`,
      options: [
        `Use the maximum concentration in every lesion at the first session`,
        `Inject all lesions weekly to speed the response`,
        `Avoid local anaesthetic in the mixture`,
        `Limit the total dose per session and monitor blood glucose after injections`,
        `Stop his oral hypoglycaemic drugs on the day of injection`,
      ],
      correctAnswer: 3,
      explanation: `Intralesional triamcinolone is absorbed systemically and can raise blood glucose for several days, especially with large doses across multiple lesions. The total dose per session should be limited and glucose monitored, with liaison with his physician. Using maximum concentrations everywhere or weekly injections increases systemic and local side effects. Local anaesthetic is safe and improves comfort. Stopping hypoglycaemic drugs would worsen glucose control when steroid is likely to raise it.`,
    },
    {
      id: 'q22',
      question: `During excision of a large shoulder keloid, the surgeon chooses to leave a thin rim of keloid tissue at the margin and closes with the keloid's own skin. What is the main rationale for this approach?`,
      options: [
        `It removes all abnormal fibroblasts and so makes adjuvant therapy unnecessary`,
        `It avoids creating a fresh wound in normal skin, which could stimulate a larger keloid`,
        `It allows the keloid to regress spontaneously after surgery`,
        `It ensures clear margins for histology`,
        `It reduces operative time at the expense of recurrence`,
      ],
      correctAnswer: 1,
      explanation: `Intramarginal excision and the keloid fillet flap technique avoid creating a new wound in normal skin, which in a keloid former could produce a larger keloid, and allow closure with less tension. They do not make adjuvant therapy unnecessary; adjuvant treatment remains essential. Keloids do not regress spontaneously after surgery. Leaving a rim of keloid is the opposite of obtaining clear margins. The aim is better outcome, not shorter operating time.`,
    },
    {
      id: 'q23',
      question: `A 14-year-old girl has a recurrent keloid on her chest after two previous excisions without adjuvant treatment. Her mother asks whether radiotherapy after a further excision would be appropriate. What is the most appropriate response?`,
      options: [
        `Radiotherapy is the first choice in all age groups`,
        `Radiotherapy is safe in children if given before surgery`,
        `Radiotherapy should be given alone without excision`,
        `Radiotherapy is acceptable if the chest is shielded`,
        `Radiotherapy is generally avoided in children; plan injections, silicone and pressure, with any surgery combined with steroid adjuvant`,
      ],
      correctAnswer: 4,
      explanation: `Radiotherapy is generally avoided in children and adolescents because of concerns about growth and radiation-induced malignancy, especially near the breast and thyroid. Management should rely on intralesional steroid, silicone and pressure, with any excision combined with steroid adjuvant and long follow-up. Radiotherapy is not first choice in all ages, and giving it before surgery or alone does not remove the risk. Shielding the chest is impossible when the chest itself is the treatment field.`,
    },
    {
      id: 'q24',
      question: `A 27-year-old man of African descent has had a keloid on his chest for six years. Which feature of the lesion's behaviour is most typical?`,
      options: [
        `Slow continued growth without spontaneous regression`,
        `Spontaneous flattening within 12 months of onset`,
        `Rapid regression after puberty`,
        `Conversion into a mature, flat scar without treatment`,
        `Metastasis to regional lymph nodes`,
      ],
      correctAnswer: 0,
      explanation: `Keloids rarely regress without treatment and often continue to grow slowly for years, extending along lines of tension on the chest. Spontaneous flattening within a year and maturation to a flat scar are features of hypertrophic or immature scars, not keloids. Keloids commonly begin or worsen around puberty rather than regressing then. Keloids are benign and do not metastasise; nodal enlargement would suggest another diagnosis.`,
    },
    {
      id: 'q25',
      question: `A teaching hospital in a rural region has no radiotherapy, lasers or reliable supply of silicone. A young woman has a 2 cm keloid on her jaw. Which approach offers the best balance of effectiveness and affordability?`,
      options: [
        `Excision alone with careful closure`,
        `Repeated cryotherapy every week until flat`,
        `Serial intralesional triamcinolone every 3–6 weeks with paper tape support and photographic follow-up`,
        `Referral abroad for laser treatment`,
        `Oral corticosteroids for three months`,
      ],
      correctAnswer: 2,
      explanation: `Intralesional triamcinolone is cheap, widely available and the first-line treatment for keloids, and paper tape offers affordable tension relief where silicone is unavailable. Regular photographic follow-up shows response and guides further treatment. Excision alone has a very high recurrence rate. Weekly cryotherapy risks permanent hypopigmentation on the face. Laser abroad is costly and not first-line. Oral corticosteroids have unacceptable systemic effects and no established role in keloid treatment.`,
    },
  ],
};

export default article;
