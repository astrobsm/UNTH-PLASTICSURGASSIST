import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Venomous Stings and Bites: Envenoming in Surgical Practice`,

  overview: `A 26-year-old farmer from a village in the Benue valley is carried into the emergency department at night, eleven hours after he trod on a snake while weeding a yam farm. A traditional healer has tied a tight cord around his thigh, made several cuts over the bite on his ankle and rubbed in a black powder. His leg is swollen to the groin, his gums are oozing blood, and the venepuncture site from a drip set up at a private clinic on the way is still bleeding. Blood drawn into a clean glass tube is still liquid twenty minutes later. In the next bed a 7-year-old girl, stung on the foot by a scorpion while fetching firewood, is screaming with pain, sweating and vomiting. Later that night a 45-year-old trader who has been stung by a swarm of bees at a market arrives hoarse, wheezing and hypotensive.

These three patients illustrate the scope of this lecture. Envenoming is the injection of venom, a toxic secretion produced in a specialised gland, into the tissues of a victim by a bite or a sting. It is distinct from poisoning, in which a toxin is swallowed, inhaled or absorbed passively (for example eating a toxic fish or toad). Envenoming may cause local tissue destruction, bleeding, paralysis, shock, kidney failure and death, and in survivors it leaves a large legacy of amputation, contracture, chronic ulceration and blindness. In 2017 the World Health Organization (WHO) restored snakebite envenoming to its list of priority neglected tropical diseases, and in 2019 it launched a strategy that aims to halve snakebite deaths and disability by 2030.

Snakebite dominates this subject in Nigeria. The West African carpet viper (saw-scaled viper, Echis ocellatus) is responsible for most bites and most deaths in the northern and middle-belt savanna, where it causes a consumption coagulopathy that can kill by bleeding days after an apparently trivial bite. Spitting cobras, puff adders, mambas and night adders account for much of the remainder. Scorpion stings, Hymenoptera (bee, wasp and ant) stings, spider bites, centipede bites and occasional marine stings complete the picture.

Surgeons meet these patients at every stage. The general and emergency surgeon resuscitates them in the emergency department; the orthopaedic and plastic surgeon is asked about "compartment syndrome", debridement, necrotic digits, skin cover and contractures; and the surgeon in a district hospital may be the only doctor available to decide whether to give antivenom. Many of the most serious harms in Nigerian practice are iatrogenic or traditional: tight tourniquets causing limb gangrene, incisions that bleed uncontrollably in a coagulopathic patient, unnecessary fasciotomies, and antivenom withheld for fear of reactions or given in the wrong dose.

This lecture is written for students on the Surgery 2 posting (general and emergency surgery), house officers and junior residents. The core, pitched at the MBBS final examination, covers the epidemiology of envenoming, the medically important animals, the pathophysiology of venoms, the clinical syndromes, the 20-minute whole blood clotting test, first aid, the indications for and administration of antivenom, and the surgical management of local tissue damage. Subsections on venom biochemistry, the antivenom trials conducted in Nigeria, antivenom reactions, neurotoxic respiratory failure, scorpion autonomic storm and Hymenoptera anaphylaxis go to the depth expected of a candidate in the WACS and NPMCN Part I (membership) examinations. Neighbouring subjects such as dog and human bites, rabies prophylaxis and general wound care are covered in other library articles and are mentioned here only where they overlap.`,

  learningObjectives: [
    `Define envenoming, distinguish it from poisoning and from a dry bite, and describe the global and Nigerian burden of snakebite and other venomous injuries.`,
    `Identify the medically important venomous snakes of Nigeria and West Africa, their families and the clinical syndromes their venoms produce.`,
    `Explain the pathophysiology of venom-induced consumption coagulopathy, neurotoxic paralysis, cytotoxic tissue necrosis, myotoxicity and venom-induced acute kidney injury.`,
    `Give correct first aid for snakebite and recognise the harm caused by tourniquets, incisions, suction and traditional remedies.`,
    `Perform and interpret the 20-minute whole blood clotting test and select the other investigations needed to grade envenoming.`,
    `State the indications for antivenom, administer it safely with appropriate premedication and monitoring, recognise and treat early and late antivenom reactions, and decide when to repeat the dose.`,
    `Manage local tissue damage surgically: recognise true compartment syndrome, time debridement correctly and plan reconstruction and rehabilitation.`,
    `Recognise and manage scorpion envenoming, Hymenoptera stings including anaphylaxis and mass envenoming, spider bites and marine envenoming.`,
    `Adapt the management of envenoming to children, pregnant women, the elderly and resource-limited rural hospitals.`,
  ],

  sections: [
    {
      title: `Definitions and Burden of Envenoming`,
      content: `Precise terms matter because they drive treatment decisions and are favourite examination openings.

| Term | Meaning |
|---|---|
| Venom | Toxic secretion of a specialised gland, delivered by a bite, sting or spine |
| Envenoming (envenomation) | Clinical effects produced by venom injected into a victim |
| Poison | Toxin acquired passively by ingestion, inhalation or contact |
| Dry bite | Bite by a venomous animal in which no or trivial venom is injected |
| Local envenoming | Effects confined to the bite site and draining lymphatics |
| Systemic envenoming | Effects distant from the bite: bleeding, paralysis, shock, kidney injury |
| Antivenom | Purified immunoglobulin (or fragments) from animals immunised with venom |
| Monospecific antivenom | Raised against the venom of one species |
| Polyspecific antivenom | Raised against a mixture of venoms of several species |

A large proportion of bites by venomous snakes are dry bites; estimates vary widely between species and studies, which is why antivenom is given for signs of envenoming and not merely because a bite has occurred.`,
      subsections: [
        {
          title: `Global burden`,
          content: `WHO estimates that roughly 4.5–5.4 million people are bitten by snakes each year, that 1.8–2.7 million of them develop clinical envenoming, and that 81,000–138,000 die. About three times as many survivors are left with permanent disability such as amputation or contracture. These figures are acknowledged to be underestimates because most victims in rural Africa and Asia are treated at home or by traditional healers and never enter a hospital register.

The burden falls on the poorest people in the world: subsistence farmers, herders, plantation workers, children walking barefoot, and people sleeping on the floor in houses without electricity. Snakebite is therefore an occupational disease of agriculture and a disease of poverty. South Asia carries the largest number of deaths, and sub-Saharan Africa carries a heavy and poorly measured burden.

Scorpion stings probably exceed a million per year worldwide, with deaths concentrated in children in North Africa, the Middle East, India, Mexico and South America. Hymenoptera stings are ubiquitous; most deaths result from anaphylaxis in sensitised people rather than from the venom itself, and mass attacks by aggressive African honeybees can kill by direct toxicity.`,
        },
        {
          title: `Snakebite in Nigeria and West Africa`,
          content: `Nigeria has one of the heaviest snakebite burdens in Africa, although reliable national figures do not exist. Hospital studies, particularly from the north-east and middle belt (Gombe, Plateau, Bauchi, Taraba, Benue and neighbouring states), show that the carpet viper Echis ocellatus causes the large majority of envenomings in the savanna. Specialist centres such as the Snakebite Treatment and Research Hospital at Kaltungo in Gombe State and the Zamko centre in Langtang, Plateau State, have treated many thousands of carpet viper victims and were the sites of the Nigerian antivenom trials described later.

In the southern forest and derived savanna, including Enugu and the rest of the south-east, the picture is more mixed: spitting cobras (Naja nigricollis), forest cobras, green mambas, Gaboon vipers, puff adders and night adders all occur, and carpet vipers are less common. Bites peak in the rainy season and the planting and harvesting months, when people are working in farms and snakes are active, and many bites occur at dusk or at night when victims walk without light.

Delayed presentation is the rule rather than the exception. Victims commonly go first to a traditional healer or a patent medicine vendor, arrive many hours or days later with tourniquets, incisions and herbal applications, and face the cost of antivenom out of pocket. The scarcity and price of effective antivenom remain the single largest barrier to good outcomes in Nigeria.`,
        },
      ],
    },
    {
      title: `Medically Important Venomous Snakes`,
      content: `Of roughly 3,000 snake species, about 600 are venomous and around 200 are considered medically important. Three families matter in Africa, and recognising them helps predict the syndrome, although treatment should be guided by clinical features rather than by the description of a snake in the dark.

| Family | Fangs | Examples in West Africa | Dominant venom effects |
|---|---|---|---|
| Viperidae (vipers) | Long, hinged, folding front fangs | Carpet viper (Echis ocellatus), puff adder (Bitis arietans), Gaboon viper (Bitis gabonica), night adders (Causus) | Local swelling and necrosis, coagulopathy, bleeding, shock |
| Elapidae (cobras, mambas) | Short, fixed front fangs | Black-necked spitting cobra (Naja nigricollis), forest cobra (Naja melanoleuca), Egyptian cobra (Naja haje group), green mambas (Dendroaspis viridis, Dendroaspis jamesoni) | Neurotoxic paralysis; spitting cobras cause local necrosis and eye injury |
| Atractaspididae | Side-stabbing fangs | Burrowing asps (Atractaspis) | Local pain and swelling; rare cardiac effects |
| Colubridae (back-fanged) | Rear fangs | Boomslang (Dispholidus typus), twig snakes (Thelotornis) | Delayed severe coagulopathy; rare bites, usually by snake handlers |

Pythons are non-venomous constrictors; their bites cause lacerations and occasionally crush injury but no envenoming.`,
      subsections: [
        {
          title: `The carpet viper (Echis ocellatus)`,
          content: `The carpet viper is a small snake, usually less than 60 cm long, with a pattern of pale eye-like markings and a habit of coiling and rubbing its scales together to make a rasping sound (hence "saw-scaled"). It lives in dry savanna, is well camouflaged and is easily trodden on. Its venom is rich in prothrombin activators and other haemostatically active enzymes. The hallmark is incoagulable blood with spontaneous systemic bleeding: gums, nose, old wounds, venepuncture sites, gastrointestinal and urinary tracts, and, in the fatal cases, intracranial haemorrhage. Local swelling is moderate and blistering or necrosis occurs in a minority. Untreated, coagulopathy may persist for days to weeks, and death from bleeding may occur long after the bite. Antivenom is dramatically effective at restoring coagulability.`,
        },
        {
          title: `Puff adder and Gaboon viper`,
          content: `The puff adder (Bitis arietans) is a thick-bodied, slow viper found throughout African savanna. Its venom is predominantly cytotoxic: massive local swelling, blistering, extensive necrosis, hypovolaemic shock from fluid sequestration in the bitten limb, and thrombocytopenia with spontaneous bleeding in some patients. The Gaboon viper (Bitis gabonica) of the forest has the longest fangs of any snake and an enormous venom yield; bites are uncommon but cause severe local and systemic envenoming including shock and cardiotoxicity.

Night adders (Causus species) are small, common around homes, and usually cause painful local swelling and lymphadenitis with little systemic effect. They are a frequent cause of bites in children.`,
        },
        {
          title: `Cobras and mambas`,
          content: `The black-necked spitting cobra (Naja nigricollis) is the most important elapid in Nigerian practice. Paradoxically for an elapid, its bite causes mainly local cytotoxic effects: painful progressive swelling, blistering and well-demarcated "skip" areas of necrosis that may extend over days, with neurotoxicity rare or mild. It can also spit venom accurately into the eyes of a person up to two or three metres away, causing intense conjunctivitis and corneal ulceration (venom ophthalmia).

Non-spitting cobras (forest cobra, Egyptian cobra group) and mambas cause neurotoxic envenoming: ptosis, external ophthalmoplegia, bulbar palsy and respiratory paralysis. Mamba venom contains dendrotoxins and fasciculins as well as postsynaptic neurotoxins, producing fasciculations, sweating, salivation and rapidly progressive paralysis that can kill within hours. Neurotoxic bites are less common in Nigeria than haemotoxic ones but are the most rapidly lethal.`,
        },
      ],
    },
    {
      title: `Venom Composition and Pathophysiology`,
      content: `Snake venoms are mixtures of dozens to hundreds of proteins and peptides. Each species has a characteristic composition, and the composition varies within a species with geography, age and diet, which is why antivenom made against one population may be less effective against another. The main toxin families and their effects are summarised below.

