import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Wound Healing: Phases, Factors, and Management`,

  overview: `A 34-year-old commercial motorcyclist is brought to the Emergency Department at UNTH with a 12 cm laceration over the anterior leg after a crash on the Enugu–Onitsha expressway. The wound is eight hours old, contaminated with road grit and has a flap of skin that looks dusky at its tip. In the same week the plastic surgery clinic reviews a 58-year-old woman with a diabetic foot ulcer that has failed to close for five months, a 9-year-old girl with a burn contracture across the front of her elbow, and a 26-year-old man whose ear keloid has recurred after simple excision. On the surgical ward a 62-year-old man on long-term prednisolone has burst his laparotomy wound on the seventh postoperative day.

Every one of these patients is a lesson in wound healing. The same biological programme, set in motion within seconds of injury, explains why the fresh laceration can be closed today after a careful wound toilet, why the diabetic ulcer is stuck, why the burn has contracted, why the keloid came back and why the steroid-treated abdomen gave way. A surgeon who understands that programme can predict which wounds will heal, recognise early when one will not, and choose an intervention that corrects the actual fault rather than simply changing the dressing.

**Wound healing** is the restoration of the continuity and function of injured tissue. In adult mammalian skin this is achieved by **repair** (replacement with fibrous scar tissue) rather than **regeneration** (replacement with identical tissue). Only a few tissues regenerate fully: epidermis, intestinal mucosa, bone and liver, under the right conditions. The adult dermis does not; it heals with a scar that never regains more than about 80% of the tensile strength of uninjured skin.

Healing proceeds through four overlapping phases: **haemostasis**, **inflammation**, **proliferation** and **remodelling** (maturation). These are not separate stages that switch on and off like lights; each phase begins before the previous one ends, and the signals from one phase prepare the next. The macrophage, the fibroblast and the keratinocyte are the central cells; growth factors, cytokines, matrix metalloproteinases and oxygen are the language they use.

This lecture covers the definitions and classification of wounds, the cellular and molecular events of each phase, healing in specialised tissues, the local and systemic factors that impair healing, the assessment and management of acute and chronic wounds, dressings and negative pressure wound therapy, abnormal scarring, special patient groups, and practical wound care in a resource-limited setting such as ours. It is written for final-year students who need a sound framework for the MBBS examination and for residents preparing for the Primary and Final Fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.`,

  learningObjectives: [
    `Define a wound, wound healing, repair and regeneration, and classify wounds by mechanism, contamination, depth and duration`,
    `Describe the cellular and molecular events of haemostasis, inflammation, proliferation and remodelling, naming the dominant cell and key mediators of each phase`,
    `Explain the changes in collagen type, cross-linking and tensile strength over time, and their implications for suture removal and return to activity`,
    `List the local and systemic factors that impair wound healing and explain the mechanism by which each acts`,
    `Distinguish healing by primary, secondary and tertiary intention, and choose the appropriate closure strategy using the reconstructive ladder`,
    `Assess a chronic wound systematically using the TIME framework, select appropriate investigations and identify the underlying cause`,
    `Select dressings and negative pressure wound therapy rationally according to the state of the wound bed`,
    `Recognise and manage abnormal healing: wound dehiscence, hypertrophic scars, keloids, contractures and malignant change in chronic wounds`,
    `Adapt wound care principles to children, the elderly, pregnant women and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions and Classification of Wounds`,
      content: `A **wound** is a disruption of the normal anatomical structure and function of a tissue. Most clinical teaching refers to skin and soft tissue, but the same principles apply to fascia, bowel, tendon and bone. Wounds may be intentional (surgical incisions) or accidental (trauma, burns, bites), and they may be **acute**, following an orderly and timely repair process, or **chronic**, failing to progress through the normal phases in a reasonable time.

There is no universal time cut-off for chronicity, but a wound that has not shown meaningful progress towards healing within about 4–6 weeks, or that has not healed within about three months, is generally treated as chronic. More useful than the calendar is the concept of a wound that is **stuck**, usually in a prolonged inflammatory phase.`,
      subsections: [
        {
          title: `Classification by mechanism`,
          content: `| Type | Mechanism | Typical features | Practical point |
|---|---|---|---|
| Incised wound | Sharp object | Clean, straight edges, little tissue loss | Ideal for primary closure |
| Laceration | Blunt force tearing skin | Irregular, bruised edges, tissue bridges | Excise devitalised edges before closure |
| Abrasion | Tangential friction | Loss of epidermis, grit tattooing | Scrub out embedded grit within 24 hours |
| Contusion | Blunt crushing without breach | Haematoma, oedema | May become necrotic later |
| Crush and degloving | Shearing of skin off fascia | Avulsed flaps with poor perfusion | Viability often overestimated at first look |
| Puncture and stab | Narrow penetrating object | Small entry, unknown depth | Explore; tetanus risk high |
| Bite | Human or animal teeth | Puncture and crush with oral flora | Usually leave open or close loosely |
| Gunshot and blast | High or low energy missile | Cavitation, contamination | Debride and leave open |
| Burn | Thermal, chemical, electrical | Zone of stasis may progress | Depth evolves over 48–72 hours |`,
        },
        {
          title: `Classification by contamination`,
          content: `Surgical wounds are classified by the degree of microbial contamination at the time of operation. This classification predicts the risk of surgical site infection and guides antibiotic prophylaxis.

| Class | Definition | Examples | Antibiotic policy |
|---|---|---|---|
| Clean (I) | No viscus entered, no inflammation | Hernia repair, thyroidectomy | Prophylaxis only if implant or high-risk patient |
| Clean-contaminated (II) | Viscus entered under controlled conditions | Elective cholecystectomy, elective bowel resection | Single-dose prophylaxis |
| Contaminated (III) | Spillage of gut content, fresh trauma, break in asepsis | Open fracture under 6 hours, enterotomy with spill | Prophylaxis, sometimes a short therapeutic course |
| Dirty (IV) | Established infection or perforated viscus | Perforated typhoid ileum, abscess, old traumatic wound | Therapeutic antibiotics; consider delayed closure |

Infection rates rise steeply from class I to class IV. Published figures vary between centres and with patient factors, so the classification should be used as a guide to risk, not as a fixed number.`,
        },
        {
          title: `Modes of healing`,
          content: `| Mode | Description | Example | Outcome |
|---|---|---|---|
| Primary intention | Edges approximated soon after injury with minimal tissue loss | Sutured surgical incision | Fine linear scar, quickest healing |
| Secondary intention | Wound left open to heal by granulation, contraction and epithelialisation | Excised pilonidal sinus, pressure ulcer | Slower, larger scar, risk of contracture |
| Tertiary intention (delayed primary closure) | Wound left open for 3–5 days, then closed once clean | Contaminated laparotomy wound, war wound | Lower infection rate than immediate closure of dirty wounds |

**Partial-thickness wounds** (abrasions, split-skin graft donor sites, superficial burns) heal mainly by epithelialisation from surviving adnexal structures (hair follicles, sweat glands) and wound edges, with little contraction. **Full-thickness wounds** lack these epithelial reservoirs and must heal by contraction and ingrowth from the edges, or be closed surgically.`,
        },
        {
          title: `Burden of wounds: global and Nigerian context`,
          content: `Wounds are among the commonest problems a surgeon treats. Globally, trauma, surgical site infection, burns, diabetic foot ulcers, pressure injuries and venous leg ulcers together account for a large share of surgical workload and health spending. Chronic wounds in high-income countries consume a substantial fraction of nursing time and community health budgets, and diabetic foot ulceration is a leading cause of non-traumatic lower limb amputation worldwide.

In Nigeria and across West Africa the pattern differs in emphasis. Road traffic injuries, particularly those involving commercial motorcycles, produce a steady stream of open fractures and degloving injuries. Burns from kerosene, cooking gas and hot liquids are common, especially in children. Surgical site infection after emergency abdominal surgery (for example typhoid perforation) remains a frequent and costly complication. Diabetic foot disease is increasingly common as the prevalence of type 2 diabetes rises, and patients often present late, after attempts at self-treatment or traditional remedies. Other wounds seen in our practice include tropical ulcers, Buruli ulcer (Mycobacterium ulcerans) in endemic areas, sickle cell leg ulcers, pressure injuries in patients with spinal cord injury, and wounds complicated by HIV infection.

Precise national figures for the incidence of these wounds are limited, and most published Nigerian data come from single-centre series. What every resident sees is the consequence of late presentation, limited access to specialist wound care, out-of-pocket payment for dressings and antibiotics, and the use of unsterile traditional applications on open wounds. Good wound care in this setting is therefore as much about early recognition, sound basic principles and affordable choices as about advanced technology.`,
        },
      ],
    },
    {
      title: `Skin Structure Relevant to Healing`,
      content: `The skin has two layers. The **epidermis** is a stratified squamous keratinising epithelium without blood vessels; its basal layer contains the stem cells that drive re-epithelialisation. The **dermis** contains collagen (mainly type I with some type III, in a ratio of roughly 4:1 in adult skin), elastin, ground substance (glycosaminoglycans and proteoglycans), fibroblasts, blood vessels, nerves and the skin appendages. The papillary dermis is thin and loosely arranged; the reticular dermis is thick and densely packed.

The depth of injury determines how a wound heals. Wounds confined to the epidermis heal without a scar. Wounds into the papillary dermis heal from adnexal remnants with minimal scarring. Wounds reaching the deep reticular dermis heal slowly, with more inflammation, and are the ones that produce hypertrophic scars and keloids. Full-thickness wounds have no adnexal reservoir and heal only from the edges.

The **blood supply** of the skin comes from the subdermal plexus, fed by musculocutaneous and fasciocutaneous perforators. Understanding this anatomy explains why degloved flaps necrose, why random-pattern flaps have length-to-breadth limits, and why undermining in the wrong plane devascularises wound edges.

