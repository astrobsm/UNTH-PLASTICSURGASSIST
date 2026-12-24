import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Microsurgery Fundamentals: Vessels, Nerves, Free Flaps and Replantation',
  overview: `Microsurgery is surgery performed under magnification on structures too small to be handled reliably with the naked eye: arteries and veins of roughly 0.3–4 mm diameter, peripheral nerves and their fascicles, and, at the extreme, lymphatic channels below 0.8 mm. The operating microscope and loupes, fine instruments and sutures of 8-0 to 12-0 calibre allow these structures to be joined with the precision needed for flow to continue through them. That single capability underpins free tissue transfer, replantation and revascularisation of amputated parts, primary and secondary nerve repair, brachial plexus reconstruction, functional muscle transfer, lymphatic surgery and many paediatric reconstructions.

Modern microvascular surgery grew from Carrel's triangulation technique of vascular anastomosis in the early twentieth century, the first clinical use of the operating microscope for small vessels by Jacobson and Suarez in 1960, the replantation of a completely amputated thumb by Komatsu and Tamai in 1968, and the first successful free flaps in the early 1970s. Today, in experienced units, free flap success rates of about 95–99% are routinely reported. That figure is not the result of technical skill alone. It reflects disciplined patient selection, careful planning, sound understanding of vascular biology, attention to the physiology of the anaesthetised patient, meticulous postoperative monitoring and a low threshold for early re-exploration.

For the senior resident preparing for the WACS or NPMCN Part II examination, microsurgery is examined in three ways. First, as principles: instrumentation, vessel preparation, the biology of thrombosis at an anastomosis, and the reasons a flap fails. Second, as decisions: which flap, which recipient vessels, when to replant and when not to, when to return to theatre. Third, as complications and salvage, which is where candidates most often reveal whether they truly understand the subject. In Nigeria and much of West Africa, microsurgery is practised in a small but growing number of centres, often with limited microscope time, intermittent supplies and few intensive care beds. This lecture therefore emphasises not only the ideal but the safe adaptation of principles to resource-limited practice.

The lecture covers definitions and history, equipment and ergonomics, training and the learning curve, vascular biology and the physiology of flow, the technique of microvascular anastomosis in its several forms, recipient vessel selection and vein grafts, free flap planning, intraoperative physiology and pharmacology, postoperative monitoring, flap compromise and salvage, nerve injury classification and repair, replantation, special groups, resource-limited practice, and outcomes.`,
  learningObjectives: [
    'Describe the microsurgical instruments, magnification systems and sutures, and set up an ergonomic microsurgical field',
    'Explain the vascular biology of an anastomosis, including endothelial injury, platelet deposition, thrombosis and the timeline of endothelial healing',
    'Perform and describe the steps of end-to-end and end-to-side microvascular anastomosis, and manage vessel size mismatch, spasm and the need for vein grafts',
    'Plan a free tissue transfer, including flap choice, recipient vessel selection and perioperative physiological optimisation',
    'Monitor a free flap, recognise arterial and venous compromise early, and outline a step-by-step salvage protocol',
    'Classify peripheral nerve injuries by Seddon and Sunderland, and select the appropriate repair technique, graft or conduit',
    'State the indications and contraindications for digital and major limb replantation, and the sequence of structures repaired',
    'Adapt microsurgical practice safely to a resource-limited West African setting, including training, equipment and monitoring'
  ],
  sections: [
    {
      title: 'Definitions, Scope and History',
      content: `**Microsurgery** is any surgical procedure that requires magnification, usually with the operating microscope, together with specialised instruments and sutures. **Microvascular surgery** is the subset concerned with the repair or anastomosis of small vessels. **Supermicrosurgery** is the term coined by Koshima for anastomosis of vessels of 0.3–0.8 mm, as in lymphaticovenular anastomosis and perforator-to-perforator flaps.

A **free flap** is a unit of tissue detached completely from its native blood supply and revascularised at a distant site by microvascular anastomosis of its pedicle artery and vein(s) to recipient vessels. **Replantation** is the reattachment of a completely amputated part; **revascularisation** is restoration of circulation to an incompletely amputated part that retains some soft tissue connection but has no adequate perfusion. A **perforator flap** is a flap of skin and/or fat supplied by a vessel that perforates the deep fascia, harvested without the underlying muscle.`,
      subsections: [
        {
          title: 'Key milestones',
          content: `| Year | Milestone | Significance |
|---|---|---|
| 1902 | Carrel describes triangulation anastomosis | Basis of modern suture technique |
| 1921 | Nylén uses a monocular microscope in otology | First surgical microscope |
| 1960 | Jacobson and Suarez anastomose small vessels under the microscope | Birth of microvascular surgery |
| 1962 | Malt and McKhann replant a child's arm in Boston | First successful major limb replantation |
| 1963 | Kleinert and Kasdan revascularise a digit | Clinical digital revascularisation |
| 1968 | Komatsu and Tamai replant a completely amputated thumb | First successful digital replantation |
| 1972–1973 | First clinical free flaps (McLean and Buncke omentum; Daniel and Taylor groin flap) | Era of free tissue transfer |
| 1989 | Koshima and Soeda describe the perforator concept clinically | Perforator flaps |
| 2000s | Supermicrosurgery and lymphatic surgery | Vessels under 0.8 mm |

The examiner rarely wants dates, but knowing the sequence lets you explain why the principles evolved as they did: the microscope made small vessel suture possible, replantation proved that vessels around 1 mm could stay patent, and free flaps turned that technique into a reconstructive tool.`
        },
        {
          title: 'Clinical applications',
          content: `- Free tissue transfer for head and neck, breast, lower limb, upper limb and trunk reconstruction
- Replantation and revascularisation of digits, hands, limbs, scalp, ear, lip and penis
- Peripheral nerve repair, nerve grafting and nerve transfer, including brachial plexus surgery
- Free functional muscle transfer for facial palsy and upper limb reanimation
- Toe-to-hand transfer for thumb and finger reconstruction
- Lymphaticovenular anastomosis and vascularised lymph node transfer for lymphoedema
- Vascularised bone transfer (fibula, iliac crest, scapula, medial femoral condyle) for segmental bone loss and non-union

In West African practice, the commonest indications are open lower limb fractures with soft tissue loss after road traffic crashes, head and neck reconstruction after excision of tumours such as squamous cell carcinoma and ameloblastoma, post-burn reconstruction, and traumatic digital amputations from machinery and domestic injuries.`
        }
      ]
    },
    {
      title: 'Equipment, Ergonomics and Training',
      content: `Good microsurgery starts before the first stitch. The surgeon must be seated comfortably with forearms and wrists supported, the microscope balanced and focused, the field dry and the vessels displayed against a contrasting background. Tremor, fatigue and poor posture cause more technical errors than lack of dexterity.`,
      subsections: [
        {
          title: 'The operating microscope',
          content: `The operating microscope provides magnification of about 4–40 times, coaxial illumination that eliminates shadow in a deep field, and a stereoscopic image. Essential features are:

- **Binocular heads for surgeon and assistant**, ideally face to face (diploscope) so that both see the same field
- **Zoom and focus controlled by foot pedal**, leaving both hands free
- **Working distance** set by the objective lens, commonly 200–250 mm; longer lenses allow more room for instruments but reduce brightness
- **Interpupillary distance and dioptre** adjusted for each user before scrubbing
- **Video output** for teaching and documentation

Most vessel anastomoses of 1–3 mm are performed at about 10–16 times; suture placement in vessels under 1 mm and nerve fascicles may need 20–25 times. Higher magnification narrows the field and depth of focus, so the surgeon zooms in for each bite and out to orientate.`
        },
        {
          title: 'Loupes',
          content: `Surgical loupes provide 2.5–6 times magnification. Galilean loupes are light and give a wide field at 2.5–3.5 times; prismatic (Keplerian) loupes give 3.5–6 times with a narrower field. Loupes are adequate for flap dissection, perforator dissection, nerve coaptation in larger nerves and, in experienced hands, anastomosis of vessels of 2 mm or more. They are not a substitute for the microscope for digital vessels or fine nerve repair. In a unit without a microscope, high-power loupes allow some reconstructions, but outcomes for small vessels are poorer, and this must be honestly discussed with the patient.`
        },
        {
          title: 'Instruments and sutures',
          content: `| Instrument | Use | Practical point |
|---|---|---|
| Jeweller's forceps (No. 3 and 5) | Handling adventitia, needle, suture | Tips must meet precisely; a bent tip ruins technique |
| Vessel dilator | Gentle dilation of lumen, overcoming spasm | Insert closed, open gently; never grip intima |
| Microscissors (straight and curved) | Trimming adventitia, cutting vessel ends | Straight for transection, curved for dissection |
| Needle holder (non-locking or locking) | Holding needle | Hold in a pencil grip; roll between fingers |
| Single and double approximating clamps | Occluding and approximating ends | Use the lowest effective closing pressure |
| Irrigation cannula (blunt) | Heparinised saline irrigation | Keeps field wet and lumen visible |
| Background material | Contrast behind vessels | Coloured plastic or rubber dam |
| Bipolar diathermy (fine tips) | Haemostasis of side branches | Coagulate away from the main vessel |

Sutures are monofilament nylon or polypropylene on round-bodied needles of about 50–150 micrometres. As a rule, 8-0 is used for vessels of about 2–3 mm and larger nerves, 9-0 for vessels of 1–2 mm, 10-0 for vessels around 1 mm, digital vessels and fascicular repair, and 11-0 or 12-0 for supermicrosurgery. Clamps that close too tightly damage the intima; most manufacturers grade clamps by closing pressure, which should be kept under about 30 g/mm² for small arteries, and lower for veins.`
        },
        {
          title: 'Ergonomics and tremor control',
          content: `- Sit on a chair of adjustable height with feet flat, back straight and elbows at about 90 degrees
- Rest the ulnar border of the hands and the forearms on the table or folded towels; the fingers alone should move
- Avoid caffeine, heavy exertion and sleep deprivation before a long anastomosis
- Position the vessels so that needle passage is from outside to inside in a comfortable direction; rotate the vessel, not the surgeon
- Use a sucker or wick (small swab triangle) to keep the field dry, and a background to separate vessel from tissue
- Take short breaks during long cases; fatigue increases error rate`
        },
        {
          title: 'Why laboratory training comes first',
          content: `No resident should perform a clinical free flap anastomosis without structured laboratory training. The skills of microsurgery are psychomotor skills acquired through deliberate practice, and the operating theatre is not the place to learn them. Most recognised microsurgery courses run over about one to two weeks of intensive laboratory work, followed by continued practice.`
        },
        {
          title: 'Simulation models',
          content: `| Level | Model | Skills developed |
|---|---|---|
| Low fidelity | Latex glove, silicone tubes | Instrument handling, knot tying, suture spacing |
| Non-living tissue | Chicken thigh or wing vessels, pig feet | Vessel handling, end-to-end anastomosis |
| Living animal | Rat femoral and carotid vessels, rat aorta | Patency testing, flow, spasm, back-wall technique |
| Advanced living | Rat epigastric flap, end-to-side to aorta | Flap physiology, end-to-side, vein grafts |

Chicken models are cheap, ethically uncomplicated and widely available in Nigeria, which makes them the natural foundation of a local training programme. Living rat models remain the reference standard because they provide real flow, spasm and thrombosis; where they are used, institutional animal ethics approval and humane anaesthesia are mandatory.`
        },
        {
          title: 'Assessing competence',
          content: `Objective tools such as the Structured Assessment of Microsurgery Skills (SAMS) and global rating scales derived from the OSATS approach score dexterity, visuospatial ability, operative flow and judgement. Measurable end points are the time to complete an anastomosis, the number of sutures, evenness of spacing, absence of back-wall catches and immediate and delayed patency. A resident should consistently achieve patent anastomoses in the rat femoral artery, ideally confirmed after 20–30 minutes, before progressing to clinical work under supervision.`
        },
        {
          title: 'The learning curve in clinical practice',
          content: `Clinical series consistently show higher complication and failure rates in a surgeon's early cases. Mitigating this requires a stepwise approach: the trainee first raises flaps, then performs venous anastomoses while the supervisor performs the arterial anastomosis, then performs both under direct supervision, and finally operates independently. Early independent cases should be straightforward: healthy patients, reliable flaps such as the anterolateral thigh or radial forearm flap, and good recipient vessels.`
        }
      ]
    },
    {
      title: 'Vascular Biology and the Physiology of Flow',
      content: `Understanding why an anastomosis thromboses is more important than memorising how to suture it. Every microvascular anastomosis is a controlled injury to the vessel wall, and the aim of technique is to minimise that injury and to maintain conditions under which flow persists until the endothelium heals.`,
      subsections: [
        {
          title: 'Structure of the vessel wall',
          content: `Arteries have three layers. The **intima** is a single layer of endothelial cells on a basement membrane and internal elastic lamina; it is non-thrombogenic, releasing nitric oxide and prostacyclin and expressing thrombomodulin. The **media** consists of smooth muscle, thick in arteries and thin in veins, and is responsible for vasospasm. The **adventitia** is loose connective tissue carrying the vasa vasorum and sympathetic nerves; when it enters the lumen it is intensely thrombogenic because it exposes collagen and tissue factor.

Veins have a thin media, are easily collapsed and distorted, and have valves. These features explain why venous anastomoses are more prone to kinking and twisting, and why venous thrombosis is the commonest cause of free flap failure in most series.`
        },
        {
          title: 'Virchow triad at an anastomosis',
          content: `| Element of the triad | Microsurgical cause | Prevention |
|---|---|---|
| Endothelial injury | Crushing with forceps, clamp trauma, full-thickness bites through intima, back-wall catch, adventitia in lumen, radiation or atherosclerotic vessels | Handle adventitia only, correct clamps, careful bites, trim adventitia, resect damaged vessel until healthy |
| Stasis of flow | Hypotension, vasospasm, kinking, twisting, tension, compression by haematoma or tight closure, low-flow recipient | Maintain cardiac output, warmth, correct pedicle lie, loose closure, good recipient choice |
| Hypercoagulability | Thrombophilia, malignancy, sickle cell disease, polycythaemia, dehydration, smoking | Screen history, hydrate, avoid haemoconcentration, consider anticoagulation in selected cases |`
        },
        {
          title: 'Events at the suture line',
          content: `Within minutes of releasing the clamps, platelets adhere to exposed subendothelial collagen at the suture line and at each suture penetration site, forming a white platelet carpet. In a technically good anastomosis this layer reaches its peak within about 30 minutes and then regresses over the following days. A pseudointima forms within about 5 days, and endothelial continuity across the suture line is largely restored within about 1–2 weeks.

If the injury is extensive, the platelet aggregate grows, fibrin is laid down and red cells are trapped, producing an occlusive thrombus. This is why most anastomotic thromboses occur within the first 24 hours, and the great majority within 72 hours. Late flap loss beyond the first week is uncommon and is usually caused by external factors such as infection, pressure, haematoma or pedicle compression rather than primary anastomotic thrombosis.`
        },
        {
          title: 'Flow, viscosity and Poiseuille',
          content: `Poiseuille's law states that flow is proportional to the fourth power of the radius and to the pressure gradient, and inversely proportional to viscosity and vessel length. Halving the radius of a vessel through spasm or a narrowed anastomosis reduces flow sixteenfold. Practical consequences follow:

- Vasospasm is a major threat; topical vasodilators and warmth are protective
- An anastomosis that narrows the lumen, for example by taking bites that are too large, impedes flow far more than intuition suggests
- Viscosity rises with haematocrit and with cold; most microsurgeons aim for a haematocrit of about 30–35% and a warm patient
- Long vein grafts add resistance and a second anastomosis, and should be used only when needed

Free flaps lose their sympathetic innervation, so the flap vessels cannot autoregulate in the normal way, and flap perfusion depends heavily on systemic blood pressure and cardiac output.`
        },
        {
          title: 'Ischaemia, reperfusion and no-reflow',
          content: `During the ischaemic interval, cells switch to anaerobic metabolism; ATP falls, xanthine accumulates and endothelial cells swell. On reperfusion, oxygen free radicals are generated, neutrophils adhere to the endothelium and capillaries plug. If the ischaemic time has been prolonged, the flap may fail to perfuse despite patent anastomoses: the **no-reflow phenomenon**. Tissues differ in tolerance: skin and fat tolerate warm ischaemia for several hours, muscle for about 2 hours, and intestine (jejunum) for well under an hour of warm ischaemia. Secondary ischaemia, after a flap has been reperfused and then thromboses, is more damaging than the primary ischaemic period, which is why delay in re-exploration is so costly.`
        }
      ]
    },
    {
      title: 'Technique of Microvascular Anastomosis',
      content: `The goal of an anastomosis is accurate intima-to-intima apposition, with no adventitia in the lumen, no catch of the back wall, evenly spaced sutures, no tension and no twist. The technique varies with vessel size, location and access, but the principles are constant.`,
      subsections: [
        {
          title: 'Vessel preparation',
          content: `1. Expose the recipient vessels widely enough to place the clamps without tension and to see the vessel in a straight line.
2. Assess the vessel: pulsatility, wall quality, spurting flow from the cut end of an artery, and the absence of intimal separation, plaque or radiation fibrosis.
3. Trim the vessel back until the cut end is healthy; a damaged end is the commonest cause of avoidable failure.
4. Strip the loose adventitia from the last 2–3 mm of each end by pulling it over the end and cutting it flush, so that it retracts and cannot enter the lumen.
5. Irrigate the lumen with heparinised saline to remove clot and debris, and gently dilate the end with a vessel dilator.
6. Place the double approximating clamp so the ends meet without tension, with a small gap for suture placement.`
        },
        {
          title: 'End-to-end anastomosis',
          content: `The standard technique uses interrupted sutures. Two common methods are:

- **Biangulation (180 degrees)**: two stay sutures at 0 and 180 degrees, the front wall completed, the clamp flipped, and the back wall completed. It suits most vessels where the clamp can be rotated.
- **Triangulation (120 degrees)**: three stay sutures placed 120 degrees apart, which pulls the back wall away from the front and lessens the risk of a back-wall catch; useful in thick-walled vessels.
- **Back-wall first (posterior wall first, one-way-up)**: the posterior wall is sutured first from inside the lumen, then the front. It is used when the vessel cannot be rotated, as in deep recipient sites or short pedicles.

Each bite is taken perpendicular to the vessel wall, about two wall thicknesses from the edge, with the needle passing in a curve that follows its shape. Arteries of 1–2 mm typically need 6–10 sutures; veins of similar size need fewer because the lower pressure seals the anastomosis more readily. The knot is three throws, square, and tied just tightly enough to appose the edges without strangulating them.`
        },
        {
          title: 'End-to-side anastomosis',
          content: `End-to-side anastomosis joins the end of the donor vessel to an opening in the side of a recipient vessel. Indications are:

- Size mismatch of more than about 2:1 between donor and recipient
- The recipient vessel is the only remaining artery to a limb, as in many lower limb reconstructions, where sacrifice is unacceptable
- Venous drainage into the internal jugular vein in head and neck reconstruction

An elliptical arteriotomy or venotomy is made with microscissors, slightly larger than the diameter of the donor vessel, and the donor end is often cut obliquely. The heel and toe sutures are placed first, then the far wall and the near wall. Flow through end-to-side and end-to-end anastomoses is comparable when technique is good.`
        },
        {
          title: 'Managing size discrepancy',
          content: `| Mismatch | Technique |
|---|---|
| Under about 1.5:1 | Gentle dilation of the smaller vessel; unequal suture spacing |
| About 1.5:1 to 2:1 | Oblique cut (bevel) of the smaller vessel; fish-mouth incision |
| Over about 2:1 | End-to-side anastomosis, or tapering of the larger vessel |
| Gross mismatch in a vein | Venous coupler of the appropriate size, or end-to-side |`
        },
        {
          title: 'Anastomotic couplers and alternatives',
          content: `The microvascular anastomotic coupler uses two polyethylene rings with stainless steel pins; each vessel end is everted over a ring and the rings are pressed together, producing intima-to-intima apposition with no suture in the lumen. Couplers are faster than suturing, are now widely preferred for venous anastomoses in breast and head and neck reconstruction, and have patency comparable to hand-sewn repair. They are less suitable for thick-walled, stiff or atherosclerotic arteries. Some coupler systems incorporate an implantable Doppler probe. Cost limits their availability in most Nigerian units, and hand-sewn anastomosis remains the core skill.

Other techniques include the sleeve (telescoping) anastomosis, in which one vessel is invaginated into the other, and continuous suturing, which is faster but risks a purse-string narrowing in small vessels.`
        },
        {
          title: 'Testing patency',
          content: `After clamp release, the anastomosis should be observed for leakage, which usually stops with gentle pressure and time. Patency is confirmed by:

- Visible pulsation and filling distal to the arterial anastomosis
- Brisk venous return from the flap vein
- Bleeding from the flap edges with bright red blood
- The **empty-and-refill (Acland) test**: two forceps occlude the vessel distal to the anastomosis, the segment between them is emptied by milking, and the upstream forceps is released; rapid refilling confirms flow across the anastomosis. It is traumatic to the intima, so it should be used sparingly and never repeatedly on the same segment.

Pulsation alone does not prove patency. An artery that is blocked downstream still pulsates up to the block, often with a longitudinal kicking movement rather than smooth expansile filling. A pulsating artery with a pale flap and dry edges means obstruction until proven otherwise, and the anastomosis and pedicle must be inspected.`
        }
      ]
    },
    {
      title: 'Recipient Vessels, Vein Grafts and Vasospasm',
      content: `The best anastomosis cannot overcome a poor recipient vessel. The choice of recipient is a planning decision made before the flap is raised, and it determines pedicle length, flap choice and patient positioning.`,
      subsections: [
        {
          title: 'Choosing recipient vessels',
          content: `- Outside the **zone of injury**: in trauma, vessels near the wound are often thrombosed, intimally damaged, inflamed or in spasm; dissect proximally until normal vessels are found
- Outside the **field of radiation** where possible, or accept the risk and prepare a vein graft
- Adequate calibre and good spurting flow from the cut artery; a sluggish dribble suggests proximal disease or spasm
- For the lower limb, choose the vessel that gives the most direct route; use end-to-side to preserve the only artery to the foot
- In the neck, the facial artery and superior thyroid artery are common recipients, with the internal or external jugular vein and their branches for drainage; the transverse cervical vessels are useful in the previously operated neck
- Two venous anastomoses are not routinely needed, but a second vein is reasonable when the flap has two venae comitantes or a large superficial vein, especially for flaps with superficial venous dominance`
        },
        {
          title: 'Vein grafts and arteriovenous loops',
          content: `Interposition vein grafts are used to bridge a gap between pedicle and recipient vessels or to reach out of the zone of injury. The cephalic, saphenous or forearm veins are typical donors, and for digits the volar forearm veins are a good calibre match. When a vein graft is used for an artery, it must be **reversed** so that its valves do not obstruct flow. Vein grafts add a second anastomosis and some risk, but a vein graft that allows a tension-free anastomosis to healthy vessels is always better than a tight anastomosis or one placed within the zone of injury.

In vessel-depleted fields, a temporary or permanent **arteriovenous (AV) loop** may be constructed with a long vein graft from a proximal artery to a vein, allowing the flap to be anastomosed to the loop in one or two stages.`
        },
        {
          title: 'Vasospasm',
          content: `Vasospasm is a contraction of the vessel media triggered by handling, cold, desiccation, blood in the field, sympathetic stimulation and low circulating volume. It reduces flow sharply and may be mistaken for thrombosis. Prevention and treatment include:

- Warm theatre, warm irrigation, and a warm, well-filled patient
- Minimal handling; keep the vessel moist
- Topical vasodilators: lidocaine (commonly 2% plain solution, though some units use much stronger topical preparations), papaverine (the standard 30 mg/mL solution, often diluted), or verapamil; practice differs between units and none has unequivocal trial evidence
- Mechanical dilation with a vessel dilator, or hydrostatic dilation with gentle intraluminal irrigation
- Waiting with the vessel bathed in warm saline and vasodilator; true spasm relaxes, whereas thrombosis does not

Spasm that persists for 10–20 minutes despite these measures should prompt suspicion of a technical problem: an intimal flap, a thrombus or proximal injury requiring resection.`
        }
      ]
    },
    {
      title: 'Free Flap Planning and Patient Selection',
      content: `Free tissue transfer is chosen when local or regional options cannot provide adequate tissue, function or appearance, or when a free flap gives a better result in a single stage. The modern concept of the **reconstructive elevator**, in contrast to the older stepwise ladder, accepts that the best option, not the simplest, should be chosen when it is safe.`,
      subsections: [
        {
          title: 'Patient assessment',
          content: `- **General fitness**: cardiovascular and respiratory status, ability to tolerate a long anaesthetic and fluid shifts
- **Comorbidities**: diabetes, peripheral vascular disease, hypertension, chronic kidney disease, connective tissue disease, sickle cell disease and thrombophilia
- **Smoking**: increases wound complications at the donor and recipient site; ideally stop at least 4 weeks before elective surgery
- **Nutrition**: low albumin and weight loss predict poor healing, especially in head and neck cancer
- **Previous surgery or radiation** to the recipient field, which affects vessel availability
- **Patient goals and compliance**: positioning, prolonged hospital stay, rehabilitation and the cost of care

Age alone is not a contraindication; physiological reserve matters more than chronological age.`
        },
        {
          title: 'Choosing a flap',
          content: `| Flap | Pedicle | Typical length and calibre | Main uses | Key drawback |
|---|---|---|---|---|
| Anterolateral thigh (ALT) | Descending branch of lateral circumflex femoral artery | Long, 2–2.5 mm artery | Head and neck, limbs, trunk | Variable perforator anatomy; bulky in some patients |
| Radial forearm | Radial artery and venae comitantes or cephalic vein | Long, 2–3 mm | Intraoral lining, penis, small defects | Donor site scar; sacrifices radial artery (check Allen test) |
| Latissimus dorsi | Thoracodorsal artery | Long, 2–3 mm | Large defects, scalp, limb coverage | Positioning; seroma |
| Gracilis | Medial circumflex femoral branch | Short, 1–2 mm | Small limb defects, functional muscle transfer | Small muscle bulk |
| Fibula | Peroneal artery | Moderate, 1.5–2.5 mm | Mandible, long bone defects | Check foot perfusion before harvest |
| Deep inferior epigastric perforator (DIEP) | Deep inferior epigastric artery | Long, 2–3 mm | Breast reconstruction | Demanding dissection |
| Scapular and parascapular | Circumflex scapular artery | Moderate, 2.5–3 mm | Face, limbs, bone with skin | Positioning |
| Medial sural artery perforator | Medial sural artery | Moderate, 1.5–2 mm | Thin cover for hand, foot, oral cavity | Small perforators |

The ALT flap is often described as the workhorse of free flap surgery in many regions because of its long pedicle, versatile tissue options and acceptable donor site, and it can usually be raised simultaneously with resection or debridement by a second team.`
        },
        {
          title: 'Preoperative imaging',
          content: `- **Handheld Doppler**: cheap and widely available; maps perforators and confirms recipient vessel flow; false positives occur, especially near large axial vessels
- **Duplex ultrasound**: shows flow, calibre and wall quality; operator dependent but increasingly used for perforator mapping
- **CT angiography**: the standard for DIEP planning and for assessing lower limb run-off before fibula harvest or after trauma; requires contrast and is costly
- **Conventional angiography**: now reserved for selected trauma and vascular cases
- Clinical assessment, including palpation of foot pulses and the Allen test, remains essential and is often sufficient when imaging is unavailable

In a lower limb trauma patient with absent pulses or a significant crush, imaging of the vessels before free flap reconstruction is strongly advised because recipient vessel choice depends on it.`
        },
        {
          title: 'Timing in trauma',
          content: `The landmark work of Godina, in over 500 free flaps for extremity trauma, showed that free flap cover within 72 hours of injury had markedly lower flap failure and infection rates than cover in the subacute period (72 hours to 3 months); in his series early failure was under 1% against about 12% in the subacute group. Current UK guidance (BOAST Open Fractures 2017 and NICE NG37) recommends debridement immediately for gross contamination or vascular compromise, within 12 hours for high-energy injuries and within 24 hours for others, and definitive soft tissue cover within 72 hours of injury if it cannot be achieved at the primary debridement. The principle is radical debridement followed by early definitive cover in an orthoplastic setting. In Nigerian practice, delayed presentation, cost and theatre availability often push reconstruction beyond this window; the response is meticulous serial debridement and negative pressure or moist dressings until cover can be achieved, not acceptance of contaminated wounds.`
        },
        {
          title: 'Gustilo–Anderson classification',
          content: `| Type | Wound | Soft tissue and bone | Usual cover |
|---|---|---|---|
| I | Under 1 cm, clean | Minimal soft tissue damage, simple fracture | Direct closure |
| II | 1–10 cm | Moderate soft tissue damage, no extensive flaps or avulsion | Direct closure or graft |
| IIIA | Usually over 10 cm or high energy | Extensive damage but bone can be covered by local soft tissue | Local tissue, graft |
| IIIB | Extensive loss | Periosteal stripping and exposed bone needing flap cover | Local or free flap |
| IIIC | Any size | Arterial injury requiring repair to save the limb | Vascular repair, then flap |

The grade should be assigned after debridement, not in the emergency department, and interobserver agreement is only moderate. Type IIIB and IIIC injuries are the commonest indications for free flaps in limb trauma, and the IIIC limb poses the hardest decision between salvage and primary amputation.`
        }
      ]
    },
    {
      title: 'Intraoperative Physiology and Pharmacology',
      content: `A free flap is denervated and depends on systemic haemodynamics. The anaesthetist is a partner in the success of the flap, and the surgeon must agree the physiological targets before the case begins.`,
      subsections: [
        {
          title: 'Physiological targets',
          content: `| Variable | Usual target | Reason |
|---|---|---|
| Core temperature | Above 36 °C | Cold causes vasoconstriction and raises viscosity |
| Mean arterial pressure | Within the patient's normal range, commonly above 65–70 mmHg | Flap perfusion is pressure dependent |
| Urine output | At least 0.5 mL/kg/h | Marker of adequate volume |
| Haematocrit | About 30–35% | Balances viscosity and oxygen carriage |
| Fluids | Goal-directed, avoiding both hypovolaemia and gross overload | Overload causes flap oedema; underfilling causes spasm |
| Analgesia | Good pain control | Pain increases sympathetic tone |

Excessive crystalloid infusion has been associated with flap complications in several series, and goal-directed fluid therapy is increasingly favoured. The old belief that vasopressors must never be used in free flap surgery is not supported by more recent evidence; judicious use of agents such as noradrenaline or phenylephrine to correct anaesthetic vasodilatation in a well-filled patient does not appear to increase flap failure. Practice still varies, and the decision should be shared with the anaesthetist.`
        },
        {
          title: 'Antithrombotic agents',
          content: `There is no strong evidence that any systemic antithrombotic regimen improves free flap survival in routine cases, and surveys show wide variation in practice.

- **Topical heparinised saline**: almost universal for irrigation; concentrations of about 10–100 units/mL are used
- **Unfractionated heparin bolus**: some surgeons give an intravenous bolus (commonly 2,000–5,000 units) before clamp release, particularly in replantation or after thrombectomy
- **Low molecular weight heparin**: used at standard prophylactic doses for venous thromboembolism prevention in most patients undergoing long operations; this is justified by thromboembolism risk rather than flap benefit
- **Aspirin**: low dose (commonly 75–150 mg orally daily) is used by some units for its antiplatelet effect
- **Dextran 40**: historically popular; it is associated with systemic complications including anaphylactoid reactions, fluid overload, pulmonary oedema and renal impairment, without proven benefit, and is now used far less for routine cases
- **Therapeutic heparin infusion**: generally reserved for salvage, replantation with crush, or known thrombophilia, at the cost of haematoma risk

Haematoma is a real cause of flap failure through pedicle compression, so the harms of anticoagulation must be weighed against unproven benefits.`
        },
        {
          title: 'Flap inset and closure',
          content: `- Lay the pedicle in a gentle curve without kinks, twists or tension; mark the pedicle orientation before division so that it is not twisted on transfer
- Check the pedicle lie after the flap is inset, and again with the limb or head in the postoperative position
- Avoid tight closure over the pedicle; use a skin graft over the pedicle or a skin paddle rather than force closure
- Leave a portion of the skin paddle visible for monitoring, or a monitor paddle for buried flaps
- Place drains away from the anastomoses
- Avoid circumferential dressings and tracheostomy ties that compress the neck veins; secure tracheostomy tubes with sutures instead`
        }
      ]
    },
    {
      title: 'Postoperative Care and Flap Monitoring',
      content: `Early detection of vascular compromise is the single most important determinant of flap salvage. Salvage rates are much higher when the flap is re-explored promptly, within hours of the first signs, than when compromise is recognised late. Chen and colleagues showed that the time of the first sign of compromise and the speed of return to theatre directly influence salvage.`,
      subsections: [
        {
          title: 'Monitoring schedule',
          content: `A typical schedule is hourly checks for the first 24 hours, every 2 hours for the next 24 hours, and every 4 hours until about the fifth day. Monitoring must be performed by nurses or doctors trained in flap assessment, documented on a dedicated chart and escalated without delay. The most dangerous period is the first 24–48 hours.`
        },
        {
          title: 'Clinical signs of compromise',
          content: `| Sign | Normal flap | Arterial insufficiency | Venous congestion |
|---|---|---|---|
| Colour | Pink, like the donor site | Pale, white or mottled | Blue, purple or dusky |
| Temperature | Warm | Cool | Initially warm, later cool |
| Turgor | Soft, normal | Flat, shrunken, prune-like | Tense, swollen |
| Capillary refill | 2–3 seconds | Slow or absent | Brisk, under 1 second, then absent |
| Pinprick or scratch bleeding | Bright red after a short delay | None or scant serous fluid | Rapid dark blood |
| Handheld Doppler | Arterial pulsatile signal | Lost arterial signal | Arterial signal persists, venous signal lost |

In darkly pigmented skin, colour change is harder to judge. Capillary refill, turgor, temperature and the character of pinprick bleeding are more reliable, and a Doppler signal mapped and marked with a suture at the end of the operation is very helpful.`
        },
        {
          title: 'Monitoring technologies',
          content: `- **Handheld Doppler**: inexpensive and universal; the arterial signal can persist despite venous thrombosis, so it is a poor early detector of venous problems
- **Implantable Doppler probe**: a cuff on the vein or artery distal to the anastomosis gives a continuous signal; useful for buried flaps; false alarms occur with probe dislodgement
- **Near-infrared spectroscopy (NIRS)**: continuous tissue oxygen saturation; detects compromise early, especially in breast flaps
- **Laser Doppler flowmetry and indocyanine green angiography**: research and selected clinical use
- **Glucose measurement** from flap pinprick blood compared with capillary glucose: a low flap glucose suggests ischaemia; a cheap adjunct where technology is limited
- **Monitor paddle** or externalised segment for buried flaps such as jejunum or bone flaps`
        },
        {
          title: 'General postoperative care',
          content: `- Keep the patient warm, well hydrated and pain free
- Avoid pressure on the flap or pedicle from position, dressings or tubes
- Elevate limbs modestly for venous drainage; begin dependency training of lower limb flaps gradually, typically around the end of the first week, with wrapping
- Continue thromboprophylaxis as per local protocol
- Nicotine and caffeine are commonly avoided early, although evidence is limited
- Return to theatre at once for any sign of compromise; do not wait for the morning ward round`
        }
      ]
    },
    {
      title: 'Flap Compromise, Failure and Salvage',
      content: `Flap compromise is an emergency. The salvage rate falls the longer the flap is left, because thrombus propagates into the microcirculation, secondary ischaemia causes no-reflow, and venous congestion progresses to haemorrhagic infarction.`,
      subsections: [
        {
          title: 'Causes of failure',
          content: `| Category | Examples |
|---|---|
| Technical | Poor anastomosis, back-wall catch, adventitia in lumen, inadequate trimming of damaged vessel |
| Pedicle geometry | Kinking, twisting, tension, pedicle too long and folded |
| External compression | Haematoma, oedema, tight closure, dressings, tracheostomy ties, patient position |
| Recipient factors | Vessel in zone of injury or radiation, atherosclerosis, poor inflow |
| Flap factors | Prolonged ischaemia, inadequate perforator, flap too large for its perfusion zone |
| Patient factors | Hypotension, hypothermia, sepsis, thrombophilia, sickle cell crisis, smoking |

Venous thrombosis is more common than arterial thrombosis in most series. Arterial problems tend to present in the first few hours, often from technical error, whereas venous problems may present slightly later.`
        },
        {
          title: 'Salvage algorithm',
          content: `1. Recognise compromise clinically and confirm with Doppler; do not delay for further tests.
2. At the bedside, release tight sutures, remove compressive dressings, check the head or limb position and look for haematoma.
3. If the flap does not improve within minutes, return to theatre immediately; inform anaesthesia and theatre staff as an emergency.
4. Open the wound, evacuate any haematoma and inspect the pedicle for kinks, twists and compression.
5. Inspect each anastomosis; if thrombosed, take it down, remove the clot and examine the intima.
6. Perform thrombectomy with a Fogarty catheter where vessel size permits, or by milking and flushing with heparinised saline.
7. Resect damaged vessel and redo the anastomosis, using a vein graft or a new recipient vessel if needed.
8. Consider intra-arterial thrombolysis for persistent thrombus in the flap microcirculation, flushing the venous effluent out before restoring venous continuity.
9. Consider systemic heparin after salvage, balancing the risk of bleeding.
10. Re-evaluate perfusion before closing, and monitor even more closely afterwards.`
        },
        {
          title: 'Thrombolysis, leeches and adjuncts',
          content: `Thrombolytic agents such as alteplase (tissue plasminogen activator), streptokinase and urokinase have been used intra-arterially in flap salvage, isolating the flap circulation so that the drug is delivered to the flap and drained from the divided vein. Doses and regimens vary widely and are not standardised; local protocols and haematology advice should be followed.

**Medicinal leeches** (Hirudo medicinalis) are used for venous congestion when no vein can be anastomosed, for example in distal digital replantation, or as an adjunct after salvage. Hirudin in their saliva is a potent thrombin inhibitor, and bleeding from the bite continues for several hours. Leeches remove congested blood but do not restore venous drainage; they are a bridge while venous channels regenerate, typically over 5–7 days. Two important risks are blood loss requiring transfusion and infection with **Aeromonas hydrophila**, a gut symbiont of the leech, which requires antibiotic prophylaxis, commonly with ciprofloxacin or trimethoprim–sulfamethoxazole while leeches are in use. Ciprofloxacin-resistant Aeromonas strains have been reported, so local microbiology advice is worth seeking. Leeches are rarely available in Nigeria; the alternative is chemical leeching, in which the nail plate or skin is excised and bleeding encouraged with heparin-soaked swabs.`
        },
        {
          title: 'When salvage fails',
          content: `Total flap loss requires debridement of necrotic tissue, wound control with dressings or negative pressure therapy, and planning for a second reconstruction once the patient is stable and the cause of failure is understood. A second free flap has a reasonable success rate in experienced hands, particularly when the cause was technical, but recipient vessels may now be compromised, so imaging and a vein graft or new recipient site may be needed. Partial flap loss is managed by debridement and secondary healing, a skin graft or a local flap. Every failure should be discussed at a morbidity and mortality meeting with an honest analysis of the cause.`
        }
      ]
    },
    {
      title: 'Peripheral Nerve Injury and Microsurgical Repair',
      content: `Nerve repair was one of the first applications of the operating microscope, and its principles are tested in every Part II examination. The outcome of nerve repair depends more on the patient, the level and type of injury and the timing than on the suture technique, but poor technique can ruin an otherwise favourable repair.`,
      subsections: [
        {
          title: 'Nerve anatomy',
          content: `Each axon is surrounded by **endoneurium**. Groups of axons form **fascicles** surrounded by **perineurium**, the blood–nerve barrier and the main tensile layer. Fascicles are bound into the nerve by the **epineurium**, which has an internal (interfascicular) and external component. Fascicles divide and recombine along the length of the nerve (the plexiform arrangement), so fascicular patterns at two levels do not match exactly, which complicates fascicular repair after gap resection. The nerve has an intrinsic longitudinal blood supply from vasa nervorum that tolerates mobilisation over moderate distances.`
        },
        {
          title: 'Classification of nerve injury',
          content: `| Sunderland degree | Seddon class | Structure injured | Tinel sign advances | Recovery | Surgery |
|---|---|---|---|---|---|
| First | Neurapraxia | Myelin only; conduction block | No | Complete, days to about 12 weeks | No |
| Second | Axonotmesis | Axon; endoneurium intact | Yes, about 1 mm/day | Complete | No |
| Third | Axonotmesis | Axon and endoneurium | Yes | Incomplete, variable | Sometimes |
| Fourth | Axonotmesis | Axon, endoneurium, perineurium; neuroma in continuity | No | Poor | Yes, excision and repair or graft |
| Fifth | Neurotmesis | Complete transection | No | None without surgery | Yes |
| Sixth (Mackinnon) | Mixed | Mixture of degrees along the nerve | Variable | Variable | Tailored |

After injury, the distal axon undergoes **Wallerian degeneration**, Schwann cells form bands of Büngner that guide regenerating axons, and the proximal axon sprouts. Regeneration proceeds at about 1 mm per day (often quoted as about an inch a month). Motor end plates degenerate progressively after denervation, and muscle reinnervation becomes unlikely after about 12–18 months, so time to reinnervation is critical in proximal injuries.`
        },
        {
          title: 'Principles and techniques of repair',
          content: `- **Primary repair** within the first days is preferred for clean sharp injuries, when ends are easily identified and fascicular alignment is best judged
- **Delayed primary repair** within about 1–3 weeks suits contaminated wounds, after the extent of injury becomes clear
- **Secondary repair** is for late presentation, crush or avulsion; the ends are resected back to healthy pouting fascicles

Techniques:

| Technique | Description | Indication |
|---|---|---|
| Epineurial repair | Sutures in external epineurium only, aligning surface vessels and fascicles | Most digital and small mixed nerves; the standard |
| Group fascicular repair | Sutures in perineurium of matched fascicle groups | Larger nerves with identifiable motor and sensory groups, such as ulnar nerve at the wrist |
| Fascicular repair | Individual fascicles sutured | Rarely used; more trauma and scarring |
| Fibrin glue coaptation | Glue alone or with a few sutures | Adjunct; reduces suture trauma |

Repair must be tension free. Small gaps can be closed by limited mobilisation and joint positioning, but extreme joint flexion to achieve coaptation is unacceptable. Sutures of 8-0 to 10-0 nylon are used; digital nerves typically need two to four epineurial sutures.`
        },
        {
          title: 'Bridging nerve gaps',
          content: `- **Autologous nerve graft**: the reference standard; the sural nerve provides up to about 30–40 cm, with the medial and lateral antebrachial cutaneous nerves and posterior interosseous nerve terminal branch as alternatives. Cable grafts are used for larger nerves. Grafts are reversed so that axons are not lost into branches
- **Nerve conduits**: hollow tubes of collagen, polyglycolic acid or vein; best results are in short sensory gaps, and they are generally accepted only up to about 3 cm in small-diameter sensory nerves such as digital nerves; inferior for larger gaps and motor nerves
- **Processed nerve allografts**: decellularised human nerve; results approach autograft for short to intermediate sensory gaps; costly and not widely available in West Africa
- **Nerve transfers**: an expendable donor nerve near the target muscle is coapted to the distal stump, as in the Oberlin transfer (ulnar fascicle to the biceps branch) for upper trunk brachial plexus injury; this shortens regeneration distance
- **End-to-side neurorrhaphy**: selected sensory and supercharged motor reconstructions`
        },
        {
          title: 'Factors affecting outcome',
          content: `| Favourable | Unfavourable |
|---|---|
| Young age, especially children | Older age |
| Distal injury | Proximal injury |
| Pure motor or pure sensory nerve | Mixed nerve with mismatch risk |
| Sharp, clean laceration | Crush, avulsion, gunshot, burn |
| Early repair | Delay beyond months |
| Short gap, tension-free repair | Long gap, graft required |
| Good vascular bed and soft tissue | Scar, infection, irradiated bed |
| Compliance with therapy and sensory re-education | Poor rehabilitation |

The British Medical Research Council (MRC) grading is used to report motor (M0–M5) and sensory (S0–S4) recovery.`
        }
      ]
    },
    {
      title: 'Replantation and Revascularisation',
      content: `Replantation restores an amputated part by bony fixation and repair of tendons, vessels and nerves. It is justified only if the restored part will function better than an amputation stump, and if the patient can withstand the surgery and rehabilitation. Survival of the part is not the same as success; a stiff, insensate, painful replanted finger can be worse than a well-fashioned stump.`,
      subsections: [
        {
          title: 'Indications and contraindications',
          content: `| Strong indications | Relative contraindications | Absolute or strong contraindications |
|---|---|---|
| Thumb at any level | Single finger amputation proximal to the FDS insertion (zone II) in an adult | Life-threatening associated injuries |
| Multiple digits | Severe crush or avulsion of the part | Severe medical illness precluding long surgery |
| Partial hand (transmetacarpal) | Prolonged warm ischaemia | Multiple-level injury of the part |
| Wrist and forearm | Elderly patient with poor vessels | Severely mangled or contaminated part |
| Any part in a child | Previous injury or disease of the part | Uncontrolled psychiatric illness with self-harm |
| Single digit distal to the FDS insertion (zone I) | Heavy smoking | |

Ring avulsion injuries are classified by the Urbaniak classification, from class I with adequate circulation, through class II with inadequate circulation needing vessel repair, to class III with complete degloving or amputation, where replantation is often not advised in adults because results are poor. Kay and colleagues later modified the scheme to separate arterial from venous insufficiency and bony injury.`
        },
        {
          title: 'Level of digital amputation',
          content: `| Classification | Level | Practical meaning |
|---|---|---|
| Tamai zone I | Distal to the nail base | Very small vessels; often artery-only replant with external bleeding for outflow |
| Tamai zone II | Between the DIP joint and nail base | Central artery and small dorsal or volar veins usually repairable |
| Flexor zone I (distal to FDS insertion) | Beyond the FDS insertion | Good function after replantation; strong indication |
| Flexor zone II (proximal to FDS insertion) | Between the A1 pulley and FDS insertion | Stiffness common; single-digit replant in adults is debated |

Distal replantation is technically demanding because veins may be absent or under 0.5 mm, but it restores length, nail and appearance, which matter greatly to many patients. Where no vein can be repaired, controlled external bleeding (leeches, or nail plate removal with heparin-soaked swabs) is used until venous channels regenerate.`
        },
        {
          title: 'Ischaemia tolerance and care of the part',
          content: `| Part | Warm ischaemia tolerance | Cold ischaemia tolerance |
|---|---|---|
| Digit (little muscle) | About 12 hours | About 24 hours, longer reported |
| Hand or limb proximal to wrist (contains muscle) | About 6 hours | About 12 hours |

These figures are guides, not absolute limits. The amputated part should be wrapped in gauze moistened with normal saline, placed in a sealed plastic bag, and the bag placed on a mixture of ice and water. The part must never be in direct contact with ice or immersed in water, which cause frostbite and maceration. Primary health workers in Nigeria should be taught this simple message, because many parts arrive dry, frozen or immersed.`
        },
        {
          title: 'Sequence of digital replantation',
          content: `1. Identify and tag the structures on the part and the stump under magnification, ideally while the patient is being prepared, to shorten ischaemia time.
2. Debride and shorten bone to allow tension-free repair of vessels and nerves.
3. Fix bone (K-wires, intraosseous wires or plates).
4. Repair extensor tendons.
5. Repair flexor tendons.
6. Anastomose arteries; at least one, ideally both digital arteries.
7. Repair nerves.
8. Anastomose veins; ideally two dorsal veins for each artery repaired.
9. Close skin loosely, with skin grafts if needed.

Many surgeons repair the arteries before the veins to shorten ischaemia time and to identify bleeding veins; others repair veins first to reduce blood loss. In major limb replantation, the order changes: rapid temporary shunting of artery and vein restores perfusion before bony fixation, and **fasciotomy** is mandatory to prevent compartment syndrome from reperfusion oedema.`
        },
        {
          title: 'Complications of replantation',
          content: `- Arterial or venous thrombosis, the main cause of early loss; venous congestion is common in distal replants, managed with leeches or chemical leeching
- Haemorrhage requiring transfusion, especially with heparin or leeches
- Infection and osteomyelitis
- Reperfusion injury and myoglobinuria with acute kidney injury after major limb replantation
- Cold intolerance, stiffness, tendon adhesions, malunion and non-union
- Poor sensory recovery and neuroma pain
- Psychological distress

Survival rates of digital replantation in experienced centres commonly exceed 80%, but they are lower for crush and avulsion injuries.`
        }
      ]
    },
    {
      title: 'Special Groups',
      content: `Microsurgical principles are constant, but certain patient groups change the risks, the technique and the expected outcome.`,
      subsections: [
        {
          title: 'Children',
          content: `Vessels in children are small but healthy, free of atherosclerosis and spasm-prone. Free flap success rates in children are comparable to adults in experienced hands. Regeneration after nerve repair is faster and more complete, and children adapt their cortical representation better. Replantation is indicated for almost any amputated part in a child because of the excellent functional potential. Considerations include growth (avoid crossing physes with fixation where possible, and consider growth when choosing bone flaps), blood loss relative to small circulating volume, temperature control and the need for immobilisation in casts and splints because children cannot cooperate with restrictions.`
        },
        {
          title: 'Older adults',
          content: `Older patients have more comorbidity, atherosclerotic vessels and reduced physiological reserve. Free flap success is not markedly worse in carefully selected elderly patients, but medical complications such as cardiac events, pneumonia and delirium are more common. Thorough preoperative assessment, shorter operative times with two teams, careful fluid management and early mobilisation reduce risk. Atherosclerotic arteries may need end-to-side anastomosis or meticulous suture placement from inside to outside to tack down plaque.`
        },
        {
          title: 'Pregnancy',
          content: `Elective free flap surgery should be deferred until after delivery. Emergency microsurgery for trauma or replantation may be needed; the priorities are maternal resuscitation, left lateral tilt after mid-pregnancy to avoid aortocaval compression, foetal monitoring as appropriate to gestation, and involvement of obstetrics. Pregnancy is a hypercoagulable state, and thromboprophylaxis with low molecular weight heparin is appropriate. Warfarin is avoided because it crosses the placenta.`
        },
        {
          title: 'Sickle cell disease and haemoglobinopathies',
          content: `Sickle cell disease is common in Nigeria and must be identified before microsurgery. Hypoxia, acidosis, cold and dehydration trigger sickling and microvascular occlusion, which threaten both the patient and the flap. Microsurgery has been performed successfully in patients with sickle cell disease when the following measures are taken in conjunction with a haematologist: preoperative transfusion to reduce the proportion of haemoglobin S (approaches vary between simple and exchange transfusion), avoidance of tourniquets or very limited use, generous hydration, warmth, oxygenation and analgesia. The genotype should be checked in every Nigerian patient before elective free tissue transfer.`
        },
        {
          title: 'Diabetes and peripheral vascular disease',
          content: `Diabetic foot reconstruction with free flaps can save limbs, but only if inflow is confirmed by imaging and revascularisation is performed when needed. Glycaemic control reduces infection. Vessels are often calcified, requiring careful needle passage and sometimes end-to-side anastomosis to the dorsalis pedis or posterior tibial artery. The diabetic foot is common in West African practice and is an area where microsurgery can add value when vascular and orthopaedic colleagues are involved.`
        }
      ]
    },
    {
      title: 'Microsurgery in Resource-Limited Settings',
      content: `Microsurgery is not impossible in a low-resource setting; it is a matter of adapting the system without compromising patient safety. Several Nigerian and West African centres perform free flap surgery and replantation, though access to equipment, theatre time and trained staff remains uneven. There are no reliable national figures for free flap volume or outcomes in Nigeria, and residents should not quote invented statistics.`,
      subsections: [
        {
          title: 'Common constraints',
          content: `- Few operating microscopes, sometimes shared between specialties, and limited maintenance support
- Interrupted supply of microsutures, couplers and disposable instruments
- Limited intensive care and high-dependency beds, making hourly flap monitoring difficult on a general ward
- Delayed presentation after trauma, often days after injury, with established infection
- Out-of-pocket payment, so long hospital stays and repeat operations are financially devastating
- Limited blood bank supply
- Few trained microsurgeons and limited structured laboratory training`
        },
        {
          title: 'Practical adaptations',
          content: `- Establish a microsurgery skills laboratory with a low-cost microscope or high-power loupes and chicken models; regular practice sessions maintain skills
- Build a dedicated team: a small group of nurses trained in flap monitoring, a monitoring chart at the bedside and a clear escalation pathway with phone numbers
- Use the handheld Doppler and clinical signs, supplemented by pinprick bleeding and flap glucose, where implantable monitors are unavailable
- Prefer reliable flaps with long pedicles and robust anatomy, such as the ALT, radial forearm and latissimus dorsi flaps
- Use two teams to shorten operating time
- Choose pedicled and local flaps when they give comparable results; free flaps are a tool, not an ambition
- Educate patients and primary care workers on care of amputated parts and early referral
- Use telemedicine and photographs to discuss flap concerns with senior colleagues out of hours
- Audit every free flap and replantation; local data drive improvement and support requests for equipment`
        },
        {
          title: 'Ethics and consent',
          content: `Consent must include the probability of failure, the possibility of a return to theatre, donor site morbidity, the length of hospital stay and the costs. Patients should know the alternatives, including local flaps and amputation. A surgeon must not undertake a procedure beyond the capacity of the unit simply because it is technically possible; the system must be able to monitor the flap and return the patient to theatre at night if needed.`
        }
      ]
    },
    {
      title: 'Outcomes, Prognosis and Quality',
      content: `Free flap success rates of about 95–99% are reported by high-volume units, with re-exploration rates commonly in the range of 5–10% and salvage of a majority of compromised flaps when re-exploration is prompt. Khouri and colleagues, in a large prospective international multicentre study of nearly 500 free flaps, reported an overall failure rate of about 4%. Vein grafting was among the factors associated with failure, and of the many antithrombotic regimens in use, only postoperative subcutaneous heparin appeared to be associated with fewer thromboses; this observational finding has not been confirmed by strong trial evidence.`,
      subsections: [
        {
          title: 'Predictors of success and failure',
          content: `| Factor | Effect |
|---|---|
| Surgeon experience | Lower failure rates with experience and case volume |
| Recipient vessel quality | Irradiated, traumatised or atherosclerotic vessels increase failure |
| Vein grafts | Associated with higher failure rates, often as markers of difficult cases |
| Timing of re-exploration | Early return increases salvage |
| Trauma and lower limb sites | Higher failure than head and neck or breast in many series |
| Patient factors | Smoking, hypercoagulable states, sickle cell disease and malnutrition increase complications |`
        },
        {
          title: 'Functional outcomes',
          content: `Success should be measured by function and quality of life, not by flap survival alone. Patient-reported outcome measures such as the BREAST-Q in breast reconstruction, the University of Washington quality of life questionnaire in head and neck reconstruction and the DASH score in upper limb surgery provide meaningful outcome data. For replantation, return to work, range of motion, two-point discrimination, cold intolerance and patient satisfaction matter. A replanted thumb with protective sensation and some motion usually outperforms any stump.`
        },
        {
          title: 'Audit and continuous improvement',
          content: `Every unit performing microsurgery should keep a prospective register of cases, flap type, recipient vessels, ischaemia time, complications, re-explorations, outcomes and causes of failure. Regular review helps identify patterns, for example a run of venous failures linked to a particular recipient vein or positioning problem. Audit also provides evidence for investment in equipment and training, which is vital in public hospitals in West Africa.`
        }
      ]
    }
  ],
  keyPoints: [
    'Microsurgery uses magnification, fine instruments and 8-0 to 12-0 sutures to repair vessels and nerves of about 0.3–4 mm',
    'Structured laboratory training on chicken and rat models must precede clinical anastomosis',
    'Venous thrombosis is the commonest cause of free flap failure; most thromboses occur within the first 24 hours',
    'The anastomosis must have intima-to-intima apposition, no adventitia in the lumen, no back-wall catch, no tension and no twist',
    'Trim the vessel until healthy and dissect outside the zone of injury or radiation; use a vein graft rather than accept tension',
    'End-to-side anastomosis is used for size mismatch over about 2:1 and to preserve the only artery to a limb',
    'Flap perfusion depends on systemic haemodynamics: keep the patient warm, well filled and normotensive, with a haematocrit of about 30–35%',
    'Routine systemic antithrombotic regimens lack strong evidence; dextran is largely abandoned and haematoma is itself a cause of failure',
    'Venous congestion: dusky, tense, brisk refill, rapid dark bleeding; arterial insufficiency: pale, cool, flat, no bleeding',
    'Flap compromise demands immediate return to theatre; salvage rates fall with every hour of delay',
    'Leech therapy needs Aeromonas hydrophila prophylaxis and monitoring of haemoglobin',
    'Sunderland grades nerve injury from first to fifth degree; fourth and fifth degree injuries need surgery',
    'Nerve repair must be tension free; autologous nerve graft remains the standard for significant gaps',
    'Thumb, multiple digits, hand, wrist and any part in a child are strong indications for replantation',
    'Check sickle cell genotype before elective microsurgery in Nigerian patients'
  ],
  examTips: [
    'When asked why a flap fails, structure your answer as surgeon, flap, recipient and patient factors, then technical versus non-technical causes',
    'Always describe how to distinguish arterial from venous compromise using a comparison table, and state that the next step is return to theatre',
    'In a replantation question, list indications and contraindications, the care of the amputated part, ischaemia times and the sequence of repair',
    'For nerve injury, combine Seddon and Sunderland in one table and mention Tinel sign progression and the 1 mm per day regeneration rate',
    'Mention the zone of injury and Godina’s 72-hour principle when discussing lower limb free flaps',
    'In viva questions on anticoagulation, say clearly that evidence is weak and practice varies, rather than reciting a single regimen as fact',
    'Relate your answer to local practice: delayed presentation, sickle cell disease, limited monitoring and training adaptations score marks'
  ],
  clinicalPearls: [
    'If an artery pulsates but the flap does not fill, the anastomosis or pedicle is blocked; pulsation alone never proves patency',
    'A pedicle that looks perfect with the head turned in theatre may kink when the patient lies in the ward position; check the lie in the final position',
    'Resistant vasospasm is a technical problem until proven otherwise; look for an intimal flap or thrombus',
    'In darkly pigmented skin, rely on capillary refill, turgor and pinprick bleeding rather than colour alone',
    'A sluggish dribble from a cut recipient artery means poor inflow; find a better recipient rather than hope',
    'Release a tight suture or dressing at the bedside first, but never let bedside measures delay a return to theatre',
    'Tag the structures of an amputated part under the microscope while the patient is being anaesthetised to save ischaemia time',
    'A fourth-degree nerve injury with a neuroma in continuity will not recover on its own; Tinel sign that does not advance is the clue'
  ],
  commonMistakes: [
    'Performing the anastomosis within the zone of injury to avoid a vein graft, leading to thrombosis',
    'Waiting for a morning review when a flap looks congested at night; delay turns a salvageable flap into a lost one',
    'Twisting the pedicle during transfer because its orientation was not marked before division',
    'Relying on a handheld Doppler arterial signal to exclude venous thrombosis',
    'Using extreme joint flexion to achieve a nerve repair rather than grafting the gap',
    'Placing the amputated part directly on ice or immersing it in water',
    'Omitting fasciotomy after major limb replantation or prolonged limb ischaemia',
    'Starting leech therapy without antibiotic prophylaxis or haemoglobin monitoring'
  ],
  references: [
    'Wei FC, Mardini S, eds. Flaps and Reconstructive Surgery. 2nd ed. Philadelphia: Elsevier; 2017.',
    'Neligan PC, ed. Plastic Surgery. 4th ed. 6 vols. London: Elsevier; 2018.',
    'Chung KC, ed. Grabb and Smith’s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.',
    'Wolfe SW, Pederson WC, Kozin SH, Cohen MS, eds. Green’s Operative Hand Surgery. 8th ed. Philadelphia: Elsevier; 2022.',
    'Acland RD. Practice Manual for Microvascular Surgery. 2nd ed. St Louis: Mosby; 1989.',
    'Seddon HJ. Three types of nerve injury. Brain. 1943;66(4):237–288.',
    'Sunderland S. A classification of peripheral nerve injuries producing loss of function. Brain. 1951;74(4):491–516.',
    'Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292.',
    'Khouri RK, Cooley BC, Kunselman AR, et al. A prospective study of microvascular free-flap surgery and outcome. Plast Reconstr Surg. 1998;102(3):711–721.',
    'Chen KT, Mardini S, Chuang DC, et al. Timing of presentation of the first signs of vascular compromise dictates the salvage outcome of free flap transfers. Plast Reconstr Surg. 2007;120(1):187–195.',
    'Komatsu S, Tamai S. Successful replantation of a completely cut-off thumb. Plast Reconstr Surg. 1968;42(4):374–377.',
    'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. London: BOA; 2017.',
    'National Institute for Health and Care Excellence. Fractures (complex): assessment and management. NICE guideline NG37. London: NICE; 2016.',
    'Koshima I, Soeda S. Inferior epigastric artery skin flaps without rectus abdominis muscle. Br J Plast Surg. 1989;42(6):645–648.',
    'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.'
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 45-year-old man has an anterolateral thigh free flap to the anterior leg after an open tibial fracture. Six hours after surgery the skin paddle is purple, tense and swollen, capillary refill is under one second, and pinprick produces rapid dark blood. The handheld Doppler arterial signal is present. What is the most appropriate next step?',
      options: [
        'Apply medicinal leeches and review in two hours',
        'Release any tight sutures and dressings and arrange immediate return to theatre for exploration',
        'Start a therapeutic heparin infusion and continue hourly observation',
        'Elevate the limb further and reassure the nurses because the arterial signal is present',
        'Order a duplex ultrasound scan of the pedicle in the morning'
      ],
      correctAnswer: 1,
      explanation: 'These are classic signs of venous congestion, usually from venous thrombosis, kinking or haematoma. Bedside release of compression is reasonable, but the definitive step is immediate exploration because salvage falls with delay. A preserved arterial Doppler signal does not exclude venous thrombosis. Leeches are a bridge when no vein can be repaired, not first-line treatment for a thrombosed anastomosis. Heparin alone or delayed imaging wastes the salvage window.'
    },
    {
      id: 'q2',
      question: 'A resident is planning an anastomosis between a 1.2 mm flap artery and a 3 mm recipient artery that is the only remaining patent artery to the foot. Which technique is most appropriate?',
      options: [
        'End-to-end anastomosis after dilating the smaller vessel',
        'Sleeve anastomosis of the flap artery into the recipient',
        'End-to-end anastomosis using a coupler sized to the recipient',
        'End-to-side anastomosis of the flap artery to the recipient artery',
        'Ligation of the recipient and an interposition vein graft'
      ],
      correctAnswer: 3,
      explanation: 'End-to-side anastomosis manages a size mismatch greater than about 2:1 and preserves distal flow in the only artery to the foot. End-to-end anastomosis would require dividing the sole artery, risking limb ischaemia, and dilation cannot overcome such a large mismatch. Couplers are poorly suited to thick-walled arteries and still require division. A sleeve technique does not address preservation of flow, and ligating the recipient is unacceptable.'
    },
    {
      id: 'q3',
      question: 'A 30-year-old carpenter presents 3 hours after a clean saw amputation of the thumb at the level of the proximal phalanx. He is otherwise well. The part was wrapped in saline-moistened gauze in a bag on ice. What is the best management?',
      options: [
        'Replantation of the thumb',
        'Terminalisation with primary closure',
        'Delayed toe-to-thumb transfer after stump healing',
        'Composite graft of the thumb without vessel repair',
        'Groin flap cover of the stump'
      ],
      correctAnswer: 0,
      explanation: 'The thumb is a strong indication for replantation at any level because it contributes about 40% of hand function. The injury is clean, ischaemia time is short and the part was correctly preserved. Terminalisation loses length and opposition. Toe-to-thumb transfer is a secondary reconstruction when replantation is impossible or fails. Composite grafting is used only for very distal small parts, and groin flap cover addresses a stump that need not exist.'
    },
    {
      id: 'q4',
      question: 'Thirty minutes after completing an arterial anastomosis, the vessel distal to the suture line pulsates vigorously but the flap is pale and its edges do not bleed. What is the most likely explanation?',
      options: [
        'Normal reactive vasospasm that needs no action',
        'Venous thrombosis of the flap vein',
        'Excess systemic heparin causing poor clotting',
        'Low haematocrit reducing oxygen delivery',
        'Obstruction downstream in the pedicle or flap, with the artery pulsating against a block'
      ],
      correctAnswer: 4,
      explanation: 'Pulsation alone does not prove patency: an artery that pulsates but does not fill the flap is pulsating against an obstruction, such as thrombus, an intimal flap, a back-wall catch or a kink. The anastomosis and pedicle should be inspected and the fault corrected. Venous thrombosis produces congestion with dark bleeding, not a pale flap. Vasospasm causes a narrow, non-pulsatile vessel. Heparin would increase bleeding from the edges, and a moderately low haematocrit improves flow rather than abolishing it.'
    },
    {
      id: 'q5',
      question: 'A patient sustained a stab wound to the forearm. Four months later there is a firm tender swelling over the ulnar nerve, a Tinel sign at the same site that has not advanced, and no recovery of intrinsic muscle function. Which Sunderland degree of injury is most likely?',
      options: [
        'First degree',
        'Second degree',
        'Fourth degree',
        'Third degree with full recovery expected',
        'Neurapraxia with delayed recovery'
      ],
      correctAnswer: 2,
      explanation: 'A neuroma in continuity with a static Tinel sign and no recovery after four months indicates a fourth-degree injury, in which axon, endoneurium and perineurium are disrupted but epineurium holds the nerve in continuity. It needs excision and repair or grafting. First-degree injury and neurapraxia recover without a neuroma. Second-degree injury shows an advancing Tinel sign. Third-degree injury may recover partially but usually shows some advancement.'
    },
    {
      id: 'q6',
      question: 'A digital nerve is cleanly divided in zone II of the finger. After minimal mobilisation the ends come together without tension. Which repair is most appropriate?',
      options: [
        'Epineurial repair with 9-0 or 10-0 nylon under magnification',
        'Individual fascicular repair of each fascicle',
        'Sural nerve cable graft',
        'Collagen conduit across the injury site',
        'Leave unrepaired and observe for recovery'
      ],
      correctAnswer: 0,
      explanation: 'A clean digital nerve laceration with a tension-free coaptation is best managed by epineurial repair with fine nylon under magnification. Individual fascicular repair adds trauma without proven benefit in small nerves. A graft or conduit is reserved for a gap that cannot be closed without tension. Leaving a transected nerve unrepaired leaves the patient with permanent sensory loss and risks a painful neuroma.'
    },
    {
      id: 'q7',
      question: 'A 25-year-old woman with homozygous sickle cell disease (HbSS) needs a free latissimus dorsi flap for a chronic leg ulcer. Which perioperative measure is most important to reduce sickling-related failure?',
      options: [
        'Routine dextran 40 infusion during and after surgery',
        'Prolonged tourniquet use to provide a bloodless field',
        'Preoperative transfusion planned with a haematologist, with warmth, hydration and oxygenation',
        'Avoiding all intravenous fluids to prevent flap oedema',
        'Deliberate hypothermia to protect the flap during ischaemia'
      ],
      correctAnswer: 2,
      explanation: 'Sickling is provoked by hypoxia, acidosis, cold and dehydration. Haematology-guided transfusion to lower HbS, with warmth, hydration and oxygenation, reduces the risk. Tourniquets cause local stasis and hypoxia and are avoided or limited. Dextran has no proven benefit and causes systemic complications. Withholding fluids causes dehydration and sickling, and hypothermia causes vasoconstriction, higher viscosity and sickling, endangering both patient and flap.'
    },
    {
      id: 'q8',
      question: 'Leech therapy is started for venous congestion of a replanted fingertip. Which pathogen should antibiotic prophylaxis cover?',
      options: [
        'Pseudomonas aeruginosa',
        'Pasteurella multocida',
        'Eikenella corrodens',
        'Clostridium perfringens',
        'Aeromonas hydrophila'
      ],
      correctAnswer: 4,
      explanation: 'Aeromonas hydrophila is a gut symbiont of Hirudo medicinalis and causes wound infection and flap loss after leech therapy, so prophylaxis such as ciprofloxacin or trimethoprim–sulfamethoxazole is given. Pasteurella is associated with cat and dog bites, and Eikenella with human bites. Pseudomonas and Clostridium are important wound pathogens but are not the characteristic organisms transmitted by medicinal leeches.'
    },
    {
      id: 'q9',
      question: 'A man presents 5 days after an open tibial fracture with an exposed plate and contaminated wound. The posterior tibial artery near the wound is thrombosed on exploration. For a free flap, which recipient strategy is best?',
      options: [
        'Anastomose to the thrombosed artery after thrombectomy at the wound edge',
        'Dissect proximally outside the zone of injury and use healthy vessels, with a vein graft if necessary',
        'Use the superficial veins of the wound edge for arterial inflow',
        'Abandon free flap reconstruction in favour of amputation',
        'Perform the anastomosis to the nearest small muscular branch in the wound'
      ],
      correctAnswer: 1,
      explanation: 'Vessels in the zone of injury are often intimally damaged, inflamed and thrombosed. The safe strategy is proximal dissection to healthy vessels, using a vein graft if needed to reach them. Thrombectomy of an injured vessel at the wound leaves damaged intima that rethromboses. Veins cannot provide arterial inflow, and small muscular branches in the wound share the same injury. Amputation is premature when healthy recipients exist.'
    },
    {
      id: 'q10',
      question: 'During a free flap, the recipient artery goes into persistent spasm despite topical lidocaine, warm saline and twenty minutes of waiting. What is the most appropriate next step?',
      options: [
        'Increase the topical vasodilator concentration and wait another hour',
        'Give a vasopressor bolus to raise blood pressure',
        'Complete the anastomosis and rely on flow to relieve the spasm',
        'Inspect the vessel for intimal damage or thrombus and resect back to healthy vessel if found',
        'Apply a tight clamp to stop flow while the spasm settles'
      ],
      correctAnswer: 3,
      explanation: 'Spasm that persists despite warmth, topical vasodilator and time suggests a technical or mechanical problem such as intimal injury or thrombus, which must be sought and resected. Waiting an hour wastes ischaemia time. A vasopressor may support systemic pressure but does not treat local injury. Anastomosing onto a damaged, spastic segment invites thrombosis, and tight clamps further injure the intima.'
    },
    {
      id: 'q11',
      question: 'Which feature of a microvascular anastomosis is the most potent stimulus for thrombosis?',
      options: [
        'Use of 10-0 nylon in a 1 mm artery',
        'Slightly unequal suture spacing',
        'Adventitia drawn into the lumen at the suture line',
        'An anastomosis completed in under 20 minutes',
        'Irrigation with heparinised saline'
      ],
      correctAnswer: 2,
      explanation: 'Adventitia in the lumen exposes collagen and tissue factor directly to blood, strongly activating platelets and coagulation, which is why the adventitia is stripped before suturing. 10-0 nylon is appropriate for a 1 mm artery. Slight unequal spacing may cause minor leakage but is less thrombogenic. A quick, well-executed anastomosis is desirable, and heparinised saline irrigation helps prevent rather than cause thrombosis.'
    },
    {
      id: 'q12',
      question: 'A patient is 18 hours after a radial forearm flap to the floor of mouth. The flap is pale, cool and flat, with no bleeding on pinprick and no Doppler signal. What is the most likely problem?',
      options: [
        'Arterial insufficiency',
        'Venous congestion',
        'Normal postoperative appearance of a radial forearm flap',
        'Haematoma causing venous outflow obstruction',
        'Lymphatic congestion'
      ],
      correctAnswer: 0,
      explanation: 'A pale, cool, flat flap with no bleeding and no Doppler signal indicates arterial insufficiency, requiring immediate exploration. Venous congestion, including that from haematoma, produces a dusky, tense, swollen flap with brisk refill and dark bleeding. A healthy flap is pink, warm and bleeds bright blood after a short delay. Lymphatic congestion causes mild oedema but does not abolish perfusion or the Doppler signal.'
    },
    {
      id: 'q13',
      question: 'An amputated hand arrives with the patient 2 hours after a clean sharp injury at the wrist. After replantation with bone fixation and vessel repair, which additional procedure is essential?',
      options: [
        'Immediate tendon transfers',
        'Primary nerve grafting of all nerves',
        'Routine amputation of the little finger to reduce muscle mass',
        'Fasciotomy of the forearm and hand compartments',
        'Prophylactic carpal tunnel steroid injection'
      ],
      correctAnswer: 3,
      explanation: 'Replantation of a part containing muscle carries a high risk of reperfusion oedema and compartment syndrome, so fasciotomy is routinely performed. Clean sharp nerve injuries should be repaired primarily rather than grafted when ends meet. Tendon transfers are secondary procedures for unrecovered function. Sacrificing digits and steroid injection have no role and do not prevent compartment syndrome.'
    },
    {
      id: 'q14',
      question: 'A median nerve injury at the wrist leaves a 6 cm gap after resection of the neuroma. Which reconstruction is most appropriate?',
      options: [
        'Hollow collagen conduit',
        'Autologous sural nerve cable graft',
        'Direct repair with wrist held in full flexion',
        'Vein conduit filled with muscle',
        'End-to-side repair to the ulnar nerve'
      ],
      correctAnswer: 1,
      explanation: 'A 6 cm gap in a mixed nerve is best bridged with autologous nerve graft, typically sural nerve cables, the reference standard. Conduits perform acceptably only for short sensory gaps of up to about 3 cm. Extreme wrist flexion produces tension and poor results. Muscle-filled vein conduits are experimental for such gaps, and end-to-side repair is not a standard reconstruction for the median nerve at this level.'
    },
    {
      id: 'q15',
      question: 'A patient with a free flap to the neck has a tracheostomy. On the first postoperative night the flap becomes congested. Which cause should be checked first at the bedside?',
      options: [
        'The haematocrit on the morning blood count',
        'The serum potassium level',
        'The setting of the oxygen humidifier',
        'The type of drain used',
        'Tight tracheostomy ties compressing the jugular venous drainage'
      ],
      correctAnswer: 4,
      explanation: 'Circumferential tracheostomy ties can compress the internal and external jugular veins and the venous anastomosis, causing congestion. They should be released immediately and the tube secured by sutures. Haematocrit, potassium and humidification are irrelevant to sudden congestion. Drain type matters less than drain position; checking these first delays relief of a correctable external compression, followed by return to theatre if congestion persists.'
    },
    {
      id: 'q16',
      question: 'A unit is reviewing its anticoagulation protocol for routine free flaps. Which statement best reflects the current evidence?',
      options: [
        'Dextran 40 infusion clearly improves flap survival and should be routine',
        'Therapeutic heparin infusion for five days halves flap failure',
        'Aspirin is mandatory and its omission is negligent',
        'No systemic regimen has strong evidence of improving routine flap survival, and practice varies',
        'All anticoagulants, including prophylactic heparin, should be avoided'
      ],
      correctAnswer: 3,
      explanation: 'Reviews and large series show no strong evidence that any systemic antithrombotic regimen improves routine flap survival, and practice varies widely. Dextran carries anaphylactoid, renal and fluid overload risks without proven benefit. Therapeutic heparin increases haematoma, which itself causes failure. Aspirin is optional. Prophylactic low molecular weight heparin is still justified for venous thromboembolism prevention, so avoiding all anticoagulants is wrong.'
    },
    {
      id: 'q17',
      question: 'A 9-year-old girl has a clean amputation of the index finger at the level of the proximal phalanx. Her parents ask whether replantation is worthwhile. What is the best advice?',
      options: [
        'Replantation is contraindicated because single-digit amputations do poorly',
        'Replantation is indicated because almost any amputated part in a child should be considered',
        'Replantation should be delayed until she is older',
        'Terminalisation is preferred because children adapt well to digit loss',
        'A composite graft without vessel repair is the treatment of choice'
      ],
      correctAnswer: 1,
      explanation: 'In children, replantation of almost any part is indicated because nerve recovery, adaptation and functional outcome are superior to those in adults. The relative contraindication of a single finger proximal to the FDS insertion applies to adults. Replantation cannot be delayed because the part does not survive. Terminalisation forgoes a good chance of function, and composite grafting is only for small distal parts.'
    },
    {
      id: 'q18',
      question: 'Which intraoperative physiological target best supports free flap perfusion?',
      options: [
        'Core temperature around 34 °C to reduce metabolic demand',
        'Haematocrit above 45% to maximise oxygen content',
        'Deliberate hypotension throughout to reduce bleeding',
        'Generous crystalloid of more than 10 L to maximise volume',
        'Normothermia, normotension, adequate filling and haematocrit about 30–35%'
      ],
      correctAnswer: 4,
      explanation: 'A free flap is denervated and pressure dependent, so the targets are warmth, normal blood pressure, adequate but not excessive filling, and a haematocrit of about 30–35% to balance viscosity and oxygen carriage. Hypothermia causes vasoconstriction and higher viscosity. A high haematocrit increases viscosity and reduces microcirculatory flow. Deliberate hypotension reduces perfusion, and excessive crystalloid causes flap oedema and has been linked with complications.'
    },
    {
      id: 'q19',
      question: 'A replanted fingertip has a good arterial repair but no suitable vein for anastomosis was found. Twelve hours later it is congested. Leeches are unavailable. What is the most practical alternative?',
      options: [
        'Chemical leeching: remove the nail plate and encourage bleeding with heparin-soaked swabs',
        'Apply a firm compressive dressing to reduce swelling',
        'Elevate the hand and give oral aspirin only',
        'Immediately amputate the fingertip',
        'Apply ice packs to reduce metabolic demand'
      ],
      correctAnswer: 0,
      explanation: 'When no vein can be repaired and leeches are unavailable, controlled external bleeding through nail plate removal or a fish-mouth incision, kept open with heparin-soaked swabs and sometimes subcutaneous heparin, provides outflow until venous channels regenerate. Haemoglobin must be monitored. Compression worsens congestion. Elevation and aspirin alone are insufficient. Amputation is premature, and cold causes vasoconstriction that threatens the arterial repair.'
    },
    {
      id: 'q20',
      question: 'A man has an open fracture of the tibia with exposed bone after a road crash. According to the principle established by Godina and reflected in current standards, when should definitive soft tissue cover ideally be achieved?',
      options: [
        'After complete bone healing',
        'At 4–6 weeks, once granulation tissue is established',
        'Within 72 hours of injury, after radical debridement',
        'Only after negative wound swab cultures',
        'At 2–3 weeks, after the acute inflammatory phase'
      ],
      correctAnswer: 2,
      explanation: 'Godina showed lower flap failure and infection with free flap cover within 72 hours of injury, and current BOAST standards advise definitive cover within 72 hours when it cannot be achieved at the first debridement. Waiting for granulation, cultures or the end of inflammation increases infection and makes vessels in the zone of injury more friable. Waiting for bone healing over exposed bone is untenable.'
    },
    {
      id: 'q21',
      question: 'When an interposition vein graft is used to bridge a gap in an arterial pedicle, what is the essential technical step?',
      options: [
        'Use a vein of half the arterial diameter to increase velocity',
        'Strip all the vein valves with a valvulotome before insertion',
        'Insert the vein in its original orientation for better calibre match',
        'Apply the graft under tension to prevent redundancy and kinking',
        'Reverse the vein so that its valves do not obstruct arterial flow'
      ],
      correctAnswer: 4,
      explanation: 'Veins contain valves that allow flow only toward the heart, so a vein graft used in an artery must be reversed to prevent valve obstruction. A vein much smaller than the artery narrows the lumen and reduces flow according to Poiseuille. Valvulotomy is used in in-situ bypass but is not standard in microsurgery. Non-reversed grafts obstruct, and tension defeats the purpose of the graft.'
    },
    {
      id: 'q22',
      question: 'In a resource-limited unit without implantable Doppler or near-infrared monitoring, which approach to free flap monitoring is most appropriate?',
      options: [
        'Daily review by the consultant during the ward round',
        'Monitoring only by a Doppler signal recorded once a shift',
        'Hourly clinical assessment by trained nurses using a chart, marked Doppler signal and a clear escalation pathway',
        'No monitoring, because salvage is not possible without technology',
        'Monitoring only of the patient’s blood pressure and urine output'
      ],
      correctAnswer: 2,
      explanation: 'Clinical monitoring by trained staff, hourly in the first 24 hours, using colour, temperature, turgor, capillary refill, pinprick bleeding and a marked Doppler signal, with a clear escalation pathway, is effective and cheap. Daily or once-a-shift checks miss the salvage window. Systemic observations do not detect pedicle thrombosis, and salvage is very possible with clinical monitoring and prompt return to theatre.'
    },
    {
      id: 'q23',
      question: 'A man has a ring avulsion injury with complete degloving of the ring finger and amputation at the level of the proximal interphalangeal joint. Which classification is used and what is the usual recommendation in an adult?',
      options: [
        'Urbaniak class III; replantation is often not advised and completion amputation is usually preferred',
        'Urbaniak class I; observation only',
        'Tamai zone I; replantation always indicated',
        'Allen class II; composite graft',
        'Sunderland fifth degree; nerve grafting'
      ],
      correctAnswer: 0,
      explanation: 'Ring avulsion injuries are graded by the Urbaniak classification. Class III, complete degloving or amputation, has poor functional results in adults, and completion amputation is often preferred, though selected cases are replanted. Class I injuries have adequate circulation and need standard care. Tamai zones describe level of fingertip amputation, Allen classifies fingertip injuries, and Sunderland classifies nerve injuries, not avulsion amputations.'
    },
    {
      id: 'q24',
      question: 'A senior resident with no prior laboratory training wishes to perform the arterial anastomosis in a free flap. What is the most appropriate response from the consultant?',
      options: [
        'Allow it, because clinical practice is the best teacher',
        'Allow it, but only if the patient consents',
        'Refuse all microsurgery participation until the end of training',
        'Arrange structured laboratory training on chicken and rat models, then progress stepwise under supervision',
        'Allow only the venous anastomosis without supervision'
      ],
      correctAnswer: 3,
      explanation: 'Microsurgical skills must be developed through structured laboratory practice before clinical work, with stepwise progression from flap raising to supervised venous and then arterial anastomoses. Consent does not substitute for competence. Excluding the resident entirely prevents training. An unsupervised venous anastomosis is inappropriate because venous thrombosis is the commonest cause of flap failure, so venous anastomoses are not trivial.'
    },
    {
      id: 'q25',
      question: 'A 60-year-old man is 4 days after a free fibula flap for mandibular reconstruction. The skin paddle was normal until today; it is now erythematous, with a fluctuant swelling and purulent discharge from the neck incision. What is the most likely cause of the threat to the flap?',
      options: [
        'Primary arterial anastomotic thrombosis from a technical error',
        'Infection and collection compressing the pedicle',
        'No-reflow phenomenon from primary ischaemia',
        'Venous anastomosis failure from a back-wall catch',
        'Dextran-induced anaphylaxis'
      ],
      correctAnswer: 1,
      explanation: 'Late flap compromise, after the first few days, is usually due to external factors such as infection, collection, haematoma or pressure rather than primary anastomotic thrombosis, which typically occurs within the first 24–72 hours. Drainage and debridement are required. Technical errors such as back-wall catches present early. No-reflow follows prolonged ischaemia at the time of reperfusion, and dextran reactions occur during infusion.'
    }
  ]
};

export default article;
