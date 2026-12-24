import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Management of Abdominal Tuberculosis',

  overview: `A 28-year-old trader from Onitsha is brought to the emergency room with three days of colicky central abdominal pain, bilious vomiting and absolute constipation. On questioning, he admits that for four months he has had evening fevers, drenching night sweats and a loss of appetite, and that his clothes have become loose. Twice in that period he had "running stomach" alternating with constipation, and a chemist sold him antibiotics and antimalarials. His abdomen is distended with visible peristalsis and there is a vague, firm, tender fullness in the right iliac fossa. His HIV test, done for the first time today, is reactive. The plain abdominal film shows dilated small bowel loops with fluid levels.

This is the face of **abdominal tuberculosis** as the surgeon meets it in Nigeria: a chronic, smouldering infection that the patient has lived with for months, finally declaring itself as a surgical emergency. The diagnosis is rarely made before the patient reaches the surgeon, and it is often first suspected at laparotomy when the operator finds a thickened, contracted ileocaecal mass, matted loops of small bowel, enlarged caseating mesenteric nodes, and peritoneum studded with innumerable white tubercles.

**Abdominal tuberculosis** is infection of any intra-abdominal structure by organisms of the Mycobacterium tuberculosis complex: the gastrointestinal tract from oesophagus to anus, the peritoneum, the mesenteric and retroperitoneal lymph nodes, and the solid organs (liver, spleen, pancreas). It is one of the commonest forms of extrapulmonary tuberculosis and is called "the great mimic" of abdominal surgery because it imitates Crohn disease, caecal carcinoma, lymphoma, ovarian cancer, an appendix mass and amoebic disease.

Three facts frame the whole of this lecture. First, **abdominal tuberculosis is a medical disease with surgical complications**: antituberculous therapy (ATT) cures most patients, and the surgeon's job is to make the diagnosis, deal with complications and avoid operating when drugs alone would succeed. Second, **tissue is the issue**: every operation, laparoscopy or colonoscopy is an opportunity to obtain material for histology, culture and molecular testing, and a wasted specimen means months of guesswork. Third, **the operation must be conservative**: resect only what is complicated, preserve bowel, and remember that the disease that remains will be treated with drugs, not with the knife.

The lecture moves from definitions and epidemiology through pathogenesis, pathology and classification, the clinical patterns, investigation and differential diagnosis, to medical therapy, the indications for surgery, operative technique for each surgical presentation, postoperative care and complications, special sites and special groups, and finally practice in resource-limited settings such as ours.`,

  learningObjectives: [
    'Define abdominal tuberculosis, list the structures it involves and explain the four routes by which mycobacteria reach the abdomen.',
    'Describe the pathological types of intestinal and peritoneal tuberculosis and relate each type to its typical surgical complication.',
    'Plan and interpret investigations for suspected abdominal tuberculosis, including ascitic fluid analysis (SAAG, ADA), imaging signs, colonoscopy and laparoscopy, and explain the limitations of Xpert MTB/RIF on abdominal samples.',
    'Distinguish intestinal tuberculosis from Crohn disease, caecal carcinoma and lymphoma using clinical, endoscopic, radiological and histological features.',
    'Prescribe standard first-line antituberculous therapy with correct doses and duration, and recognise hepatotoxicity, paradoxical reactions and drug resistance.',
    'State the absolute and relative indications for surgery and choose the appropriate operation for obstruction, perforation, haemorrhage, fistula, abscess and diagnostic doubt.',
    'Describe the safe operative conduct of laparotomy and laparoscopy for abdominal tuberculosis, including handling of specimens.',
    'Adapt the diagnosis and management of abdominal tuberculosis to children, pregnant women, people living with HIV and resource-limited hospitals.',
  ],

  sections: [
    {
      title: 'Definitions, Scope and Terminology',
      content: `Abdominal tuberculosis is not one disease but a family of conditions that share a cause. Clear terminology helps the surgeon communicate, document and plan.

The infecting organism is usually **Mycobacterium tuberculosis**. **Mycobacterium bovis**, acquired from unpasteurised milk of infected cattle, was historically a major cause of intestinal disease and still matters where raw milk or fresh cheese (for example the soft cheese known locally as wara) is consumed without boiling. M. bovis is intrinsically resistant to pyrazinamide, which has implications for treatment.`,
      subsections: [
        {
          title: 'The four compartments of abdominal TB',
          content: `| Compartment | Structures involved | Typical surgical relevance |
|---|---|---|
| Gastrointestinal (luminal) | Ileocaecal region, jejunum, ileum, colon, rarely oesophagus, stomach, duodenum, rectum and anus | Obstruction, perforation, bleeding, fistula, mass |
| Peritoneal | Parietal and visceral peritoneum, omentum | Ascites, adhesions, cocoon, diagnostic laparoscopy |
| Nodal | Mesenteric, peripancreatic, porta hepatis and retroperitoneal nodes | Mass, obstructive jaundice, abscess, mesenteric traction |
| Visceral (solid organ) | Liver, spleen, pancreas, adrenal | Mass or abscess mimicking tumour |

The compartments frequently coexist. A patient with ileocaecal disease often has mesenteric nodal disease and some peritoneal involvement, and a patient with peritoneal disease may have tubercles on the serosa of the bowel.`,
        },
        {
          title: 'Terms the surgeon must use precisely',
          content: `- **Intestinal tuberculosis**: involvement of the bowel wall, most often the ileocaecal region.
- **Tuberculous peritonitis**: chronic granulomatous inflammation of the peritoneum; it is a chronic disease, not the acute bacterial peritonitis that follows perforation.
- **Tabes mesenterica**: an old term for tuberculous mesenteric lymphadenitis, usually in children.
- **Abdominal cocoon (sclerosing encapsulating peritonitis)**: the small bowel wrapped in a thick fibrous membrane; tuberculosis is one recognised cause in our setting.
- **Paradoxical reaction**: worsening of known lesions, or appearance of new ones, after starting effective ATT; in people living with HIV starting antiretroviral therapy this is called **TB immune reconstitution inflammatory syndrome (TB-IRIS)**.
- **Bacteriologically confirmed TB**: a specimen positive by smear microscopy, culture or a WHO-recommended rapid test such as Xpert MTB/RIF. **Clinically diagnosed TB**: disease treated on clinical, radiological or histological grounds without bacteriological confirmation. Most abdominal TB in practice is clinically or histologically diagnosed.`,
        },
      ],
    },
    {
      title: 'Epidemiology: Global, African and Nigerian Context',
      content: `Tuberculosis remains one of the leading infectious causes of death in the world. The World Health Organization estimates in its annual Global Tuberculosis Report that more than ten million people fall ill with TB every year. Extrapulmonary disease accounts for a substantial minority of notified cases, and abdominal tuberculosis is consistently reported among the commonest extrapulmonary sites, after lymph node and pleural disease. The figure commonly quoted in surgical texts is that the abdomen is involved in a small percentage of all TB cases but in a much larger share of extrapulmonary cases.

Nigeria carries the highest TB burden in Africa and is one of the thirty high-burden countries listed by WHO for TB and for TB/HIV. Case detection has historically lagged far behind the estimated incidence, so a large number of people with TB in Nigeria are never diagnosed or notified. Extrapulmonary disease, which cannot be diagnosed by sputum microscopy, is particularly likely to be missed.`,
      subsections: [
        {
          title: 'Who gets abdominal tuberculosis',
          content: `- **Young adults** in their twenties to forties are most commonly affected, and in many series women slightly outnumber men, partly because of peritoneal disease.
- **People living with HIV** have a much higher risk of extrapulmonary and disseminated TB, and abdominal disease is common in advanced immunosuppression, where it often presents with nodal disease and visceral abscesses rather than classic ileocaecal strictures.
- **Other immunosuppressed groups**: diabetes mellitus, chronic kidney disease and patients on peritoneal dialysis, cirrhosis (especially alcohol-related), malnutrition, malignancy, corticosteroid therapy and anti-TNF biologic agents.
- **Children**, particularly those with household contact with an adult with pulmonary TB and those exposed to unboiled milk.
- **Migrants from endemic regions** presenting in low-incidence countries, where the diagnosis is often delayed because it is not considered.`,
        },
        {
          title: 'Why the diagnosis is delayed in our setting',
          content: `- Symptoms are non-specific and chronic, and patients often attend chemists, patent medicine vendors and traditional healers before reaching hospital.
- Repeated empirical antimalarials and broad-spectrum antibiotics, including fluoroquinolones, may partially suppress symptoms and mask mycobacteria.
- Only a minority of patients have abnormal chest radiographs, so a normal chest film falsely reassures.
- Tissue diagnosis needs endoscopy, laparoscopy or image-guided biopsy, culture and histopathology, which are not available in every facility.
- Stigma and cost discourage patients from accepting HIV testing and long courses of treatment.

The consequence is that many patients reach the surgeon only when a complication has developed. Any surgeon working in Nigeria should therefore keep abdominal tuberculosis on the differential diagnosis of chronic abdominal pain, unexplained ascites, subacute intestinal obstruction and an ileocaecal mass.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and Pathogenesis',
      content: `Mycobacteria are slow-growing, acid-fast, aerobic bacilli. They survive inside macrophages and provoke a cell-mediated (type IV) hypersensitivity response, which forms granulomas. The tissue damage of tuberculosis is largely caused by the host response, and this explains both the strictures that form as lesions heal and the paradoxical worsening that can follow treatment.`,
      subsections: [
        {
          title: 'Routes of infection',
          content: `1. Ingestion of swallowed infected sputum from active pulmonary TB, the classic route in adults with cavitary lung disease.
2. Haematogenous spread from a primary lung focus, often during primary infection, seeding the peritoneum, nodes or solid organs; this explains abdominal TB with a normal chest film.
3. Ingestion of M. bovis in unpasteurised milk, now uncommon but still possible where milk is drunk raw.
4. Lymphatic spread from infected nodes, and contiguous spread from adjacent organs such as the fallopian tubes, kidneys or psoas.`,
        },
        {
          title: 'Why the ileocaecal region is favoured',
          content: `The ileocaecal region is the commonest site of intestinal tuberculosis. Several anatomical and physiological features explain this predilection:

- **Physiological stasis**: contents dwell longest at the ileocaecal valve, increasing the contact time between bacilli and mucosa.
- **Abundant lymphoid tissue**: Peyer patches are most numerous in the terminal ileum, and the bacilli are taken up by the M cells overlying them.
- **High absorptive activity** and a relatively alkaline luminal environment.
- **Rich lymphatic drainage** to the ileocolic nodes, which are commonly enlarged and caseous.

Once the bacilli cross the mucosa through the Peyer patches, they cause submucosal granulomas. These caseate and ulcerate through the mucosa. Because the lymphatics of the small bowel run circumferentially around the wall, the ulcers spread along the lymphatics and become **transverse (girdle) ulcers**, perpendicular to the long axis of the bowel. When these ulcers heal by fibrosis, they produce short **annular strictures**. This single fact is the key to the most common surgical complication: subacute and acute small bowel obstruction from one or several short strictures.`,
        },
        {
          title: 'Peritoneal and nodal disease',
          content: `Peritoneal tuberculosis results from haematogenous spread or from rupture of a caseous mesenteric node. The peritoneum becomes studded with small whitish tubercles, inflamed and thickened, and secretes a protein-rich exudate that forms ascites. With time, fibrin is laid down and organises, producing dense adhesions, matting of bowel loops, a rolled-up omental mass ("omental cake") and occasionally a fibrous cocoon around the small bowel.

Mesenteric nodes enlarge, caseate and may calcify. Enlarged nodes can compress the bowel, kink it, erode into it (forming fistulas) or rupture to form abscesses. Nodes at the porta hepatis can cause obstructive jaundice, and peripancreatic nodes can mimic a pancreatic head carcinoma.`,
        },
        {
          title: 'The effect of HIV co-infection',
          content: `In advanced HIV disease, granuloma formation is poor. Lesions are less likely to show well-formed caseating granulomas and more likely to contain large numbers of acid-fast bacilli. Nodal disease with necrotic centres, visceral micro-abscesses in liver and spleen, and disseminated disease are more frequent. When antiretroviral therapy restores immunity, inflammation can flare dramatically (TB-IRIS), occasionally causing nodal enlargement, abscess formation, obstruction or even perforation within weeks of starting ART.`,
        },
      ],
    },
    {
      title: 'Pathological Types and Classification',
      content: `Classification matters to the surgeon because each pathological type has its own typical complication and its own operation.`,
      subsections: [
        {
          title: 'Intestinal tuberculosis',
          content: `| Type | Gross pathology | Typical presentation | Typical surgical problem |
|---|---|---|---|
| Ulcerative | Multiple transverse ulcers with undermined edges, serosal tubercles; mostly small bowel | Diarrhoea, malabsorption, weight loss, bleeding | Perforation, haemorrhage; strictures on healing |
| Hypertrophic | Thickened wall, fibrosis, inflammatory mass with adherent nodes; mostly ileocaecal | Right iliac fossa mass, obstruction | Mass mimicking carcinoma; obstruction |
| Ulcerohypertrophic | Combination of ulceration and hypertrophic thickening; commonest form at the ileocaecal region | Mass, chronic pain, subacute obstruction | Obstruction, fistula, diagnostic doubt |
| Fibrous stricturing | Single or multiple short annular strictures, often after healing | Recurrent subacute obstruction | Persistent obstruction despite ATT |

The ulcerative type predominates in malnourished and immunosuppressed patients with heavy bacillary loads, while the hypertrophic type reflects a strong host response with fibrosis. In the ileocaecal region the hypertrophic process pulls the caecum upwards out of the iliac fossa, shortens the ascending colon and makes the ileocaecal valve rigid and patulous, so that the normal acute ileocaecal angle becomes obtuse.`,
        },
        {
          title: 'Peritoneal tuberculosis',
          content: `| Type | Features | Clinical clue | Surgical implication |
|---|---|---|---|
| Wet (ascitic) | Large volume of free or loculated straw-coloured exudate, diffuse tubercles | Generalised distension, shifting dullness | Diagnostic paracentesis and laparoscopy; surgery rarely needed |
| Fibrotic fixed | Omental thickening and caking, matted bowel loops and mesentery forming masses | Irregular "doughy" abdomen with palpable masses | Mimics carcinomatosis; obstruction possible |
| Dry (plastic) | Dense fibrous adhesions, caseous nodules, little fluid | "Doughy" abdomen, subacute obstruction | Hazardous adhesiolysis; risk of enterotomy and fistula |

The types are not rigid: a patient can move from the wet form to the fibrotic and dry forms as the disease evolves, and mixed pictures are common.`,
        },
        {
          title: 'Diagnostic criteria for intestinal TB',
          content: `Classically, the diagnosis of intestinal tuberculosis has been based on the criteria described by Paustian and modified by Logan. A diagnosis is accepted when at least one of the following is present:

1. Animal inoculation or culture of tissue that grows M. tuberculosis.
2. Histological demonstration of acid-fast bacilli in a lesion.
3. Histological demonstration of caseating granulomas.
4. A typical gross description of the operative findings, with biopsy of associated mesenteric nodes showing histological evidence of tuberculosis.

In modern practice, molecular tests on tissue (Xpert MTB/RIF) have been added, and a good clinical and endoscopic response to an empirical trial of ATT is accepted by many clinicians as supportive evidence when tissue proof cannot be obtained, provided malignancy and Crohn disease have been reasonably excluded.`,
        },
      ],
    },
    {
      title: 'Clinical Presentation',
      content: `Abdominal tuberculosis presents in one of two ways: as a **chronic illness** with constitutional and abdominal symptoms over weeks or months, or as an **acute surgical emergency** in a patient whose chronic illness has gone unrecognised. A careful history almost always reveals the chronic background even in the emergency patient.`,
      subsections: [
        {
          title: 'Chronic presentation',
          content: `**Constitutional symptoms**
- Low-grade or evening fever, night sweats
- Anorexia, weight loss and fatigue
- Amenorrhoea in women, from weight loss or associated genital tuberculosis

**Abdominal symptoms**
- Chronic, vague or colicky abdominal pain, the commonest symptom
- Altered bowel habit: diarrhoea, constipation, or alternating diarrhoea and constipation
- Abdominal distension from ascites or partial obstruction
- Recurrent episodes of colic, distension, borborygmi and vomiting that settle spontaneously, which is the hallmark of **subacute intestinal obstruction** from strictures
- Lump in the right iliac fossa
- Malabsorption and steatorrhoea from extensive mucosal disease, bacterial overgrowth in stagnant loops or lymphatic obstruction

**Signs**
- Wasting, pallor, low-grade pyrexia
- Ascites with shifting dullness (wet peritonitis)
- A "doughy" abdomen with a vague, irregular feel (fibrotic or plastic peritonitis); this sign is classically described but not specific
- A firm, mildly tender, poorly mobile right iliac fossa mass (ileocaecal disease)
- Visible peristalsis and high-pitched bowel sounds in obstruction
- Look elsewhere: cervical lymphadenopathy, chest signs, a discharging sinus, epididymal nodules, a gibbus or a psoas abscess, and signs of HIV disease such as oral candidiasis`,
        },
        {
          title: 'Acute surgical presentations',
          content: `| Presentation | Usual cause | Clinical picture |
|---|---|---|
| Acute intestinal obstruction | Stricture, adhesions, matted loops, ileocaecal mass, cocoon | Colic, vomiting, distension, absolute constipation; often previous episodes |
| Perforation peritonitis | Ulcer perforation, often proximal to a stricture, usually in the ileum | Sudden generalised pain, guarding, rigidity, sepsis; free gas may be absent, and signs may be blunted by adhesions or HIV |
| Acute abdomen mimicking appendicitis | Ileocaecal TB or mesenteric adenitis | Right iliac fossa pain and tenderness; TB found at appendicectomy |
| Lower GI haemorrhage | Ulcerative intestinal TB, rarely colonic | Maroon stools or fresh blood; massive bleeding is uncommon |
| Abscess | Ruptured caseous node, contained perforation, psoas involvement | Fever, mass, tenderness |
| Enterocutaneous fistula | Spontaneous erosion, or after drainage of an abscess or surgery | Discharge of bowel contents through the abdominal wall |

A useful rule: **perforation in a patient with a long history of colic, weight loss and fever, especially with a reactive HIV test, is tuberculous until proved otherwise**, even in a region where typhoid perforation is common. Typhoid perforations tend to be single, on the antimesenteric border of the terminal ileum and in a patient with a shorter febrile illness of one to three weeks, whereas tuberculous perforations are usually single but may be multiple, typically lie just proximal to a stricture, and are accompanied by thickened bowel, serosal tubercles and enlarged caseous nodes. Typhoid perforations can also be multiple, so the surrounding bowel and nodes, not the number of holes, are the better guide.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `No single test reliably diagnoses abdominal tuberculosis. The surgeon builds a case by combining clinical suspicion, laboratory features, imaging and, ideally, tissue. The aims are to confirm TB, to exclude the important mimics (especially cancer and Crohn disease), to detect drug resistance, to identify co-morbidity such as HIV and diabetes, and to assess fitness for anaesthesia and surgery.`,
      subsections: [
        {
          title: 'Blood tests and baseline work-up',
          content: `- **Full blood count**: normocytic or microcytic anaemia of chronic disease; lymphopenia; the white cell count is often normal.
- **ESR and C-reactive protein**: usually raised, non-specific, but useful to monitor response.
- **Serum albumin**: often low, a marker of chronicity and of operative risk.
- **Electrolytes, urea and creatinine**: important in vomiting patients and before starting drugs.
- **Liver function tests**: baseline before ATT, because isoniazid, rifampicin and pyrazinamide are hepatotoxic.
- **HIV test** with counselling for every patient, and **CD4 count** if positive.
- **Blood glucose or HbA1c**: diabetes is a risk factor and affects healing.
- **Hepatitis B surface antigen and hepatitis C antibody** where available, because viral hepatitis increases the risk of drug-induced liver injury.
- **Tuberculin skin test and interferon-gamma release assays** detect infection, not disease. In an endemic country a positive result adds little, and a negative result does not exclude TB, particularly in HIV or malnutrition. They have no role in confirming abdominal TB in an adult in Nigeria.
- **Serum CA-125** is frequently raised in tuberculous peritonitis and must not be taken as proof of ovarian cancer in a young woman with ascites.`,
        },
        {
          title: 'Imaging: chest film, ultrasound and barium',
          content: `**Chest radiograph**: always obtained. Evidence of active or healed pulmonary TB is found in only a minority of patients with abdominal TB, so a normal film never excludes the diagnosis. Sputum (or induced sputum, or gastric aspirate in children) should be sent for Xpert MTB/RIF if there are chest symptoms or signs.

**Plain abdominal radiograph**: dilated small bowel loops with fluid levels in obstruction, free gas under the diaphragm on an erect chest film in perforation, and calcified mesenteric nodes in healed disease.

**Ultrasound** is cheap, widely available and very useful:
- Ascites, which may be clear, or contain thin mobile septa and debris
- Thickened peritoneum and omentum
- Interloop fluid and matted bowel loops ("club sandwich" or "sliced bread" appearance)
- Thickened ileocaecal wall with a mass
- Enlarged mesenteric and retroperitoneal nodes, sometimes with hypoechoic necrotic centres
- Focal hypoechoic lesions in liver or spleen
- Guidance for diagnostic paracentesis or aspiration of nodes and abscesses

**Barium meal follow-through and barium enema** are less used where CT and colonoscopy are available, but still useful in resource-limited settings. Classical signs are listed in the next table.`,
        },
        {
          title: 'Classical radiological signs',
          content: `| Sign | Modality | Description |
|---|---|---|
| Pulled-up, contracted caecum | Barium | Caecum retracted out of the iliac fossa, shortened ascending colon |
| Obtuse ileocaecal angle | Barium | Loss of the normal acute angle between ileum and caecum |
| Fleischner (inverted umbrella) sign | Barium | Thickened, gaping ileocaecal valve with a narrowed terminal ileum |
| Stierlin sign | Barium | Rapid emptying of a narrowed, irritable terminal ileum with lack of barium retention |
| String sign | Barium | Persistent narrow stream of barium through a stenosed segment |
| Goose-neck deformity | Barium | Loss of ileocaecal angle with dilated terminal ileum hanging from a retracted caecum |
| Wall thickening of the caecum and terminal ileum | CT | Typically asymmetric, worst on the medial caecal wall and ileocaecal valve |
| Nodes with low-density necrotic centres and rim enhancement | CT | Strongly suggestive of TB rather than lymphoma |
| Smooth, uniform, enhancing peritoneal thickening with high-density ascites | CT | Favours TB over carcinomatosis, which gives nodular, irregular peritoneal thickening; the overlap is real, so biopsy still matters |
| Club sandwich or sliced bread sign | Ultrasound or CT | Parallel bowel loops separated by echogenic or thickened mesentery with interloop fluid |

**Contrast-enhanced CT of the abdomen and pelvis** is the most informative single imaging test. It shows bowel wall thickening, strictures with proximal dilatation, the character of the nodes, peritoneal and omental changes, ascites density, solid organ lesions and complications such as abscess and perforation. It also guides biopsy.`,
        },
        {
          title: 'Ascitic fluid analysis',
          content: `Diagnostic paracentesis (with ultrasound guidance if the fluid is loculated) is the first step in a patient with unexplained ascites. Send fluid for appearance, total protein, albumin (with a paired serum albumin), cell count and differential, glucose, adenosine deaminase, Gram stain and culture, Ziehl–Neelsen stain, mycobacterial culture, Xpert MTB/RIF, and cytology for malignant cells.

| Test | Typical finding in tuberculous peritonitis | Interpretation and pitfalls |
|---|---|---|
| Appearance | Straw-coloured, occasionally turbid or blood-stained | Chylous ascites can occur but is uncommon |
| Serum–ascites albumin gradient (SAAG) | Less than 11 g/L (1.1 g/dL) | Low gradient = exudative; may be high if the patient also has cirrhosis |
| Total protein | Usually more than 25 g/L | Exudate |
| White cell count | Raised, lymphocyte predominant | Early disease can be neutrophilic |
| Adenosine deaminase (ADA) | Raised; thresholds of about 36–40 U/L are commonly used | High sensitivity and specificity in meta-analyses; falsely low in cirrhosis and advanced HIV; can be raised in lymphoma and some malignancies |
| Ziehl–Neelsen smear | Usually negative | Very low yield because of low bacillary load |
| Mycobacterial culture | Positive in a minority | Takes weeks; yield improves with larger volumes; gives drug sensitivity |
| Xpert MTB/RIF | Often negative | Low sensitivity in ascitic fluid; a positive result confirms TB and reports rifampicin resistance, but a negative result does not exclude it |
| Cytology | No malignant cells | Essential to exclude carcinomatosis |

In a young patient from an endemic area with lymphocytic, low-SAAG ascites and a clearly raised ADA, and with negative cytology, many clinicians accept a presumptive diagnosis and start ATT. Where doubt remains, especially in older patients and women with possible ovarian cancer, laparoscopy with peritoneal biopsy is the definitive test.`,
        },
        {
          title: 'Endoscopy and tissue diagnosis',
          content: `**Colonoscopy with ileoscopy** is the investigation of choice for suspected ileocaecal and colonic tuberculosis. Typical findings are transverse or circumferential ulcers, a deformed and patulous ileocaecal valve, nodules, pseudopolyps and short strictures. Take multiple biopsies (at least eight to ten from ulcer edges and nodules) and send some fresh in saline for mycobacterial culture and Xpert MTB/RIF, and the rest in formalin for histology.

**Histology**: the hallmark is the granuloma. Features favouring TB over Crohn disease are large, confluent, numerous granulomas, caseation, granulomas in the submucosa and lymph nodes, ulcers lined by bands of epithelioid histiocytes, and demonstration of acid-fast bacilli. Caseation is strongly suggestive but is not always seen in endoscopic biopsies, and AFB are seen only in a minority of specimens.

**Upper GI endoscopy** for the rare gastroduodenal disease, which can cause gastric outlet obstruction.

**Image-guided fine-needle aspiration or core biopsy** of enlarged nodes, omental cake or solid organ lesions, under ultrasound or CT guidance, is valuable and avoids laparotomy.

**Diagnostic laparoscopy** is the most accurate test for peritoneal tuberculosis. The appearances are characteristic: multiple small, uniform, whitish-yellow tubercles over the parietal peritoneum, hyperaemic thickened peritoneum, ascites and fine "violin-string" adhesions. Biopsy of parietal peritoneum confirms the diagnosis histologically and provides tissue for culture. The visual appearances alone give a high diagnostic accuracy, but they can resemble carcinomatosis, so biopsy is always taken.`,
        },
      ],
    },
    {
      title: 'Differential Diagnosis',
      content: `Abdominal tuberculosis mimics many conditions, and each mimic carries a serious cost if mistaken: chemotherapy withheld from a cancer, immunosuppression given to a patient with TB, or an unnecessary laparotomy. The most important differentials are Crohn disease, caecal and colonic carcinoma, lymphoma and, for peritoneal disease, peritoneal carcinomatosis and ovarian cancer.`,
      subsections: [
        {
          title: 'Intestinal TB versus Crohn disease',
          content: `Crohn disease is less common in West Africa than in Europe or North America, but it is increasingly diagnosed in Nigeria. Treating Crohn disease with steroids or anti-TNF drugs in a patient who actually has TB can be fatal, so the distinction is critical.

| Feature | Intestinal tuberculosis | Crohn disease |
|---|---|---|
| History | Shorter; fever, night sweats; TB contact | Longer, relapsing; less fever |
| Perianal disease | Uncommon | Common (fistulas, abscesses, fissures) |
| Extraintestinal manifestations | Uncommon | Arthritis, uveitis, erythema nodosum more frequent |
| Ascites | Common | Rare |
| Chest X-ray | May show TB | Usually normal |
| Ulcers | Transverse or circumferential | Longitudinal, aphthous, cobblestoning |
| Segments involved | Fewer, often ileocaecal only | Skip lesions, often more than four segments |
| Ileocaecal valve | Patulous, deformed | Often stenosed or ulcerated |
| Rectal involvement | Rare | More frequent |
| CT nodes | Large, necrotic, rim enhancing | Small, homogeneous |
| CT mesentery | Ascites, peritoneal thickening | Comb sign (engorged vasa recta), fibrofatty proliferation |
| Granulomas | Large, confluent, caseating, many | Small, discrete, non-caseating, few |
| Response to ATT | Clinical improvement within weeks and mucosal healing by two months | No sustained response |

When the distinction cannot be made, a supervised trial of ATT, with reassessment of symptoms and repeat colonoscopy after about two months, is the accepted approach in endemic regions. Mucosal healing on ATT strongly supports TB.`,
        },
        {
          title: 'Other mimics of intestinal and nodal TB',
          content: `| Condition | Points in favour | Key test |
|---|---|---|
| Caecal or right colonic carcinoma | Older age, iron deficiency anaemia, shouldered or exophytic lesion, liver metastases | Colonoscopic biopsy; CT |
| Lymphoma | Bulky homogeneous nodes, splenomegaly, very long segment of thickened bowel with aneurysmal dilatation | Node or bowel biopsy with immunohistochemistry |
| Appendix mass or abscess | Short history, preceding classical appendicitis | Ultrasound or CT; resolves on antibiotics |
| Amoeboma | Dysentery, exposure, rapid response to metronidazole | Stool and serology; biopsy |
| Typhoid perforation | Short febrile illness, single antimesenteric ileal perforation | Operative findings; blood culture |
| Yersinia ileitis | Acute, self-limiting, young patient | Stool culture, serology |
| Actinomycosis | Woody mass, sinuses, sulphur granules | Histology and culture |
| Burkitt lymphoma (children) | Rapidly growing abdominal mass in a child | Biopsy |`,
        },
        {
          title: 'Peritoneal TB versus carcinomatosis',
          content: `| Feature | Tuberculous peritonitis | Peritoneal carcinomatosis or ovarian cancer |
|---|---|---|
| Age | Usually young | Usually older |
| Fever, night sweats | Common | Less common |
| CA-125 | Often raised | Raised |
| Ascitic ADA | Raised | Usually low (may be raised in some tumours) |
| Cytology | Negative | Often positive |
| CT peritoneum | Smooth, uniform thickening and enhancement | Nodular, irregular, thick |
| Omentum | Smudged or caked, with nodes | Caked, nodular |
| Laparoscopy | Uniform small tubercles, violin-string adhesions | Variable-sized nodules, primary tumour |

A young woman with ascites, a pelvic mass and a raised CA-125 must not have a radical cancer operation until the possibility of tuberculous peritonitis (often with tubo-ovarian tuberculosis) has been excluded by cytology, ADA and frozen-section or laparoscopic biopsy.`,
        },
      ],
    },
    {
      title: 'Medical Management: Antituberculous Therapy',
      content: `Antituberculous therapy is the treatment of abdominal tuberculosis. Even after surgery, the operation only deals with a complication; the disease is cured by drugs. Treatment should be started under the National Tuberculosis, Leprosy and Buruli Ulcer Control Programme (NTBLCP), which in Nigeria supplies first-line drugs free of charge, provides directly observed treatment support and records outcomes. Every patient must be notified and registered at a DOTS centre before discharge.`,
      subsections: [
        {
          title: 'The standard regimen',
          content: `For drug-susceptible abdominal tuberculosis, WHO recommends the same six-month regimen as for pulmonary disease: **two months of isoniazid, rifampicin, pyrazinamide and ethambutol (2HRZE), followed by four months of isoniazid and rifampicin (4HR)**. Randomised trials from India and a Cochrane review found no advantage of extending treatment to nine months for abdominal TB, provided the patient responds. Treatment may be extended at the clinician's discretion when the response is slow, but there is no evidence that strictures resolve faster with longer therapy.

The shorter four-month regimens that WHO recommended in 2022 do not apply to abdominal TB. The rifapentine–moxifloxacin regimen (2HPZM/2HPM) is for pulmonary TB in people aged 12 years and over, and the four-month 2HRZ(E)/2HR regimen for children is restricted to non-severe disease (peripheral or uncomplicated intrathoracic node disease, uncomplicated pleural effusion and limited pulmonary disease). Abdominal TB in a child is treated with the full six-month regimen.

| Drug | Daily dose (adults) | Common adverse effects |
|---|---|---|
| Isoniazid (H) | 5 mg/kg (range 4–6), maximum 300 mg orally | Hepatitis, peripheral neuropathy |
| Rifampicin (R) | 10 mg/kg (range 8–12), maximum 600 mg orally | Hepatitis, orange body fluids, drug interactions, thrombocytopenia |
| Pyrazinamide (Z) | 25 mg/kg (range 20–30) orally | Hepatitis, arthralgia, hyperuricaemia |
| Ethambutol (E) | 15 mg/kg (range 15–20) orally | Optic neuritis (dose-related), reduce in renal failure |

In Nigeria the drugs are given as **fixed-dose combination tablets** dosed by weight band, following the national programme's tables. Doses should be taken once daily on an empty stomach where possible.

**Pyridoxine** (vitamin B6), commonly 10–25 mg orally daily, is given to prevent isoniazid neuropathy in people at risk: HIV infection, pregnancy and breastfeeding, malnutrition, diabetes, alcohol dependence and chronic kidney disease. Many surgeons give it to all patients with abdominal TB because most are malnourished.`,
        },
        {
          title: 'Monitoring response and side effects',
          content: `- **Clinical response**: fever and night sweats settle within two to four weeks, appetite returns, and weight increases; colicky pain decreases. Weigh the patient at each visit and adjust doses as weight rises.
- **Laboratory response**: ESR and CRP fall; ascites resolves on ultrasound over weeks to months.
- **Endoscopic response**: ulcers heal by about two months; repeat colonoscopy is useful when the initial diagnosis was uncertain.
- **Hepatotoxicity**: ask about nausea, vomiting, abdominal pain and jaundice. If the ALT rises above five times the upper limit of normal without symptoms, or above three times with symptoms, or bilirubin rises with jaundice, stop the hepatotoxic drugs and reintroduce them sequentially once liver tests improve, according to national or WHO guidance. Rifampicin is usually reintroduced first, then isoniazid, with pyrazinamide last or omitted (which lengthens the course). If the patient is very ill with extensive TB, an interim non-hepatotoxic regimen, for example ethambutol with a fluoroquinolone, is agreed with the TB physician while the liver recovers.
- **Vision**: ask about blurred vision and colour vision change on ethambutol, especially in renal impairment.
- **Adherence**: the commonest reason for treatment failure. Use treatment supporters, counselling and DOTS.
- **Sputum or tissue cultures** if there is no response, to look for drug resistance.

If the patient fails to respond after four to eight weeks of adherent therapy, reconsider the diagnosis (Crohn disease, malignancy, lymphoma) and consider drug-resistant TB; obtain tissue for culture and drug-susceptibility testing.`,
        },
        {
          title: 'Paradoxical reactions and TB-IRIS',
          content: `Some patients worsen after initially improving on ATT: nodes enlarge, abscesses appear, ascites increases or obstruction develops. This is usually a **paradoxical reaction** caused by recovering immunity against dying bacilli, not drug failure. It is more frequent and more severe in people living with HIV who have started antiretroviral therapy (TB-IRIS).

Management principles:
- Exclude drug resistance, non-adherence and an alternative diagnosis.
- Continue ATT and, in HIV, continue ART unless the reaction is life-threatening.
- Drain abscesses (percutaneously where possible).
- Corticosteroids such as prednisolone may be used for moderate to severe IRIS under specialist guidance.
- Surgery is reserved for complications such as complete obstruction or perforation.`,
        },
        {
          title: 'HIV, drug resistance and steroids',
          content: `**HIV co-infection**: start ATT first, then antiretroviral therapy as soon as possible and within two weeks of starting ATT, whatever the CD4 count; this is the current WHO recommendation (2021), which replaced the older advice of up to eight weeks for patients with higher CD4 counts. The exception is TB meningitis, where ART is deferred. Follow the national HIV programme's guidance. Rifampicin interacts with many antiretrovirals (notably protease inhibitors and some integrase inhibitors), so regimens and doses must be adjusted by the HIV clinic. Give cotrimoxazole preventive therapy as per national guidance.

**Drug-resistant TB**: suspect it in patients previously treated, contacts of drug-resistant cases, and those who fail to respond. Any Xpert result showing rifampicin resistance must be referred to the programme's drug-resistant TB service, which uses all-oral regimens; the surgeon must not improvise second-line treatment.

**Corticosteroids**: adjunctive steroids have been studied in tuberculous peritonitis to reduce adhesions and obstruction, but the evidence is insufficient and they are not routinely recommended. They are not a substitute for treating complications.

**The patient who cannot swallow**: after laparotomy, or with obstruction, oral ATT may be impossible for some days. Restart oral drugs (crushed via nasogastric tube if necessary) as soon as gut function returns. Where a prolonged interruption is expected in a seriously ill patient, a parenteral regimen should be agreed with the TB physician; do not leave the patient untreated for long periods.`,
        },
      ],
    },
    {
      title: 'Indications for Surgery and Preoperative Preparation',
      content: `Surgery in abdominal tuberculosis has three broad purposes: to **treat a complication**, to **obtain a diagnosis** when less invasive methods have failed, and, rarely, to **relieve persistent symptoms** caused by fibrous strictures after a full course of ATT. Most patients with abdominal TB never need an operation, and the trend over the last few decades has been away from routine resection towards medical treatment, endoscopic dilatation and minimal, bowel-preserving surgery.`,
      subsections: [
        {
          title: 'Absolute and relative indications',
          content: `| Category | Indication | Urgency |
|---|---|---|
| Absolute | Perforation with peritonitis | Emergency |
| Absolute | Complete intestinal obstruction not settling on conservative treatment, or with signs of strangulation | Emergency or urgent |
| Absolute | Massive gastrointestinal haemorrhage not controlled by resuscitation and endoscopy or angiography | Emergency |
| Absolute | Intra-abdominal abscess not amenable to percutaneous drainage | Urgent |
| Relative | Recurrent subacute obstruction from fibrous strictures persisting after ATT, not suitable for endoscopic dilatation | Elective |
| Relative | Fistula (enterocutaneous, enteroenteric with malabsorption, enterovesical) | Elective after optimisation |
| Relative | Diagnostic uncertainty, especially an ileocaecal mass where carcinoma cannot be excluded | Elective |
| Relative | Obstructive jaundice from porta hepatis nodes not responding to ATT | Endoscopic stenting usually preferred |

**Subacute obstruction is not an indication for immediate surgery.** Many patients with "obstruction" from active inflammatory disease improve dramatically on ATT with nasogastric decompression, intravenous fluids and nutritional support, because oedema and inflammation subside. Surgery is indicated if the obstruction becomes complete, if strangulation is suspected, or if obstructive episodes continue after adequate ATT, when the stricture is fibrotic.`,
        },
        {
          title: 'Conservative management of obstruction',
          content: `1. Admit, keep nil by mouth, pass a nasogastric tube on free drainage with regular aspiration.
2. Give intravenous crystalloid to correct dehydration, and correct potassium and other electrolyte deficits.
3. Monitor fluid balance with a urinary catheter if the patient is shocked or oliguric.
4. Examine the abdomen at regular intervals, ideally by the same surgeon, for tenderness, peritonism, fever, tachycardia and rising white count, which indicate strangulation or perforation.
5. Start ATT once the diagnosis is reasonably established, via the nasogastric tube (spigotted for an hour after the dose) if necessary.
6. Plan nutritional support early: enteral when the obstruction settles, parenteral where available for prolonged intestinal failure.
7. Operate if there is no improvement within a reasonable period (commonly 48–72 hours in adhesive or stricturing obstruction), or at once if strangulation or perforation develops.`,
        },
        {
          title: 'Summary: presentation and first choice',
          content: `| Presentation | First choice | When to escalate |
|---|---|---|
| Wet peritoneal TB, ascites | Paracentesis, ADA, cytology; laparoscopic biopsy if in doubt; ATT | Rarely needs laparotomy |
| Subacute obstruction, active disease | Drip and suck, ATT, nutrition | Complete obstruction, strangulation, no settling |
| Persistent obstruction after full ATT | Balloon dilatation if short and reachable; else strictureplasty or limited resection | Multiple close strictures: segmental resection |
| Ileocaecal mass, TB proven, no cancer doubt | ATT; limited ileocaecal resection only if obstructing | Cancer not excluded: right hemicolectomy |
| Perforation, stable, limited soiling | Resection with primary anastomosis, distal stricture dealt with | Unstable or heavy soiling: stoma or damage control |
| Abscess | Percutaneous drainage plus ATT | Open drainage if this fails |
| Fistula | SNAP, ATT, nutrition | Delayed resection if it fails to close |
| Obstructive jaundice from nodes | ERCP and stent plus ATT | Surgical bypass rarely |`,
        },
        {
          title: 'Optimising the patient for operation',
          content: `Patients with abdominal tuberculosis are often wasted, anaemic, hypoalbuminaemic and immunosuppressed. They are high-risk surgical patients, with increased rates of anastomotic leak, wound dehiscence and fistula. Preparation includes:

- **Resuscitation**: fluids, electrolytes, blood transfusion if severely anaemic, antibiotics for sepsis.
- **HIV test and CD4 count**, and liaison with the HIV team.
- **Nutrition**: assess with weight, BMI, mid-upper arm circumference and albumin. For elective surgery in malnourished patients, a period of enteral (or parenteral) nutrition and two to four weeks of ATT improves outcome.
- **Start ATT before elective surgery** whenever TB is the likely diagnosis; tissue is obtained at surgery anyway.
- **Thromboprophylaxis** with mechanical methods and low molecular weight heparin when safe.
- **Stoma counselling and siting**: discuss the possibility of a stoma in every laparotomy for TB and mark the site preoperatively.
- **Consent** must cover the possibility of resection, stoma, the need for prolonged ATT and the risk of fistula.
- **Infection control**: if pulmonary TB is suspected or confirmed, take airborne precautions in theatre and on the ward; anaesthetists should use appropriate respiratory protection and filters on the breathing circuit.`,
        },
      ],
    },
    {
      title: 'Operative Principles and Techniques',
      content: `The guiding principle of surgery for abdominal tuberculosis is **conservatism**: do the least that safely deals with the complication, preserve bowel length, avoid extensive dissection in matted inflamed tissue, and obtain tissue for diagnosis. The disease that remains after the operation will heal with ATT.`,
      subsections: [
        {
          title: 'General conduct of the laparotomy',
          content: `- Use a midline incision, which allows access to the whole abdomen and can be extended.
- Enter the peritoneum with care: the parietal peritoneum may be thickened and adherent to bowel, and enterotomy at entry is a real risk. Enter at a fresh site above or below a previous scar.
- Aspirate ascites and send it for ADA, cytology, culture and Xpert.
- Inspect systematically: tubercles on peritoneum and serosa, omental thickening, nodes, ileocaecal mass, strictures (count and measure them), dilated loops, perforations, abscesses and solid organs.
- **Always take tissue**: a full-thickness biopsy of parietal peritoneum or omentum and an excised mesenteric lymph node, even when the diagnosis seems obvious. Send part fresh in sterile saline for mycobacterial culture and Xpert (never in formalin) and part in formalin for histology.
- Do not attempt to excise all diseased nodes or all tubercles. They will resolve with drugs, and extensive mesenteric dissection risks devascularising bowel.
- Avoid unnecessary adhesiolysis in areas not causing obstruction.`,
        },
        {
          title: 'Obstruction: strictures and adhesions',
          content: `**Short fibrous strictures**: **strictureplasty** preserves bowel. For a short stricture (up to about 10 cm, and most tuberculous strictures are far shorter), a Heineke–Mikulicz strictureplasty is performed: a longitudinal incision on the antimesenteric border across the stricture, extending 1–2 cm into healthy bowel on either side, closed transversely in one or two layers. For a longer stricture of about 10–20 cm, a Finney-type strictureplasty may be used, although in tuberculosis a limited resection is usually simpler at that length. Take a biopsy from the stricture edge. Strictureplasty is unsuitable where the bowel is acutely inflamed or perforated, where there is a phlegmonous mass or abscess, or when malignancy is suspected.

**Multiple strictures close together, or a long stricture**: a limited segmental resection with primary end-to-end anastomosis, often combined with strictureplasty for isolated strictures elsewhere, so that bowel length is preserved.

**Adhesive obstruction (plastic peritonitis)**: perform careful sharp adhesiolysis only to release the point of obstruction. Divide bands; avoid peeling densely matted loops apart. If the bowel is a "frozen" mass that cannot be separated safely, consider a bypass of the obstructed segment or a proximal stoma rather than risking multiple enterotomies.

**Abdominal cocoon**: excise the fibrous membrane carefully and release the encased bowel, without resection unless there is non-viable or perforated bowel.

**Ileocaecal mass with obstruction**: see the following subsection.

**Avoid routine bypass** (for example an ileotransverse anastomosis leaving the diseased segment in situ) as a definitive operation: it leaves a blind loop, risks bacterial overgrowth and does not remove the disease or the possibility of a missed carcinoma. It remains an option when resection is unsafe.`,
        },
        {
          title: 'The ileocaecal mass',
          content: `When an ileocaecal mass causes obstruction, or carcinoma cannot be excluded, resection is the treatment of choice.

- **Limited ileocaecal resection**: excision of the terminal ileum, caecum and a short cuff of ascending colon with ileocolic anastomosis, is adequate when the lesion is clearly tuberculous and there is no suspicion of malignancy.
- **Right hemicolectomy**: performed with oncological margins and lymphadenectomy when carcinoma cannot be excluded, particularly in older patients, those with an iron-deficient picture or a shouldered lesion, or when no preoperative histology is available.
- Take the resection margins through healthy bowel, as judged by inspection and palpation.
- Send the specimen for histology and part of a node fresh for culture.
- When the patient is unstable, contaminated or severely malnourished, consider resection with an end ileostomy and mucous fistula or a defunctioning stoma rather than a primary anastomosis.`,
        },
        {
          title: 'Perforation peritonitis',
          content: `Tuberculous perforation carries a high mortality because the patient is usually malnourished and septic and the bowel is diseased.

1. Resuscitate quickly with fluids, broad-spectrum antibiotics covering gut organisms (for example a third-generation cephalosporin plus metronidazole), urinary catheter and nasogastric tube; operate as soon as the patient is resuscitated.
2. At laparotomy, aspirate pus and contamination, send samples, and look for all perforations and for strictures distal to the perforation.
3. **Resection of the perforated segment with primary anastomosis** (in a stable patient with limited contamination) or **resection with exteriorisation as a stoma** (in an unstable or heavily contaminated patient) is preferred to simple closure. Simple closure of a perforation in diseased tuberculous bowel, especially with a distal stricture, has a high rate of leakage and faecal fistula.
4. If a stricture lies distal to the perforation, it must be dealt with at the same operation, because it will cause the repair to blow out.
5. Use **damage control** principles in physiologically deranged patients: control contamination with stapled or tied ends, temporary abdominal closure and return to theatre after resuscitation in intensive care.
6. Wash the peritoneal cavity thoroughly with warm saline.
7. Close the abdomen with a mass closure technique; consider leaving the skin open in heavy contamination.`,
        },
        {
          title: 'Haemorrhage, fistula and abscess',
          content: `**Haemorrhage**: resuscitate and localise the bleeding by colonoscopy, CT angiography or angiography where available. Most bleeding stops with ATT and supportive care. Persistent major bleeding needs resection of the bleeding segment, which may need on-table enteroscopy or colonoscopy to localise.

**Enterocutaneous fistula**: follow the SNAP principles: treat **S**epsis, optimise **N**utrition, care for the **A**natomy (skin protection, define the fistula tract with a fistulogram or CT) and **P**lan definitive surgery. Many tuberculous fistulas close spontaneously on ATT with good nutrition, provided there is no distal obstruction. Definitive surgery (resection of the fistula-bearing segment with anastomosis) is delayed until the patient is well nourished and the abdomen is soft, usually several months later.

**Abscesses**: ultrasound- or CT-guided percutaneous drainage is preferred, combined with ATT. Open drainage is needed if percutaneous drainage fails or the abscess is multiloculated or associated with perforation.`,
        },
        {
          title: 'Laparoscopy in abdominal TB',
          content: `Laparoscopy is used both for diagnosis and, in experienced hands, for therapeutic procedures such as adhesiolysis and ileocaecal resection.

- Use an **open (Hasson) technique** for the first port, away from scars and preferably where ultrasound shows free fluid, because dense adhesions make blind Veress needle entry dangerous.
- Drain ascites slowly and send samples.
- Inspect the four quadrants, pelvis, omentum and liver surface.
- Biopsy parietal peritoneum with scissors or biopsy forceps; send tissue for histology, culture and Xpert.
- If dense adhesions prevent a safe view, convert to a small open biopsy (mini-laparotomy) rather than persisting.
- Laparoscopy is often easier and safer in the wet type than in the fibrotic and dry types.

Where laparoscopy is unavailable, a **limited mini-laparotomy** under regional or general anaesthesia to obtain peritoneal and omental biopsy gives the same diagnostic tissue.`,
        },
        {
          title: 'Endoscopic options for strictures',
          content: `In units with therapeutic endoscopy, **endoscopic balloon dilatation** of short (generally less than 4–5 cm), accessible fibrotic strictures, such as those of the ileocaecal valve or colon, is an alternative to surgery once ATT has controlled active inflammation. Several sessions may be needed, and perforation is a recognised complication, so surgical backup must be available. Gastroduodenal strictures can also be dilated endoscopically. Obstructive jaundice from nodal compression is best managed by ERCP and stenting while ATT takes effect.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Complications',
      content: `The postoperative period is dangerous. Patients are malnourished, immunosuppressed and often septic, and they are recovering from operations on diseased bowel. Mortality after emergency surgery for tuberculous perforation remains high in many published series from endemic countries, and morbidity is common after any operation.`,
      subsections: [
        {
          title: 'Routine postoperative care',
          content: `- Restart or start ATT as soon as possible, by nasogastric tube if oral intake is not yet possible, and continue it for the full course.
- Early enteral feeding once there is evidence of gut function; parenteral nutrition where intestinal failure is expected and facilities allow.
- Watch for **refeeding syndrome** in severely malnourished patients: start feeds slowly and monitor phosphate, potassium and magnesium.
- Monitor liver function, because hepatotoxicity is more likely in the postoperative, septic, malnourished patient on multiple drugs.
- Thromboprophylaxis, chest physiotherapy, early mobilisation.
- Wound care and stoma care with early involvement of a stoma nurse.
- Communicate with the TB programme: register the patient, organise a treatment supporter and arrange follow-up before discharge.
- Review histology and culture results and act on them: a histological diagnosis of carcinoma or Crohn disease changes management completely, and a culture showing resistance needs referral.`,
        },
        {
          title: 'Complications and their management',
          content: `| Complication | Risk factors | Recognition | Management |
|---|---|---|---|
| Anastomotic leak | Malnutrition, sepsis, diseased margins, distal stricture | Fever, tachycardia, peritonism, feculent drain, CT collection | Resuscitate; re-laparotomy with exteriorisation (stoma) in most cases |
| Enterocutaneous fistula | Leak, enterotomy at adhesiolysis, simple closure of perforation | Bowel content from the wound or drain site | SNAP principles; ATT; nutrition; delayed definitive surgery |
| Surgical site infection | Contamination, malnutrition, HIV | Erythema, pus | Open the wound, drain, dress; consider delayed closure |
| Burst abdomen | Hypoalbuminaemia, infection, distension, coughing | Serosanguinous discharge then evisceration | Emergency closure or temporary abdominal closure |
| Residual or recurrent obstruction | Missed strictures, new adhesions, paradoxical reaction | Colic and vomiting after surgery | Conservative first; reoperation if needed |
| Short bowel syndrome | Multiple or extensive resections | High stoma output, malnutrition | Fluid and electrolyte replacement, nutritional support, avoid further resection |
| Drug-induced liver injury | Age, alcohol, HIV, malnutrition, hepatitis B or C | Jaundice, vomiting, raised ALT | Stop drugs, reintroduce sequentially under guidance |
| Paradoxical reaction or IRIS | HIV, starting ART | Fever, enlarging nodes, abscess | Continue ATT and ART; drain; steroids if severe |

A leak or fistula after surgery for TB should prompt three questions: was there a distal stricture that was missed, is the patient taking ATT, and is the patient being adequately fed?`,
        },
        {
          title: 'Prognosis',
          content: `With early diagnosis and a full course of ATT, most patients with abdominal tuberculosis are cured. Symptoms settle within weeks, ascites resolves and ulcers heal. The prognosis is worse in patients diagnosed late, those requiring emergency surgery (particularly for perforation), people with advanced HIV disease, the elderly, those with cirrhosis or renal failure, and patients with drug-resistant disease or poor adherence. Fibrous strictures may persist after cure and cause late obstruction, which is why follow-up should extend beyond the end of drug treatment.`,
        },
      ],
    },
    {
      title: 'Uncommon Sites of Abdominal Tuberculosis',
      content: `Although the ileocaecal region and peritoneum dominate, tuberculosis can affect any part of the abdomen. These forms are frequently mistaken for malignancy and are usually diagnosed by biopsy.`,
      subsections: [
        {
          title: 'Upper GI, colon and anorectum',
          content: `- **Oesophagus**: rare, usually by extension from mediastinal nodes; dysphagia, ulceration, tracheo-oesophageal fistula; mimics carcinoma.
- **Stomach and duodenum**: rare; ulcers resistant to proton pump inhibitors, or **gastric outlet obstruction** from hypertrophic disease or compressing nodes. Biopsy at endoscopy; treat with ATT; endoscopic dilatation or gastrojejunostomy for persistent obstruction.
- **Jejunum and ileum away from the ileocaecal region**: ulcers and strictures, often multiple.
- **Colon (segmental colonic TB)**: ulcers, strictures, or a mass mimicking carcinoma; can cause bleeding.
- **Rectum and anus**: rare; anal fistulas, ulcers and abscesses that do not heal, often multiple and recurrent. Biopsy any atypical anal fistula in an endemic area, and test for HIV. Treatment is ATT combined with standard fistula surgery or seton drainage.
- **Appendix**: tuberculous appendicitis is usually found unexpectedly on histology after appendicectomy; the patient should then be assessed for other TB and treated.`,
        },
        {
          title: 'Solid organs and lymph nodes',
          content: `- **Liver**: miliary micronodules (common in disseminated TB), or larger tuberculomas and tuberculous liver abscesses mimicking metastases or pyogenic abscess. Diagnosis by image-guided aspiration or biopsy. ATT, with drainage of large abscesses.
- **Spleen**: multiple hypoechoic micro-abscesses, especially in HIV; splenectomy is rarely needed.
- **Pancreas and peripancreatic nodes**: a pancreatic head mass or cystic lesion with obstructive jaundice, closely mimicking carcinoma; endoscopic ultrasound-guided aspiration avoids a Whipple procedure for a benign, curable disease.
- **Mesenteric and retroperitoneal nodes**: matted, necrotic, rim-enhancing nodes on CT; may calcify. Can cause obstruction, jaundice or abscesses.
- **Genitourinary association**: female genital TB (salpingitis) frequently coexists with peritoneal TB and causes infertility; renal tuberculosis and psoas abscess may coexist.`,
        },
      ],
    },
    {
      title: 'Special Patient Groups',
      content: `The principles of diagnosis and treatment are the same in all patients, but the presentation, choice of tests and drug management differ in several important groups.`,
      subsections: [
        {
          title: 'Children',
          content: `- Abdominal TB in children often presents with **mesenteric lymphadenopathy**, peritoneal disease, failure to thrive, chronic abdominal pain, abdominal distension or a mass. Ask about a household adult with chronic cough and about unboiled milk.
- Intussusception, Burkitt lymphoma and other abdominal masses are in the differential diagnosis.
- Children are less often bacteriologically confirmed; gastric aspirate or stool Xpert, ultrasound and histology from any surgical specimen help. Stool Xpert is recommended by WHO for children with signs of pulmonary TB.
- Children receive the same drugs in weight-based doses using paediatric dispersible fixed-dose combinations; the WHO paediatric doses are slightly higher per kilogram than adult doses (for example isoniazid 10 mg/kg, rifampicin 15 mg/kg, pyrazinamide 35 mg/kg and ethambutol 20 mg/kg daily).
- Surgical principles are the same: conservative, bowel-preserving, with tissue for diagnosis; involve the paediatric surgeon and paediatrician.
- Screen household contacts and trace the adult source case.`,
        },
        {
          title: 'Pregnancy and breastfeeding',
          content: `- Tuberculosis in pregnancy is associated with worse maternal and perinatal outcomes, so treatment must not be delayed.
- The first-line drugs isoniazid, rifampicin, pyrazinamide and ethambutol are considered safe in pregnancy and breastfeeding and are recommended by WHO. **Streptomycin and other aminoglycosides are avoided** because of fetal ototoxicity.
- Give pyridoxine supplementation.
- Peritoneal TB can mimic ovarian cancer, ectopic pregnancy or tubo-ovarian abscess, and genital TB may have caused previous infertility.
- If surgery is needed, involve obstetricians and anaesthetists early, manage obstruction or perforation as in the non-pregnant patient, avoid uterine manipulation and monitor the fetus.
- After delivery, the newborn of a mother with active TB should be assessed and given preventive therapy and BCG according to national guidelines.`,
        },
        {
          title: 'The elderly',
          content: `- Presentation is often atypical, with fewer constitutional symptoms; malignancy is a more likely alternative diagnosis, so tissue confirmation is more important.
- Right hemicolectomy rather than limited resection is usually advisable for an ileocaecal mass without preoperative histology.
- The risk of drug-induced hepatotoxicity is higher; monitor liver function closely.
- Renal impairment requires adjustment of ethambutol and pyrazinamide dosing frequency.
- Co-morbidity raises operative risk, so prefer percutaneous and endoscopic procedures where possible.`,
        },
        {
          title: 'HIV, renal disease and cirrhosis',
          content: `- **People living with HIV**: higher rates of disseminated and nodal disease, more AFB in specimens, fewer well-formed granulomas, more paradoxical reactions. Test every patient, start ART promptly and manage drug interactions.
- **Chronic kidney disease and peritoneal dialysis**: tuberculous peritonitis is a recognised cause of culture-negative peritonitis in patients on peritoneal dialysis; dose ethambutol and pyrazinamide three times weekly in advanced renal failure as per guidelines.
- **Cirrhosis**: ascites from portal hypertension may coexist with tuberculous peritonitis. The SAAG may then be high and ADA falsely low, so laparoscopy or peritoneal biopsy may be needed. Liver function must be monitored closely, and regimens with fewer hepatotoxic drugs may be required in decompensated disease under specialist advice.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `In many Nigerian hospitals, CT, colonoscopy, laparoscopy and mycobacterial culture are unavailable, expensive or delayed. Surgeons must still make sound decisions. The following practical approach is consistent with the principles above.`,
      subsections: [
        {
          title: 'A pragmatic diagnostic pathway',
          content: `1. Take a careful history for chronic symptoms, TB contact and HIV risk, and examine the whole patient for extra-abdominal TB.
2. Do a full blood count, ESR, HIV test, liver and renal function, glucose, chest radiograph and sputum Xpert where there are chest symptoms.
3. Use ultrasound for ascites, nodes, matted bowel and ileocaecal thickening.
4. Tap ascites: protein, albumin for SAAG, cell count and differential, cytology and, where possible, ADA and Xpert.
5. Aspirate an accessible node or lesion under ultrasound guidance for cytology and Xpert.
6. If the diagnosis remains uncertain in a stable patient, consider laparoscopy or mini-laparotomy with peritoneal biopsy rather than prolonged empirical treatment.
7. If tissue cannot be obtained and the clinical picture is strongly suggestive (young patient, constitutional symptoms, lymphocytic exudative ascites, typical ultrasound), an empirical trial of ATT with close review at two to four and eight weeks is acceptable; failure to respond must prompt referral for tissue diagnosis.
8. Every operation is a diagnostic opportunity: always biopsy peritoneum and nodes and send tissue correctly.`,
        },
        {
          title: 'Practical tips for the district surgeon',
          content: `- Keep sterile saline containers in theatre for culture specimens so that all tissue does not go into formalin by default.
- Coordinate with the local DOTS centre so that ATT started in hospital continues without interruption after discharge.
- Use enteral nutrition creatively: locally prepared, blenderised high-protein feeds via nasogastric tube are better than prolonged starvation.
- In perforation with heavy contamination and limited intensive care, a stoma is safer than a primary anastomosis.
- Refer early to a tertiary centre for complex fistulas, short bowel or drug-resistant TB.
- Counsel patients and families about the length of treatment, the importance of adherence, and the fact that TB is curable.
- Remember infection prevention: screen contacts, protect staff where pulmonary TB coexists, and ensure that healthcare workers with symptoms are themselves tested.`,
        },
        {
          title: 'Public health responsibilities',
          content: `Abdominal tuberculosis is a notifiable disease. The surgeon's responsibilities include notification to the TB programme, ensuring the patient is linked to treatment and HIV care, and arranging screening of household contacts, particularly children under five and people living with HIV, who are eligible for TB preventive treatment once active disease is excluded. Recording treatment outcomes (cured, treatment completed, failed, died, lost to follow-up) contributes to national surveillance and improves care for future patients.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Abdominal tuberculosis can involve the gut, peritoneum, lymph nodes and solid organs; the ileocaecal region and the peritoneum are the commonest sites.',
    'Infection reaches the abdomen by swallowed sputum, haematogenous spread, ingestion of M. bovis in unboiled milk, and lymphatic or contiguous spread; a normal chest film does not exclude it.',
    'Transverse ulcers follow the circumferential lymphatics and heal as short annular strictures, which cause the commonest surgical complication: subacute and acute small bowel obstruction.',
    'Intestinal TB is ulcerative, hypertrophic, ulcerohypertrophic or fibrous stricturing; peritoneal TB is wet (ascitic), fibrotic fixed or dry (plastic).',
    'Tuberculous ascites is a low-SAAG, high-protein, lymphocytic exudate with raised ADA; smear and Xpert are often negative and cannot exclude TB.',
    'Laparoscopy with peritoneal biopsy is the most accurate test for peritoneal TB, and colonoscopy with multiple biopsies is the test of choice for ileocaecal disease.',
    'Crohn disease, caecal carcinoma, lymphoma and peritoneal carcinomatosis are the critical mimics; a raised CA-125 does not distinguish ovarian cancer from tuberculous peritonitis.',
    'Six months of 2HRZE/4HR cures most drug-susceptible abdominal TB; longer treatment confers no proven advantage for abdominal disease.',
    'Most subacute obstruction from active TB settles with ATT and decompression; operate for complete obstruction, strangulation, perforation, uncontrolled bleeding, undrainable abscess or persistent fibrotic strictures.',
    'Surgery must be conservative: strictureplasty or limited resection, resection rather than simple closure for perforation, and a stoma when the patient is unstable or contaminated.',
    'Every operation must provide tissue: part fresh in saline for culture and Xpert, part in formalin for histology.',
    'Every patient needs an HIV test, notification to the TB programme and continued ATT after surgery.',
  ],

  examTips: [
    'In a long case or viva on an ileocaecal mass, always list tuberculosis, carcinoma, Crohn disease, lymphoma, appendix mass and amoeboma, and say how you would distinguish them.',
    'Know the classical barium signs (pulled-up caecum, obtuse ileocaecal angle, Fleischner and Stierlin signs, string sign) and the CT sign of necrotic rim-enhancing nodes; examiners like eponymous signs.',
    'When asked about ascitic fluid, quote SAAG less than 11 g/L, lymphocytic exudate and raised ADA, and add that smear, culture and Xpert have low sensitivity.',
    'State clearly that abdominal TB is a medical disease with surgical complications, and list the absolute indications for surgery before the relative ones.',
    'For perforation, say resection (with anastomosis or stoma) is preferred over simple closure, and that a distal stricture must be dealt with at the same operation.',
    'Mention that specimens for culture must be sent fresh in saline, not in formalin; this distinguishes a candidate who has actually managed these patients.',
    'Know the standard adult doses of the four first-line drugs in mg/kg and the side effect of each, and mention pyridoxine.',
  ],

  clinicalPearls: [
    'A young patient with weeks of evening fever, weight loss and recurrent colicky pain that settles spontaneously has stricturing intestinal TB until proved otherwise.',
    'Thickened bowel, a stricture distal to the hole, serosal tubercles and caseous nodes at laparotomy for "typhoid perforation" point to tuberculosis; biopsy the peritoneum and a node before closing.',
    'A rising CA-125 and pelvic mass in a young woman with ascites may be tuberculous peritonitis with tubo-ovarian TB; get a peritoneal biopsy before a radical cancer operation.',
    'Low ADA does not exclude TB in cirrhosis or advanced HIV, and a high SAAG does not exclude it when cirrhosis coexists.',
    'If a patient worsens after initially improving on ATT, especially after starting ART, think of a paradoxical reaction before diagnosing treatment failure.',
    'Never start steroids or anti-TNF therapy for presumed Crohn disease in an endemic setting without first excluding intestinal TB.',
    'When the abdomen is a frozen mass of adherent loops, stop dissecting; a bypass or proximal stoma is safer than multiple enterotomies.',
    'An atypical, recurrent anal fistula in an HIV-positive patient should be biopsied and sent for TB culture.',
  ],

  commonMistakes: [
    'Excluding abdominal TB because the chest radiograph is normal or the Mantoux test is negative.',
    'Sending all operative tissue in formalin, so that culture, Xpert and drug-susceptibility testing become impossible.',
    'Rushing to laparotomy for subacute obstruction that would have settled with ATT, nasogastric decompression and nutrition.',
    'Simple closure of a tuberculous perforation without dealing with the distal stricture, leading to leak and faecal fistula.',
    'Performing extensive adhesiolysis or lymph node dissection in an inflamed TB abdomen, causing enterotomies and devascularisation.',
    'Forgetting to restart ATT after surgery, or failing to register the patient with the TB programme, so treatment is interrupted at discharge.',
    'Labelling a patient as having ovarian cancer or Crohn disease without tissue, and missing a curable infection.',
    'Not testing for HIV, and so missing the need for ART and the risk of IRIS and drug interactions.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on the small and large intestines and on the peritoneum.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `World Health Organization. WHO consolidated guidelines on tuberculosis. Module 4: treatment. Drug-susceptible tuberculosis treatment. Geneva: WHO; 2022.`,
    `World Health Organization. Global Tuberculosis Report. Geneva: WHO; published annually.`,
    `World Health Organization. Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring: recommendations for a public health approach. Geneva: WHO; 2021.`,
    `Federal Ministry of Health, Nigeria. National Tuberculosis, Leprosy and Buruli Ulcer Management and Control Guidelines. Abuja: National Tuberculosis, Leprosy and Buruli Ulcer Control Programme.`,
    `Bhansali SK. Abdominal tuberculosis: experiences with 300 cases. Am J Gastroenterol. 1977;67(4):324–337.`,
    `Sanai FM, Bzeizi KI. Systematic review: tuberculous peritonitis, presenting features, diagnostic strategies and treatment. Aliment Pharmacol Ther. 2005;22(8):685–700.`,
    `Riquelme A, Calvo M, Salech F, et al. Value of adenosine deaminase (ADA) in ascitic fluid for the diagnosis of tuberculous peritonitis: a meta-analysis. J Clin Gastroenterol. 2006;40(8):705–710.`,
    `Makharia GK, Srivastava S, Das P, et al. Clinical, endoscopic, and histological differentiations between Crohn's disease and intestinal tuberculosis. Am J Gastroenterol. 2010;105(3):642–651.`,
    `Makharia GK, Ghoshal UC, Ramakrishna BS, et al. Intermittent directly observed therapy for abdominal tuberculosis: a multicenter randomized controlled trial comparing 6 months versus 9 months of therapy. Clin Infect Dis. 2015;61(5):750–757.`,
    `Jullien S, Jain S, Ryan H, Ahuja V. Six-month therapy for abdominal tuberculosis. Cochrane Database Syst Rev. 2016;11:CD012163.`,
    `Debi U, Ravisankar V, Prasad KK, Sinha SK, Sharma AK. Abdominal tuberculosis of the gastrointestinal tract: revisited. World J Gastroenterol. 2014;20(40):14831–14840.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 26-year-old woman has had four months of evening fevers, night sweats, weight loss and recurrent episodes of colicky central abdominal pain with vomiting that settle after a day or two. Her chest radiograph is normal. Which pathological process best explains her recurrent obstructive episodes?`,
      options: [
        `Longitudinal fissuring ulcers with skip lesions`,
        `Short annular strictures formed by healing of transverse ulcers`,
        `Intussusception of a pedunculated ileal lymphoma`,
        `Volvulus around a congenital band`,
        `Mesenteric ischaemia from arteritis`,
      ],
      correctAnswer: 1,
      explanation: `Constitutional symptoms with recurrent self-limiting subacute obstruction in a young adult in an endemic area suggest intestinal tuberculosis. Tuberculous ulcers follow the circumferential lymphatics, so they are transverse, and they heal by fibrosis into short annular strictures. Longitudinal ulcers with skip lesions are typical of Crohn disease. Lymphoma can cause intussusception but rarely with this pattern. A congenital band or arteritis would not explain months of fever and night sweats, and a normal chest film does not exclude abdominal TB.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man has lymphocytic ascites. Results: serum albumin 30 g/L, ascitic albumin 22 g/L, ascitic total protein 45 g/L, adenosine deaminase 68 U/L, Ziehl–Neelsen smear negative, Xpert MTB/RIF negative, cytology negative. What is the most appropriate interpretation?`,
      options: [
        `Portal hypertensive ascites; TB is excluded by the negative Xpert`,
        `Malignant ascites; repeat cytology before any treatment`,
        `Nephrotic ascites; check urinary protein`,
        `Tuberculous peritonitis is likely; negative smear and Xpert do not exclude it`,
        `Spontaneous bacterial peritonitis; start cefotaxime`,
      ],
      correctAnswer: 3,
      explanation: `The SAAG is 8 g/L (30 minus 22), less than 11, indicating an exudate; with high protein, lymphocytes and a raised ADA above the usual 36–40 U/L threshold, tuberculous peritonitis is likely. Smear and Xpert have low sensitivity in ascitic fluid, so negatives do not exclude TB. Portal hypertension gives a high SAAG. Malignant ascites is possible but cytology was negative and ADA is strongly raised. Nephrotic ascites is a transudate, and SBP is neutrophilic.`,
    },
    {
      id: 'q3',
      question: `At laparotomy for small bowel obstruction in a 35-year-old man, you find three short fibrous strictures 40 cm apart in the mid ileum, each about 2 cm long, with dilated bowel proximally. The bowel between them looks healthy and there is no perforation. What is the most appropriate procedure?`,
      options: [
        `Heineke–Mikulicz strictureplasty of each stricture with biopsy`,
        `Resection of the entire segment containing all three strictures`,
        `Ileotransverse bypass leaving the strictures in situ`,
        `Simple adhesiolysis and closure`,
        `Right hemicolectomy`,
      ],
      correctAnswer: 0,
      explanation: `Short, widely separated fibrous strictures in otherwise healthy bowel are ideal for strictureplasty, which relieves obstruction and preserves bowel length; a biopsy is taken from the stricture edge. Resecting the whole segment would remove about 80 cm of mostly healthy ileum unnecessarily. A bypass creates a blind loop and leaves disease. Adhesiolysis does not treat intrinsic strictures. Right hemicolectomy addresses the ileocaecal region, which is not the site of disease here.`,
    },
    {
      id: 'q4',
      question: `A 40-year-old HIV-positive man with a CD4 count of 60 cells/mm³ is diagnosed with abdominal tuberculosis with necrotic mesenteric nodes. He is not on antiretroviral therapy. When should ART ideally be started?`,
      options: [
        `At the same time as ATT, on the first day`,
        `Only after ATT is completed at six months`,
        `After the two-month intensive phase`,
        `Never, because the drug interactions are too dangerous`,
        `As soon as possible, generally within two weeks of starting ATT`,
      ],
      correctAnswer: 4,
      explanation: `Current WHO guidance (2021) is to start ATT first and then ART as soon as possible, within two weeks, for all people living with HIV whatever the CD4 count (TB meningitis excepted); early ART reduces mortality, most of all at low CD4 counts. Waiting until the end of the intensive phase or the whole course increases deaths from HIV. Starting both on the same day increases pill burden and makes adverse effects difficult to attribute. Drug interactions are managed by adjusting the antiretroviral regimen, not by withholding ART.`,
    },
    {
      id: 'q5',
      question: `A 24-year-old woman presents with ascites, a pelvic mass on ultrasound and a CA-125 of 340 U/mL. She has had fevers and night sweats for three months. Ascitic cytology is negative. A gynaecologist proposes total abdominal hysterectomy, bilateral salpingo-oophorectomy and omentectomy. What should be done next?`,
      options: [
        `Proceed with the radical operation as planned`,
        `Start platinum chemotherapy and reassess`,
        `Diagnostic laparoscopy with peritoneal biopsy for histology and culture`,
        `Repeat CA-125 in three months`,
        `Start ATT and avoid any biopsy`,
      ],
      correctAnswer: 2,
      explanation: `Tuberculous peritonitis, often with tubo-ovarian TB, mimics ovarian cancer and frequently raises CA-125. Constitutional symptoms in a young woman with negative cytology demand tissue diagnosis before a radical, fertility-destroying operation. Laparoscopic peritoneal biopsy with histology and culture is the most accurate test. Chemotherapy without tissue is wrong. Waiting three months delays treatment of either disease. Starting ATT without any attempt at tissue risks missing a cancer when biopsy is readily achievable.`,
    },
    {
      id: 'q6',
      question: `A 32-year-old man is taken to theatre with generalised peritonitis. He has had a four-month illness with weight loss. You find a 5 mm perforation in a thickened segment of ileum, with a tight stricture 15 cm distal to it, multiple serosal tubercles and moderate contamination. He is stable after resuscitation. What is the best operation?`,
      options: [
        `Resection of the segment including the perforation and stricture, with primary anastomosis`,
        `Simple two-layer closure of the perforation`,
        `Omental patch over the perforation`,
        `Closure of the perforation and strictureplasty of the distal stricture`,
        `Peritoneal lavage and drainage only`,
      ],
      correctAnswer: 0,
      explanation: `Tuberculous perforation in diseased bowel with a distal stricture is best treated by resecting the segment containing both lesions; in a stable patient with moderate contamination a primary anastomosis is acceptable. Simple closure or an omental patch in diseased bowel leaks, especially with a distal stricture raising intraluminal pressure. Closure plus strictureplasty leaves two suture lines in inflamed bowel close together. Lavage and drainage alone leave the perforation open and will result in a faecal fistula.`,
    },
    {
      id: 'q7',
      question: `A 29-year-old woman with suspected intestinal TB is admitted with colicky pain, distension and vomiting. Abdominal films show dilated small bowel with fluid levels and some gas in the colon. She is afebrile, the abdomen is soft without peritonism and lactate is normal. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and resection of the ileocaecal region`,
        `Urgent colonoscopic dilatation of the ileocaecal valve`,
        `Oral laxatives and discharge with ATT`,
        `Nasogastric decompression, intravenous fluids, ATT and close observation`,
        `Intravenous dexamethasone to reduce bowel wall oedema`,
      ],
      correctAnswer: 3,
      explanation: `This is subacute obstruction without signs of strangulation. Most such patients with active inflammatory TB settle with nasogastric decompression, fluids, electrolyte correction and ATT, which reduces inflammation. Immediate laparotomy is reserved for complete obstruction, strangulation or perforation. Endoscopic dilatation is for fibrotic strictures after inflammation has been controlled, not during acute obstruction. Laxatives and discharge are unsafe. Steroids are not a routine treatment for TB obstruction.`,
    },
    {
      id: 'q8',
      question: `At laparotomy for suspected abdominal TB, the house officer prepares to put the excised mesenteric lymph node and peritoneal biopsy into a single formalin pot. What should you instruct?`,
      options: [
        `Formalin is correct for all tests including culture`,
        `Divide the tissue: part fresh in sterile saline for culture and Xpert, part in formalin for histology`,
        `Send the whole specimen dry in a plain container for histology only`,
        `Freeze the specimens and send them next week`,
        `Discard the node, because nodes are never diagnostic`,
      ],
      correctAnswer: 1,
      explanation: `Formalin kills mycobacteria and degrades DNA, so culture and drug-susceptibility testing become impossible. Tissue should be divided: a portion fresh in sterile saline for mycobacterial culture and Xpert MTB/RIF, and a portion in formalin for histology. A dry container lets the tissue desiccate and is not suitable for histology. Delayed frozen dispatch is not standard practice in our setting. Mesenteric nodes often provide the diagnosis, showing caseating granulomas, and form part of the Paustian–Logan criteria.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old woman is started on 2HRZE. Three weeks later she has nausea, vomiting and mild jaundice. ALT is six times the upper limit of normal. What is the most appropriate action?`,
      options: [
        `Continue all drugs and repeat liver tests in a month`,
        `Stop ethambutol only`,
        `Double the dose of pyridoxine`,
        `Switch to isoniazid monotherapy`,
        `Stop the potentially hepatotoxic drugs and reintroduce them sequentially once liver function improves`,
      ],
      correctAnswer: 4,
      explanation: `Symptomatic hepatitis with jaundice and an ALT above three times normal indicates drug-induced liver injury, and isoniazid, rifampicin and pyrazinamide should be stopped. Once liver tests improve, drugs are reintroduced one at a time with monitoring, according to national or WHO guidance. Continuing all drugs risks fulminant hepatic failure. Ethambutol is not hepatotoxic. Pyridoxine prevents neuropathy, not hepatitis. Isoniazid monotherapy is both hepatotoxic and inadequate treatment, encouraging resistance.`,
    },
    {
      id: 'q10',
      question: `A 34-year-old man with chronic diarrhoea and weight loss undergoes colonoscopy. Which finding would most favour intestinal tuberculosis over Crohn disease?`,
      options: [
        `Longitudinal ulcers with cobblestoning`,
        `Perianal fistulas and skin tags`,
        `Transverse ulcers with a patulous, deformed ileocaecal valve`,
        `Rectal involvement with skip lesions in more than four segments`,
        `Aphthous ulcers in the sigmoid colon`,
      ],
      correctAnswer: 2,
      explanation: `Transverse or circumferential ulcers and a patulous, deformed ileocaecal valve with involvement of few segments are characteristic of intestinal TB. Longitudinal ulcers, cobblestoning, aphthous ulcers, perianal disease, rectal involvement and skip lesions across many segments favour Crohn disease. The distinction is crucial because treating TB with steroids or biologics for presumed Crohn disease can be fatal, and biopsies should be sent for both histology and culture.`,
    },
    {
      id: 'q11',
      question: `A 38-year-old man has a three-month history of weight loss and a right iliac fossa mass. Contrast CT shows thickening of the caecum and terminal ileum. Which additional CT feature most strongly suggests tuberculosis rather than lymphoma?`,
      options: [
        `Large homogeneous nodes encasing the mesenteric vessels`,
        `Aneurysmal dilatation of a long bowel segment`,
        `Splenomegaly with diffuse homogeneous enlargement`,
        `Mesenteric nodes with low-density centres and peripheral rim enhancement`,
        `Comb sign from engorged vasa recta`,
      ],
      correctAnswer: 3,
      explanation: `Necrotic nodes with low-density centres and rim enhancement are the CT hallmark of tuberculous lymphadenitis. Lymphoma typically produces bulky, homogeneous nodes that encase vessels, aneurysmal dilatation of a long thickened bowel segment and splenomegaly. The comb sign reflects active Crohn disease. Necrotic nodes can occasionally occur in treated lymphoma or metastases, so biopsy is still needed, but among these options rim-enhancing necrotic nodes favour TB most strongly.`,
    },
    {
      id: 'q12',
      question: `A 52-year-old man presents with anaemia, weight loss and a hard right iliac fossa mass. Colonoscopy is unavailable and no tissue has been obtained. At elective laparotomy you find a thickened, contracted ileocaecal mass with enlarged nodes. What is the most appropriate operation?`,
      options: [
        `Right hemicolectomy with oncological lymphadenectomy`,
        `Biopsy of a node only and closure`,
        `Ileotransverse bypass leaving the mass`,
        `Limited ileocaecal resection with minimal mesentery`,
        `Strictureplasty of the ileocaecal valve`,
      ],
      correctAnswer: 0,
      explanation: `In an older patient with anaemia and an ileocaecal mass without preoperative histology, carcinoma cannot be excluded, so a right hemicolectomy with oncological margins and lymphadenectomy is advisable. A limited resection would be adequate for proven TB but would be an inadequate cancer operation. Node biopsy alone leaves an obstructing mass. A bypass leaves a blind loop and possible cancer in situ. Strictureplasty is unsuitable for a mass where malignancy is possible.`,
    },
    {
      id: 'q13',
      question: `A 27-year-old woman with abdominal TB and HIV started ATT four weeks ago and improved. Two weeks after starting antiretroviral therapy she develops fever, increasing abdominal pain and enlarged mesenteric nodes with a new small abscess on ultrasound. She is adherent. What is the most likely explanation?`,
      options: [
        `Rifampicin-resistant tuberculosis`,
        `Hepatotoxicity from isoniazid`,
        `TB immune reconstitution inflammatory syndrome`,
        `New lymphoma unrelated to TB`,
        `Failure of absorption of ATT`,
      ],
      correctAnswer: 2,
      explanation: `Worsening of tuberculous lesions after initial improvement, shortly after starting ART, in an adherent patient is typical of TB-IRIS, a paradoxical reaction due to recovering immunity. Management is to continue ATT and ART, drain the abscess and consider steroids if severe. Drug resistance would more usually cause a failure to improve from the start, though it should be excluded. Hepatotoxicity causes jaundice, not enlarging nodes. Lymphoma and malabsorption are less likely given the timing.`,
    },
    {
      id: 'q14',
      question: `Which radiological sign on barium follow-through describes a thickened, gaping ileocaecal valve with a narrowed terminal ileum in intestinal tuberculosis?`,
      options: [
        `Stierlin sign`,
        `String sign`,
        `Comb sign`,
        `Target sign`,
        `Fleischner (inverted umbrella) sign`,
      ],
      correctAnswer: 4,
      explanation: `The Fleischner or inverted umbrella sign describes a thickened, gaping ileocaecal valve with a narrowed terminal ileum, characteristic of ileocaecal TB. The Stierlin sign is rapid emptying of a narrowed, irritable terminal ileum. The string sign is a persistent thin stream of barium through a stenosed segment, seen in both TB and Crohn disease. The comb sign is a CT sign of engorged vasa recta in Crohn disease. The target sign describes bowel wall layering or intussusception.`,
    },
    {
      id: 'q15',
      question: `A 31-year-old man with confirmed drug-susceptible ileocaecal tuberculosis asks how long he must take treatment. He has no complications. What is the recommended regimen?`,
      options: [
        `Two months of HRZE only`,
        `Two months of HRZE followed by four months of HR`,
        `Two months of HRZE followed by ten months of HR`,
        `Nine months of isoniazid alone`,
        `Eighteen months of HRZE`,
      ],
      correctAnswer: 1,
      explanation: `WHO recommends the standard six-month regimen, 2HRZE/4HR, for drug-susceptible abdominal TB, and randomised trials and a Cochrane review found no benefit from extending to nine months in responders. Twelve-month regimens such as 2HRZE/10HR are used for TB meningitis (and longer courses by some guidelines for bone and joint TB), not routinely for abdominal disease. Two months alone is inadequate and causes relapse. Isoniazid monotherapy is for preventive therapy, not active disease, and would select resistance. Eighteen months of four drugs is unnecessary and toxic.`,
    },
    {
      id: 'q16',
      question: `During laparotomy for adhesive obstruction in a patient with dry (plastic) tuberculous peritonitis, you find the entire small bowel matted into a dense mass. The point of obstruction is at the lower part of the mass. Two enterotomies have already occurred during dissection. What is the safest course?`,
      options: [
        `Continue complete adhesiolysis of the whole small bowel`,
        `Resect the entire matted small bowel`,
        `Repair the enterotomies, stop dissecting and bypass the obstructed segment or create a proximal stoma`,
        `Close the abdomen without addressing the obstruction`,
        `Leave the enterotomies open with drains`,
      ],
      correctAnswer: 2,
      explanation: `In a frozen abdomen, continuing dissection risks more enterotomies, postoperative fistulas and devascularisation. The safe option is to repair the existing enterotomies, stop dissecting and relieve the obstruction by a limited bypass or proximal stoma, relying on ATT to treat the disease. Resecting all of the matted small bowel would cause short bowel syndrome. Closing without relieving the obstruction is futile. Leaving enterotomies open creates high-output fistulas.`,
    },
    {
      id: 'q17',
      question: `A 4-year-old girl has failure to thrive, chronic abdominal distension and a doughy abdomen. Her grandfather, who lives with the family, has a chronic cough. Ultrasound shows matted loops, interloop fluid and enlarged mesenteric nodes. Which is the most useful next step?`,
      options: [
        `Tuberculin skin test as the sole basis for diagnosis`,
        `Immediate laparotomy and lymph node excision`,
        `CT of the abdomen with oral contrast and observation only`,
        `Serum CA-125 measurement`,
        `Evaluate the grandfather with sputum Xpert, and obtain samples from the child such as ascitic fluid or node aspirate`,
      ],
      correctAnswer: 4,
      explanation: `Paediatric abdominal TB is often acquired from a household adult, so evaluating the grandfather with sputum Xpert identifies the source and may provide drug-susceptibility information, while samples from the child (ascitic fluid, node aspirate, gastric aspirate) support the diagnosis. A tuberculin test indicates infection, not disease. Laparotomy is unnecessary without a complication. CT adds radiation and still needs tissue or bacteriological support. CA-125 has no role in a child with suspected TB.`,
    },
    {
      id: 'q18',
      question: `A 26-year-old woman who is 14 weeks pregnant is diagnosed with tuberculous peritonitis. Which drug should be avoided in her treatment?`,
      options: [
        `Streptomycin`,
        `Isoniazid`,
        `Rifampicin`,
        `Pyrazinamide`,
        `Ethambutol`,
      ],
      correctAnswer: 0,
      explanation: `Streptomycin, an aminoglycoside, crosses the placenta and causes fetal eighth nerve damage with congenital deafness, so it is avoided in pregnancy. The four first-line drugs, isoniazid, rifampicin, pyrazinamide and ethambutol, are recommended by WHO in pregnancy because untreated TB carries far greater risk to mother and fetus. Pyridoxine supplementation should be given with isoniazid. Treatment should begin promptly and not be postponed until after delivery.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old man with alcohol-related cirrhosis develops fever and worsening ascites. Ascitic fluid has a SAAG of 14 g/L, lymphocytosis, and an ADA of 25 U/L. Cytology and cultures are negative. He fails to improve with antibiotics. What is the best next step to confirm or exclude tuberculous peritonitis?`,
      options: [
        `Accept the low ADA as excluding TB`,
        `Repeat ADA weekly until it rises`,
        `Start empirical steroids`,
        `Laparoscopic or image-guided peritoneal biopsy with histology and culture`,
        `Tuberculin skin test`,
      ],
      correctAnswer: 3,
      explanation: `In cirrhosis, ascitic ADA can be falsely low and the SAAG high, so these tests cannot exclude tuberculous peritonitis. Lymphocytic ascites with fever not responding to antibiotics warrants tissue diagnosis by peritoneal biopsy, ideally laparoscopic, with histology and culture. Accepting the low ADA misses a curable disease. Repeating ADA wastes time. Steroids without a diagnosis may worsen TB. A tuberculin test indicates infection only and is often anergic in cirrhosis.`,
    },
    {
      id: 'q20',
      question: `A 35-year-old man completed six months of ATT for ileocaecal TB with good response. Four months later he has recurrent colicky pain and vomiting. Colonoscopy shows a healed, 2 cm fibrotic stricture of the ileocaecal valve without active ulceration. Therapeutic endoscopy is available. What is the most appropriate management?`,
      options: [
        `Restart a full six-month course of ATT`,
        `Endoscopic balloon dilatation of the stricture`,
        `Total colectomy`,
        `Start oral prednisolone`,
        `Ileotransverse bypass`,
      ],
      correctAnswer: 1,
      explanation: `A short, healed fibrotic stricture after adequate ATT is not active infection, so further ATT will not help. Endoscopic balloon dilatation is an effective, bowel-sparing option for short accessible strictures such as at the ileocaecal valve, with surgery (strictureplasty or limited resection) reserved for failure. Total colectomy is excessive. Steroids have no role in fibrotic strictures. A bypass leaves a blind loop and is not preferred when a simpler option exists.`,
    },
    {
      id: 'q21',
      question: `Which group of patients with abdominal TB most needs pyridoxine supplementation alongside isoniazid?`,
      options: [
        `Well-nourished young men without co-morbidity`,
        `Patients taking only rifampicin`,
        `Patients with optic neuritis on ethambutol`,
        `Patients with hyperuricaemia on pyrazinamide`,
        `Malnourished patients, pregnant women and people living with HIV`,
      ],
      correctAnswer: 4,
      explanation: `Isoniazid causes pyridoxine deficiency and peripheral neuropathy, and the risk is highest in malnutrition, pregnancy and breastfeeding, HIV infection, diabetes, alcohol dependence and renal disease; these groups should receive pyridoxine, commonly 10–25 mg daily. Well-nourished patients without risk factors are at low risk. Rifampicin does not cause neuropathy. Pyridoxine does not prevent ethambutol optic neuritis or pyrazinamide-induced hyperuricaemia, which are managed by stopping or adjusting those drugs.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old woman with suspected tuberculous peritonitis is booked for diagnostic laparoscopy. Ultrasound shows loculated ascites and thick adhesions in the right lower abdomen. How should the first port be inserted?`,
      options: [
        `Blind Veress needle insertion at the umbilicus`,
        `Open (Hasson) technique away from adhesions, where fluid is seen`,
        `Direct trocar insertion in the right iliac fossa`,
        `Veress needle at Palmer point in all cases`,
        `Laparoscopy is contraindicated and must be abandoned`,
      ],
      correctAnswer: 1,
      explanation: `Adhesions and thickened peritoneum make blind entry dangerous, so an open Hasson technique placed away from adhesions, ideally where ultrasound shows free fluid, reduces the risk of bowel injury. Blind Veress or direct trocar entry, particularly into an area known to contain adhesions, risks enterotomy. Palmer point entry is useful for umbilical adhesions but remains blind and is not universally appropriate. Laparoscopy is not contraindicated; conversion to mini-laparotomy is used if access proves unsafe.`,
    },
    {
      id: 'q23',
      question: `A 37-year-old man presents in septic shock with generalised peritonitis from multiple tuberculous ileal perforations. After two hours of resuscitation he remains hypotensive on vasopressors with a lactate of 6 mmol/L, a temperature of 35 °C and coagulopathy. What is the most appropriate operative strategy?`,
      options: [
        `Damage control: resect or staple off the perforated segments, lavage, temporary abdominal closure and planned re-look`,
        `Resection with primary hand-sewn anastomosis and definitive closure`,
        `Simple closure of each perforation`,
        `Delay surgery for 48 hours on antibiotics alone`,
        `Ileotransverse bypass`,
      ],
      correctAnswer: 0,
      explanation: `The patient has physiological exhaustion with hypothermia, acidosis and coagulopathy, so a damage control operation is indicated: control contamination quickly by resecting or stapling off the perforated bowel, lavage, temporary abdominal closure and return after resuscitation in intensive care. A primary anastomosis in this state is likely to leak. Simple closure of tuberculous perforations has high leak rates. Delaying surgery for perforation is fatal. Bypass does not control contamination.`,
    },
    {
      id: 'q24',
      question: `A 29-year-old man develops a high-output enterocutaneous fistula ten days after resection for tuberculous ileal perforation. He is septic with a collection on CT and has an albumin of 18 g/L. What is the most appropriate initial plan?`,
      options: [
        `Immediate re-laparotomy and resection of the fistula`,
        `Stop ATT until the fistula closes`,
        `Plug the fistula with gauze and discharge`,
        `Drain sepsis, protect the skin, optimise nutrition, continue ATT and plan delayed surgery if it fails to close`,
        `Start total parenteral nutrition and stop all oral intake for six months`,
      ],
      correctAnswer: 3,
      explanation: `Enterocutaneous fistulas are managed by the SNAP principles: control sepsis (percutaneous drainage of the collection), optimise nutrition, care for the skin and define the anatomy, then plan definitive surgery months later if the fistula does not close. Continuing ATT is essential for healing. Early re-laparotomy in a hostile, malnourished abdomen risks further fistulas. Stopping ATT allows disease to progress. Plugging the fistula is inappropriate. Parenteral nutrition may help, but a fixed six-month regimen is not the plan.`,
    },
    {
      id: 'q25',
      question: `A 41-year-old woman has been on ATT for presumed ileocaecal TB for eight weeks with good adherence but no improvement in symptoms or weight, and repeat colonoscopy shows persistent ulceration. Which is the most appropriate next step?`,
      options: [
        `Add oral prednisolone and continue ATT`,
        `Extend the intensive phase to six months`,
        `Repeat colonoscopic biopsies for histology, culture and Xpert to look for drug resistance or an alternative diagnosis`,
        `Stop ATT and start anti-TNF therapy for Crohn disease`,
        `Proceed directly to right hemicolectomy`,
      ],
      correctAnswer: 2,
      explanation: `Failure to respond to adherent ATT after eight weeks means the diagnosis must be re-examined: drug-resistant TB, Crohn disease, lymphoma or carcinoma. Repeat biopsies sent for histology, culture with drug-susceptibility testing and Xpert are the next step. Adding steroids or extending the intensive phase without a diagnosis is guesswork. Starting anti-TNF therapy without excluding TB could cause dissemination. Surgery is reserved for complications or tissue diagnosis when endoscopic biopsy fails.`,
    },
  ],
};

export default article;
