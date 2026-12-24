import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Rhinoplasty Fundamentals: Analysis, Anatomy and Operative Principles',
  overview: `Rhinoplasty is the operation that reshapes the nose, and it is widely regarded as the most demanding operation in aesthetic surgery. The nose sits in the centre of the face, so small errors of one or two millimetres are visible to everyone, and the operation must satisfy two masters at once: it must produce a nose that looks natural and in harmony with the rest of the face, and it must leave a nasal airway that works at least as well as before. Unlike most operations, the result is not seen on the table. The skin and soft tissue envelope redrapes slowly over the reshaped framework for a year or more, and every manoeuvre the surgeon makes interacts with every other through the support mechanisms of the nose. A cephalic trim alters tip rotation; a dorsal reduction alters the internal valve; an osteotomy alters the width of the middle vault. Success therefore depends on three things that are examined closely in the fellowship examinations: precise knowledge of anatomy and the mechanics of tip support, a disciplined and systematic analysis of the face and nose, and a logical operative plan in which each step addresses a defined problem.

For the senior resident preparing for the Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, rhinoplasty appears in several guises. The examiner may ask you to analyse a nose from photographs, to describe the blood supply relevant to the open approach, to explain the internal nasal valve and how spreader grafts work, to plan the correction of a post-traumatic deviated nose, to manage a septal haematoma, or to discuss augmentation of the broad, low-dorsum nose that is common in patients of African descent. You will also be expected to discuss the patient: motivation, expectations, body dysmorphic disorder and informed consent. In our setting the rhinoplasty patient is as likely to be a young man with a nose broken in a road traffic crash or an assault, a child with a cleft lip nasal deformity, or a patient with a saddle nose from infection or granulomatous disease, as a patient seeking purely cosmetic change.

This lecture begins with definitions and the population we treat, then describes the surgical anatomy and physiology of the nose, the consultation and nasal analysis, classification systems, investigations and documentation, perioperative care and anaesthesia, the open and endonasal approaches, the key operative manoeuvres for the septum, dorsum, bony vault, tip and alar base, augmentation techniques, postoperative care, complications and revision surgery, and finally special groups and practice in resource-limited settings.`,
  learningObjectives: [
    "Describe the layered anatomy, cartilaginous and bony framework, blood supply and tip support mechanisms of the nose, and relate them to safe dissection and preservation of support",
    "Explain nasal airflow physiology, the internal and external nasal valves and the causes of functional nasal obstruction after rhinoplasty",
    "Conduct a rhinoplasty consultation that assesses motivation, expectations and psychological suitability, including screening for body dysmorphic disorder",
    "Perform a systematic nasal analysis on frontal, lateral, oblique and basal views using accepted aesthetic proportions and adapt them to ethnicity and sex",
    "Compare the open and endonasal approaches and choose between them for a given deformity",
    "Describe the principles and steps of septoplasty and graft harvest, component dorsal reduction, spreader grafts, osteotomies, tip suture and grafting techniques and alar base surgery",
    "Plan augmentation of the low dorsum and underprojected tip using autologous cartilage, and discuss the role and risks of alloplastic implants",
    "Recognise, prevent and manage early and late complications, and plan revision rhinoplasty for common secondary deformities",
    "Adapt rhinoplasty practice to children, the elderly, pregnancy, trauma and resource-limited settings in West Africa",
  ],
  sections: [
    {
      title: 'Definitions, Scope and Historical Development',
      content: `**Rhinoplasty** is surgery to change the form of the external nose, with or without change in its function. **Septoplasty** is surgery on the nasal septum to improve the airway or to harvest cartilage, and **septorhinoplasty** combines the two. **Functional rhinoplasty** describes operations performed chiefly to correct nasal obstruction caused by structural problems of the external nose, such as valve collapse or a deviated framework. **Primary rhinoplasty** is the first operation on a nose; **secondary** or **revision rhinoplasty** is any later operation to correct a residual or new deformity, and it is technically harder because scarred tissue planes, depleted graft material and compromised blood supply all work against the surgeon.

Rhinoplasty is classified in practice by purpose rather than by technique:

- **Aesthetic (cosmetic) rhinoplasty**: reshaping a normal nose to the patient's wish.
- **Reconstructive rhinoplasty**: restoring a nose deformed by trauma, cleft lip, infection, granulomatous disease, tumour excision or previous surgery.
- **Functional rhinoplasty**: correcting airway obstruction arising from the framework of the nose.
- **Ethnic or ethnically sensitive rhinoplasty**: surgery in which the aim is to refine features while preserving ethnic identity, rather than to impose a single European template.

The history is worth knowing in outline because the examiner may ask about the origins of modern technique. Nasal reconstruction with a forehead flap is described in the ancient Indian text of Sushruta, and Tagliacozzi described the arm flap in sixteenth century Italy. Modern aesthetic rhinoplasty began with John Orlando Roe in the United States in the late nineteenth century, who described endonasal reduction to avoid external scars, and was systematised by Jacques Joseph in Berlin in the early twentieth century, who developed many reduction instruments still in use. For most of the twentieth century rhinoplasty was a reduction operation performed through endonasal incisions. The modern era has brought four major shifts: the popularisation of the open (external) approach from the 1970s onwards, which allowed direct visualisation and precise suture and graft techniques; the recognition by Sheen and others that overresection causes long-term deformity and obstruction, with the introduction of the spreader graft in 1984; the move from resection to **structural rhinoplasty**, in which the framework is reshaped and reinforced with autologous cartilage grafts and sutures; and, most recently, the revival of **preservation rhinoplasty**, in which the dorsum is lowered without disrupting the keystone area.

The guiding principle today can be summarised as: preserve what is good, reshape rather than resect, reconstruct what has been removed, and never sacrifice the airway for appearance.`,
    },
    {
      title: 'Epidemiology and the Patients We Treat',
      content: `Rhinoplasty is consistently among the most frequently performed aesthetic operations worldwide in the statistics published annually by the International Society of Aesthetic Plastic Surgery and the American Society of Plastic Surgeons. Most aesthetic patients are young adults, and women outnumber men in most aesthetic series, although the proportion of men is substantial. Septoplasty is among the commonest operations performed by otolaryngologists, and nasal fractures are the commonest facial fractures in most trauma series because the nose is the most prominent and least protected part of the facial skeleton.

Robust population data on rhinoplasty in Nigeria and West Africa do not exist, and you should not quote figures you cannot source. What can be said with confidence from clinical experience and the published literature is the following:

- Aesthetic rhinoplasty is a growing but still small part of plastic surgery practice in Nigeria, concentrated in private practice and in the larger cities.
- Reconstructive nasal surgery forms a large share of the workload in teaching hospitals: post-traumatic deformity after road traffic crashes, assault and falls; the cleft lip nasal deformity; and saddle and destructive deformities after infection, including leprosy, rhinoscleroma, noma, syphilis and tuberculosis, and granulomatous diseases such as granulomatosis with polyangiitis.
- Many patients present late, after fractures have united in a deviated position, which converts a simple closed reduction into a formal septorhinoplasty with osteotomies.
- Patients of African descent present a characteristic set of anatomical features that influence both analysis and technique, described below.

Some authorities caution that the variation in nasal form within Africa is as great as that between continents, and the phrase "the African nose" should not be used as if it described a single shape. Ofodile's anthropometric work in Black Americans described several distinct nasal types, and similar variation is evident in any Nigerian clinic.`,
      subsections: [
        {
          title: 'Features Common in Noses of African Descent',
          content: `The following features are frequent, though not universal, in patients of West African descent, and they explain why augmentation and structural grafting dominate rhinoplasty in this population while reduction dominates in many European series:

| Feature | Typical finding | Surgical implication |
|---|---|---|
| Skin and soft tissue | Thick, sebaceous, abundant fibrofatty tissue | Poor definition; slow resolution of swelling; risk of supratip fullness |
| Radix and dorsum | Low radix, low and broad dorsum | Dorsal augmentation often needed |
| Tip | Underprojected, broad, poorly defined | Strong structural support and grafts |
| Lower lateral cartilages | Small, thin, weak | Sutures alone may not hold; grafts needed |
| Columella | Short | Columellar strut or septal extension graft |
| Nasolabial angle | Often acute | Rotation may be needed |
| Alar base | Wide with alar flaring | Alar base or sill excision |
| Nostrils | Horizontally oriented, oval | Shape changes with projection |
| Septum | Often small cartilage | Limited donor graft; ear or rib cartilage |
| Scarring | Keloid and hypertrophic scar risk | Careful placement and closure; counsel |

The aim is refinement in harmony with the face: increased definition and projection with controlled narrowing of the alar base, rather than a narrow, high dorsum that looks out of place.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Nose',
      content: `The nose is a pyramid of bone and cartilage covered by a soft tissue envelope and lined by mucosa. Knowledge of its anatomy is the single most important foundation of rhinoplasty, because nearly every complication of the operation is anatomical in origin: loss of support, injury to blood supply, or disturbance of the valves.

Surface landmarks used in analysis are the **nasion** (the deepest point of the frontonasal suture region on the skeleton) and the soft tissue **radix**, the **rhinion** (the junction of the bony and cartilaginous dorsum), the **supratip**, the **tip-defining points** (the light reflexes produced by the domes), the **infratip lobule**, the **columella**, the **columella-lobular angle**, the **subnasale**, the **alar crease** and the **alar-facial groove**.`,
      subsections: [
        {
          title: 'The Soft Tissue Envelope',
          content: `The envelope has five layers: skin, a superficial fatty layer, a fibromuscular layer (the nasal superficial musculoaponeurotic system, continuous with the facial SMAS), a deep fatty layer containing loose areolar tissue, and the perichondrium or periosteum. The principal vessels and nerves run in or just above the fibromuscular layer. The correct plane of dissection in rhinoplasty is therefore **deep to the SMAS, immediately on the perichondrium and periosteum**; dissection in this avascular plane preserves the blood supply of the flap, reduces bleeding and swelling, and leaves the thickest possible envelope over the framework.

Skin thickness varies along the nose: it is thick and mobile at the radix, thinnest and most adherent over the rhinion, and thick and sebaceous again over the supratip and tip. This is why a straight skeletal dorsum may look concave at the radix and why a small hump at the rhinion is more visible than its size suggests. Thin skin hides little and shows every irregularity; thick skin hides irregularities but also hides refinement and contracts poorly, so that a reduced framework may leave a dead space that fills with scar.`,
        },
        {
          title: 'The Bony Vault',
          content: `The upper third of the nose is formed by the paired **nasal bones** and the **frontal processes of the maxillae**. The nasal bones are thick and narrow superiorly at the radix and thin and wide inferiorly where they overlap the upper lateral cartilages. They articulate with the frontal bone above, with each other in the midline and with the perpendicular plate of the ethmoid beneath. The bony vault is widest at the level of the piriform aperture and narrowest near the medial canthi. Osteotomies are designed with this in mind: the lateral osteotomy passes along the frontal process of the maxilla from the piriform aperture towards the medial canthal level, and cuts placed too high, into the thick bone of the radix, produce the rocker deformity.`,
        },
        {
          title: 'The Middle Vault and the Keystone Area',
          content: `The middle third consists of the paired **upper lateral cartilages**, which are continuous in the midline with the dorsal border of the septal cartilage, forming a T-shaped structure in cross-section. Superiorly the upper lateral cartilages pass beneath the caudal edge of the nasal bones for several millimetres; this overlap, together with the junction of the septum and the perpendicular plate, is the **keystone area**, the critical junction that maintains the stability of the dorsum. Inferiorly the caudal edge of each upper lateral cartilage curls outward and interlocks with the cephalic edge of the lateral crus of the lower lateral cartilage in the **scroll area**.

When a dorsal hump is removed, the roof of the upper lateral cartilages is detached from the septum. Unless the junction is reconstructed, the upper lateral cartilages fall inward over months, narrowing the internal valve and producing the **inverted V deformity** in which the caudal edge of the nasal bones becomes visible as a shadow. Reconstruction of the middle vault is therefore an integral part of any significant dorsal reduction.`,
        },
        {
          title: 'The Lower Lateral Cartilages and the Tip',
          content: `Each **lower lateral (alar) cartilage** has three parts. The **medial crus** forms the columella with its fellow, and its **footplate** flares posteriorly at the base of the columella, lying beside the caudal septum. The **middle (intermediate) crus** runs from the columella-lobular angle to the dome and comprises a lobular and a domal segment. The **lateral crus** passes laterally and cephalically from the dome; it does not run along the alar rim but diverges from it, so that the lateral alar rim is supported only by fibrofatty tissue. Lateral to the lateral crus lie small accessory (sesamoid) cartilages in a fibrous chain that reaches the piriform aperture.

The **dome** is the most projecting point of each lower lateral cartilage and creates the tip-defining point. The angle of divergence between the domes, the width of each dome and the thickness of the overlying skin together determine tip definition and width. A wide angle of divergence or convex domes produce a broad, boxy tip; thin skin over strong, divergent domes produces bossae or a bifid tip after surgery.`,
        },
        {
          title: 'The Septum and Lateral Nasal Wall',
          content: `The **nasal septum** has a cartilaginous part, the **quadrangular cartilage**, and a bony part formed by the **perpendicular plate of the ethmoid** posterosuperiorly and the **vomer** posteroinferiorly, with contributions from the maxillary crest and the premaxilla. The septal cartilage sits in a groove of the maxillary crest, attached by decussating fibres that are separated in septoplasty. The **anterior nasal spine** supports the caudal septum. The caudal septum and the membranous septum influence the columella, the nasolabial angle and tip support.

The lateral nasal wall carries the **inferior, middle and superior turbinates**. The anterior end of the inferior turbinate lies just behind the internal valve and contributes substantially to nasal resistance; hypertrophy of the inferior turbinate commonly accompanies septal deviation, especially on the side opposite the deviation (compensatory hypertrophy).`,
        },
        {
          title: 'Blood Supply and Nerve Supply',
          content: `The external nose is supplied by branches of both the external and internal carotid systems:

| Vessel | Origin | Territory and surgical relevance |
|---|---|---|
| Lateral nasal artery | Facial (angular) artery | Main supply to the tip; runs 2–3 mm above the alar groove; endangered by deep alar base excisions |
| Columellar artery | Superior labial artery | Divided in the transcolumellar incision of the open approach |
| Dorsal nasal artery | Ophthalmic artery | Supplies the dorsum from above |
| External nasal branch of anterior ethmoidal artery | Ophthalmic artery | Emerges between nasal bone and upper lateral cartilage; supplies tip |
| Sphenopalatine artery | Maxillary artery | Main supply to posterior septum and lateral wall |
| Anterior and posterior ethmoidal arteries | Ophthalmic artery | Superior septum and lateral wall |

Anteriorly on the septum the septal branches of the sphenopalatine, anterior ethmoidal, greater palatine and superior labial arteries anastomose in **Kiesselbach's plexus (Little's area)**, the site of most anterior epistaxis. Toriumi's study of nasal vascular anatomy showed that the dominant supply of the tip skin after an open approach is the lateral nasal arteries running in the subdermal plexus above the alar groove; division of the columellar artery is well tolerated provided dissection stays deep to these vessels. Combining an open approach with an aggressive alar base excision, defatting of the tip or a previous scar compromises the flap and is the setting for tip skin necrosis.

Sensation comes from the ophthalmic and maxillary divisions of the trigeminal nerve: the infratrochlear nerve to the upper dorsum, the **external nasal branch of the anterior ethmoidal nerve** to the dorsum and tip (its division causes temporary tip numbness), and the infraorbital nerve to the lateral nose and ala. The nasal muscles, supplied by the facial nerve, include the procerus, nasalis (transverse and alar parts), depressor septi nasi and levator labii superioris alaeque nasi. A hyperactive **depressor septi** pulls the tip down on smiling and may shorten the upper lip; it can be released or transposed.`,
        },
        {
          title: 'Tip Support Mechanisms',
          content: `Tip projection and rotation are maintained by a series of supporting structures, classically divided (after Tardy and others) into major and minor mechanisms:

| Major tip support | Minor tip support |
|---|---|
| Size, shape, strength and resilience of the lower lateral cartilages | Interdomal (suspensory) ligament |
| Attachment of the medial crural footplates to the caudal septum | Cartilaginous dorsal septum |
| Attachment of the cephalic border of the lateral crura to the upper lateral cartilages (scroll area) | Sesamoid complex and attachment of lateral crura to the piriform aperture |
|  | Anterior nasal spine and premaxilla |
|  | Membranous septum |
|  | Thickness of the skin and soft tissue envelope |

Every rhinoplasty disrupts some of these. The open approach divides the medial crural attachments to the skin and the interdomal soft tissue; a transfixion incision separates the footplates from the caudal septum; cephalic trim weakens the scroll attachment; and dorsal septal reduction lowers the dorsal support. Loss of tip projection after surgery is predictable unless support is deliberately restored, usually with a columellar strut, a septal extension graft or suture fixation of the medial crura to the caudal septum (tongue-in-groove).`,
        },
        {
          title: 'The Tripod Concept',
          content: `Anderson's **tripod concept** models the lower lateral cartilages as a tripod: the conjoined medial crura form one leg and each lateral crus forms the other two, with the domes at the apex. Shortening or lengthening any leg changes both projection and rotation in a predictable way:

| Manoeuvre | Effect on tip |
|---|---|
| Shortening both lateral crura (lateral crural overlay, cephalic rotation) | Cephalic rotation and some deprojection |
| Shortening the medial crura (medial crural overlay) | Caudal rotation and deprojection |
| Shortening all three legs | Deprojection |
| Lengthening the medial crura (columellar strut, septal extension) | Increased projection and cephalic rotation |
| Lateral crural steal (recruiting lateral crus into the medial leg) | Increased projection and cephalic rotation |

The tripod model is a teaching tool rather than a precise engineering description, but it explains most of the effects seen on the table and is a frequent viva question.`,
        },
      ],
    },
    {
      title: 'Nasal Physiology and the Nasal Valves',
      content: `The nose warms and humidifies inspired air, filters particles, provides olfaction, contributes to resonance of the voice and generates about half of the total airway resistance. Airflow through the nose obeys simple physical rules that explain why small structural changes have large functional effects. **Poiseuille's law** states that resistance in a tube is inversely proportional to the fourth power of the radius, so a small reduction in the cross-sectional area of the narrowest segment causes a large increase in resistance. The **Bernoulli principle** describes the fall in pressure that occurs as air accelerates through a narrow segment; this negative pressure tends to draw weak lateral walls inward, causing dynamic collapse on inspiration. The **nasal cycle** is the normal alternating congestion and decongestion of the turbinates on the two sides over several hours, which patients may perceive as alternating obstruction.`,
      subsections: [
        {
          title: 'The Internal Nasal Valve',
          content: `The **internal nasal valve** is the narrowest part of the nasal airway in most people and is the major site of nasal resistance. It is bounded by the dorsal septum medially, the caudal edge of the upper lateral cartilage laterally, the head of the inferior turbinate posterolaterally and the floor of the nose below. The angle between the septum and the upper lateral cartilage is normally about 10–15° in leptorrhine noses; it is often wider in noses of African descent, which may be one reason why valve collapse after reduction is less frequently reported in that population.

Causes of internal valve narrowing include a high septal deviation, a narrow middle vault (congenital, or after hump reduction without middle vault reconstruction), overresection of the upper lateral cartilages, inferior turbinate hypertrophy, scarring and webbing of the valve area, and medial collapse after osteotomies. **Spreader grafts** placed between the dorsal septum and the upper lateral cartilages widen this angle, and **spreader flaps** (autospreaders) fold the medial edges of the upper lateral cartilages inward to achieve the same effect without graft material.`,
        },
        {
          title: 'The External Nasal Valve',
          content: `The **external nasal valve** is the vestibular inlet bounded by the alar rim and lateral crus laterally, the caudal septum and medial crura medially, and the nasal sill below. Its collapse on inspiration is caused by weak or malpositioned lateral crura, overresection of the lateral crura during cephalic trim, a caudal septal deviation, wide medial crural footplates, alar rim retraction or scarring of the vestibule. It is treated with **alar batten grafts** placed in a pocket at the point of maximal collapse, **lateral crural strut grafts** sutured beneath the lateral crura, **alar rim (contour) grafts**, repositioning of cephalically malpositioned crura, or correction of the caudal septum.`,
        },
        {
          title: 'Causes of Functional Nasal Obstruction',
          content: `Nasal obstruction is a symptom, not a diagnosis, and it must be analysed anatomically and medically:

| Category | Examples |
|---|---|
| Septal | Caudal, high dorsal or posterior septal deviation; spur; perforation |
| Valve | Internal valve narrowing; external valve collapse |
| Turbinate | Inferior turbinate hypertrophy; concha bullosa of middle turbinate |
| Mucosal | Allergic and non-allergic rhinitis; rhinitis medicamentosa; pregnancy rhinitis |
| Mass | Nasal polyps; tumours; foreign body (children) |
| Post-surgical | Synechiae; vestibular stenosis; inverted V; pinched tip |
| Systemic and infective | Granulomatosis with polyangiitis; sarcoidosis; rhinoscleroma; leprosy |

Surgery corrects structural obstruction only. Rhinitis must be treated medically before and after surgery, and a patient whose main problem is uncontrolled allergic rhinitis will remain dissatisfied after a technically perfect septorhinoplasty.`,
        },
      ],
    },
    {
      title: 'The Consultation and Patient Selection',
      content: `More rhinoplasty failures are created in the consulting room than in the operating theatre. The aim of the consultation is to understand what the patient wants and why, to establish whether it is achievable and safe, to identify functional problems, and to decide whether the patient is psychologically suitable for an elective operation whose outcome is partly subjective.`,
      subsections: [
        {
          title: 'History',
          content: `A structured history should cover:

- **The complaint in the patient's own words**: ask the patient to point to the feature that troubles them in a mirror. "I want a smaller nose" is too vague; "the bump on top and the wide tip" can be planned.
- **Motivation and timing**: why now? Is the request internally motivated or driven by a partner, parent or social media image?
- **Functional symptoms**: obstruction (side, constant or intermittent, positional), snoring, epistaxis, anosmia, rhinorrhoea, sneezing and seasonal symptoms. The **NOSE scale** is a validated five-item questionnaire for nasal obstruction.
- **Trauma and previous surgery**: date, mechanism, previous reductions and their notes.
- **Medical history**: bleeding disorders, hypertension, diabetes, sickle cell disease, asthma, keloid tendency, granulomatous disease, obstructive sleep apnoea.
- **Drugs**: anticoagulants, antiplatelet agents, non-steroidal anti-inflammatory drugs, herbal remedies that impair haemostasis, topical decongestant use (rhinitis medicamentosa), isotretinoin (which thins skin and may affect healing), intranasal cocaine.
- **Smoking**, which impairs skin flap perfusion and healing.
- **Psychological and social history**, including previous psychiatric care.`,
        },
        {
          title: 'Psychological Assessment and BDD',
          content: `**Body dysmorphic disorder (BDD)** is a psychiatric condition in which a person is preoccupied with a perceived defect in appearance that is slight or not observable to others, causing distress and impairment. It is substantially more common among patients seeking aesthetic rhinoplasty than in the general population. Surgery rarely relieves BDD; patients often remain dissatisfied, request repeated operations and occasionally become hostile or litigious. The 2017 American Academy of Otolaryngology–Head and Neck Surgery clinical practice guideline on rhinoplasty advises that surgeons assess patients for BDD before surgery. Short screening questionnaires such as the Body Dysmorphic Disorder Questionnaire can be used in clinic.

Warning features in a rhinoplasty candidate include:

- Concern out of proportion to a minimal or invisible deformity.
- Multiple previous procedures with dissatisfaction after each.
- Excessive time spent checking or camouflaging the nose, and social avoidance.
- Unrealistic expectations, such as the belief that surgery will restore a relationship or career.
- Demands for a precise copy of a celebrity or digitally altered image.
- Hostility towards previous surgeons.

The mnemonic **SIMON** (single, immature, male, overexpectant, narcissistic) has been used to describe a high-risk profile, though it should be applied with judgement rather than as a rule. A patient who raises concern should be seen again before any commitment is made, and referral to a psychiatrist or clinical psychologist is appropriate when BDD is suspected. Declining to operate is a legitimate and often wise decision.`,
        },
        {
          title: 'Informed Consent',
          content: `Consent for rhinoplasty must cover the aim of the operation and its limitations, the approach and scars (columellar and alar base), the possibility of graft harvest from septum, ear or rib with their own donor morbidity, the expected course of swelling and bruising (the tip may not settle fully for a year, longer in thick skin), the risks of bleeding, infection, septal perforation, asymmetry, persistent or worsened obstruction, altered sensation, and dissatisfaction, and the possibility of revision surgery. Most series report revision rates in the range of roughly 5–15%, and the patient should hear this before surgery rather than after. Photographs and any computer morphing should be presented as a communication tool, never as a guarantee of outcome.`,
        },
      ],
    },
    {
      title: 'Systematic Nasal Analysis',
      content: `Analysis is the foundation of the operative plan. It must be done the same way every time, in good light, with the patient sitting or standing at eye level, from the frontal, lateral, oblique and basal views, and it must be checked against standardised photographs. Each finding should be expressed as a problem that can be addressed by a specific manoeuvre. The aesthetic ideals quoted below are derived largely from European populations and must be adapted to the patient's ethnicity, sex, height and wishes; they are guides to harmony, not targets.`,
      subsections: [
        {
          title: 'Facial Proportions and Skin',
          content: `Begin with the whole face. The face is divided vertically into **thirds** (trichion to glabella, glabella to subnasale, subnasale to menton) which should be roughly equal, and horizontally into **fifths**, each approximately one eye width. The width of the alar base should approximate the **intercanthal distance**, which is one fifth of facial width. Assess facial asymmetry before the nose, because a deviated nose in an asymmetric face cannot be made perfectly straight, and the patient must be shown this before surgery.

Assess the **chin**. A retruded chin makes the nose appear larger and more projected, and some patients are better served by genioplasty with or instead of rhinoplasty. Assess the skin: thickness (thin, medium, thick), sebaceous quality, mobility and any acne, telangiectasia or rhinophyma. Skin type predicts how much of the skeletal change will be visible and how long swelling will last.`,
        },
        {
          title: 'Frontal View',
          content: `On the frontal view assess:

- **Deviation**: draw a vertical line from the mid-glabella to the menton through the philtrum. Note whether the nose is straight, tilted, C-shaped or S-shaped, and at which third the deviation occurs.
- **Dorsal aesthetic lines**: two gently curving lines from the medial brow to the tip-defining points (the brow-tip aesthetic lines). They should be smooth, symmetrical and of a width about that of the tip-defining points. Irregularity suggests a deviation, an inverted V or a step-off.
- **Width**: the bony base should be about 75–80% of the alar base width, and the alar base should be about the intercanthal distance.
- **Tip**: shape (refined, bulbous, boxy, bifid, asymmetric), width and the tip-defining points. Ideally the tip shows two small light reflexes.
- **Alar rims and columella**: on the frontal view the alar rims and columella form a gentle "gull in flight" outline; alar retraction or a hanging columella disturbs this.`,
        },
        {
          title: 'Lateral View',
          content: `The lateral (profile) view yields the most quantitative information:

| Parameter | How assessed | Commonly quoted ideal |
|---|---|---|
| Nasofrontal angle | Angle between glabella tangent and dorsum through nasion | About 115–135° |
| Radix position | Level of the nasion | Between upper lid crease and lash line with eyes open |
| Dorsum | Line from radix to tip | Straight in men; in women slightly below this line with a small supratip break |
| Nasolabial angle | Angle between columella tangent and upper lip | About 95–110° in women, 90–95° in men |
| Tip projection (Goode) | Alar crease to tip divided by nasion to tip | 0.55–0.60 |
| Tip projection (Crumley) | Nasal height, length and projection triangle | Ratio of approximately 3:4:5 |
| Columellar show | Visible columella below alar rim | About 2–4 mm |
| Columella-lobular angle | Between columella and infratip lobule | About 30–45° |

**Rotation** describes the position of the tip along an arc around the alar base and is reflected in the nasolabial angle and the nasal length. **Projection** describes how far the tip stands from the face. They are separate concepts: a nose can be overprojected and underrotated at the same time. Byrd's method relates ideal nasal length to about two thirds of midfacial height and ideal tip projection to about two thirds of nasal length, which is useful for planning.

The **alar-columellar relationship** is assessed by drawing a line through the long axis of the nostril; the distance from this line to the alar rim and to the columella should each be about 1–2 mm. Excess distance to the columella indicates a hanging columella; excess distance to the alar rim indicates alar retraction.`,
        },
        {
          title: 'Basal and Oblique Views',
          content: `The **basal view** is taken with the head tilted back so that the tip lies at the level of the medial canthi:

- The outline is an equilateral triangle in most leptorrhine noses, with the columella forming about two thirds and the infratip lobule one third of the height; noses of African descent tend to show a flatter triangle with a shorter columella and more horizontal nostrils.
- Assess nostril shape and symmetry (tear-drop is the common ideal in European analysis), the width and flare of the alar base, the width of the medial crural footplates and any caudal septal deviation seen as a bulge into one nostril.
- Columellar width and any scar from previous surgery.

The **oblique view** shows the continuity of the dorsum, the supratip break, the relationship of the tip to the alar lobule and the alar-cheek junction. Many patients see themselves most often in this view, and it is the most sensitive view for a pollybeak or a dorsal irregularity.`,
        },
        {
          title: 'Internal Examination',
          content: `Examine the inside of the nose before and after topical decongestion. Anterior rhinoscopy with a speculum and headlight assesses the septum (caudal and posterior deviation, spurs, perforation), the inferior turbinates, the mucosa (pale and boggy in allergy, red and crusted in infection or granulomatous disease) and any polyps. Inspect the internal valve without a speculum, which otherwise distorts it, and observe the alar walls during quiet and forced inspiration for dynamic collapse. Palpate the dorsum and tip for cartilage strength, length of the nasal bones, recoil of the tip and any previous grafts. Assess tip recoil by pressing on the tip: brisk recoil indicates good support, sluggish recoil indicates weak support that will need reinforcement.`,
        },
      ],
    },
    {
      title: 'Classification Systems',
      content: `There is no single classification of nasal deformity, and the examiner does not expect one. What is expected is a systematic description, supported by the classifications that are in common use for particular problems.`,
      subsections: [
        {
          title: 'Descriptive Classification of Deformity',
          content: `A useful working description divides the nose into its thirds and components:

| Region | Common deformities |
|---|---|
| Radix | Deep or high radix; low radix (common in African and East Asian noses) |
| Bony vault | Hump; wide bony base; deviation; open roof after reduction; step-off |
| Middle vault | Hump; narrow or collapsed; inverted V; deviation; saddle |
| Tip | Bulbous; boxy; bifid; underprojected or overprojected; underrotated or overrotated; asymmetric; pinched |
| Columella | Hanging; retracted; short; wide footplates |
| Alae | Flaring; wide base; retraction; notching; collapse |
| Septum | Caudal, dorsal or posterior deviation; spur; perforation |
| Whole nose | Deviated (twisted) nose; saddle nose; long nose; short nose |

Expressing every deformity in this way makes the plan almost write itself, because each finding maps to a manoeuvre.`,
        },
        {
          title: 'Septal and Deviated Nose Classifications',
          content: `Guyuron and colleagues described a practical classification of septonasal deviation into six types that guides septal surgery:

| Type | Description | Key correction |
|---|---|---|
| Septal tilt | Straight septum tilted to one side | Release and reposition at maxillary crest |
| Anteroposterior C-shaped | C-shaped curve in the anteroposterior direction | Scoring, resection and strengthening |
| Cephalocaudal C-shaped | C-shaped curve in the vertical direction | Resection and spreader graft splinting |
| Anteroposterior S-shaped | S-shaped curve anteroposteriorly | Combination of resection and grafting |
| Cephalocaudal S-shaped | S-shaped curve vertically | Combination of resection and grafting |
| Localised deviation | Spur or localised angulation | Localised resection |

Mladina's classification describes seven types of septal deformity based on endoscopic appearance and is widely used in otolaryngology. For the external deviated nose, a simple and clinically useful description is **tilted (straight but oblique), C-shaped and S-shaped**, with the level of deviation (bony, cartilaginous or both) recorded.`,
        },
        {
          title: 'Nasal Fractures and Saddle Nose',
          content: `Nasal fractures are commonly described by the direction of impact. Lateral impact produces depression of the nasal bone on the side of impact with outward displacement of the opposite bone, and is usually amenable to closed reduction. Frontal impact produces fractures of increasing severity from depression of the distal nasal bones to splaying of the nasal bones and comminution of the septum, extending in severe injuries to naso-orbito-ethmoid fractures, where examination of the medial canthal tendons and telecanthus is essential. Stranc and Robertson formalised this into the classification most often quoted in examinations:

| Stranc category | Injury | Usual management |
|---|---|---|
| Lateral impact | Ipsilateral nasal bone depressed, contralateral bone displaced outward; septum may be fractured | Closed reduction; septal repositioning if needed |
| Frontal impact plane 1 | Distal nasal bones and septum only; does not pass a line from the lower nasal bones to the anterior nasal spine | Closed reduction |
| Frontal impact plane 2 | Whole nasal pyramid, frontal processes of maxilla and septum; splaying and flattening | Closed or open reduction; septal work often needed |
| Frontal impact plane 3 | Extends into orbit and cranium (naso-orbito-ethmoid) | Formal open reduction and fixation with craniofacial team |

**Acute management of the nasal fracture** follows a simple algorithm:

1. Exclude associated injuries (head, cervical spine, orbit, CSF leak) and look for a septal haematoma at the first visit.
2. Drain any septal haematoma immediately; do not wait for the swelling to settle.
3. If the nose is not displaced and the airway is clear, no reduction is needed.
4. If displaced, reduce either immediately before swelling develops or after it settles, usually within about 5–10 days in adults and sooner in children, by closed manipulation under local or general anaesthesia.
5. Consider open reduction or early septorhinoplasty for fracture-dislocation of the septum, extensive comminution, open fractures and plane 3 injuries.
6. A fracture that has united in a deviated position is treated later by formal septorhinoplasty with osteotomies, once the tissues have settled.

Saddle nose is a loss of dorsal height, usually of the cartilaginous middle vault, from loss of septal support. It is graded clinically by severity (mild depression with intact tip support, moderate loss with columellar retraction and tip deprojection, and severe loss involving bony vault, lining and shortening). Daniel and Brenner proposed a more detailed graded classification running from minor cartilaginous depression to catastrophic loss of both bony and cartilaginous support with lining deficiency, in which the treatment escalates from diced cartilage onlay to full costal cartilage reconstruction. Causes include trauma, septal haematoma or abscess, overresection at septoplasty, granulomatosis with polyangiitis, relapsing polychondritis, congenital syphilis, leprosy, rhinoscleroma and intranasal cocaine. Active disease must be excluded and controlled before reconstruction.`,
        },
        {
          title: 'Skin Type and Tip Classifications',
          content: `Several descriptive scales for skin thickness exist; in practice a simple three-point grading of thin, medium and thick is adequate if it is recorded consistently. Thin skin calls for camouflage of grafts (crushed cartilage, perichondrium or fascia) and avoidance of sharp edges. Thick skin calls for strong structural support, avoidance of overreduction, careful management of the supratip dead space, and, when needed, postoperative skin care and judicious triamcinolone injection.

Tip deformities are usually classified descriptively: bulbous (convex lateral crura with wide domes), boxy (wide angle of divergence with a wide interdomal distance), bifid (separated domes with a midline cleft), pinched (collapse of lateral crura with alar groove shadowing), and asymmetric. Each points to a specific correction described below.`,
        },
      ],
    },
    {
      title: 'Investigations and Documentation',
      content: `Rhinoplasty is primarily a clinical diagnosis, and imaging and laboratory tests are adjuncts. The essential investigation is **standardised photography**; the others are chosen according to the clinical findings.`,
      subsections: [
        {
          title: 'Standardised Photography',
          content: `Photographs are needed for analysis, planning, consent, comparison and medicolegal protection. They should be taken with the patient in the **Frankfort horizontal plane**, against a plain non-reflective background, with consistent lighting and camera distance, and with hair away from the face, glasses and jewellery removed and no make-up on the nose. The standard set is:

1. Frontal view.
2. Right and left lateral views.
3. Right and left oblique views.
4. Basal view.
5. Optional views: smiling lateral (to show depressor septi activity), sky view (from above, for deviation), and close-ups of the tip.

A modern smartphone with a fixed set-up and a simple light source produces adequate photographs in a resource-limited clinic, provided the protocol is consistent and the images are stored securely with documented consent.`,
        },
        {
          title: 'Functional Assessment',
          content: `Functional tests help to localise obstruction:

| Test | Method | Interpretation and limits |
|---|---|---|
| Cottle manoeuvre | Lateral traction on cheek beside the ala | Improved breathing suggests internal valve narrowing; non-specific, often positive in normal people |
| Modified Cottle manoeuvre | Instrument (ear curette or cotton bud) supports the lateral wall or ala from inside | More specific; localises valve versus alar collapse and predicts response to grafts |
| Decongestion test | Topical vasoconstrictor then re-examination | Improvement indicates mucosal or turbinate component |
| Nasal endoscopy | Rigid or flexible endoscope | Posterior septum, turbinates, polyps, adenoids, masses |
| Acoustic rhinometry | Sound reflection measures cross-sectional area | Objective, research use; correlates imperfectly with symptoms |
| Rhinomanometry | Pressure and flow measure nasal resistance | Objective, research use; limited routine role |
| NOSE scale | Patient-reported obstruction score | Quantifies symptoms before and after surgery |

Objective tests correlate poorly with the patient's sensation of obstruction, so patient-reported outcome measures such as the NOSE scale are now the standard way of reporting functional outcome.`,
        },
        {
          title: 'Imaging and Laboratory Tests',
          content: `**Plain nasal radiographs** have little role in the management of nasal fractures, because they do not change management and miss cartilaginous injury. **CT of the paranasal sinuses** is indicated when there is suspicion of sinus disease, a posterior septal deformity that cannot be assessed clinically, a mass, a naso-orbito-ethmoid or complex facial fracture, or before revision surgery when bony anatomy is uncertain. CT may also be requested before costal cartilage harvest in older patients to assess calcification, although this is not routine.

Laboratory tests are guided by the patient's age and comorbidities: full blood count, clotting studies where a bleeding history exists, haemoglobin genotype in our population, and blood glucose in diabetics. Where granulomatosis with polyangiitis is suspected, as in a patient with a saddle nose, crusting, epistaxis and a perforation, check inflammatory markers, renal function, urinalysis and antineutrophil cytoplasmic antibodies, and biopsy suspicious mucosa. Biopsy is also necessary in suspected rhinoscleroma, leprosy, tuberculosis or malignancy.`,
        },
      ],
    },
    {
      title: 'Perioperative Care and Anaesthesia',
      content: `Rhinoplasty is usually performed under general anaesthesia with an oral (preformed south-facing or reinforced) endotracheal tube and a throat pack, which protects the airway from blood. Limited procedures, such as closed reduction of a nasal fracture or minor tip work, can be performed under local anaesthesia with or without sedation. A moderate head-up position and controlled normotension reduce bleeding and improve the surgical field.`,
      subsections: [
        {
          title: 'Vasoconstriction and Local Anaesthesia',
          content: `Two steps reduce bleeding: **topical vasoconstriction** of the mucosa with cottonoid pledgets soaked in a decongestant such as oxymetazoline or dilute adrenaline, and **infiltration** of the soft tissue envelope and septum with lidocaine and adrenaline. A typical solution is 1% lidocaine with 1:100,000 adrenaline (some surgeons use 1:200,000). The maximum dose of lidocaine with adrenaline is generally quoted as 7 mg/kg (many formularies also cap the total at 500 mg), and without adrenaline 3 mg/kg, although some sources quote up to 4.5 mg/kg (about 200 mg in an adult); these limits differ between guidelines and are for infiltration, not for topical mucosal use. Infiltration should be in the correct plane, slow and in small volumes, so as not to distort the tissues; about 10 minutes should elapse for vasoconstriction to take effect.

Topical cocaine was traditionally used for combined anaesthesia and vasoconstriction but carries a risk of cardiac arrhythmia and is now uncommon. Caution is needed with adrenaline in patients with uncontrolled hypertension or cardiac disease, and in those receiving halothane, which is still encountered in some theatres in our region and sensitises the myocardium to catecholamines.`,
        },
        {
          title: 'Adjuncts: Antibiotics, Steroids, Tranexamic Acid',
          content: `Practice varies and guidelines differ:

- **Antibiotics**: a single prophylactic dose at induction (for example a cephalosporin or co-amoxiclav) is common, particularly when grafts are used or the case is a revision. The 2017 AAO-HNS guideline advises against routinely continuing antibiotics beyond the perioperative period for uncomplicated cases; practice is less uniform when packing or alloplastic implants are used.
- **Corticosteroids**: a single intraoperative dose of dexamethasone (commonly 8–10 mg intravenously) is widely used to reduce oedema and ecchymosis, with modest evidence of early benefit. The guideline treats this as an option.
- **Tranexamic acid**: intravenous tranexamic acid (commonly 1 g, or about 10 mg/kg, at induction) has been shown in trials and meta-analyses to reduce blood loss and bruising; dosing regimens vary between units.
- **Venous thromboembolism**: rhinoplasty is short and low risk, but risk assessment and mechanical prophylaxis are appropriate for patients with additional risk factors or long procedures such as costal cartilage reconstruction.`,
        },
      ],
    },
    {
      title: 'Surgical Approaches',
      content: `The approach is the route by which the framework is exposed; it is not the operation. Either approach can be used to perform most manoeuvres, and the choice depends on the deformity, the need for grafts and precise suture placement, and the surgeon's experience.`,
      subsections: [
        {
          title: 'Incisions',
          content: `The incisions used in rhinoplasty are:

- **Transcolumellar incision**: a stair-step or inverted V incision across the narrowest part of the columella, joined to bilateral marginal incisions to create the open approach. The step or V breaks up the scar and aids accurate realignment.
- **Marginal (infracartilaginous) incision**: along the caudal border of the lateral crus, not along the alar rim, to avoid notching.
- **Intercartilaginous incision**: between the upper and lower lateral cartilages, through the scroll; gives access to the dorsum.
- **Transcartilaginous (cartilage-splitting) incision**: through the lateral crus, leaving a rim strip; used for limited cephalic trims in the endonasal approach.
- **Transfixion incision**: through the membranous septum, complete or partial (hemitransfixion); a complete transfixion releases a major tip support mechanism.
- **Killian and hemitransfixion incisions**: for septoplasty.
- **Alar base and sill incisions**: for alar base reduction.`,
        },
        {
          title: 'Open Versus Endonasal Approach',
          content: `| Feature | Open (external) approach | Endonasal (closed) approach |
|---|---|---|
| Exposure | Complete, binocular, undistorted | Limited, often monocular; cartilages delivered or not |
| Diagnosis | Deformity seen directly | Relies on palpation and experience |
| Grafts and sutures | Precise placement and fixation | Pockets; fixation harder |
| External scar | Columellar scar, usually inconspicuous | None |
| Oedema | More, longer tip swelling | Less |
| Tip support | More disrupted, must be restored | Better preserved if transfixion avoided |
| Operating time | Longer | Shorter |
| Teaching | Excellent; trainer and trainee see the same anatomy | Difficult to teach |
| Best suited to | Complex tip, revision, major grafting, deviated nose, cleft nose, ethnic augmentation | Dorsal reduction, minor tip refinement, experienced hands |

Most surgeons in training are taught the open approach first, because it allows diagnosis under direct vision. In patients prone to keloids, the columellar scar heals well in the vast majority, but the patient should be counselled and closure must be meticulous with fine sutures.`,
        },
        {
          title: 'Steps of the Open Approach',
          content: `1. Mark the transcolumellar incision at the narrowest part of the columella and the marginal incisions along the caudal border of the lateral crura.
2. Infiltrate and allow vasoconstriction to take effect.
3. Incise the columella with a fine blade and elevate the columellar skin with sharp-pointed scissors, staying on the medial crura to avoid cutting them, which lie immediately beneath the thin skin.
4. Join the marginal incisions and elevate the skin envelope off the lateral crura in the plane deep to the SMAS, on the perichondrium.
5. Continue over the upper lateral cartilages and, at the rhinion, elevate the periosteum off the nasal bones as far as needed for the planned work, keeping the lateral attachments intact if osteotomies are to be performed.
6. Separate the medial crura to approach the caudal septum, and elevate mucoperichondrial flaps for septal work and graft harvest.
7. Perform the planned framework changes, as described in the next section.
8. Restore tip support, redrape the skin, close the columella with fine interrupted sutures and the marginal incisions with absorbable sutures, and apply splints.`,
        },
      ],
    },
    {
      title: 'Operative Techniques: Septum, Dorsum and Bony Vault',
      content: `A logical operative sequence reduces error. A widely taught sequence for open structural rhinoplasty is: exposure; septal access, correction and graft harvest; dorsal modification with component reduction; middle vault reconstruction; osteotomies; tip work with support, sutures and grafts; alar base surgery; closure and splinting. Each step is described with its principles and pitfalls.`,
      subsections: [
        {
          title: 'Septoplasty and Septal Cartilage Harvest',
          content: `The septum is the preferred source of cartilage graft in rhinoplasty because it is straight, strong and in the operative field. Mucoperichondrial flaps are elevated in the subperichondrial plane on both sides. Deviated or excess cartilage and bone are removed, but an **L-shaped strut** of dorsal and caudal septum, at least 10 mm wide in each limb (many surgeons prefer 15 mm), must be preserved to support the dorsum and tip. Removal of the strut, or a weakening cut across it, produces saddle nose and loss of tip support.

Caudal septal deviation is the most difficult part of septoplasty and is the commonest cause of persistent obstruction after surgery. It may be corrected by releasing the caudal septum from the anterior nasal spine and fixing it in the midline (with a suture through a drill hole or to the periosteum), by scoring and splinting with grafts, or, in severe cases, by replacing the caudal septum with a straight graft (partial or total septal reconstruction, sometimes as an extracorporeal septoplasty). Through-and-through quilting sutures coapt the flaps and reduce the risk of haematoma, removing the need for packing in most cases. Tears in the mucoperichondrial flaps should not be opposite each other, because bilateral opposing tears lead to perforation.

**The inferior turbinate** is assessed at the same operation. Compensatory hypertrophy on the concave side often fills the space created when the septum is straightened, and failure to address it is a common cause of persistent obstruction. Turbinate surgery should preserve mucosa: outfracture (lateralisation), submucosal reduction with a microdebrider, radiofrequency or diathermy, or submucous resection of the bony turbinate. Total turbinectomy is avoided, because it risks crusting, haemorrhage and the paradoxical sensation of obstruction known as empty nose syndrome.`,
        },
        {
          title: 'Component Dorsal Reduction',
          content: `Rohrich's **component dorsal hump reduction** reduces the dorsum in stages so that each tissue is managed separately:

1. Separate the upper lateral cartilages from the dorsal septum, preserving the underlying mucosa.
2. Lower the cartilaginous septum incrementally with a blade or scissors.
3. Reduce the bony hump with a rasp for small humps or an osteotome for larger ones, checking frequently by palpation through redraped skin.
4. Trim the upper lateral cartilages conservatively only if they remain above the new dorsal line; preserve them where possible for reconstruction.
5. Reconstruct the middle vault with spreader grafts or spreader flaps.

The advantages over en bloc resection are control, the ability to reduce bone and cartilage differently, preservation of the upper lateral cartilages and mucosa, and a lower risk of overresection, open roof and inverted V deformity. Remember that the skin at the rhinion is thin; leave the skeletal dorsum very slightly higher at the rhinion so that the soft tissue profile is straight.

**Preservation rhinoplasty** lowers the dorsum by removing a strip of septum beneath it and letting the intact bony and cartilaginous dorsal unit descend (push down or let down), preserving the keystone and the dorsal aesthetic lines. It suits straight, moderate humps in primary cases. It has its own pitfalls, including residual hump and recurrence, and it is less suited to deviated or crooked noses and to most revision cases.`,
        },
        {
          title: 'Spreader Grafts and Flaps',
          content: `**Spreader grafts** are rectangular strips of cartilage, usually from septum, commonly about 3–5 mm high, 1–3 mm thick and 20–30 mm long, the dimensions being tailored to the defect, sutured between the dorsal septum and the upper lateral cartilage on one or both sides. Introduced by Sheen, they:

- Restore the width and smooth contour of the middle vault after hump reduction, preventing the inverted V deformity.
- Open the internal valve angle and improve airflow.
- Straighten a deviated dorsal septum when used asymmetrically or bilaterally as splints.
- Lengthen the nose or act as a foundation for a septal extension graft.

**Spreader flaps (autospreaders)** are created by folding the medial edge of each upper lateral cartilage inward on itself after hump reduction; they avoid graft harvest and are useful when the upper lateral cartilages are of adequate height, typically in reductions of moderate size. A useful rule in examinations is that any reduction which opens the middle vault requires reconstruction of the middle vault by one of these methods.`,
        },
        {
          title: 'Osteotomies',
          content: `Osteotomies are used to narrow a wide bony base, close an open roof after hump removal, and straighten a deviated bony vault. They are performed after dorsal reduction.

| Osteotomy | Path and purpose |
|---|---|
| Medial | From the caudal edge of the nasal bones along the paramedian line, fading laterally (medial oblique); frees the nasal bones from the septum and controls the superior fracture |
| Lateral, low-to-high (high-low-high) | Starts just above the floor of the piriform aperture (sparing Webster's triangle), runs low along the base and curves high on the dorsum near the medial canthal level; standard for most narrowing |
| Lateral, low-to-low | Stays low along the frontal process of the maxilla to the medial canthal level; for wide bases with greater movement |
| Intermediate (double level) | Along the nasomaxillary suture between medial and lateral cuts; for very convex or asymmetric nasal bones |
| Transverse (percutaneous or internal) | Joins medial and lateral cuts at the radix level to complete the fracture |

A small triangle of bone (**Webster's triangle**) should be preserved at the inferior end of the lateral osteotomy, near the head of the inferior turbinate, to avoid narrowing the internal valve; this is why the cut starts slightly above the floor of the piriform aperture rather than at its lowest point. Osteotomies may be performed endonasally with a guarded osteotome or percutaneously with a 2 mm osteotome through a stab incision on the lateral nose, which produces a perforated line and controlled greenstick fracture with less mucosal tearing and bruising. The **rocker deformity** results when the osteotomy passes too high into the thick radix bone, so that pushing the lower bones in rocks the upper fragment outward; it is avoided by keeping the superior extent of the osteotomy at or below the medial canthal level and completing a proper transverse cut. Narrowing should be avoided in patients with short nasal bones, thin skin or older age with fragile bones, and in patients who already have a narrow middle vault, because it can collapse the valves.`,
        },
        {
          title: 'The Deviated Nose',
          content: `Correction of the deviated (crooked) nose follows a principle that every examiner expects: **the external nose follows the septum, so the septum must be straightened first**. A systematic approach is:

1. Analyse the deviation by thirds (bony, middle vault, caudal) and by type (tilt, C-shape, S-shape).
2. Release all deforming forces: free the skin envelope, separate the upper lateral cartilages from the septum, release the septum from the maxillary crest and anterior nasal spine.
3. Straighten the septum by resection of deviated segments while preserving an adequate L-strut, scoring of curved cartilage, and splinting with spreader grafts or extended spreader grafts.
4. Reposition the caudal septum to the midline and fix it to the anterior nasal spine.
5. Perform osteotomies to mobilise and centralise the bony vault, using asymmetrical osteotomies as required.
6. Camouflage residual asymmetry with onlay grafts or crushed cartilage if needed.

Patients must be told before surgery that complete straightness is rarely achieved and that cartilage has memory, so some recurrence of deviation is possible.`,
        },
      ],
    },
    {
      title: 'Operative Techniques: Tip, Alar Base and Augmentation',
      content: `Tip surgery is the most intricate part of rhinoplasty. The modern approach favours suture modification and structural support over aggressive excision, and it begins with an honest assessment of what the tip needs: more or less projection, more or less rotation, and more or less definition. The steps should follow a consistent order: establish a stable base (columellar strut or septal extension graft), then shape the domes with sutures, then add grafts for definition and camouflage, and finally address the alar rims and base.`,
      subsections: [
        {
          title: 'Cephalic Trim and Tip Sutures',
          content: `**Cephalic trim** removes the cephalic portion of the lateral crus to reduce tip bulk and permit some cephalic rotation. A strip of at least about 6 mm of lateral crus should be preserved (sources quote a minimum of 5–7 mm); overresection weakens the external valve and produces alar retraction, pinching and collapse, among the commonest problems seen in revision practice.

Tip suture techniques reshape cartilage without removing it:

| Suture | Purpose |
|---|---|
| Medial crural suture | Unites medial crura, narrows and straightens the columella |
| Transdomal (domal creation) suture | Narrows and defines each dome by converting convexity to concavity |
| Interdomal suture | Narrows the distance between domes, improves symmetry and tip width |
| Lateral crural spanning suture | Flattens convex lateral crura across the dorsum |
| Medial crural septal (tongue-in-groove) suture | Fixes medial crura to caudal septum to set rotation and projection |
| Tip rotation suture | Rotates the tip cephalically by suspending the domes |

Sutures are typically placed with a fine non-absorbable or slowly absorbable monofilament material. Their effect depends on the strength of the cartilage; in weak cartilages, common in noses of African descent, sutures may need to be combined with strut grafts.`,
        },
        {
          title: 'Tip Grafts',
          content: `| Graft | Placement | Main purpose |
|---|---|---|
| Columellar strut | Between medial crura, floating or fixed | Support and modest projection; symmetry of medial crura |
| Septal extension graft | Fixed to caudal septum; medial crura sutured to it | Strong control of projection, rotation and length |
| Shield (infratip lobule) graft | Along the anterior medial and middle crura | Increases projection and infratip definition |
| Cap (onlay) graft | Over the domes | Increases projection and definition |
| Lateral crural strut graft | Beneath the lateral crus | Straightens, supports and repositions lateral crura; external valve support |
| Alar rim (contour) graft | Pocket along the alar rim | Corrects mild alar notching and retraction; rim support |
| Alar batten graft | Pocket at point of lateral wall collapse | External and internal valve support |

Shield and cap grafts must have smooth, bevelled edges and are often camouflaged with perichondrium or soft tissue, especially under thin skin, because their edges become visible as the swelling settles over months or years. In thick skin, strong structural support with a septal extension graft is usually more reliable than delicate onlay grafts, because the thick envelope suppresses fine definition and tends to push a weak tip down.`,
        },
        {
          title: 'Projection and Rotation Algorithm',
          content: `A simple algorithm for planning tip projection and rotation:

- **Underprojected tip**: restore support (columellar strut or septal extension graft), lateral crural steal, transdomal sutures, shield or cap graft; in severe underprojection, as in many noses of African descent, a septal extension or costal cartilage framework is needed.
- **Overprojected tip**: identify the cause (long medial crura, long lateral crura, overgrown caudal septum or dorsum); options include medial and lateral crural overlay, reduction of the caudal septum, release of tip support, and alar base excision to address the resulting flare.
- **Underrotated (drooping) tip**: cephalic trim, shortening the caudal septum (resecting a triangle of caudal septum), tongue-in-groove fixation with rotation, lateral crural overlay, and release of a hyperactive depressor septi.
- **Overrotated (short) nose**: lengthening with extended spreader grafts or a caudal septal extension graft, release and caudal repositioning of the lower lateral cartilages, and lining release in severe cases.

Always plan for the effect of each manoeuvre on the others: deprojection widens the alar base and flares the nostrils; rotation shortens the nose and increases columellar show.`,
        },
        {
          title: 'Alar Base Surgery',
          content: `Alar base reduction is frequently required in noses of African descent and after tip deprojection. It is performed last, after the tip has been set, because tip changes alter alar flare.

- **Alar flare** (excessive lateral convexity of the ala beyond the alar crease) is corrected by a wedge excision of the lateral alar wall placed about 1 mm above the alar-facial groove, so that the scar lies in the crease.
- **Wide nostril sill or wide base** is corrected by a sill excision, sometimes combined with a wedge as a combined excision.
- **Alar cinch sutures** can narrow the base without excision in selected patients.

Excisions should be conservative, measured and symmetrical. Overresection produces notching, a distorted nostril shape and an unnatural "pinched" base that is very hard to correct, and deep incisions above the groove endanger the lateral nasal artery, the main supply of the tip after an open approach. Patients with keloid tendency must be counselled about the alar base scars.`,
        },
        {
          title: 'Dorsal and Radix Augmentation',
          content: `Augmentation is a core skill in our setting. Graft materials compared:

| Material | Advantages | Disadvantages |
|---|---|---|
| Septal cartilage | Straight, strong, in field, low morbidity | Limited volume, often small in noses of African descent and after previous surgery |
| Conchal (ear) cartilage | Curved, moderate volume, easy harvest | Curved and weak; not ideal for structural struts; donor scar and haematoma |
| Costal cartilage | Abundant, strong, ideal for major augmentation and septal reconstruction | Warping, donor scar, pneumothorax risk, calcification in older patients |
| Diced cartilage in fascia | Smooth contour, adapts to shape, low visibility | Resorption, irregularity if poorly prepared |
| Irradiated or banked cartilage | No donor site | Resorption; limited availability locally |
| Silicone implant | Cheap, available, no donor site | Infection, extrusion, displacement, capsular contracture, visibility |
| Porous polyethylene and ePTFE | Tissue ingrowth, contour | Infection difficult to treat; removal difficult |

**Diced cartilage wrapped in temporalis fascia**, popularised by Daniel and Calvert, allows smooth dorsal augmentation with autologous tissue. **Costal cartilage** is harvested usually from the fifth, sixth or seventh rib (in women often through an inframammary incision); warping is reduced by carving balanced cross-sections from the central core, waiting before final fixation, or laminating grafts. Its harvest carries a small risk of pleural injury, which must be checked by filling the wound with saline and asking the anaesthetist to apply positive pressure.

Alloplastic dorsal implants are widely used in East Asia and are attractive where cost and operating time matter. However, the risk of infection and extrusion is real, particularly when the implant is placed under thin or scarred skin or used to project the tip, and an extruded implant leaves a contracted, scarred nose that is far harder to reconstruct. Autologous cartilage is the preferred material for the tip and for revision cases.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and the Healing Course',
      content: `Good postoperative care reduces swelling and protects the result:

- Nurse with the head elevated and apply cold compresses to the eyes and cheeks for the first 48 hours.
- An external splint (thermoplastic, plaster or tape) is applied after osteotomies and dorsal work and removed at about one week. Internal silicone splints, if used to support the septum and prevent adhesions, are removed at about the same time.
- Routine internal nasal packing is not necessary after septoplasty with quilting sutures and increases discomfort; if used, it is removed within 24–48 hours and the patient is warned of the rare risk of toxic shock syndrome.
- Columellar sutures are removed at 5–7 days.
- Saline nasal irrigation helps clear crusts; the patient should avoid blowing the nose, heavy lifting and strenuous exercise for about two weeks, and avoid resting heavy spectacles on the nasal bones for several weeks after osteotomies.
- Analgesia with paracetamol is usually sufficient; avoid non-steroidal anti-inflammatory drugs in the early period if bleeding is a concern, though practice varies.
- Photographs are taken at regular intervals: one week, three months, six months and one year.

Swelling resolves in phases. Most bruising settles within two weeks and most visible swelling within a few months, but subtle tip swelling persists for 12 months or longer, especially in thick skin and after the open approach. The patient should be warned that the nose will look different from the final result for many months, and revision should not be undertaken until the tissues have settled, generally at least 12 months after surgery, except for urgent problems or very early, simple corrections.

Persistent supratip swelling in thick skin may be treated with small doses of triamcinolone acetonide (commonly 10 mg/mL or further diluted, in aliquots of about 0.1–0.2 mL injected deep to the dermis into the supratip soft tissue, repeated at intervals of several weeks if needed), with taping. Concentrations and intervals vary between surgeons. Inject slowly after aspiration, because intravascular injection can cause skin necrosis or, rarely, visual loss, and avoid superficial or repeated large doses, which cause skin atrophy and telangiectasia.`,
    },
    {
      title: 'Complications and Their Management',
      content: `Complications are divided into early and late, and into functional and aesthetic. Many are preventable by meticulous analysis and conservative, structural technique.`,
      subsections: [
        {
          title: 'Early Complications',
          content: `| Complication | Features | Management |
|---|---|---|
| Epistaxis | Commonest early complication; usually minor | Head elevation, pressure, topical vasoconstriction; packing, cautery; rarely ligation or embolisation |
| Septal haematoma | Pain, obstruction, fluctuant bilateral septal swelling | Urgent incision and drainage, quilting sutures or light packing, antibiotics; untreated it causes abscess, cartilage necrosis and saddle nose |
| Infection and septal abscess | Fever, pain, redness, swelling | Drainage, antibiotics; remove infected implant; graft loss possible |
| Toxic shock syndrome | Fever, rash, hypotension with packing in place | Remove packing, resuscitate, antibiotics, intensive care |
| Periorbital oedema and ecchymosis | After osteotomies | Cold compresses, head elevation; resolves |
| Skin necrosis | Tight dressing, thick graft under thin skin, smoking, open approach with alar excisions | Remove pressure, wound care, delayed reconstruction |
| CSF rhinorrhoea | Clear fluid after high septal or ethmoid work | Rare; bed rest, avoid straining; ENT and neurosurgical review |
| Visual loss | Rare; intravascular injection (local anaesthetic suspension, triamcinolone or filler) with retrograde embolism into the ophthalmic artery, or orbital injury | Stop injecting, emergency ophthalmology review; aspirate and inject slowly in small volumes to prevent it |
| Pneumothorax | After costal cartilage harvest | Recognise intraoperatively; repair pleura; chest drain if needed |`,
        },
        {
          title: 'Late Aesthetic Deformities',
          content: `| Deformity | Cause | Correction |
|---|---|---|
| Pollybeak | Supratip fullness from underresected caudal dorsal septum, overresected bony dorsum, loss of tip support or soft tissue scar | Reduce residual cartilage, restore tip support and projection, triamcinolone for soft tissue type |
| Inverted V | Collapse of upper lateral cartilages from the nasal bones after hump reduction | Spreader grafts or flaps |
| Open roof | Hump reduction without adequate osteotomies | Osteotomies or onlay graft |
| Saddle nose | Overresection of the cartilaginous dorsum or loss of L-strut | Dorsal onlay or structural septal reconstruction |
| Rocker deformity | Lateral osteotomy too high into radix | Repeat osteotomy at correct level, transverse cut |
| Step-off and irregularities | Uneven rasping or osteotomy | Rasping, camouflage graft |
| Bossae and bifid tip | Thin skin over domes with excessive divergence or overresection | Dome equalisation sutures, camouflage grafts |
| Pinched tip and alar collapse | Overresected lateral crura | Lateral crural strut or alar batten grafts |
| Alar retraction and notching | Overresected lateral crura, marginal incision on the rim | Alar rim grafts, composite grafts |
| Overrotation and short nose | Excess caudal septal resection, excessive cephalic trim | Lengthening with septal extension graft |
| Graft visibility | Sharp graft edges under thin skin | Shave, camouflage with fascia or perichondrium |

A recurring theme of this table is overresection. The lesson of twentieth century reduction rhinoplasty was that what looks good on the table often looks bad ten years later as the skin contracts over a weakened framework.`,
        },
        {
          title: 'Late Functional Complications',
          content: `Persistent or new nasal obstruction is a common reason for dissatisfaction. Causes include incomplete correction of a caudal septal deviation, internal valve collapse after hump reduction without spreader grafts, external valve collapse after excessive cephalic trim, medialisation of the lateral walls by osteotomies, synechiae between septum and turbinates, vestibular stenosis and untreated turbinate hypertrophy or rhinitis.

**Septal perforation** results from bilateral opposing mucosal tears, unrecognised haematoma or infection. Small asymptomatic perforations need no treatment; symptomatic perforations cause crusting, bleeding and whistling and may be managed with saline irrigation, emollients, a silicone septal button or surgical closure with bipedicled or rotational mucosal flaps and an interposition graft. A biopsy is required when the cause is uncertain.

Other late problems include altered sensation of the tip (usually recovers over months), chronic tip cold sensitivity, anosmia (rare) and dissatisfaction despite an acceptable result.`,
        },
        {
          title: 'Revision Rhinoplasty',
          content: `Revision rhinoplasty is harder than primary surgery. The key principles are:

1. Wait for the tissues to settle, usually at least 12 months, unless there is an urgent functional problem or a very simple early correction.
2. Obtain previous operative notes if possible and examine carefully for missing cartilage, scar and skin quality.
3. Identify the cause of each deformity, not only the deformity itself.
4. Expect depleted septal cartilage and plan for ear or costal cartilage in advance, and consent the patient for donor site harvest.
5. Use the open approach in most cases, with careful dissection in scarred planes to preserve the skin flap blood supply.
6. Prefer reconstruction with autologous cartilage to further resection; most secondary deformities are deficiencies.
7. Set realistic expectations: the aim is improvement, not perfection, and some patients are not good candidates for further surgery, particularly where BDD is suspected.`,
        },
      ],
    },
    {
      title: 'Special Groups and Practice in Resource-Limited Settings',
      content: `Rhinoplasty principles must be adapted to the age, sex, ethnicity, physiological state and clinical context of the patient, and to the resources available.`,
      subsections: [
        {
          title: 'Children and Adolescents',
          content: `The nose and septum continue to grow into the teens, and the septum is an important growth centre of the midface. Animal studies and clinical experience suggest that extensive septal resection in childhood can impair nasal and midfacial growth. Elective aesthetic rhinoplasty is therefore usually deferred until nasal growth is largely complete, often quoted as around 15–16 years in girls and 17–18 years in boys, and only when the adolescent is mature enough to consent with parental agreement.

Surgery in children is nevertheless indicated for:

- **Trauma**: nasal fractures in children are often greenstick and may be missed; septal haematoma must be sought and drained urgently, because septal cartilage necrosis in a child causes saddle nose and midfacial hypoplasia. Displaced fractures are reduced within a few days, earlier than in adults because bones unite quickly.
- **Severe airway obstruction**: conservative septoplasty, repositioning rather than resecting cartilage, is acceptable.
- **The cleft lip nasal deformity**: primary nasal correction at the time of lip repair, with definitive septorhinoplasty after growth and after orthognathic surgery if required.
- **Congenital lesions**: nasal dermoids, gliomas and encephaloceles require imaging before surgery because of possible intracranial extension.`,
        },
        {
          title: 'The Elderly Patient',
          content: `Older patients often present with tip ptosis, a long nose, thin skin, weak and attenuated cartilages, fragile nasal bones and airway obstruction from loss of tip support and valve collapse. Rhinophyma, a phymatous change of rosacea more often seen in older men of lighter skin, is treated by excision and dermabrasion rather than rhinoplasty. Comorbidities and anticoagulant therapy must be managed with the patient's physician. Osteotomies should be minimal or avoided, because fragile bones fragment and the nasal airway may be compromised. Costal cartilage is often calcified and more difficult to carve. Conservative tip support and rotation with a strut or septal extension graft often improves both appearance and breathing.`,
        },
        {
          title: 'Pregnancy, Men and Specific Conditions',
          content: `**Pregnancy**: elective rhinoplasty is deferred until after pregnancy and lactation. Pregnancy rhinitis, caused by hormonal mucosal congestion, resolves after delivery and should not be mistaken for a structural problem. Nasal fractures in pregnancy can be reduced under local anaesthesia, avoiding unnecessary general anaesthesia, and imaging should be limited.

**Men**: male aesthetic ideals include a straighter, stronger dorsum without a supratip break, a more obtuse nasofrontal angle and a less rotated tip (nasolabial angle about 90–95°). Overrotation and overreduction feminise the male nose and are poorly tolerated. Male patients may have higher rates of dissatisfaction, which is why careful assessment of expectations matters.

**Saddle nose from systemic disease**: in granulomatosis with polyangiitis, reconstruction is undertaken only after a period of sustained disease remission under rheumatological care, preferably with autologous costal cartilage. Similar caution applies to relapsing polychondritis, leprosy and rhinoscleroma, where active infection must be fully treated first.

**The cleft lip nose**: the deformity (short columella, displaced and slumped lower lateral cartilage, deviated caudal septum, deficient piriform base) is a specialised topic in its own right; definitive rhinoplasty usually needs open structural grafting with septal or costal cartilage.`,
        },
        {
          title: 'Practice in Resource-Limited Settings',
          content: `Excellent rhinoplasty does not require expensive equipment, but it does require good analysis, sound technique and honest follow-up. Practical adaptations in the Nigerian and West African setting include:

- **Instruments**: a basic set of fine scissors, elevators, a Cottle elevator, rasps, straight and guarded osteotomes, and fine needle holders is sufficient. Power instruments such as piezoelectric devices are useful but not essential.
- **Photography**: a smartphone with a standardised protocol, a plain background and a fixed light source provides adequate documentation; store images securely and with consent.
- **Graft material**: autologous cartilage is cheaper and safer in the long term than imported alloplastic implants, and septal, conchal and costal cartilage are always available. Diced cartilage wrapped in the patient's own fascia gives smooth augmentation without expensive implants.
- **Anaesthesia**: many procedures, including fracture reduction and limited tip surgery, can be performed under local anaesthesia with sedation, which reduces cost and theatre time where general anaesthesia is limited.
- **Trauma**: early recognition and closed reduction of nasal fractures within the first one to two weeks, and drainage of septal haematoma, prevent many late deformities that otherwise need complex septorhinoplasty.
- **Endemic disease**: biopsy and treat rhinoscleroma, leprosy, tuberculosis and syphilis before reconstruction, and screen for granulomatosis with polyangiitis in unexplained saddle nose with perforation.
- **Keloid risk**: counsel patients, use meticulous closure, and consider early scar management for columellar and alar base scars.
- **Training**: the open approach is the better teaching tool; video recording of cases, joint operating and regular audit of outcomes with photographs and the NOSE scale improve results.
- **Ethical practice**: aesthetic surgery should be offered with the same standards of consent, psychological screening and follow-up as elsewhere, and patients should be protected from untrained practitioners and from inappropriate implants or fillers.`,
        },
      ],
    },
  ],
  keyPoints: [
    "Rhinoplasty must achieve both form and function; never trade the airway for appearance.",
    "Dissect in the sub-SMAS, supraperichondrial and subperiosteal plane to preserve the blood supply and the thickness of the skin envelope.",
    "The lateral nasal arteries above the alar groove are the main blood supply to the tip skin after the open approach; avoid deep alar base excisions combined with extensive tip defatting.",
    "The major tip support mechanisms are the strength of the lower lateral cartilages, the medial crural footplate attachment to the caudal septum and the scroll attachment to the upper lateral cartilages.",
    "The internal nasal valve, normally about 10–15° between septum and upper lateral cartilage, is the narrowest part of the airway; narrowing after hump reduction is prevented by spreader grafts or flaps.",
    "Screen every aesthetic candidate for body dysmorphic disorder and unrealistic expectations; declining to operate is a valid decision.",
    "Analyse the nose systematically on frontal, lateral, oblique and basal views, and convert each finding into a specific surgical problem.",
    "Preserve an L-strut of at least 10 mm dorsally and caudally during septoplasty to prevent saddle nose and loss of tip support.",
    "Component dorsal reduction allows controlled, separate reduction of bone and cartilage with preservation of the upper lateral cartilages.",
    "Keep the lateral osteotomy low at the piriform aperture, preserve Webster's triangle and do not extend the cut above the medial canthal level, to avoid valve narrowing and rocker deformity.",
    "Leave at least about 6 mm of lateral crus after cephalic trim to avoid alar retraction and external valve collapse.",
    "Noses of African descent commonly need augmentation and structural support with autologous cartilage, plus conservative alar base reduction, rather than reduction surgery.",
    "Septal haematoma requires urgent drainage, especially in children, to prevent cartilage necrosis and saddle nose.",
    "Wait at least 12 months before revision, and plan for ear or costal cartilage because most secondary deformities are deficiencies.",
  ],
  examTips: [
    "When given photographs, present your analysis in a fixed order: skin, facial proportions, frontal, lateral, basal and oblique views, then internal examination, ending with a problem list and a plan.",
    "Be ready to draw and label the tip support mechanisms, the keystone area and the internal valve; diagrams score heavily in the viva.",
    "Quote ideal values with their ranges and state that they derive mainly from European populations and must be adapted for African patients and for men.",
    "For the deviated nose, always say that the septum must be corrected first because the external nose follows the septum, and describe release, straightening, splinting and osteotomies in sequence.",
    "If asked to compare open and endonasal approaches, use a table of exposure, scar, oedema, support, teaching value and indications rather than a list of opinions.",
    "Explain how each grafting technique works mechanically, for example how spreader grafts widen the internal valve angle, rather than simply listing graft names.",
    "Mention body dysmorphic disorder screening and informed consent unprompted in any question on aesthetic rhinoplasty; examiners regard it as a marker of safe practice.",
  ],
  clinicalPearls: [
    "The skin at the rhinion is the thinnest on the nose, so leave the skeletal dorsum slightly higher there to achieve a straight soft tissue profile.",
    "A positive modified Cottle manoeuvre, supporting the lateral wall from inside with a cotton bud, predicts benefit from spreader or batten grafts better than the classic Cottle test.",
    "Brisk tip recoil on palpation suggests strong support; a soft, sluggish tip will lose projection after surgery unless support is rebuilt.",
    "In thick skin, structure beats finesse: a strong septal extension graft gives more visible definition than delicate onlay grafts.",
    "Assess and show the patient facial asymmetry before surgery; otherwise residual deviation will be blamed on the operation.",
    "Quilting sutures after septoplasty usually remove the need for nasal packing and reduce haematoma.",
    "Perform alar base reduction last, after the tip has been set, because deprojection and rotation change alar flare.",
    "In a saddle nose with septal perforation and crusting, think of granulomatosis with polyangiitis and check ANCA before planning reconstruction.",
  ],
  commonMistakes: [
    "Operating on a patient with body dysmorphic disorder or unrealistic expectations without adequate assessment.",
    "Reducing a dorsal hump without reconstructing the middle vault, leading to inverted V deformity and internal valve collapse.",
    "Overresecting the lateral crura during cephalic trim, producing pinched tip, alar retraction and external valve collapse.",
    "Failing to correct a caudal septal deviation, which is the commonest cause of persistent obstruction after septorhinoplasty.",
    "Placing the lateral osteotomy too high or failing to preserve Webster's triangle, causing rocker deformity or valve narrowing.",
    "Applying European aesthetic targets to patients of African descent, producing an unnatural, ethnically incongruous nose.",
    "Using alloplastic implants for tip projection or under thin, scarred skin, with subsequent extrusion.",
    "Attempting revision before the tissues have settled, or without planning for an alternative cartilage donor site.",
  ],
  references: [
    "Rohrich RJ, Adams WP Jr, Ahmad J, Gunter JP, editors. Dallas Rhinoplasty: Nasal Surgery by the Masters. 3rd ed. St Louis: Quality Medical Publishing; 2014.",
    "Daniel RK. Mastering Rhinoplasty: A Comprehensive Atlas of Surgical Techniques with Integrated Video Clips. 2nd ed. Berlin: Springer; 2010.",
    "Neligan PC, editor. Plastic Surgery. 4th ed. Volume 2: Aesthetic Surgery. Elsevier; 2018.",
    "Chung KC, editor. Grabb and Smith's Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.",
    "Sheen JH. Spreader graft: a method of reconstructing the roof of the middle nasal vault following rhinoplasty. Plast Reconstr Surg. 1984;73(2):230–239.",
    "Rohrich RJ, Muzaffar AR, Janis JE. Component dorsal hump reduction: the importance of maintaining dorsal aesthetic lines in rhinoplasty. Plast Reconstr Surg. 2004;114(5):1298–1308.",
    "Toriumi DM, Mueller RA, Grosch T, Bhattacharyya TK, Larrabee WF Jr. Vascular anatomy of the nose and the external rhinoplasty approach. Arch Otolaryngol Head Neck Surg. 1996;122(1):24–34.",
    "Byrd HS, Hobar PC. Rhinoplasty: a practical guide for surgical planning. Plast Reconstr Surg. 1993;91(4):642–654.",
    "Guyuron B, Uzzo CD, Scull H. A practical classification of septonasal deviation and an effective guide to septal surgery. Plast Reconstr Surg. 1999;104(7):2202–2209.",
    "Daniel RK, Calvert JW. Diced cartilage grafts in rhinoplasty surgery. Plast Reconstr Surg. 2004;113(7):2156–2171.",
    "Stewart MG, Witsell DL, Smith TL, Weaver EM, Yueh B, Hannley MT. Development and validation of the Nasal Obstruction Symptom Evaluation (NOSE) scale. Otolaryngol Head Neck Surg. 2004;130(2):157–163.",
    "Ishii LE, Tollefson TT, Basura GJ, et al. Clinical practice guideline: improving nasal form and function after rhinoplasty. Otolaryngol Head Neck Surg. 2017;156(2 Suppl):S1–S30.",
    "Ofodile FA, Bokhari FJ, Ellis C. The black American nose. Ann Plast Surg. 1993;31(3):209–218.",
    "Stranc MF, Robertson GA. A classification of injuries of the nasal skeleton. Ann Plast Surg. 1979;2(6):468–474.",
    "Tardy ME Jr. Rhinoplasty: The Art and the Science. Philadelphia: WB Saunders; 1997.",
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: "A 24-year-old woman underwent open rhinoplasty with hump reduction, cephalic trim and bilateral alar wedge excisions placed 4 mm above the alar groove. Extensive defatting of the tip was performed. On the third postoperative day the tip skin is dusky. Which vessel injury most likely explains this?",
      options: [
        "Division of the columellar artery alone",
        "Injury to the dorsal nasal artery at the radix",
        "Division of the lateral nasal arteries above the alar groove",
        "Injury to the sphenopalatine artery during septoplasty",
        "Thrombosis of the anterior ethmoidal artery within the orbit",
      ],
      correctAnswer: 2,
      explanation: "After an open approach the columellar artery is divided, and tip skin survives mainly on the lateral nasal arteries, which run in the subdermal plexus 2–3 mm above the alar groove. High alar wedge excisions combined with tip defatting divide or injure this supply and cause necrosis. Division of the columellar artery alone is routine and well tolerated. The dorsal nasal artery supplies the upper dorsum, and the sphenopalatine and intraorbital ethmoidal vessels supply mainly the septum and lateral wall rather than tip skin.",
    },
    {
      id: 'q2',
      question: "A 30-year-old man had a large dorsal hump removed en bloc through an endonasal approach 18 months ago. He now complains of bilateral nasal obstruction, and on frontal view there is a visible shadow outlining the caudal edge of the nasal bones. What is the most appropriate corrective procedure?",
      options: [
        "Bilateral spreader grafts",
        "Repeat lateral osteotomies",
        "Alar batten grafts",
        "Bilateral inferior turbinate reduction",
        "Dorsal onlay of diced cartilage alone",
      ],
      correctAnswer: 0,
      explanation: "This is an inverted V deformity: the upper lateral cartilages have collapsed inward from the nasal bones after hump removal without middle vault reconstruction, narrowing the internal valve. Spreader grafts restore middle vault width and open the valve angle. Repeat osteotomies would narrow the vault further. Batten grafts address lateral wall or external valve collapse. Turbinate reduction treats mucosal obstruction but not the structural deformity. A dorsal onlay camouflages contour but does not widen the valve.",
    },
    {
      id: 'q3',
      question: "During septoplasty for a 28-year-old woman undergoing rhinoplasty, the surgeon plans to harvest septal cartilage for tip grafts. Which principle best prevents postoperative saddle deformity and loss of tip support?",
      options: [
        "Removing the perpendicular plate of the ethmoid with the cartilage",
        "Making a complete transfixion incision for access",
        "Harvesting cartilage only from the caudal septum",
        "Placing nasal packing for five days",
        "Preserving a dorsal and caudal L-strut of at least 10 mm",
      ],
      correctAnswer: 4,
      explanation: "An L-shaped strut of dorsal and caudal septum at least 10 mm wide (many prefer 15 mm) supports the dorsum and tip; preserving it is the key safeguard when harvesting septal cartilage. Removing the perpendicular plate does not by itself support the dorsum and risks the cribriform plate. A complete transfixion releases a tip support mechanism. Harvesting from the caudal septum destroys the very strut that supports the tip. Prolonged packing does not prevent saddle deformity and adds discomfort and infection risk.",
    },
    {
      id: 'q4',
      question: "A 26-year-old Nigerian woman requests refinement of her nose. She has thick sebaceous skin, a low dorsum, a broad underprojected tip with weak lower lateral cartilages, a short columella and wide alar flare. Which operative plan is most appropriate?",
      options: [
        "Dorsal reduction, lateral osteotomies and cephalic trim",
        "Dorsal augmentation, septal extension graft with tip sutures and conservative alar base reduction",
        "Silicone L-shaped implant for dorsum and tip through an endonasal approach",
        "Aggressive tip defatting and cap graft only",
        "Tip sutures alone through a closed approach",
      ],
      correctAnswer: 1,
      explanation: "These features call for augmentation and strong structural support. Dorsal augmentation with autologous cartilage, a septal extension graft supporting sutured domes, and conservative alar base reduction refine the nose while preserving ethnic harmony. Reduction and osteotomies would worsen the low dorsum. A silicone L-shaped implant projecting the tip risks extrusion through the tip skin. Defatting thick skin risks necrosis, and a cap graft alone cannot hold projection. Sutures alone fail in weak cartilage under thick skin.",
    },
    {
      id: 'q5',
      question: "A 35-year-old man has unilateral left nasal obstruction since an assault years ago. On examination the caudal septum bulges into the left nostril, the dorsum is straight and the turbinates are normal after decongestion. After septoplasty elsewhere his obstruction persists. What is the most likely cause?",
      options: [
        "Internal valve collapse from upper lateral cartilage weakness",
        "Inferior turbinate hypertrophy on the right",
        "Synechiae between the middle turbinate and septum",
        "Uncorrected caudal septal deviation",
        "Allergic rhinitis",
      ],
      correctAnswer: 3,
      explanation: "Caudal septal deviation is the commonest cause of persistent obstruction after septal surgery, because it is difficult to correct through a limited approach and is often left untreated. It requires release from the anterior nasal spine and fixation in the midline, scoring and splinting, or caudal replacement. The straight dorsum argues against middle vault collapse. Right turbinate hypertrophy would not explain left obstruction. Synechiae are possible but less common, and the normal decongested mucosa makes allergic rhinitis unlikely.",
    },
    {
      id: 'q6',
      question: "A 22-year-old woman has a nasolabial angle of 85°, a long nose and a drooping tip that dips further when she smiles. Her tip projection is satisfactory. Which combination best addresses her concern?",
      options: [
        "Caudal septal shortening, tongue-in-groove fixation with rotation and release of the depressor septi",
        "Medial crural overlay and septal extension graft placed caudally",
        "Extended spreader grafts to lengthen the nose",
        "Alar base wedge excision and nostril sill excision",
        "Shield graft and cap graft",
      ],
      correctAnswer: 0,
      explanation: "She has an underrotated tip with depressor septi overactivity. Shortening the caudal septum, fixing the medial crura with rotation by tongue-in-groove, and releasing the depressor septi rotate and stabilise the tip without changing projection. Medial crural overlay causes caudal rotation, worsening the problem, and a caudally placed extension graft lengthens the nose. Extended spreader grafts lengthen rather than shorten. Alar base surgery does not alter rotation. Shield and cap grafts mainly increase projection and may worsen the drooping appearance.",
    },
    {
      id: 'q7',
      question: "A 19-year-old man sustained a lateral blow to the nose 5 days ago. The nose is deviated to the right with a depressed left nasal bone, and anterior rhinoscopy shows a soft, bluish, fluctuant swelling on both sides of the septum. What is the most urgent step?",
      options: [
        "Closed reduction of the nasal bones under local anaesthesia",
        "CT scan of the facial bones",
        "Incision and drainage of the septal swelling with quilting sutures or light packing",
        "Oral antibiotics and review in one week",
        "Delayed septorhinoplasty at six months",
      ],
      correctAnswer: 2,
      explanation: "Bilateral fluctuant septal swelling after trauma is a septal haematoma. It separates the cartilage from its perichondrial blood supply and, untreated, leads to abscess, cartilage necrosis and saddle nose, so it must be drained urgently with measures to prevent reaccumulation. Closed reduction is appropriate within two weeks but is not the most urgent step. CT is unnecessary for an isolated nasal fracture. Antibiotics alone do not evacuate the clot, and delayed surgery ignores an emergency.",
    },
    {
      id: 'q8',
      question: "After hump reduction, a surgeon performs bilateral lateral osteotomies that begin high on the frontal process and extend above the level of the medial canthi into the thick radix bone. On pressing the lower bones inward, the upper ends move outward. Which deformity has been created?",
      options: [
        "Open roof deformity",
        "Inverted V deformity",
        "Pollybeak deformity",
        "Saddle deformity",
        "Rocker deformity",
      ],
      correctAnswer: 4,
      explanation: "The rocker deformity occurs when the lateral osteotomy extends too high into the thick radix bone, so infracturing the lower fragment levers the superior end outward, widening the radix. It is avoided by keeping the superior extent at or below the medial canthal level and completing a transverse cut. Open roof follows hump reduction without osteotomies. Inverted V follows upper lateral cartilage collapse. Pollybeak is supratip fullness, and saddle deformity is loss of dorsal height.",
    },
    {
      id: 'q9',
      question: "A 27-year-old woman with thin skin underwent cephalic trim leaving 3 mm of lateral crus. A year later she has a pinched tip, alar notching and collapse of the alar walls on inspiration. Which reconstruction most directly addresses the cause?",
      options: [
        "Further cephalic trim to balance the alar rims",
        "Lateral crural strut grafts with alar rim grafts",
        "Spreader grafts alone",
        "Medial crural footplate excision",
        "Triamcinolone injection to the supratip",
      ],
      correctAnswer: 1,
      explanation: "Overresection of the lateral crura below the recommended residual strip of about 6 mm weakens the external valve and causes pinching, notching and dynamic collapse. Lateral crural strut grafts restore length and strength to the lateral crura, and alar rim grafts support the rim. Further trimming would worsen the problem. Spreader grafts treat the internal valve and middle vault, not the alar walls. Footplate excision widens the nostril sill area but does not support the lateral wall. Triamcinolone treats soft tissue pollybeak.",
    },
    {
      id: 'q10',
      question: "A 32-year-old man reports nasal obstruction. When the examiner supports the right lateral nasal wall from inside with a cotton bud at the junction of upper and lower lateral cartilages, his breathing improves markedly. Turbinates and septum are normal. Which intervention is most likely to help?",
      options: [
        "Submucous resection of the inferior turbinate",
        "Medial osteotomy",
        "Nasal steroid spray alone",
        "Spreader or alar batten graft to the right side",
        "Columellar strut graft",
      ],
      correctAnswer: 3,
      explanation: "A positive modified Cottle manoeuvre localises obstruction to lateral wall collapse at the valve area and predicts benefit from structural support, such as a spreader graft for the internal valve or an alar batten graft for lateral wall collapse. Turbinate reduction is not indicated with normal turbinates. Osteotomies narrow the vault and could worsen the valve. Nasal steroids treat mucosal disease, not structural collapse. A columellar strut supports the tip but does not support the lateral wall.",
    },
    {
      id: 'q11',
      question: "A 25-year-old woman attends for her third consultation about a small nasal hump that is barely visible. She has had two previous rhinoplasties elsewhere, spends hours checking mirrors, avoids social events and brings edited photographs of herself. What is the most appropriate next step?",
      options: [
        "Perform a minor rasping of the dorsum under local anaesthesia",
        "Defer surgery and refer for psychiatric or psychological assessment for body dysmorphic disorder",
        "Offer filler injection to camouflage the hump",
        "Perform revision rhinoplasty with costal cartilage",
        "Show computer morphing to reassure her about the outcome",
      ],
      correctAnswer: 1,
      explanation: "Preoccupation with a minimal defect, repeated dissatisfaction after surgery, time-consuming checking and social avoidance strongly suggest body dysmorphic disorder. Surgery rarely helps and often worsens distress, so surgery should be deferred and the patient referred for psychiatric assessment. A minor rasping or filler still treats a psychiatric problem with a procedure. Revision with costal cartilage is disproportionate. Morphing risks reinforcing unrealistic expectations and can be perceived as a guarantee.",
    },
    {
      id: 'q12',
      question: "A 29-year-old woman is assessed on lateral view. The distance from the alar crease to the tip divided by the distance from nasion to tip is 0.48. Which conclusion is correct?",
      options: [
        "The tip is overprojected",
        "The tip is overrotated",
        "The radix is too high",
        "The nasolabial angle is acute",
        "The tip is underprojected",
      ],
      correctAnswer: 4,
      explanation: "The Goode ratio compares tip projection from the alar crease with nasal length from nasion to tip; the commonly quoted ideal is 0.55–0.60, so 0.48 indicates underprojection. An overprojected tip would give a ratio above the ideal. The ratio describes projection, not rotation, which is assessed by the nasolabial angle and nasal length. Radix height is judged by its position relative to the lid crease and lash line. The ratio says nothing directly about the nasolabial angle.",
    },
    {
      id: 'q13',
      question: "A 38-year-old woman has a saddle nose, nasal crusting, recurrent epistaxis and a septal perforation. She has no history of trauma or surgery. Urinalysis shows microscopic haematuria. What should be done before any reconstruction?",
      options: [
        "ANCA testing, renal assessment and biopsy of nasal mucosa",
        "Immediate dorsal augmentation with diced cartilage",
        "Silicone septal button and dorsal implant",
        "Closed reduction and splinting",
        "CT scan and proceed to costal cartilage reconstruction the same week",
      ],
      correctAnswer: 0,
      explanation: "Saddle nose with crusting, epistaxis, perforation and haematuria suggests granulomatosis with polyangiitis. ANCA testing, renal assessment and mucosal biopsy establish the diagnosis, and reconstruction is undertaken only after sustained remission under rheumatological care. Immediate augmentation in active vasculitis risks graft loss and further destruction. A septal button may relieve symptoms but an implant in active disease is unsafe. Closed reduction is irrelevant without a fracture. Proceeding the same week ignores the systemic disease.",
    },
    {
      id: 'q14',
      question: "A surgeon plans to increase tip projection in a 24-year-old woman with a stable caudal septum and weak, short medial crura. According to the tripod concept, which manoeuvre will increase projection and produce cephalic rotation?",
      options: [
        "Medial crural overlay",
        "Lateral crural overlay alone",
        "Lateral crural steal",
        "Excision of the domes",
        "Shortening of all three legs of the tripod",
      ],
      correctAnswer: 2,
      explanation: "Lateral crural steal recruits part of the lateral crus into the medial crus, lengthening the medial leg of the tripod and shortening the lateral legs, which increases projection and rotates the tip cephalically. Medial crural overlay shortens the medial leg, causing deprojection and caudal rotation. Lateral crural overlay alone rotates the tip cephalically but deprojects slightly. Dome excision and shortening all three legs reduce projection. Lateral crural steal therefore best fits the goal described.",
    },
    {
      id: 'q15',
      question: "A 45-year-old man requests dorsal augmentation after a saddle deformity from childhood trauma. His septum was resected at previous surgery. He wants the most reliable long-term structural result for both dorsum and tip support. Which graft source is best?",
      options: [
        "Remaining septal cartilage",
        "Conchal cartilage",
        "Silicone implant through an endonasal approach",
        "Costal cartilage",
        "Porous polyethylene sheet",
      ],
      correctAnswer: 3,
      explanation: "With depleted septum and a need for both dorsal augmentation and tip support, costal cartilage provides abundant strong cartilage for dorsal grafts, septal extension and struts. Warping can be minimised by careful carving. Residual septum is inadequate after previous resection. Conchal cartilage is curved and weak for structural use. Silicone and porous polyethylene avoid donor sites but carry infection and extrusion risks, especially when used for tip support in a previously operated nose.",
    },
    {
      id: 'q16',
      question: "A 31-year-old woman returns 9 months after rhinoplasty for a humped nose with thick skin. There is fullness above the tip with loss of the supratip break. The cartilaginous dorsum feels appropriately reduced and the tip support is firm. What is the most appropriate initial management?",
      options: [
        "Immediate revision to lower the cartilaginous septum",
        "Columellar strut graft",
        "Bilateral lateral osteotomies",
        "Shield graft to increase tip projection",
        "Taping and small doses of dilute triamcinolone into the supratip",
      ],
      correctAnswer: 4,
      explanation: "With the cartilaginous dorsum appropriately reduced and the tip support firm, this is a soft tissue pollybeak from scar in the supratip dead space beneath thick skin. Taping and small doses of dilute triamcinolone injected deep into the supratip are appropriate first measures, and revision should wait until tissues settle. Lowering the septum treats a cartilaginous pollybeak, which is not present. A strut or shield graft would be considered only if tip support were lost. Osteotomies do not address the supratip.",
    },
    {
      id: 'q17',
      question: "A 34-year-old man with a twisted nose after a road traffic crash has a C-shaped deviation of the dorsum and caudal septum. Which sequence reflects the correct principle for correction?",
      options: [
        "Release deforming forces, straighten and splint the septum, fix the caudal septum to the spine, then osteotomise the bony vault",
        "Perform osteotomies first, then decide on septal surgery if the nose remains crooked",
        "Camouflage the deviation with onlay grafts only",
        "Perform cephalic trim and tip sutures first, then septoplasty",
        "Insert a silicone dorsal implant to mask the deviation",
      ],
      correctAnswer: 0,
      explanation: "The external nose follows the septum, so the deviated nose is corrected by releasing all deforming attachments, straightening the septum by resection, scoring and splinting with spreader grafts, fixing the caudal septum in the midline and then performing osteotomies to centralise the bony vault. Osteotomies alone leave the septum to pull the nose back. Camouflage or an implant masks deviation and leaves obstruction. Tip work before the septum is corrected builds on an unstable base.",
    },
    {
      id: 'q18',
      question: "A 12-year-old boy has a deviated septum with severe bilateral nasal obstruction impairing sleep and school performance. His parents also request reshaping of his nasal hump. What is the most appropriate approach?",
      options: [
        "Full aesthetic septorhinoplasty with hump reduction and osteotomies now",
        "Submucous resection of most of the septal cartilage",
        "No surgery until he reaches 18 years",
        "Conservative septoplasty, repositioning rather than resecting cartilage, deferring aesthetic surgery until growth is complete",
        "Dorsal reduction alone",
      ],
      correctAnswer: 3,
      explanation: "In children the septum is a growth centre, and extensive resection may impair nasal and midfacial growth. Severe functional obstruction justifies conservative septoplasty that repositions rather than removes cartilage, while aesthetic surgery is deferred until growth is largely complete. Full aesthetic surgery now risks growth disturbance and unstable results. Submucous resection is too aggressive. Withholding all surgery ignores significant functional impairment. Dorsal reduction alone does not address the obstruction and is premature.",
    },
    {
      id: 'q19',
      question: "A 28-year-old woman is scheduled for open rhinoplasty. In discussing the approach, she asks why the open approach is chosen over endonasal surgery for her complex asymmetric tip. Which statement is the most accurate advantage of the open approach?",
      options: [
        "It produces less postoperative tip oedema",
        "It allows undistorted direct visualisation for precise suture and graft placement",
        "It preserves all tip support mechanisms",
        "It avoids any external scar",
        "It shortens operating time",
      ],
      correctAnswer: 1,
      explanation: "The main advantage of the open approach is direct, undistorted binocular exposure of the framework, allowing accurate diagnosis and precise placement and fixation of sutures and grafts, which is ideal for complex asymmetric tips. It causes more, not less, tip oedema. It disrupts some tip support, which must be restored. It leaves a columellar scar, whereas the endonasal approach leaves none. It usually takes longer than endonasal surgery.",
    },
    {
      id: 'q20',
      question: "During lateral osteotomy for narrowing of a wide bony base in a 30-year-old man, the surgeon starts the cut at the very floor of the piriform aperture, level with the attachment of the inferior turbinate, and infractures the whole lateral wall. Postoperatively the patient develops new nasal obstruction. Which technical error is most likely?",
      options: [
        "Failure to perform a medial osteotomy",
        "Use of a guarded rather than straight osteotome",
        "Failure to preserve Webster's triangle at the inferior end of the osteotomy",
        "Performing the osteotomy percutaneously",
        "Using a low-to-high rather than low-to-low path",
      ],
      correctAnswer: 2,
      explanation: "Preserving a small triangle of bone at the inferior end of the lateral osteotomy near the head of the inferior turbinate (Webster's triangle) prevents medial displacement of the lateral wall into the internal valve. Starting the cut at the floor of the aperture moves this bone medially, narrowing the valve and causing obstruction. Omitting a medial osteotomy affects control of the fracture but not this valve area. Guarded and percutaneous techniques are acceptable. Low-to-high is the standard path for most narrowing.",
    },
    {
      id: 'q21',
      question: "A 40-year-old man is to undergo septorhinoplasty with osteotomies. The surgeon plans infiltration with 1% lidocaine containing 1:100,000 adrenaline. He weighs 70 kg. What is the approximate maximum safe volume of this solution?",
      options: [
        "49 mL",
        "21 mL",
        "70 mL",
        "35 mL",
        "100 mL",
      ],
      correctAnswer: 0,
      explanation: "The maximum dose of lidocaine with adrenaline is generally quoted as 7 mg/kg, giving 490 mg for a 70 kg patient. A 1% solution contains 10 mg/mL, so the maximum is about 49 mL. The figure 21 mL corresponds to the plain lidocaine limit of 3 mg/kg. The figures 70 mL and 100 mL exceed the safe dose. The figure 35 mL corresponds to 5 mg/kg and is safe but is not the maximum. In practice far smaller volumes are needed.",
    },
    {
      id: 'q22',
      question: "A 33-year-old woman complains of persistent nasal deformity 4 months after rhinoplasty. She has a small dorsal irregularity and diffuse tip swelling. She asks for immediate revision. What is the best advice?",
      options: [
        "Proceed with open revision next week",
        "Inject hyaluronic acid filler into the tip",
        "Perform bilateral lateral osteotomies to smooth the dorsum",
        "Reassure, document with photographs and defer revision until at least 12 months after surgery",
        "Remove all grafts to reduce swelling",
      ],
      correctAnswer: 3,
      explanation: "Tip swelling and minor irregularities often improve for 12 months or more, especially after the open approach and in thick skin. Revision is generally deferred for at least 12 months unless there is an urgent functional problem, with photographic documentation and reassurance meanwhile. Early revision operates in oedematous, scarred tissue and may correct a problem that would have resolved. Filler in a recently operated nose risks vascular compromise and infection. Osteotomies do not smooth a dorsal irregularity, and removing grafts loses support.",
    },
    {
      id: 'q23',
      question: "After septoplasty and rhinoplasty, a 27-year-old woman with bilateral nasal packing develops fever of 39.5°C, a diffuse erythematous rash, vomiting and hypotension on the second postoperative day. What is the most important immediate action?",
      options: [
        "Oral paracetamol and observation",
        "Topical decongestant spray",
        "Add a second nasal pack to control bleeding",
        "Discharge on oral antibiotics",
        "Remove the packs, resuscitate and start intravenous antibiotics",
      ],
      correctAnswer: 4,
      explanation: "Fever, rash, vomiting and hypotension with nasal packs in place suggest toxic shock syndrome from staphylococcal toxin production. The packs must be removed at once, the patient resuscitated with intravenous fluids and broad-spectrum intravenous antibiotics started, with escalation to intensive care if needed. Paracetamol and observation delay life-saving treatment. Decongestants are irrelevant. Adding a pack worsens the source. Discharge on oral antibiotics is dangerous in a shocked patient.",
    },
    {
      id: 'q24',
      question: "A 23-year-old man requests reduction of a nasal hump. He has a prominent, straight bony and cartilaginous hump, a straight septum and good skin. The surgeon wishes to lower the dorsum while preserving the keystone area and the dorsal aesthetic lines. Which technique fits this aim?",
      options: [
        "En bloc hump resection with rasp",
        "Component dorsal reduction with spreader grafts",
        "Preservation rhinoplasty with a subdorsal septal strip excision",
        "Dorsal onlay graft",
        "Medial crural overlay",
      ],
      correctAnswer: 2,
      explanation: "Preservation rhinoplasty lowers the intact osteocartilaginous dorsum by removing a strip of septum beneath it, so the keystone and dorsal aesthetic lines are preserved; it suits straight, moderate humps with a straight septum. Component reduction is controlled but separates the upper lateral cartilages and opens the roof, requiring reconstruction. En bloc resection disrupts the keystone and risks overresection. A dorsal onlay augments rather than reduces. Medial crural overlay deprojects the tip and does not affect the hump.",
    },
    {
      id: 'q25',
      question: "A 36-year-old woman underwent tip deprojection by medial and lateral crural overlay. At the end of the procedure the nostrils appear wider and the alae flare more than before. What is the most appropriate step?",
      options: [
        "Reverse the deprojection",
        "Conservative alar base wedge excision placed just above the alar-facial groove",
        "Add bilateral spreader grafts",
        "Perform further cephalic trim",
        "Place a cap graft",
      ],
      correctAnswer: 1,
      explanation: "Deprojection predictably increases alar flare and nostril width, and alar base surgery is performed last for exactly this reason. A conservative, measured wedge excision placed about 1 mm above the alar-facial groove corrects flare with a hidden scar while protecting the lateral nasal artery. Reversing the deprojection abandons the surgical goal. Spreader grafts address the middle vault and internal valve. Further cephalic trim weakens the lateral crura. A cap graft increases projection, the opposite of the aim.",
    },
  ],
};

export default article;