| Toxin family | Typical source | Mechanism | Clinical effect |
|---|---|---|---|
| Snake venom metalloproteinases (SVMPs) | Vipers | Degrade basement membrane of capillaries; activate prothrombin or factor X | Haemorrhage, swelling, coagulopathy, blistering |
| Serine proteases | Vipers | Thrombin-like fibrinogen cleavage; factor activation | Defibrination, incoagulable blood |
| Phospholipase A2 (PLA2) | Vipers and elapids | Membrane hydrolysis; presynaptic nerve terminal damage | Myotoxicity, neurotoxicity, haemolysis, inflammation |
| Three-finger toxins | Elapids | Block nicotinic acetylcholine receptors (postsynaptic); cytotoxins in spitting cobras | Paralysis; dermonecrosis |
| Dendrotoxins and fasciculins | Mambas | Block potassium channels; inhibit acetylcholinesterase | Fasciculation, excess acetylcholine effects |
| C-type lectin-like proteins | Vipers | Bind platelet receptors and clotting factors | Thrombocytopenia, platelet dysfunction |
| Hyaluronidase | Most snakes | Breaks down connective tissue matrix | Spreading factor for other toxins |
| L-amino acid oxidase | Many vipers | Oxidative injury | Local tissue damage |

Venom injected subcutaneously or intramuscularly is absorbed mainly through lymphatics before reaching the bloodstream. This is the physiological basis of limb immobilisation as first aid: muscle activity drives lymph flow, so keeping the limb still slows systemic spread.`,
      subsections: [
        {
          title: `Venom-induced consumption coagulopathy`,
          content: `Carpet viper venom contains powerful activators of prothrombin (ecarin-like metalloproteinases) and of factor X. These generate thrombin within the circulation, which converts fibrinogen to fibrin that is rapidly broken down. The result is consumption of fibrinogen and other factors, high fibrin degradation products and blood that will not clot: venom-induced consumption coagulopathy (VICC). Unlike classical disseminated intravascular coagulation, microvascular thrombosis and organ ischaemia are usually not prominent; the danger is bleeding.

At the same time, haemorrhagic metalloproteinases (haemorrhagins) damage the endothelium and basement membrane of small vessels, so blood leaks from vessels even before the clotting factors are exhausted. The combination of defective clotting and leaky vessels explains spontaneous bleeding from gums, old scars and the gastrointestinal tract, and catastrophic intracranial or retroperitoneal haemorrhage.

Clotting factor replacement alone (fresh frozen plasma, cryoprecipitate) does not reverse VICC while free venom continues to consume the new factors; antivenom neutralises the venom and allows the liver to restore factor levels over the following hours. This is why the clotting test usually becomes normal within about 3–9 hours of an adequate dose of antivenom (sometimes longer) and not instantly, and why it is rechecked at six hours.`,
        },
        {
          title: `Neurotoxicity`,
          content: `Postsynaptic (alpha) neurotoxins of cobras and mambas bind to the nicotinic acetylcholine receptor at the neuromuscular junction, producing a non-depolarising block similar to that of curare. Because the block is competitive, it may be partly reversed by anticholinesterases such as neostigmine, and antivenom can pull toxin off the receptor. Presynaptic neurotoxins (PLA2 based, such as those of kraits and some Australian elapids) destroy the nerve terminal; this damage is not reversed by antivenom once established, and recovery requires regeneration of the terminal over days to weeks.