**Langer's lines** (lines of cleavage) and the clinically more useful **relaxed skin tension lines** run perpendicular to the pull of underlying muscles. Incisions placed parallel to these lines heal with narrower, less conspicuous scars because they are under less tension.`,
    },
    {
      title: `Phases One and Two: Haemostasis and Inflammation`,
      content: `Haemostasis begins within seconds of injury and is largely complete within minutes to hours. Its purpose is to stop bleeding, but the clot it forms is also the first scaffold for healing and the first source of signals that call in the inflammatory cells.

The inflammatory phase runs from the first few hours to about the fourth or fifth day in an uncomplicated wound. Clinically it produces the classical signs of rubor, calor, tumor and dolor around a fresh incision. Its purposes are to clear bacteria and debris and to release the signals that start tissue repair.`,
      subsections: [
        {
          title: `Vascular and platelet events`,
          content: `Injured vessels constrict immediately through reflex sympathetic activity and the release of thromboxane A2 and other vasoconstrictors. Exposed subendothelial collagen and von Willebrand factor bind platelets through glycoprotein Ib and glycoprotein IIb/IIIa receptors. Activated platelets change shape, aggregate and degranulate.

Platelet **alpha granules** release platelet-derived growth factor (PDGF), transforming growth factor beta (TGF-β), epidermal growth factor, insulin-like growth factor, fibronectin, fibrinogen and von Willebrand factor. **Dense granules** release serotonin, ADP, calcium and histamine. The growth factors are chemotactic for neutrophils, macrophages and fibroblasts, so the platelet is the cell that starts the healing cascade as well as the cell that stops bleeding.`,
        },
        {
          title: `Coagulation and the provisional matrix`,
          content: `Tissue factor exposed at the wound activates the extrinsic pathway, generating thrombin, which converts fibrinogen to fibrin. Cross-linked fibrin, with trapped platelets, fibronectin and vitronectin, forms the **provisional matrix**. Inflammatory cells, fibroblasts and endothelial cells use this matrix as a highway, binding to it through integrins as they migrate into the wound.

After the initial vasoconstriction, vessels dilate under the influence of histamine, serotonin, bradykinin and prostaglandins. Increased permeability allows plasma proteins and leucocytes to enter the wound, which is the bridge to the inflammatory phase.

Clinically, poor haemostasis leads to haematoma, which separates tissue planes, provides a culture medium for bacteria, raises tension on the closure and delays healing. Meticulous haemostasis is therefore part of good wound healing, not merely a matter of blood loss.`,
        },
        {
          title: `Inflammation: neutrophils`,
          content: `Neutrophils arrive within hours, drawn by complement fragments (C5a), bacterial products, interleukin-8 and platelet factors. They marginate, roll on selectins, adhere through integrins and migrate between endothelial cells. They peak at about 24–48 hours. Neutrophils phagocytose bacteria and kill them with reactive oxygen species (the respiratory burst, which depends on oxygen) and proteolytic enzymes.

Neutrophils are not essential for healing of a clean wound: experimental wounds depleted of neutrophils heal normally if they are not contaminated. Their role is defence. Excessive or persistent neutrophil activity, as in chronic wounds, damages tissue and degrades growth factors.`,
        },
        {
          title: `Macrophages: the conductor of healing`,
          content: `Blood monocytes enter the wound and become macrophages, which predominate from about 48–72 hours. The macrophage is the **single most important cell for wound healing**: wounds depleted of macrophages show poor debridement, delayed fibroplasia and impaired angiogenesis.

Macrophages phagocytose bacteria, dead neutrophils and debris, and secrete a large repertoire of mediators: PDGF, TGF-β, vascular endothelial growth factor (VEGF), fibroblast growth factors (FGF), tumour necrosis factor alpha (TNF-α) and interleukin-1. Early macrophages have a pro-inflammatory (often called M1) profile; as the wound is cleaned they switch to a reparative (often called M2) profile that promotes fibroblast proliferation, matrix synthesis and angiogenesis. Failure of this switch is a key feature of chronic wounds.

**Lymphocytes** appear at about the fifth to seventh day. T lymphocytes help regulate the transition to the proliferative phase, and their exact role in human wound healing is still being clarified.`,
        },
        {
          title: `Clinical correlation`,
          content: `A surgical wound is normally slightly red and swollen for the first few days. This is not infection. Infection is suggested by increasing rather than settling erythema after the third or fourth day, spreading cellulitis, purulent discharge, fluctuance, wound pain out of proportion, and systemic features such as fever and tachycardia.

Anti-inflammatory drugs given at the wrong time can interfere with healing. Corticosteroids blunt the inflammatory phase, reduce macrophage function and impair fibroblast proliferation and collagen synthesis. Their effect is greatest when given before or soon after wounding.`,
        },
      ],
    },
    {
      title: `Phase Three: Proliferation`,
      content: `The proliferative phase begins at about the third or fourth day and continues for about three weeks in a typical incision, longer in open wounds. It comprises four overlapping processes: **fibroplasia** (fibroblast migration and matrix synthesis), **angiogenesis**, **re-epithelialisation** and **wound contraction**. The product is **granulation tissue**: new capillary loops in a loose matrix of fibroblasts, collagen, fibronectin and hyaluronic acid. Healthy granulation tissue is red, moist, granular and bleeds easily on touch; pale, glassy or friable, malodorous granulation suggests ischaemia or infection.`,
      subsections: [
        {
          title: `Fibroplasia and collagen synthesis`,
          content: `Fibroblasts migrate into the wound from the surrounding tissue under the influence of PDGF and TGF-β, and become the predominant cell by about the fifth to seventh day. They proliferate and synthesise collagen, elastin, fibronectin, glycosaminoglycans and proteoglycans.

Collagen synthesis is the centre of the proliferative phase and depends on specific nutrients. Procollagen chains are synthesised on ribosomes and hydroxylated at proline and lysine residues by prolyl and lysyl hydroxylase. These enzymes need **oxygen, ferrous iron, alpha-ketoglutarate and ascorbic acid (vitamin C)** as cofactors. Hydroxylation is essential for formation of the stable triple helix. Without vitamin C, unstable collagen is produced: this is the basis of the poor wound healing and reopening of old scars seen in scurvy.

Triple-helical procollagen is secreted, the terminal peptides are cleaved to form tropocollagen, and molecules assemble into fibrils that are stabilised by covalent cross-links formed by **lysyl oxidase**, a copper-dependent enzyme. Early wounds contain a relatively high proportion of **type III collagen**; this is progressively replaced by **type I collagen** during remodelling.

| Collagen type | Main location | Relevance to healing |
|---|---|---|
| Type I | Skin, bone, tendon, mature scar | Main structural collagen of mature scar |
| Type II | Hyaline cartilage | Cartilage repair is poor |
| Type III | Skin, vessels, early granulation tissue | Raised early in healing; defective in vascular Ehlers–Danlos syndrome |
| Type IV | Basement membranes | Needed for epithelial and vascular integrity |
| Type V | With type I, cornea | Abnormal in classical Ehlers–Danlos syndrome |`,
        },
        {
          title: `Angiogenesis`,
          content: `A healing wound is a hypoxic, lactate-rich environment. Hypoxia stabilises hypoxia-inducible factor 1 alpha (HIF-1α), which drives macrophages, keratinocytes and fibroblasts to produce **VEGF** and **FGF-2**. Endothelial cells at the edges of intact vessels degrade their basement membrane, migrate into the wound, proliferate and form new capillary loops that give granulation tissue its red, granular appearance.

The paradox is that moderate hypoxia stimulates angiogenesis, but collagen synthesis and bacterial killing need oxygen. A wound needs a gradient: hypoxic enough at the centre to drive new vessel formation, but perfused enough to supply oxygen for fibroblasts and neutrophils. Profound ischaemia, as in peripheral arterial disease, gives neither.`,
        },
        {
          title: `Re-epithelialisation`,
          content: `Keratinocytes at the wound edge and in surviving adnexa loosen their desmosomal and hemidesmosomal attachments, flatten and migrate across the wound bed within hours of injury. They migrate over a moist, viable surface beneath any eschar; a dry scab forces them to burrow deeper and slows healing. Behind the migrating front, basal cells proliferate to replace them. Migration stops when cells meet (**contact inhibition**), after which the epidermis stratifies and a new basement membrane forms.

In a well-apposed surgical incision, the epithelial bridge forms within 24–48 hours. This is why a closed incision is effectively sealed against external contamination after about two days, and why many surgeons allow patients to shower at this point. Epidermal growth factor, keratinocyte growth factor (FGF-7) and TGF-α drive this process. The observation that moist wounds re-epithelialise faster than dry ones underpins modern moist wound dressings.`,
        },
        {
          title: `Wound contraction`,
          content: `Contraction is the centripetal movement of the wound edges that reduces the size of an open wound. It is mediated by **myofibroblasts**, fibroblasts that express alpha-smooth muscle actin under the influence of TGF-β and mechanical tension. Contraction begins at about the fourth or fifth day and can reduce the area of an open wound dramatically; it proceeds at roughly 0.6–0.75 mm per day, faster where skin is lax (back, buttock, neck) and slower where skin is tethered (scalp, pretibial area).

**Contraction is not the same as contracture.** Contraction is a normal and helpful process that shrinks an open wound. **Contracture** is the pathological end result when contraction across a joint or near a free margin (eyelid, lip) shortens tissue and produces deformity or loss of function. Full-thickness skin grafts and flaps inhibit contraction more effectively than split-skin grafts, which is why they are preferred over joints and on the face.`,
        },
      ],
    },
    {
      title: `Phase Four: Remodelling and Maturation`,
      content: `Remodelling begins at about the third week and continues for 12–18 months or longer. The cellularity and vascularity of the scar fall, the scar changes from red and raised to pale and flat, and the collagen network is reorganised.`,
      subsections: [
        {
          title: `Collagen turnover and tensile strength`,
          content: `During remodelling, collagen synthesis and degradation are balanced. **Matrix metalloproteinases** (MMPs), including collagenases, gelatinases and stromelysins, degrade the disorganised early collagen, and their activity is controlled by **tissue inhibitors of metalloproteinases** (TIMPs). Type III collagen is replaced by type I, fibres are realigned along lines of stress, and cross-linking increases.

Net collagen content of a wound reaches its maximum at about 2–3 weeks; after that, strength increases because of reorganisation and cross-linking rather than more collagen.

| Time after wounding | Approximate tensile strength (percentage of unwounded skin) |
|---|---|
| First week | Very low (about 5–10%); strength depends on sutures |
| 3 weeks | About 20% |
| 6 weeks | About 50–60% |
| 3 months onwards | About 70–80% |
| Final | Never more than about 80% |

These figures are approximations taken from animal and human studies and vary with site and wound type, but the principle is robust: a scar is permanently weaker than normal skin, and the first six weeks are the period of greatest vulnerability. This is why patients are advised to avoid heavy lifting for about six weeks after laparotomy and hernia repair, and why fascia is closed with slowly absorbable or non-absorbable sutures that maintain strength through this period.`,
        },
        {
          title: `Scar maturation in practice`,
          content: `A maturing scar typically becomes redder and firmer at about 6–8 weeks (when collagen synthesis is high), then gradually softens and pales over the following year. Patients should be warned of this course so that they do not request revision too early. Scar revision is generally deferred until maturation is complete, usually at least 12 months, unless function is threatened (for example an ectropion or a contracture across a joint).

Measures that support good scar maturation include taping or silicone gel sheeting, pressure garments for burn scars, massage with moisturisers, and protection from sunlight, which can cause permanent hyperpigmentation of an immature scar, particularly in darker skin.`,
        },
      ],
    },
    {
      title: `Mediators: Growth Factors, Cytokines and Proteases`,
      content: `The cells of the healing wound communicate through soluble mediators. Residents should know the main ones, their sources and their actions, because they explain normal healing, the failure of chronic wounds and the rationale for some therapies.

| Mediator | Main sources | Key actions in healing |
|---|---|---|
| PDGF | Platelets, macrophages, endothelium | Chemotaxis of neutrophils, macrophages, fibroblasts; fibroblast proliferation |
| TGF-β (β1, β2) | Platelets, macrophages, fibroblasts | Fibroblast chemotaxis, collagen synthesis, myofibroblast differentiation, inhibits MMPs; excess linked to fibrosis and keloid |
| TGF-β3 | Keratinocytes, fetal wounds | Associated with reduced scarring |
| VEGF | Keratinocytes, macrophages | Angiogenesis, vascular permeability |
| FGF-2 (basic FGF) | Macrophages, endothelium | Angiogenesis, fibroblast proliferation |
| FGF-7 (KGF) | Fibroblasts | Keratinocyte proliferation and migration |
| EGF, TGF-α | Platelets, macrophages, keratinocytes | Re-epithelialisation |
| IL-1, TNF-α | Macrophages, neutrophils | Inflammation, fibroblast activation; excess sustains chronic wounds |
| MMPs | Neutrophils, macrophages, fibroblasts, keratinocytes | Matrix remodelling, cell migration; excess degrades growth factors and matrix |
| TIMPs | Fibroblasts | Restrain MMP activity |

Recombinant PDGF (becaplermin) has been licensed in some countries for neuropathic diabetic foot ulcers, but its clinical benefit is modest and it is not part of routine practice in most Nigerian centres. Topical growth factors cannot replace offloading, debridement, infection control and restoration of blood flow.`,
      subsections: [
        {
          title: `Fetal scarless healing`,
          content: `Fetal skin wounds in early gestation heal without scar formation. Contributing differences include a reduced inflammatory response, a higher proportion of type III collagen, abundant hyaluronic acid, more TGF-β3 relative to TGF-β1 and TGF-β2, and rapid, organised collagen deposition. This capacity is lost in late gestation. Fetal healing is studied because it shows that scarring is not inevitable and offers targets for anti-scarring therapy, but no treatment has yet reproduced it reliably in adults.`,
        },
      ],
    },
    {
      title: `Healing in Specialised Tissues`,
      content: `The four phases apply broadly, but individual tissues have particular features that matter to the operating surgeon.`,
      subsections: [
        {
          title: `Gastrointestinal anastomosis`,
          content: `The **submucosa** is the strength layer of the bowel and must be included in every anastomotic suture. In the first 3–4 days collagenase activity in the anastomosis is high and existing collagen is broken down faster than new collagen is laid down; the anastomosis is held together largely by sutures or staples. This lag phase is why anastomotic leaks typically present between the third and seventh postoperative days.

Factors that increase leak risk include tension, poor blood supply at the cut ends, distal obstruction, contamination, hypotension, malnutrition and hypoalbuminaemia, steroids, anaemia and smoking. The colon and rectum are more vulnerable than the small bowel, and an extraperitoneal oesophageal or rectal anastomosis without serosa is more vulnerable still.`,
        },
        {
          title: `Bone, tendon and nerve`,
          content: `**Bone** is one of the few tissues that heals by regeneration. Secondary (indirect) healing with movement at the fracture proceeds through haematoma, inflammation, soft callus (cartilage), hard callus (woven bone) and remodelling to lamellar bone. Primary (direct) healing occurs with absolute stability after rigid fixation, without visible callus.

**Tendons** heal by an intrinsic mechanism (tenocytes within the tendon) and an extrinsic mechanism (cells from the sheath and surrounding tissue). Extrinsic healing brings adhesions. Early protected mobilisation after flexor tendon repair encourages intrinsic healing, improves strength and reduces adhesions, but the repair is weakest at about 10–21 days and is vulnerable to rupture if loaded carelessly.

**Peripheral nerves** heal by Wallerian degeneration of the distal segment followed by axonal regrowth from the proximal stump at about 1 mm per day. Accurate tension-free epineurial or fascicular repair gives the best chance of useful recovery.`,
        },
        {
          title: `Fascia and the abdominal wall`,
          content: `The linea alba heals slowly and regains strength over months. Abdominal wound dehiscence (burst abdomen) usually occurs between the fifth and tenth postoperative days, at a point when sutures still hold the fascia but biological strength is low. Its risk factors are both technical (inadequate suture bites, knots that cut through, wound infection) and patient-related (malnutrition, steroids, obesity, uraemia, jaundice, malignancy, raised intra-abdominal pressure from coughing, distension or ascites). The small-bites technique with a suture length to wound length ratio of at least 4:1 reduces the risk of incisional hernia after midline closure.`,
        },
      ],
    },
    {
      title: `Factors Affecting Wound Healing`,
      content: `Most failures of healing can be traced to one or more identifiable factors. A useful habit is to divide them into **local** (in or around the wound) and **systemic** (in the patient). The commonest local causes in our practice are infection, ischaemia, necrotic tissue and foreign material; the commonest systemic causes are diabetes, malnutrition, anaemia, smoking, steroids and advanced age.`,
      subsections: [
        {
          title: `Local factors`,
          content: `| Factor | Mechanism | Practical response |
|---|---|---|
| Infection | Bacterial proteases and toxins, prolonged inflammation, consumption of oxygen | Debridement, drainage, targeted antibiotics for invasive infection |
| Ischaemia and hypoxia | Impaired collagen synthesis and bacterial killing | Revascularise, avoid tension, warm and well-perfused patient |
| Necrotic tissue and slough | Medium for bacteria, physical barrier to epithelialisation | Debride |
| Foreign body | Persistent inflammation, harbours bacteria | Remove grit, sutures, implants where infected |
| Haematoma and seroma | Separate tissue planes, culture medium | Haemostasis, drainage where appropriate |
| Tension and movement | Ischaemia of edges, widened scar | Layered closure, splintage, choose incision lines |
| Oedema | Increased diffusion distance for oxygen | Elevation, compression where arterial supply permits |
| Previous radiotherapy | Endarteritis, fibrosis, damaged fibroblasts | Bring in well-vascularised flap tissue |
| Repeated trauma or pressure | Ongoing tissue injury | Offloading, pressure relief |
| Malignancy | Abnormal tissue cannot heal | Biopsy non-healing wounds |
| Desiccation | Keratinocytes cannot migrate | Moist wound environment |`,
        },
        {
          title: `Systemic factors`,
          content: `| Factor | Mechanism |
|---|---|
| Diabetes mellitus | Microangiopathy and macroangiopathy, neuropathy, impaired neutrophil chemotaxis and phagocytosis, glycation of collagen, persistent inflammation |
| Protein-energy malnutrition | Reduced fibroblast proliferation and collagen synthesis, impaired immunity |
| Vitamin C deficiency | Defective hydroxylation of proline and lysine, unstable collagen |
| Zinc deficiency | Zinc is a cofactor for DNA polymerase and many metalloenzymes; impaired epithelialisation |
| Vitamin A deficiency | Impaired epithelialisation and immunity |
| Anaemia and hypovolaemia | Reduced oxygen delivery to the wound |
| Corticosteroids | Suppressed inflammation, reduced macrophage and fibroblast function, reduced collagen and contraction |
| Cytotoxic chemotherapy | Inhibits proliferation of fibroblasts and other dividing cells |
| Smoking | Nicotine vasoconstriction, carbon monoxide reduces oxygen delivery, impaired neutrophil function |
| Advanced age | Slower inflammatory response, reduced proliferation, thinner skin, comorbidity |
| Obesity | Poorly vascularised fat, tension, dead space, seroma |
| Uraemia and jaundice | Impaired fibroblast function and collagen synthesis |
| HIV infection and immunosuppression | Increased infection risk; healing usually adequate when immune function is preserved |
| Sickle cell disease | Microvascular occlusion and chronic hypoxia, particularly around the ankle |
| Connective tissue disorders | Abnormal collagen, as in Ehlers–Danlos syndrome |`,
        },
        {
          title: `Nutrition and wound healing`,
          content: `Hypoalbuminaemia is a marker of malnutrition and of systemic illness and is strongly associated with poor healing and postoperative complications. Albumin itself is not a good nutritional target, and infusing albumin does not correct the underlying problem. The aim is adequate energy and protein intake, by mouth if possible, by enteral tube if not, and parenterally only when the gut cannot be used.

Micronutrient supplements are rational when a deficiency is suspected or likely (for example vitamin C in a patient with a poor diet and bleeding gums, or zinc in a patient with large losses from a fistula or burn). Routine megadoses in well-nourished patients have not been shown to accelerate healing.

**Reversal of steroid effect.** Oral or topical vitamin A has been used to counter the inhibitory effect of corticosteroids on wound healing. The evidence is largely experimental and regimens vary, so this should be regarded as an adjunct used on specialist advice rather than a standard treatment.`,
        },
        {
          title: `Oxygen and perfusion`,
          content: `Oxygen is needed for the respiratory burst of neutrophils, for hydroxylation of collagen and for epithelialisation. Tissue oxygen tension depends on arterial oxygen content, cardiac output, local blood flow and the diffusion distance through oedema. Practical measures that improve wound oxygenation include correcting hypovolaemia, keeping the patient warm, treating pain (which causes sympathetic vasoconstriction), stopping smoking, controlling oedema and correcting severe anaemia.

Hyperbaric oxygen therapy has a role in selected problem wounds (for example some diabetic foot ulcers and radiation injury), but evidence is mixed, and it is rarely available in our setting.`,
        },
      ],
    },
    {
      title: `Assessment and Investigation of a Wound`,
      content: `A systematic assessment answers three questions: what kind of wound is this, why is it not healing (or what will stop it healing), and what does the wound bed need now?`,
      subsections: [
        {
          title: `History and examination`,
          content: `Take a history of the mechanism, time since injury, contamination, previous treatment (including traditional applications), tetanus immunisation status, pain, and comorbidities such as diabetes, sickle cell disease, HIV, renal and liver disease, malnutrition, smoking and medications (steroids, cytotoxics, anticoagulants).

Examine the wound and record:

- **Site, size and depth**, measured in centimetres; photograph with a ruler where possible
- **Wound bed**: necrotic (black), sloughy (yellow), granulating (red), epithelialising (pink), or exposing bone, tendon or hardware
- **Exudate**: amount, colour and odour
- **Edges**: undermined, rolled (suggests malignancy), punched out (arterial), sloping (venous or healing), everted (malignant)
- **Surrounding skin**: cellulitis, maceration, eczema, lipodermatosclerosis, callus
- **Vascular status**: pulses, capillary refill, Doppler signals, ankle-brachial pressure index
- **Neurological status**: protective sensation with a 10 g monofilament in the diabetic foot
- **Probe to bone**: a positive test in a diabetic foot ulcer strongly suggests osteomyelitis`,
        },
        {
          title: `Investigations and interpretation`,
          content: `| Investigation | Indication | Interpretation |
|---|---|---|
| Full blood count | All significant wounds | Anaemia impairs healing; leucocytosis suggests infection |
| Blood glucose, HbA1c | Diabetes known or suspected | Poor control predicts infection and delayed healing |
| Serum albumin, total protein | Suspected malnutrition | Low values mark risk, not a target for infusion |
| Urea, creatinine, electrolytes | Systemic illness, before contrast or antibiotics | Uraemia impairs healing; guides drug dosing |
| Haemoglobin electrophoresis | Leg ulcer in a young adult | Sickle cell disease |
| HIV screening (with consent) | Unusual or recurrent infection | Guides antimicrobial and overall care |
| Wound swab or tissue culture | Clinical infection only | Colonisation is universal; culture only infected wounds; tissue is better than a surface swab |
| Ankle-brachial pressure index | Leg and foot ulcers | Below about 0.9 indicates arterial disease; below about 0.5 indicates severe ischaemia |
| Plain X-ray | Foreign body, gas, osteomyelitis, fracture | Bone changes of osteomyelitis lag by about two weeks |
| Duplex ultrasound | Venous reflux or arterial stenosis | Plans venous surgery or revascularisation |
| MRI | Suspected osteomyelitis or deep abscess | Most sensitive imaging for early osteomyelitis |
| Biopsy | Non-healing, atypical or long-standing ulcer | Excludes squamous cell carcinoma (Marjolin ulcer), basal cell carcinoma, Buruli ulcer, vasculitis |

In diabetic patients with calcified, incompressible arteries the ankle-brachial index may be falsely high; toe pressures or waveforms are more reliable.`,
        },
      ],
    },
    {
      title: `Management of Acute Traumatic and Surgical Wounds`,
      content: `The aims are to prevent infection, preserve viable tissue, restore function and form, and achieve healing quickly with the best possible scar. Always manage the patient before the wound: life-threatening injuries take priority under ATLS principles.`,
      subsections: [
        {
          title: `Step-by-step approach`,
          content: `1. Resuscitate and assess the whole patient; control bleeding with direct pressure.
2. Take a history and record the time of injury, mechanism and contamination.
3. Assess and document distal circulation, nerve function and tendon function before giving local anaesthetic.
4. Give adequate analgesia or anaesthesia: local infiltration, regional block or general anaesthesia for large or contaminated wounds.
5. Irrigate copiously with saline or clean drinkable tap water; volume matters more than the solution used.
6. Debride all devitalised tissue and foreign material, excising contaminated and non-viable edges.
7. Achieve haemostasis.
8. Decide on closure: primary closure for clean wounds seen early, delayed primary closure for contaminated wounds, and secondary healing or reconstruction where tissue is lost.
9. Close in layers without tension, obliterating dead space, using the reconstructive ladder where direct closure is impossible.
10. Apply an appropriate dressing, splint where necessary and elevate.
11. Give tetanus prophylaxis and antibiotics where indicated.
12. Arrange review, suture removal and rehabilitation.`,
        },
        {
          title: `When to close and when to leave open`,
          content: `The traditional "golden period" of six hours for primary closure is an oversimplification. The decision depends on the site, blood supply, contamination and host. Well-vascularised areas such as the face and scalp can usually be closed primarily after thorough cleaning even 12–24 hours after injury. Contaminated wounds on the limbs, crush injuries, bites (other than many on the face), gunshot and blast wounds, and wounds that are many hours old with gross contamination are better debrided and left open for delayed primary closure at 3–5 days.

Never close a wound under tension, over a haematoma, or with dead tissue left in it. Never close a wound that cannot be adequately cleaned.`,
        },
        {
          title: `The reconstructive ladder`,
          content: `When direct closure is not possible, options are considered in order of increasing complexity, though the modern surgeon picks the rung that gives the best result rather than always starting at the bottom (the "reconstructive elevator").

| Rung | Option | Typical use |
|---|---|---|
| 1 | Healing by secondary intention | Small wounds, concave areas, contaminated wounds |
| 2 | Direct (primary) closure | Clean wounds without tissue loss |
| 3 | Delayed primary closure | Contaminated wounds |
| 4 | Negative pressure wound therapy | Bridging large or complex wounds to closure |
| 5 | Split-thickness skin graft | Large clean granulating wounds |
| 6 | Full-thickness skin graft | Face, hand, over joints |
| 7 | Local flaps | Exposed bone without periosteum, tendon without paratenon, joints, implants |
| 8 | Regional and distant pedicled flaps | Larger defects where local tissue is insufficient |
| 9 | Free tissue transfer | Complex defects; requires microsurgery |

Skin grafts need a vascularised bed. They will not take on bare cortical bone, bare tendon, cartilage without perichondrium, or irradiated or infected tissue. Such beds need flaps.`,
        },
        {
          title: `How a skin graft takes`,
          content: `A skin graft has no blood supply of its own and survives only by what the bed gives it. Take occurs in three overlapping stages:

1. **Serum imbibition** (first 24–48 hours): the graft absorbs plasma-like fluid from the bed by capillary action and is held by a thin fibrin layer.
2. **Inosculation** (from about 48–72 hours): cut vessels in the graft align with and connect to capillary buds from the bed.
3. **Revascularisation and organisation** (from about the fourth or fifth day): new vessels grow into the graft and fibroblasts anchor it to the bed with collagen.

Anything that separates the graft from the bed in the first few days stops this process. The main causes of graft failure are **haematoma or seroma**, **shear** (movement between graft and bed), **infection** (particularly beta-haemolytic streptococci, which can destroy a graft even in small numbers) and a **poor bed**. Prevention follows directly: meticulous haemostasis, meshing or fenestrating the graft to let fluid escape, a tie-over or bolster dressing or NPWT to fix it, splintage of nearby joints, and a bed free of streptococci before grafting.

Thin split-thickness grafts take more reliably than thick ones but contract more after healing (secondary contraction). Full-thickness grafts have more primary contraction when harvested, contract less once healed, and give a better colour and texture match on the face and hand, but they need an excellent bed.`,
        },
        {
          title: `Tetanus and antibiotic prophylaxis`,
          content: `Every wound is a potential portal for Clostridium tetani, and tetanus is still seen in Nigeria. Management depends on the wound and the immunisation history.

| Immunisation history | Clean minor wound | Tetanus-prone wound |
|---|---|---|
| Three or more doses, last within 5 years | Nothing further | Nothing further |
| Three or more doses, last 5–10 years ago | Nothing further | Booster dose of tetanus toxoid (Td) |
| Three or more doses, last over 10 years ago | Booster dose of tetanus toxoid (Td) | Booster dose; some guidelines (for example the UK) add immunoglobulin for high-risk wounds |
| Fewer than three doses, or unknown | Start or complete the primary course | Start or complete the course plus human tetanus immunoglobulin |

This table follows the US CDC scheme. A **tetanus-prone wound** is one contaminated with soil or faeces, a puncture, a crush or burn wound, a wound with devitalised tissue or a foreign body, or a wound presenting late (commonly more than six hours). The commonest error is to forget that a tetanus-prone wound needs a booster if the last dose was more than five years ago, not ten.

The usual prophylactic dose of human tetanus immunoglobulin is 250 IU intramuscularly, increased to 500 IU in some guidelines for heavily contaminated wounds or delayed presentation; it is given at a different site from the toxoid. National and international recommendations differ in detail, so follow the current local guideline.

Antibiotics are not a substitute for debridement. They are indicated for open fractures (started as soon as possible), bites, heavily contaminated wounds, wounds in immunocompromised or diabetic patients, and established infection. Routine antibiotics for clean, simple lacerations are not recommended.`,
        },
        {
          title: `Surgical technique that promotes healing`,
          content: `Most wounds a surgeon creates heal by primary intention, and their outcome depends largely on what happens in the operating theatre.

- Place incisions along relaxed skin tension lines where the operation allows.
- Handle tissues gently, using skin hooks or fine-toothed forceps on the dermis rather than crushing the epidermis.
- Preserve the blood supply of wound edges and avoid undermining in the wrong plane.
- Secure meticulous haemostasis, using diathermy precisely rather than charring tissue.
- Obliterate dead space without strangling tissue; use drains selectively.
- Evert skin edges; inverted edges heal with a depressed scar.
- Close without tension, bringing the dermis together with buried absorbable sutures so that skin sutures merely align the epidermis.
- Tie knots to approximate, not to strangle; oedema will tighten them.
- Choose the smallest suture that holds the tissue and remove skin sutures in good time to prevent cross-hatched track marks.`,
        },
        {
          title: `Timing of suture removal`,
          content: `| Site | Usual time to removal |
|---|---|
| Face and eyelids | 3–5 days |
| Scalp | 7–10 days |
| Neck | 5–7 days |
| Trunk and abdomen | 7–10 days |
| Upper limb | 7–10 days |
| Lower limb and over joints | 10–14 days |
| Back and sole of foot | 12–14 days |

Times are lengthened for patients on steroids, the malnourished, the elderly and wounds under tension. Skin tapes or a subcuticular absorbable suture avoid suture marks altogether.`,
        },
        {
          title: `Surgical site infection`,
          content: `Surgical site infection (SSI) is defined by the US Centers for Disease Control and Prevention as infection within 30 days of operation (90 days with an implant for some procedures), classified as superficial incisional, deep incisional, or organ/space. It is the commonest cause of impaired healing of surgical wounds.

Measures supported by the WHO global guidelines include bathing before surgery, avoiding razor shaving (clip if hair must be removed), alcohol-based chlorhexidine skin preparation, antibiotic prophylaxis given within 120 minutes before incision (with re-dosing for long operations), maintenance of normothermia and normoglycaemia, and not continuing prophylaxis after the operation simply to prevent SSI. A superficial SSI is treated by opening the wound, draining pus and dressing it, with antibiotics only if there is spreading cellulitis or systemic upset.`,
        },
      ],
    },
    {
      title: `Dressings and Negative Pressure Wound Therapy`,
      content: `A dressing should be chosen for what the wound needs at that moment, and the choice should change as the wound changes. No dressing heals a wound whose cause has not been corrected. The ideal dressing keeps the wound moist but not wet, absorbs excess exudate, protects against contamination, allows gas exchange, maintains wound temperature, is non-adherent and painless to remove, and is affordable.`,
      subsections: [
        {
          title: `Moist wound healing`,
          content: `Winter's experimental work in the early 1960s showed that wounds kept moist under an occlusive film epithelialised faster than wounds left to dry out under a scab. A moist environment allows keratinocytes to migrate, retains growth factors in wound fluid, promotes autolytic debridement and reduces pain. "Moist" is not "wet": excess exudate macerates surrounding skin, which must be protected with barrier preparations and absorbent dressings.`,
        },
        {
          title: `Choosing a dressing`,
          content: `| Dressing class | Properties | Best used for | Avoid in |
|---|---|---|---|
| Gauze (dry or saline-moistened) | Cheap, absorbent, adheres when dry | Packing cavities, mechanical debridement, low-resource settings | Granulating wounds where removal tears new tissue |
| Paraffin tulle and non-adherent contact layers | Non-stick interface | Skin graft sites, superficial wounds | Heavy exudate unless combined with absorbent pad |
| Semi-permeable films | Moisture vapour permeable, transparent | Closed incisions, cannula sites, superficial wounds | Heavily exuding or infected wounds |
| Hydrocolloids | Form a gel, occlusive, promote autolysis | Low to moderate exudate, sloughy shallow wounds | Infected wounds, heavy exudate |
| Hydrogels | Donate water to the wound | Dry necrotic or sloughy wounds needing autolytic debridement | Heavily exuding wounds |
| Alginates | Highly absorbent, haemostatic | Moderate to heavy exudate, bleeding wounds, cavities | Dry wounds |
| Foams | Absorbent, cushioning | Moderate to heavy exudate, around tubes, under compression | Dry wounds |
| Antimicrobial (silver, iodine, honey, PHMB) | Reduce bacterial burden | Critically colonised or locally infected wounds, short courses | Long-term routine use on clean wounds; iodine in thyroid disease or large areas |

**Honey** has a long history in West African wound care. Medical-grade honey has antibacterial, osmotic and autolytic properties and is inexpensive. A Cochrane review found that honey appears to heal partial-thickness burns faster than conventional dressings, while evidence for other wound types is less certain. Unprocessed honey can contain spores and should not replace sterile medical-grade products where these are available.`,
        },
        {
          title: `Debridement methods`,
          content: `| Method | How it works | Notes |
|---|---|---|
| Surgical (sharp) | Excision of dead tissue to bleeding viable tissue | Fastest and most thorough; essential for infected necrosis and wet gangrene |
| Autolytic | The body's own enzymes under a moist dressing | Painless, slow; contraindicated in infected or ischaemic necrosis |
| Mechanical | Wet-to-dry gauze, irrigation, monofilament pads | Non-selective, painful |
| Enzymatic | Topical proteolytic enzymes | Expensive, limited availability |
| Biological (larval) | Sterile maggots of Lucilia sericata | Selective and effective; limited availability |

Dry, stable eschar on an ischaemic heel or toe should usually be kept dry and left alone until blood supply has been assessed and, if possible, restored; debriding it may convert a stable lesion into an infected, non-healing wound.`,
        },
        {
          title: `Negative pressure wound therapy`,
          content: `Negative pressure wound therapy (NPWT), introduced into wide practice by Argenta and Morykwas in the late 1990s, applies sub-atmospheric pressure to the wound through a foam or gauze filler under an airtight film. The standard setting is continuous negative pressure of about 125 mmHg, though lower pressures are used for skin grafts, children and painful wounds.

**Mechanisms**: removal of exudate and oedema, macrodeformation (drawing wound edges together), microdeformation of cells that stimulates proliferation and angiogenesis, promotion of granulation tissue, and a closed, moist environment.

**Indications**: large open wounds after debridement, open fractures awaiting definitive cover, dehisced sternal and abdominal wounds, fasciotomy wounds, securing split-skin grafts on irregular beds, diabetic foot wounds after surgical debridement, and as a bridge to reconstruction. Closed-incision NPWT is used on selected high-risk incisions.

**Contraindications**: untreated osteomyelitis, malignancy in the wound, untreated coagulopathy, exposed major vessels, anastomoses or organs without a protective layer, necrotic tissue with eschar, and non-enteric unexplored fistulae.

**Low-cost systems**: where commercial devices are unaffordable, improvised NPWT using sterile gauze or foam, a perforated drain, adhesive film and wall or portable suction has been described and used in many low-resource centres, including in Nigeria. Pressure must be monitored and the seal checked regularly; bleeding is the most dangerous complication.`,
        },
      ],
    },
    {
      title: `Chronic Wounds`,
      content: `A chronic wound is one that has failed to proceed through an orderly and timely repair process. Almost every chronic wound has an underlying cause that, if not corrected, will defeat the best dressing. The molecular environment of a chronic wound is characterised by persistent inflammation, high levels of pro-inflammatory cytokines and MMPs, low levels of TIMPs, degraded growth factors, senescent fibroblasts that respond poorly to stimuli, and bacterial **biofilm**, a structured community of bacteria in a protective matrix that resists antibiotics and host defences.`,
      subsections: [
        {
          title: `Wound bed preparation and TIME`,
          content: `Wound bed preparation is the management of the wound to accelerate endogenous healing or to make other measures effective. It is commonly organised by the **TIME** framework:

| Letter | Problem | Intervention |
|---|---|---|
| T | Tissue: non-viable or deficient | Debridement (surgical, autolytic, mechanical, biological) |
| I | Infection or inflammation | Cleansing, debridement, topical antimicrobials, systemic antibiotics for invasive infection, biofilm disruption |
| M | Moisture imbalance | Absorbent dressings for wet wounds, hydrating dressings for dry ones, compression for venous oedema |
| E | Edge of wound: non-advancing or undermined | Reassess cause, debride edges, biopsy, consider grafting, NPWT or advanced therapies |

TIME is always applied after the cause has been addressed: offloading for the diabetic or pressure ulcer, compression for the venous ulcer, revascularisation for the arterial ulcer, and correction of systemic factors.`,
        },
        {
          title: `Bacterial burden: colonisation to infection`,
          content: `Every open wound contains bacteria, and their presence alone does not mean infection. It is more useful to think of a continuum, as described by the International Wound Infection Institute:

| Stage | What is happening | Usual response |
|---|---|---|
| Contamination | Bacteria present but not multiplying | Cleansing |
| Colonisation | Bacteria multiplying without host injury | Cleansing; no antibiotics |
| Local infection (once called critical colonisation) | Delayed healing, friable bleeding granulation, increasing exudate, odour, new pain, pocketing | Cleansing, debridement, short course of topical antimicrobial |
| Spreading infection | Cellulitis, lymphangitis, crepitus, wound breakdown | Systemic antibiotics, debridement |
| Systemic infection | Sepsis, fever, organ dysfunction | Resuscitation, systemic antibiotics, source control |

A classical quantitative figure, from older studies of wound closure and graft take, is that more than about 10⁵ organisms per gram of tissue is associated with failure of wound closure and graft loss. Quantitative tissue culture is rarely available in practice, so the decision rests mainly on clinical signs. Beta-haemolytic streptococci are the exception: they can destroy a graft at much lower counts, so a positive streptococcal culture is treated before grafting.

Antiseptics should be used with judgement. Strong solutions such as hydrogen peroxide, undiluted povidone-iodine and hypochlorite can damage fibroblasts and keratinocytes in laboratory studies, although their clinical harm in short courses is debated. Use them for contaminated or infected wounds, for short periods, and change to simple cleansing once the wound is clean.`,
        },
        {
          title: `Common chronic ulcers compared`,
          content: `| Feature | Venous ulcer | Arterial ulcer | Neuropathic (diabetic) ulcer | Pressure injury |
|---|---|---|---|---|
| Site | Gaiter area, especially above medial malleolus | Toes, heel, shin, pressure points | Plantar metatarsal heads, toes, heel | Sacrum, heels, ischium, trochanters, occiput |
| Edge | Sloping, irregular | Punched out | Punched out with surrounding callus | Variable, may be undermined |
| Base | Granulation or slough, shallow | Pale, necrotic, may expose tendon | Often deep, may probe to bone | From intact non-blanching skin to deep cavity |
| Pain | Moderate, eased by elevation | Severe, worse on elevation, rest pain | Often painless | Variable, absent if insensate |
| Surrounding skin | Oedema, pigmentation, lipodermatosclerosis, eczema | Shiny, hairless, cold, absent pulses | Dry, warm, callus, deformity | Erythema, maceration |
| Key treatment | Compression once arterial disease excluded | Revascularisation | Offloading, debridement, infection control, glycaemic control | Pressure relief, repositioning, support surfaces, nutrition |

Compression is the cornerstone of venous ulcer care, but it can cause necrosis in an ischaemic limb. Full compression is generally reserved for patients with an ankle-brachial pressure index of at least about 0.8; reduced compression may be used with specialist supervision at intermediate values, and compression is avoided when the index is below about 0.5.`,
        },
        {
          title: `Diabetic foot ulcer`,
          content: `The diabetic foot ulcer results from **neuropathy** (loss of protective sensation, motor deformity and dry autonomic skin), **ischaemia** and **infection**, often together. The Wagner grading and the University of Texas classification are widely taught; current guidance from the International Working Group on the Diabetic Foot (IWGDF) recommends SINBAD (site, ischaemia, neuropathy, bacterial infection, area, depth) for communication between clinicians, the IWGDF/IDSA grades for infection, and WIfI (wound, ischaemia, foot infection) when peripheral arterial disease is present.

| Wagner grade | Description |
|---|---|
| 0 | Intact skin, foot at risk (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess or osteomyelitis |
| 4 | Localised gangrene (forefoot or heel) |
| 5 | Gangrene of the whole foot |

Management rests on offloading (total contact cast or removable walker made non-removable where possible), sharp debridement of callus and dead tissue, urgent surgical drainage of deep infection, antibiotics guided by tissue culture, assessment and treatment of ischaemia, glycaemic control and foot care education. A deep foot infection in a diabetic patient is a surgical emergency.`,
        },
        {
          title: `Pressure injuries`,
          content: `Pressure injuries result from sustained pressure, usually over a bony prominence, often with shear. They are common in patients with spinal cord injury, stroke, critical illness and the frail elderly. The international guideline of the NPIAP, EPUAP and PPPIA stages them as follows.

| Stage | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema |
| Stage 2 | Partial-thickness skin loss with exposed dermis |
| Stage 3 | Full-thickness skin loss; fat visible; no bone, tendon or muscle exposed |
| Stage 4 | Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar |
| Deep tissue pressure injury | Persistent non-blanchable deep red, maroon or purple discolouration |

Prevention is far easier than cure: risk assessment, two-hourly turning or an appropriate schedule, pressure-redistributing mattresses, heel offloading, management of moisture and incontinence, and nutrition. Established stage 3 and 4 injuries may need debridement, NPWT and flap reconstruction once the patient's condition, nutrition and continence are optimised.`,
        },
        {
          title: `Malignant change in chronic wounds`,
          content: `**Marjolin ulcer** is a malignant tumour, most often a well-differentiated squamous cell carcinoma, arising in a chronic wound or scar, classically an old burn scar, a long-standing leg ulcer or the sinus of chronic osteomyelitis. It typically appears after many years. Warning signs are a change in a long-standing ulcer: rolled or everted edges, exuberant granulation, contact bleeding, increasing pain or odour, and enlarged regional lymph nodes. Any chronic ulcer that changes character, or that has failed to heal despite correct treatment, should be biopsied from the edge, with multiple samples where the lesion is large. Treatment is wide excision with reconstruction, or amputation where necessary, and management of nodes according to staging.`,
        },
      ],
    },
    {
      title: `Abnormal Healing: Dehiscence, Scars and Contractures`,
      content: `Healing can fail in two opposite directions: too little (dehiscence, chronic wounds) or too much (hypertrophic scars and keloids).`,
      subsections: [
        {
          title: `Wound dehiscence`,
          content: `**Abdominal wound dehiscence** usually presents between the fifth and tenth days. The classical warning sign is a serosanguinous ("pink") discharge from an apparently intact wound, which precedes evisceration. Management is to reassure the patient, cover the bowel with sterile saline-soaked packs, resuscitate, and return to theatre for closure with mass closure technique (sometimes with tension sutures) or temporary abdominal closure with NPWT if the abdomen cannot be closed safely. Correct the underlying factors: infection, malnutrition, anaemia, raised intra-abdominal pressure and uraemia.

**Skin dehiscence** without fascial failure is usually due to infection or haematoma and is treated by opening and draining the wound, allowing secondary healing or delayed closure.`,
        },
        {
          title: `Hypertrophic scars and keloids`,
          content: `Both result from excess collagen deposition associated with prolonged inflammation in the reticular dermis. They must be distinguished because their behaviour and treatment differ.

| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Boundaries | Confined to the original wound | Extends beyond the original wound into normal skin |
| Onset | Within weeks of injury | May appear months after injury |
| Natural course | Often improves and flattens over 1–2 years | Rarely regresses; tends to grow |
| Sites | Anywhere, especially across joints and under tension | Earlobes, presternal area, shoulders, upper back, jaw line |
| Genetic and racial factors | Less marked | Familial tendency; more common in people with darker skin |
| Collagen | Fine, parallel type III fibres, nodules with myofibroblasts | Thick, hyalinised, disorganised type I and III bundles, few myofibroblasts |
| Recurrence after excision alone | Low if tension corrected | High |

**Treatment options**: silicone gel or sheeting, pressure therapy (especially burn scars), intralesional corticosteroid (triamcinolone acetonide, commonly 10–40 mg/mL, repeated at intervals of about four weeks), surgical excision combined with an adjuvant (intralesional steroid or postoperative radiotherapy), cryotherapy, intralesional 5-fluorouracil, and laser therapy. Excision of a keloid without adjuvant therapy has a high recurrence rate and can produce a larger keloid. Side effects of steroid injection include skin atrophy, hypopigmentation (conspicuous in dark skin) and telangiectasia.

**Assessing scars.** For research, audit and serial review, scars can be scored with validated tools such as the Vancouver Scar Scale (pigmentation, vascularity, pliability and height) or the Patient and Observer Scar Assessment Scale (POSAS), which adds the patient's own view of itch, pain and appearance. Serial photographs with a ruler are a practical substitute when scales are not used.`,
        },
        {
          title: `Contractures`,
          content: `Contractures develop when a scar crosses a flexion crease or a free margin and shortens during contraction and maturation. They are common after burns in children treated late or without splintage and physiotherapy. Prevention includes early excision and grafting of deep burns, splinting in the position of function or anti-deformity position, pressure garments and active physiotherapy. Established contractures are released surgically and the resulting defect is resurfaced with Z-plasties, local flaps or skin grafts (full-thickness grafts contract less), followed by splintage and therapy.`,
        },
      ],
    },
    {
      title: `Special Groups, Resource-Limited Practice and Prognosis`,
      content: `The biology of healing is the same in everyone, but its pace, risks and the practicalities of care differ between patient groups and settings.`,
      subsections: [
        {
          title: `Children`,
          content: `Children heal quickly with a vigorous inflammatory response and generally good vascularity, but they form more hypertrophic scars, and growth can turn a minor scar across a joint into a significant contracture. Wound care often requires sedation or general anaesthesia to allow proper cleaning. Absorbable skin sutures or tissue adhesive avoid the distress of suture removal. Non-accidental injury must be considered when the pattern or history does not fit. Burns in children deserve particular attention because of fluid shifts, the risk of contracture with growth and the frequency of late presentation in our setting.`,
        },
        {
          title: `The elderly`,
          content: `Ageing skin has a thinner epidermis and dermis, flatter dermo-epidermal junction, fewer fibroblasts and reduced vascularity. Inflammation and proliferation are slower, though the final quality of the scar is often good, with less hypertrophic scarring. Skin tears from minor trauma are common and are best managed by replacing the flap and securing it with adhesive strips rather than sutures. Comorbidity, malnutrition, immobility and polypharmacy (steroids, anticoagulants) compound the risk of pressure injuries and poor healing.`,
        },
        {
          title: `Pregnancy`,
          content: `Healthy pregnant women heal normally. The commonest surgical wound in pregnancy is the caesarean section incision, whose infection risk rises with obesity, prolonged labour, ruptured membranes, emergency operation, anaemia and diabetes. Drug choices must be compatible with pregnancy and breastfeeding: povidone-iodine on large areas and some antibiotics such as tetracyclines are avoided, while tetanus toxoid is safe and recommended. Striae gravidarum and hypertrophic changes in caesarean scars are common causes of concern and can be addressed with the same scar measures used elsewhere.`,
        },
        {
          title: `Wound care in resource-limited settings`,
          content: `Many patients in Nigeria pay out of pocket for dressings, antibiotics and theatre consumables. Good outcomes do not depend on expensive products; they depend on principles applied consistently.

- **Clean water and copious irrigation**: clean drinkable tap water is as effective as sterile saline for cleaning most acute wounds.
- **Thorough debridement in theatre** once, rather than repeated painful dressing changes on the ward.
- **Simple dressings used correctly**: saline-moistened gauze, paraffin gauze, and medical-grade honey or sugar paste are affordable options.
- **Improvised NPWT** with wall suction for selected large wounds, with careful monitoring.
- **Early split-skin grafting** of clean granulating wounds to shorten admission.
- **Nutrition**: locally available protein sources and supplementation for malnourished patients.
- **Glycaemic control and foot care education** for diabetic patients, who often present late.
- **Patient and family education** against the application of herbs, toothpaste, palm oil or animal dung to wounds, a frequent cause of infection and tetanus.
- **Prevention**: helmet and road safety campaigns, safe cooking fuel, pressure-area care in spinal injury, and tetanus immunisation.

Delay in presentation and early self-discharge on financial grounds are common, so plan treatment to give the most benefit within the shortest admission, and arrange clinic follow-up that the patient can actually attend.`,
        },
        {
          title: `Prognosis and outcomes`,
          content: `Most acute wounds in healthy patients heal predictably: a sutured incision is sealed in 48 hours, can have its sutures removed within one to two weeks, and matures over about a year. Open wounds heal at a rate determined by their size, site, blood supply and the patient's general condition.

The prognosis of a chronic wound depends on whether the cause can be corrected. A venous ulcer often heals with good compression, though recurrence is common unless compression continues and venous surgery is considered. A neuropathic diabetic foot ulcer with good perfusion and proper offloading frequently heals; one with ischaemia and deep infection carries a real risk of amputation, and patients who have had a diabetic foot ulcer have a high lifetime risk of further ulceration and reduced survival. Pressure injuries heal slowly and recur if the pressure is not relieved.

Indicators that a wound will heal include a reduction in area over the first few weeks of correct treatment, healthy red granulation, an advancing epithelial edge and reducing exudate. A wound that is not getting smaller after about four weeks of appropriate treatment should prompt reassessment of its cause, infection, blood supply and the possibility of malignancy.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Wound healing proceeds through four overlapping phases: haemostasis, inflammation, proliferation and remodelling.`,
    `The platelet starts the healing cascade through growth factors from its alpha granules, not only by stopping bleeding.`,
    `The macrophage is the most important cell for healing; neutrophils are dispensable in a clean wound.`,
    `Fibroblasts predominate in the proliferative phase; collagen hydroxylation needs oxygen, iron, alpha-ketoglutarate and vitamin C.`,
    `Early wound collagen is rich in type III; mature scar is mainly type I, cross-linked by copper-dependent lysyl oxidase.`,
    `A scar reaches about 20% of normal strength at three weeks and never more than about 80%.`,
    `Contraction (myofibroblasts) shrinks open wounds; contracture is the pathological deformity it can cause across joints.`,
    `Moist, not wet, wounds epithelialise fastest; a closed incision is sealed by epithelium within 24–48 hours.`,
    `Infection, ischaemia, necrotic tissue, foreign bodies, diabetes, malnutrition, steroids and smoking are the main causes of failed healing.`,
    `Every chronic wound has a cause; correct it first, then prepare the wound bed using TIME.`,
    `Biopsy any chronic ulcer that changes character or fails to heal, to exclude Marjolin ulcer.`,
    `Keloids extend beyond the original wound and recur after excision alone; hypertrophic scars stay within it and often regress.`,
  ],

  examTips: [
    `When asked for the "phases of wound healing", name all four, give approximate timings, and name the dominant cell and key mediators of each.`,
    `Distinguish clearly between contraction and contracture, repair and regeneration, and hypertrophic scar and keloid; examiners use these pairs repeatedly.`,
    `In a long case of a chronic leg ulcer, always state the cause, the ankle-brachial pressure index before compression, and the need for edge biopsy if atypical.`,
    `For factors affecting healing, structure your answer as local and systemic, and give the mechanism for each, not just a list.`,
    `Know the biochemistry: vitamin C for prolyl and lysyl hydroxylase, copper for lysyl oxidase, zinc as a cofactor for metalloenzymes.`,
    `Quote the reconstructive ladder and explain why a skin graft fails on bare bone, bare tendon and irradiated or infected beds.`,
    `For abdominal wound dehiscence, describe the pink serous discharge warning sign, immediate management, and both technical and patient risk factors.`,
  ],

  clinicalPearls: [
    `A serosanguinous discharge from an intact abdominal wound around the fifth to eighth day is a burst abdomen until proved otherwise.`,
    `The commonest reason a "good dressing" fails is that nobody treated the cause: compression for venous ulcers, offloading for diabetic and pressure ulcers, revascularisation for ischaemia.`,
    `A dry black eschar on an ischaemic toe or heel is best kept dry until perfusion is assessed; debriding it may produce a wet, infected, non-healing wound.`,
    `Do not chase a positive surface swab from a clean-looking granulating wound; every open wound is colonised. Treat the patient, not the swab.`,
    `In a diabetic foot, a probe that reaches bone means osteomyelitis until proved otherwise, and a deep plantar infection needs surgical drainage the same day.`,
    `Excising a keloid without an adjuvant frequently makes it worse; plan steroid injection or radiotherapy before you pick up the knife.`,
    `Copious irrigation with clean tap water and a thorough debridement in theatre do more for a contaminated wound than any antibiotic.`,
    `In darker skin, warn the patient before steroid injection about hypopigmentation, which can be more troublesome than the original scar.`,
  ],

  commonMistakes: [
    `Closing a contaminated or devitalised traumatic wound primarily under tension, instead of debriding and planning delayed closure.`,
    `Applying compression bandages to a leg ulcer without first measuring the ankle-brachial pressure index.`,
    `Treating hypoalbuminaemia with albumin infusions instead of addressing nutrition and the underlying illness.`,
    `Prescribing prolonged systemic antibiotics for colonised chronic wounds without clinical infection, while neglecting debridement.`,
    `Continuing to dress a chronic ulcer for months without biopsy, missing a Marjolin ulcer.`,
    `Removing sutures too early in patients on steroids or with malnutrition, or too late on the face, leaving track marks.`,
    `Placing split-skin grafts on bare tendon, bone or irradiated beds where they cannot take.`,
    `Forgetting tetanus prophylaxis, especially in patients who have applied traditional remedies to their wounds, or applying the ten-year booster rule to a tetanus-prone wound, which needs a booster if the last dose was over five years ago.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on wounds, tissue repair and scars, and surgical infection.`,
    `Brunicardi FC, Andersen DK, Billiar TR, et al., editors. Schwartz's Principles of Surgery. 11th ed. New York: McGraw-Hill; 2019. Chapter: Wound Healing.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022. Chapter: Wound Healing.`,
    `Singer AJ, Clark RAF. Cutaneous wound healing. N Engl J Med. 1999;341(10):738–746.`,
    `Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.`,
    `Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.`,
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.`,
    `Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.`,
    `Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. 3rd ed. 2019.`,
    `International Working Group on the Diabetic Foot. IWGDF Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023 update.`,
    `Jull AB, Cullum N, Dumville JC, Westby MJ, Deshpande S, Walker N. Honey as a topical treatment for wounds. Cochrane Database Syst Rev. 2015;(3):CD005083.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Centers for Disease Control and Prevention. Tetanus. In: Epidemiology and Prevention of Vaccine-Preventable Diseases (the Pink Book). Atlanta: CDC; current edition.`,
    `Ogawa R. Keloid and hypertrophic scars are the result of chronic inflammation in the reticular dermis. Int J Mol Sci. 2017;18(3):606.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 25-year-old man has an elective inguinal hernia repair. On the third postoperative day the wound edges are mildly red and slightly swollen, without discharge, and he is afebrile. Which cell type predominates in the wound at this time and is most essential for normal progression of healing?`,
      options: [
        `Neutrophil`,
        `Macrophage`,
        `Fibroblast`,
        `Myofibroblast`,
        `T lymphocyte`,
      ],
      correctAnswer: 1,
      explanation: `By 48–72 hours macrophages replace neutrophils as the predominant inflammatory cell, and they are essential: macrophage-depleted wounds show poor debridement, fibroplasia and angiogenesis. Neutrophils peak earlier, at about 24–48 hours, and are not essential in a clean wound. Fibroblasts become dominant later, from about the fifth to seventh day. Myofibroblasts drive contraction in open wounds, and lymphocytes arrive later and play a regulatory role. The mild redness described is normal inflammation, not infection.`,
    },
    {
      id: 'q2',
      question: `A 40-year-old woman with poor dietary intake who has lived for months on cassava and little else presents with bleeding gums, perifollicular haemorrhages and reopening of an old appendicectomy scar. Which enzymatic step in collagen synthesis is most directly impaired?`,
      options: [
        `Cleavage of procollagen terminal peptides`,
        `Glycosylation of hydroxylysine residues`,
        `Copper-dependent cross-linking of fibrils`,
        `Hydroxylation of proline and lysine residues`,
        `Transcription of the type I collagen gene`,
      ],
      correctAnswer: 3,
      explanation: `This is scurvy. Vitamin C is the cofactor for prolyl and lysyl hydroxylase, which hydroxylate proline and lysine in procollagen chains; without hydroxylation the triple helix is unstable and collagen is weak, so old scars can reopen. Lysyl oxidase cross-linking is copper-dependent, not vitamin C dependent. Terminal peptide cleavage occurs outside the cell by procollagen peptidases. Glycosylation follows hydroxylation but is not the primary defect, and gene transcription is not the main site of the deficiency.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old man had a laparotomy for a perforated typhoid ileum 3 weeks ago. He asks when his wound will be as strong as normal tissue so that he can return to lifting bags of cement. What is the best answer about his abdominal scar?`,
      options: [
        `It now has about one-fifth of normal strength and will never regain full strength`,
        `It now has about half of normal strength and will be fully normal by 3 months`,
        `It has reached its maximum strength because collagen content peaks at 3 weeks`,
        `It now has about 80% of normal strength and lifting is safe`,
        `Its strength depends only on the sutures until 6 months have passed`,
      ],
      correctAnswer: 0,
      explanation: `At three weeks a wound has roughly 20% of the tensile strength of unwounded tissue, and even after maturation it never exceeds about 80%. Collagen content peaks at about 2–3 weeks, but strength keeps rising for months through cross-linking and reorganisation, so option C confuses content with strength. Option B is wrong because full strength is never regained. Option D overstates strength at this stage. Sutures carry the load mainly in the first week, not for six months.`,
    },
    {
      id: 'q4',
      question: `A 9-year-old girl sustained a deep partial-thickness scald to the front of the elbow 4 months ago. It was treated at home with dressings and healed by secondary intention. She now cannot fully extend the elbow because of a tight band of scar. Which process primarily produced the healing that led to this deformity?`,
      options: [
        `Re-epithelialisation from hair follicles`,
        `Type III collagen synthesis by keratinocytes`,
        `Fibrin deposition in the provisional matrix`,
        `Excess angiogenesis driven by VEGF`,
        `Myofibroblast-mediated wound contraction`,
      ],
      correctAnswer: 4,
      explanation: `Open wounds shrink by contraction, mediated by myofibroblasts expressing alpha-smooth muscle actin under TGF-β stimulation. Across a flexion crease this normal process produces a contracture. Re-epithelialisation resurfaces the wound but does not shorten it. Collagen is made by fibroblasts, not keratinocytes. The provisional fibrin matrix is a scaffold in the early phase and does not cause late shortening. Angiogenesis provides granulation tissue but is not the mechanism of contracture.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old woman presents 3 hours after a clean kitchen-knife cut on the palm of her hand. The wound is 3 cm long and has clean edges. Finger flexion and sensation are normal. After irrigation, what is the most appropriate method of healing to aim for?`,
      options: [
        `Secondary intention with daily saline dressings`,
        `Delayed primary closure after 3–5 days`,
        `Primary intention with direct suture closure`,
        `Split-thickness skin graft`,
        `Negative pressure wound therapy`,
      ],
      correctAnswer: 2,
      explanation: `A clean, fresh, incised wound without tissue loss, seen early, should be closed primarily after irrigation and assessment of underlying structures. Healing by secondary intention would be slow and leave a worse scar in a functional area. Delayed primary closure is reserved for contaminated wounds. Skin grafting is for wounds with tissue loss that cannot be closed directly, and NPWT is for large or complex open wounds, neither of which applies here.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old commercial motorcyclist presents 10 hours after a crash with a 15 cm contaminated laceration of the leg containing road grit, with a dusky skin flap. Tibia is intact. After resuscitation, what is the best wound management?`,
      options: [
        `Debridement in theatre, leave open, and plan delayed primary closure`,
        `Irrigation in the emergency room and immediate primary suture`,
        `Immediate split-thickness skin graft after irrigation`,
        `Oral antibiotics and daily dressings without debridement`,
        `Primary closure of the flap over a suction drain`,
      ],
      correctAnswer: 0,
      explanation: `A heavily contaminated wound many hours old with devitalised tissue needs formal debridement in theatre and should be left open, with delayed primary closure at 3–5 days once clean. Primary closure, with or without a drain, risks infection and flap necrosis because dead tissue and grit remain. A skin graft will not take on a contaminated bed. Antibiotics with dressings alone do not remove the source of infection; antibiotics are no substitute for debridement.`,
    },
    {
      id: 'q7',
      question: `A 62-year-old man on prednisolone 20 mg daily for chronic obstructive pulmonary disease had a midline laparotomy 7 days ago. The nurse reports a large amount of pink, watery fluid soaking his dressing although the skin sutures appear intact. What is the most likely diagnosis?`,
      options: [
        `Superficial wound infection`,
        `Wound seroma`,
        `Anastomotic leak`,
        `Subcutaneous haematoma`,
        `Impending fascial dehiscence`,
      ],
      correctAnswer: 4,
      explanation: `A serosanguinous (pink) discharge from an apparently intact wound around the fifth to tenth day is the classical warning sign of abdominal wound dehiscence, especially in a patient on steroids. Superficial infection produces erythema and pus. A seroma gives clear straw-coloured fluid, usually without this volume or timing pattern in a midline wound. A haematoma produces dark blood and swelling. An anastomotic leak presents with peritonitis or enteric content in a drain rather than pink fluid through the wound.`,
    },
    {
      id: 'q8',
      question: `A 58-year-old woman with type 2 diabetes has a 3 cm ulcer under the first metatarsal head for 4 months. It is surrounded by thick callus and is painless. Foot pulses are palpable. A sterile metal probe touches hard gritty tissue at the base. What is the most likely complication present?`,
      options: [
        `Charcot neuroarthropathy`,
        `Osteomyelitis of the metatarsal head`,
        `Squamous cell carcinoma`,
        `Critical limb ischaemia`,
        `Septic arthritis of the ankle`,
      ],
      correctAnswer: 1,
      explanation: `A positive probe-to-bone test in a diabetic foot ulcer strongly suggests osteomyelitis, which should be confirmed with plain X-ray (later changes), MRI or bone biopsy. Charcot neuroarthropathy presents as a warm, swollen, deformed midfoot, often without ulcer. Malignant change is possible in long-standing ulcers but the probe finding points to bone infection. Palpable pulses argue against critical ischaemia. The ankle joint is remote from the first metatarsal head.`,
    },
    {
      id: 'q9',
      question: `A 65-year-old woman has a shallow ulcer above the medial malleolus with surrounding brown pigmentation, eczema and ankle oedema. You plan four-layer compression bandaging. What is the most important assessment before applying it?`,
      options: [
        `Wound swab for culture and sensitivity`,
        `Serum albumin concentration`,
        `Duplex scan of the deep veins`,
        `Ankle-brachial pressure index`,
        `Biopsy of the ulcer edge`,
      ],
      correctAnswer: 3,
      explanation: `Compression in an ischaemic leg can cause pressure necrosis and even limb loss, so arterial disease must be excluded first, most simply with the ankle-brachial pressure index; full compression is generally used when it is at least about 0.8. A swab is needed only if infection is clinically suspected. Albumin informs nutritional status but does not decide safety of compression. Duplex scanning guides venous surgery later. Biopsy is indicated for atypical or non-healing ulcers, not before starting standard treatment.`,
    },
    {
      id: 'q10',
      question: `A 26-year-old man has a firm, shiny, raised scar on his earlobe that developed 6 months after piercing. It has grown well beyond the original piercing site and itches. His mother has similar lesions. What is the most appropriate management?`,
      options: [
        `Simple surgical excision alone`,
        `Observation, as it will regress within 2 years`,
        `Excision combined with intralesional corticosteroid or postoperative radiotherapy`,
        `Excision and full-thickness skin graft`,
        `Topical antibiotic ointment`,
      ],
      correctAnswer: 2,
      explanation: `Growth beyond the original wound, late onset, earlobe site and family history make this a keloid. Excision alone has a high recurrence rate and may produce a larger lesion, so it should be combined with an adjuvant such as intralesional triamcinolone or postoperative radiotherapy. Spontaneous regression is a feature of hypertrophic scars, not keloids. Grafting adds a donor-site wound that may itself form a keloid. Antibiotics have no role because this is not an infection.`,
    },
    {
      id: 'q11',
      question: `A 70-year-old man has had a non-healing ulcer in a burn scar on his leg for 25 years. Recently the ulcer has enlarged, its edges have become raised and everted, it bleeds on contact and there is a firm inguinal lymph node. What is the most appropriate next step?`,
      options: [
        `Swab for culture and start oral antibiotics`,
        `Apply silver dressings and review in 4 weeks`,
        `Arrange split-skin grafting of the ulcer`,
        `Start negative pressure wound therapy`,
        `Take multiple biopsies from the ulcer edge`,
      ],
      correctAnswer: 4,
      explanation: `A changing ulcer in an old burn scar with everted edges, contact bleeding and lymphadenopathy suggests Marjolin ulcer, usually squamous cell carcinoma, and must be biopsied from the edge, with several samples for a large lesion. Antibiotics and silver dressings delay diagnosis. Grafting over an undiagnosed malignancy is inappropriate and will fail. NPWT is contraindicated in a wound with malignancy. Definitive treatment after confirmation is wide excision and nodal management.`,
    },
    {
      id: 'q12',
      question: `A 50-year-old man has a 20 × 15 cm open wound on the thigh after debridement of necrotising soft tissue infection. The bed is now covered by healthy red granulation tissue with no exposed bone or tendon. Which is the most appropriate way to achieve closure?`,
      options: [
        `Split-thickness skin graft`,
        `Free tissue transfer`,
        `Continued healing by secondary intention for several months`,
        `Direct primary closure`,
        `Full-thickness skin graft from the groin`,
      ],
      correctAnswer: 0,
      explanation: `A large, clean, granulating bed without exposed bone or tendon is ideal for a split-thickness skin graft, which shortens admission and avoids months of dressings. Free tissue transfer is reserved for defects with exposed vital structures or where grafts fail. Secondary healing of a wound this size would be very slow and lead to contracture. The defect is too large for direct closure. A full-thickness graft cannot cover this area and leaves a donor defect that itself needs closure.`,
    },
    {
      id: 'q13',
      question: `A 33-year-old woman has a heavily exuding venous ulcer with macerated surrounding skin. The wound bed is clean and granulating. Which dressing is most appropriate under her compression bandage?`,
      options: [
        `Hydrogel`,
        `Semi-permeable film`,
        `Foam or alginate dressing`,
        `Dry gauze packed firmly`,
        `Hydrocolloid wafer`,
      ],
      correctAnswer: 2,
      explanation: `Heavy exudate calls for an absorbent dressing; foams and alginates absorb large volumes and foams work well under compression. Hydrogels donate water and would worsen maceration. Films are for low-exudate or closed wounds. Hydrocolloids suit low to moderate exudate and can leak and macerate skin when exudate is heavy. Dry gauze adheres and damages granulation tissue on removal. The skin around the ulcer also needs a barrier preparation to protect against maceration.`,
    },
    {
      id: 'q14',
      question: `A 68-year-old man with peripheral arterial disease has a dry, black, firmly adherent eschar on the tip of his second toe. There is no surrounding cellulitis or fluctuance. The foot pulses are absent and the ankle-brachial index is 0.4. What is the best immediate management of the eschar?`,
      options: [
        `Sharp debridement of the eschar at the bedside`,
        `Keep it dry and protected while arranging vascular assessment for revascularisation`,
        `Apply hydrogel to soften and autolyse the eschar`,
        `Start negative pressure wound therapy`,
        `Apply four-layer compression to reduce oedema`,
      ],
      correctAnswer: 1,
      explanation: `Stable dry eschar on an ischaemic digit should be kept dry and protected; perfusion is too poor for a debrided wound to heal, and the priority is vascular assessment for revascularisation. Sharp debridement or hydrogel would convert dry necrosis into a wet, infected wound in an ischaemic foot. NPWT is contraindicated over eschar and in critical ischaemia. Compression is dangerous with an index this low and may cause further necrosis.`,
    },
    {
      id: 'q15',
      question: `A 28-year-old farmer has a deep puncture wound of the foot from a rusty, soil-covered farm implement, sustained 12 hours ago. He grew up in a rural village and does not know whether he has ever been vaccinated against tetanus; he has no vaccination card. After debridement, what is the most appropriate tetanus prophylaxis?`,
      options: [
        `No prophylaxis, because the wound has been debrided`,
        `A single dose of tetanus toxoid only`,
        `Human tetanus immunoglobulin only`,
        `Tetanus toxoid (starting a primary course) and human tetanus immunoglobulin at separate sites`,
        `Oral metronidazole alone`,
      ],
      correctAnswer: 3,
      explanation: `A soil-contaminated puncture wound presenting late is tetanus-prone, and an unknown immunisation history is treated as unimmunised. He therefore needs passive protection now with human tetanus immunoglobulin and active immunisation started with toxoid, given at a different site, with the course completed later. Toxoid alone takes days to weeks to produce antibody. Immunoglobulin alone gives no lasting immunity. Debridement reduces but does not remove the risk. Antibiotics do not replace immunisation and immunoglobulin.`,
    },
    {
      id: 'q16',
      question: `A patient undergoing emergency laparotomy has a fascial closure performed. The registrar asks which feature of the closure most reduces the risk of later incisional hernia. Which is the best answer?`,
      options: [
        `Interrupted closure with large bites 3 cm from the edge`,
        `Closure with rapidly absorbable sutures`,
        `Tight knots that blanch the fascia`,
        `Continuous small bites with a suture length to wound length ratio of at least 4:1`,
        `Routine placement of tension sutures through all layers`,
      ],
      correctAnswer: 3,
      explanation: `Continuous closure with small tissue bites and a suture length to wound length ratio of at least 4:1 reduces incisional hernia and burst abdomen, because load is distributed and the fascia is not strangled. Rapidly absorbable sutures lose strength before the fascia has healed, which takes months. Tight knots cause ischaemia and cut through. Large interrupted bites include more muscle and fat and have not shown superiority. Tension sutures are reserved for selected high-risk or re-closure cases.`,
    },
    {
      id: 'q17',
      question: `A 55-year-old diabetic woman had a below-knee amputation for wet gangrene. On the fifth day the stump is opened for infection, debrided, and leaves a 12 cm cavity with moderate exudate. The bone is covered by muscle. Which is the most appropriate adjunct to accelerate granulation before closure?`,
      options: [
        `Negative pressure wound therapy`,
        `Hyperbaric oxygen therapy as first-line`,
        `Topical recombinant PDGF`,
        `Dry gauze changed once weekly`,
        `Hydrocolloid wafer`,
      ],
      correctAnswer: 0,
      explanation: `After adequate surgical debridement, NPWT removes exudate and oedema, draws the edges together and promotes granulation, making it a good bridge to closure of a large cavity. Hyperbaric oxygen is not first-line and is rarely available. Topical PDGF has modest benefit, mainly for small neuropathic ulcers. Dry gauze left for a week would be soaked and adherent. A hydrocolloid cannot fill a cavity or manage moderate exudate.`,
    },
    {
      id: 'q18',
      question: `A 45-year-old man has a split-thickness skin graft applied to a granulating wound on the forearm. On the fifth day most of the graft has failed. Which is the most likely cause?`,
      options: [
        `The graft was too thin`,
        `The donor site was the thigh`,
        `The wound had healthy granulation tissue`,
        `The graft was meshed`,
        `Haematoma or seroma under the graft`,
      ],
      correctAnswer: 4,
      explanation: `The commonest cause of skin graft failure is fluid, haematoma or seroma, separating the graft from the bed and preventing imbibition and inosculation. Infection (particularly streptococcal) and shearing are the other main causes. Thin grafts take more readily than thick ones. The thigh is a standard donor site. A healthy granulating bed is ideal for take. Meshing actually improves take by allowing fluid to escape and the graft to conform.`,
    },
    {
      id: 'q19',
      question: `A 24-year-old man with sickle cell anaemia has a painful ulcer above the lateral malleolus for 8 months. Pulses are normal. Which factor best explains why this wound is failing to heal?`,
      options: [
        `Deficient collagen hydroxylation from vitamin C deficiency`,
        `Excess TGF-β3 production`,
        `Microvascular occlusion and chronic tissue hypoxia`,
        `Copper deficiency impairing lysyl oxidase`,
        `Neuropathic loss of protective sensation`,
      ],
      correctAnswer: 2,
      explanation: `Sickle cell leg ulcers result from microvascular occlusion by sickled cells, chronic haemolytic anaemia and local hypoxia, often around the malleoli, sometimes with venous hypertension. Vitamin C and copper deficiency are not features of this presentation. TGF-β3 is associated with reduced scarring, not failure of healing. The ulcer is painful, which argues against a neuropathic mechanism. Management includes local wound care, compression where safe, rest and treatment of the anaemia.`,
    },
    {
      id: 'q20',
      question: `A 30-year-old woman has a clean, sutured abdominoplasty incision and asks when she may shower over the wound. Which biological event determines the answer?`,
      options: [
        `Completion of collagen cross-linking at about 3 weeks`,
        `Formation of an epithelial seal across the incision within about 48 hours`,
        `Peak neutrophil infiltration at about 24 hours`,
        `Onset of wound contraction at about 4–5 days`,
        `Replacement of type III by type I collagen at about 6 weeks`,
      ],
      correctAnswer: 1,
      explanation: `In a well-apposed incision, keratinocytes migrate across the gap and form an epithelial seal within 24–48 hours, after which the wound is largely protected from external contamination, so showering is usually allowed then. Cross-linking and collagen type change relate to strength, not to the barrier. Neutrophil infiltration is part of inflammation and has no bearing on the barrier. Contraction is a feature of open wounds, not sutured incisions.`,
    },
    {
      id: 'q21',
      question: `A paraplegic 32-year-old man has a sacral wound with full-thickness tissue loss. Subcutaneous fat is visible but no bone, tendon or muscle is exposed, and the base is not obscured by slough. How should this pressure injury be staged?`,
      options: [
        `Stage 3`,
        `Stage 2`,
        `Stage 4`,
        `Unstageable`,
        `Deep tissue pressure injury`,
      ],
      correctAnswer: 0,
      explanation: `Full-thickness skin loss with visible fat but no exposed bone, tendon or muscle is a stage 3 pressure injury in the NPIAP/EPUAP classification. Stage 2 is partial-thickness loss with exposed dermis. Stage 4 requires exposed fascia, muscle, tendon, ligament, cartilage or bone. Unstageable injuries are full-thickness but with the base obscured by slough or eschar. Deep tissue pressure injury describes intact or non-blanching discoloured skin over deeper damage.`,
    },
    {
      id: 'q22',
      question: `A 60-year-old man had a colonic anastomosis 5 days ago. He develops abdominal pain, fever and faeculent fluid in the drain. Why are anastomotic leaks most likely at this time?`,
      options: [
        `Fibroblast proliferation peaks and weakens the suture line`,
        `Epithelial migration has not yet begun`,
        `Collagen breakdown exceeds new synthesis while strength depends mainly on sutures`,
        `Type I collagen has been fully replaced by type III`,
        `Wound contraction pulls the anastomosis apart`,
      ],
      correctAnswer: 2,
      explanation: `In the first 3–4 days collagenase activity at the anastomosis is high, so existing collagen is degraded faster than new collagen is laid down; integrity depends on the sutures or staples, explaining the typical third to seventh day timing of leaks. Fibroblast proliferation strengthens rather than weakens. Mucosal epithelial migration begins early. Collagen changes from type III towards type I, not the reverse. Contraction is a feature of open wounds, not anastomoses.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old diabetic man has a painful, sloughy, moderately exuding pressure wound on the heel. Pulses are palpable. Using the TIME framework, which pairing of problem and intervention is correct?`,
      options: [
        `T (tissue): systemic antibiotics`,
        `I (infection): compression bandaging`,
        `M (moisture): sharp debridement`,
        `E (edge): hydrogel to dry wounds`,
        `T (tissue): debridement of slough`,
      ],
      correctAnswer: 4,
      explanation: `In TIME, T refers to non-viable or deficient tissue, treated by debridement, so removing slough is correct. Antibiotics belong to I (infection or inflammation), not T. Compression addresses oedema and moisture in venous disease, not infection. Moisture imbalance is managed with absorbent or hydrating dressings, not sharp debridement. E concerns a non-advancing edge, which needs reassessment, edge debridement or biopsy, not simply hydrogel. TIME is applied after the cause, here pressure, is offloaded.`,
    },
    {
      id: 'q24',
      question: `A 72-year-old woman scheduled for elective hernia repair smokes 20 cigarettes daily and asks why she must stop before surgery. Which mechanism best explains how smoking impairs wound healing?`,
      options: [
        `It increases collagen cross-linking, producing brittle scars`,
        `It causes vitamin C excess that inhibits hydroxylation`,
        `It accelerates re-epithelialisation, producing hypertrophic scars`,
        `Nicotine vasoconstriction and carbon monoxide reduce oxygen delivery to the wound`,
        `It stimulates macrophage switching to a reparative profile too early`,
      ],
      correctAnswer: 3,
      explanation: `Nicotine causes peripheral vasoconstriction, and carbon monoxide binds haemoglobin, reducing oxygen delivery; smoking also impairs neutrophil function. Tissue hypoxia impairs collagen hydroxylation, bacterial killing and epithelialisation, raising infection and dehiscence rates. Smoking tends to lower rather than raise vitamin C levels, and vitamin C supports rather than inhibits hydroxylation. It does not accelerate epithelialisation or cause premature macrophage switching, and increased cross-linking is not its mechanism.`,
    },
    {
      id: 'q25',
      question: `A 65-year-old malnourished man with a serum albumin of 22 g/L is due for delayed closure of a laparotomy wound. The team proposes daily intravenous albumin infusions to promote healing. What is the best response?`,
      options: [
        `Agree, because albumin is a direct substrate for collagen synthesis`,
        `Treat the malnutrition with enteral feeding and correct the underlying illness rather than infuse albumin`,
        `Delay closure until albumin exceeds 35 g/L with infusions`,
        `Give vitamin A megadoses, which reverse hypoalbuminaemia`,
        `Start parenteral nutrition immediately despite a working gut`,
      ],
      correctAnswer: 1,
      explanation: `Low albumin is a marker of malnutrition and systemic illness, not a direct cause of poor healing, and albumin infusion does not correct the underlying deficit or improve outcome. The right approach is nutritional support, enterally if the gut works, with treatment of sepsis and other illness. Albumin is not a substrate for collagen. Waiting for an infused albumin target is not meaningful. Vitamin A counters steroid effects, not hypoalbuminaemia. Parenteral nutrition is reserved for when the gut cannot be used.`,
    },
  ],
};

export default article;
