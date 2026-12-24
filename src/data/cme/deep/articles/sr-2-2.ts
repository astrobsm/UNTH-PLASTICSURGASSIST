import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Pressure Ulcer (Pressure Injury) Reconstruction',
  overview: `A pressure ulcer, now called a pressure injury in the terminology of the National Pressure Injury Advisory Panel (NPIAP), is localised damage to the skin and underlying soft tissue, usually over a bony prominence or related to a medical device, that results from intense or prolonged pressure, or pressure combined with shear. It is one of the oldest problems in medicine and still one of the most humbling for the reconstructive surgeon. The wound that presents on the skin is only the tip of a cone of necrosis whose base lies on bone, and the patient who carries it usually has a chronic condition (spinal cord injury, stroke, advanced age, critical illness or neurological disease) that will continue to generate pressure long after the flap has healed.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, pressure ulcers are examined in three ways. The first is knowledge of the science: the pressure–time relationship described by Kosiak, the greater vulnerability of muscle than skin, the roles of shear, microclimate and reperfusion injury, and the staging system. The second is judgement about selection: which patient should have surgery, which should not, and what must be corrected before the first incision. The third is operative planning: excising the ulcer and its bursa, managing bone and osteomyelitis, and choosing a flap for the sacrum, ischium or trochanter that is durable now and preserves options for the recurrence that will very often follow.

The single most important lesson of this lecture is that pressure ulcer surgery is a team operation performed on a whole patient, not a flap performed on a hole. Surgery succeeds when the cause has been removed, the patient is nourished, spasm and contracture are controlled, the wound is free of faecal soiling, infected bone has been dealt with, and the patient and carers have the equipment, knowledge and motivation to relieve pressure for the rest of their lives. When those conditions are not met, even a technically perfect flap will break down. The lecture moves from definitions, epidemiology and pathophysiology through classification and risk assessment, investigation, non-operative care and optimisation, to operative principles, site-specific flaps, postoperative care, complications, recurrence, special groups and practice in resource-limited settings such as ours.`,
  learningObjectives: [
    'Define pressure injury using current NPIAP terminology and describe the pressure–time, shear and microclimate mechanisms of tissue damage',
    'Stage pressure injuries accurately with the NPIAP 2016 system, including unstageable, deep tissue and device-related injuries, and compare it with older systems such as Shea',
    'Assess risk with validated scales (Braden, Waterlow, Norton) and plan prevention for at-risk inpatients and community patients',
    'Investigate a deep pressure ulcer appropriately, including the diagnosis of underlying osteomyelitis by bone biopsy and imaging, and screen for Marjolin ulcer',
    'Select patients for surgery and optimise nutrition, spasticity, contracture, continence, infection, smoking and psychosocial factors before reconstruction',
    'Describe the operative steps of ulcer excision, bursectomy and ostectomy, and the dangers of excessive ischiectomy',
    'Choose appropriate flaps for sacral, ischial, trochanteric and other ulcers, and plan for future recurrence when designing the first flap',
    'Manage the postoperative period, graduated sitting protocol, complications and recurrence, and adapt care to resource-limited settings',
  ],
  sections: [
    {
      title: 'Definitions, Terminology and History',
      content: `The vocabulary of pressure ulcers has changed repeatedly, and examiners expect you to know both the current terms and the older ones that still fill textbooks and case notes.`,
      subsections: [
        {
          title: 'Current definition and terms',
          content: `The NPIAP revised its staging system in 2016 and replaced the word "ulcer" with "injury". Its definition is: a pressure injury is localised damage to the skin and underlying soft tissue usually over a bony prominence or related to a medical or other device; it can present as intact skin or an open ulcer and may be painful; it occurs as a result of intense and/or prolonged pressure or pressure in combination with shear; and the tolerance of soft tissue for pressure and shear may be affected by microclimate, nutrition, perfusion, co-morbidities and the condition of the soft tissue.

The change of word was deliberate. Stage 1 lesions and deep tissue injuries have intact skin, so calling them "ulcers" was inaccurate. The European Pressure Ulcer Advisory Panel (EPUAP) and the international guideline of 2019 use the combined phrase "pressure ulcer/injury". In examinations either term is acceptable provided you use it consistently and know why the change was made.

Older terms you will meet:

- **Decubitus ulcer**, from the Latin decumbere (to lie down). It is inaccurate because many ulcers, notably ischial ones, arise from sitting rather than lying.
- **Bed sore**, a lay term with the same flaw.
- **Pressure sore**, still widely used in British and Nigerian practice.

Two related categories were added in 2016. A **medical device related pressure injury** results from a device used for diagnosis or treatment (nasogastric tubes, oxygen masks, endotracheal tube ties, plaster casts, splints, cervical collars, urinary catheters) and generally conforms to the shape of the device; it is staged with the same system. A **mucosal membrane pressure injury** occurs on mucosa under a device and cannot be staged because the histology of mucosa does not match the stages.`,
        },
        {
          title: 'Historical milestones',
          content: `Pressure ulcers have been described in Egyptian mummies. The French neurologist Charcot in the nineteenth century believed they were neurotrophic, a direct consequence of nerve damage, a view later disproved. Modern understanding rests on a small number of landmark studies:

- Landis in 1930 measured capillary pressure by micropuncture and found it to be about 32 mmHg at the arteriolar end and lower at the venous end. This figure became the "capillary closing pressure" quoted in every textbook, although it was measured in the fingertip nail fold and is not a true threshold for injury.
- Kosiak in 1959 and 1961 showed in dogs and rats that tissue damage depends on both pressure and time, with an inverse relationship: high pressures cause damage quickly, low pressures only after long periods. He also showed that intermittent relief of pressure greatly reduced damage.
- Daniel, Priest and Wheatley in 1981 used a pig model to show that muscle is damaged before skin, at lower pressures and shorter durations.
- Conway and Griffith in 1956 established the surgical principles of radical excision of the ulcer and bursa, removal of the underlying bony prominence and cover with a large, well-padded flap whose suture line lies away from the pressure point.
- The introduction of musculocutaneous flaps in the 1970s and early 1980s (Mathes, Nahai, Vasconez, Hurwitz and colleagues) and later perforator flaps (Koshima and others in the 1990s) transformed the options available.

These names matter because the principles they established (pressure–time, muscle vulnerability, bursectomy, ostectomy and durable padded cover) are still the backbone of management.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Burden',
      content: `Pressure injuries occur across every setting: acute hospitals, intensive care units, long-term care facilities and the community. Reported prevalence and incidence vary widely between studies because of differences in population, definition, whether stage 1 lesions are counted, and the method of survey. Rather than memorising a single figure, the resident should understand which groups carry the highest risk and why.`,
      subsections: [
        {
          title: 'Who gets pressure injuries',
          content: `The groups at highest risk are:

- **People with spinal cord injury (SCI).** Loss of sensation removes the warning signal of discomfort, loss of motor function prevents spontaneous shifting, and autonomic changes, spasm, contracture and incontinence add further risk. Most people with SCI will develop at least one pressure ulcer during their lifetime, and pressure ulcers are a leading cause of rehospitalisation after SCI.
- **Elderly and frail patients**, especially after hip fracture, stroke or with dementia, in whom immobility, poor nutrition, thin skin and incontinence combine.
- **Critically ill patients** in intensive care, who are sedated, ventilated, oedematous, hypotensive and on vasopressors, and who have many devices.
- **Patients with neurological disease**: multiple sclerosis, spina bifida (myelomeningocele), cerebral palsy, Parkinson disease, peripheral neuropathy and leprosy.
- **Patients in theatre** for long operations, who may develop injuries that appear two or three days later.
- **Neonates and children** in intensive care, in whom device injuries (nasal prongs, probes) and occipital injuries predominate.

Site distribution reflects posture. In hospital populations who are largely supine, the sacrum and heel are the commonest sites. In wheelchair users with SCI, the ischial tuberosity is the commonest site, followed by the sacrum and trochanter. Trochanteric ulcers occur in patients nursed on their side and in those with spastic lower limbs that roll to one side.`,
        },
        {
          title: 'The Nigerian and West African picture',
          content: `National prevalence data for pressure injuries in Nigeria are not available, and the resident should be careful not to quote figures that do not exist. What is consistently reported from Nigerian and West African teaching hospitals is a pattern rather than a number:

- Traumatic SCI is mainly caused by road traffic crashes (motorcycles and commercial vehicles in particular), falls from height (including from trees and buildings) and, in some regions, violence. Victims are typically young men in their economically productive years.
- Pressure ulcers frequently develop during the acute admission itself, sometimes before transfer to a specialist unit, because of delays in presentation, shortage of nurses to turn patients, lack of pressure-redistributing mattresses, and long waits for spinal fixation.
- Patients often present late with large, deep, infected stage 4 ulcers, with osteomyelitis, anaemia and hypoalbuminaemia, and sometimes with multiple ulcers.
- Rehabilitation and community follow-up services are limited, wheelchairs and pressure-relieving cushions are expensive, and many patients return to homes that are not accessible, which drives recurrence.

The cost of a pressure ulcer to a Nigerian family, who usually pay out of pocket for dressings, antibiotics, blood, theatre and prolonged admission, is very large relative to income. This is part of why prevention, which is cheap, is far more valuable than reconstruction, which is expensive and often temporary.`,
        },
        {
          title: 'Why the burden matters',
          content: `Pressure injuries cause pain, infection, sepsis, osteomyelitis, prolonged hospital stay, loss of independence and social isolation, and they are associated with increased mortality, although much of that association reflects the severity of the underlying illness. Many health systems regard a hospital-acquired stage 3 or stage 4 pressure injury as a preventable adverse event and a marker of the quality of nursing care. For the reconstructive surgeon, the burden matters because the operation is only one step in a long pathway, and the surgeon who understands the whole pathway will choose and time surgery much better.`,
        },
      ],
    },
    {
      title: 'Pathophysiology',
      content: `Pressure injury results from the interaction of external mechanical loads with tissues whose tolerance has been reduced by intrinsic factors. Four mechanisms operate together: direct ischaemia from pressure, deformation of cells, shear and friction, and the microclimate of the skin, with reperfusion injury and impaired lymphatic flow adding to the damage.`,
      subsections: [
        {
          title: 'Pressure and time',
          content: `When a person lies or sits, body weight is transmitted through the bony skeleton to the support surface, and the soft tissue between bone and surface is compressed. Pressure is highest at the bone–muscle interface and lowest at the skin, so the pressure gradient is cone-shaped, with its apex at the bone. Interface pressures under the ischial tuberosities of a seated person on a hard surface can exceed 100 mmHg, far above capillary pressure.

Kosiak's work showed an inverse, roughly hyperbolic relationship between pressure and the time needed to cause damage. Three practical conclusions follow:

- No single "safe" pressure exists; what matters is the combination of magnitude and duration.
- Relief of pressure at intervals allows reperfusion and greatly reduces injury, which is the basis of turning schedules and pressure-relief manoeuvres.
- A patient who cannot feel or move cannot perform that relief and depends entirely on others or on equipment.

The figure of 32 mmHg is best understood as a historical reference point, not as a true threshold. Modern guidelines therefore emphasise individualised repositioning and support surfaces rather than a fixed pressure target.`,
        },
        {
          title: 'Why muscle dies first',
          content: `Muscle has a higher metabolic rate than skin and fat and is more vulnerable to ischaemia and to deformation. Experimental studies, including those of Daniel and colleagues, showed that muscle necrosis occurs at lower pressures and shorter durations than skin necrosis. Combined with the cone-shaped distribution of pressure, this explains the classic "iceberg" or "cone" pattern of the deep pressure ulcer: a small skin opening overlies a wide cavity of necrotic fat and muscle extending down to bone.

Two clinical consequences follow. First, the visible wound always underestimates the extent of disease, so the surgeon must probe, palpate and plan to excise much more tissue than the skin opening suggests. Second, a deep tissue injury, appearing as purple or maroon discoloration of intact skin, may evolve rapidly into a large full-thickness ulcer even when pressure is removed, because the deep damage has already occurred.

Cell deformation itself, independent of ischaemia, also damages cells: sustained strain of muscle cells disrupts the cytoskeleton and cell membrane within a relatively short time. This is why both the magnitude of deformation (determined by the shape of the bone and the thickness of padding) and the duration matter.`,
        },
        {
          title: 'Shear, friction and microclimate',
          content: `**Shear** is a force parallel to the skin surface. When the head of the bed is raised, the body slides down while the sacral skin is held by friction against the sheet, so deep tissues move relative to the skin. Perforating vessels running from the deep fascia to the skin are stretched, angulated and occluded. Shear reduces the pressure needed to cause ischaemia and is a major cause of sacral and coccygeal ulcers with undermining. Patients nursed with the head of the bed raised above 30 degrees, or who slump in chairs, are at particular risk.

**Friction** is the resistance between two surfaces moving against each other. On its own it causes superficial abrasion, but it is the mechanism by which shear is transmitted. Dragging rather than lifting a patient during repositioning causes friction injury.

**Microclimate** refers to the temperature and humidity at the skin–surface interface. Moisture from sweat, urine and faeces macerates the stratum corneum, increases the coefficient of friction and lowers tissue tolerance. Raised skin temperature increases metabolic demand. Incontinence-associated dermatitis is a separate condition from a pressure injury, but the two often coexist and are frequently confused.`,
        },
        {
          title: 'Reperfusion and intrinsic factors',
          content: `When pressure is relieved after a period of ischaemia, reperfusion generates oxygen free radicals and an inflammatory response that may cause more damage than the ischaemia alone. Repeated cycles of loading and unloading, as in a patient turned irregularly, can therefore produce cumulative injury. Lymphatic flow is also impaired by pressure, allowing metabolic waste to accumulate.

Intrinsic factors that reduce tissue tolerance include:

- Sensory loss and immobility (SCI, stroke, sedation, coma).
- Poor perfusion: hypotension, vasopressors, peripheral arterial disease, diabetes, smoking.
- Malnutrition and loss of subcutaneous padding; low body mass index; anaemia.
- Advanced age with thinner dermis, flattened rete ridges and reduced elasticity.
- Spasticity, which causes repeated shearing and adopts abnormal postures, and contractures, which concentrate load on small areas.
- Oedema, which increases the diffusion distance for oxygen.
- Denervation itself, which alters skin collagen and blood flow regulation.
- Fever and sepsis, which increase metabolic demand.

Once the ulcer is open, it is colonised by skin and gut flora, and in sacral and ischial ulcers by faecal organisms. Infection spreads into the bursa, the surrounding fascial planes, the hip joint (from trochanteric or ischial ulcers) and the underlying bone. A chronic ulcer is also inflamed: it sits in a state of persistent inflammation with high protease activity, senescent fibroblasts and biofilm, which is why many deep ulcers do not heal even when pressure is removed.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Common Sites',
      content: `Reconstruction requires a clear picture of the anatomy around the sacrum, ischial tuberosity and greater trochanter, and of the blood supply of the flaps that are raised from the buttock and thigh.`,
      subsections: [
        {
          title: 'Sacrum and coccyx',
          content: `The sacrum lies subcutaneously in the midline with only skin and a thin layer of fat over its posterior surface, flanked by the gluteus maximus muscles arising from the posterior iliac crest, sacrum, coccyx and sacrotuberous ligament. Sacral ulcers arise in supine patients and in those exposed to shear when sitting up in bed. The bone is closely related to the dural sac in the upper segments (the sac usually ends at about the level of the second sacral segment) and to the rectum anteriorly; aggressive sacral ostectomy risks opening the dura and causing a cerebrospinal fluid leak, and deep debridement in the low midline risks the rectum.

The buttock skin is supplied by perforators from the superior gluteal artery (emerging above piriformis) and the inferior gluteal artery (emerging below piriformis), and medially by parasacral and lumbar perforators. The gluteus maximus is a Mathes–Nahai type III muscle with two dominant pedicles, the superior and inferior gluteal arteries. It is innervated by the inferior gluteal nerve. In an ambulatory patient, gluteus maximus is an important hip extensor and should be preserved or only partly used, which is one reason fasciocutaneous and perforator flaps are preferred in walking patients.`,
        },
        {
          title: 'Ischial tuberosity and perineum',
          content: `The ischial tuberosity bears most of the weight in sitting. In the standing position it is covered by the lower border of gluteus maximus, but in sitting the muscle slides upwards and the tuberosity is covered only by fat, a bursa and skin. Ischial ulcers are therefore classically sitting ulcers in wheelchair users.

Important relations include the hamstring origins (semimembranosus, semitendinosus and biceps femoris long head) from the tuberosity, the sciatic nerve lateral to it, the pudendal vessels and nerve in Alcock canal medially, and the membranous and bulbar urethra anteromedially in the perineum. Ischial ulcers can track into the perineum, scrotum, urethra and hip joint. The posterior thigh is supplied by the descending branch of the inferior gluteal artery accompanying the posterior cutaneous nerve of the thigh, and by perforators of the profunda femoris through the hamstrings. The gracilis, a type II muscle, is supplied by the medial circumflex femoral artery (a branch of the profunda) entering about 8–10 cm below the pubic tubercle.`,
        },
        {
          title: 'Greater trochanter and lateral thigh',
          content: `The greater trochanter is a prominent subcutaneous bone on the lateral hip. Trochanteric ulcers arise in side-lying patients, in those with flexion and adduction contractures, and in those with spasticity. They often communicate with a large bursa and may extend into the hip joint, causing septic arthritis and destruction of the femoral head.

The tensor fasciae latae (TFL) is a type I muscle supplied by the ascending branch of the lateral circumflex femoral artery entering its deep surface about 8–10 cm below the anterior superior iliac spine. Its overlying skin, supplied through the muscle and fascia lata, can be raised as a long flap down the lateral thigh, and it can carry sensation from the lateral femoral cutaneous nerve (L2–L3) in patients whose lesions are below that level. The vastus lateralis (type I, descending branch of the lateral circumflex femoral artery) and the anterolateral thigh flap based on its perforators provide other options. The rectus femoris (type I) can also be used but its loss weakens knee extension in walking patients.`,
        },
        {
          title: 'Vascular territory and flap design',
          content: `The buttock and thigh form a rich network of perforators linked by choke vessels, which explains the reliability of large rotation and advancement flaps in this region. Three design consequences follow:

- Large, broad-based flaps from the buttock and thigh survive well even when raised as fasciocutaneous units.
- A flap should be designed so that its suture line does not lie over the bony prominence and so that it can be re-advanced or re-rotated if the ulcer recurs.
- Flaps should not be designed across or through scars from previous surgery without checking that the pedicle is intact, and incisions for one flap should not burn bridges for the next.`,
        },
      ],
    },
    {
      title: 'Classification and Staging',
      content: `Staging describes the depth of tissue destruction at the time of examination. It is used to communicate, plan treatment and monitor quality of care. It is not reversible in the sense of "reverse staging": a healing stage 4 ulcer remains a healing stage 4 ulcer, because granulation and scar do not restore the original layers.`,
      subsections: [
        {
          title: 'NPIAP 2016 staging system',
          content: `| Category | Description | Key features |
|---|---|---|
| Stage 1 | Non-blanchable erythema of intact skin | Localised redness that does not blanch; may look different in darkly pigmented skin; colour changes do not include purple or maroon |
| Stage 2 | Partial-thickness skin loss with exposed dermis | Wound bed is viable, pink or red, moist; may be an intact or ruptured serum-filled blister; no fat, granulation, slough or eschar |
| Stage 3 | Full-thickness skin loss | Fat visible; granulation tissue and rolled edges often present; slough or eschar may be present; undermining and tunnelling may occur; no fascia, muscle, tendon, ligament, cartilage or bone |
| Stage 4 | Full-thickness skin and tissue loss | Exposed or directly palpable fascia, muscle, tendon, ligament, cartilage or bone; undermining and tunnelling common |
| Unstageable | Obscured full-thickness loss | Extent cannot be confirmed because of slough or eschar; once removed it will be stage 3 or 4 |
| Deep tissue pressure injury | Persistent non-blanchable deep red, maroon or purple discoloration | Intact or non-intact skin, or a blood-filled blister; may evolve rapidly to reveal the true extent, or resolve |

Stable, dry, adherent eschar on an ischaemic limb or heel should not be softened or removed, because it acts as a natural cover; it should be monitored.`,
        },
        {
          title: 'Staging in darkly pigmented skin',
          content: `Most of our patients have darkly pigmented skin, in which erythema and the purple discoloration of deep tissue injury are hard to see. Blanching cannot be assessed by colour alone. The guideline recommends assessing skin temperature (warmth or coolness compared with surrounding skin), consistency (induration or bogginess), oedema and pain, and comparing with the same site on the other side. Good lighting helps. Early stage 1 and deep tissue injuries are therefore under-recognised in African patients, which delays preventive action. Teaching nurses and carers to feel as well as look is one of the cheapest and most effective interventions available in a Nigerian ward.`,
        },
        {
          title: 'Older and alternative systems',
          content: `| System | Year | Main features | Use today |
|---|---|---|---|
| Shea | 1975 | Grades I–IV by depth; a "closed" ulcer describes a large bursa with a small sinus opening | Historical; the closed ulcer concept remains useful |
| Yarkony–Kirk | 1990 | Six grades including a "healed" category | Rarely used |
| NPUAP/EPUAP (2009), with PPPIA (2014) | 2009 and 2014 | Categories or stages I–IV, with unstageable and suspected deep tissue injury as additional categories | Basis of the current system |
| NPIAP | 2016 | Stages 1–4, unstageable, deep tissue pressure injury, device-related, mucosal | Current standard |
| ICD-11 | 2019 | Pressure ulceration graded by depth, coded for statistics | Administrative coding |

The "closed" pressure sore of Shea deserves emphasis: a small sinus may drain a large bursa lined by fibrous tissue that lies over bone. Such ulcers are easily underestimated and require full excision of the bursa.`,
        },
        {
          title: 'Describing an ulcer for the examiner',
          content: `Staging alone is not a complete description. In a clinical examination describe:

1. Site and side, and whether the ulcer is single or one of several.
2. Size in two dimensions and depth, with undermining and tunnelling by clock face.
3. Stage according to the NPIAP system.
4. Wound bed: proportion of granulation, slough, necrosis; exposed bone or joint.
5. Exudate: amount, character and odour.
6. Edges and surrounding skin: rolled edges, maceration, cellulitis, scarring from previous flaps.
7. Signs suggesting malignancy: everted, heaped-up edges or a long-standing ulcer with a change in character.
8. Sensation in the area and the patient's neurological level.

Validated healing tools such as the Pressure Ulcer Scale for Healing (PUSH) score the ulcer on area, exudate and tissue type, and are useful for tracking progress with non-operative care.`,
        },
      ],
    },
    {
      title: 'Risk Assessment and Prevention',
      content: `Prevention is more effective and much cheaper than any operation. The surgeon who reconstructs ulcers must understand prevention, because the same measures prevent recurrence after surgery.`,
      subsections: [
        {
          title: 'Risk assessment scales',
          content: `Structured risk assessment should be performed on admission and repeated regularly, combined with clinical judgement and a full skin inspection. The commonly used scales are:

| Scale | Components | Scoring | Interpretation |
|---|---|---|---|
| Braden | Sensory perception, moisture, activity, mobility, nutrition, friction and shear | 6–23 (friction and shear 1–3, others 1–4) | Lower score means higher risk; 18 or below is commonly used to define risk |
| Norton | Physical condition, mental state, activity, mobility, incontinence | 5–20 | 14 or below indicates risk |
| Waterlow | Build, continence, skin type, mobility, sex and age, appetite, plus special risks (tissue malnutrition, neurological deficit, surgery, medication) | Higher score means higher risk | 10 or more at risk, 15 or more high risk, 20 or more very high risk |

The Braden scale is the most widely validated. No scale is perfect, and none has been shown on its own to reduce ulcer incidence; the value lies in prompting prevention. Scales also underweight specific factors important in our setting, such as darkly pigmented skin, devices and the absence of pressure-redistributing equipment.`,
        },
        {
          title: 'Repositioning and support surfaces',
          content: `Repositioning redistributes load and allows reperfusion. The traditional two-hourly turn is a reasonable default, but the international guideline recommends individualising frequency according to the patient's tissue tolerance, condition, the support surface and the skin response. Key techniques:

- Use the 30-degree tilted side-lying position rather than lying directly on the trochanter.
- Keep the head of the bed at or below 30 degrees unless contraindicated, to reduce shear on the sacrum.
- Lift rather than drag; use slide sheets and enough staff.
- Float the heels off the bed with a pillow under the calves or a heel off-loading device, keeping the knee slightly flexed.
- Limit sitting time in a chair for high-risk patients, and teach wheelchair users to perform pressure relief (push-ups, leaning forward or sideways) regularly, commonly advised every 15–30 minutes for about a minute or more.

Support surfaces range from high-specification foam mattresses through alternating-pressure air mattresses to low-air-loss and air-fluidised beds. High-specification foam is recommended in preference to standard hospital mattresses for at-risk patients. In our setting improvised alternatives (water-filled gloves under heels, doughnut rings) are commonly used but ring cushions are discouraged because they concentrate pressure around the ring and impair blood flow to the centre.`,
        },
        {
          title: 'Skin, continence and nutrition',
          content: `Keep the skin clean and dry, use pH-balanced cleansers and barrier products, and manage incontinence promptly. Avoid vigorous massage of bony prominences, which does not prevent injury and may harm fragile tissue. Prophylactic multilayer silicone foam dressings over the sacrum and heels reduce the incidence of injury in high-risk patients such as those in intensive care, and are recommended by the 2019 guideline as an adjunct.

Nutrition is assessed with a validated screening tool and optimised. The guideline suggests an energy intake of about 30–35 kcal/kg/day and protein of about 1.25–1.5 g/kg/day for malnourished adults with, or at risk of, pressure injuries, provided renal and hepatic function allow, with high-calorie, high-protein oral supplements when diet alone is insufficient.`,
        },
        {
          title: 'Devices and education',
          content: `Inspect the skin under every device at least twice a day, pad and reposition devices, and remove them as soon as they are no longer needed. Nasal bridges under masks, the ears under oxygen tubing, the occiput in ventilated infants and the skin under plaster casts and cervical collars are common sites.

Education of patients and carers is the cornerstone of long-term prevention. Patients with SCI must learn daily skin inspection (with a long-handled mirror or by a carer), pressure relief, safe transfers, wheelchair and cushion maintenance, continence care, and the importance of nutrition and avoiding smoking. The surgeon who sees a patient for reconstruction should check that this education has happened, because without it the flap will not last.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment and Investigations',
      content: `The assessment has two parts: the patient, and the wound. In examinations candidates often describe the wound beautifully but forget the patient, which is the commonest reason for failure of surgery in practice. Investigations are then used to assess fitness, nutrition and infection, to identify osteomyelitis and joint involvement, to exclude malignancy and to plan surgery.`,
      subsections: [
        {
          title: 'History',
          content: `Ask about:

- The underlying condition: cause and level of SCI, date of injury, whether complete or incomplete, other neurological disease, stroke, dementia.
- The ulcer: when and how it started, duration, previous treatment, previous operations and flaps (with operation notes if available), recurrence history.
- Daily life: how many hours the patient sits, type of wheelchair and cushion, mattress at home, transfers, who turns the patient at night.
- Spasm: frequency, triggers, current antispasmodic drugs and doses.
- Bladder and bowel management: catheter, intermittent self-catheterisation, continence, faecal soiling, urinary infections, stones.
- Autonomic dysreflexia episodes in lesions at or above T6.
- Nutrition, weight loss, appetite and diet.
- Smoking, alcohol and substance use.
- Psychological state: depression, motivation, adherence, understanding of the cause.
- Social circumstances: carers, housing, finances, access to follow-up, employment.
- General medical problems: diabetes, renal disease, anaemia, peripheral arterial disease.`,
        },
        {
          title: 'Examination',
          content: `Examine the whole patient. Note general condition, pallor, wasting, oedema and fever. Determine the neurological level and the extent of sensory loss. Assess spasticity and range of movement at the hips and knees: flexion contractures of the hip and knee prevent proper positioning and load the trochanters and sacrum, and an adduction contracture makes perineal hygiene and ischial flap surgery difficult. Look for heterotopic ossification around the hips, which causes stiffness and may be mistaken for infection.

Inspect all pressure areas, not just the presenting one: sacrum, both ischia, both trochanters, heels, malleoli, knees, elbows and occiput. Multiple ulcers change the plan, because the patient may not be able to lie in any position that off-loads all of them after surgery.

Examine the ulcer as described in the staging section, probing with a sterile instrument to define undermining, sinus tracts and whether bone is palpable. A positive probe-to-bone test increases the likelihood of osteomyelitis but does not prove it. Look for tracking to the perineum, scrotum, urethra, rectum and hip joint; a urethral or rectal fistula changes management. Examine scars from previous flaps and decide which flaps have been used and which remain.`,
        },
        {
          title: 'Assessing readiness for surgery',
          content: `By the end of assessment the surgeon should be able to answer these questions:

1. Is the ulcer deep enough to need surgery (generally stage 3 or 4, or a closed bursa) and has non-operative care failed or is it unlikely to succeed?
2. Has the cause been identified and can it be corrected?
3. Is the patient medically and nutritionally fit, and is spasm controlled?
4. Is there osteomyelitis, septic arthritis or a fistula?
5. Will the patient be able to lie prone or on the side for several weeks after surgery?
6. Are the patient and carers willing and able to adhere to the postoperative regimen and lifelong prevention?
7. Which flaps remain available now and for future recurrences?

If the answers are unfavourable, surgery should be deferred while the deficits are corrected. Not every patient with a pressure ulcer should have an operation.`,
        },
        {
          title: 'Blood tests',
          content: `| Test | Purpose | Interpretation |
|---|---|---|
| Full blood count | Anaemia, leucocytosis | Anaemia of chronic disease is common; transfuse or correct before major flap surgery when haemoglobin is low |
| Erythrocyte sedimentation rate and C-reactive protein | Inflammation, osteomyelitis | Elevated in most chronic ulcers; very high values raise suspicion of osteomyelitis; useful for trends |
| Urea, electrolytes and creatinine | Renal function | SCI patients may have renal impairment from reflux, stones or amyloidosis |
| Blood glucose and HbA1c | Diabetes | Poor control impairs healing and increases infection |
| Serum albumin and prealbumin | Nutrition and inflammation | Low values predict poor outcome but are also negative acute-phase reactants, so they reflect inflammation as much as nutrition |
| Blood culture | Sepsis | Take before antibiotics in a febrile patient |
| Urinalysis and urine culture | Urinary infection | Common source of sepsis in SCI |

Serum albumin was once treated as a direct measure of nutrition with a fixed cut-off for surgery. Current guidance emphasises that albumin and prealbumin are influenced by inflammation, hydration and liver function, so nutritional assessment should rely on diet history, weight change, body mass index and a validated tool, with albumin used as a prognostic marker rather than a sole criterion.`,
        },
        {
          title: 'Diagnosing osteomyelitis',
          content: `Bone exposed in the base of a chronic pressure ulcer is almost always colonised and often shows reactive changes. True osteomyelitis is less frequent than exposed bone, and distinguishing the two determines whether prolonged antibiotics are needed.

| Investigation | Strengths | Limitations |
|---|---|---|
| Plain radiograph | Cheap, available; shows destruction, periosteal reaction, sequestra, heterotopic ossification | Poor sensitivity and specificity early; pressure remodelling mimics osteomyelitis |
| MRI | High sensitivity; shows marrow oedema, abscesses, sinus tracts, joint involvement | Marrow oedema also occurs with reactive change; costly; limited availability |
| CT | Bone detail, sequestra, heterotopic ossification | Less sensitive for marrow change; radiation |
| Bone scintigraphy | Sensitive | Poor specificity in this setting |
| Bone biopsy for histology and culture | Gold standard; guides antibiotic choice | Requires surgery; sampling error |
| Sinogram | Defines tracts and fistulae | Largely replaced by MRI where available |

The most reliable approach is to take bone at the time of debridement or definitive surgery: send one sample from the resected margin for histology and one for culture. Histology showing inflammatory cells within marrow and necrotic bone confirms osteomyelitis. Swabs of the ulcer surface identify colonising organisms and are not reliable guides to bone infection. Larson and colleagues reported that a simple combination of white cell count, ESR and plain radiograph had useful predictive value when all three were abnormal, which is helpful where MRI is unavailable, but tissue diagnosis remains the standard.`,
        },
        {
          title: 'Other investigations',
          content: `- **Tissue biopsy of the ulcer edge** is mandatory in any long-standing ulcer that has changed in character, has heaped-up or everted edges, bleeds easily or fails to heal despite good care, to exclude squamous cell carcinoma (Marjolin ulcer). Take several samples from the edge.
- **Pelvic and hip imaging** in trochanteric and ischial ulcers to assess the hip joint for septic arthritis, subluxation, femoral head destruction or heterotopic ossification.
- **Urological assessment** when an ischial ulcer communicates with the perineum, or when urinary leakage soils the wound: urethrogram, cystogram or cystoscopy may reveal a urethral fistula or diverticulum.
- **Contrast studies or endoscopy** when a rectal or colonic fistula is suspected.
- **Doppler mapping** of perforators before perforator flap surgery where available.
- **Anaesthetic assessment** including chest and cardiac function, autonomic dysreflexia risk and positioning in prone position.`,
        },
      ],
    },
    {
      title: 'Non-operative Management and Wound Bed Preparation',
      content: `Most stage 1 and 2 injuries and many shallow stage 3 ulcers heal with non-operative care. Non-operative care is also the essential preparation for surgery in deep ulcers. Its components are removal of pressure, local wound care, control of infection and correction of systemic factors.`,
      subsections: [
        {
          title: 'Off-loading the wound',
          content: `No ulcer heals while pressure continues. The patient must be positioned so that no weight bears on the ulcer: prone or semi-prone for sacral and ischial ulcers, avoiding the affected side for trochanteric ulcers. Sitting is stopped or strictly limited for ischial ulcers. An appropriate support surface (alternating-pressure, low-air-loss or air-fluidised, depending on availability and the number of ulcers) should be provided.

In our hospitals, where such mattresses are scarce, careful scheduled turning by trained staff and family members, with pillows and foam wedges to keep weight off the ulcer, remains effective. Prone positioning on a frame or improvised arrangement of pillows allows sacral and ischial ulcers to be off-loaded completely.`,
        },
        {
          title: 'Debridement and dressings',
          content: `Debridement removes necrotic tissue, slough and biofilm that impair healing and harbour infection. Methods include:

- **Sharp or surgical debridement**, the fastest and most effective method for deep ulcers with extensive necrosis, cellulitis or sepsis. Urgent surgical debridement is indicated for advancing cellulitis, crepitus, fluctuance or sepsis.
- **Autolytic debridement** using moisture-retentive dressings (hydrogels, hydrocolloids), slow but gentle.
- **Enzymatic debridement** where products are available.
- **Mechanical debridement** (wet-to-dry gauze), cheap but painful and non-selective; it is widely used in resource-limited practice and should be applied carefully.
- **Larval (maggot) therapy**, effective but limited by availability and acceptance.

Dressings are chosen to maintain a moist wound environment, manage exudate and protect surrounding skin: alginates or foams for exuding wounds, hydrogels for dry wounds, and antimicrobial dressings (silver, iodine, honey) for colonised wounds for limited periods. Medical-grade honey is a reasonable, affordable antimicrobial dressing used widely in Nigeria. Dead space in deep cavities should be loosely packed.`,
        },
        {
          title: 'Infection and antibiotics',
          content: `All chronic ulcers are colonised; colonisation does not require systemic antibiotics. Systemic antibiotics are indicated for spreading cellulitis, sepsis, osteomyelitis and septic arthritis. Choose empirically to cover staphylococci, streptococci, Gram-negative bacilli and anaerobes in sacral and ischial ulcers, and then adjust to deep tissue or bone cultures and local resistance patterns. Antibiotics without debridement of necrotic tissue and infected bone rarely succeed.

For confirmed osteomyelitis, the classical approach is a prolonged course (often about six weeks) guided by bone culture. When all infected bone has been resected and a well-vascularised flap provides cover, shorter courses have been used and reported to be effective; practice varies between centres and guidelines are not uniform. Make the decision with the microbiology team and document the rationale.`,
        },
        {
          title: 'Negative pressure wound therapy',
          content: `Negative pressure wound therapy (NPWT) removes exudate, reduces oedema, promotes granulation and contracts the wound. It is a useful adjunct for preparing a clean stage 3 or 4 ulcer for surgery, for managing patients unfit for surgery, and occasionally after debridement to temporise. It is not a substitute for off-loading, does not treat osteomyelitis and should not be applied over untreated necrotic tissue, untreated osteomyelitis or malignancy. Keeping a seal near the anus is difficult because of faecal soiling.

In resource-limited practice, improvised NPWT systems using wall suction, sterile foam or gauze and adhesive film have been widely described and used, including in Nigerian centres. They require careful monitoring of the seal and suction pressure.`,
        },
        {
          title: 'Other adjunctive therapies',
          content: `Many adjuncts have been promoted for chronic pressure ulcers. The evidence for most is limited, and none replaces off-loading, debridement and correction of systemic factors.

| Adjunct | Current position | Practical comment |
|---|---|---|
| Electrical stimulation | The 2019 international guideline suggests it may be considered for recalcitrant stage 2 and for stage 3 and 4 ulcers | Equipment rarely available in our setting |
| Topical growth factors (for example platelet-derived growth factor) | Evidence weak and inconsistent | Costly; not routine |
| Hyperbaric oxygen | No good evidence for pressure ulcers specifically | Not recommended outside trials |
| Platelet-rich plasma | Small studies only | Experimental for this indication |
| Therapeutic ultrasound and other energy devices | Low-certainty evidence | Not routine |
| Medical-grade honey and iodine dressings | Reasonable antimicrobial dressings for limited periods | Affordable and widely used |

The examiner wants to hear that you know these exist, can state that the evidence is weak, and will not let them delay definitive management of the cause.`,
        },
        {
          title: 'When non-operative care is the right answer',
          content: `Non-operative care should be the definitive plan when:

- The ulcer is stage 1, 2 or a shallow stage 3 likely to heal by secondary intention.
- The patient is terminally ill or the goal of care is comfort, when the aim is symptom control, odour management and prevention of infection rather than healing.
- The patient cannot or will not adhere to off-loading and postoperative care, so that flap failure is predictable.
- The underlying cause (severe uncontrolled spasm, persistent soiling, intractable sitting) cannot be corrected.

Deep stage 3 and stage 4 ulcers seldom heal by secondary intention in a reasonable time, and when they do, the resulting thin scar over bone breaks down readily. Surgery is generally indicated when such an ulcer is clean and the patient is optimised.`,
        },
      ],
    },
    {
      title: 'Patient Selection and Preoperative Optimisation',
      content: `This is the most important section for practice and the one examiners probe hardest. The aims are to remove the cause, make the patient fit, and set up conditions in which the flap can heal and survive in the long term.`,
      subsections: [
        {
          title: 'Nutrition and anaemia',
          content: `Malnutrition is almost universal in patients with deep ulcers, who lose protein through exudate and are catabolic from chronic inflammation. Involve a dietitian, assess intake, and provide energy of about 30–35 kcal/kg/day and protein of about 1.25–1.5 g/kg/day, using oral supplements or nasogastric feeding when oral intake is inadequate. Correct micronutrient deficiencies where present; routine high-dose vitamin C or zinc in patients without deficiency is not supported by strong evidence. Anaemia should be corrected, by treating iron deficiency or by transfusion before major surgery where haemoglobin is low, because major flap surgery on the buttock can cause substantial blood loss.

Rather than waiting indefinitely for albumin to reach a fixed value, aim for evidence of improving nutritional state: stable or rising weight, improving appetite and a healthy, granulating wound.`,
        },
        {
          title: 'Spasticity and contractures',
          content: `Uncontrolled spasm repeatedly shears the flap, disrupts suture lines and causes haematoma. It must be controlled before surgery. Options include:

- Remove triggers: urinary infection, stones, constipation, ingrown toenails, other ulcers and pain.
- Oral baclofen, typically started at 5 mg three times a day and increased gradually (for example every three days), with a usual maximum of 80 mg/day in divided doses in United States labelling and 100 mg/day in the British National Formulary; sources differ, and higher doses are used only in specialist units. Abrupt withdrawal can cause seizures and a severe withdrawal syndrome, so it must not be stopped suddenly around surgery.
- Tizanidine, diazepam and dantrolene as alternatives or additions, each with its own side effects (sedation, hepatotoxicity).
- Botulinum toxin A injection into the specific spastic muscles.
- Intrathecal baclofen pump for severe refractory spasticity where available.
- Surgical options for intractable cases: tenotomies, myotomies or, rarely, neurolytic procedures.

Fixed flexion contractures of the hip and knee, which prevent prone positioning and load the trochanters, may need release (for example iliopsoas, adductor and hamstring tenotomies) at or before the reconstruction. Heterotopic ossification limiting hip movement may need resection once mature.`,
        },
        {
          title: 'Bowel and bladder',
          content: `Faecal soiling of a sacral or ischial wound contaminates it and causes flap infection and dehiscence. A bowel programme (regular timed evacuation with suppositories, digital stimulation and diet) may be enough. If soiling cannot be controlled, a temporary or permanent diverting colostomy, often laparoscopic or by a loop sigmoid colostomy, is justified, particularly for large sacral ulcers, perineal extension and recurrent failure. Some units use a faecal management system or constipating regimen for the immediate postoperative period instead.

Urinary leakage contaminates ischial and perineal wounds. Treat urinary infection, consider a suprapubic catheter for perineal ulcers or urethral fistula, and involve urologists for fistula or diverticulum.`,
        },
        {
          title: 'Infection, smoking and comorbidity',
          content: `Before definitive reconstruction, cellulitis and sepsis should be controlled, abscesses drained and necrotic tissue debrided. Osteomyelitis is usually treated by resection of infected bone at the definitive operation with culture-directed antibiotics afterwards, or in severe cases by a staged approach of debridement first and reconstruction later.

Smoking impairs flap perfusion and healing; patients should stop. Diabetes should be controlled. Optimise cardiorespiratory function, renal function and fluid balance. Plan anaesthetic management of autonomic dysreflexia in high lesions and of the prone position.`,
        },
        {
          title: 'Psychosocial readiness',
          content: `Recurrence after flap surgery is driven more by behaviour and circumstances than by technique. Assess and address:

- Understanding: does the patient know why the ulcer formed and what must change?
- Motivation and mental health: depression is common after SCI and impairs self-care.
- Substance use, which strongly predicts recurrence.
- Support: who will help with turning, transfers and skin checks at home?
- Equipment: is a suitable wheelchair, cushion and mattress available at discharge?
- Follow-up: can the patient return for review?

A multidisciplinary team (plastic surgeon, rehabilitation physician, nurses, physiotherapist, occupational therapist, dietitian, social worker, psychologist and urologist) should agree that the patient is ready. In some cases the honest decision is to defer surgery until these factors are addressed.`,
        },
      ],
    },
    {
      title: 'Operative Principles',
      content: `The principles established by Conway and Griffith remain the foundation of pressure ulcer surgery. They apply at every site.`,
      subsections: [
        {
          title: 'The core principles',
          content: `1. Radical excision of the ulcer, its bursa, sinus tracts, scar and heterotopic calcification, back to healthy, bleeding tissue.
2. Removal or reduction of the underlying bony prominence (ostectomy) to remove the pressure point and infected bone, sending bone for histology and culture.
3. Thorough haemostasis and irrigation.
4. Obliteration of dead space with well-vascularised tissue, using muscle or bulky fasciocutaneous tissue.
5. Cover with a large, durable flap that brings padding over the bone, closed without tension.
6. Placement of the suture line away from the pressure-bearing area.
7. Closed suction drainage of the large dead spaces.
8. Design that preserves future flap options and allows the same flap to be re-advanced or re-rotated if the ulcer recurs.

Direct closure of a deep ulcer leaves the suture line over bone under tension and almost always fails. Skin grafting is suitable only for shallow ulcers on non-weight-bearing areas or as a temporary measure, because grafted skin over bone does not tolerate pressure or shear.`,
        },
        {
          title: 'Positioning and preparation',
          content: `Sacral and ischial ulcers are operated in the prone or prone jack-knife position, with the hips flexed for ischial ulcers to reproduce the sitting position, so that the flap is designed to cover the tuberosity in the position in which it will bear weight. Trochanteric ulcers are operated in the lateral position. Pad all pressure points carefully, because insensate patients can develop new injuries on the operating table. Insert a urinary catheter, and a rectal tube or purse-string for perianal ulcers.

Painting the ulcer cavity with methylene blue (or a similar dye) before excision helps ensure that the whole bursa and all sinus tracts are excised en bloc: any blue tissue left behind indicates residual bursa. Gentle probing defines tracts beforehand.

Even in insensate patients, autonomic dysreflexia can be triggered by surgical stimulation in lesions at or above T6, and patients with incomplete lesions may feel pain, so general or regional anaesthesia is normally used.`,
        },
        {
          title: 'Anaesthesia and autonomic dysreflexia',
          content: `Autonomic dysreflexia is a medical emergency in patients with lesions at or above T6. A noxious stimulus below the lesion (bladder distension, a blocked catheter, a loaded rectum, the wound itself, surgical incision) triggers a sympathetic surge that cannot be modulated by descending inhibition. The result is sudden severe hypertension with headache, flushing and sweating above the lesion, and often reflex bradycardia. Untreated, it can cause seizures, intracranial haemorrhage, arrhythmia and death.

Practical points for the pressure ulcer surgeon:

- Ask every patient with a high lesion about previous episodes and what triggers them, and document a baseline blood pressure, which is often low (systolic around 90–110 mmHg) in tetraplegia; an apparently modest rise may represent a dangerous change.
- "Insensate" does not mean "no anaesthesia needed". Sedation alone, or local infiltration alone, may not block the reflex. Adequate general anaesthesia or spinal anaesthesia is generally effective at preventing it.
- Spinal cord injured patients are at risk of hyperkalaemia with suxamethonium, from roughly the first few days to many months after injury, and anaesthetists usually avoid it in this group; this is an anaesthetic decision but the surgeon should be aware of it.
- When an episode occurs on the ward: sit the patient up if the flap allows or tilt the bed head up, loosen clothing, check and empty the bladder (unblock or change the catheter), check the rectum with anaesthetic gel, and monitor blood pressure every two to five minutes.
- If systolic pressure remains around 150 mmHg or above after removing the trigger, consensus guidelines suggest a rapid-onset, short-acting agent such as immediate-release nifedipine or topical glyceryl trinitrate; nitrates must not be used if a phosphodiesterase type 5 inhibitor has been taken recently. Exact doses and thresholds differ between guidelines and local protocols, and the decision should be made with the anaesthetist or physician.
- During surgery, the usual response is to deepen anaesthesia and stop the stimulus, with a short-acting vasodilator if needed.`,
        },
        {
          title: 'Ostectomy and its dangers',
          content: `The bony prominence is reduced so that it no longer concentrates pressure, and infected or necrotic bone is removed until healthy, bleeding bone is reached. Rasp sharp edges smooth.

- **Sacrum.** Shave the prominent posterior sacrum and coccyx conservatively. Excessive sacral resection risks opening the dural sac with cerebrospinal fluid leak and meningitis.
- **Ischium.** Partial ischiectomy, removing the prominent posterior and inferior tuberosity, is standard. Total or radical ischiectomy was once popular but transfers pressure to the contralateral ischium and perineum, and bilateral total ischiectomy causes perineal ulcers and urethral fistula because the weight falls on the urethra. Total ischiectomy should therefore be avoided except for extensive osteomyelitis.
- **Trochanter.** Excise the prominent greater trochanter. If the hip joint is septic or the femoral head destroyed, a proximal femoral resection (Girdlestone procedure) is needed, and the dead space is filled with muscle (vastus lateralis or rectus femoris).

Send bone from the margins for histology and culture to guide antibiotic therapy.`,
        },
        {
          title: 'Choosing a flap',
          content: `Several factors guide the choice:

- **Site and size** of the defect.
- **Ambulatory status.** In walking patients, preserve function: avoid sacrificing gluteus maximus, hamstrings or TFL as motors; prefer fasciocutaneous and perforator flaps.
- **Dead space**: large cavities and osteomyelitis beds benefit from muscle to fill space, though fasciocutaneous and perforator flaps with de-epithelialised components perform comparably in many series.
- **Previous surgery**: which flaps have been used, and which pedicles may be damaged.
- **Future options**: design incisions so the flap can be re-advanced, and avoid using a flap that would be the only reserve for a different, more likely site.
- **Sensation**: sensate flaps (TFL in low lesions, intercostal-based flaps) have been used to reduce recurrence, with variable results.

Muscle was traditionally believed to provide better padding and resistance to infection. In fact muscle atrophies after denervation and is the tissue most sensitive to pressure, so over time the padding is largely fat and fascia. Fasciocutaneous and perforator flaps now have an established role and spare muscle for future use. A systematic review by Sameem and colleagues comparing musculocutaneous, fasciocutaneous and perforator flaps found no clear difference in complication or recurrence rates, although the underlying studies were mostly retrospective and heterogeneous, so the choice remains a matter of judgement rather than proof.`,
        },
        {
          title: 'Closure, drains and dressings',
          content: `Close in layers without tension over closed suction drains placed in the dependent parts of the cavity and donor site. Drains are kept until output is low, often for one to two weeks, because seroma and haematoma under large buttock flaps are common and lead to infection and dehiscence. Quilting sutures between the flap and the bed help obliterate dead space. Use strong non-absorbable or slowly absorbable skin sutures, left longer than usual (often two to three weeks) because of the slow healing and shear forces in this region. Apply a dressing that resists soiling.`,
        },
      ],
    },
    {
      title: 'Flap Options by Site',
      content: `Each site has a menu of flaps. The resident should know at least two options for each site, the blood supply and principle of each, and how the first choice affects later options.`,
      subsections: [
        {
          title: 'Sacral ulcers',
          content: `| Flap | Blood supply | Principle and notes |
|---|---|---|
| Gluteal rotation flap (fasciocutaneous or musculocutaneous) | Superior and inferior gluteal perforators | Large buttock flap rotated medially; can be re-rotated for recurrence; donor site closed directly or grafted |
| Gluteus maximus V-Y advancement (unilateral or bilateral) | Superior and inferior gluteal arteries | Bilateral V-Y flaps advanced to the midline for large defects; may be re-advanced; sacrifices muscle in walking patients unless only the upper part is used |
| Superior gluteal artery perforator (SGAP) flap | Superior gluteal perforators | Rotation, propeller or V-Y; spares muscle; good for walking patients; requires perforator identification |
| Lumbar artery perforator flap | Lumbar perforators | For upper sacral or lumbar defects |
| Transverse lumbosacral back flap | Lumbar and intercostal perforators | Large flap from the lower back, useful after other options are used |
| Gluteus maximus split muscle flap | Superior gluteal artery | Upper half of muscle turned over to fill dead space with fasciocutaneous cover, preserving function |

The large gluteal rotation flap is a robust first choice in paraplegic patients because it can be rotated again after recurrence, and its back-cut can be extended. Perforator flaps are attractive in ambulatory patients and leave the gluteus maximus intact for later use.`,
        },
        {
          title: 'Ischial ulcers',
          content: `| Flap | Blood supply | Principle and notes |
|---|---|---|
| Inferior gluteal thigh flap (gluteal thigh flap of Hurwitz) | Descending branch of inferior gluteal artery | Posterior thigh fasciocutaneous flap rotated upwards into the ischial defect; can carry the lower gluteus maximus for bulk; carries the posterior cutaneous nerve of the thigh (S1–S3), so it is potentially sensate only when sacral sensation is preserved |
| Posterior thigh V-Y hamstring advancement | Profunda femoris perforators through the hamstrings | Hamstring muscles with overlying skin advanced upwards; can be re-advanced for recurrence; detaches hamstring origins |
| Inferior gluteus maximus rotation or turnover flap | Inferior gluteal artery | Muscle rotated to fill the cavity, often combined with a fasciocutaneous flap |
| Gracilis muscle or musculocutaneous flap | Medial circumflex femoral artery | Fills small to moderate cavities; skin paddle less reliable distally; useful for recurrences |
| Inferior gluteal artery perforator (IGAP) flap | Inferior gluteal perforators | Muscle-sparing rotation or propeller flap |
| TFL flap (long version) | Ascending branch of lateral circumflex femoral artery | Can reach the ischium; usually reserved for trochanteric ulcers |

Ischial ulcers have the highest recurrence of all sites because they bear the patient's weight every time they sit. Plan the first flap so that it can be re-advanced (for example the V-Y hamstring flap or gluteal thigh flap), and avoid using bilateral total ischiectomy to treat recurrence. Large ischial and perineal ulcers in heavy patients may need the combination of muscle to fill the cavity and a large fasciocutaneous flap for skin cover.`,
        },
        {
          title: 'Trochanteric ulcers',
          content: `| Flap | Blood supply | Principle and notes |
|---|---|---|
| Tensor fasciae latae (TFL) musculocutaneous flap | Ascending branch of lateral circumflex femoral artery | Workhorse for trochanteric ulcers; rotation, V-Y or transposition; can be sensate (lateral femoral cutaneous nerve) in low lesions; distal third is less reliable |
| Vastus lateralis muscle flap | Descending branch of lateral circumflex femoral artery | Fills large cavities and the acetabulum after Girdlestone resection; covered with skin graft or a fasciocutaneous flap |
| Anterolateral thigh flap | Perforators of descending branch of lateral circumflex femoral artery | Pedicled fasciocutaneous or musculocutaneous; reaches trochanter readily |
| Rectus femoris flap | Lateral circumflex femoral artery | For dead space; sacrifices knee extension in walking patients |
| Gluteal rotation or posterior thigh flap | Gluteal or posterior thigh perforators | Alternatives after TFL has been used |

When the hip joint is infected or destroyed, a Girdlestone resection arthroplasty with a vastus lateralis flap to fill the dead space is the standard solution in non-ambulatory patients.`,
        },
        {
          title: 'Other sites',
          content: `- **Heel.** Most heel ulcers are managed non-operatively with off-loading; stable dry eschar is left alone. Exclude peripheral arterial disease. Surgical options for selected patients include the medial plantar artery flap, reverse sural artery flap, local rotation flaps and, rarely, free flaps; amputation may be the realistic choice in non-ambulatory patients with osteomyelitis of the calcaneus.
- **Occiput** in infants and bedbound patients: usually heals with off-loading; local rotation flaps if needed.
- **Knee, malleoli and elbows**: often from contracted postures; release the contracture and use local flaps.
- **Perineum and multiple ulcers**: large combined defects may need multiple flaps or staged procedures.`,
        },
        {
          title: 'The last resort: total thigh flap',
          content: `In a paraplegic patient with multiple massive recurrent ulcers (ischial, trochanteric and sacral) and exhausted local options, often with septic hip and femoral osteomyelitis, the total thigh flap can be used. The femur is removed (hip disarticulation and above-knee amputation or femurectomy), and the whole thigh soft tissue, based on the femoral vessels, is filleted and used to cover the pelvic defects. It provides a very large amount of well-vascularised tissue. It is a major operation with significant blood loss and is reserved for salvage when the patient is fully informed and the alternative is unremitting sepsis. Hemipelvectomy and hindquarter procedures are even more extreme options for uncontrolled sepsis or malignancy.`,
        },
        {
          title: 'Planning for recurrence',
          content: `Because recurrence is common, think of the patient's tissues as a bank account that must last a lifetime. Principles:

- Use the simplest flap that will provide durable cover and reliably fill the dead space.
- Design flaps so that they can be re-elevated, re-rotated or re-advanced (rotation and V-Y flaps lend themselves to this).
- Do not divide pedicles or cross territories unnecessarily.
- Record precisely in the notes which flaps and pedicles have been used, so that the next surgeon knows what remains.
- When choosing between two equally good flaps, use the one whose loss would matter less for future reconstruction.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and the Sitting Protocol',
      content: `The postoperative period is long and demanding. Most early flap failures result from pressure, shear, spasm, haematoma, seroma and soiling rather than from technical vascular problems.`,
      subsections: [
        {
          title: 'Immediate and early care',
          content: `- Nurse the patient so that no weight bears on the flap, usually prone or on the opposite side, ideally on an air-fluidised or low-air-loss bed, or with meticulous scheduled turning on a high-specification foam mattress where such beds are not available.
- Continue antispasmodic drugs and manage any increase in spasm promptly.
- Keep drains on suction and record output; remove them when output is low.
- Maintain bowel management, using a constipating regimen or a faecal collection device for the first days if no colostomy has been made, and protect the wound from urine.
- Monitor the flap for colour, capillary refill, swelling, discharge and signs of haematoma or infection.
- Continue nutritional support and correct anaemia.
- Provide thromboprophylaxis in line with local protocols, because SCI and prolonged immobility greatly increase the risk of venous thromboembolism.
- Continue culture-directed antibiotics for osteomyelitis as planned.
- Prevent new ulcers on other pressure areas by regular turning and inspection.`,
        },
        {
          title: 'Graduated sitting protocol',
          content: `For ischial and sacral flaps, sitting is delayed and then increased gradually so that the healing flap is exposed to progressively greater load. Protocols differ between centres, and there is no single evidence-based schedule. A typical approach is:

| Phase | Typical timing | Activity |
|---|---|---|
| Strict off-loading | First two to six weeks, depending on the unit and the flap | Bed rest with no pressure on the flap; turning and positioning to off-load |
| Initial sitting | When the wound is healed and drains removed | Sit on a pressure-redistributing cushion for about 15–30 minutes once or twice a day |
| Progression | Following one to three weeks | Increase sitting time by small increments each day if the flap shows no persistent redness, swelling or breakdown |
| Return to normal | Several weeks after surgery | Return to full sitting with regular pressure-relief manoeuvres |

After each sitting session the flap is inspected; any redness that does not fade within about 30 minutes means the duration must be reduced. Patients and carers must master pressure relief, transfers and skin inspection before discharge. The wheelchair and cushion should be assessed, and interface pressure mapping used where available.`,
        },
        {
          title: 'Discharge and long-term follow-up',
          content: `Before discharge ensure:

- The patient has suitable seating, a cushion and a pressure-redistributing mattress or a clear plan for turning at home.
- The patient and carers can perform skin inspection, pressure relief and safe transfers.
- Bowel and bladder programmes are working.
- Spasm medication is stable and supply is assured.
- Follow-up with the plastic surgery and rehabilitation teams is arranged, with an early review if any redness or breakdown appears.

Long-term follow-up is essential because most recurrences occur within the first year or two after surgery. Early return for a small area of breakdown allows conservative treatment before a large ulcer forms.`,
        },
      ],
    },
    {
      title: 'Complications, Recurrence and Prognosis',
      content: `Complication rates after pressure ulcer reconstruction are high compared with other plastic surgical operations, and the resident must be able to anticipate, recognise and manage them.`,
      subsections: [
        {
          title: 'Early complications',
          content: `| Complication | Causes | Management |
|---|---|---|
| Haematoma | Inadequate haemostasis, raw bone surfaces, spasm | Evacuate promptly, control bleeding, re-drain |
| Seroma | Large dead space, early drain removal, shear | Aspiration or re-drainage; quilting sutures and longer drainage prevent it |
| Infection and abscess | Residual infected bone or bursa, soiling, haematoma | Drainage, debridement, culture-directed antibiotics |
| Wound dehiscence | Tension, shear, spasm, pressure, infection, soiling | Identify and correct cause; small dehiscences heal with off-loading; larger ones need re-suture or re-advancement |
| Partial or total flap necrosis | Pressure on the flap, excessive tension, damaged pedicle, over-extended design | Debride and re-advance or use another flap once the cause is corrected |
| New pressure injury elsewhere | Prolonged positioning on other areas | Prevention by turning and inspection |
| Autonomic dysreflexia | Stimulation below a lesion at or above T6 | Sit up if the flap allows (or tilt head up), remove the stimulus (blocked catheter, full rectum, tight clothing, the wound), monitor blood pressure every few minutes; give a short-acting antihypertensive if systolic pressure stays high (see the anaesthesia subsection) |
| Venous thromboembolism | Immobility, SCI | Prophylaxis, early diagnosis |
| Urethral fistula | Extensive ischiectomy, perineal extension | Urinary diversion, repair, flap cover |

Dehiscence is the commonest early complication in many series. Most occur at the junction of the flap tip with the inset or at the suture line over the bony prominence.`,
        },
        {
          title: 'Recurrence: size of the problem and causes',
          content: `Recurrence after successful flap surgery is common. Reported rates vary enormously, from under one fifth to well over half, depending on the population, the site (ischial ulcers recur most often), the length of follow-up and the definition of recurrence. Studies distinguish recurrence at the same site, which reflects the local factors and the original operation, from new ulcers at different sites, which reflect the patient's general risk.

Factors associated with recurrence and flap failure across published series (Keys and colleagues performed one widely cited multivariate analysis; individual studies do not all identify the same predictors) include:

- Ischial location and previous ulcer recurrence at the same site.
- Young age in traumatic paraplegia (more active sitting), and conversely poor general health in the elderly.
- Diabetes, smoking and poor nutrition.
- Osteomyelitis not adequately treated.
- Non-adherence to pressure relief and sitting protocols; substance misuse; lack of social support.
- Inadequate equipment: poor wheelchair and cushion.
- Uncontrolled spasm and contracture.

Most of these factors are behavioural or social, not technical, which reinforces the message that surgery is only one part of treatment.`,
        },
        {
          title: 'Managing recurrence',
          content: `When a recurrence occurs, ask first why it happened, and correct that cause before operating again. Small recurrences may heal with off-loading and dressings. Larger ones are treated by re-excision and re-advancement or re-rotation of the original flap, which is why the first flap should be designed for this. If the original flap cannot be reused, choose the next option on the menu for that site, remembering that the tissue bank is finite.

Repeated failure despite optimal care should prompt reassessment of whether the patient can realistically maintain a healed wound, and of goals of care. A clean, stable, non-healing wound managed with dressings and off-loading may be a better outcome for some patients than serial operations that use up all reconstructive options.`,
        },
        {
          title: 'Marjolin ulcer and late complications',
          content: `Squamous cell carcinoma can arise in long-standing pressure ulcers, typically after many years. Warning signs include an ulcer that changes character, bleeds easily, develops everted or heaped-up edges, increases in pain or discharge, or fails to heal despite good care. Diagnosis is by biopsy of the edge, with several samples. These tumours are often aggressive and diagnosed late, with frequent nodal and distant spread, and carry a worse prognosis than conventional cutaneous squamous cell carcinoma. Treatment requires wide excision with clear margins, which may include bone, followed by reconstruction, with assessment of regional nodes and staging; radiotherapy may be indicated. Every chronic ulcer resected at operation should be sent for histology.

Other late complications include amyloidosis secondary to chronic suppuration, renal failure, heterotopic ossification, chronic osteomyelitis and septic hip.`,
        },
        {
          title: 'Prognosis',
          content: `Prognosis depends more on the patient than on the operation. Well-selected, well-optimised patients with good support and equipment achieve durable healing in a substantial proportion of cases. Elderly and debilitated patients with deep ulcers have high mortality in the months that follow, largely reflecting the underlying illness; in them the aims of care must be discussed openly. In young patients with traumatic SCI, the long-term outlook depends on lifelong prevention and access to rehabilitation services.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-limited Practice',
      content: `Pressure injury affects people across all ages, and our setting imposes particular constraints that shape what is possible and what is wise.`,
      subsections: [
        {
          title: 'Children',
          content: `In children pressure injuries occur in intensive care (often device-related, including nasal and occipital injuries in neonates), in those with spina bifida, cerebral palsy and muscular dystrophy, and in children with traumatic SCI. Children's risk is assessed with paediatric tools such as the Braden Q scale. Devices are a major cause: pulse oximeter probes, nasal prongs, masks, tubes and splints. The occiput is the commonest site in infants because the head is large relative to the body.

Surgery follows the same principles, but growth, continence development and the need to preserve tissues for a lifetime of potential recurrence must be considered. Children with spina bifida often have insensate buttocks and feet, and education of parents and later of the child is the foundation of prevention.`,
        },
        {
          title: 'The elderly and the palliative patient',
          content: `Older patients develop pressure injuries after hip fracture, stroke and acute illness, and in long-term care. They often have multiple comorbidities, malnutrition and dementia, and many deep ulcers occur near the end of life. The decision about surgery must weigh the likelihood of healing, operative risk, life expectancy and the patient's wishes. For many frail elderly patients with deep ulcers, the right plan is non-operative care focused on comfort, odour control, pain management and prevention of further ulcers. Some elderly patients who are otherwise fit and have a good support system benefit from flap reconstruction.

The concept of the unavoidable pressure injury, for example the Kennedy terminal ulcer occurring near the end of life, is recognised; such injuries should be managed compassionately without assuming failure of care.`,
        },
        {
          title: 'Pregnancy and other groups',
          content: `Pregnancy is not itself a major risk factor, but pregnant women with SCI are at high risk because of weight gain, altered posture, reduced mobility in late pregnancy, oedema and the effects of labour and delivery, and require more intensive prevention and seating review. Elective pressure ulcer reconstruction is generally deferred until after delivery unless infection demands surgery. Other groups requiring particular attention include obese patients (heavier loads, difficult turning), patients in plaster casts and traction, and patients with leprosy or diabetic neuropathy with insensate feet.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In many Nigerian and West African hospitals the following constraints apply: few specialised mattresses or beds, nurse shortages, out-of-pocket payment for every item, limited access to MRI, limited rehabilitation and community services, and long distances to follow-up. Practical adaptations include:

- Make prevention everyone's job. Train nurses, students and family members in turning, positioning with pillows, heel floating, moisture control and inspection of dark skin by touch.
- Use affordable equipment: high-density foam, locally made cushions, pillows and wedges; avoid ring cushions.
- Use simple, affordable dressings (saline, honey, povidone-iodine for limited periods) and improvised NPWT systems with careful monitoring.
- Rely on clinical assessment, plain radiographs, ESR and CRP, and bone biopsy at surgery to diagnose osteomyelitis when MRI is unavailable or unaffordable.
- Choose robust, reliable pedicled flaps (gluteal rotation, V-Y advancement, posterior thigh, TFL) that do not need microsurgical equipment, and design them for re-advancement.
- Delay surgery until nutrition, spasm and soiling are controlled, even if this lengthens admission, because a failed flap costs more than waiting.
- Engage social workers and families early to plan for a wheelchair, cushion and home care.
- Link with community-based rehabilitation programmes and patient groups where available.

The greatest value a plastic surgeon can add in our setting may be in leading prevention and teaching rather than in performing more flaps. Every hospital-acquired pressure ulcer prevented is a long, expensive and often unsuccessful reconstruction avoided.`,
        },
        {
          title: 'A summary algorithm',
          content: `1. Identify and stage the ulcer, assess the whole patient and all pressure areas.
2. Off-load the ulcer and start prevention for all other areas.
3. Debride necrotic tissue; drain abscesses; treat cellulitis and sepsis.
4. Investigate for osteomyelitis, joint involvement, fistula and malignancy.
5. Optimise nutrition, anaemia, spasm, contracture, continence, infection, smoking and comorbidity.
6. Decide with the team and the patient whether surgery is appropriate: stage 1, 2 and shallow stage 3 ulcers usually heal non-operatively; deep stage 3 and stage 4 ulcers usually need surgery if the patient is ready.
7. Operate: excise ulcer and bursa, perform conservative ostectomy, send bone for histology and culture, obliterate dead space, cover with a durable flap designed for future re-use, drain.
8. Off-load postoperatively, control spasm and soiling, then follow a graduated sitting protocol.
9. Educate, equip and follow up for life; treat early breakdown promptly and investigate every recurrence for its cause.`,
        },
      ],
    },
  ],
  keyPoints: [
    'A pressure injury is localised damage to skin and underlying tissue from pressure, or pressure with shear, usually over a bony prominence or under a device',
    'Damage depends on pressure and time together (Kosiak); 32 mmHg is a historical reference, not a safe threshold',
    'Muscle is more vulnerable than skin, and pressure is greatest at the bone, so deep ulcers are cone-shaped icebergs larger than the skin opening',
    'NPIAP 2016 stages: 1 (non-blanchable erythema), 2 (partial thickness), 3 (fat visible), 4 (fascia, muscle, tendon or bone), unstageable, deep tissue pressure injury',
    'In darkly pigmented skin assess temperature, consistency, oedema and pain as well as colour to detect early injury',
    'Shea\'s closed ulcer: a small sinus may drain a large bursa that must be excised completely',
    'Osteomyelitis is diagnosed best by bone histology and culture; surface swabs do not reflect bone infection',
    'Optimise nutrition, anaemia, spasm, contractures, bowel and bladder soiling, infection and smoking before surgery',
    'Core operative principles: radical excision of ulcer and bursa, conservative ostectomy, obliteration of dead space, large padded flap, suture line away from pressure, suction drains',
    'Avoid total and especially bilateral ischiectomy, which causes perineal ulcers and urethral fistula',
    'Sacrum: gluteal rotation, V-Y gluteal or SGAP flaps; ischium: gluteal thigh, V-Y hamstring, gracilis; trochanter: TFL, vastus lateralis, ALT',
    'Design the first flap so it can be re-advanced or re-rotated, and record which flaps have been used',
    'Recurrence is common and driven mainly by behavioural, social and equipment factors; ischial ulcers recur most',
    'Biopsy any long-standing ulcer that changes character to exclude Marjolin squamous cell carcinoma',
  ],
  examTips: [
    'Begin any answer on pressure ulcer surgery with the whole patient and the cause, then the wound, then the operation; examiners mark down candidates who jump straight to flaps',
    'Know the NPIAP 2016 definition and staging table verbatim, including unstageable, deep tissue, device-related and mucosal injuries, and explain why "injury" replaced "ulcer"',
    'Be ready to name, with blood supply, two flaps each for sacral, ischial and trochanteric ulcers, and to justify your first choice in walking and non-walking patients',
    'Quote the landmark work (Landis, Kosiak, Daniel, Conway and Griffith) and state the practical lesson from each',
    'In a long case of a paraplegic patient with a recurrent ulcer, list the reasons for recurrence and how you would correct each before offering surgery',
    'Explain why total ischiectomy is avoided and what happens after bilateral ischiectomy',
    'Discuss adaptations for resource-limited practice, including assessment of dark skin and affordable prevention, since this is expected in WACS and NPMCN examinations',
  ],
  clinicalPearls: [
    'If you cannot control the spasm, you cannot keep the flap: treat triggers and titrate antispasmodics before surgery, and never stop baclofen abruptly',
    'Paint the cavity with methylene blue before excision; any blue left behind is residual bursa',
    'Operate on ischial ulcers with the hips flexed so the flap is designed to cover the tuberosity in the sitting position',
    'A stable, dry eschar on a heel is a biological dressing; leave it alone and off-load the heel',
    'Persistent soiling will defeat any sacral or ischial flap; a diverting colostomy is sometimes the most important operation',
    'Send bone from the resection margin for histology and culture at every ostectomy; it decides the antibiotic course',
    'Ask the patient how many hours a day they sit, what cushion they use, and who turns them at night; the answers often explain the ulcer',
    'Look at every pressure area on admission, not just the one you were called about, and feel dark skin for warmth and induration',
  ],
  commonMistakes: [
    'Operating on a malnourished, anaemic patient with uncontrolled spasm and faecal soiling, then blaming the flap when it dehisces',
    'Excising only the visible ulcer and leaving the bursa, sinus tracts and infected bone',
    'Performing total or bilateral ischiectomy, transferring pressure to the perineum and urethra',
    'Using the largest or only remaining flap first, leaving nothing for the predictable recurrence',
    'Treating colonisation with prolonged systemic antibiotics, or relying on surface swabs to diagnose osteomyelitis',
    'Placing the suture line over the bony prominence or closing under tension',
    'Removing drains early, leading to seroma, infection and dehiscence under large buttock flaps',
    'Allowing unrestricted sitting soon after surgery without a graduated protocol and flap inspection',
    'Missing early pressure injury in dark skin by relying on redness alone',
    'Failing to biopsy a long-standing ulcer that has changed in character, missing a Marjolin ulcer',
  ],
  references: [
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel and Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. Haesler E, editor. EPUAP/NPIAP/PPPIA; 2019.',
    'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel Pressure Injury Staging System. J Wound Ostomy Continence Nurs. 2016;43(6):585–597.',
    'Kosiak M. Etiology of decubitus ulcers. Arch Phys Med Rehabil. 1961;42:19–29.',
    'Daniel RK, Priest DL, Wheatley DC. Etiologic factors in pressure sores: an experimental model. Arch Phys Med Rehabil. 1981;62(10):492–498.',
    'Conway H, Griffith BH. Plastic surgery for closure of decubitus ulcers in patients with paraplegia: based on experience with 1,000 cases. Am J Surg. 1956;91(6):946–975.',
    'Bergstrom N, Braden BJ, Laguzza A, Holman V. The Braden Scale for predicting pressure sore risk. Nurs Res. 1987;36(4):205–210.',
    'Shea JD. Pressure sores: classification and management. Clin Orthop Relat Res. 1975;(112):89–100.',
    'Hurwitz DJ, Swartz WM, Mathes SJ. The gluteal thigh flap: a reliable, sensate flap for the closure of buttock and perineal wounds. Plast Reconstr Surg. 1981;68(4):521–532.',
    'Keys KA, Daniali LN, Warner KJ, Mathes DW. Multivariate predictors of failure after flap coverage of pressure ulcers. Plast Reconstr Surg. 2010;125(6):1725–1734.',
    'Larson DL, Gilstrap J, Simonelic K, Carrera GF. Is there a simple, definitive, and cost-effective way to diagnose osteomyelitis in the pressure ulcer patient? Plast Reconstr Surg. 2011;127(2):670–676.',
    'Neligan PC, editor. Plastic Surgery. 4th ed. Volume 4: Lower Extremity, Trunk and Burns (chapter on pressure sores). Elsevier; 2018.',
    'Mathes SJ, Nahai F. Reconstructive Surgery: Principles, Anatomy and Technique. Churchill Livingstone; 1997.',
    'Sameem M, Au M, Wood T, Farrokhyar F, Mahoney J. A systematic review of complication and recurrence rates of musculocutaneous, fasciocutaneous, and perforator-based flaps for treatment of pressure sores. Plast Reconstr Surg. 2012;130(1):67e–77e.',
    'Consortium for Spinal Cord Medicine. Acute Management of Autonomic Dysreflexia: Individuals with Spinal Cord Injury Presenting to Health-Care Facilities. Clinical Practice Guideline. Paralyzed Veterans of America.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A nurse on a medical ward in Enugu reports that a 72-year-old woman admitted with stroke four days ago has an area over the sacrum that is warmer and firmer than the surrounding skin, with a purplish-maroon hue visible only in good light. The skin is intact and does not blanch. What is the most accurate NPIAP classification?',
      options: [
        'Stage 1 pressure injury',
        'Stage 2 pressure injury',
        'Deep tissue pressure injury',
        'Unstageable pressure injury',
        'Incontinence-associated dermatitis',
      ],
      correctAnswer: 2,
      explanation: 'Persistent non-blanchable deep red, maroon or purple discoloration of intact skin defines a deep tissue pressure injury, which reflects damage at the bone–muscle interface and may evolve rapidly into a full-thickness ulcer. Stage 1 is non-blanchable erythema without purple or maroon change. Stage 2 has exposed dermis or a blister. Unstageable refers to full-thickness loss obscured by slough or eschar. Incontinence-associated dermatitis is a moisture injury, typically diffuse and superficial, not localised over bone with deep discoloration.',
    },
    {
      id: 'q2',
      question: 'A 28-year-old man with T10 complete paraplegia after a motorcycle crash has a 3 cm skin opening over the right ischial tuberosity. Probing reveals a cavity extending 6 cm in every direction down to bone. Which pathophysiological principle best explains why the cavity is much larger than the skin defect?',
      options: [
        'Pressure is highest at the bone–muscle interface and muscle tolerates ischaemia less well than skin',
        'Skin has a higher metabolic rate than muscle and therefore necroses first',
        'Shear forces act mainly on the epidermis and spare the deep tissues',
        'Capillary pressure in muscle is higher than in skin, so muscle is protected',
        'Denervation makes skin more susceptible to necrosis than muscle',
      ],
      correctAnswer: 0,
      explanation: 'Load transmitted through bone produces a cone-shaped pressure distribution, highest at the bone, and muscle, with its high metabolic rate, is more vulnerable to ischaemia and deformation than skin, as Daniel and colleagues showed. The result is an iceberg ulcer with a small skin opening. Skin, not muscle, is the more tolerant tissue. Shear acts on the deep vessels as tissues move relative to skin. Denervation increases susceptibility of all tissues, not skin preferentially.',
    },
    {
      id: 'q3',
      question: 'A 35-year-old paraplegic man is listed for reconstruction of a stage 4 sacral ulcer. He has frequent violent flexor spasms several times an hour, a urinary infection and constipation. His albumin is improving and the wound is clean. What is the most appropriate next step?',
      options: [
        'Proceed with a gluteal rotation flap, as spasm usually settles after surgery',
        'Perform a skin graft to avoid placing a flap at risk from spasm',
        'Proceed with surgery and restrain the lower limbs postoperatively',
        'Start dantrolene on the morning of surgery and proceed',
        'Defer surgery, treat the urinary infection and constipation, and titrate antispasmodic therapy',
      ],
      correctAnswer: 4,
      explanation: 'Uncontrolled spasm shears flaps, disrupts suture lines and causes haematoma, and infection and constipation are common triggers. They should be treated and antispasmodics (for example baclofen titrated gradually) optimised before reconstruction. Spasm does not settle because of surgery, and starting a new drug on the day of operation gives no time for control or titration. Restraining limbs does not prevent internal shear. A skin graft over bone in a stage 4 sacral ulcer will not provide durable cover.',
    },
    {
      id: 'q4',
      question: 'During excision of a recurrent left ischial ulcer in a wheelchair user, the registrar proposes a total ischiectomy to "prevent any future recurrence" because the right ischium was removed completely two years earlier. What is the main danger of this plan?',
      options: [
        'Sciatic nerve palsy is inevitable after a second ischiectomy',
        'Weight is transferred to the perineum, risking perineal ulceration and urethral fistula',
        'The hip joint will dislocate posteriorly in all cases',
        'Bilateral ischiectomy causes pelvic ring instability requiring fixation',
        'Hamstring detachment prevents future V-Y advancement flaps',
      ],
      correctAnswer: 1,
      explanation: 'After bilateral total ischiectomy the sitting weight falls on the perineum and the urethra, causing perineal ulcers and urethral fistula. Partial ischiectomy, reducing only the prominent tuberosity, is standard. Sciatic injury is a risk of any ischial dissection but is not inevitable. Hip dislocation and pelvic ring instability are not the recognised consequences. Hamstring origins may be detached in V-Y advancement, but this is not the main argument against total ischiectomy.',
    },
    {
      id: 'q5',
      question: 'A 40-year-old woman with paraplegia has a stage 4 ischial ulcer with exposed bone. A surface swab grew Pseudomonas and Proteus. ESR and CRP are moderately raised and the plain radiograph is equivocal. MRI is not available. What is the most reliable way to determine whether she has osteomyelitis?',
      options: [
        'Repeat surface swabs after cleaning the wound with saline',
        'Treat for six weeks with antibiotics directed at the swab organisms',
        'A positive probe-to-bone test alone',
        'Bone biopsy for histology and culture at debridement or definitive surgery',
        'Technetium bone scintigraphy',
      ],
      correctAnswer: 3,
      explanation: 'Bone histology and culture remain the gold standard for diagnosing osteomyelitis beneath a pressure ulcer and guide antibiotic choice; one sample from the resection margin for histology and one for culture is practical. Surface swabs reflect colonisation, not bone infection, and treating them for six weeks is unjustified. A positive probe-to-bone test raises the probability but does not confirm infection. Bone scintigraphy is sensitive but poorly specific here because of reactive change.',
    },
    {
      id: 'q6',
      question: 'A 23-year-old ambulatory man developed a 6 cm sacral pressure ulcer during a prolonged ICU stay after a head injury. He has made a full neurological recovery. Which reconstruction best preserves his function?',
      options: [
        'Superior gluteal artery perforator flap',
        'Bilateral gluteus maximus musculocutaneous V-Y advancement flaps',
        'Total thigh flap',
        'Tensor fasciae latae flap',
        'Gracilis musculocutaneous flap',
      ],
      correctAnswer: 0,
      explanation: 'In walking patients the gluteus maximus is an important hip extensor and should be preserved; a superior gluteal artery perforator flap provides durable fasciocutaneous cover without sacrificing muscle. Bilateral musculocutaneous V-Y flaps that advance the whole muscle compromise hip extension. The total thigh flap is a salvage operation involving femurectomy. The TFL and gracilis flaps are designed for trochanteric and ischial defects and do not reach the sacrum reliably.',
    },
    {
      id: 'q7',
      question: 'You are designing the first operation for a large ischial ulcer in a 30-year-old paraplegic man who is likely to sit for many decades. Which principle is most important in choosing the flap?',
      options: [
        'Use a free flap to avoid using local tissue',
        'Choose the smallest flap that just closes the skin defect',
        'Choose a flap that can be re-advanced or re-rotated if the ulcer recurs',
        'Always use muscle because it remains bulky for life',
        'Place the suture line directly over the tuberosity so it is easy to inspect',
      ],
      correctAnswer: 2,
      explanation: 'Ischial ulcers recur most often, so the first flap should be designed for reuse, such as a V-Y hamstring or gluteal thigh flap that can be re-advanced. A free flap is rarely needed when local options exist. A minimal flap risks tension and inadequate padding. Muscle atrophies after denervation, so its bulk is not maintained. The suture line should lie away from the pressure point, not over the tuberosity.',
    },
    {
      id: 'q8',
      question: 'A 55-year-old man with T4 complete paraplegia undergoing debridement of a sacral ulcer becomes acutely hypertensive at 210/120 mmHg with bradycardia and flushing above the lesion level when the surgeon begins debridement under sedation. What is the most likely diagnosis?',
      options: [
        'Malignant hyperthermia',
        'Local anaesthetic toxicity',
        'Thyroid storm',
        'Phaeochromocytoma crisis',
        'Autonomic dysreflexia',
      ],
      correctAnswer: 4,
      explanation: 'Autonomic dysreflexia occurs in lesions at or above T6: a noxious stimulus below the lesion triggers unopposed sympathetic outflow, causing severe hypertension, with reflex bradycardia and flushing above the level. Surgical stimulation, bladder distension and bowel distension are classic triggers. Malignant hyperthermia causes hypercarbia, rigidity and tachycardia. Local anaesthetic toxicity causes neurological signs and arrhythmias. Thyroid storm and phaeochromocytoma usually cause tachycardia and are not linked to a stimulus below a cord lesion.',
    },
    {
      id: 'q9',
      question: 'A paraplegic woman has a recurrent trochanteric ulcer. Imaging shows destruction of the femoral head and a septic hip joint communicating with the ulcer. She is not ambulant. What is the most appropriate surgical plan?',
      options: [
        'Excise the ulcer and close with a TFL flap, treating the hip with antibiotics alone',
        'Girdlestone resection of the proximal femur with a vastus lateralis flap to fill the dead space and appropriate skin cover',
        'Total hip replacement followed by a TFL flap',
        'Skin graft the ulcer and aspirate the hip weekly',
        'Hip disarticulation without soft tissue reconstruction',
      ],
      correctAnswer: 1,
      explanation: 'A septic, destroyed hip in a non-ambulatory patient is treated by resection of the infected proximal femur (Girdlestone procedure) with muscle, typically vastus lateralis, filling the dead space, and appropriate skin cover. Closing over an untreated septic joint will fail. Arthroplasty in an infected field is contraindicated. Skin grafting with aspiration does not address infected bone. Disarticulation is a more radical salvage option and still requires soft tissue cover.',
    },
    {
      id: 'q10',
      question: 'Three weeks after an inferior gluteal thigh flap for an ischial ulcer, a paraplegic man is allowed to begin sitting. After 30 minutes in a wheelchair, the flap is red, and the redness persists 45 minutes after he returns to bed. What should be done?',
      options: [
        'Continue the same sitting time, as redness is expected',
        'Double the sitting time to accustom the flap to pressure',
        'Abandon sitting permanently and advise lifelong bed rest',
        'Reduce sitting time, inspect the cushion and progress more slowly',
        'Return to theatre to re-advance the flap',
      ],
      correctAnswer: 3,
      explanation: 'In a graduated sitting protocol, redness that does not fade within about 30 minutes indicates excessive load; the duration is reduced, the cushion and seating are checked, and progression is slowed. Continuing or increasing sitting would risk breakdown. There is no breakdown to justify reoperation. Lifelong bed rest is neither necessary nor acceptable, since the aim is a return to safe sitting with pressure relief.',
    },
    {
      id: 'q11',
      question: 'A 50-year-old man has had an ischial pressure ulcer for 18 years. Over the last three months the edge has become heaped-up and everted, it bleeds on dressing changes and the discharge is more offensive. What is the most important next step?',
      options: [
        'Start broad-spectrum antibiotics for presumed infection',
        'Take multiple biopsies from the ulcer edge',
        'Apply NPWT to promote granulation',
        'Proceed directly to a V-Y hamstring flap',
        'Request a sinogram to define the tracts',
      ],
      correctAnswer: 1,
      explanation: 'A long-standing ulcer that develops everted, heaped-up edges, contact bleeding and increased discharge must be biopsied at several points on the edge to exclude Marjolin ulcer, a squamous cell carcinoma that is often aggressive. Antibiotics do not address the possibility of malignancy. NPWT is contraindicated over malignancy. Reconstruction before diagnosis risks inadequate excision margins. A sinogram does not address the main concern.',
    },
    {
      id: 'q12',
      question: 'A 26-year-old paraplegic man is being prepared for a sacral flap. The ulcer is constantly soiled with faeces despite a bowel programme, and two previous closures have dehisced with infection. Which intervention is most likely to improve the outcome of the next reconstruction?',
      options: [
        'Use a larger flap with more muscle',
        'Prescribe prolonged oral antibiotics',
        'Delay surgery until the albumin exceeds a fixed threshold',
        'Use absorbable skin sutures',
        'Perform a diverting colostomy before reconstruction',
      ],
      correctAnswer: 4,
      explanation: 'Persistent faecal soiling that defeats a bowel programme is a recognised indication for a diverting colostomy before sacral or ischial reconstruction, because contamination causes infection and dehiscence. A larger flap does not prevent soiling. Prolonged antibiotics without removing the source will fail and encourage resistance. Albumin is influenced by inflammation and is not the main problem here. Suture choice is minor compared with the underlying contamination.',
    },
    {
      id: 'q13',
      question: 'A paraplegic man presents with a trochanteric pressure ulcer. He is not ambulant and has no previous operations. The defect after excision and trochanteric ostectomy measures 8 cm by 6 cm. Which flap is the classic workhorse for this defect?',
      options: [
        'Tensor fasciae latae musculocutaneous flap',
        'Superior gluteal artery perforator flap',
        'Gracilis musculocutaneous flap',
        'Medial plantar artery flap',
        'Latissimus dorsi free flap',
      ],
      correctAnswer: 0,
      explanation: 'The TFL flap, supplied by the ascending branch of the lateral circumflex femoral artery, is the classic choice for trochanteric ulcers. It reaches the trochanter readily as a rotation, V-Y or transposition flap and can be sensate in low lesions. The SGAP flap is used mainly for sacral defects. The gracilis is suited to ischial and perineal defects. The medial plantar flap covers the heel. A free flap is unnecessary when reliable local flaps exist.',
    },
    {
      id: 'q14',
      question: 'A Braden assessment of a 68-year-old woman admitted after a femoral neck fracture gives the following: sensory perception 3, moisture 2, activity 1, mobility 2, nutrition 2, friction and shear 1. How should this result be interpreted?',
      options: [
        'Score 11, low risk; no specific prevention needed',
        'Score 23, maximum risk; she needs an air-fluidised bed',
        'Score 11, but the Braden scale cannot be used after fractures',
        'Score 11, high risk; start a structured prevention plan',
        'Score 15, mild risk; reassess only at discharge',
      ],
      correctAnswer: 3,
      explanation: 'The total is 3+2+1+2+2+1 = 11. On the Braden scale, lower scores indicate higher risk, and scores of 18 or below are commonly taken as at risk, so 11 indicates high risk and requires a structured prevention plan with repositioning, support surface, moisture and nutrition management. A score of 23 is the lowest risk, not the highest. The scale is valid in orthopaedic patients. Reassessment should be regular, not deferred to discharge.',
    },
    {
      id: 'q15',
      question: 'In an outpatient clinic, a paraplegic man asks why his first sacral flap, closed under tension with the suture line directly over the sacrum, broke down within weeks. Which principle of Conway and Griffith was most clearly violated?',
      options: [
        'Use of suction drains under the flap',
        'Excision of the bursa and calcified tissue',
        'Placement of the suture line away from the pressure point with tension-free closure',
        'Preoperative nutritional optimisation',
        'Postoperative graduated sitting protocol',
      ],
      correctAnswer: 2,
      explanation: 'Conway and Griffith established that deep pressure ulcers need a large padded flap closed without tension, with the suture line placed away from the bony prominence. A tense suture line over the sacrum is exposed to both pressure and shear and commonly dehisces. Drains, bursectomy, nutrition and sitting protocols are also important, but the scenario specifically describes tension and suture line position, which are the clearest violations.',
    },
    {
      id: 'q16',
      question: 'A 20-year-old man with traumatic paraplegia had a gluteal rotation flap for a sacral ulcer 18 months ago. A 4 cm recurrence has developed at the same site. He now works and sits for 12 hours a day on a worn foam cushion without performing pressure relief. What is the best initial approach?',
      options: [
        'Immediate re-rotation of the gluteal flap',
        'A new SGAP flap from the contralateral buttock',
        'Long-term antibiotics',
        'Identify and correct the causes, including seating, cushion and pressure-relief behaviour, before deciding on surgery',
        'A total thigh flap to provide maximal padding',
      ],
      correctAnswer: 3,
      explanation: 'Every recurrence demands a search for its cause before reoperation. Prolonged sitting, an inadequate cushion and lack of pressure relief explain this recurrence, and correcting them may allow healing or will at least protect a later flap. Re-rotation is a sensible later option, but operating immediately repeats the failure. A new SGAP flap uses fresh tissue unnecessarily. Antibiotics do not address pressure. The total thigh flap is a last-resort salvage procedure.',
    },
    {
      id: 'q17',
      question: 'A 75-year-old woman with advanced dementia, bedbound and with poor oral intake, has a stage 4 sacral ulcer. Her family asks about surgery. She has multiple comorbidities and her life expectancy is judged to be short. What is the most appropriate plan?',
      options: [
        'Non-operative care focused on comfort, odour control, pain relief and prevention of further ulcers',
        'Bilateral V-Y gluteal advancement flaps after a short period of nutritional support',
        'Diverting colostomy followed by a gluteal rotation flap',
        'NPWT followed by a split-thickness skin graft',
        'Superior gluteal artery perforator flap under spinal anaesthesia',
      ],
      correctAnswer: 0,
      explanation: 'In a frail patient with limited life expectancy, poor nutrition and no realistic prospect of postoperative adherence, the goals of care are comfort and dignity: pain relief, odour and exudate control, off-loading and prevention of new ulcers. Major flap surgery or colostomy carries high risk and little likelihood of benefit. Skin grafting over a deep sacral ulcer will not provide durable cover. Surgery for the elderly is reserved for otherwise fit, well-supported patients.',
    },
    {
      id: 'q18',
      question: 'A 3-month-old infant in the neonatal unit has a stage 2 pressure injury on the nasal columella. Which is the most likely cause?',
      options: [
        'Prolonged supine positioning on a hard mattress',
        'Shear from raising the head of the cot',
        'Nasal prongs used for continuous positive airway pressure',
        'Moisture from nappy dermatitis',
        'Malnutrition from feeding intolerance',
      ],
      correctAnswer: 2,
      explanation: 'Medical devices are the leading cause of pressure injuries in neonates and children, and nasal CPAP prongs commonly injure the columella and nasal septum. The injury conforms to the shape of the device. Supine positioning causes occipital injuries in infants, not columellar ones. Shear from cot elevation affects the sacrum. Nappy dermatitis affects the perineum and buttocks. Malnutrition lowers tissue tolerance but does not explain the specific site.',
    },
    {
      id: 'q19',
      question: 'A paraplegic man has a deep ischial ulcer with a large cavity extending to the tuberosity after excision. He is not ambulant and the posterior thigh is unscarred. Which reconstruction combines a reliable blood supply, the ability to re-advance and, if sacral sensation were preserved, sensory potential via the posterior cutaneous nerve of the thigh?',
      options: [
        'Gracilis muscle flap with split-thickness skin graft',
        'Tensor fasciae latae flap',
        'Superior gluteal artery perforator flap',
        'Lumbar artery perforator flap',
        'Inferior gluteal thigh flap',
      ],
      correctAnswer: 4,
      explanation: 'The gluteal thigh flap described by Hurwitz, Swartz and Mathes is based on the descending branch of the inferior gluteal artery, which accompanies the posterior cutaneous nerve of the thigh. It can be rotated or advanced into ischial defects, can carry the lower gluteus maximus for bulk, and can be re-advanced. The gracilis provides bulk but its skin paddle is less reliable and it is not sensate. The TFL is mainly for the trochanter, and the SGAP and lumbar flaps are designed for sacral defects.',
    },
    {
      id: 'q20',
      question: 'A senior registrar plans to use methylene blue during excision of a closed ischial pressure ulcer with a small sinus opening. What is the purpose of this step?',
      options: [
        'To assess the perfusion of the planned flap',
        'To stain the bursa and sinus tracts so they can be excised completely',
        'To identify a urethral fistula intraoperatively',
        'To sterilise the cavity before closure',
        'To mark the sciatic nerve',
      ],
      correctAnswer: 1,
      explanation: 'Painting the ulcer cavity with methylene blue stains the bursal lining and sinus tracts, so the surgeon can excise them en bloc; blue tissue left behind indicates residual bursa, which is a cause of recurrence and seroma. Dye injected into the cavity does not assess flap perfusion. A urethral fistula is identified by urethrography or cystoscopy. Methylene blue is not used as a sterilising agent, and it does not mark nerves.',
    },
    {
      id: 'q21',
      question: 'A consultant explains to residents why muscle flaps are no longer considered essential for ischial pressure ulcers in paraplegic patients. Which statement best supports this view?',
      options: [
        'Muscle cannot fill dead space as well as fat',
        'Muscle flaps have an unreliable blood supply in the buttock',
        'Muscle flaps cannot be re-advanced after recurrence',
        'Muscle flaps transmit pressure directly to the skin',
        'Denervated muscle atrophies, so long-term padding is provided largely by fat and fascia',
      ],
      correctAnswer: 4,
      explanation: 'Muscle was traditionally used to provide bulk and resist infection, but denervated muscle atrophies over time and is the tissue most sensitive to pressure, so durable padding depends largely on fat and fascia. Fasciocutaneous and perforator flaps have comparable outcomes in many series and spare muscle for future use. Muscle fills dead space well, its blood supply in the buttock is reliable, and musculocutaneous flaps can be re-advanced. Pressure transmission is not the argument.',
    },
    {
      id: 'q22',
      question: 'On a busy Nigerian orthopaedic ward with no specialist mattresses, a senior nurse asks for the single most effective low-cost measure to prevent sacral and heel pressure injuries in patients in traction. What should you advise?',
      options: [
        'Ring (doughnut) cushions under the sacrum and heels',
        'Vigorous massage of bony prominences each shift',
        'Scheduled repositioning with pillows, heels floated off the bed and the head of the bed at or below 30 degrees',
        'Routine prophylactic oral antibiotics',
        'Daily albumin infusions',
      ],
      correctAnswer: 2,
      explanation: 'Regular, scheduled repositioning, floating the heels and limiting head elevation to reduce sacral shear are effective and inexpensive measures recommended by the international guideline. Ring cushions concentrate pressure around the ring and impair blood flow to the centre. Massage of bony prominences does not prevent injury and may damage tissue. Prophylactic antibiotics have no role in prevention. Albumin infusions do not correct malnutrition or prevent pressure injury.',
    },
    {
      id: 'q23',
      question: 'Ten days after bilateral gluteal V-Y advancement flaps for a sacral ulcer, a paraplegic man develops a tense, fluctuant swelling under the flap. He has low-grade fever. The drains were removed on the third day because output was "moderate". What is the most likely cause and management?',
      options: [
        'Flap venous congestion; apply leeches',
        'Seroma or haematoma from early drain removal; drain it and re-establish suction drainage',
        'Residual osteomyelitis; start six weeks of antibiotics without intervention',
        'Marjolin ulcer; biopsy the swelling',
        'Autonomic dysreflexia; give nifedipine',
      ],
      correctAnswer: 1,
      explanation: 'Large dead spaces under buttock flaps produce seroma and haematoma, especially if drains are removed before output is low, and the collection may become infected. It should be drained and suction re-established, with culture if infection is suspected. Venous congestion presents as a dusky, swollen flap, not a fluctuant collection. Osteomyelitis would not cause a tense fluctuant swelling within ten days, and antibiotics alone ignore the collection. Marjolin ulcer and dysreflexia do not fit.',
    },
    {
      id: 'q24',
      question: 'A 31-year-old woman with T12 paraplegia is 30 weeks pregnant. She has a small stage 2 ischial pressure injury that developed as her weight increased. What is the most appropriate management?',
      options: [
        'Off-loading, seating review and wound care, deferring any elective surgery until after delivery',
        'Urgent V-Y hamstring flap before the third trimester ends',
        'Induction of labour to reduce pressure on the ischium',
        'Total ischiectomy at the time of caesarean section',
        'Bed rest in the supine position until delivery',
      ],
      correctAnswer: 0,
      explanation: 'A stage 2 injury is partial thickness and usually heals with off-loading and wound care. Pregnant women with SCI need intensified prevention and seating review because of weight gain and altered posture, and elective reconstruction is deferred until after delivery. A flap is unnecessary for a stage 2 injury. Induction and total ischiectomy are inappropriate. Supine bed rest risks sacral injury and aortocaval compression in late pregnancy.',
    },
    {
      id: 'q25',
      question: 'A 45-year-old paraplegic man has massive recurrent ulcers over the right ischium, trochanter and sacrum, with osteomyelitis of the proximal femur and a destroyed hip joint. All local flaps on the right have been used. He is septic despite repeated debridement. Which operation offers the most tissue for reconstruction?',
      options: [
        'Contralateral gracilis flap',
        'Bilateral SGAP flaps',
        'Split-thickness skin grafting after NPWT',
        'Total thigh flap with removal of the femur',
        'Contralateral TFL flap',
      ],
      correctAnswer: 3,
      explanation: 'The total thigh flap, which removes the femur and uses the filleted thigh soft tissues on the femoral vessels, provides a very large amount of well-vascularised tissue for massive pelvic defects and removes infected femur. It is reserved for salvage in fully informed patients. A single gracilis or TFL flap is too small for three confluent ulcers. SGAP flaps cannot cover the ischium and trochanter together. Skin grafting does not address osteomyelitis or provide padding.',
    },
  ],
};

export default article;