Paralysis follows a descending pattern, probably because the muscles with the smallest motor units and highest firing rates are affected first: levator palpebrae (ptosis), external ocular muscles (diplopia, ophthalmoplegia), facial and bulbar muscles (inability to open the mouth, protrude the tongue, swallow or speak), neck flexors ("broken neck sign"), then intercostal muscles and diaphragm. Death results from airway obstruction by secretions and from respiratory failure.`,
        },
        {
          title: `Cytotoxicity, myotoxicity and kidney injury`,
          content: `Local tissue damage results from metalloproteinases, PLA2s and cytotoxins acting directly on cells, from oedema and from the inflammatory response. Swelling is usually within the subcutaneous tissue; true raised intracompartmental pressure is much less common than the appearance of the limb suggests. Necrosis may involve skin, fat, fascia and occasionally muscle, and secondary bacterial infection (often from bacteria in the snake's mouth and from contaminated traditional applications) may follow.

Myotoxic PLA2s cause rhabdomyolysis with myalgia, myoglobinuria and hyperkalaemia. Acute kidney injury in envenoming has several causes: hypotension and hypovolaemia, pigment nephropathy from haemoglobin or myoglobin, microangiopathic haemolysis with thrombotic microangiopathy, direct nephrotoxicity, and nephrotoxic traditional or prescribed drugs. It is particularly associated with viperine bites and with mass bee envenoming.`,
        },
      ],
    },
    {
      title: `Clinical Features and Syndromic Diagnosis`,
      content: `The snake is rarely brought in, and descriptions are unreliable. WHO guidance for Africa therefore recommends a syndromic approach: group the clinical features into a recognised pattern, which points to the likely family and the right antivenom, then reassess repeatedly because the pattern evolves.

| Syndrome | Features | Likely snake in West Africa |
|---|---|---|
| Local swelling with incoagulable blood or spontaneous bleeding | Moderate swelling, non-clotting 20WBCT, bleeding gums and wounds | Carpet viper (Echis) |
| Severe local swelling, blistering, necrosis, with shock and sometimes bleeding | Swelling of whole limb, hypovolaemia, thrombocytopenia | Puff adder or Gaboon viper |
| Progressive painful swelling with skip necrosis, little or no paralysis; eye injury if spat | Blistering, dark necrotic patches, venom ophthalmia | Spitting cobra |
| Descending paralysis with little local swelling | Ptosis, bulbar palsy, respiratory failure | Non-spitting cobra or mamba |
| Paralysis with fasciculation, sweating and salivation | Rapid onset, autonomic features | Mamba |
| Painful local swelling only, normal clotting, no paralysis | Lymphadenitis, mild swelling | Night adder, burrowing asp, or dry or mild bite of any species |

Paralysis together with local necrosis, or with bleeding, should prompt the clinician to consider a mixed picture and the use of a polyspecific antivenom covering both vipers and elapids.`,
      subsections: [
        {
          title: `History`,
          content: `Ask, in a structured way:

- When was the bite, and what was the patient doing (farming, walking at night, sleeping on the floor, handling a snake)?
- Where on the body, and was the snake seen, killed or photographed? A dead snake should be brought in a closed container and handled with forceps, because a severed head can still bite reflexly.
- What first aid and traditional treatment was given: tourniquet, incisions, suction, black stone, herbs, oral concoctions, alcohol?
- What symptoms followed: pain, swelling spreading up the limb, bleeding from gums or nose, blood in vomit, urine or stool, drooping eyelids, double vision, difficulty swallowing or breathing, dark urine, reduced urine output, vomiting, abdominal pain, fainting?
- Past history of antivenom or equine serum, allergy, asthma, pregnancy, anticoagulant or antiplatelet drugs, kidney disease.

Early vomiting, abdominal pain, headache, sweating and collapse within the first hour are recognised early signs of systemic envenoming and should not be dismissed as anxiety.`,
        },
        {
          title: `Examination`,
          content: `Examine the bite site for fang marks (one or two punctures, or scratches), and measure and record the extent of swelling, tenderness and bruising with a pen line and the time, so that progression can be judged objectively. Palpate the draining lymph nodes; tender enlarged nodes indicate venom absorption.

Look for systemic signs: blood pressure and pulse (including postural drop), capillary refill, bleeding from gums (examine carefully with a torch), nose, conjunctivae, venepuncture sites and old wounds; petechiae and purpura; ptosis (ask the patient to look up and hold the gaze), ophthalmoplegia, pupils, ability to open the mouth, protrude the tongue and swallow, neck flexion strength, single breath count, respiratory rate and pattern; urine colour; and features of compartment syndrome. In unconscious patients consider intracranial haemorrhage and hypoxia.`,
        },
        {
          title: `Grading severity`,
          content: `Several grading schemes exist; a practical one for teaching is shown below. It is a guide to monitoring and resource use, not a substitute for the specific antivenom indications listed later.

| Grade | Local | Systemic | Action |
|---|---|---|---|
| None (dry or trivial bite) | Fang marks only, minimal pain | None after observation | Observe for at least 24 hours |
| Mild | Swelling confined to bite region | None; clotting normal | Observe, repeat clotting tests, analgesia |
| Moderate | Swelling extending beyond the bitten joint | Mild coagulopathy without bleeding, or early ptosis | Antivenom if any WHO indication is met; close monitoring |
| Severe | Swelling of whole limb, blistering, necrosis | Bleeding, shock, paralysis, AKI | Antivenom urgently, high-dependency care, organ support |

Patients with a normal examination and normal clotting on arrival can still develop envenoming later, so observation for at least 24 hours is advised in hospital after any bite by a possibly venomous snake.`,
        },
        {
          title: `Differential diagnosis and pitfalls`,
          content: `Not every collapse, bleed or paralysis after a "bite" is envenoming, and envenoming is often missed when no bite was noticed.

| Presentation | Consider besides envenoming | Clues |
|---|---|---|
| Collapse soon after a bite | Vasovagal syncope or panic; anaphylaxis to a sting | Rapid recovery lying flat; urticaria and wheeze |
| Bleeding with no bite history | Viral haemorrhagic fever (Lassa), sepsis with DIC, liver disease, anticoagulant use | Fever and travel or contact history; platelet count; drug history |
| Ptosis and bulbar weakness | Myasthenia gravis, botulism, Guillain–Barré syndrome, stroke | Onset over days, no bite, ascending weakness, focal signs |
| Painful swollen limb | Cellulitis, necrotising fasciitis, deep vein thrombosis, trauma | Fever before swelling, crepitus, no fang marks |
| Abdominal rigidity and sweating | Perforated viscus, peritonitis | Free gas on imaging, absent bowel sounds |
| Dark urine | Malaria with haemolysis, G6PD deficiency, crush injury | Blood film, drug and food history |

The commonest pitfalls are attributing early vomiting and collapse to fright, missing delayed carpet viper coagulopathy in a patient who looked well at first, and assuming that a normal oxygen saturation excludes neurotoxic weakness.`,
        },
      ],
    },
    {
      title: `First Aid and Pre-Hospital Care`,
      content: `Good first aid is simple and cheap; bad first aid is a major cause of morbidity in Nigeria. The aim is to keep the patient alive, slow the spread of venom, avoid harm and get the patient to a hospital that has antivenom as quickly as possible.

The recommended steps are:

1. Reassure the victim; many bites are dry, and panic increases movement and the risk of injury.
2. Move away from the snake, and do not attempt to catch or kill it.
3. Remove rings, bangles, anklets and tight clothing from the bitten limb before swelling begins.
4. Immobilise the whole limb with a splint or sling, and keep the patient as still as possible, lying on the side if vomiting.
5. Transport the patient lying down to hospital by the fastest means; the patient should not walk or ride a bicycle.
6. Give paracetamol for pain if available; avoid aspirin and non-steroidal anti-inflammatory drugs because of the bleeding risk.
7. If the patient becomes unconscious or stops breathing, open the airway, give rescue breaths and start cardiopulmonary resuscitation; neurotoxic paralysis is survivable with ventilation.

### Pressure immobilisation and pressure pad

The pressure immobilisation bandage (a broad crepe bandage applied firmly over the whole limb, starting at the bite, with a splint) was developed in Australia for neurotoxic elapid bites. It slows lymphatic absorption of venom. WHO guidance for Africa suggests it may be used for bites by neurotoxic elapids (mambas and non-spitting cobras) when it can be applied correctly, but it is not recommended for viper and spitting cobra bites, where trapping cytotoxic venom locally may worsen necrosis. Because the snake is usually unknown and bandages are often applied too tightly by untrained people, many West African protocols advise immobilisation alone. A bandage that is already applied should be removed only once the patient is in hospital with antivenom and resuscitation ready, since sudden release may precipitate systemic envenoming.`,
      subsections: [
        {
          title: `Harmful practices to avoid`,
          content: `| Practice | Why it is harmful |
|---|---|
| Arterial tourniquet or tight cord | Ischaemia, gangrene, worsened local necrosis, sudden envenoming on release; a leading cause of amputation |
| Incision or scarification of the bite | Bleeding in coagulopathic patients, infection, tendon and nerve injury, tetanus |
| Suction by mouth or device | Removes negligible venom, damages tissue, infects the wound |
| Black stone, herbs, ash or chemicals in the wound | Infection, delay, false reassurance |
| Ice packs or cold immersion | Cold injury, more necrosis |
| Electric shocks | No benefit, burns and arrhythmia risk |
| Alcohol, oral herbal concoctions | Vomiting, aspiration, hepatotoxicity and nephrotoxicity, delay |
| Intramuscular injections | Haematoma in coagulopathic patients |

A tourniquet found on arrival should be loosened cautiously once intravenous access, antivenom and resuscitation are ready; if it has been on for many hours the limb may already be non-viable, and reperfusion can cause hyperkalaemia and myoglobinuria.`,
        },
        {
          title: `Prevention`,
          content: `Prevention is part of the doctor's role in community health. Practical measures include wearing boots and long trousers when farming, using a torch at night, sleeping on a raised bed under a tucked-in mosquito net, clearing grass and rubbish around homes, storing grain away from the sleeping area (rodents attract snakes), avoiding putting hands into holes and under logs, and teaching communities to go to hospital promptly rather than to a healer. Health workers in endemic areas should know where the nearest stock of antivenom is held.`,
        },
      ],
    },
    {
      title: `Hospital Assessment and Investigations`,
      content: `On arrival, treat the patient as a potentially critically ill trauma patient. Follow a structured primary survey:

1. Airway: look for bulbar paralysis, pooling secretions and angioedema; position and suction.
2. Breathing: respiratory rate, oxygen saturation, single breath count and the strength of the cough; give oxygen.
3. Circulation: pulse, blood pressure, capillary refill and bleeding; insert a large-bore cannula into an unbitten limb, at a site that can be compressed (avoid the subclavian and jugular veins in coagulopathy).
4. Disability: level of consciousness, pupils, ptosis and focal signs.
5. Exposure: examine the bite, mark the edge of the swelling and note the time.

Then take blood for the 20-minute whole blood clotting test and the laboratory tests listed below, and decide whether antivenom is indicated. Avoid intramuscular injections and arterial punctures until coagulation is known to be normal.`,
      subsections: [
        {
          title: `The 20-minute whole blood clotting test`,
          content: `The 20-minute whole blood clotting test (20WBCT) is the most useful single bedside test in African snakebite practice. It detects the incoagulable blood of carpet viper and other haemotoxic envenoming, needs no laboratory, and is used both to decide on antivenom and to judge whether the dose was enough.

Technique:

1. Place a few millilitres (about 2 mL) of freshly drawn venous blood into a new, clean, dry glass tube or bottle. Glass is essential because it activates factor XII; plastic tubes and tubes washed with detergent give false results.
2. Leave the tube undisturbed at room temperature for 20 minutes.
3. Tip the tube gently once. If the blood is still liquid and runs out, the test is positive: the blood is incoagulable.
4. Record the result and the time; repeat the test at intervals.

Interpretation: a non-clotting 20WBCT is strong evidence of systemic envenoming by a viper (in Africa, usually Echis) and is an indication for antivenom. After antivenom, repeat the 20WBCT six hours after the dose; if the blood still does not clot, give a further dose, and continue at six-hourly intervals until clotting is restored. Once clotting has returned, test again later (for example at 12–24 hours) because coagulopathy may recur as venom continues to be absorbed from the bite site. Each hospital should check its own tubes by testing blood from healthy staff volunteers.

Limitations: the 20WBCT reliably detects severe coagulopathy (very low fibrinogen) but can miss milder abnormalities that a laboratory prothrombin time would show, and results vary with the tube, the volume of blood and the room temperature. A clotting 20WBCT therefore does not exclude envenoming in a patient with other signs, and it says nothing about neurotoxicity.`,
        },
        {
          title: `Laboratory and other tests`,
          content: `| Test | What to look for | Significance |
|---|---|---|
| Full blood count | Low platelets, falling haemoglobin, neutrophil leucocytosis, fragmented red cells | Bleeding, haemolysis, thrombotic microangiopathy; high white count suggests severe envenoming |
| Prothrombin time and INR, aPTT | Prolonged or unmeasurable | Coagulopathy; more sensitive than 20WBCT but needs a laboratory |
| Fibrinogen, fibrin degradation products or D-dimer | Very low fibrinogen, very high degradation products | Defibrination of VICC |
| Urea, creatinine, electrolytes | Rising creatinine, hyperkalaemia | AKI, rhabdomyolysis |
| Creatine kinase | Markedly raised | Rhabdomyolysis from myotoxins or ischaemia |
| Urinalysis | Blood, protein, dark urine | Haematuria, haemoglobinuria or myoglobinuria |
| Blood group and crossmatch | | For transfusion if bleeding |
| ECG | Arrhythmia, ischaemia, hyperkalaemia | Cardiotoxicity, scorpion envenoming |
| Pulse oximetry, peak flow or single breath count, blood gas | Falling values, rising carbon dioxide | Neurotoxic respiratory failure |
| Imaging | Intracranial bleed on CT; ultrasound of swollen limb | Neurological deterioration; to show subcutaneous rather than compartment swelling |
| Compartment pressure | Above about 40 mmHg | Measured before any fasciotomy |

Venom detection kits exist in some countries (notably Australia) but are not available in routine Nigerian practice; diagnosis is clinical and syndromic.`,
        },
      ],
    },
    {
      title: `Antivenom: Indications and Selection`,
      content: `Antivenom is the only specific treatment that neutralises venom. It is made by immunising horses (or sheep) with venoms, then purifying the immunoglobulin from their plasma. Modern products are either whole IgG, F(ab')2 fragments (pepsin-digested) or Fab fragments (papain-digested). Antivenom neutralises free venom; it cannot reverse tissue damage that has already occurred, which is why it should be given as soon as it is indicated.

### Indications

WHO guidelines recommend antivenom when a patient with a proven or suspected snakebite develops one or more of the following:

- Haemostatic abnormalities: spontaneous systemic bleeding, a non-clotting 20WBCT or prolonged prothrombin time, or thrombocytopenia (platelets below 100 × 10^9/L).
- Neurotoxic signs: ptosis, external ophthalmoplegia, bulbar or respiratory paralysis.
- Cardiovascular abnormalities: hypotension, shock, arrhythmia, abnormal ECG.
- Acute kidney injury, or dark urine from haemoglobinuria or myoglobinuria.
- Local envenoming: swelling involving more than half of the bitten limb, swelling after a bite on a digit, rapidly spreading swelling (for example beyond the wrist or ankle within a few hours of a bite on the hand or foot), an enlarged tender lymph node draining the bitten limb, or extensive blistering or bruising, particularly after bites by species known to cause necrosis.

Venom spat into the eye is not an indication for antivenom; it is treated locally. Antivenom is not indicated for a bite with no signs of envenoming, or for mild local swelling alone, because it is expensive, scarce and carries a risk of reactions. Antivenom is still worth giving late: carpet viper coagulopathy responds to antivenom given days after the bite, as long as the blood is still incoagulable.`,
      subsections: [
        {
          title: `Choosing the antivenom`,
          content: `The antivenom must be raised against the venoms of the snakes that cause bites in the region. Antivenoms made against Asian or South American snakes are generally ineffective against African species and can be dangerous because they give false reassurance. For Nigeria the relevant products are:

| Product type | Cover | Use |
|---|---|---|
| Monospecific Echis ocellatus antivenom (for example EchiTAb G, ovine whole IgG) | Carpet viper | Carpet viper bites in the savanna with coagulopathy |
| Polyspecific viper and cobra antivenom (for example EchiTAb-Plus-ICP, equine whole IgG against Echis, Bitis arietans and Naja nigricollis) | Carpet viper, puff adder, spitting cobra | Haemotoxic or cytotoxic bites where the species is uncertain |
| Southern African polyvalent antivenom (South African Vaccine Producers) | Mambas, cobras, Bitis; does not cover Echis ocellatus | Neurotoxic elapid bites; useless for carpet viper coagulopathy |
| Monospecific boomslang antivenom | Boomslang only | Proven boomslang bites; very rare |

The Nigerian antivenom programme (the EchiTAb partnership between the Federal Ministry of Health and international partners) produced antivenoms specifically for Nigerian carpet viper venom and tested them in randomised trials in Nigeria. Product availability changes over time, and the clinician must read the package insert of the product actually in stock, because neutralising potency and recommended doses differ between manufacturers and batches.`,
        },
        {
          title: `Evidence from Nigerian trials`,
          content: `Antivenom for carpet viper envenoming has been studied in Nigeria more rigorously than almost anywhere in Africa. A randomised, double-blind non-inferiority trial at Kaltungo and Zamko (Abubakar and colleagues, PLoS Neglected Tropical Diseases, 2010) compared an initial dose of the monospecific ovine antivenom EchiTAb G with the polyspecific equine antivenom EchiTAb-Plus-ICP in patients with incoagulable blood after carpet viper bites. Both products restored blood coagulability in most patients at the six-hour assessment and mortality was low in both arms, while the equine polyspecific product caused more early reactions. Earlier dose-finding work with EchiTAb antivenoms in Nigeria suggested that relatively small initial doses can be effective for Echis envenoming when potency is high, with the 20WBCT at six hours used to identify the patients who need more.

The practical lessons for an examination candidate are: antivenom saves lives in carpet viper envenoming; the 20WBCT is an adequate monitoring tool; products differ in dose and reaction rate; and the main obstacle is access, not efficacy.`,
        },
      ],
    },
    {
      title: `Giving Antivenom Safely`,
      content: `Antivenom should be given in a place where anaphylaxis can be treated, by staff who are prepared for it, but fear of reactions must never delay a necessary dose: the risk of death from untreated systemic envenoming far exceeds the risk of death from a well-managed reaction.

Step by step:

1. Confirm the indication and the correct product; check the expiry date and the appearance (liquid antivenom should be clear; discard if turbid).
2. Prepare adrenaline (1 mg/mL ampoule) drawn up and ready, with oxygen, suction, a bag-valve-mask and intravenous fluids.
3. Consider premedication with low-dose subcutaneous adrenaline (see below).
4. Reconstitute freeze-dried antivenom with the diluent provided, swirling gently rather than shaking.
5. Give the dose intravenously, either by slow intravenous injection at no more than about 2 mL per minute or, more commonly, diluted in about 5–10 mL/kg of isotonic saline or dextrose infused over about one hour.
6. Observe the patient closely, with pulse, blood pressure and respiratory rate recorded every 15 minutes during the infusion and for at least one hour afterwards.
7. Reassess clinically and repeat the 20WBCT six hours after the start of the dose; repeat the dose if the blood still does not clot. In neurotoxic envenoming the response is judged sooner: if paralysis is worsening after 1–2 hours, a further dose is usually given.

Antivenom should never be injected into the bite site, and intramuscular antivenom is poorly absorbed and should be avoided.`,
      subsections: [
        {
          title: `Dose: same for children and adults`,
          content: `Snakes inject the same amount of venom into a child as into an adult, so the antivenom dose is the same regardless of age or body weight; only the volume of diluting fluid is reduced in small children to avoid fluid overload. Children are in fact more likely to be severely envenomed because the venom load per kilogram is greater.

The initial dose depends on the product, the species and the severity, and must be taken from the manufacturer's instructions and local protocol. Under-dosing is a common error in Nigeria, usually because of cost; the response must therefore be monitored and the dose repeated until coagulability is restored. Spitting cobra and puff adder bites with extensive local envenoming generally need larger initial doses than carpet viper coagulopathy.`,
        },
        {
          title: `Antivenom reactions`,
          content: `| Reaction | Timing | Mechanism | Features | Treatment |
|---|---|---|---|---|
| Early anaphylactic | Within minutes to about 3 hours of starting | Mostly complement activation and non-IgE mast cell activation by foreign protein; occasionally IgE | Urticaria, itching, fever, vomiting, tachycardia, bronchospasm, angioedema, hypotension | Stop the infusion; adrenaline intramuscularly; antihistamine; fluids; restart slowly when settled |
| Pyrogenic | 1–2 hours | Endotoxin contamination | Rigors, fever, vasodilatation, hypotension, febrile convulsions in children | Cool, paracetamol, fluids; exclude anaphylaxis |
| Late (serum sickness) | About 5–24 days (often 1–2 weeks) | Immune complex deposition | Fever, urticaria, arthralgia, lymphadenopathy, proteinuria, sometimes neuritis | Oral antihistamine; prednisolone for about five days in more severe cases |

For early anaphylactic reactions, the adult dose of adrenaline is 0.5 mg intramuscularly (0.5 mL of the 1 mg/mL solution) into the anterolateral thigh, repeated every five minutes if needed; for children the dose is 0.01 mg/kg up to 0.5 mg. Once the reaction has settled, the antivenom should usually be restarted, more slowly, because the patient still needs it.

Skin or conjunctival hypersensitivity tests should not be performed: they do not predict reactions, they delay treatment, and they may sensitise the patient.`,
        },
        {
          title: `Premedication`,
          content: `A randomised, double-blind trial in Sri Lanka (de Silva and colleagues, PLoS Medicine, 2011) showed that low-dose adrenaline given subcutaneously before antivenom (0.25 mg, that is 0.25 mL of the 1 mg/mL solution, in adults) significantly reduced the rate of severe acute reactions to a polyspecific equine antivenom, whereas promethazine and hydrocortisone did not. Many protocols, including WHO guidance, therefore suggest considering subcutaneous adrenaline premedication, particularly where antivenoms with high reaction rates are used and where facilities for resuscitation are limited. Routine antihistamine and steroid premedication has no proven benefit, although it is still commonly given. Premedication does not remove the need for close observation.`,
        },
      ],
    },
    {
      title: `Supportive and Organ-Specific Care`,
      content: `Antivenom is necessary but not sufficient. Every envenomed patient needs careful nursing, fluid balance, analgesia and monitoring for complications, and some need ventilation, transfusion or dialysis.

General measures:

- Nurse the bitten limb in a comfortable, neutral position, slightly elevated once antivenom has been given; avoid tight dressings and plaster.
- Give analgesia with paracetamol or opioids; avoid non-steroidal anti-inflammatory drugs and intramuscular injections.
- Record fluid input and urine output hourly in severe cases, with a urinary catheter if needed (inserted gently, as urethral bleeding is common in coagulopathy).
- Give tetanus toxoid (with tetanus immunoglobulin if the wound is heavily contaminated and the patient unimmunised), but delay intramuscular injection until coagulopathy is corrected; subcutaneous administration or deferral is acceptable.
- Prophylactic antibiotics are not routinely required; give them if the wound has been incised or tampered with, is necrotic or is clinically infected. A broad-spectrum agent such as amoxicillin with clavulanic acid is reasonable, adjusted to culture results.`,
      subsections: [
        {
          title: `Bleeding and coagulopathy`,
          content: `The definitive treatment of VICC is adequate antivenom. Blood products (fresh whole blood, fresh frozen plasma, cryoprecipitate, platelets) are given only for life-threatening bleeding or before an essential procedure, and only after antivenom has been given; given alone they are consumed by circulating venom. Packed red cells or whole blood are transfused for significant anaemia or haemorrhagic shock. Vitamin K, tranexamic acid and heparin have no proven role in VICC, and heparin is harmful.

Patients with intracranial haemorrhage after snakebite have a poor prognosis; neurosurgical intervention is considered only after coagulation has been restored. Women may present with heavy vaginal bleeding or, in pregnancy, antepartum haemorrhage.`,
        },
        {
          title: `Neurotoxic respiratory failure`,
          content: `Neurotoxic patients can deteriorate quickly, so they should be nursed where staff can watch them continuously. Monitor the ability to swallow saliva, the single breath count, the peak flow or vital capacity, and oxygen saturation (which falls late, so a normal saturation is not reassuring). Signs that intubation and ventilation are needed include pooling of secretions with inability to swallow, paradoxical breathing, use of accessory muscles, a rapidly falling vital capacity or single breath count, and rising carbon dioxide.

Mechanical ventilation, even by prolonged manual bagging through an endotracheal tube if no ventilator is available, is life-saving; patients recover fully once toxin effects wear off. An anticholinesterase trial is recommended for neurotoxic envenoming with postsynaptic toxins (cobras); it is not useful after mamba bites, whose fasciculins already inhibit acetylcholinesterase and may be made worse: give atropine intravenously first to block muscarinic effects (adults 0.6 mg), then neostigmine, and look for objective improvement in ptosis or breath count within about 30 minutes; if there is a clear response, neostigmine is continued at intervals with atropine cover. Doses should be taken from WHO guidance or the local protocol. A positive response does not replace antivenom or ventilation.`,
        },
        {
          title: `Shock and acute kidney injury`,
          content: `Hypotension after viper bites is usually caused by hypovolaemia (fluid and blood sequestered in a massively swollen limb, plus bleeding), sometimes by direct vasodilatation or myocardial depression. Treat with antivenom, careful intravenous crystalloid, blood if bleeding, and vasopressors if hypotension persists despite adequate filling.

For AKI, maintain intravascular volume, aim for a urine output of at least 0.5 mL/kg per hour (more in pigmenturia), correct hyperkalaemia, avoid nephrotoxins, and refer for haemodialysis or peritoneal dialysis if there is refractory hyperkalaemia, acidosis, fluid overload, uraemic complications or persistent oligo-anuria. Most survivors of envenoming-related AKI recover kidney function, but some develop cortical necrosis and chronic kidney disease.`,
        },
        {
          title: `Snake venom ophthalmia`,
          content: `Venom spat into the eyes by a spitting cobra causes immediate intense pain, tearing, blepharospasm and conjunctival injection, and can lead to corneal ulceration, uveitis and permanent blindness if untreated. Treatment is urgent and simple: irrigate the eye immediately and copiously with water or any bland fluid (milk has been used in the field), then in hospital with saline for at least 15–20 minutes. Instil a topical anaesthetic for pain and examination, stain with fluorescein to look for corneal abrasion, and if one is present give a topical antibiotic and review daily. Topical or intravenous antivenom is not indicated, and topical steroids should be avoided when there is a corneal abrasion. Systemic envenoming does not occur from spitting alone.`,
        },
      ],
    },
    {
      title: `Surgical Management of Local Envenoming`,
      content: `Local tissue damage is the main source of long-term disability after snakebite, and its management is the surgeon's particular responsibility. The guiding principles are: give enough antivenom early (the only treatment that limits further local damage), correct coagulopathy before any operation, distinguish true compartment syndrome from subcutaneous swelling, delay debridement until necrosis has demarcated unless infection forces earlier intervention, and plan reconstruction and rehabilitation from the start.`,
      subsections: [
        {
          title: `Compartment syndrome and fasciotomy`,
          content: `A tense, swollen, painful limb after a viper or spitting cobra bite looks like compartment syndrome, but in most patients the swelling is in the subcutaneous tissues and intracompartmental pressure is normal. Pain, swelling and even reduced pulses are not reliable signs. Fasciotomy performed in an incoagulable patient causes massive bleeding, extensive wounds that need grafting, infection and long hospital stays, and it does not neutralise venom.

WHO guidance therefore recommends that fasciotomy be considered only when all of the following apply:

- Haemostatic abnormalities have been corrected with antivenom (and clotting factors if needed).
- There is clinical evidence of a tense compartment with severe pain on passive stretch, hypoaesthesia in the territory of nerves running through it, and weakness of its muscles.
- Intracompartmental pressure, measured directly (for example with a needle connected to a manometer), exceeds about 40 mmHg in adults.

Elevation of the limb is not recommended until antivenom has been given, and even then only modestly, because elevation reduces arterial perfusion pressure. When fasciotomy is truly indicated it follows standard principles: full-length release of all affected compartments through adequate skin incisions, debridement of dead muscle, and delayed primary closure or split-skin grafting.`,
        },
        {
          title: `Debridement of necrosis`,
          content: `Cytotoxic necrosis evolves over several days: blisters (often blood-filled) appear first, followed by darkening and anaesthesia of the skin, a characteristic putrid smell and demarcation. Blisters can be aspirated with a fine needle if they are large and tense but should not be deroofed early.

Formal surgical debridement is carried out once necrosis is clearly established (dark, anaesthetic, foul-smelling skin with a visible margin), typically after several days, and after coagulation is normal. Guidelines and surgeons differ on the exact timing, but there is no benefit in waiting weeks, because dead tissue becomes infected. Earlier debridement is required for spreading infection, abscess, or necrotising soft tissue infection. All dead tissue, including fascia and muscle, should be excised back to bleeding tissue; tissue should be sent for culture. Wounds are then managed with dressings, serial debridement and, when clean and granulating, split-skin grafting. Flaps are needed over exposed tendons, bone or joints, particularly on the hand and foot. Necrotic digits are amputated at the level of demarcation.

In Nigerian practice, many of the worst wounds result from tight tourniquets and incisions rather than from the venom itself; tourniquet gangrene may need major limb amputation.`,
        },
        {
          title: `Infection, abscess and tetanus`,
          content: `Secondary bacterial infection is common, particularly after incisions, herbal applications and necrosis. Organisms include Gram-negative bacilli (from the snake's mouth and from soil), staphylococci, streptococci and anaerobes including Clostridium species. Abscesses are drained after coagulation is corrected; ultrasound can help distinguish an abscess from oedema. Antibiotics are chosen for broad cover and adjusted to culture. Tetanus has been reported after snakebite, especially after traditional incisions, so immunisation status must always be addressed.`,
        },
        {
          title: `Long-term sequelae and rehabilitation`,
          content: `Survivors may be left with:

- Amputation of digits or limbs, with loss of livelihood for farmers.
- Contractures of the hand, elbow, knee or ankle after skin loss and scarring, needing physiotherapy, splinting, release and grafting or flaps.
- Chronic ulceration at the bite site, which may undergo malignant change after many years (Marjolin ulcer, a squamous cell carcinoma); any non-healing ulcer in an old snakebite scar should be biopsied.
- Chronic kidney disease after severe AKI, hypopituitarism (reported after Russell's viper bites in Asia, rarely elsewhere), blindness after ophthalmia, and psychological sequelae including post-traumatic stress.

Early physiotherapy, splinting in the position of function, nutrition and planned reconstruction reduce disability, and social support matters because many victims are the breadwinners of their families.`,
        },
      ],
    },
    {
      title: `Scorpion Stings`,
      content: `Scorpions are arachnids that deliver venom through a sting (telson) at the tip of the tail. Of over 2,000 species, only a few dozen, almost all of the family Buthidae, are dangerous to humans. Dangerous genera include Androctonus, Leiurus and Buthus in North Africa and the Sahel, Hottentotta (Mesobuthus) tamulus in India, Centruroides in Mexico and the southern United States, Tityus in South America and Parabuthus in southern Africa. The large black scorpions of the West African forest (such as Pandinus species) are frightening but cause mainly local pain. Severe scorpion envenoming in Nigeria is therefore probably more likely in the arid north than in the south-east, but local pain from stings is common everywhere.

Scorpion venoms contain small neurotoxic peptides that bind to voltage-gated sodium channels (delaying inactivation) and potassium channels of excitable membranes. The result is repetitive firing of nerves and a massive release of neurotransmitters from both sympathetic and parasympathetic nerve endings and the adrenal medulla: an autonomic storm.`,
      subsections: [
        {
          title: `Clinical features and grading`,
          content: `Children, especially those under about 10 years, are much more likely than adults to develop severe envenoming and to die.

| Grade | Features |
|---|---|
| Grade I (local) | Severe local pain, paraesthesia, minimal swelling |
| Grade II (systemic, not life-threatening) | Sweating, salivation, vomiting, priapism, tachycardia or bradycardia, hypertension, agitation |
| Grade III (life-threatening) | Cardiogenic shock, pulmonary oedema, severe arrhythmia, respiratory failure, abnormal neuromuscular activity (with some genera), convulsions, coma |

Cholinergic features (salivation, sweating, lacrimation, vomiting, bradycardia, priapism) often appear first, followed by adrenergic features (tachycardia, hypertension, cold peripheries). The myocardium is damaged by the catecholamine surge, producing a reversible "catecholamine cardiomyopathy" with pulmonary oedema; troponin may be raised and the ECG may show ischaemic changes. Centruroides envenoming in the Americas causes prominent neuromuscular hyperactivity: roving eye movements, fasciculation, restlessness and dysphagia.`,
        },
        {
          title: `Management of scorpion envenoming`,
          content: `1. For local pain give paracetamol or an opioid, and infiltrate a local anaesthetic (such as lidocaine without adrenaline) around the sting or give a digital block; this is often dramatically effective.
2. Observe children for several hours for systemic signs, monitoring pulse, blood pressure, respiratory rate and oxygen saturation.
3. For hypertension and autonomic storm, give prazosin, an alpha-1 adrenoceptor blocker, by mouth or nasogastric tube (regimens vary; commonly cited doses are about 30 micrograms/kg in children and 500 micrograms to 1 mg in adults, repeated every 3–6 hours according to response); watch for first-dose hypotension.
4. For pulmonary oedema, give oxygen, nitrates or dobutamine for myocardial failure, and non-invasive or invasive ventilation as needed. Avoid large fluid boluses.
5. Give a specific scorpion antivenom where a product raised against the local species is available and envenoming is systemic; it is most useful early.
6. Benzodiazepines are used for convulsions and severe agitation.

Atropine should be avoided for the cholinergic phase because it potentiates the adrenergic effects and may worsen hypertension and myocardial damage. Beta-blockers are also avoided because unopposed alpha stimulation can worsen hypertension and cardiac failure.

The evidence: a randomised trial in India (Bawaskar and Bawaskar, BMJ, 2011) showed that adding scorpion antivenom to prazosin produced faster recovery than prazosin alone in Mesobuthus tamulus stings; and a randomised trial in children with neurotoxic Centruroides stings in Arizona (Boyer and colleagues, New England Journal of Medicine, 2009) showed that a specific F(ab')2 antivenom resolved the clinical syndrome within hours and reduced circulating venom.`,
        },
      ],
    },
    {
      title: `Hymenoptera Stings`,
      content: `The order Hymenoptera includes bees (Apidae), wasps and hornets (Vespidae) and ants (Formicidae). Bees leave their barbed sting and venom sac in the skin and die; wasps can sting repeatedly. African honeybees (Apis mellifera scutellata and related West African subspecies) are particularly defensive and attack in large numbers when a hive is disturbed, a common event in farms, roof spaces and markets in Nigeria.

Bee venom contains melittin (a membrane-lytic peptide), phospholipase A2, hyaluronidase, apamin, mast cell degranulating peptide and histamine. Wasp venom contains phospholipase A1, hyaluronidase, antigen 5 and vasoactive amines. These proteins cause local pain and inflammation by direct action and can sensitise susceptible people to produce IgE antibodies, so that a subsequent sting triggers anaphylaxis.

Reactions fall into five groups:

| Reaction | Features | Mechanism |
|---|---|---|
| Local | Pain, redness, swelling of a few centimetres, resolving within a day | Direct toxin effect |
| Large local | Swelling more than about 10 cm across, lasting more than 24 hours, sometimes a whole limb | Late-phase IgE reaction |
| Systemic allergic (anaphylaxis) | Urticaria, angioedema, bronchospasm, laryngeal oedema, hypotension, collapse within minutes | IgE-mediated mast cell degranulation |
| Toxic (mass envenoming) | Vomiting, diarrhoea, haemolysis, rhabdomyolysis, AKI, hepatic injury, myocardial injury, coma | Direct effects of large venom dose |
| Unusual delayed | Serum sickness, vasculitis, neuropathy, nephrotic syndrome | Immune-complex and other mechanisms |`,
      subsections: [
        {
          title: `Anaphylaxis after a sting`,
          content: `Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction characterised by rapidly developing airway, breathing or circulation problems, usually with skin and mucosal changes. After a sting, death can follow within 10–20 minutes, so treatment must be immediate:

1. Call for help, remove the trigger (scrape the bee sting out with a fingernail or blade; speed matters more than technique), and lie the patient flat with the legs raised (sitting if breathing is difficult; left lateral if pregnant).
2. Give adrenaline intramuscularly into the anterolateral thigh: 0.5 mg in adults and children over 12 years (0.5 mL of 1 mg/mL); 0.3 mg for ages 6–12 years; 0.15 mg for children under 6 years (the Resuscitation Council UK 2021 doses; many guidelines use 0.01 mg/kg up to 0.5 mg). Repeat after five minutes if there is no improvement.
3. Give high-flow oxygen, secure the airway, and give a rapid intravenous crystalloid bolus (adults 500–1,000 mL, children 10 mL/kg) for hypotension.
4. If the patient does not respond to two doses of intramuscular adrenaline, start an intravenous adrenaline infusion under expert supervision (refractory anaphylaxis).
5. Antihistamines treat skin symptoms only and are given after stabilisation; corticosteroids are no longer recommended routinely for the emergency treatment of anaphylaxis but may be considered for refractory reactions or asthma.
6. Observe for biphasic reactions (6–12 hours or longer after a severe reaction), measure mast cell tryptase if available, prescribe an adrenaline auto-injector where one can be obtained, and refer to an allergist.

Venom immunotherapy (subcutaneous desensitisation with purified venom over 3–5 years) markedly reduces the risk of future systemic reactions and is indicated for adults and children with systemic reactions to stings confirmed by skin tests or specific IgE. It is not indicated for large local reactions alone. Access in Nigeria is very limited, which makes avoidance advice and auto-injector training more important.`,
        },
        {
          title: `Mass bee envenoming`,
          content: `Hundreds of stings deliver enough venom to cause direct systemic toxicity even in non-allergic people. Toxic effects may be delayed by many hours: haemolysis, rhabdomyolysis, hyperkalaemia, AKI (often pigment-induced), hepatic dysfunction, myocardial injury, thrombocytopenia and coagulopathy. Children and the elderly are at greatest risk.

Management includes treatment of any anaphylaxis, removal of the stings (which continue to inject venom for a short time), analgesia, aggressive fluid therapy to maintain a high urine output in pigmenturia, monitoring of potassium, creatine kinase, creatinine and haemoglobin, and early dialysis for AKI. There is no widely available bee antivenom. The number of stings can be counted to estimate risk; figures are approximate, but systemic toxicity is often quoted as possible after about 50 stings in a small child and several hundred in an adult. Patients with many stings should be admitted and observed for at least 24 hours even if well on arrival.`,
        },
        {
          title: `Stings in the mouth and throat`,
          content: `A bee or wasp swallowed with a drink or fruit can sting the tongue, pharynx or larynx, causing local oedema that threatens the airway even without allergy. Assess the airway urgently, give nebulised or intramuscular adrenaline if there is swelling, and be prepared for difficult intubation or surgical airway. These patients should not be sent home until swelling has clearly subsided.`,
        },
      ],
    },
    {
      title: `Spiders, Centipedes and Other Terrestrial Envenoming`,
      content: `Spider bites are commonly blamed for skin lesions that are actually caused by bacterial infection (especially community-acquired Staphylococcus aureus), insect bites or other conditions. Most spiders cannot penetrate human skin, and medically important spider bites are relatively uncommon. Two genera with worldwide distribution, including Africa, are clinically important.

| Feature | Widow spiders (Latrodectus) | Recluse spiders (Loxosceles) |
|---|---|---|
| African examples | Button spiders (black and brown widows) | Violin spiders |
| Main toxin | Alpha-latrotoxin (presynaptic neurotransmitter release) | Sphingomyelinase D |
| Local effect | Little; small red mark, local sweating | Painful blister becoming a necrotic ulcer (necrotic arachnidism) |
| Systemic effect | Latrodectism: severe regional then generalised pain, muscle rigidity (abdominal rigidity mimicking an acute abdomen), sweating, hypertension, tachycardia | Viscerocutaneous loxoscelism: haemolysis, haemoglobinuria, AKI, coagulopathy (uncommon, more in children) |
| Treatment | Analgesia including opioids; benzodiazepines; antivenom in some regions for severe cases | Wound care, delayed debridement after demarcation, treatment of haemolysis and AKI |

Latrodectism is a classic surgical mimic: a patient with board-like abdominal rigidity, sweating and hypertension may be taken for a perforated viscus. A history of a bite on a limb, normal bowel sounds and absence of free gas on imaging should prompt reconsideration.`,
      subsections: [
        {
          title: `Centipedes, caterpillars and beetles`,
          content: `Centipede bites (by large Scolopendra species) cause intense local pain, swelling, erythema and occasionally lymphangitis or local necrosis; systemic effects are rare. Treatment is analgesia, local anaesthetic infiltration, hot water immersion of the bitten part, and tetanus prophylaxis.

Contact with hairy caterpillars causes painful dermatitis, urticaria and conjunctivitis (lepidopterism); in South America, Lonomia caterpillars cause a severe haemorrhagic syndrome treated with a specific antivenom. Rove beetles of the genus Paederus (commonly called Nairobi flies) do not bite or sting; when crushed on the skin they release pederin, causing linear vesicular dermatitis that resembles a burn and is often misdiagnosed as herpes zoster. True blister beetles (family Meloidae) cause a similar blistering dermatitis through cantharidin. These are mentioned because they are commonly confused with envenoming in Nigerian practice; they need washing of the skin, topical treatment and reassurance rather than antivenom.`,
        },
        {
          title: `Marine envenoming`,
          content: `Marine envenoming is uncommon in inland Nigeria but occurs in coastal communities, fishermen and travellers.

| Animal | Mechanism | Features | First aid and treatment |
|---|---|---|---|
| Stingrays | Barbed tail spine with venom | Intense pain, laceration, fragments of spine in wound; rarely penetrating chest or abdominal injury | Hot water immersion, wound exploration and removal of fragments (radiograph or ultrasound), antibiotics for marine organisms, tetanus |
| Venomous fish (stonefish, scorpionfish, lionfish, catfish) | Dorsal or fin spines | Excruciating pain, swelling; stonefish may cause collapse | Hot water immersion at about 45°C (test with the rescuer's hand) for 30–90 minutes; local anaesthetic; stonefish antivenom where available |
| Jellyfish | Nematocysts in tentacles | Linear wheals, pain; box jellyfish cause cardiac arrest within minutes | Remove from water, vinegar for box jellyfish in the Indo-Pacific, pluck off tentacles, hot water for pain; resuscitation |
| Sea snakes (Indian and Pacific Oceans only, not the Atlantic) | Elapid bite | Painless bite, myotoxicity with myoglobinuria and neurotoxicity | As for elapid bites; sea snake antivenom |
| Sea urchins | Spines | Pain, embedded spines, granulomas | Hot water, removal of accessible spines |

Hot water immersion works because many fish venoms are heat-labile proteins and heat also relieves pain; the water must not exceed about 45°C, and the temperature should be tested on an unaffected limb (or by the rescuer) to avoid scalds, particularly if the bitten part is numb.`,
        },
      ],
    },
    {
      title: `Special Groups, Prognosis and Rural Practice`,
      content: `Envenoming affects different groups in characteristic ways, and management has to be adapted to the patient and to the resources of the hospital. This section covers children, pregnant women and older patients, then the outcome of envenoming and the practical organisation of care in rural Nigerian hospitals.`,
      subsections: [
        {
          title: `Children`,
          content: `Children are bitten while playing and walking barefoot, often around the home, and are more likely than adults to be severely envenomed because of the greater venom dose per kilogram. The antivenom dose is the same as for adults; only the volume of diluent is adjusted (for example 5–10 mL/kg). Fluid balance must be watched closely, as children readily develop both hypovolaemia and fluid overload. Children are also at the highest risk of death from scorpion stings and mass bee attacks. Children cannot always give a history, so an unexplained bleeding, paralysis or acute abdomen in a child from a rural area should raise the possibility of a bite or sting. Adrenaline doses for anaphylaxis are age- or weight-based as described above.`,
        },
        {
          title: `Pregnancy`,
          content: `Envenoming in pregnancy threatens two lives. Recognised complications include antepartum haemorrhage, placental abruption, miscarriage, preterm labour and fetal death, often driven by maternal coagulopathy and shock. There is no contraindication to antivenom in pregnancy, and the threshold for giving it should not be raised; maternal well-being is the best protection for the fetus. Adrenaline may be used for antivenom reactions and anaphylaxis. Position the woman in the left lateral tilt, involve the obstetric team early, monitor the fetus where gestation allows, and prepare for postpartum haemorrhage if delivery occurs before coagulopathy has been corrected.`,
        },
        {
          title: `The elderly and patients with comorbidity`,
          content: `Older patients have less physiological reserve, more cardiovascular and kidney disease, and are more likely to be taking anticoagulants, antiplatelet drugs, beta-blockers (which make anaphylaxis harder to treat) and angiotensin-converting enzyme inhibitors (which may worsen angioedema). Hymenoptera anaphylaxis is more often fatal in older adults with cardiovascular disease. Fluid resuscitation needs care, and AKI is more likely to be permanent. Adrenaline should still be given without hesitation for anaphylaxis.`,
        },
        {
          title: `Prognosis and resource-limited practice`,
          content: `With timely, adequate antivenom and good supportive care, mortality from carpet viper envenoming falls to low levels, as the Nigerian specialist centres have shown. Death is associated with delayed presentation, intracranial haemorrhage, shock, AKI without access to dialysis, airway or respiratory failure without ventilation, and lack of antivenom. Long-term disability is associated with tourniquets, incisions, local necrosis, delayed antivenom and infection.

Most snakebite victims in Nigeria are first seen in primary health centres, general hospitals or private clinics with no intensive care, limited laboratory support and intermittent antivenom supply. A doctor working in such a setting can still give excellent care by following a simple protocol.

| Problem | Practical solution |
|---|---|
| No laboratory | Use the 20WBCT with tested glass tubes; examine gums and urine; monitor clinically |
| Limited antivenom | Give antivenom only to patients with clear indications; give an adequate initial dose; monitor and repeat rather than under-dose everyone |
| No ventilator | Intubate and ventilate by hand with relays of staff and relatives; neurotoxic paralysis is reversible |
| No dialysis | Optimise fluids and potassium; refer early; peritoneal dialysis where available |
| Cost borne by family | Explain early; engage hospital and state support schemes where they exist |
| Cold chain failures | Prefer freeze-dried antivenom that is stable at room temperature where possible; check expiry and appearance |
| Traditional treatment | Remove tourniquets safely; treat incisions as contaminated wounds; avoid blame and educate |
| Referral | Stabilise, give the first dose of antivenom if available, then refer with the 20WBCT result and treatment record |

A written local protocol, a clear record of where antivenom is stocked, training for nurses in the 20WBCT, and community education on first aid and prompt attendance are the cornerstones of a snakebite programme. Surgeons can contribute by resisting unnecessary fasciotomy, ensuring early physiotherapy, and organising reconstruction for survivors with chronic wounds and contractures.`,
        },
        {
          title: `A summary algorithm for snakebite`,
          content: `1. Resuscitate: airway, breathing and circulation; oxygen; large-bore access in an unbitten limb.
2. Immobilise the limb, remove rings and tight bands, and remove any tourniquet safely once ready.
3. Take a focused history, mark the swelling, examine for bleeding, ptosis and shock.
4. Perform the 20WBCT and send baseline blood tests and urine.
5. Decide whether antivenom is indicated; if not, observe for at least 24 hours with repeated 20WBCT and examination.
6. If indicated, choose the right antivenom, prepare adrenaline, consider subcutaneous adrenaline premedication, and give the full initial dose intravenously.
7. Treat reactions promptly and restart the antivenom.
8. Repeat the 20WBCT at six hours and re-dose until clotting is restored; reassess paralysis and shock hourly.
9. Give supportive care: analgesia, fluids, ventilation, transfusion, dialysis as needed; tetanus prophylaxis; antibiotics only when indicated.
10. Manage the wound: no early fasciotomy without measured pressures and corrected coagulation; delayed debridement; grafting and rehabilitation.
11. Before discharge, warn about serum sickness, arrange follow-up and physiotherapy, and give prevention advice.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Envenoming is the injection of venom by a bite or sting; many bites by venomous snakes are dry, so antivenom is given for signs of envenoming and not for the bite alone.`,
    `WHO estimates 1.8–2.7 million snakebite envenomings and 81,000–138,000 deaths each year, with about three times as many permanent disabilities; it is a priority neglected tropical disease.`,
    `In the Nigerian savanna the carpet viper (Echis ocellatus) causes most bites and deaths through venom-induced consumption coagulopathy and spontaneous bleeding.`,
    `The syndromic approach groups clinical features (bleeding, local necrosis, paralysis, shock) to identify the likely snake family and select the antivenom.`,
    `First aid is reassurance, removal of rings, immobilisation and rapid transport; tourniquets, incisions, suction, ice and herbal applications cause harm.`,
    `The 20-minute whole blood clotting test in a clean glass tube is the key bedside test: non-clotting blood is an indication for antivenom, and it is repeated six hours after each dose.`,
    `Antivenom is given intravenously in the same dose for children and adults, with adrenaline ready; skin tests are useless and must not delay treatment.`,
    `Early antivenom reactions are treated by stopping the infusion and giving intramuscular adrenaline, then restarting; serum sickness appears about 5–24 days later.`,
    `Neurotoxic envenoming causes descending paralysis starting with ptosis; airway protection and ventilation are life-saving, and an atropine and neostigmine trial may help cobra bites.`,
    `True compartment syndrome is uncommon after snakebite; fasciotomy is considered only after coagulopathy is corrected and with measured intracompartmental pressure above about 40 mmHg.`,
    `Scorpion autonomic storm is treated with prazosin and specific antivenom where available; atropine and beta-blockers are avoided.`,
    `Sting anaphylaxis requires immediate intramuscular adrenaline 0.5 mg in adults; mass bee envenoming causes haemolysis, rhabdomyolysis and AKI even without allergy.`,
  ],

  examTips: [
    `When asked for the first-line investigation in a Nigerian snakebite patient, answer the 20-minute whole blood clotting test and describe the glass tube, the 20-minute wait and the six-hourly repeat after antivenom.`,
    `List the WHO indications for antivenom in groups (haemostatic, neurotoxic, cardiovascular, renal, local) rather than as a random list; examiners look for this structure.`,
    `Always state that the antivenom dose is the same for children and adults, and that skin testing is not recommended; both are common viva questions.`,
    `In a question about a swollen limb after snakebite, mention that fasciotomy requires corrected coagulopathy and measured compartment pressure; do not offer fasciotomy as a reflex answer.`,
    `For scorpion stings, name prazosin as the drug for autonomic storm and explain why atropine is avoided.`,
    `Distinguish the three types of antivenom reaction (early anaphylactic, pyrogenic and late serum sickness) by timing, mechanism and treatment.`,
    `In essay questions, structure snakebite management as first aid, hospital resuscitation, diagnosis, antivenom, supportive care and surgical care, with a closing paragraph on prevention and rehabilitation.`,
  ],

  clinicalPearls: [
    `Bleeding gums in a patient from the savanna, even days after a forgotten bite, is carpet viper envenoming until proved otherwise; check the 20WBCT before anything else.`,
    `Mark the edge of the swelling with a pen and the time on arrival; the progression of that line tells you more than any description in the notes.`,
    `A normal oxygen saturation in a neurotoxic patient is not reassuring; watch the ability to swallow saliva, the single breath count and neck flexion.`,
    `Test your glass tubes with a healthy volunteer's blood; a tube that never clots normal blood will make every patient look envenomed.`,
    `Release a long-standing tourniquet only when antivenom, fluids and calcium for hyperkalaemia are ready, and be prepared for sudden systemic envenoming or reperfusion injury.`,
    `A spitting cobra bite with skip areas of dark necrosis and little paralysis is still an elapid bite; the local damage needs early, adequate polyspecific antivenom.`,
    `A board-like abdomen with sweating and hypertension in someone bitten on a limb may be latrodectism, not peritonitis.`,
    `In a child with a scorpion sting who is sweating, salivating and vomiting, the next step is careful monitoring and prazosin for hypertension, not atropine.`,
  ],

  commonMistakes: [
    `Withholding antivenom because of fear of reactions, or delaying it to perform a skin test, while the patient continues to bleed.`,
    `Giving a reduced antivenom dose to a child because of body weight, or under-dosing every patient because of cost without repeating the 20WBCT.`,
    `Performing fasciotomy on a tense swollen limb in a patient with incoagulable blood, without measuring compartment pressure.`,
    `Using fresh frozen plasma or cryoprecipitate instead of antivenom to correct carpet viper coagulopathy; the factors are consumed by circulating venom.`,
    `Giving intramuscular injections or inserting central lines into non-compressible sites before coagulation is known to be normal.`,
    `Discharging a patient with a normal first examination after a few hours; envenoming may appear later, so observation for at least 24 hours is needed.`,
    `Treating sting anaphylaxis with antihistamines and steroids and delaying or omitting intramuscular adrenaline.`,
    `Using antivenom raised against snakes from another continent, which is ineffective against African venoms.`,
  ],

  references: [
    `World Health Organization Regional Office for Africa. Guidelines for the Prevention and Clinical Management of Snakebite in Africa. Brazzaville: WHO AFRO; 2010.`,
    `World Health Organization. Snakebite Envenoming: A Strategy for Prevention and Control. Geneva: WHO; 2019.`,
    `Warrell DA. Snake bite. Lancet. 2010;375(9708):77–88.`,
    `Gutiérrez JM, Calvete JJ, Habib AG, Harrison RA, Williams DJ, Warrell DA. Snakebite envenoming. Nature Reviews Disease Primers. 2017;3:17063.`,
    `Kasturiratne A, Wickremasinghe AR, de Silva N, et al. The global burden of snakebite: a literature analysis and modelling based on regional estimates of envenoming and deaths. PLoS Medicine. 2008;5(11):e218.`,
    `Abubakar IS, Abubakar SB, Habib AG, et al. Randomised controlled double-blind non-inferiority trial of two antivenoms for saw-scaled or carpet viper (Echis ocellatus) envenoming in Nigeria. PLoS Neglected Tropical Diseases. 2010;4(7):e767.`,
    `de Silva HA, Pathmeswaran A, Ranasinha CD, et al. Low-dose adrenaline, promethazine, and hydrocortisone in the prevention of acute adverse reactions to antivenom following snakebite: a randomised, double-blind, placebo-controlled trial. PLoS Medicine. 2011;8(5):e1000435.`,
    `Habib AG. Public health aspects of snakebite care in West Africa: perspectives from Nigeria. Journal of Venomous Animals and Toxins including Tropical Diseases. 2013;19:27.`,
    `Bawaskar HS, Bawaskar PH. Efficacy and safety of scorpion antivenom plus prazosin compared with prazosin alone for venomous scorpion (Mesobuthus tamulus) sting: randomised open label clinical trial. BMJ. 2011;342:c7136.`,
    `Boyer LV, Theodorou AA, Berg RA, et al. Antivenom for critically ill children with neurotoxicity from scorpion stings. New England Journal of Medicine. 2009;360(20):2090–2098.`,
    `Resuscitation Council UK. Emergency Treatment of Anaphylaxis: Guidelines for Healthcare Providers. London: Resuscitation Council UK; 2021.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Firth JD, Conlon CP, Cox TM, editors. Oxford Textbook of Medicine. 6th ed. Oxford: Oxford University Press; 2020. Chapter on envenoming.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 30-year-old farmer from Gombe State presents 18 hours after a snakebite on the foot. He has moderate swelling to mid-calf and bleeding from the gums. A 20-minute whole blood clotting test is positive. Which snake is most likely responsible?`,
      options: [
        `Black-necked spitting cobra`,
        `Green mamba`,
        `West African carpet viper`,
        `Night adder`,
        `Rock python`,
      ],
      correctAnswer: 2,
      explanation: `Spontaneous bleeding with incoagulable blood and only moderate local swelling in a savanna farmer is the classic syndrome of Echis ocellatus, the carpet viper, which causes most envenomings in northern Nigeria through venom-induced consumption coagulopathy. Spitting cobras cause progressive local necrosis without coagulopathy. Mambas cause neurotoxic paralysis with little swelling. Night adders usually cause painful local swelling with normal clotting. Pythons are non-venomous constrictors and cannot cause envenoming.`,
    },
    {
      id: 'q2',
      question: `A house officer performs a 20-minute whole blood clotting test on a snakebite patient using a plastic serum tube from the laboratory. The blood remains liquid at 20 minutes. What is the most appropriate interpretation?`,
      options: [
        `The result is unreliable and the test should be repeated in a clean dry glass tube`,
        `The patient has definite systemic envenoming and needs antivenom immediately`,
        `The patient has thrombocytopenia but normal clotting factors`,
        `The result confirms a neurotoxic elapid bite`,
        `The test should be read again after a further 40 minutes in the same tube`,
      ],
      correctAnswer: 0,
      explanation: `The 20WBCT depends on contact activation of factor XII by glass. Plastic tubes, or glass washed with detergent, may fail to clot even normal blood, so the result is invalid and must be repeated with a new, clean, dry glass tube. Declaring envenoming on an invalid test risks giving scarce antivenom unnecessarily. The test does not separate platelet from factor defects, says nothing about neurotoxicity, and is read at exactly 20 minutes; extending the time changes the test and its validated meaning.`,
    },
    {
      id: 'q3',
      question: `A 25-year-old woman was bitten on the hand by a snake two hours ago. She is anxious, the bite shows two fang marks with minimal swelling, her vital signs are normal and the 20WBCT is normal. What is the best management?`,
      options: [
        `Give one vial of polyspecific antivenom as prophylaxis`,
        `Discharge home with analgesia and advice to return if symptoms develop`,
        `Apply a tight tourniquet above the elbow until 24 hours have passed`,
        `Admit, observe for at least 24 hours with repeated clinical review and 20WBCT`,
        `Perform incision and suction of the bite to remove venom`,
      ],
      correctAnswer: 3,
      explanation: `With no signs of envenoming the bite may be dry, but systemic envenoming can develop hours later, so the patient should be admitted and observed for at least 24 hours with repeated examination and clotting tests. Prophylactic antivenom is not recommended because it exposes the patient to reactions and wastes scarce stock. Early discharge risks missing delayed coagulopathy or paralysis. Tourniquets and incision with suction are harmful practices that cause ischaemia, bleeding and infection without removing meaningful venom.`,
    },
    {
      id: 'q4',
      question: `A 6-year-old boy weighing 20 kg has a non-clotting 20WBCT after a carpet viper bite. The adult initial dose of the available antivenom is stated in the package insert. What dose should he receive?`,
      options: [
        `Half the adult dose because he weighs less than 40 kg`,
        `The full adult dose, with the diluting fluid volume reduced for his size`,
        `A dose calculated per kilogram of body weight`,
        `One vial only, then wait 24 hours before deciding further treatment`,
        `No antivenom; fresh frozen plasma is safer in children`,
      ],
      correctAnswer: 1,
      explanation: `A snake injects the same amount of venom regardless of the victim's size, so children need the same antivenom dose as adults; indeed they are often more severely envenomed. Only the volume of diluent is reduced, for example to about 5–10 mL/kg, to avoid fluid overload. Weight-based or halved doses lead to under-treatment and continued bleeding. Waiting 24 hours ignores the six-hour reassessment. Fresh frozen plasma without antivenom is consumed by circulating venom and does not correct the coagulopathy.`,
    },
    {
      id: 'q5',
      question: `Ten minutes into an intravenous antivenom infusion, a 40-year-old man develops generalised urticaria, wheeze and a blood pressure of 80/50 mmHg. The infusion has been stopped. What is the most important next step?`,
      options: [
        `Intravenous chlorphenamine 10 mg`,
        `Intravenous hydrocortisone 200 mg`,
        `Nebulised salbutamol alone`,
        `Abandon antivenom permanently and transfuse fresh frozen plasma`,
        `Intramuscular adrenaline 0.5 mg into the anterolateral thigh`,
      ],
      correctAnswer: 4,
      explanation: `This is an early anaphylactic antivenom reaction with bronchospasm and hypotension. Intramuscular adrenaline 0.5 mg, repeated after five minutes if needed, is the first-line treatment, together with oxygen and intravenous fluids. Antihistamines and hydrocortisone are adjuncts that act too slowly to treat shock. Salbutamol treats wheeze only. Once the reaction settles the antivenom should usually be restarted slowly, because the patient still needs it; abandoning it and relying on plasma leaves the venom unneutralised.`,
    },
    {
      id: 'q6',
      question: `A carpet viper bite victim received an initial dose of antivenom at 08:00. At 14:00 the 20WBCT is still non-clotting, although his gum bleeding has reduced. What should be done?`,
      options: [
        `Give a further dose of antivenom and repeat the 20WBCT six hours later`,
        `Give vitamin K intravenously and observe`,
        `Wait until 24 hours have passed before considering more antivenom`,
        `Start intravenous heparin to stop consumption of clotting factors`,
        `Change to an antivenom made for Asian vipers`,
      ],
      correctAnswer: 0,
      explanation: `WHO guidance is to repeat the 20WBCT six hours after each dose; if the blood still does not clot, the venom has not been fully neutralised and a further dose is given, with testing repeated at six-hourly intervals until clotting is restored. Waiting 24 hours exposes the patient to continuing bleeding risk. Vitamin K does not reverse venom consumption of factors. Heparin is harmful in VICC. Antivenom raised against Asian species does not neutralise African Echis venom.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old man bitten on the forearm in the forest zone develops ptosis, diplopia and difficulty swallowing within two hours, with almost no local swelling. His 20WBCT is normal. Which mechanism best explains his features?`,
      options: [
        `Consumption of fibrinogen by prothrombin activators`,
        `Direct destruction of skeletal muscle by myotoxins`,
        `Blockade of nicotinic acetylcholine receptors at the neuromuscular junction`,
        `Release of catecholamines by sodium-channel toxins`,
        `Immune-complex deposition in peripheral nerves`,
      ],
      correctAnswer: 2,
      explanation: `Descending paralysis beginning with ptosis and bulbar palsy, with little swelling and normal clotting, is typical of a non-spitting cobra or mamba bite. Postsynaptic three-finger alpha-neurotoxins block nicotinic receptors at the neuromuscular junction in a curare-like manner. Prothrombin activators produce coagulopathy, not paralysis. Myotoxins cause rhabdomyolysis with pain and dark urine. Sodium-channel toxins causing catecholamine release are features of scorpion venom. Immune-complex neuritis is a rare late feature of serum sickness.`,
    },
    {
      id: 'q8',
      question: `A patient with neurotoxic envenoming after a cobra bite is being observed in the ward. Which finding most strongly indicates the need for immediate intubation and ventilation?`,
      options: [
        `Bilateral ptosis with normal swallowing`,
        `Oxygen saturation of 97% on room air`,
        `Diplopia on lateral gaze`,
        `A respiratory rate of 20 breaths per minute with clear speech`,
        `Pooling of saliva with inability to swallow and a falling single breath count`,
      ],
      correctAnswer: 4,
      explanation: `Inability to swallow secretions shows bulbar paralysis that threatens the airway, and a falling single breath count indicates respiratory muscle weakness; together they mandate intubation and ventilation before arrest. Ptosis and diplopia are early signs that call for antivenom and close observation but not immediate intubation. Oxygen saturation falls late in neuromuscular failure, so a normal value is not reassuring. A normal rate with clear speech indicates adequate function at present.`,
    },
    {
      id: 'q9',
      question: `A cobra bite victim with ptosis and bulbar weakness has received antivenom. The team decides on an anticholinesterase trial. Which drug must be given before neostigmine?`,
      options: [
        `Adrenaline`,
        `Atropine`,
        `Edrophonium`,
        `Pralidoxime`,
        `Physostigmine`,
      ],
      correctAnswer: 1,
      explanation: `Neostigmine increases acetylcholine at both nicotinic and muscarinic receptors. Atropine is given intravenously first to block the muscarinic effects such as bradycardia, bronchorrhoea, salivation and colic, which would otherwise worsen airway secretions. Adrenaline is for anaphylaxis, not anticholinesterase cover. Edrophonium is itself an anticholinesterase used for a short diagnostic test and does not prevent muscarinic effects. Pralidoxime reactivates cholinesterase in organophosphate poisoning. Physostigmine is another anticholinesterase, not a protective agent.`,
    },
    {
      id: 'q10',
      question: `A 28-year-old woman presents 20 hours after a puff adder bite on the leg. The whole leg is tense and swollen, and she complains of severe pain. Her 20WBCT is non-clotting. The orthopaedic resident suggests fasciotomy. What is the most appropriate response?`,
      options: [
        `Proceed to four-compartment fasciotomy immediately in theatre`,
        `Elevate the leg high on pillows and give no further treatment`,
        `Apply a tight crepe bandage to reduce the swelling`,
        `Give antivenom, correct coagulopathy and measure compartment pressure before deciding`,
        `Transfuse fresh frozen plasma and then perform fasciotomy within the hour`,
      ],
      correctAnswer: 3,
      explanation: `Most limb swelling after viper bites is subcutaneous, and intracompartmental pressure is usually normal. Fasciotomy in an incoagulable patient causes severe bleeding and large wounds without neutralising venom. WHO advises antivenom first, correction of coagulopathy, and fasciotomy only with clinical signs plus measured pressure above about 40 mmHg. Plasma alone does not correct VICC while venom circulates. High elevation lowers perfusion pressure, and tight bandaging may worsen cytotoxic necrosis.`,
    },
    {
      id: 'q11',
      question: `A 19-year-old student is spat at by a snake while clearing bush and arrives with severe pain and redness of both eyes, tearing and blepharospasm. He has no other symptoms. What is the most appropriate initial treatment?`,
      options: [
        `Topical antivenom drops instilled into both eyes`,
        `Immediate copious irrigation of the eyes with water or saline`,
        `Intravenous polyspecific antivenom`,
        `Topical corticosteroid drops four times daily`,
        `Bilateral eye pads and review after 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `Venom ophthalmia from a spitting cobra is treated by immediate, copious irrigation to remove venom, followed by fluorescein staining to detect corneal abrasion and a topical antibiotic if one is present. Topical antivenom has no proven benefit, and intravenous antivenom is not indicated because spitting alone does not cause systemic envenoming. Topical steroids may worsen an infected corneal abrasion. Padding without irrigation leaves the venom in contact with the cornea.`,
    },
    {
      id: 'q12',
      question: `A farmer arrives seven hours after a snakebite on the ankle with a cord tied tightly around his thigh by a traditional healer. The foot is cold and pale. Antivenom is available. What is the safest approach to the tourniquet?`,
      options: [
        `Leave it in place for 24 hours to keep venom out of the circulation`,
        `Cut it off immediately in the triage area before anything else is done`,
        `Tighten it further until antivenom has finished infusing`,
        `Replace it with a pressure immobilisation bandage and leave both on`,
        `Release it once intravenous access, antivenom and resuscitation are ready, anticipating envenoming and reperfusion effects`,
      ],
      correctAnswer: 4,
      explanation: `Tourniquets cause ischaemia and gangrene and must be removed, but sudden release can flood the circulation with venom and potassium from ischaemic tissue. The safest course is to prepare access, antivenom, fluids and treatment for hyperkalaemia, then release it under observation. Leaving or tightening it prolongs ischaemia and increases amputation risk. Removing it with nothing ready risks sudden collapse. A pressure bandage is not recommended for viper bites and adds nothing after seven hours.`,
    },
    {
      id: 'q13',
      question: `A doctor plans to give antivenom to a snakebite patient in a rural hospital and asks about preventing reactions. Which premedication has the best evidence for reducing severe early reactions?`,
      options: [
        `Low-dose subcutaneous adrenaline 0.25 mg`,
        `Intravenous hydrocortisone 100 mg`,
        `Intravenous promethazine 25 mg`,
        `An intradermal test dose of antivenom`,
        `Oral cetirizine 10 mg`,
      ],
      correctAnswer: 0,
      explanation: `In a randomised double-blind trial in Sri Lanka, low-dose subcutaneous adrenaline 0.25 mg significantly reduced severe acute reactions to polyspecific equine antivenom, while promethazine and hydrocortisone showed no benefit. Oral antihistamines have no supporting evidence. Intradermal test doses are not recommended because they do not predict reactions, delay treatment and may sensitise. Premedication never removes the need for adrenaline to be ready and for close observation during the infusion.`,
    },
    {
      id: 'q14',
      question: `Twelve days after successful antivenom treatment, a 22-year-old man returns with fever, an itchy urticarial rash, painful knees and wrists and enlarged lymph nodes. What is the most likely diagnosis?`,
      options: [
        `Recurrent envenoming from venom stored at the bite site`,
        `Secondary bacterial infection of the bite wound`,
        `Pyrogenic reaction to the antivenom`,
        `Serum sickness`,
        `Acute rheumatic fever`,
      ],
      correctAnswer: 3,
      explanation: `Fever, urticaria, arthralgia and lymphadenopathy about 5–24 days after foreign protein is typical of serum sickness, an immune-complex reaction to the antivenom, treated with antihistamines and a short course of prednisolone. Recurrent envenoming would produce coagulopathy or paralysis within a day or two of treatment, not arthritis. A pyrogenic reaction occurs within hours of the infusion. Wound infection causes local signs. Rheumatic fever follows streptococcal pharyngitis and has different diagnostic criteria.`,
    },
    {
      id: 'q15',
      question: `A 31-year-old man with carpet viper envenoming is bleeding from the gums and venepuncture sites. Antivenom is out of stock for six hours. The resident proposes transfusing four units of fresh frozen plasma as definitive treatment. What is the main problem with this plan?`,
      options: [
        `Fresh frozen plasma contains no fibrinogen`,
        `Fresh frozen plasma always causes anaphylaxis in envenomed patients`,
        `Transfused clotting factors are consumed by circulating venom and do not correct the coagulopathy`,
        `Fresh frozen plasma is contraindicated in all snakebite patients`,
        `Fresh frozen plasma neutralises the antivenom when it is given later`,
      ],
      correctAnswer: 2,
      explanation: `In venom-induced consumption coagulopathy, free venom continues to activate the clotting cascade, so any transfused factors are rapidly consumed. Blood products are reserved for life-threatening bleeding or essential procedures, ideally after antivenom, which neutralises venom so that the liver can restore factors. Plasma does contain fibrinogen. It is not universally contraindicated and does not cause anaphylaxis in every patient. It does not neutralise antivenom. The real priority is to obtain antivenom urgently.`,
    },
    {
      id: 'q16',
      question: `A 7-year-old girl in northern Nigeria is stung by a scorpion. An hour later she is sweating, salivating and vomiting, with a pulse of 150 per minute, blood pressure of 140/95 mmHg and cold peripheries. Which drug is most appropriate for her autonomic features?`,
      options: [
        `Atropine`,
        `Propranolol`,
        `Adrenaline`,
        `Furosemide`,
        `Prazosin`,
      ],
      correctAnswer: 4,
      explanation: `Dangerous buthid scorpion venoms trigger massive catecholamine and acetylcholine release. Prazosin, an alpha-1 blocker, counteracts the adrenergic hypertension and cardiac stress and is the standard treatment, with specific antivenom where available. Atropine is avoided because it potentiates adrenergic effects and worsens tachycardia and myocardial injury despite the cholinergic features. Propranolol leaves alpha effects unopposed and may precipitate cardiac failure. Adrenaline would worsen hypertension. Furosemide does not address the underlying storm.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old man is stung on the hand by a bee. Within ten minutes he develops generalised urticaria, a hoarse voice, stridor and a blood pressure of 75/40 mmHg. Which treatment should be given first?`,
      options: [
        `Intramuscular adrenaline 0.5 mg`,
        `Intravenous hydrocortisone 200 mg`,
        `Intravenous chlorphenamine 10 mg`,
        `Subcutaneous adrenaline 0.25 mg`,
        `Oral prednisolone 40 mg`,
      ],
      correctAnswer: 0,
      explanation: `This is anaphylaxis with airway and circulatory involvement. Intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the anterolateral thigh is first-line and is repeated after five minutes if needed, with oxygen and fluids. Steroids and antihistamines act slowly and are adjuncts only; corticosteroids are no longer routinely recommended in the emergency phase. Subcutaneous adrenaline is absorbed unreliably in shock. Oral prednisolone is far too slow and inappropriate in a patient with stridor.`,
    },
    {
      id: 'q18',
      question: `A 60-year-old woman is attacked by a swarm of bees in a market and has about 300 stings. She has no allergic features and is haemodynamically stable on arrival. Which complication should she be monitored for over the next 24–48 hours?`,
      options: [
        `Descending flaccid paralysis`,
        `Venom-induced consumption coagulopathy with spontaneous bleeding as the main problem`,
        `Haemolysis, rhabdomyolysis and acute kidney injury`,
        `Compartment syndrome of all four limbs`,
        `Delayed bronchospasm in all patients`,
      ],
      correctAnswer: 2,
      explanation: `Hundreds of stings deliver enough melittin and phospholipase to cause direct toxicity even in non-allergic people, with haemolysis, rhabdomyolysis, pigment nephropathy, hyperkalaemia and acute kidney injury that may appear hours later. She needs admission, fluids to maintain high urine output, and monitoring of potassium, creatine kinase, creatinine and haemoglobin. Descending paralysis is typical of elapid bites. Coagulopathy can occur but is not the dominant feature. Compartment syndrome and universal delayed bronchospasm are not expected.`,
    },
    {
      id: 'q19',
      question: `A 45-year-old man had a severe systemic reaction with hypotension after a wasp sting two months ago and wishes to reduce his risk from future stings. Specific IgE to wasp venom is positive. What is the most effective long-term intervention?`,
      options: [
        `Daily oral antihistamine taken indefinitely`,
        `Venom immunotherapy`,
        `Monthly intramuscular depot corticosteroid`,
        `Avoidance advice alone, without an adrenaline auto-injector`,
        `Prophylactic oral prednisolone whenever he works outdoors`,
      ],
      correctAnswer: 1,
      explanation: `Venom immunotherapy, given subcutaneously over 3–5 years, greatly reduces the risk of future systemic reactions in patients with a previous systemic reaction and confirmed sensitisation, and is the only disease-modifying treatment. He should also carry an adrenaline auto-injector where available and learn avoidance measures. Antihistamines do not prevent anaphylaxis. Long-term or intermittent steroids carry harm without proven protection. Avoidance alone, without adrenaline, leaves him unprotected against a future sting.`,
    },
    {
      id: 'q20',
      question: `A patient bitten by a spitting cobra received antivenom on the day of the bite. On the fifth day the dorsum of the foot has a black, insensate, foul-smelling area with a clear line of demarcation. Clotting is normal and there is no spreading cellulitis. What is the best surgical plan?`,
      options: [
        `Continue dressings only, as necrosis will always heal by secondary intention`,
        `Below-knee amputation`,
        `Immediate fasciotomy of the leg compartments`,
        `Excisional debridement to bleeding tissue, then dressings and later split-skin grafting`,
        `Further doses of antivenom to reverse the established necrosis`,
      ],
      correctAnswer: 3,
      explanation: `Once necrosis has demarcated and clotting is normal, the dead tissue should be excised back to healthy bleeding tissue, cultures taken, and the wound prepared with dressings for split-skin grafting, or flaps if tendon or bone is exposed. Leaving dead tissue risks infection and delays healing. Amputation is not indicated for localised skin necrosis. Fasciotomy addresses compartment syndrome, which is not present. Antivenom neutralises free venom but cannot reverse tissue that has already died.`,
    },
    {
      id: 'q21',
      question: `A 26-year-old woman at 30 weeks of gestation has spontaneous bleeding and a non-clotting 20WBCT after a carpet viper bite. She is worried that antivenom may harm her baby. What is the best advice?`,
      options: [
        `Antivenom is contraindicated in pregnancy; use fresh frozen plasma instead`,
        `Give half the usual antivenom dose to protect the fetus`,
        `Deliver the baby by immediate caesarean section before any antivenom`,
        `Give the full dose of antivenom; treating the mother is the best protection for the fetus`,
        `Delay antivenom until after 34 weeks of gestation`,
      ],
      correctAnswer: 3,
      explanation: `Pregnancy is not a contraindication to antivenom. Maternal coagulopathy and shock cause abruption, antepartum haemorrhage and fetal death, so the full indicated dose should be given promptly, with adrenaline ready and obstetric involvement. Plasma alone does not correct VICC. Halving the dose under-treats the mother. Caesarean section in an incoagulable woman risks catastrophic haemorrhage and should be avoided until clotting is restored. Delaying treatment for weeks is clearly dangerous.`,
    },
    {
      id: 'q22',
      question: `A 38-year-old man presents with sudden severe generalised muscle pain, a rigid board-like abdomen, profuse sweating and a blood pressure of 170/100 mmHg, three hours after feeling a sharp prick on his thigh while collecting firewood. Bowel sounds are present and an erect chest radiograph shows no free gas. What is the most likely diagnosis?`,
      options: [
        `Widow spider bite (latrodectism)`,
        `Perforated peptic ulcer`,
        `Recluse spider bite (loxoscelism)`,
        `Tetanus`,
        `Carpet viper envenoming`,
      ],
      correctAnswer: 0,
      explanation: `Alpha-latrotoxin from widow (button) spiders causes massive neurotransmitter release with severe pain, muscle rigidity including abdominal rigidity, sweating and hypertension, a recognised mimic of peritonitis. Preserved bowel sounds and no free gas argue against perforation. Recluse spider bites cause a necrotic ulcer and sometimes haemolysis, not rigidity within hours. Tetanus develops days after injury, with trismus and spasms. Carpet viper envenoming causes swelling and bleeding, not rigidity.`,
    },
    {
      id: 'q23',
      question: `A fisherman treads on a stingray in shallow water and arrives in severe pain with a lacerated wound on the heel. Vital signs are normal. Which first measure gives the best relief of pain and addresses the venom?`,
      options: [
        `Ice packs over the wound for an hour`,
        `Immersion of the foot in hot water at about 45°C`,
        `Application of vinegar to the wound`,
        `A pressure immobilisation bandage`,
        `An arterial tourniquet above the ankle`,
      ],
      correctAnswer: 1,
      explanation: `Stingray and venomous fish venoms are heat-labile, and immersion in water as hot as tolerable, about 45°C and tested on an unaffected limb, relieves pain rapidly. The wound must then be explored for spine fragments, irrigated and covered for tetanus and marine organisms. Ice increases pain and tissue injury. Vinegar is used for box jellyfish nematocysts, not stingray wounds. Pressure bandages and tourniquets have no role and may worsen local damage.`,
    },
    {
      id: 'q24',
      question: `A district hospital in a snakebite-endemic area has limited antivenom, no laboratory at night and no ventilator. Which policy will most improve survival of envenomed patients?`,
      options: [
        `Give a small dose of antivenom to every patient bitten by a snake, whether or not envenomed`,
        `Refer every snakebite patient without assessment to a teaching hospital 200 km away`,
        `Routinely give fresh frozen plasma in place of antivenom to conserve stock`,
        `Perform skin tests to select patients who can safely receive antivenom`,
        `Use the 20WBCT and clinical signs to target antivenom, give adequate doses with repeat testing, and hand-ventilate paralysed patients`,
      ],
      correctAnswer: 4,
      explanation: `Where resources are scarce, survival depends on targeting antivenom to those with clear indications using the 20WBCT and clinical examination, giving an adequate initial dose, repeating it according to the six-hour test, and supporting neurotoxic patients by manual ventilation, which is life-saving. Giving small doses to everyone wastes stock and under-treats the envenomed. Blanket referral without assessment delays treatment. Plasma does not replace antivenom. Skin tests are unreliable and not recommended.`,
    },
    {
      id: 'q25',
      question: `An 8-year-old boy bitten on the finger by a snake has swelling that has spread past the wrist to the mid-forearm within four hours, with tender axillary lymph nodes. Clotting is normal, there is no bleeding and no paralysis. Which statement about antivenom is correct?`,
      options: [
        `Antivenom is not indicated because there are no systemic signs`,
        `Antivenom should be given only if the 20WBCT later becomes abnormal`,
        `Antivenom is indicated for rapidly spreading local swelling after a bite on a digit`,
        `Antivenom should be injected around the bite site to limit necrosis`,
        `Antivenom should be given intramuscularly because he is a child`,
      ],
      correctAnswer: 2,
      explanation: `WHO criteria include local envenoming as an indication: swelling after a bite on a hand or foot extending beyond the wrist or ankle, rapidly spreading swelling, or more than half the limb involved, especially with tender regional lymph nodes. Early antivenom limits further local necrosis and disability. Waiting for systemic signs or coagulopathy risks permanent tissue loss. Antivenom must be given intravenously; local infiltration is painful and ineffective, and intramuscular absorption is poor and unreliable.`,
    },
  ],
};

export default article;
