import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Cleft Lip and Palate: Comprehensive Multidisciplinary Management',
  overview: `Orofacial clefts are the commonest congenital anomalies of the head and neck and among the commonest of all birth defects. A cleft of the lip, alveolus or palate is not simply a gap to be closed: it is a disorder of facial form, feeding, breathing, hearing, speech, dentition, facial growth, appearance and psychological wellbeing that unfolds from the antenatal period until the end of facial growth in late adolescence. The child born with a complete cleft of the lip and palate in Enugu today may need a feeding plan in the first week, presurgical orthopaedics, lip and nose repair in early infancy, palate repair before speech develops, ventilation tubes for middle ear effusion, years of speech therapy, alveolar bone grafting in the mixed dentition, orthodontics, possibly a speech operation for velopharyngeal insufficiency, orthognathic surgery after growth ceases, and definitive rhinoplasty. No single surgeon can deliver this. Cleft care is the original model of multidisciplinary, protocol-driven, outcome-audited surgery.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, cleft surgery is examined at three levels. The first is the science: the embryology of the primary and secondary palates, the genetics and environmental risk factors, and the abnormal anatomy of the orbicularis oris, the cleft nose and the levator veli palatini. The second is judgement: the timing of each intervention, the choice between techniques, the selection of a speech operation from the findings of nasendoscopy and videofluoroscopy, and the recognition of syndromic and airway-compromised children. The third is operative detail: the markings of a rotation-advancement repair, the dissection of an intravelar veloplasty, the closure of a fistula and the grafting of an alveolar cleft.

The examiner will also expect you to know the realities of our environment. In Nigeria many children present late, some as adults with unrepaired clefts; families travel long distances, may be poor, and may hold beliefs that delay presentation; malnutrition and anaemia postpone surgery; speech therapists and orthodontists are scarce; and follow-up is often lost after the palate is closed. Charitable partnerships have greatly increased the number of primary repairs performed in Nigeria, but primary surgery without the rest of the protocol leaves children with fistulae, poor speech and untreated alveolar clefts. This lecture moves from definitions and epidemiology through embryology, anatomy and classification to the management of the newborn, primary lip, nose and palate repair, velopharyngeal dysfunction, the alveolar cleft, secondary deformities and maxillary hypoplasia, and finishes with special groups, outcome assessment and practice in resource-limited settings.`,
  learningObjectives: [
    'Describe the embryology of the primary and secondary palates and explain how failure of fusion or merging produces cleft lip, cleft palate and submucous cleft',
    'Summarise the global and Nigerian epidemiology of orofacial clefts, the genetic and environmental risk factors, recurrence risks and the commoner associated syndromes',
    'Describe the abnormal anatomy of the unilateral and bilateral cleft lip, the cleft lip nasal deformity and the cleft palate musculature, and relate each to the principles of repair',
    'Classify clefts using anatomical, Veau, Kernahan striped Y and LAHSAL systems and recognise the submucous cleft palate',
    'Plan the care of a newborn with a cleft, including feeding, airway management in Pierre Robin sequence, presurgical orthopaedics and the timing of each surgical stage',
    'Describe the principles, markings and steps of rotation-advancement and anatomical subunit lip repairs, bilateral lip repair, and von Langenbeck, two-flap, intravelar veloplasty and Furlow palatoplasty',
    'Assess and manage velopharyngeal insufficiency, palatal fistula, the alveolar cleft and maxillary hypoplasia',
    'Adapt cleft care protocols to late presentation, limited resources and loss to follow-up in the West African setting',
  ],
  sections: [
    {
      title: 'Definitions and Scope',
      content: `A cleft is a congenital fissure resulting from failure of fusion or merging of the embryonic facial processes. Clefts are conventionally divided by the incisive foramen into those of the **primary palate** (lip, alveolus and the triangle of hard palate anterior to the incisive foramen) and those of the **secondary palate** (hard palate posterior to the foramen and the soft palate). This division is embryological as well as anatomical, because the two palates form at different times by different mechanisms, and it explains why cleft lip with or without cleft palate (CL±P) behaves genetically as a different condition from isolated cleft palate (CP).

Key terms used throughout this lecture:

- **Complete cleft lip**: the cleft extends through the full height of the lip into the nostril floor, with no skin bridge.
- **Incomplete cleft lip**: some lip tissue is intact at the nostril sill; a band of skin (Simonart's band) may cross the cleft even when the deeper structures are complete.
- **Microform (forme fruste) cleft lip**: a vertical groove or scar-like furrow in the philtral column, a notch of the vermilion and often a subtle nasal deformity, with discontinuity of the underlying orbicularis oris.
- **Submucous cleft palate**: the mucosa is intact but the muscle beneath is divided and abnormally inserted, classically shown by Calnan's triad of bifid uvula, a translucent midline zone (zona pellucida) and a palpable notch in the posterior border of the hard palate.
- **Velopharyngeal dysfunction**: failure of the soft palate and pharyngeal walls to separate the oral and nasal cavities during speech; it may be due to insufficient tissue (insufficiency), poor movement (incompetence) or learned articulation (mislearning).
- **Syndromic cleft**: a cleft occurring as part of a recognised pattern of anomalies; **non-syndromic** clefts occur in an otherwise normal child.

The scope of cleft care is wider than surgery. The team includes the cleft surgeon, anaesthetist, paediatrician, specialist cleft nurse or feeding counsellor, speech and language therapist, audiologist and otolaryngologist, orthodontist, paediatric dentist, oral and maxillofacial surgeon, clinical geneticist, psychologist and social worker. Where every discipline is not available locally, the surgeon must still ensure each need is met, by referral, outreach or training.`,
    },
    {
      title: 'Epidemiology and Aetiology',
      content: `Orofacial clefts occur in roughly 1 in 700 live births worldwide, although the figure hides a wide ethnic and geographical variation. The highest birth prevalence is reported in Asian and Native American populations, intermediate rates in populations of European origin, and the lowest rates in populations of African origin. Hospital-based studies from Nigeria, beginning with Iregbulem's survey in Enugu in the early 1980s, have consistently reported a lower prevalence than in Europe or Asia, of the order of a few cases per 10,000 births. Hospital figures underestimate true prevalence, because many births occur outside hospitals, stillbirths and early neonatal deaths are under-recorded, and isolated cleft palate is easily missed at birth.`,
      subsections: [
        {
          title: 'Distribution of Cleft Types',
          content: `Across most published series the distribution is broadly similar:

| Feature | Cleft lip ± palate | Isolated cleft palate |
|---|---|---|
| Proportion of all clefts | About two-thirds (CLP the largest group) | About one-third |
| Sex ratio | Male predominance | Female predominance |
| Side | Left more than right more than bilateral (about 6:3:1) | Midline |
| Association with syndromes | Less often syndromic | Much more often syndromic |
| Ethnic variation | Marked | Less marked |
| Embryological origin | Primary palate, weeks 4–7 | Secondary palate, weeks 8–12 |

The female predominance in isolated cleft palate is usually explained by the later elevation and fusion of the palatal shelves in female embryos, which lengthens the period of vulnerability. In African series, isolated cleft lip forms a relatively larger share of clefts than in European series, but you should quote local data cautiously, because hospital samples are biased by which children reach a surgeon.`,
        },
        {
          title: 'Genetic Factors',
          content: `Non-syndromic clefts are multifactorial: several genes of moderate effect interact with environmental exposures. Variants in **IRF6** (interferon regulatory factor 6) are the best established; mutations in IRF6 cause **Van der Woude syndrome**, the commonest single-gene cleft syndrome, recognised by paired lower lip pits with CL±P or CP and autosomal dominant inheritance. Genome-wide association studies have identified further loci (for example on 8q24) whose contribution differs between populations, and work in African cohorts, including Nigerian centres, has contributed to this picture.

Recurrence risk for non-syndromic clefts is the figure parents most often ask for. Approximate empirical risks for CL±P are:

| Family situation | Approximate risk for the next child |
|---|---|
| No affected relatives | General population risk |
| One affected sibling, unaffected parents | About 4% |
| One affected parent | About 4% |
| Two affected siblings | About 9% |
| One affected parent and one affected sibling | About 17% |

Risks rise with severity (bilateral clefts carry a higher recurrence risk than unilateral incomplete clefts) and with the number of affected relatives. A syndromic cleft carries the recurrence risk of the syndrome, which may be 50% for an autosomal dominant condition, so every child must be examined carefully and genetic counselling given before quoting figures.`,
        },
        {
          title: 'Environmental Risk Factors',
          content: `Environmental factors acting in the first trimester include:

- **Maternal smoking**, with a dose-related increase in risk, and passive smoke exposure.
- **Alcohol**, particularly heavy or binge drinking.
- **Anticonvulsants**, notably phenytoin and sodium valproate; topiramate has also been implicated.
- **Retinoids** such as isotretinoin, and high-dose vitamin A.
- **Folate deficiency**; periconceptional folic acid appears protective in several studies, although the effect on clefts is less consistent than its effect on neural tube defects.
- **Maternal diabetes and obesity**.
- **Maternal corticosteroid use** in early pregnancy, where the evidence is mixed.
- **Infections and fever** in the first trimester, and occupational solvent exposure, with weak evidence.

In many Nigerian communities clefts are attributed to curses, eclipses or spiritual causes. Explaining the biological basis gently, and absolving the mother of blame, is part of the first consultation and often determines whether the family returns for surgery.`,
        },
        {
          title: 'Associated Syndromes',
          content: `More than 300 syndromes include clefting. Those the examiner expects you to know are:

| Syndrome | Genetics | Key features relevant to the cleft surgeon |
|---|---|---|
| Van der Woude | IRF6, autosomal dominant | Lower lip pits, CL±P or CP, variable expression |
| 22q11.2 deletion (velocardiofacial) | Microdeletion | CP or submucous cleft, severe VPI, cardiac defects, hypocalcaemia, immune deficiency, medially displaced internal carotid arteries |
| Stickler | COL2A1 and others, autosomal dominant | CP, Pierre Robin sequence, high myopia, retinal detachment, joint problems, hearing loss |
| Treacher Collins | TCOF1 and others | Malar and mandibular hypoplasia, CP, airway difficulty |
| Pierre Robin sequence | Sequence, may be isolated or syndromic | Micrognathia, glossoptosis, airway obstruction, U-shaped CP |
| Trisomy 13 | Chromosomal | Midline clefts, holoprosencephaly, poor prognosis |
| Amniotic band sequence | Sporadic | Atypical facial clefts, limb constriction rings |

The medially displaced internal carotid arteries in 22q11.2 deletion are important when a pharyngeal flap or sphincter pharyngoplasty is planned, and the airway problems of Robin sequence and Treacher Collins syndrome change the anaesthetic plan.`,
        },
      ],
    },
    {
      title: 'Embryology of the Lip and Palate',
      content: `The face develops between the fourth and twelfth weeks of gestation from five prominences surrounding the stomodeum: the single frontonasal prominence and the paired maxillary and mandibular prominences, all populated by neural crest–derived mesenchyme. A cleft results from failure of these processes to grow, meet, fuse or merge, and the time at which the failure occurs determines the cleft type.`,
      subsections: [
        {
          title: 'The Primary Palate (Weeks 4–7)',
          content: `In the fourth week, nasal placodes appear on the frontonasal prominence and invaginate to form nasal pits, flanked by medial and lateral nasal prominences. During the fifth and sixth weeks the maxillary prominences grow medially and push the medial nasal prominences towards the midline, where they merge to form the **intermaxillary segment**. This segment gives rise to the philtrum of the upper lip, the premaxillary part of the alveolus carrying the four incisors, and the triangular primary palate anterior to the incisive foramen.

The upper lip is completed when the maxillary prominence fuses with the merged medial nasal prominences. The epithelium at the line of contact must break down to allow mesenchymal penetration; failure of mesenchymal reinforcement leaves an epithelial wall that ruptures, producing a cleft. The lateral lip, including the lateral segment of the cupid's bow, comes from the maxillary prominence. Muscle precursors migrate into the lip from the second pharyngeal arch, which explains why the orbicularis oris is innervated by the facial nerve and why, in a cleft, muscle is deficient on the medial side and abnormally inserted on both sides.`,
        },
        {
          title: 'The Secondary Palate (Weeks 8–12)',
          content: `The secondary palate forms from two palatal shelves growing medially from the maxillary prominences. Initially the shelves hang vertically beside the tongue. Around the eighth week the tongue descends as the mandible grows and the neck extends, and the shelves elevate rapidly to a horizontal position above the tongue. They then meet in the midline, the medial edge epithelium disappears, and fusion proceeds from front to back, ending with the uvula at about the twelfth week. The shelves also fuse with the primary palate at the incisive foramen and with the nasal septum above.

Clefts of the secondary palate result from defective shelf growth, failure of elevation (for example when a small mandible keeps the tongue high, as in Pierre Robin sequence), failure of contact, failure of epithelial breakdown, or post-fusion rupture. Because fusion runs from anterior to posterior, the mildest clefts affect only the uvula or soft palate, and a cleft always extends forwards from the uvula. A submucous cleft represents incomplete muscle union beneath intact mucosa.

The two palates are formed at different times, so a cleft of the primary palate can disturb the secondary palate (the wide lip cleft prevents shelf contact), which is why CL with CP is common, whereas isolated CP arises later and independently.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy and Pathological Anatomy',
      content: `Every step of a cleft repair is an attempt to restore normal anatomy. The resident who understands the normal lip, nose and palate, and how the cleft distorts each, can reason through any technique rather than memorise it.`,
      subsections: [
        {
          title: 'The Normal Upper Lip',
          content: `The normal upper lip has a central philtrum bounded by two philtral columns, a cupid's bow with a central dip and two peaks, a white roll (the raised mucocutaneous ridge), the red vermilion with a central tubercle, and the wet mucosa behind the red line. The orbicularis oris has a deep sphincteric portion and a superficial portion whose fibres decussate in the midline and insert into the opposite philtral column, creating the columns themselves. Fibres also run to the alar base and the nasal spine. Sensation is from the infraorbital nerve, and the blood supply is from the superior labial arteries running deep to the muscle near the vermilion.`,
        },
        {
          title: 'The Unilateral Cleft Lip',
          content: `In a complete unilateral cleft lip:

- The **medial (non-cleft) lip element** is short vertically; the cupid's bow is rotated upwards on the cleft side and the peak on the cleft side lies higher than the non-cleft peak.
- The **lateral lip element** has adequate height but the white roll and vermilion thin out towards the cleft; the point where the white roll and vermilion are fullest is used as the lateral cupid's bow peak (the Noordhoff point).
- The **orbicularis oris** does not cross the cleft. On both sides the fibres turn upwards along the cleft margin, inserting into the columella base medially and the alar base laterally, producing the characteristic bulge lateral to the cleft when the child smiles or cries.
- The **alveolus** is cleft, usually between the lateral incisor and canine, and the premaxilla is rotated outwards and forwards while the lateral segment collapses medially and posteriorly.`,
        },
        {
          title: 'The Cleft Lip Nasal Deformity',
          content: `The nasal deformity is present in every complete cleft and many incomplete ones, and it is often the most stubborn part of the problem. Its features in a unilateral cleft are:

- The **alar base** on the cleft side is displaced laterally, posteriorly and inferiorly.
- The **lower lateral cartilage** on the cleft side is displaced caudally and laterally; its medial crus is short and its lateral crus long, so the dome is flattened and the alar rim hoods over the nostril, creating a horizontal nostril and a web inside the vestibule.
- The **columella** is short on the cleft side and its base deviates towards the non-cleft side.
- The **caudal septum** is dislocated off the nasal spine towards the non-cleft side, while the upper septum bows towards the cleft side, narrowing the airway.
- The **nasal floor** is deficient, and the maxilla beneath the cleft alar base is hypoplastic.

In the bilateral cleft the columella is very short and both alar domes are splayed, giving a broad, flat nasal tip with horizontal nostrils.`,
        },
        {
          title: 'The Bilateral Cleft Lip',
          content: `In the complete bilateral cleft the **prolabium** (the central lip segment derived from the medial nasal prominences) contains skin and subcutaneous tissue but no muscle. The **premaxilla** is attached only to the vomer and septum; freed from the restraining lip, it grows forwards and may protrude markedly and rotate. The lateral lip elements carry muscle that inserts into the alar bases. The prolabium has no white roll of good quality and its vermilion is poor, which is why most modern repairs build the central vermilion from the lateral elements. The columella is very short, and the prolabial skin was historically used to lengthen it secondarily, although contemporary practice favours primary nasal correction.`,
        },
        {
          title: 'The Normal and Cleft Palate',
          content: `The **hard palate** is formed by the palatine processes of the maxillae and the horizontal plates of the palatine bones. The mucoperiosteum is thick and is supplied mainly by the **greater palatine artery**, which emerges from the greater palatine foramen medial to the last erupted molar (the third molar in the adult; further forward, behind the deciduous molars, in the infant) and runs forwards; preserving this pedicle is essential when raising palatal flaps. The incisive foramen carries the nasopalatine vessels.

The **soft palate** contains five paired muscles. The **levator veli palatini** is the main elevator: arising from the petrous temporal bone and the cartilaginous eustachian tube, its two bellies normally form a sling in the middle third of the velum, pulling it upwards and backwards. The **tensor veli palatini** hooks around the pterygoid hamulus to form the palatine aponeurosis and opens the eustachian tube; it is supplied by the mandibular nerve. The **palatoglossus**, **palatopharyngeus** and **musculus uvulae** complete the group; all except the tensor are supplied by the pharyngeal plexus.

In a cleft palate the levator fibres run sagittally and insert abnormally into the posterior edge of the hard palate on each side of the cleft. The velum is short and cannot close against the posterior pharyngeal wall. The tensor cannot open the eustachian tube effectively, so **otitis media with effusion** affects the great majority of children with cleft palate. The goal of palate repair is not merely closure but **reorientation and reconstruction of the levator sling**, together with adequate velar length.`,
        },
      ],
    },
    {
      title: 'Classification of Clefts',
      content: `A classification should describe each element of the cleft (lip, alveolus, hard palate, soft palate), its side and its completeness, so that teams can record, compare and audit cases. No single system is universal; know the main ones and their limitations.`,
      subsections: [
        {
          title: 'Anatomical and Veau Classifications',
          content: `The simplest description divides clefts into CL, CLP and CP, each further described as unilateral or bilateral and complete or incomplete. Veau's classification of 1931, still widely quoted, applies to clefts of the palate:

| Veau group | Description |
|---|---|
| Veau I | Cleft of the soft palate only |
| Veau II | Cleft of the soft and hard palate up to the incisive foramen (secondary palate only) |
| Veau III | Complete unilateral cleft of the lip, alveolus and palate |
| Veau IV | Complete bilateral cleft of the lip, alveolus and palate |

Veau's system ignores isolated cleft lip, incomplete clefts and submucous clefts, which limits its use for audit.`,
        },
        {
          title: 'Kernahan Striped Y and LAHSAL',
          content: `**Kernahan's striped Y** (1971) represents the cleft on a Y-shaped diagram with numbered boxes. The two upper limbs represent the right and left primary palate (lip, alveolus, hard palate anterior to the foramen), the junction is the incisive foramen, and the stem represents the secondary palate. Shaded boxes indicate the involved segments, giving a visual record that is quick to complete. Later modifications added boxes for the nasal floor and nose.

**LAHSAL** (Kriens, 1989) is a code read from the patient's right to left: **L**ip, **A**lveolus, **H**ard palate, **S**oft palate, **A**lveolus, **L**ip. A capital letter indicates a complete cleft, a lower-case letter an incomplete cleft, and a dot or omission indicates normal. For example, "LAHS.." records a complete right-sided cleft of the lip, alveolus and palate, while "...s.." would record an incomplete cleft of the soft palate only. LAHSAL is suitable for databases and is used in several registries.

| System | Strengths | Weaknesses |
|---|---|---|
| Anatomical (CL, CLP, CP) | Simple, universal | No detail of extent |
| Veau | Familiar, quick for palate | Ignores CL alone, incomplete and submucous clefts |
| Kernahan striped Y | Visual, covers primary and secondary palate | Hard to enter into databases |
| LAHSAL | Precise, side-specific, database friendly | Requires learning the code |`,
        },
        {
          title: 'Submucous and Occult Clefts',
          content: `The **submucous cleft palate** is often missed at birth and presents later with hypernasal speech, nasal regurgitation or recurrent middle ear disease. Calnan described the triad of bifid uvula, a bluish translucent midline zone and a notch in the posterior hard palate. An **occult submucous cleft** has no visible signs and is diagnosed only by nasendoscopy, which shows a flat or notched nasal surface of the velum because the musculus uvulae is absent. Many children with submucous clefts have normal speech and need no surgery; operation is indicated only when velopharyngeal insufficiency is documented. Adenoidectomy in an unrecognised submucous cleft can unmask severe hypernasality, which is why a bifid uvula must be looked for before adenoidectomy.

**Rare facial clefts** (the Tessier clefts, numbered 0–14 around the orbit) are a separate group and are covered in the craniofacial module.`,
        },
      ],
    },
    {
      title: 'Antenatal Diagnosis and the Newborn',
      content: `Care begins before or at birth. The first days determine whether the child thrives and whether the family engages with the team.`,
      subsections: [
        {
          title: 'Antenatal Diagnosis and Counselling',
          content: `Cleft lip can be detected on the mid-trimester anomaly ultrasound scan, usually at 18–22 weeks, and three-dimensional ultrasound improves assessment of the lip. Isolated cleft palate is rarely seen antenatally because the intact lip hides it. When a cleft is detected, the family should be offered counselling by a member of the cleft team, a careful search for other anomalies (cardiac, limb, central nervous system) and, where other anomalies are found, discussion of karyotyping or microarray. Antenatal counselling reduces parental distress, allows a feeding plan before delivery, and lets the family meet children who have been treated. In Nigeria antenatal ultrasound coverage and quality are uneven, so most clefts are still first discovered in the delivery room.`,
        },
        {
          title: 'First Assessment of the Newborn',
          content: `The newborn assessment should answer six questions:

1. What is the cleft? Record the type, side and completeness, and examine the palate with a good light and a finger, because an isolated palatal cleft or a submucous cleft is easily missed.
2. Is the airway safe? Look for micrognathia, glossoptosis, stridor, recession, desaturation in the supine position and feeding-related cyanosis.
3. Can the baby feed? Observe a feed; measure the weight and plot it.
4. Is the cleft isolated or part of a syndrome? Examine the whole child, including the ears, eyes, heart, limbs and lower lip (for pits), and ask about the family history.
5. Are there hearing concerns? Arrange newborn hearing screening where available.
6. How is the family coping? Address guilt, stigma and practical needs, and give contact details for the cleft nurse or coordinator.`,
        },
        {
          title: 'Investigations Before Surgery',
          content: `Most non-syndromic clefts need few investigations, but each test should answer a question that changes management:

| Investigation | Indication | Interpretation and action |
|---|---|---|
| Full blood count | All children before surgery | Anaemia prompts iron, deworming and nutritional review and a search for the cause; teams set their own haemoglobin threshold, often about 10 g/dL |
| Haemoglobin genotype | All children where sickle cell disease is common, as in Nigeria | HbSS or HbSC changes perioperative care: hydration, warmth, oxygen and haematology input |
| Malaria parasite test | Febrile child in an endemic area | Treat and defer elective surgery until recovered |
| Pulse oximetry, overnight where possible | Robin sequence, syndromic child, loud snoring | Recurrent desaturation means significant obstruction needing airway intervention before palate repair; polysomnography where available |
| Flexible laryngoscopy | Robin sequence with significant obstruction | Excludes laryngomalacia and other lesions below the tongue base before tongue–lip adhesion or distraction |
| Echocardiography | Murmur, cyanosis, syndromic features, suspected 22q11.2 deletion | A cardiac lesion changes the anaesthetic plan and may delay surgery |
| Serum calcium | Suspected 22q11.2 deletion | Hypocalcaemia from hypoparathyroidism must be corrected before anaesthesia |
| Chromosomal microarray or FISH for 22q11.2 | Cleft palate with a cardiac defect, hypocalcaemia, developmental delay or VPI out of proportion to the anatomy | Confirms a syndrome; guides counselling, recurrence risk and the safety of pharyngeal surgery |
| Hearing screen and tympanometry | All children with cleft palate | A flat tympanogram with hearing loss indicates otitis media with effusion |

Routine coagulation screening is not needed in a well child without a bleeding history, and group and save is reserved for palate and larger procedures.`,
        },
        {
          title: 'Feeding the Baby with a Cleft',
          content: `A baby with an isolated cleft lip can usually breastfeed, because the breast moulds to the cleft. A cleft of the palate prevents the generation of negative intraoral pressure, so suction is ineffective even though the swallow is normal. The aim is to deliver milk with less effort and to monitor growth.

- **Positioning**: feed the baby upright or semi-upright to reduce nasal regurgitation; burp frequently, because these babies swallow air.
- **Assisted delivery of milk**: soft squeezable bottles, valved feeders such as the Haberman (SpecialNeeds) feeder, or a Pigeon teat with a one-way valve allow the carer to deliver milk in time with the baby's compressions. A cross-cut teat enlarges the flow.
- **Expressed breast milk** should be encouraged; it can be given by cup, spoon or paladai (a small spouted cup) when special bottles are unavailable, which is common in our setting and works well when the mother is taught properly.
- **Feeding time** should be limited to about 30 minutes, because longer feeds burn more energy than they deliver.
- **Monitoring**: weigh weekly in the early weeks; failure to regain birth weight by about two weeks, or poor weight gain thereafter, triggers review for airway obstruction, cardiac disease, technique or syndrome.
- **Obturators** (feeding plates) are used in some centres, but evidence that they improve feeding is limited.

Nasogastric feeding is reserved for babies who cannot achieve adequate intake, especially those with Robin sequence or neurological problems.`,
        },
        {
          title: 'Pierre Robin Sequence',
          content: `Pierre Robin sequence is the triad of **micrognathia**, **glossoptosis** and **upper airway obstruction**, usually with a wide U-shaped cleft palate. The primary event is a small mandible, which keeps the tongue high and prevents palatal shelf elevation. Up to half of cases are syndromic, Stickler syndrome and 22q11.2 deletion being the commonest associations.

Management is graded by the severity of obstruction:

| Severity | Features | Management |
|---|---|---|
| Mild | Obstruction only when supine; feeds adequately | Prone or lateral positioning, feeding support, monitoring of saturation |
| Moderate | Desaturation despite positioning, poor feeding | Nasopharyngeal airway, nasogastric feeding; tongue–lip adhesion in some centres |
| Severe | Persistent obstruction, failure to thrive, carbon dioxide retention | Mandibular distraction osteogenesis or tracheostomy; investigate for other levels of obstruction first |

Before any airway surgery, flexible laryngoscopy should exclude laryngomalacia or other lower airway lesions, because tongue–lip adhesion or distraction will not help obstruction below the tongue base. Many children improve as the mandible grows during the first year. Palate repair is usually delayed until the airway is secure, and the anaesthetist must expect a difficult intubation. After palatoplasty the narrowed nasopharynx increases the risk of postoperative obstruction, so these children need high-dependency monitoring.`,
        },
      ],
    },
    {
      title: 'Presurgical Orthopaedics and Timing of Surgery',
      content: `Between birth and lip repair, some teams use presurgical orthopaedics to narrow the cleft and improve nasal form. All teams follow a protocol for the timing of each operation, and the principles behind the timing matter more than the exact week.`,
      subsections: [
        {
          title: 'Presurgical Orthopaedics',
          content: `The options range from simple to complex:

- **Lip taping**: adhesive tape or elastic strapping across the cleft from cheek to cheek applies gentle pressure that narrows the alveolar gap and retracts a protruding premaxilla. It is cheap, needs no laboratory and can be taught to mothers, which makes it suitable for low-resource settings.
- **Lip adhesion**: a preliminary surgical union of the lip elements to convert a complete cleft to an incomplete one, followed by definitive repair months later. It adds an operation and scar and is now used selectively.
- **Nasoalveolar moulding (NAM)**: introduced by Grayson and colleagues, a moulding plate with a nasal stent is adjusted weekly to approximate the alveolar segments, lift the alar cartilage and, in bilateral clefts, lengthen the columella. It improves nasal symmetry in the short term, but requires weekly visits, a skilled orthodontist and committed parents. Long-term benefit compared with no moulding is still debated.
- **Active pin-retained appliances** such as the Latham device actively reposition the segments but have been associated with concerns about midfacial growth.

In Nigeria, NAM is limited by distance, cost and the availability of orthodontists. Lip taping is a practical alternative for wide clefts and protruding premaxillae.`,
        },
        {
          title: 'The Rule of Tens and Its Rationale',
          content: `The **rule of tens**, described by Wilhelmsen and Musgrave in 1966 as criteria for safe lip repair, required the infant to be at least 10 weeks old, to weigh at least 10 pounds (about 4.5 kg) and to have a haemoglobin of at least 10 g/dL, with a white cell count below 10,000 per cubic millimetre in some versions. It was a safety rule for the anaesthetic of its era. Modern paediatric anaesthesia has made repair at an earlier age safe in specialist centres, and some surgeons now repair the lip in the neonatal period. Nevertheless, the principles remain sound for district and outreach practice: a thriving infant, without anaemia or active infection, operated upon by an experienced team.

In our setting, anaemia, malnutrition and intercurrent infections such as malaria and respiratory infections are common reasons to defer surgery. Optimise with nutrition counselling, iron and antimalarial treatment as indicated, and screen for sickle cell disease where clinically relevant. Do not let a borderline haemoglobin alone delay surgery indefinitely when the child is otherwise thriving and the expected blood loss is small, as in lip repair.`,
        },
        {
          title: 'A Typical Treatment Protocol',
          content: `Protocols differ between centres, and the Eurocleft and Scandcleft studies showed how wide the variation is. A typical sequence is:

| Age | Intervention |
|---|---|
| Antenatal or birth | Diagnosis, counselling, feeding plan, airway assessment |
| 0–3 months | Feeding support, weight monitoring, hearing screen, optional presurgical orthopaedics |
| 3–6 months | Lip repair with primary nasal correction; vomer flap in some protocols |
| 9–12 months (up to 18 months) | Palate repair, before speech development; ear assessment and ventilation tubes if indicated |
| 18 months–5 years | Speech and language monitoring and therapy; hearing follow-up |
| 3–6 years | Assessment of velopharyngeal function; speech surgery if insufficiency is confirmed; fistula repair |
| 5–6 years | Optional lip or nose revision before school if the deformity is significant |
| 8–11 years (mixed dentition) | Orthodontic expansion and alveolar bone grafting before eruption of the permanent canine |
| 12–16 years | Comprehensive orthodontics |
| After growth (roughly 15–18 years in girls, 17–20 years in boys) | Orthognathic surgery for maxillary hypoplasia; definitive septorhinoplasty after any jaw surgery |

The guiding principles are that the palate should be closed before the child starts to produce meaningful speech, ideally within the first year, because later closure is associated with worse articulation; that operations which damage midfacial growth (extensive exposure of bone, early hard palate surgery with raw areas) may impair maxillary growth; and that definitive nasal surgery should follow, not precede, orthognathic surgery.`,
        },
      ],
    },
    {
      title: 'Primary Repair of the Unilateral and Bilateral Lip',
      content: `The aims of lip repair are to restore the continuity and function of the orbicularis oris, to create a symmetrical lip of normal length with a level cupid's bow, a continuous white roll and a full vermilion without notching, to place the scar along the line of the philtral column, and to correct the nasal deformity as far as is safe in infancy.`,
      subsections: [
        {
          title: 'Anaesthesia and Preparation',
          content: `Lip repair is performed under general anaesthesia with an oral preformed (RAE) tube taped centrally to the lower lip, with the head on a head ring and the neck slightly extended. A throat pack is placed. The lip is infiltrated with lidocaine with adrenaline 1:200,000 after marking, keeping the total lidocaine dose within 3 mg/kg without adrenaline or 7 mg/kg with adrenaline; many surgeons use a lower concentration and volume. Bilateral infraorbital nerve blocks with bupivacaine improve postoperative analgesia. A single prophylactic dose of antibiotic is commonly given, although practice varies. Markings are made with a fine marking pen or methylene blue before infiltration, because infiltration distorts the landmarks.`,
        },
        {
          title: 'Landmarks and Markings',
          content: `The standard points used in rotation-advancement repair are:

| Point | Location |
|---|---|
| Low point of cupid's bow | Midline of the bow |
| Non-cleft peak | Peak of the cupid's bow on the non-cleft side |
| Cleft-side medial peak | Marked so that its distance from the low point equals the distance from the low point to the non-cleft peak |
| Columella base points | Base of the columella on each side |
| Lateral peak (Noordhoff point) | On the lateral element, where the white roll and vermilion are fullest |
| Alar base points | Medial alar base on the cleft and non-cleft sides |

Measurements are compared between sides: the height of the lip from the alar base to the peak on the lateral side should match the height of the non-cleft philtral column after rotation. These measurements decide how far the medial element must be rotated and how much advancement the lateral element needs.`,
        },
        {
          title: 'Millard Rotation-Advancement',
          content: `Millard's rotation-advancement repair, first presented in the 1950s, remains the most widely used technique worldwide. Its principle is to rotate the medial lip element downwards to bring the cleft-side peak of the cupid's bow level with the non-cleft peak, and to advance the lateral lip element into the gap created beneath the nostril sill.

1. The rotation incision is a curved line running from the cleft-side peak upwards towards the columella base, parallel to the non-cleft philtral column, stopping short of the non-cleft column. A **back-cut** at the upper end of the rotation incision, towards the non-cleft side, gives additional rotation when needed.
2. The **C flap**, the triangle of skin left on the medial element between the rotation incision and the cleft edge, is used to lengthen the columella on the cleft side or to fill the nostril sill.
3. The **advancement flap** is cut from the lateral element along the cleft margin from the Noordhoff point to the alar base, with a short incision around the alar base if needed; it is freed widely from the maxilla in a supraperiosteal plane.
4. The orbicularis oris is dissected off the skin and mucosa on both sides for several millimetres, released from its abnormal attachments to the alar base and columella, and repaired in layers, with care to reconstruct the nasal sill and muscle continuity.
5. The mucosa is closed, then the muscle, then the skin, with precise alignment of the white roll and the red line, and finally the vermilion, using a small triangular flap from the lateral side (as in the Noordhoff technique) to fill a deficient vermilion on the medial side.

The strengths of the technique are flexibility ("cut as you go"), a scar that lies along the philtral column and the ability to revise it. Its weaknesses are a tendency to a short lip on the cleft side when rotation is inadequate, a scar whose upper end crosses the philtral column at the columella base, and a tendency to a small, constricted nostril on the cleft side if too much lateral tissue is advanced into the sill.`,
        },
        {
          title: 'Other Techniques',
          content: `Several alternatives are in common use:

| Technique | Principle | Advantages | Disadvantages |
|---|---|---|---|
| Millard rotation-advancement | Rotate medial element, advance lateral element | Flexible, scar along philtral column, widely taught | Short lip if under-rotated; scar crosses nostril sill |
| Tennison–Randall triangular flap | Lateral triangle inserted into the lower medial element | Reliable lip length, good for wide clefts | Zigzag scar crosses the philtrum; difficult to revise; can produce a long lip |
| Fisher anatomical subunit | Incisions follow subunit borders, with a small triangle above the white roll | Scar mirrors the philtral column; precise geometry | Requires exact measurement; learning curve |
| Mohler modification | Rotation incision extended onto the columella base | Scar hides along the columella base | Columella scar |
| Straight-line closure (Rose–Thompson) | Excision and straight closure | Simple | Contracts and shortens the lip; now historical |

Whatever the technique, the outcome depends more on muscle reconstruction, accurate landmark alignment and nasal correction than on the skin pattern.`,
        },
        {
          title: 'Primary Nasal Correction',
          content: `Early nasal correction at the time of lip repair, popularised by McComb and others, does not appear to impair nasal growth and improves the symmetry of the nose. The usual steps are:

- Release of the alar base from the pyriform aperture and its repositioning medially, superiorly and anteriorly.
- Dissection of the skin off the lower lateral cartilages through the lip incisions or a rim incision, freeing the displaced cartilage.
- Repositioning of the cleft-side alar cartilage upwards and medially, maintained with transcutaneous bolster sutures or with suspension sutures to the upper lateral cartilage (surgeons differ on whether the ipsilateral or contralateral cartilage is used).
- Reconstruction of the nasal floor and sill to close the nostril.
- Postoperative nostril conformers (retainers) for several weeks to maintain nostril shape where available.

Major septal surgery is avoided in infancy because of its effect on midfacial growth; at most, the caudal septum is repositioned onto the nasal spine.`,
        },
        {
          title: 'Postoperative Care After Lip Repair',
          content: `Feeding can restart as soon as the child is awake, by bottle, cup or breast according to the team's practice; there is no good evidence that breast or bottle feeding damages the repair. The wound is cleaned gently and a thin layer of antibiotic ointment applied. Arm splints (elbow restraints) are used by many teams to stop the child rubbing the lip, although evidence for their benefit is limited. Analgesia is with paracetamol 15 mg/kg orally or rectally every 6 hours (maximum 60 mg/kg/day, with lower doses in neonates and young infants), with ibuprofen 5–10 mg/kg orally every 6–8 hours added in infants over 3 months if there is no contraindication; opioids are rarely needed after lip repair. Non-absorbable skin sutures, if used, are removed under sedation or brief anaesthesia at about five to seven days; many surgeons use absorbable sutures or tissue adhesive instead. Scar massage and sun protection begin after the wound has healed.`,
        },
        {
          title: 'Principles of Bilateral Lip Repair',
          content: `The bilateral cleft lip is a more difficult problem than two unilateral clefts. The prolabium lacks muscle, the premaxilla may protrude, the columella is short and the vermilion of the prolabium is poor. Mulliken summarised the modern principles of repair:

1. Maintain symmetry; repair both sides at one operation whenever possible, because a staged repair produces asymmetry.
2. Achieve primary muscle continuity by joining the orbicularis oris from the lateral elements in front of the premaxilla.
3. Design the philtrum of appropriate size and shape, deliberately narrow at the columella base (about 2 mm) and at the cupid's bow (about 3–4 mm) in the infant, because the prolabium widens and lengthens greatly with growth.
4. Construct the median tubercle and the central vermilion from lateral vermilion and muscle, not from the prolabial vermilion.
5. Correct the nasal tip and columella at the primary operation by repositioning the splayed alar cartilages, rather than borrowing prolabial skin later to lengthen the columella.`,
        },
        {
          title: 'Managing the Protruding Premaxilla',
          content: `A severely protruding premaxilla makes the lip closure tight and risks dehiscence. Options are:

- **Presurgical orthopaedics**: lip taping, NAM with columellar lengthening, or an active appliance, to retract the premaxilla over weeks to months.
- **Preliminary lip adhesion** to mould the premaxilla, followed by definitive repair.
- **Surgical premaxillary setback** by vomerine ostectomy, which is now rarely used in infants because it can severely impair midfacial growth; it may still be required in the older child or adult with a massively protruding premaxilla.

In late-presenting Nigerian children and adults, the premaxilla may be very prominent and mobile. A staged approach, or setback in adults with simultaneous alveolar bone grafting, may be required, and the vascular supply of the premaxilla from the vomer and the prolabium must be preserved.`,
        },
        {
          title: 'Techniques for the Bilateral Lip',
          content: `The commonly used techniques are compared below:

| Technique | Key features |
|---|---|
| Mulliken repair | Narrow prolabial flap, lateral muscle joined in front of premaxilla, central vermilion from lateral elements, primary nasal correction through rim incisions |
| Millard repair | Prolabial flap with forked flaps banked for later columellar lengthening, lateral muscle union |
| Manchester repair | Prolabium preserved with its vermilion; no muscle union across the prolabium; simpler, but a less natural central lip |
| Staged repair | One side at a time; reserved for very asymmetrical clefts (complete on one side, incomplete on the other) |

The most common problems after bilateral repair are a wide, long philtrum, a whistle deformity of the central vermilion, a short columella with a flat tip, and a tight upper lip compared with the lower lip, which may later require an Abbe flap.`,
        },
      ],
    },
    {
      title: 'Primary Repair of the Cleft Palate',
      content: `The aims of palatoplasty are to separate the oral and nasal cavities, to create a velum that is long enough and mobile enough for normal velopharyngeal closure during speech, to reconstruct the levator sling, to improve eustachian tube function, and to achieve this with minimal interference with maxillary growth and the lowest possible rate of fistula. Speech is the main functional outcome, and it depends on early repair, good muscle reconstruction and intensive speech therapy afterwards.`,
      subsections: [
        {
          title: 'Timing of Palate Repair',
          content: `Most centres close the palate between 9 and 12 months, and some as early as 6 months, before the child starts to use consonants in speech. Repair later than about 18 months is associated with more compensatory articulation errors that are hard to correct. The competing concern is maxillary growth: early, extensive hard palate surgery with exposed bone may restrict growth. **Two-stage protocols** (for example, the Gothenburg approach, with early soft palate repair and delayed closure of the hard palate) aim to protect growth at the possible expense of speech, while one-stage protocols prioritise speech. The Scandcleft randomised trials compared several protocols and did not show a single clearly superior approach, reinforcing that the skill and consistency of the team matter greatly.`,
        },
        {
          title: 'Operative Set-up and Safety',
          content: `The child is intubated with an oral RAE tube and positioned supine with a shoulder roll and the neck extended. A mouth gag such as the Dingman or Kilner–Doughty gag retracts the tongue and holds the mouth open; the anaesthetist must check ventilation after the gag is opened, because the blade can kink or compress the tube. The palate is infiltrated with lidocaine and adrenaline 1:200,000 within the weight-based dose limit. Careful haemostasis is essential, because blood loss in an infant can be significant relative to circulating volume (about 80 mL/kg); a group and save or cross-match should be available, especially where preoperative haemoglobin is borderline. A tongue stitch is often placed at the end to allow the tongue to be pulled forward if the airway obstructs after extubation.`,
        },
        {
          title: 'Techniques of Palatoplasty',
          content: `The commonly used techniques are:

| Technique | Principle | Comments |
|---|---|---|
| von Langenbeck | Bipedicled mucoperiosteal flaps with lateral relaxing incisions, moved medially | Simple; preserves anterior blood supply; does not lengthen the palate |
| Veau–Wardill–Kilner (V–Y pushback) | Unipedicled posteriorly based flaps pushed back to lengthen the velum | Leaves large raw anterior areas; higher fistula risk; concern about maxillary growth |
| Bardach two-flap | Two large unipedicled flaps based on the greater palatine vessels, closing the whole cleft including the alveolar margin | Good for wide complete clefts |
| Intravelar veloplasty (Kriens; Sommerlad radical IVVP) | Levator dissected off its abnormal attachments, retropositioned and repaired as a sling | Sommerlad uses the operating microscope and minimal hard palate dissection |
| Furlow double opposing Z-plasty | Opposing Z-plasties on oral and nasal layers, each with a muscle-carrying posteriorly based flap | Lengthens the velum and overlaps the levator; tension in wide clefts can cause fistula |
| Vomer flap | Mucoperiosteal flap from the vomer to close the nasal layer of the hard palate | Often used at the time of lip repair in some protocols |

The modern consensus is that, whichever mucosal technique is used, the levator muscle must be identified, freed from the posterior hard palate and nasal mucosa, retropositioned and repaired across the midline in a transverse sling. Division of the tensor tendon or fracture of the hamulus are used by some surgeons to reduce tension, although their effect on eustachian function is debated.`,
        },
        {
          title: 'Operative Steps of a Two-Layer Repair',
          content: `A typical one-stage repair with intravelar veloplasty proceeds as follows:

1. Incise along the cleft margin at the junction of oral and nasal mucosa from the uvula to the anterior extent of the cleft.
2. Make lateral relaxing incisions along the alveolar ridge if needed and raise mucoperiosteal flaps from the hard palate, identifying and protecting the greater palatine neurovascular bundles.
3. Separate the nasal mucosa from the hard palate on each side and, if needed, raise a vomer flap to close the nasal layer anteriorly.
4. Dissect the levator muscle from the nasal mucosa and from its abnormal insertion on the posterior border of the hard palate, mobilising it so that it can be rotated into a transverse position.
5. Close the nasal layer from anterior to posterior, including the uvula, with fine absorbable sutures.
6. Repair the levator muscles in the midline, overlapping or end to end, in the posterior part of the velum.
7. Close the oral layer, leaving lateral relaxing incisions open to heal by secondary intention (they may be packed with oxidised cellulose or a haemostatic dressing).
8. Check haemostasis, remove the throat pack, inspect the airway and place a tongue stitch if required.`,
        },
        {
          title: 'Postoperative Care After Palatoplasty',
          content: `The child is nursed in a recovery area or high-dependency unit with pulse oximetry, because airway obstruction from tongue swelling, blood or a reduced nasopharyngeal airway is the main early danger. A nasopharyngeal airway may be used in the high-risk child. Feeding with fluids starts once the child is awake, progressing to a soft diet; hard objects and teats or spoons with sharp edges are avoided for about three weeks according to the team's practice. Analgesia is with regular paracetamol and ibuprofen, with careful opioid use under monitoring. Arm splints are used by some teams. Primary haemorrhage is managed by pressure with adrenaline-soaked gauze, and return to theatre if it persists; secondary haemorrhage around the seventh to tenth day suggests infection.`,
        },
      ],
    },
    {
      title: 'Complications of Primary Repair',
      content: `Complications are divided into early, intermediate and late. A team that audits its own results will know its rates, and this is a central expectation of a modern cleft service.`,
      subsections: [
        {
          title: 'Early Complications',
          content: `Early complications include:

- **Airway obstruction**, especially after palate repair in children with Robin sequence or syndromes; prevention includes careful assessment, a tongue stitch, a nasopharyngeal airway and monitored nursing.
- **Haemorrhage**, more common after palate repair; reactionary bleeding occurs within 24 hours and secondary haemorrhage after several days.
- **Wound dehiscence** of the lip, usually from tension, infection or trauma; a fresh dehiscence may be resutured, but an infected one should be allowed to settle and repaired after about three to six months.
- **Infection**, uncommon on the face because of its rich blood supply, but more likely with poor oral hygiene and malnutrition.
- **Dehydration and poor feeding**, particularly in hot climates and after palate surgery.`,
        },
        {
          title: 'Palatal Fistula',
          content: `A fistula is a persistent opening between the oral and nasal cavities after palate repair. Reported rates vary widely between centres and depend on cleft width, technique, surgeon experience and definition. The Pittsburgh classification records fistula location:

| Pittsburgh type | Location |
|---|---|
| I | Bifid uvula |
| II | Soft palate |
| III | Junction of soft and hard palate |
| IV | Hard palate |
| V | Junction of primary and secondary palate (in Veau IV clefts) |
| VI | Lingual alveolar |
| VII | Labial alveolar |

Fistulae at the junction of hard and soft palate are the commonest, because tension is greatest there in wide clefts. Symptoms are nasal regurgitation of fluids and food, nasal air emission, hypernasality and, sometimes, poor hygiene. Small asymptomatic fistulae need no treatment. Symptomatic fistulae are repaired after the tissues have softened (usually at least six months after the primary repair), with two-layer closure using turnover flaps for the nasal layer and rotation or transposition flaps for the oral layer. Recurrent or large fistulae may need a tongue flap, a buccal myomucosal flap, a facial artery musculomucosal (FAMM) flap or, rarely, a free flap. An obturator is an alternative for patients unfit for or unwilling to have surgery. Anterior alveolar fistulae are best closed at the time of alveolar bone grafting.`,
        },
        {
          title: 'Late Lip and Nose Deformities',
          content: `Secondary lip deformities include:

| Deformity | Cause | Correction |
|---|---|---|
| Short lip | Inadequate rotation | Re-rotation or Z-plasty lengthening |
| Long lip | Over-advancement, especially after triangular flap | Excision at the nasal sill |
| Vermilion notch or whistle deformity | Poor vermilion and muscle alignment | V–Y advancement, Z-plasty, dermal graft, muscle repair |
| Step in the white roll | Misalignment | Small Z-plasty or excision and realignment |
| Muscle bulge or diastasis | No or failed muscle repair | Formal re-repair of orbicularis oris |
| Tight upper lip relative to lower lip | Tissue deficiency, especially bilateral | Abbe (lip switch) flap |
| Wide or hypertrophic scar | Tension, genetic tendency | Scar revision, silicone, steroid injection |

The secondary nasal deformity is corrected in stages: tip and alar procedures may be done in childhood if the deformity is distressing, but definitive septorhinoplasty with septal straightening, cartilage grafts and osteotomies is done after the end of growth and after orthognathic surgery.`,
        },
      ],
    },
    {
      title: 'Speech and Velopharyngeal Dysfunction',
      content: `Normal speech requires the velopharyngeal port to close for all oral consonants and vowels and to open for the nasal consonants (m, n, ng). Closure is produced by elevation of the velum, medial movement of the lateral pharyngeal walls and, in some individuals, forward movement of the posterior pharyngeal wall (Passavant's ridge). Velopharyngeal insufficiency (VPI) persists in a proportion of children after primary palatoplasty; reported rates vary widely with technique, timing and assessment methods. VPI is also seen with submucous clefts, after adenoidectomy, and in 22q11.2 deletion.`,
      subsections: [
        {
          title: 'Features of Cleft Speech',
          content: `Cleft speech characteristics fall into two groups:

- **Passive (structural) features**: hypernasality on vowels, audible or inaudible nasal air emission, nasal turbulence, weak pressure consonants and reduced intelligibility. These reflect the structural problem and are improved by surgery.
- **Active (learned) features**: compensatory articulations such as glottal stops, pharyngeal fricatives, backed articulation and active nasal fricatives. The child learns to make sounds behind the leaking port. These do not resolve with surgery and require speech therapy.

Speech is assessed perceptually by a speech and language therapist using a standardised protocol, at about three years and again before school. Distinguishing structural from learned errors is essential: operating for compensatory articulation alone will not improve speech, while therapy alone will not overcome a large velopharyngeal gap.`,
        },
        {
          title: 'Instrumental Assessment',
          content: `When perceptual assessment suggests VPI, the gap is characterised before surgery:

| Investigation | What it shows | Notes |
|---|---|---|
| Nasendoscopy | Size and shape of the gap; velar, lateral wall and posterior wall movement; closure pattern; adenoid size; occult submucous cleft | Needs a cooperative child, usually 4 years or older |
| Multiview videofluoroscopy | Velar length, elevation and contact in lateral, frontal and basal views | Radiation dose; requires contrast and child cooperation |
| Nasometry | Ratio of nasal to total acoustic energy (nasalance) | Objective adjunct; does not show anatomy |
| Pressure–flow studies | Estimated velopharyngeal orifice area | Mainly research and specialist centres |
| MRI | Levator muscle anatomy | Increasingly used in specialist centres |

The **closure pattern** (described by Croft, Shprintzen and colleagues) guides choice of operation:

| Closure pattern | Main movement | Approximate frequency in normal speakers |
|---|---|---|
| Coronal | Velum moves back to the posterior wall; little lateral wall movement | Commonest |
| Sagittal | Lateral walls move medially; little velar movement | Least common |
| Circular | Velum and lateral walls contribute equally | Intermediate |
| Circular with Passavant ridge | As circular, with anterior movement of the posterior wall | Intermediate |`,
        },
        {
          title: 'Surgery for Velopharyngeal Insufficiency',
          content: `The choice of operation is tailored to the anatomy:

| Operation | Principle | Best indication |
|---|---|---|
| Re-repair with intravelar veloplasty | Correct abnormally inserted levator | Previous repair without muscle reconstruction, small to moderate gap |
| Furlow palatoplasty (as a secondary procedure) | Lengthens the velum and overlaps levator | Small central gap with a short velum, submucous cleft |
| Superiorly based posterior pharyngeal flap | Midline flap from the posterior wall attached to the velum, leaving two lateral ports | Good lateral wall movement with poor velar movement (central gap) |
| Sphincter pharyngoplasty (Hynes, Orticochea, Jackson) | Palatopharyngeus myomucosal flaps transposed to the posterior wall to narrow the port | Good velar movement but poor lateral wall movement (coronal pattern, lateral gaps) |
| Posterior pharyngeal wall augmentation | Fat grafting or implants to bring the wall forward | Small gaps |
| Buccal myomucosal flaps | Lengthen a short velum | Short velum after previous repair |
| Speech prosthesis (palatal lift, speech bulb) | Lifts the velum or fills the gap | Neurological incompetence, unfit for surgery |

The flap and sphincter operations reduce the size of the airway and can cause **hyponasality and obstructive sleep apnoea**, which may be life-threatening in the early postoperative period. Children must be screened for snoring and sleep apnoea before surgery, enlarged tonsils may need removal first, and they must be monitored closely after surgery. In 22q11.2 deletion, the medially placed internal carotid arteries should be identified by inspection for pulsation or imaging before a posterior pharyngeal wall incision.`,
        },
        {
          title: 'Hearing and Ear Disease',
          content: `Otitis media with effusion affects most children with cleft palate because of eustachian tube dysfunction from abnormal tensor and levator function. Conductive hearing loss impairs speech and language development and school performance. Every child should have audiological assessment and otological review in infancy and regularly thereafter. Management options include watchful waiting, ventilation tubes (grommets) for persistent effusion with hearing loss, and hearing aids. Policies on routine insertion of ventilation tubes at palatoplasty vary between centres. Chronic suppurative otitis media and cholesteatoma are more common in cleft populations and must be looked for at follow-up. In settings where audiology is scarce, a simple otoscopic examination and a distraction or tuning-fork test at every visit is better than no assessment.`,
        },
      ],
    },
    {
      title: 'Alveolar Cleft, Dentition and Facial Growth',
      content: `The alveolar cleft is a bony defect of the maxillary arch, usually between the lateral incisor and canine, associated with an oronasal fistula, collapse of the maxillary segments and abnormal dentition. Dental anomalies in cleft patients include missing lateral incisors (hypodontia), supernumerary teeth, malformed or rotated teeth near the cleft, enamel hypoplasia and a high caries rate. Good oral hygiene and dental care from infancy are part of the protocol.`,
      subsections: [
        {
          title: 'Aims and Timing of Alveolar Bone Grafting',
          content: `Alveolar bone grafting aims to:

- Unite the maxillary segments and stabilise the arch.
- Provide bone through which the permanent canine (and sometimes the lateral incisor) can erupt.
- Support the alar base and improve nasal symmetry.
- Close the residual oronasal fistula and the nasal floor.
- Provide bone for later dental implants where teeth are missing.

**Secondary alveolar bone grafting**, popularised by Boyne and Sands in the early 1970s, in the mixed dentition, usually between 8 and 11 years, before the permanent canine erupts and when its root is between half and two-thirds formed, gives the best results and is the most widely accepted timing. This is driven by dental development rather than chronological age, so it is planned with the orthodontist using radiographs. Grafting before the lateral incisor erupts may save that tooth if it is present. Primary bone grafting in infancy was abandoned by many centres because of concerns about midfacial growth, and late grafting after canine eruption has a lower success rate.`,
        },
        {
          title: 'Technique of Alveolar Bone Grafting',
          content: `Orthodontic expansion of the collapsed segments usually precedes grafting. The operation then involves:

1. Incisions around the cleft margins and along the gingival sulcus to raise mucoperiosteal flaps.
2. Separation of the nasal and oral mucosa within the cleft, and closure of the nasal floor with nasal mucosa turned upwards.
3. Packing of the bony defect with autologous **cancellous bone**, most commonly from the **anterior iliac crest** (the gold standard), or alternatively from the tibia, mandibular symphysis or cranium. Bone morphogenetic protein and substitutes have been used but are not standard in children.
4. Closure of the labial side with an advanced gingivoperiosteal or buccal flap that is attached (keratinised) gingiva where possible, without tension.

Success is judged radiologically, for example with the Bergland scale, which grades interdental septal height after grafting. Failure is associated with poor oral hygiene, infection, tension, inadequate closure of the nasal layer and grafting after canine eruption. Postoperative care includes a soft diet, chlorhexidine mouthwash and avoidance of trauma.`,
        },
        {
          title: 'Orthodontic Care',
          content: `Orthodontic care spans the whole of childhood. In the primary dentition, crossbites are usually observed rather than treated, except where they cause functional shifts. In the mixed dentition, expansion of the collapsed maxillary arch is performed before alveolar bone grafting, and incisors may be aligned. In the permanent dentition, comprehensive fixed appliance treatment aligns the teeth, closes or opens spaces for missing teeth, and prepares for orthognathic surgery where the jaw discrepancy is too great to camouflage. Replacement of missing teeth by implants, bridges or space closure is decided at the end of growth. In Nigeria, where orthodontists are few and concentrated in teaching hospitals, the cleft surgeon should establish referral pathways early, because alveolar bone grafting without orthodontic preparation and follow-up is less effective.`,
        },
        {
          title: 'Maxillary Hypoplasia and Growth',
          content: `A proportion of patients with repaired complete clefts develop **maxillary hypoplasia** with a concave midface, anterior and posterior crossbite and a class III malocclusion. The cause is partly intrinsic tissue deficiency and partly iatrogenic, from scarring after palate and lip surgery. Notably, adults with unrepaired clefts, studied in several low-resource countries, often show relatively normal maxillary growth, which supports the idea that surgery contributes to growth restriction. Midfacial growth is assessed in childhood with dental study models using indices such as the **GOSLON yardstick** (Mars and colleagues), which rates dental arch relationships into five groups, and in adulthood by cephalometry.`,
        },
        {
          title: 'Orthognathic Surgery',
          content: `Orthognathic surgery is planned after the end of facial growth, typically from about 15–18 years in girls and 17–20 years in boys, confirmed by stable serial cephalometry or hand–wrist assessment rather than age alone, with presurgical orthodontics to decompensate the teeth. The standard operation is a **Le Fort I osteotomy** with advancement of the maxilla, sometimes combined with mandibular setback (bilateral sagittal split osteotomy) when there is also mandibular prognathism, and genioplasty. Particular issues in cleft patients include:

- Scarred palatal tissue with a less reliable blood supply to the mobilised maxilla.
- Residual fistulae and alveolar clefts, which may be grafted at the same time.
- A higher relapse tendency after large advancements.
- The effect of maxillary advancement on velopharyngeal function: advancement may worsen or unmask VPI, especially with large movements, and patients should be warned.

**Distraction osteogenesis** with external or internal devices allows larger advancements with possibly lower relapse, and may be used in severe hypoplasia or in younger patients.`,
        },
        {
          title: 'Definitive Septorhinoplasty',
          content: `Definitive nasal surgery is the last major operation, performed after orthognathic surgery because moving the maxilla changes the nasal base. It typically uses an open approach and addresses the deviated septum, the displaced and weak alar cartilage on the cleft side, the short columella, the deficient alar base and the nasal airway. Techniques include septal reconstruction, columellar strut and tip grafts, lateral crural repositioning, alar base repositioning and premaxillary augmentation. Costal cartilage may be needed when septal cartilage has been used up or is insufficient. Patient expectations must be explored carefully, because perfect symmetry is rarely achieved.`,
        },
      ],
    },
    {
      title: 'Special Groups and Late Presentation',
      content: `Cleft care in West Africa must deal with children and adults who fall outside the textbook timetable, and with patients whose general condition complicates surgery.`,
      subsections: [
        {
          title: 'Late-Presenting Children and Adults',
          content: `Unrepaired clefts in older children and adults are frequently seen in Nigerian practice, often presenting through charitable outreach programmes. The principles are:

- **Lip repair** can be performed at any age and is often done under local anaesthesia with infraorbital nerve blocks in cooperative adolescents and adults. The tissues are larger and easier to mark, but the nasal deformity is established and less correctable.
- **Palate repair** in older children and adults closes the oronasal communication and improves feeding and hygiene, but speech outcomes are less predictable, because compensatory articulations are entrenched. Patients and families should be counselled that speech may improve only partly and that speech therapy is required.
- **Wide palatal clefts** in adults may need wider dissection, staged closure, or the use of buccal or tongue flaps; fistula rates are higher.
- Dental care, alveolar bone grafting and orthognathic surgery may still be indicated, and an adult's request for an improved appearance deserves the same care as a child's.`,
        },
        {
          title: 'Syndromic and Medically Complex Children',
          content: `Syndromic children need a geneticist's input, attention to other anomalies (especially cardiac disease in 22q11.2 deletion, which affects anaesthesia and calcium management), careful airway planning and a more cautious approach to speech surgery. Children with sickle cell disease need preoperative haemoglobin optimisation, hydration and warmth to reduce the risk of crisis. Developmental delay affects speech outcomes and the timing of assessment. Malnutrition should be treated before elective surgery, because it increases the risk of wound breakdown and infection.`,
        },
        {
          title: 'Pregnancy and Preconception Counselling',
          content: `Women with a cleft themselves, or who have had an affected child, should receive genetic counselling before a future pregnancy, including recurrence risks and the availability of antenatal ultrasound. Periconceptional folic acid (at least 400 micrograms daily, starting before conception) is recommended for all women for neural tube defect prevention and may reduce cleft risk; higher doses are used by some clinicians for women at high risk, although guidelines differ on this point for clefts. Women on anticonvulsants should have their medication reviewed before conception by their physician, rather than stopping it themselves. Avoidance of smoking and alcohol should be advised.`,
        },
      ],
    },
    {
      title: 'Outcome Assessment and Cleft Care in Low-Resource Settings',
      content: `Cleft care has been shaped by outcome studies. The **Eurocleft** study (Shaw and colleagues, early 1990s) compared six European centres and showed that centres with high volume and consistent protocols achieved better dental arch relationships, nasolabial appearance and speech. This led to the centralisation of cleft services in the United Kingdom and elsewhere. The **Scandcleft** randomised trials compared different surgical protocols. The American Cleft Palate–Craniofacial Association publishes parameters of care that emphasise team care, coordinated timing and longitudinal audit.`,
      subsections: [
        {
          title: 'Outcome Measures',
          content: `Outcomes should be recorded prospectively at agreed ages:

| Domain | Measure |
|---|---|
| Speech | Standardised perceptual assessment by a speech therapist, with audio or video recording at about 3, 5 and 10 years |
| Velopharyngeal function | Rate of secondary speech surgery |
| Dental arch relationship | GOSLON yardstick or the 5-year-olds' index on study models |
| Alveolar bone graft | Radiographic bone fill, for example the Bergland scale |
| Appearance | Standardised photographs rated by panels |
| Hearing | Audiometry and otological status |
| Complications | Fistula, dehiscence, revision rates |
| Psychosocial | Patient-reported outcome measures such as the CLEFT-Q questionnaire |

A team should audit its own fistula rate, secondary speech surgery rate and dental outcomes, and compare them with published benchmarks.`,
        },
        {
          title: 'Practice in Resource-Limited Settings',
          content: `In Nigeria and much of West Africa, cleft care faces specific barriers:

- **Late presentation and loss to follow-up**: distance, cost of transport, stigma and traditional beliefs delay presentation, and many families do not return after the lip is repaired.
- **Shortage of team members**: speech and language therapists, audiologists and orthodontists are scarce and concentrated in a few teaching hospitals.
- **Nutritional and medical barriers**: anaemia, malnutrition, malaria and respiratory infections postpone surgery.
- **Funding**: charitable organisations such as Smile Train have funded large numbers of free primary operations in Nigeria and have trained local surgeons, which has transformed access to primary repair, but secondary care (speech, alveolar bone grafting, orthodontics) is less well funded.

Practical strategies that work include:

1. Building a local core team, even if small, with a named coordinator who tracks every patient on a register and contacts families before review dates.
2. Training nurses and community health workers in cup and spoon feeding and in early recognition of airway problems.
3. Combining lip repair and later palate repair into a predictable schedule announced to the family at the first visit, and coupling the palate repair to the first speech review.
4. Using low-cost presurgical orthopaedics, such as lip taping, rather than abandoning presurgical care altogether.
5. Training parents and teachers in basic speech stimulation where formal therapy is unavailable, and using telehealth links with speech therapists in larger centres.
6. Ensuring that surgeons undertaking outreach work within, not around, the local team, so that patients are followed up after the visiting team leaves.
7. Recording outcomes, even simply, to identify problems such as a high fistula rate.`,
        },
        {
          title: 'Psychosocial Care',
          content: `Children with clefts may experience teasing, low self-esteem and social withdrawal, especially at school entry and in adolescence, and parents may suffer guilt and stigma within the extended family and community. Psychological screening at key ages, school liaison and peer support groups help. In our setting, community education through churches, mosques, schools and traditional birth attendants that clefts are treatable and not a curse encourages early presentation. The surgeon's manner at the first consultation, offering hope and a clear plan, is itself a therapeutic act.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Orofacial clefts occur in about 1 in 700 births worldwide, with the lowest prevalence in populations of African origin; Nigerian hospital-based studies consistently report a low prevalence but underestimate the true figure.',
    'Cleft lip with or without palate and isolated cleft palate are genetically and embryologically distinct: CL±P is commoner in males and arises in weeks 4–7, isolated CP is commoner in females, more often syndromic and arises in weeks 8–12.',
    'The incisive foramen divides the primary palate (lip, alveolus, anterior hard palate) from the secondary palate (posterior hard palate and soft palate).',
    'In the cleft lip, orbicularis oris fibres turn upwards to insert into the alar base and columella; repair must release and reconstruct the muscle, not just close the skin.',
    'The cleft lip nasal deformity includes a laterally, posteriorly and inferiorly displaced alar base, a caudally displaced lower lateral cartilage, a short columella and a deviated septum.',
    'In cleft palate the levator veli palatini inserts sagittally into the posterior hard palate; palatoplasty must reorient and repair the levator sling.',
    'Pierre Robin sequence is micrognathia, glossoptosis and airway obstruction, usually with a U-shaped cleft palate; management is graded from positioning to nasopharyngeal airway, tongue–lip adhesion, mandibular distraction or tracheostomy.',
    'Lip repair is usually at 3–6 months, palate repair at 9–12 months before speech develops, speech surgery from about 3–6 years when VPI is confirmed, alveolar bone grafting at 8–11 years before canine eruption, and orthognathic surgery and rhinoplasty after growth.',
    'The choice of speech operation depends on the closure pattern: a pharyngeal flap for good lateral wall motion, a sphincter pharyngoplasty for good velar motion with poor lateral wall motion; both can cause obstructive sleep apnoea.',
    'Otitis media with effusion affects most children with cleft palate; audiological follow-up is part of every protocol.',
    'Alveolar bone grafting with iliac crest cancellous bone stabilises the arch, allows canine eruption, supports the alar base and closes the anterior fistula.',
    'Eurocleft showed that high-volume teams with consistent protocols achieve better outcomes; audit of speech, fistula, dental arch and appearance outcomes is a duty of every cleft team.',
  ],
  examTips: [
    'In the clinical examination, always describe the cleft systematically (lip, alveolus, hard palate, soft palate, side, completeness), then look inside the mouth, at the nose, at the lower lip for pits and at the whole child for syndromic features.',
    'Be ready to draw the markings of a Millard rotation-advancement repair and to name the C flap, the back-cut and the Noordhoff point.',
    'When asked about timing, give the rationale (speech before 12 months, growth concerns with early hard palate surgery, canine root formation for bone grafting, nose after jaw) rather than a list of ages alone.',
    'Link the choice of speech surgery explicitly to nasendoscopic findings and closure pattern, and always mention the risk of obstructive sleep apnoea after pharyngeal surgery.',
    'Know Calnan\'s triad, and say that a submucous cleft is operated on only if velopharyngeal insufficiency is documented.',
    'Expect a question on cleft care in a resource-limited setting: talk about late presentation, team building, feeding by cup and spoon, lip taping, registers and follow-up, and the role of charitable partnerships.',
    'For a long case of an adult with an unrepaired cleft, discuss realistic speech outcomes, local anaesthetic lip repair and the relatively preserved maxillary growth in unoperated clefts.',
  ],
  clinicalPearls: [
    'Always feel the palate of a newborn with a cleft lip; a cleft of the soft palate or a submucous cleft is easily missed by inspection alone.',
    'A baby with a cleft palate swallows normally but cannot suck; teach the mother to squeeze the bottle or use a cup or spoon in time with the baby\'s swallow, and weigh the baby weekly.',
    'Mark the lip before infiltrating local anaesthetic, because infiltration blurs the white roll and the cupid\'s bow.',
    'An under-rotated lip is the commonest error in rotation-advancement repair; if the peak does not sit level on the table, it will not sit level as the child grows.',
    'Check for a bifid uvula before any adenoidectomy; removing the adenoid pad in a child with a submucous cleft can produce severe hypernasality.',
    'A child who snores loudly before a pharyngeal flap is at high risk of postoperative obstructive sleep apnoea; assess the tonsils and plan for monitored care.',
    'In a bilateral cleft, make the philtrum narrower than looks right; it will widen with growth.',
    'Speech therapy, not surgery, treats compensatory articulation; operate for structure, train for function.',
  ],
  commonMistakes: [
    'Closing the skin of the lip without releasing and repairing the orbicularis oris, leaving a muscle bulge, a notch and a poor nasal sill.',
    'Repairing the soft palate without dissecting and retropositioning the levator veli palatini, which leaves a short, poorly moving velum and a high risk of VPI.',
    'Delaying palate repair well beyond the first year without good reason, which entrenches compensatory articulation that is very difficult to correct later.',
    'Performing a pharyngeal flap or sphincter pharyngoplasty without nasendoscopic or videofluoroscopic assessment of the closure pattern, or without screening for sleep apnoea.',
    'Missing Pierre Robin sequence or a syndrome such as 22q11.2 deletion and proceeding to palate surgery without airway planning or cardiac assessment.',
    'Performing definitive rhinoplasty before orthognathic surgery, when moving the maxilla will change the nasal base and undo the result.',
    'Grafting the alveolus after the permanent canine has erupted, or without orthodontic preparation, which lowers the success rate.',
    'Treating the operation as the end of care and failing to arrange speech, hearing, dental and psychosocial follow-up.',
  ],
  references: [
    'Mossey PA, Little J, Munger RG, Dixon MJ, Shaw WC. Cleft lip and palate. Lancet. 2009;374(9703):1773–1785.',
    'Neligan PC, editor. Plastic Surgery. 4th ed. Volume 3: Craniofacial, Head and Neck Surgery and Pediatric Plastic Surgery. Elsevier; 2018.',
    'Chung KC, editor. Grabb and Smith\'s Plastic Surgery. 8th ed. Wolters Kluwer; 2020.',
    'Millard DR Jr. Cleft Craft: The Evolution of Its Surgery. Volumes I–III. Boston: Little, Brown; 1976–1980.',
    'Kernahan DA. The striped Y: a symbolic classification for cleft lip and palate. Plast Reconstr Surg. 1971;47(5):469–470.',
    'Furlow LT Jr. Cleft palate repair by double opposing Z-plasty. Plast Reconstr Surg. 1986;78(6):724–738.',
    'Sommerlad BC. A technique for cleft palate repair. Plast Reconstr Surg. 2003;112(6):1542–1548.',
    'Fisher DM. Unilateral cleft lip repair: an anatomical subunit approximation technique. Plast Reconstr Surg. 2005;116(1):61–71.',
    'Mulliken JB. Primary repair of bilateral cleft lip and nasal deformity. Plast Reconstr Surg. 2001;108(1):181–194.',
    'Grayson BH, Santiago PE, Brecht LE, Cutting CB. Presurgical nasoalveolar molding in infants with cleft lip and palate. Cleft Palate Craniofac J. 1999;36(6):486–498.',
    'Shaw WC, Dahl E, Asher-McDade C, et al. A six-center international study of treatment outcome in patients with clefts of the lip and palate. Part 1: Principles and study design. Cleft Palate Craniofac J. 1992;29(5):393–397.',
    'Iregbulem LM. The incidence of cleft lip and palate in Nigeria. Cleft Palate J. 1982;19(3):201–205.',
    'Wilhelmsen HR, Musgrave RH. Complications of cleft lip surgery. Cleft Palate J. 1966;3:223–231.',
    'Boyne PJ, Sands NR. Secondary bone grafting of residual alveolar and palatal clefts. J Oral Surg. 1972;30(2):87–92.',
    'Smith DM, Vecchione L, Jiang S, et al. The Pittsburgh Fistula Classification System: a standardized scheme for the description of palatal fistulas. Cleft Palate Craniofac J. 2007;44(6):590–594.',
    'American Cleft Palate–Craniofacial Association. Parameters for evaluation and treatment of patients with cleft lip/palate or other craniofacial differences. Cleft Palate Craniofac J. 2018;55(1):137–156.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A term baby girl in a Nigerian district hospital is noted to have a normal lip. On day three she is feeding poorly with milk coming out of the nose, and on palpation there is a midline defect of the soft palate extending into the posterior hard palate. Her mandible looks normal. Which statement best describes this cleft compared with cleft lip and palate?',
      options: [
        'It arises from failure of fusion of the medial nasal and maxillary prominences',
        'It is more common in boys and less often associated with syndromes',
        'It arises later in embryogenesis and is more often associated with syndromes',
        'It is classified as Veau group III',
        'It lies anterior to the incisive foramen',
      ],
      correctAnswer: 2,
      explanation: 'Isolated cleft palate arises from failure of palatal shelf fusion in weeks 8–12, later than cleft lip, and is more often syndromic and more common in females. Failure of medial nasal and maxillary prominence fusion produces cleft lip. Male predominance and fewer syndromes describe CL±P. Veau III is a complete unilateral cleft of lip, alveolus and palate. A defect of the soft and posterior hard palate lies behind, not in front of, the incisive foramen.',
    },
    {
      id: 'q2',
      question: 'A two-week-old boy with a complete unilateral cleft lip and palate has not regained his birth weight. His mother is trying to breastfeed, and each feed lasts over an hour. There is no stridor or cyanosis and the cardiac examination is normal. What is the most appropriate next step?',
      options: [
        'Teach expressed breast milk feeding by squeezable bottle or cup in an upright position, limit feeds to about 30 minutes and weigh weekly',
        'Insert a nasogastric tube for all feeds until the palate is repaired',
        'Bring forward lip repair to the third week of life to improve sucking',
        'Change to a standard teat with a smaller hole to reduce nasal regurgitation',
        'Reassure the mother that weight gain will improve after the lip repair at 6 months',
      ],
      correctAnswer: 0,
      explanation: 'A cleft palate prevents suction, so prolonged breastfeeding burns energy without adequate intake. The first step is assisted delivery of expressed milk by squeezable bottle, valved feeder, cup or spoon, upright, limited to about 30 minutes, with weekly weights. Nasogastric feeding is reserved for failure of these measures or airway problems. Early lip repair does not restore suction while the palate is open. A smaller teat hole worsens the problem. Reassurance alone risks failure to thrive.',
    },
    {
      id: 'q3',
      question: 'A six-day-old baby with micrognathia and a wide U-shaped cleft palate desaturates to 82% when supine, improving to 95% when prone. Feeding is slow but he is gaining weight. What is the most appropriate initial management?',
      options: [
        'Tracheostomy',
        'Mandibular distraction osteogenesis',
        'Tongue–lip adhesion',
        'Early palate repair to improve feeding',
        'Prone positioning with saturation monitoring and feeding support',
      ],
      correctAnswer: 4,
      explanation: 'This is Pierre Robin sequence with obstruction that responds to positioning and adequate weight gain, so the mildest effective measure is prone or lateral positioning with monitoring and feeding support. Tracheostomy, distraction and tongue–lip adhesion are reserved for obstruction persisting despite positioning and a nasopharyngeal airway, after laryngoscopy excludes lower airway lesions. Early palate repair narrows the nasopharyngeal airway and is deferred until the airway is secure.',
    },
    {
      id: 'q4',
      question: 'A 4-year-old boy is referred for adenoidectomy because of snoring. On examination he has a bifid uvula, a bluish translucent line down the soft palate and a notch at the back of the hard palate. His speech is normal. What is the best advice?',
      options: [
        'Proceed with adenoidectomy as planned',
        'Avoid or modify adenoidectomy and arrange speech assessment; operate on the palate only if VPI develops',
        'Perform Furlow palatoplasty now to prevent future speech problems',
        'Perform a superiorly based pharyngeal flap with the adenoidectomy',
        'Insert a palatal lift prosthesis',
      ],
      correctAnswer: 1,
      explanation: 'Calnan\'s triad indicates a submucous cleft palate. Adenoidectomy may unmask severe hypernasality because the adenoid pad helps a deficient velum close, so it should be avoided or performed as a limited superior adenoidectomy after discussion, with speech assessment. Surgery on the palate is indicated only when VPI is documented, so a prophylactic Furlow repair is not indicated with normal speech. A pharyngeal flap would worsen airway obstruction. A palatal lift is for neurological incompetence.',
    },
    {
      id: 'q5',
      question: 'During planning of a left unilateral complete cleft lip repair with a Millard technique, the resident notes that after the rotation incision the cleft-side peak of the cupid\'s bow still lies 2 mm higher than the non-cleft peak. What is the most appropriate manoeuvre?',
      options: [
        'Excise a wedge from the lateral element at the nostril sill',
        'Insert a triangular flap from the lateral element into the medial white roll',
        'Accept the discrepancy, as it will correct with growth',
        'Discard the C flap',
        'Extend the rotation with a back-cut towards the non-cleft philtral column',
      ],
      correctAnswer: 4,
      explanation: 'Residual elevation of the cleft-side peak means under-rotation, the commonest error in rotation-advancement. A back-cut at the top of the rotation incision towards, but not across, the non-cleft philtral column allows further rotation. Excising at the sill shortens the lateral lip and does not lower the peak. A triangular flap is the Tennison–Randall principle and adds a scar across the philtrum. A short lip does not correct with growth. Discarding the C flap does not affect rotation.',
    },
    {
      id: 'q6',
      question: 'A 3-month-old with a complete unilateral cleft lip is examined. Which description of the nasal deformity on the cleft side is correct?',
      options: [
        'The alar base is displaced laterally, posteriorly and inferiorly, and the lower lateral cartilage is displaced caudally',
        'The alar base is displaced medially and superiorly, and the columella is long',
        'The caudal septum is deviated towards the cleft side',
        'The alar dome on the cleft side is higher and more projecting than the non-cleft dome',
        'The nasal floor is normal, and only the cartilage is abnormal',
      ],
      correctAnswer: 0,
      explanation: 'In unilateral cleft lip the cleft-side alar base is displaced laterally, posteriorly and inferiorly, and the lower lateral cartilage slumps caudally, flattening the dome and producing a horizontal nostril. The columella is short, not long, on the cleft side. The caudal septum dislocates towards the non-cleft side. The cleft-side dome is lower and flatter. The nasal floor is deficient and must be reconstructed at lip repair.',
    },
    {
      id: 'q7',
      question: 'A cleft team in Enugu plans palate repair for a healthy 10-month-old girl with a complete unilateral cleft of the lip and palate whose lip was repaired at 4 months. Which operative principle is most important for speech outcome?',
      options: [
        'Pushing back the whole mucoperiosteum to lengthen the palate as much as possible',
        'Leaving the hard palate open until 5 years to protect maxillary growth',
        'Closing only the oral layer to reduce operating time',
        'Dissecting the levator veli palatini from the posterior hard palate and repairing it as a transverse sling',
        'Routinely fracturing the hamulus to reduce tension',
      ],
      correctAnswer: 3,
      explanation: 'The modern consensus is that the levator must be freed from its abnormal sagittal insertion on the posterior hard palate and repaired transversely, whatever mucosal technique is used. Extensive V–Y pushback leaves raw bone and raises fistula and growth concerns without being essential for speech. Delayed hard palate closure is a growth-protecting strategy that may compromise speech. Single-layer closure risks fistula. Hamulus fracture is optional and debated.',
    },
    {
      id: 'q8',
      question: 'Two hours after palatoplasty, a 12-month-old with Pierre Robin sequence develops noisy breathing, recession and oxygen saturation of 88% despite facial oxygen. There is no active bleeding. What is the best immediate action?',
      options: [
        'Return to theatre to release the palatal repair',
        'Give intravenous dexamethasone and observe on the ward',
        'Pull the tongue forward with the tongue stitch and insert a nasopharyngeal airway, then reassess',
        'Perform an emergency tracheostomy at the bedside',
        'Sit the child upright and give nebulised salbutamol',
      ],
      correctAnswer: 2,
      explanation: 'Obstruction after palatoplasty in Robin sequence usually results from the tongue falling back into a narrowed nasopharynx. The tongue stitch and a nasopharyngeal airway relieve this quickly and are the first steps, with reintubation if they fail. Releasing the repair is not the first measure. Dexamethasone alone with ward observation delays definitive airway support. Bedside tracheostomy is a last resort. Salbutamol treats bronchospasm, which this is not.',
    },
    {
      id: 'q9',
      question: 'A 6-year-old who had palate repair at 11 months has hypernasal speech with nasal emission. Nasendoscopy shows good velar elevation but almost no medial movement of the lateral pharyngeal walls, leaving lateral gaps. Which operation is most appropriate?',
      options: [
        'Superiorly based posterior pharyngeal flap',
        'Re-repair with intravelar veloplasty',
        'Posterior pharyngeal wall fat grafting',
        'Palatal lift prosthesis',
        'Sphincter pharyngoplasty',
      ],
      correctAnswer: 4,
      explanation: 'Good velar movement with poor lateral wall motion is a coronal pattern with lateral gaps, best addressed by a sphincter pharyngoplasty, which brings palatopharyngeus flaps medially and posteriorly. A pharyngeal flap relies on good lateral wall motion to close around the flap, which is absent here. Re-repair of the levator is less useful when the velum already elevates well. Fat grafting suits small central gaps. A palatal lift is for neurological incompetence.',
    },
    {
      id: 'q10',
      question: 'A 5-year-old has a severe velopharyngeal gap and also glottal stops and pharyngeal fricatives on perceptual assessment. The surgeon plans a pharyngeal flap. What should the parents be told about the expected effect on speech?',
      options: [
        'Both the hypernasality and the glottal stops will resolve after surgery',
        'Surgery should improve hypernasality and nasal emission, but therapy is needed for the compensatory articulations',
        'Speech therapy should be stopped for a year after surgery',
        'Surgery is not indicated while compensatory articulations are present',
        'The compensatory errors indicate a neurological cause and surgery will not help',
      ],
      correctAnswer: 1,
      explanation: 'Hypernasality and nasal emission are passive structural features that improve when the velopharyngeal port is closed. Glottal stops and pharyngeal fricatives are learned compensatory articulations that persist after surgery and need speech therapy. Claiming surgery will cure both sets unrealistic expectations. Stopping therapy is wrong. Compensatory errors do not contraindicate surgery for a large gap, and they reflect learning rather than neurological disease.',
    },
    {
      id: 'q11',
      question: 'A 9-year-old with a repaired left unilateral complete cleft lip and palate has a residual alveolar cleft with an anterior oronasal fistula. Radiographs show the permanent canine unerupted with its root about half formed. What is the most appropriate management?',
      options: [
        'Wait until the canine erupts, then graft',
        'Close the fistula with a local flap alone',
        'Place a dental implant in the cleft site',
        'Perform Le Fort I advancement',
        'Orthodontic expansion followed by alveolar bone grafting with iliac crest cancellous bone',
      ],
      correctAnswer: 4,
      explanation: 'Secondary alveolar bone grafting in the mixed dentition, before canine eruption when the root is half to two-thirds formed, gives the best results, usually after orthodontic expansion of the collapsed segment. Iliac crest cancellous bone is the standard donor. Grafting after eruption lowers success. Fistula closure without bone does not stabilise the arch or allow canine eruption. Implants need grafted bone and skeletal maturity. Le Fort I is performed after growth.',
    },
    {
      id: 'q12',
      question: 'A 17-year-old woman with repaired bilateral cleft lip and palate has a concave midface, class III malocclusion and a flat, deviated nose. She wants both her nose and bite corrected. What sequence is most appropriate?',
      options: [
        'Septorhinoplasty first, then orthognathic surgery a year later',
        'Septorhinoplasty and Le Fort I at the same operation in all cases',
        'Presurgical orthodontics, Le Fort I advancement, then definitive septorhinoplasty',
        'Orthodontic camouflage alone, avoiding surgery',
        'Le Fort I advancement without presurgical orthodontics, then orthodontics',
      ],
      correctAnswer: 2,
      explanation: 'Definitive nasal surgery follows orthognathic surgery because maxillary advancement changes the nasal base and would undo a prior rhinoplasty. Orthognathic surgery is preceded by orthodontic decompensation. Rhinoplasty first risks an unsatisfactory result after the jaw moves. Combined surgery is possible in selected hands but is not appropriate in all cases. Camouflage is inadequate for significant skeletal class III. Operating without decompensation compromises the occlusal result.',
    },
    {
      id: 'q13',
      question: 'An 18-year-old woman with repaired cleft palate, whose facial growth has stopped, needs maxillary advancement of 9 mm. Her speech is currently normal but nasendoscopy shows only borderline velopharyngeal closure. What is the most important preoperative counselling point?',
      options: [
        'The advancement may unmask or worsen velopharyngeal insufficiency',
        'The advancement will improve her velopharyngeal closure',
        'Her nasal breathing will be obstructed permanently',
        'The procedure should have been performed before age 15 to prevent relapse',
        'The advancement will close any residual alveolar cleft',
      ],
      correctAnswer: 0,
      explanation: 'Moving the maxilla and velum forward increases the velopharyngeal distance, so large advancements in patients with borderline closure may unmask or worsen VPI; patients must be warned, and distraction may be considered. It does not improve closure. Permanent nasal obstruction is not expected. Orthognathic surgery is done after growth ceases, not before 15 years, and early surgery increases relapse. Advancement does not graft an alveolar cleft, which needs bone.',
    },
    {
      id: 'q14',
      question: 'A 25-year-old man presents to an outreach camp in rural Nigeria with an unrepaired complete unilateral cleft lip and palate. He speaks with marked hypernasality and glottal articulation. Which counselling statement is most accurate?',
      options: [
        'Lip repair must be done under general anaesthesia at his age',
        'His maxilla is likely to be severely hypoplastic, needing urgent Le Fort I surgery',
        'Palate repair will normalise his speech within weeks',
        'Palate repair will close the oronasal communication, but speech may improve only partly and needs therapy',
        'Repair is contraindicated after 18 years of age',
      ],
      correctAnswer: 3,
      explanation: 'In adults, palate repair closes the communication and improves feeding and hygiene, but entrenched compensatory articulation means speech improvement is partial and needs therapy. Adult lip repair can be done under local anaesthesia with infraorbital nerve blocks. Unoperated clefts often show relatively preserved maxillary growth, so severe hypoplasia is not expected. Normal speech within weeks is unrealistic. There is no upper age limit for cleft repair.',
    },
    {
      id: 'q15',
      question: 'Nine months after palatoplasty for a wide Veau IV cleft, a 20-month-old has nasal regurgitation of fluids through a 5 mm defect at the junction of the hard and soft palate. What is the most appropriate management?',
      options: [
        'Immediate resuturing of the fistula edges under local anaesthesia',
        'Two-layer repair with nasal turnover flaps and oral rotation flaps once the tissues are soft',
        'Observe until alveolar bone grafting at 9 years',
        'Pharyngeal flap',
        'Cautery of the fistula margins',
      ],
      correctAnswer: 1,
      explanation: 'A symptomatic Pittsburgh type III fistula should be closed in two layers, with nasal lining from turnover flaps and oral cover from rotated or transposed palatal flaps, after the tissues have softened, usually six months or more after the primary repair. Simple resuturing of edges fails. Waiting until bone grafting is appropriate only for anterior alveolar fistulae. A pharyngeal flap treats VPI, not a hard palate fistula. Cautery does not close a 5 mm defect.',
    },
    {
      id: 'q16',
      question: 'A 4-month-old with a complete bilateral cleft lip and palate has a premaxilla projecting 12 mm in front of the lateral segments. The family lives three hours from the hospital, and no orthodontist is available. Which approach is most suitable before lip repair?',
      options: [
        'Vomerine ostectomy to set back the premaxilla in infancy',
        'Nasoalveolar moulding with weekly adjustments',
        'Repair one side now and the other in 6 months',
        'Lip taping taught to the parents for several weeks, followed by synchronous bilateral repair',
        'Defer all surgery until 5 years of age',
      ],
      correctAnswer: 3,
      explanation: 'Lip taping is a cheap, home-based form of presurgical orthopaedics that gradually retracts the premaxilla and suits families who cannot attend weekly; synchronous bilateral repair then gives better symmetry. Infant vomerine ostectomy impairs midfacial growth. NAM needs an orthodontist and weekly visits, which are unavailable here. Staged unilateral repairs produce asymmetry and are reserved for very asymmetrical clefts. Deferring surgery to 5 years is unnecessary and harmful socially.',
    },
    {
      id: 'q17',
      question: 'In a Mulliken-type repair of a complete bilateral cleft lip in an infant, why is the prolabial (philtral) flap designed narrow, about 2 mm at the columella base and 3–4 mm at the cupid\'s bow?',
      options: [
        'Because the prolabium contains no blood supply beyond 4 mm',
        'Because the prolabial skin widens and lengthens greatly with growth',
        'To provide skin for later columellar lengthening with forked flaps',
        'To allow the prolabial vermilion to form the median tubercle',
        'Because the premaxilla will be set back later',
      ],
      correctAnswer: 1,
      explanation: 'The prolabium expands considerably with growth, so a philtrum of normal infant width becomes too wide in later childhood; Mulliken therefore designs it deliberately narrow. Its blood supply is from the columella and premaxilla and does not limit width to 4 mm. Banking forked flaps for columellar lengthening is Millard\'s approach, not Mulliken\'s. The median tubercle is built from lateral vermilion and muscle. Premaxillary setback is not part of the design rationale.',
    },
    {
      id: 'q18',
      question: 'A mother who had an isolated, non-syndromic unilateral cleft lip and palate repaired as a child now has one daughter with a similar cleft. She asks about the risk for her next child. Her husband is unaffected. What is the most appropriate estimate?',
      options: [
        'The general population risk, about 1 in 700',
        'About 4%',
        'About 9%',
        'About 50%',
        'About 17%',
      ],
      correctAnswer: 4,
      explanation: 'For non-syndromic CL±P, the empirical recurrence risk with one affected parent and one affected child is about 17%. A single affected parent or a single affected sibling carries about 4%, and two affected siblings with unaffected parents about 9%. The population risk applies only with no affected relatives. A 50% risk applies to autosomal dominant syndromes such as Van der Woude, which must be excluded by examining the lower lip for pits.',
    },
    {
      id: 'q19',
      question: 'A 7-year-old with velocardiofacial (22q11.2 deletion) syndrome has severe hypernasality and is listed for a posterior pharyngeal flap. Which preoperative step is particularly important in this syndrome?',
      options: [
        'Assessing the course of the internal carotid arteries, which may be medially displaced behind the pharyngeal wall',
        'Routine tonsillectomy at the same time',
        'Checking for lower lip pits',
        'Ophthalmological review for retinal detachment',
        'Ultrasound of the kidneys',
      ],
      correctAnswer: 0,
      explanation: 'In 22q11.2 deletion the internal carotid arteries may be medially displaced and pulsatile in the posterior pharyngeal wall, so their course should be assessed by nasendoscopic inspection or imaging before posterior wall incisions. Cardiac review and calcium status also matter. Routine simultaneous tonsillectomy is not required, though large tonsils are assessed. Lip pits suggest Van der Woude syndrome. Retinal detachment is associated with Stickler syndrome. Renal ultrasound is not the priority here.',
    },
    {
      id: 'q20',
      question: 'A registrar enters a new patient into the cleft database. The child has a complete cleft of the left lip, left alveolus, hard palate and soft palate, and the right side of the lip and alveolus is normal. Which LAHSAL code is correct?',
      options: [
        'LAHS..',
        'L.....',
        '..HSAL',
        'lahsal',
        '..HS.L',
      ],
      correctAnswer: 2,
      explanation: 'LAHSAL is read from the patient\'s right to left: right lip, right alveolus, hard palate, soft palate, left alveolus, left lip. Capitals denote complete clefts, lower case incomplete clefts and dots normal structures. A normal right side with complete hard palate, soft palate, left alveolus and left lip is therefore ..HSAL. LAHS.. describes a right-sided complete cleft. L..... is a complete right cleft lip only. ..HS.L omits the left alveolar cleft. Lower-case codes describe incomplete clefts.',
    },
    {
      id: 'q21',
      question: 'A 2-day-old baby has a complete unilateral cleft lip. The examiner asks you to state the traditional criteria of the rule of tens for timing of lip repair. Which set is correct?',
      options: [
        'Age 10 days, weight 10 kg, haemoglobin 10 g/dL',
        'Age 10 weeks, weight 10 pounds, haemoglobin 10 g/dL',
        'Age 10 months, weight 10 pounds, white cell count above 10,000 per cubic millimetre',
        'Age 10 weeks, weight 10 kg, platelet count above 100,000 per cubic millimetre',
        'Age 10 months, weight 10 kg, haemoglobin 10 g/dL',
      ],
      correctAnswer: 1,
      explanation: 'Wilhelmsen and Musgrave\'s rule of tens required an age of at least 10 weeks, weight of at least 10 pounds (about 4.5 kg) and haemoglobin of at least 10 g/dL, with a white cell count below 10,000 in some versions. Ten kilograms is too heavy for an infant at lip repair. Ten days and ten months are wrong ages. The white cell criterion was below, not above, 10,000. Platelets were not part of the rule.',
    },
    {
      id: 'q22',
      question: 'A 3-year-old with repaired cleft palate has recurrent bilateral middle ear effusions and a hearing threshold of 35 dB on audiometry. Her speech development is delayed. What is the most appropriate management?',
      options: [
        'Reassurance, as effusions resolve after palate repair in all children',
        'Prolonged oral antibiotics for three months',
        'Adenoidectomy to improve eustachian tube function',
        'Re-repair of the palate with intravelar veloplasty',
        'Insertion of ventilation tubes, or hearing aids, with ongoing audiological follow-up',
      ],
      correctAnswer: 4,
      explanation: 'Persistent effusion with conductive hearing loss affecting speech in a child with cleft palate warrants ventilation tubes or hearing aids, with continued audiological and otological follow-up. Effusions do not resolve in all children after palatoplasty. Prolonged antibiotics have no lasting benefit. Adenoidectomy risks worsening velopharyngeal function in a repaired cleft. Palate re-repair is indicated for VPI, not for middle ear disease alone.',
    },
    {
      id: 'q23',
      question: 'Two years after Millard repair of a right complete cleft lip, a child has a 2 mm notch in the vermilion at the scar and a visible bulge lateral to the scar on smiling. What is the most likely underlying cause?',
      options: [
        'Excessive rotation of the medial element',
        'Hypertrophic scar formation',
        'Inadequate presurgical orthopaedics',
        'Failure to release and repair the orbicularis oris across the cleft',
        'Over-advancement of the lateral element',
      ],
      correctAnswer: 3,
      explanation: 'A bulge lateral to the scar on animation with a vermilion notch indicates muscle that was not released from its abnormal insertion and repaired across the cleft, so it contracts towards the alar base. Formal re-repair of the orbicularis is required. Excessive rotation produces a long lip on the cleft side. Hypertrophic scarring causes a raised, red scar rather than a muscle bulge. Presurgical orthopaedics does not cause a muscle diastasis. Over-advancement causes a long, tight lateral lip.',
    },
    {
      id: 'q24',
      question: 'A visiting surgical team has repaired many palates in your region, but you notice that few children return for review and several teenagers have poor speech and open alveolar clefts. Which measure would most improve long-term outcomes?',
      options: [
        'A local cleft register with a named coordinator who recalls patients for speech, hearing and dental reviews',
        'Increasing the number of primary operations per visit',
        'Delaying palate repair until the children are old enough to attend school',
        'Performing alveolar bone grafting at the time of lip repair',
        'Repairing lip and palate at the same operation at 3 months',
      ],
      correctAnswer: 0,
      explanation: 'Poor speech and untreated alveolar clefts reflect missing follow-up rather than too few operations. A register with a coordinator who tracks every child and recalls them for speech therapy, hearing, orthodontic and bone grafting reviews addresses this directly. More primary operations without follow-up repeat the problem. Delaying palate repair worsens speech. Primary bone grafting in infancy may impair growth. Simultaneous early lip and palate repair is not a solution to loss to follow-up.',
    },
    {
      id: 'q25',
      question: 'In the Eurocleft study, which finding most influenced the organisation of cleft services?',
      options: [
        'Furlow palatoplasty gave better speech than all other techniques',
        'Nasoalveolar moulding improved long-term nasal symmetry',
        'Centres with high volume and consistent protocols achieved better outcomes than low-volume centres',
        'Palate repair after 2 years improved maxillary growth without affecting speech',
        'Alveolar bone grafting was unnecessary when lip repair included primary nasal correction',
      ],
      correctAnswer: 2,
      explanation: 'The Eurocleft study compared six European centres and found that those with high case volume and consistent, well-coordinated protocols had better dental arch relationships, appearance and speech, which led to centralisation of cleft services. It was not a trial of Furlow palatoplasty or of nasoalveolar moulding. Delayed palate repair worsens speech. It did not show that alveolar bone grafting was unnecessary.',
    },
  ],
};

export default article;
