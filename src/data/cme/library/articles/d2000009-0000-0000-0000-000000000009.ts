import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Parasitosis: Parasitic Diseases That Need a Surgeon`,

  overview: `Parasitic infections are usually thought of as problems for the physician, the paediatrician and the public health officer. In tropical practice, however, a steady stream of parasitised patients ends up on the surgical take: the child with a tense, distended abdomen and a palpable mass of roundworms, the young man with a tender enlarged liver full of "anchovy sauce" pus, the farmer with painless terminal haematuria who turns out to have a bladder cancer, the adolescent who vomits blood from oesophageal varices with normal liver function, and the man who cannot walk comfortably because of a giant filarial hydrocele. Each of these patients needs a surgeon who understands the parasite as well as the operation.

**Surgical parasitosis** is the term used for parasitic infections whose complications require surgical diagnosis or treatment: decompression of obstructed bowel, drainage of abscesses, removal of cysts, resection of strictures or tumours, control of portal hypertensive bleeding, repair of hydroceles and the management of tissue-invading larvae and worms. The parasites involved are protozoa (chiefly Entamoeba histolytica) and helminths (nematodes such as Ascaris, Wuchereria and Dracunculus; trematodes such as Schistosoma and the liver flukes; and cestodes such as Echinococcus and Taenia), together with ectoparasites such as the sand flea and the larvae of myiasis-causing flies.

Three principles run through the whole subject. First, **the drug usually comes first**: most parasitic diseases, even those with dramatic surgical presentations, are cured or controlled by antiparasitic drugs, and the surgeon's role is to deal with the mechanical, suppurative or neoplastic consequences that drugs cannot reverse. Second, **the biology dictates the operation**: the hydatid cyst must never be spilled because every scolex can become a new cyst, amoebic pus is sterile and responds to metronidazole, and a worm bolus can often be milked onward rather than cut out. Third, **prevention beats surgery**: the burden of surgical parasitosis falls as water, sanitation, hygiene and mass drug administration improve, and the surgeon who sees the complications has a duty to report and advocate.

This lecture covers the classification and epidemiology of surgical parasitosis, then deals in detail with the conditions most often seen in Nigerian and West African practice: intestinal and hepatobiliary ascariasis, intestinal amoebiasis and amoebic liver abscess, cystic echinococcosis (hydatid disease), schistosomiasis, lymphatic filariasis, dracunculiasis and a group of less common but important tissue and intestinal parasites. It closes with the perioperative care of the parasitised patient, antiparasitic pharmacology, special groups and practice in resource-limited settings. Lymphoedema, bladder cancer and portal hypertension each have their own library articles, so here they are discussed only as far as the parasite is concerned.`,

  learningObjectives: [
    `Define surgical parasitosis and classify the parasites of surgical importance by organism and by the organ system in which they cause surgical disease.`,
    `Describe the life cycles of Ascaris lumbricoides, Entamoeba histolytica, Echinococcus granulosus, Schistosoma species and Wuchereria bancrofti as they explain surgical complications.`,
    `Recognise, investigate and manage ascaris intestinal obstruction and hepatobiliary ascariasis, stating the indications for endoscopic and operative intervention.`,
    `Diagnose amoebic liver abscess, distinguish it from pyogenic abscess and hepatoma, and state the indications for aspiration, drainage and surgery, including management of rupture.`,
    `Stage hepatic cystic echinococcosis with the WHO-IWGE ultrasound classification and select albendazole, PAIR, surgery or watch-and-wait accordingly, while applying the principles that prevent spillage and anaphylaxis.`,
    `Outline the surgical consequences of urinary and hepatosplenic schistosomiasis and of lymphatic filariasis, including schistosomal bladder cancer, presinusoidal portal hypertension and filarial hydrocele.`,
    `Manage less common surgical parasitoses, including dracunculiasis, tungiasis, myiasis, cysticercosis and Strongyloides hyperinfection in the surgical patient.`,
    `Apply standard antiparasitic drug regimens safely in children, pregnant women and the elderly, and adapt diagnosis and treatment to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Classification`,
      content: `A **parasite** is an organism that lives on or in a host and derives nourishment at the host's expense. Medical parasites fall into three broad groups: **protozoa** (single-celled organisms that multiply within the host, so a small inoculum can produce overwhelming disease), **helminths** (multicellular worms which, with a few important exceptions, do not multiply within the human host, so disease severity tends to reflect the worm burden) and **ectoparasites** (arthropods that live on or in the skin).

The **definitive host** harbours the adult or sexual stage of the parasite; the **intermediate host** harbours the larval or asexual stage. This distinction matters to the surgeon. In hydatid disease, humans are accidental intermediate hosts and therefore develop larval cysts rather than adult tapeworms. In cysticercosis, humans who swallow Taenia solium eggs behave as intermediate hosts and develop tissue cysts, whereas humans who eat undercooked measly pork develop only an intestinal tapeworm.

Surgical parasitosis can be classified in two complementary ways: by organism and by the surgical problem produced.`,
      subsections: [
        {
          title: `Classification by organism`,
          content: `| Group | Parasite | Principal surgical problems |
|---|---|---|
| Protozoa | Entamoeba histolytica | Amoebic liver abscess, fulminant colitis, perforation, amoeboma, stricture |
| Nematodes (roundworms) | Ascaris lumbricoides | Intestinal obstruction, volvulus, intussusception, biliary and pancreatic ascariasis |
| Nematodes | Wuchereria bancrofti, Brugia species | Hydrocele, lymphoedema, chylocele, chyluria |
| Nematodes | Dracunculus medinensis | Emerging worm, secondary abscess, cellulitis, arthritis, contracture |
| Nematodes | Trichuris trichiura | Rectal prolapse and dysentery in heavily infected children |
| Nematodes | Enterobius vermicularis | Worms found in the appendix, perianal irritation |
| Nematodes | Strongyloides stercoralis | Hyperinfection and Gram-negative sepsis in immunosuppressed patients |
| Nematodes | Onchocerca volvulus | Subcutaneous nodules, hanging groin |
| Trematodes (flukes) | Schistosoma haematobium | Bladder fibrosis and calcification, ureteric stricture, squamous cell carcinoma |
| Trematodes | Schistosoma mansoni | Periportal fibrosis, portal hypertension, colorectal polyps |
| Trematodes | Clonorchis, Opisthorchis, Fasciola | Biliary obstruction, cholangitis, cholangiocarcinoma |
| Cestodes (tapeworms) | Echinococcus granulosus | Hydatid cysts of liver, lung and other organs |
| Cestodes | Taenia solium (larval stage) | Neurocysticercosis, hydrocephalus, subcutaneous nodules |
| Ectoparasites | Tunga penetrans, myiasis larvae | Nodules and ulcers of the feet, infested wounds |`,
        },
        {
          title: `Classification by surgical presentation`,
          content: `| Surgical problem | Parasites to consider |
|---|---|
| Small bowel obstruction in a child | Ascaris bolus, ascaris volvulus or intussusception |
| Acute right upper quadrant pain with fever | Amoebic liver abscess, biliary ascariasis, infected hydatid cyst |
| Cystic liver mass | Hydatid cyst, resolving amoebic abscess |
| Colitis, perforation or caecal mass | Amoebiasis, schistosomal polyps |
| Upper gastrointestinal bleeding with splenomegaly | Hepatosplenic schistosomiasis |
| Haematuria, hydronephrosis, bladder mass | Urinary schistosomiasis |
| Scrotal swelling and limb swelling | Lymphatic filariasis |
| Painful nodules or ulcers of the feet | Tungiasis, dracunculiasis |
| Seizures or hydrocephalus | Neurocysticercosis |
| Postoperative sepsis after steroids | Strongyloides hyperinfection |`,
        },
      ],
    },
    {
      title: `Epidemiology and Host–Parasite Biology`,
      content: `Parasitic diseases cluster where poverty, poor sanitation, unsafe water, close contact with animals and warm climates coincide. The World Health Organization (WHO) estimates that around 1.5 billion people, close to a quarter of the world's population, are infected with soil-transmitted helminths (Ascaris, Trichuris and the hookworms), with the heaviest burdens in sub-Saharan Africa, Asia and Latin America. Schistosomiasis affects well over 200 million people, more than 90% of whom live in Africa. Amoebiasis has long been estimated to cause tens of millions of cases of invasive disease and tens of thousands of deaths each year, although modern molecular methods have shown that many older "amoebiasis" figures included the harmless E. dispar.

Nigeria carries one of the largest burdens of neglected tropical diseases in Africa. Soil-transmitted helminthiasis, schistosomiasis (both urinary and intestinal forms) and lymphatic filariasis are endemic across much of the country, and Nigeria has national mass drug administration programmes for each. In contrast, dracunculiasis, once highly prevalent in Nigeria, has been eliminated: the country was certified free of guinea-worm transmission by WHO in 2013, and the remaining global cases are concentrated in a few countries of the Sahel and East Africa. Human cystic echinococcosis is uncommon in southern Nigeria; Africa's highest recorded prevalence is among pastoralist communities such as those of Turkana in Kenya and in North Africa, but sporadic human cases and infected livestock have been reported from northern Nigeria, where large-scale cattle and small ruminant herding brings dogs, livestock and people together.`,
      subsections: [
        {
          title: `Why parasites cause surgical disease`,
          content: `Parasites produce surgical disease through a limited number of mechanisms, and recognising the mechanism usually tells you what to do.

- **Mechanical obstruction**: a bolus of adult worms in the bowel or bile duct, a cyst compressing a duct or a fibrotic stricture.
- **Tissue invasion and necrosis**: trophozoites of E. histolytica lyse host cells, producing flask-shaped colonic ulcers and liquefactive liver necrosis.
- **Space-occupying growth**: the hydatid cyst and the cysticercus enlarge slowly and compress neighbouring structures.
- **Granulomatous inflammation and fibrosis**: schistosome eggs trapped in tissues provoke granulomas that heal by fibrosis, causing periportal fibrosis, bladder contraction and ureteric strictures.
- **Lymphatic damage**: filarial worms dilate and damage lymphatics, leading to hydrocele, lymphoedema and chylous leaks.
- **Secondary bacterial infection**: the emerging guinea worm, the tungiasis lesion and the infected hydatid cyst all become portals for pyogenic bacteria and tetanus.
- **Carcinogenesis**: S. haematobium, Opisthorchis viverrini and Clonorchis sinensis are classified by the International Agency for Research on Cancer as carcinogenic to humans, causing bladder squamous cell carcinoma and cholangiocarcinoma respectively.
- **Immunological reactions**: anaphylaxis from spilled hydatid fluid and pulmonary eosinophilic infiltrates (Loeffler syndrome) during larval migration of Ascaris.`,
        },
        {
          title: `Eosinophilia as a clue`,
          content: `Tissue-invasive helminths provoke eosinophilia; protozoa generally do not. A raised eosinophil count in a surgical patient should therefore prompt a search for helminths such as Strongyloides, Schistosoma, Fasciola or a leaking hydatid cyst. Its absence does not exclude infection: an intact, well-encapsulated hydatid cyst and adult worms confined to the bowel lumen often produce little or no eosinophilia. Amoebic liver abscess characteristically produces a neutrophil leucocytosis without eosinophilia, which is one helpful distinction from a parasitic cyst.`,
        },
      ],
    },
    {
      title: `Ascariasis: Biology and Intestinal Complications`,
      content: `Ascaris lumbricoides is the largest common intestinal nematode of humans: adult females reach 20–35 cm and males 15–30 cm. Infection follows ingestion of embryonated eggs from soil contaminated with human faeces, usually on hands, raw vegetables or in water. The larvae hatch in the small intestine, penetrate the mucosa and migrate through the portal circulation to the liver and then to the lungs, where they break into the alveoli, ascend the bronchial tree and are swallowed. This pulmonary phase may cause cough, wheeze, fever and transient eosinophilic infiltrates (Loeffler syndrome). The worms mature in the jejunum over about 2–3 months, and each female can produce around 200,000 eggs a day, which pass in the stool and need a period in warm soil before becoming infective.

Adult worms do not multiply in the host, so the worm burden reflects repeated exposure. Most infected people carry few worms and are asymptomatic. Heavy infection, typically in preschool and school-age children, causes malnutrition, impaired growth and the surgical complications described below. Adult worms are restless, migratory and stimulated to wander by fever, some anaesthetic agents, certain drugs and starvation, which explains their tendency to enter the bile duct, the pancreatic duct, the appendix, surgical anastomoses and nasogastric tubes.`,
      subsections: [
        {
          title: `Spectrum of intestinal complications`,
          content: `| Complication | Mechanism | Typical features |
|---|---|---|
| Bolus (worm) obstruction | Tangled mass of worms occludes the lumen, usually the terminal ileum, the narrowest part of the small bowel | Colicky pain, vomiting (sometimes of worms), distension, palpable mobile mass |
| Volvulus | The heavy worm-laden loop twists on its mesentery | Sudden severe pain, tenderness, signs of strangulation |
| Intussusception | Worm mass acts as a lead point | Colic, red-currant jelly stool, sausage-shaped mass |
| Perforation | Pressure necrosis, ischaemia or penetration of an already diseased bowel such as typhoid ileitis | Peritonitis, worms free in the peritoneal cavity |
| Appendicitis | Worm obstructs the appendix lumen | Indistinguishable from other appendicitis before surgery |
| Granulomatous peritonitis | Eggs or worms escape into the peritoneum | Adhesions and nodules that can mimic tuberculosis |

Bolus obstruction is the commonest surgical complication. It occurs mainly in children aged roughly 1–10 years, often after a dose of an anthelmintic that irritates rather than paralyses the worms, or during a febrile illness.`,
        },
        {
          title: `Clinical assessment`,
          content: `The history often includes passage of worms in stool or vomitus, a recent anthelmintic dose or traditional purgative, and features of malnutrition. Examination may reveal a soft, doughy, mobile, sausage-like or "ropy" mass that changes shape on palpation, usually in the right iliac fossa or periumbilical region. Distinguish **partial obstruction** (continued passage of flatus or some stool, soft abdomen, no peritonism, stable vital signs) from **complete or complicated obstruction** (absolute constipation, increasing distension, tenderness, guarding, fever, tachycardia, leucocytosis, metabolic acidosis), because the former usually settles without surgery.

Always look for dehydration, hypokalaemia, anaemia and hypoalbuminaemia, which are common and which must be corrected before any operation.`,
        },
        {
          title: `Imaging in ascaris obstruction`,
          content: `- **Plain abdominal radiograph**: dilated small bowel loops with air–fluid levels; the worm mass may be seen as a mottled, whorled or "cigar bundle" density outlined by gas. Free gas indicates perforation.
- **Ultrasound** is the most useful bedside test and is widely available. In longitudinal section worms appear as long echogenic strips with a central anechoic line (the worm's gut), giving a "railway track" or "strip" sign; in cross-section they produce a "bull's eye" or target appearance. Real-time scanning may show the worms moving. Ultrasound also detects free fluid, intussusception and biliary worms.
- **Contrast studies**: a barium or water-soluble meal may outline worms as linear filling defects, and the worm may ingest contrast so that its gut appears as a thread. Water-soluble contrast follow-through has been used therapeutically to loosen the bolus in partial obstruction.
- **CT** is rarely needed but shows the bolus and complications clearly when the diagnosis is uncertain.`,
        },
        {
          title: `Management algorithm for ascaris obstruction`,
          content: `1. Resuscitate: nil by mouth, nasogastric decompression, intravenous fluids with potassium, correction of anaemia if severe, analgesia.
2. Assess carefully for strangulation, volvulus, intussusception or perforation; these mandate early laparotomy after resuscitation.
3. In uncomplicated partial obstruction continue conservative care with regular clinical review. Many units instil a water-soluble contrast agent or hypertonic saline down the tube; practice varies, and evidence comes largely from case series.
4. Give an anthelmintic once the obstruction is clearly settling or when the patient is tolerating oral intake. Drugs that paralyse worms (piperazine, pyrantel) were traditionally preferred during obstruction because they allow the bolus to pass; albendazole or mebendazole are then used to clear the remaining worms. Practice and drug availability differ between centres.
5. Operate if obstruction fails to resolve within about 24–48 hours, if it progresses, or if signs of peritonism or strangulation develop.
6. At laparotomy, gently **milk the worm bolus** distally into the caecum and colon, from where it will be passed after anthelmintic treatment. Avoid enterotomy when milking is possible.
7. If the bolus cannot be milked, perform an enterotomy on healthy bowel proximal to the bolus, extract the worms and close the enterotomy transversely.
8. Resect gangrenous bowel (volvulus, intussusception or ischaemic segments); primary anastomosis is reasonable in a stable patient, but a stoma is safer in the septic, unstable or severely malnourished child.
9. Wash out any worms or eggs from the peritoneal cavity, and remember that a worm in the peritoneum after perforation will die and provoke granulomas.
10. Give a full anthelmintic course after surgery once bowel function returns, and treat the household.`,
        },
      ],
    },
    {
      title: `Hepatobiliary and Pancreatic Ascariasis`,
      content: `Adult worms migrating from the duodenum may enter the ampulla of Vater and pass into the common bile duct, the hepatic ducts, the gallbladder or the pancreatic duct. Hepatobiliary ascariasis is particularly well documented in endemic parts of Asia, notably Kashmir, but it occurs wherever heavy infection is common and is likely to be underdiagnosed where ultrasound and endoscopy are scarce. It is seen in both adults and children, and the risk is increased after biliary surgery or endoscopic sphincterotomy, which leave a wide-open ampulla.`,
      subsections: [
        {
          title: `Clinical syndromes`,
          content: `- **Biliary colic**: severe, often excruciating epigastric or right upper quadrant pain out of proportion to the physical signs, as the worm wriggles in and out of the duct.
- **Acute cholangitis**: fever, rigors and jaundice from obstruction and bacterial superinfection; worms carry enteric bacteria into the bile.
- **Acalculous cholecystitis** when a worm enters the gallbladder.
- **Acute pancreatitis** from obstruction of the pancreatic duct or ampulla.
- **Liver abscess**: worms reaching the intrahepatic ducts may die and form a nidus for pyogenic abscesses, sometimes containing worm fragments.
- **Late complications**: dead worms and eggs form the nucleus of intraductal stones, causing recurrent pyogenic cholangitis and strictures.`,
        },
        {
          title: `Diagnosis`,
          content: `Ultrasound is the investigation of choice. A worm in the bile duct appears as a long, echogenic, non-shadowing tubular structure, sometimes with the central anechoic line, and may be seen moving. Multiple coiled worms produce a "spaghetti" appearance in the duct. Liver function tests show cholestasis in cholangitis, and serum amylase or lipase is raised in pancreatitis. Endoscopic retrograde cholangiopancreatography (ERCP) shows smooth linear filling defects and allows simultaneous extraction. Magnetic resonance cholangiopancreatography is a non-invasive alternative where available.`,
        },
        {
          title: `Management`,
          content: `1. Most episodes settle with conservative treatment: nil by mouth, intravenous fluids, analgesia, antispasmodics and antibiotics if cholangitis is present. Many worms leave the duct spontaneously within days, which can be confirmed on repeat ultrasound.
2. Give an anthelmintic once the acute episode is controlled; a worm killed inside the duct will not leave by itself, so some clinicians prefer to wait until the duct is clear.
3. **ERCP with extraction** using a basket or balloon is indicated if the worm remains in the duct after several days of conservative care, if cholangitis or pancreatitis does not settle, or if the worm is dead. Sphincterotomy should be avoided where possible because it allows easier re-entry of worms.
4. **Surgery** (common bile duct exploration with T-tube drainage, or cholecystectomy for a worm in the gallbladder) is needed when ERCP fails or is unavailable, for worms in the gallbladder, for complications such as liver abscess or stricture, and for intrahepatic stones.
5. Repeat deworming at regular intervals reduces recurrence, especially in patients with a previous sphincterotomy or bilioenteric anastomosis.`,
        },
      ],
    },
    {
      title: `Intestinal Amoebiasis of Surgical Importance`,
      content: `Entamoeba histolytica has a simple life cycle. Humans swallow the quadrinucleate cysts in faecally contaminated food or water; the cysts excyst in the small bowel and the trophozoites colonise the colon, where they may live as harmless commensals, encyst and pass in the stool. Most infections are asymptomatic. In a minority, trophozoites adhere to the colonic epithelium using a galactose-binding lectin, lyse host cells and invade the mucosa, producing the characteristic **flask-shaped ulcers** with undermined edges and normal intervening mucosa. The caecum, ascending colon and rectosigmoid are most often affected. Trophozoites that reach the portal venous blood are carried to the liver, causing amoebic liver abscess.

Morphologically identical but non-pathogenic species (E. dispar and E. moshkovskii) are common, so finding "cysts of E. histolytica" on stool microscopy does not prove invasive disease. Antigen detection or PCR distinguishes the species where available.`,
      subsections: [
        {
          title: `Surgical complications of amoebic colitis`,
          content: `| Complication | Features | Surgical significance |
|---|---|---|
| Fulminant necrotising colitis | Severe bloody diarrhoea, fever, distension, peritonism; more common in children, pregnancy, malnutrition, corticosteroid use | High mortality; needs early surgery if no rapid response to treatment |
| Perforation | Often multiple, sealed or free, frequently caecal | Peritonitis; bowel is friable and will not hold sutures |
| Toxic megacolon | Dilated colon, often after misdiagnosis as inflammatory bowel disease and steroid treatment | Colectomy |
| Amoeboma | Inflammatory mass of granulation tissue, usually caecal or ascending colon | Mimics carcinoma or tuberculosis; responds to metronidazole |
| Haemorrhage | From deep ulcers | Usually controlled medically; rarely resection |
| Stricture | Fibrotic healing | Obstruction; dilatation or resection |
| Perianal ulceration | Rapidly spreading painful ulcers | Mimics carcinoma; biopsy and treat medically |
| Appendicitis | Amoebic involvement of the appendix and caecum | Appendicectomy in active amoebic typhlitis risks fistula; give metronidazole |`,
        },
        {
          title: `Diagnosis of invasive colitis`,
          content: `- Fresh, warm stool microscopy may show haematophagous trophozoites (trophozoites containing ingested red cells), which is strong evidence of invasive disease.
- Stool antigen testing or PCR is more sensitive and specific.
- Colonoscopy or sigmoidoscopy shows discrete ulcers with normal intervening mucosa; biopsies from the ulcer edge show trophozoites. Instrumentation must be gentle in severe colitis because of the perforation risk.
- Serology is positive in most patients with invasive disease but remains positive for years and is less useful in endemic populations.
- Plain films may show colonic dilatation or free gas.`,
        },
        {
          title: `Operative principles in amoebic colitis`,
          content: `The colon in fulminant amoebiasis is oedematous and friable, often with multiple areas of necrosis and impending perforation that are hard to see from the serosa. The safest operation is resection of all grossly involved colon (often a subtotal colectomy) with an **end ileostomy and a mucous fistula or closed rectal stump**; primary anastomosis and simple closure of perforations are prone to fail. Metronidazole is continued intravenously, broad-spectrum antibiotics cover faecal flora, and a luminal amoebicide is given once the patient recovers. Mortality remains high, so early recognition and early treatment are crucial.

**Never give corticosteroids to a patient with bloody diarrhoea in an endemic area until amoebiasis has been excluded.** Misdiagnosis as ulcerative colitis and steroid treatment is a classic route to fulminant colitis and toxic megacolon.`,
        },
      ],
    },
    {
      title: `Amoebic Liver Abscess`,
      content: `Amoebic liver abscess (ALA) is the commonest extraintestinal manifestation of amoebiasis. It is far more common in adult men than in women or children, with a male predominance often quoted as several-fold; alcohol consumption, malnutrition and immunosuppression are associated risk factors. Most patients have no concurrent dysentery and many give no history of it. The abscess forms when trophozoites carried in portal blood lodge in the liver and cause liquefactive necrosis of hepatocytes. The resulting cavity contains not true pus but thick, odourless, reddish-brown necrotic liver tissue, classically described as **"anchovy sauce"**. It is usually sterile unless secondarily infected, and trophozoites are found at the advancing edge of the abscess wall rather than in the central fluid.

The abscess is usually **single and in the right lobe**, often in the posterosuperior segments near the diaphragm, reflecting the streaming of blood from the right colon into the right portal vein and the greater volume of the right lobe.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `- Fever, often high, with sweats and rigors.
- Right upper quadrant pain, sometimes referred to the right shoulder, worse on deep breathing or coughing.
- Tender hepatomegaly; **intercostal tenderness** over the lower right ribs is characteristic.
- Weight loss and anorexia in more chronic presentations.
- Right basal signs: elevated hemidiaphragm, reduced breath sounds, effusion or crepitations.
- Jaundice is uncommon and suggests multiple or large abscesses compressing the ducts, or an alternative diagnosis.
- A left lobe abscess may present as an epigastric mass and is the one most likely to rupture into the pericardium.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `- **Full blood count**: neutrophil leucocytosis, usually without eosinophilia; anaemia is common.
- **Liver function tests**: raised alkaline phosphatase is typical, especially in chronic cases; transaminases are raised in acute disease; bilirubin is usually normal.
- **Chest radiograph**: raised right hemidiaphragm, right pleural effusion or basal atelectasis.
- **Ultrasound** is the investigation of choice: a round or oval, hypoechoic lesion with low-level internal echoes, no significant wall echo, posterior acoustic enhancement and abutment of the liver capsule. Ultrasound guides aspiration and follow-up.
- **CT** is useful for complicated or uncertain cases and for planning drainage of awkwardly placed abscesses.
- **Serology** (enzyme immunoassay or indirect haemagglutination) is positive in most patients with ALA, but because antibodies persist for years a positive result in an adult from an endemic area does not prove current disease. A negative test early in the illness may need repeating.
- **Antigen detection or PCR** in serum or aspirate is more specific where available.
- **Aspirate**: anchovy sauce material, sterile on culture, with trophozoites rarely seen; a foul smell or positive culture suggests a pyogenic or secondarily infected abscess.
- **Stool microscopy** is negative in most patients with ALA and is not a reliable test.`,
        },
        {
          title: `Amoebic versus pyogenic abscess`,
          content: `| Feature | Amoebic abscess | Pyogenic abscess |
|---|---|---|
| Typical patient | Young or middle-aged adult man from an endemic area | Older patient, often with biliary disease, diabetes or intra-abdominal sepsis |
| Number | Usually single | Often multiple |
| Site | Right lobe, posterosuperior | Either lobe; multiple small abscesses in biliary cases |
| Jaundice | Uncommon | More common, especially with cholangitis |
| Blood cultures | Negative | Often positive |
| Aspirate | Odourless anchovy sauce, sterile | Purulent, often foul, organisms on Gram stain and culture |
| Amoebic serology | Positive | Usually negative, though may be positive from past infection |
| Response to metronidazole alone | Rapid, within 72 hours in most | Needs broader antibiotics and usually drainage |

In practice, when the distinction is uncertain the patient is started on metronidazole (which treats both amoebae and anaerobes) plus an agent covering enteric Gram-negative organisms, and the abscess is aspirated if there is no prompt response. Always consider hepatocellular carcinoma with central necrosis and an infected hydatid cyst in the differential diagnosis.`,
        },
        {
          title: `Medical treatment`,
          content: `Metronidazole is the mainstay of treatment and cures most uncomplicated abscesses without drainage. A standard adult regimen is metronidazole 750 mg orally three times daily for 7–10 days (intravenous if the patient cannot take oral medication); in children 35–50 mg/kg/day in three divided doses for 7–10 days is used. Tinidazole, given once daily for 3–5 days, is an alternative. Clinical improvement (fall in fever and pain) is usually seen within 72 hours.

Because nitroimidazoles are well absorbed and leave viable cysts in the colon, every patient should then receive a **luminal amoebicide** to eradicate intestinal colonisation and prevent relapse: paromomycin 25–35 mg/kg/day in three divided doses for 7 days, or diloxanide furoate 500 mg three times daily for 10 days, depending on availability. The ultrasound appearance lags far behind clinical recovery and the cavity may take months to resolve, so persisting radiological abnormality in a well patient is not an indication for further treatment or drainage.`,
        },
        {
          title: `Indications for aspiration or drainage`,
          content: `Therapeutic aspiration is not needed routinely; small randomised trials suggest it may speed pain relief in some patients but have not consistently shown a shorter overall recovery in uncomplicated cases. It is indicated in the following situations, for which practice varies on precise size thresholds:

- Diagnostic uncertainty, particularly to exclude pyogenic abscess or infected hydatid cyst (never needle a possible hydatid cyst without the precautions described later).
- Failure of clinical response after 3–5 days of metronidazole.
- **Left lobe abscess**, because of the risk of rupture into the pericardium.
- Large abscesses (often quoted as more than 5–10 cm) or a thin rim of liver tissue suggesting impending rupture.
- Pregnancy, where reducing the duration of illness and drug exposure is desirable, although metronidazole is generally considered acceptable when clearly needed.
- Secondary bacterial infection.

Ultrasound-guided **needle aspiration** (repeated if necessary) or **percutaneous catheter drainage** are the procedures of choice; catheter drainage is preferred for large or thick collections and for ruptured abscesses localised in the peritoneum. Open surgical drainage is now reserved for failure of percutaneous techniques, generalised peritonitis from rupture, or where guided drainage is not available.`,
        },
        {
          title: `Rupture and other complications`,
          content: `| Site of rupture | Presentation | Management |
|---|---|---|
| Peritoneal cavity | Sudden generalised peritonitis or a localised collection | Resuscitation, metronidazole plus broad-spectrum antibiotics; percutaneous drainage of localised collections; laparotomy and lavage for generalised peritonitis |
| Pleural cavity | Sudden dyspnoea, pleuritic pain, large right effusion of anchovy sauce fluid | Chest tube drainage (amoebic empyema), metronidazole; decortication if trapped lung |
| Bronchus | Hepatobronchial fistula with expectoration of chocolate-coloured sputum | Often heals with metronidazole and postural drainage; may paradoxically drain the abscess |
| Pericardium | From a left lobe abscess: chest pain, cardiac tamponade | Emergency pericardiocentesis, then drainage of both abscess and pericardium; highest mortality |
| Other | Secondary bacterial infection, inferior vena cava or hepatic vein compression, rarely brain abscess | Drainage, antibiotics |

Overall mortality of uncomplicated ALA treated promptly is low, but it rises sharply with rupture, especially into the pericardium or with generalised peritonitis, and with delayed diagnosis.`,
        },
      ],
    },
    {
      title: `Cystic Echinococcosis: Biology and Diagnosis`,
      content: `Cystic echinococcosis (CE), or hydatid disease, is caused by the larval stage of the dog tapeworm **Echinococcus granulosus** (sensu lato). The adult worm, only a few millimetres long, lives in the small intestine of dogs and other canids, the **definitive hosts**. Eggs passed in dog faeces are swallowed by sheep, goats, cattle, camels and other livestock, the usual **intermediate hosts**. Humans become accidental intermediate hosts by swallowing eggs from contaminated hands (often after handling dogs), food or water. The cycle is completed when dogs eat raw offal containing cysts, which is why home slaughter and feeding offal to dogs sustain transmission.

In the intestine the egg releases an oncosphere (embryo), which penetrates the bowel wall and enters the portal circulation. The liver acts as the first filter, so about two-thirds of cysts are hepatic, mostly in the right lobe; the lung is the next filter and accounts for roughly a quarter. The remainder occur in the spleen, kidney, peritoneum, bone, brain, heart, muscle and other sites. Cysts grow slowly, often by a few millimetres to a centimetre or so a year, so infection acquired in childhood may present decades later.

Echinococcus multilocularis, the cause of **alveolar echinococcosis**, behaves like an infiltrating malignancy of the liver and is confined to the northern hemisphere; it is not a disease of West Africa and is mentioned only for completeness.`,
      subsections: [
        {
          title: `Structure of the hydatid cyst`,
          content: `- **Pericyst (adventitia)**: a fibrous capsule formed by the host in response to the parasite. It is host tissue and contains bile ducts and blood vessels, so careless dissection of it causes bleeding and bile leaks.
- **Laminated membrane (ectocyst)**: an acellular, white, elastic layer produced by the parasite.
- **Germinal layer (endocyst)**: the thin living inner layer that produces brood capsules, protoscolices and daughter cysts.
- **Hydatid fluid**: clear, colourless "spring water" fluid under pressure, containing protoscolices ("hydatid sand") and highly antigenic proteins.

The endocyst and laminated membrane together form the parasite's own cyst wall; separation of these from the pericyst produces the floating membranes seen on imaging. Spilled protoscolices can each grow into a new cyst, which is the basis of secondary echinococcosis after rupture or careless surgery.`,
        },
        {
          title: `Clinical features and complications`,
          content: `Many cysts are asymptomatic and found incidentally on ultrasound. Symptoms result from mass effect or complications:

- Right upper quadrant discomfort, a palpable smooth liver mass or hepatomegaly.
- **Rupture into the biliary tree** (the commonest serious complication of hepatic cysts): biliary colic, obstructive jaundice and cholangitis as daughter cysts and membranes obstruct the duct.
- **Rupture into the peritoneum** after trauma or spontaneously: acute pain, urticaria, anaphylaxis and, later, multiple peritoneal cysts.
- **Rupture into the bronchus or pleura**: cough with expectoration of salty fluid or "grape skins" (membranes), haemoptysis, empyema.
- **Secondary bacterial infection**: a liver abscess picture.
- Compression of bile ducts, portal vein or inferior vena cava; Budd–Chiari syndrome is rare.
- Anaphylaxis may follow even small leaks and can be the first presentation.`,
        },
        {
          title: `WHO-IWGE ultrasound classification`,
          content: `The WHO Informal Working Group on Echinococcosis (WHO-IWGE) classification, a refinement of the older Gharbi classification, stages hepatic cysts by ultrasound appearance and biological activity. It is the basis of stage-specific treatment.

| WHO stage | Ultrasound appearance | Activity | Approximate Gharbi type |
|---|---|---|---|
| CL | Unilocular cystic lesion without visible wall; not yet diagnostic | Uncertain | Not classified |
| CE1 | Unilocular anechoic cyst with visible double-line wall; may show "snowflake" hydatid sand | Active | Type I |
| CE2 | Multivesicular cyst with daughter cysts and septations, "honeycomb" or "rosette" pattern | Active | Type III |
| CE3a | Cyst with detached endocyst: floating membranes, the **water lily sign** | Transitional | Type II |
| CE3b | Daughter cysts within a solid matrix | Transitional, often active | Type III |
| CE4 | Heterogeneous solid "ball of wool" appearance without daughter cysts | Inactive | Type IV |
| CE5 | Thick, partly or wholly calcified wall, arch-shaped | Inactive | Type V |`,
        },
        {
          title: `Other investigations`,
          content: `- **Serology** (ELISA, indirect haemagglutination, immunoblot) supports the diagnosis but is negative in a significant minority, particularly with lung cysts, calcified or inactive cysts, and young intact cysts. A negative test does not exclude CE. The old Casoni intradermal test is obsolete because of poor specificity and the risk of reactions.
- **CT** defines the number, size, site and relation of cysts to vessels and bile ducts, shows calcification and detects extrahepatic disease. It is the standard preoperative study.
- **MRI or MRCP** is valuable for demonstrating cystobiliary communication and for complex cysts.
- **Chest radiograph** for lung cysts: a round, well-defined opacity; after rupture into a bronchus an air crescent or the "water lily" floating membrane may be seen.
- **Liver function tests**: cholestatic changes suggest biliary communication.
- **ERCP** when rupture into the biliary tree is suspected, which is both diagnostic and therapeutic.
- **Diagnostic aspiration** is avoided unless performed as part of a PAIR procedure with full precautions.`,
        },
      ],
    },
    {
      title: `Cystic Echinococcosis: Treatment`,
      content: `There are four treatment options for hepatic CE: **antiparasitic drugs**, **percutaneous treatment** (PAIR and related techniques), **surgery** and **watch and wait**. The choice depends on the stage, size, number and location of cysts, the presence of complications, the patient's fitness and the expertise available. The WHO-IWGE expert consensus (Brunetti and colleagues, 2010) remains the key reference for stage-specific treatment, though evidence from randomised trials is limited and practice differs between centres.`,
      subsections: [
        {
          title: `Stage-specific treatment`,
          content: `| Stage and size | Preferred option (WHO-IWGE consensus) |
|---|---|
| CE1 or CE3a, under 5 cm | Albendazole alone |
| CE1 or CE3a, 5–10 cm | PAIR with albendazole cover |
| CE1 or CE3a, very large (often quoted as over 10 cm) | PAIR is less successful; catheter techniques or surgery are commonly preferred, with albendazole (practice varies) |
| CE2 or CE3b | Surgery or non-PAIR percutaneous techniques, with albendazole; albendazole alone has a poorer response |
| CE4 or CE5 (inactive) | Watch and wait with periodic ultrasound |
| Complicated cysts (rupture, biliary fistula, infection, compression) | Surgery, with ERCP for biliary obstruction |

Uncomplicated inactive cysts are left alone because the parasite is dead or dying and intervention adds risk without benefit.`,
        },
        {
          title: `Albendazole`,
          content: `Albendazole is the benzimidazole of choice; mebendazole is less well absorbed and less effective. The usual dose is 10–15 mg/kg/day in two divided doses, typically 400 mg twice daily for an adult, taken with a fatty meal to improve absorption. As sole therapy it is given continuously for 3–6 months; around interventions it is started before the procedure (regimens range from a day to several weeks) and continued for 1–6 months afterwards to reduce the risk of secondary echinococcosis from any spillage. Older regimens used 28-day cycles with 14-day breaks; continuous dosing is now generally preferred.

Monitor full blood count and liver enzymes before treatment and every few weeks during it, because albendazole can cause hepatotoxicity, reversible alopecia and bone marrow suppression. It is teratogenic in animals and is **contraindicated in early pregnancy**. Some thoracic surgeons avoid prolonged albendazole before operating on large lung cysts because softening of the cyst may promote rupture.`,
        },
        {
          title: `PAIR and percutaneous techniques`,
          content: `PAIR stands for **Puncture, Aspiration, Injection and Re-aspiration**:

1. Under ultrasound guidance and albendazole cover, puncture the cyst through a rim of normal liver parenchyma, which reduces leakage.
2. Aspirate a sample of fluid and check it immediately for bile (bilirubin dipstick or visual inspection). If bile is present there is a cystobiliary communication, and scolicide must **not** be injected.
3. Aspirate as much fluid as possible.
4. Inject a scolicidal agent, usually 20% hypertonic saline or 95% ethanol, at roughly one-third of the aspirated volume, and leave it for about 10–15 minutes.
5. Re-aspirate the scolicide and fluid.

PAIR is suitable for CE1 and CE3a cysts. It is **contraindicated** in CE2 and CE3b cysts (the daughter cysts are not all reached by scolicide), inaccessible or superficial cysts without a parenchymal rim, inactive cysts, lung cysts and cysts communicating with the biliary tree. Its main risks are anaphylaxis (an anaesthetist and resuscitation drugs must be present), chemical sclerosing cholangitis if scolicide enters the bile ducts, infection and recurrence. Catheter-based techniques are used for larger and multivesicular cysts in experienced centres.`,
        },
        {
          title: `Surgical principles`,
          content: `Surgery remains the treatment for large, multivesicular, complicated or superficial cysts and wherever percutaneous expertise is not available. Whatever the operation, the principles are the same:

1. Give albendazole before and after surgery.
2. Inform the anaesthetist: have adrenaline, hydrocortisone and antihistamine ready for anaphylaxis.
3. Isolate the operative field by packing the area around the cyst with swabs soaked in scolicidal solution (20% hypertonic saline is the most widely used) so that any spillage is contained.
4. Decompress the cyst with a large-bore needle connected to a closed suction system before opening it.
5. Inject scolicide into the cyst if there is no bile staining, and leave it for about 10–15 minutes.
6. Open the cyst and evacuate the laminated membrane, germinal layer and daughter cysts completely.
7. Inspect the cavity for bile leaks and suture-ligate any cystobiliary openings; intraoperative cholangiography or a methylene blue test helps where communication is suspected.
8. Manage the residual cavity by partial pericystectomy and deroofing, omentoplasty (filling the cavity with pedicled omentum), capitonnage (obliterating it with sutures) or external drainage; omentoplasty is associated with fewer cavity complications in several series.
9. Explore and clear the common bile duct if daughter cysts have ruptured into it, or arrange ERCP clearance.

**Conservative procedures** (endocystectomy with partial pericystectomy and cavity management) are quicker and safer in most hands. **Radical procedures** (total pericystectomy or formal liver resection) remove the pericyst and have lower recurrence rates but greater blood loss and morbidity; they suit peripheral cysts in centres with hepatobiliary expertise. Laparoscopic approaches are used for accessible anterior cysts in experienced hands. Hypertonic saline can cause hypernatraemia if absorbed in large volumes, and formalin is no longer used because of sclerosing cholangitis.`,
        },
        {
          title: `Lung and other sites`,
          content: `Pulmonary cysts are treated surgically, with the aim of preserving lung tissue: cystotomy or enucleation of the intact cyst, closure of bronchial openings and capitonnage of the cavity, with lobectomy only for destroyed lobes. PAIR is not used in the lung. Splenic cysts are usually managed by splenectomy or partial splenectomy; renal, bone and cerebral cysts follow the same principles of complete removal without spillage. Bone disease behaves like an infiltrating tumour and is particularly difficult to cure.`,
        },
        {
          title: `Follow-up and recurrence`,
          content: `Recurrence after surgery occurs in a minority of patients, usually from spillage or missed daughter cysts, and may appear years later. Patients are followed with ultrasound and, where useful, serology for several years. A cyst that changes from CE1 or CE3a to CE4 or CE5 on follow-up is responding; reappearance of fluid or daughter cysts indicates reactivation.`,
        },
      ],
    },
    {
      title: `Schistosomiasis of Surgical Importance`,
      content: `Schistosomes are blood flukes. Eggs passed in urine or faeces hatch in fresh water to release miracidia that infect specific freshwater snails; the snails release cercariae that penetrate intact human skin during bathing, fishing, farming, washing or swimming. The larvae (schistosomula) migrate through the lungs to the portal system, mature and pair, then migrate to their final venous sites: **S. haematobium** to the vesical and pelvic venous plexuses, **S. mansoni** to the inferior mesenteric veins. The adult worms live for years and cause little harm themselves; disease results from **eggs trapped in tissues**, which provoke granulomatous inflammation and then fibrosis. Both species are endemic in Nigeria, where dams, irrigation schemes and rivers maintain transmission and school-age children carry the heaviest burdens.`,
      subsections: [
        {
          title: `Urinary schistosomiasis`,
          content: `- **Early disease**: terminal haematuria in children and adolescents, dysuria and frequency. In some endemic communities haematuria in boys has historically been so common that it was regarded as normal.
- **Bladder changes**: granulomas, "sandy patches" at cystoscopy, polyps and ulcers, followed by fibrosis, contraction and calcification. A plain radiograph may show a thin, curvilinear calcified bladder outline.
- **Ureteric disease**: strictures of the lower ureters, ureteric calcification, vesicoureteric reflux, hydroureter and hydronephrosis, which can progress to renal failure.
- **Secondary problems**: bacterial urinary infection, bladder stones and, in late disease, a contracted bladder.
- **Bladder cancer**: chronic S. haematobium infection is a recognised cause of bladder carcinoma, characteristically **squamous cell carcinoma**, arising at a younger age than urothelial carcinoma and often presenting late with a large mass. Any adult from an endemic area with persistent haematuria needs cystoscopy.
- **Genital schistosomiasis**: in women, lesions of the cervix and vagina that cause contact bleeding, infertility and increased susceptibility to HIV; in men, haematospermia and involvement of the seminal vesicles and prostate.

Diagnosis is by microscopy of terminal or midday urine (filtration or sedimentation) for terminal-spined eggs, dipstick haematuria as a screening tool, ultrasound of the bladder and upper tracts, and cystoscopy with biopsy. Treatment is praziquantel, which kills adult worms and halts egg deposition; established fibrosis and strictures need surgical correction such as ureteric reimplantation, ileal ureteric replacement or bladder augmentation in specialist hands.`,
        },
        {
          title: `Hepatosplenic schistosomiasis`,
          content: `In S. mansoni infection, eggs swept into the portal venules lodge in the presinusoidal portal tracts and provoke periportal fibrosis, classically called **Symmers' pipestem fibrosis**. The result is **presinusoidal portal hypertension with well-preserved hepatocellular function**:

- Massive splenomegaly and hypersplenism.
- Oesophagogastric varices and upper gastrointestinal haemorrhage, often in adolescents and young adults.
- Ascites, jaundice and encephalopathy are uncommon unless there is coexistent viral hepatitis or alcohol-related disease, or very advanced disease.
- Ultrasound shows thickened echogenic periportal bands; WHO's Niamey protocol standardises the grading of periportal fibrosis.

Management follows general portal hypertension principles: resuscitation, endoscopic band ligation or sclerotherapy for bleeding varices, and non-selective beta-blockers for secondary prophylaxis, together with praziquantel. Because liver function is preserved, these patients tolerate surgery well; **splenectomy with oesophagogastric devascularisation** (the Hassab operation) has been widely used in endemic countries for recurrent bleeding, and shunts are now less used because of encephalopathy. Portal hypertension is covered in detail in a separate library article.`,
        },
        {
          title: `Intestinal and other manifestations`,
          content: `- Colorectal granulomas and inflammatory polyps, causing bloody diarrhoea, anaemia, protein loss and occasionally intussusception or rectal prolapse.
- Schistosomal appendicitis: eggs are a recognised finding in appendicectomy specimens from endemic areas.
- Ectopic eggs causing spinal cord granulomas (transverse myelitis or cauda equina syndrome), which may present to the neurosurgeon.
- Pulmonary hypertension from eggs embolising to the lungs after portosystemic collaterals develop.
- Salmonella infections become chronic and relapsing in patients with schistosomiasis because the bacteria colonise the worms.`,
        },
      ],
    },
    {
      title: `Lymphatic Filariasis: Surgical Aspects`,
      content: `In Nigeria lymphatic filariasis is caused by **Wuchereria bancrofti**, transmitted by Anopheles and Culex mosquitoes. Adult worms live in the lymphatic vessels and lymph nodes, where they cause lymphangiectasia, lymphatic dysfunction and, after the worms die, inflammatory reactions. The bacterial endosymbiont **Wolbachia**, essential to the worm's survival, contributes to inflammation and is a target of doxycycline. Recurrent acute attacks of adenolymphangitis, often associated with secondary bacterial infection through skin cracks, drive progression of lymphoedema.

The surgical manifestations are:

- **Hydrocele**: the commonest chronic manifestation in men in endemic areas, often bilateral, large and associated with a thickened tunica and sometimes chylous fluid.
- **Lymphoedema and elephantiasis** of the legs, scrotum, penis, arms or breast; its staging and management are covered in the library article on lymphoedema.
- **Chylocele** (chyle in the tunica vaginalis) and **chyluria** (milky urine from rupture of dilated lymphatics into the renal pelvis), which can cause protein and fat loss.
- **Lymph scrotum** with leaking vesicles, and inguinal lymphadenopathy that may be mistaken for an irreducible hernia.`,
      subsections: [
        {
          title: `Filarial hydrocele surgery`,
          content: `Filarial hydroceles are usually large, with a thick, fibrotic tunica, adhesions and sometimes calcified plaques. **Excision of the sac** (with careful haemostasis) is preferred to eversion (Jaboulay) or plication (Lord) procedures, which are designed for thin-walled idiopathic hydroceles and are associated with higher recurrence in filarial disease. Haematoma and infection are the main complications, so meticulous haemostasis, a scrotal support and, where needed, a drain are important. WHO has published guidance on hydrocele surgery in endemic areas to standardise outcomes, as hydrocelectomy is a key part of morbidity management in national elimination programmes. Associated inguinal hernia should be looked for and repaired.`,
        },
        {
          title: `Diagnosis and drug treatment`,
          content: `- Circulating filarial antigen tests (rapid card or strip tests) detect W. bancrofti infection at any time of day and are used in surveys.
- Night blood microscopy for microfilariae reflects the nocturnal periodicity of W. bancrofti in Africa.
- Ultrasound of the scrotum may show the moving adult worms, the "filarial dance sign".
- In Nigeria, where onchocerciasis is co-endemic, mass drug administration uses **ivermectin with albendazole**. Diethylcarbamazine is avoided where onchocerciasis is present because it can cause severe eye and skin reactions, and caution is needed in areas with heavy Loa loa infection.
- Doxycycline (commonly 200 mg daily for 4–6 weeks) kills Wolbachia and, slowly, the adult worm. Early small trials suggested benefit in early lymphoedema and hydrocele, but later and larger trials have not consistently confirmed a clinical benefit, so it is not a substitute for limb care or surgery. It is contraindicated in pregnancy and young children.
- Drugs do not reverse an established hydrocele: that needs surgery.
- **Chyluria** is managed first with a low-fat diet supplemented with medium-chain triglycerides and high fluid intake; persistent or heavy chyluria may be treated by cystoscopic instillation of sclerosants into the renal pelvis (povidone-iodine or silver nitrate are used), and refractory cases by surgical disconnection of the renal lymphatics in specialist centres.`,
        },
      ],
    },
    {
      title: `Dracunculiasis, Tungiasis and Myiasis`,
      content: `These parasites present to the surgeon as lesions of the skin and subcutaneous tissues, usually of the feet and legs, and their importance lies largely in secondary infection, tetanus and disability.`,
      subsections: [
        {
          title: `Dracunculiasis (guinea worm disease)`,
          content: `Humans are infected by drinking water containing copepods (water fleas) that carry the larvae. After about a year the gravid female worm, up to around a metre long, migrates to the subcutaneous tissues, usually of the lower leg or foot, and forms a painful blister that bursts when the limb is immersed in water, releasing larvae to continue the cycle. Although Nigeria has been certified free of transmission, older patients may still have calcified worms on radiographs, and the disease is important historically and in examinations.

Management:

- There is no drug that kills the worm; anthelmintics do not help.
- Clean the lesion and extract the worm slowly by **winding a few centimetres a day onto a small stick**, taking days to weeks; breaking the worm causes intense inflammation and abscess formation.
- Give tetanus prophylaxis and treat secondary bacterial infection, cellulitis and septic arthritis.
- Surgical extraction under local anaesthesia before emergence and drainage of abscesses may be needed.
- Prevention by filtering drinking water, protecting water sources and preventing infected people from entering water led to elimination.`,
        },
        {
          title: `Tungiasis`,
          content: `Tunga penetrans, the sand flea or jigger, burrows into the skin, usually around the toenails, the soles and the heels, where the female swells with eggs to the size of a pea. It is common in poor rural communities with sandy floors and among people who walk barefoot. Lesions are itchy, then painful; heavy infestation causes fissuring, ulceration, nail loss, deformity, difficulty walking and secondary infection, including tetanus.

Treatment is sterile extraction of the intact flea with a needle or curette, cleaning and dressing of the cavity, tetanus prophylaxis and treatment of bacterial infection. Topical dimeticone preparations are effective for heavy infestations. Prevention includes footwear, sealed floors and treatment of animal reservoirs.`,
        },
        {
          title: `Myiasis`,
          content: `Myiasis is infestation of living tissue by fly larvae (maggots). In West Africa the tumbu fly (Cordylobia anthropophaga) lays eggs on clothes dried on the ground; the larvae penetrate the skin and form boil-like (furuncular) lesions with a central breathing pore. **Wound myiasis** occurs in neglected wounds, ulcers and fungating tumours, especially in elderly, disabled or debilitated patients.

Furuncular lesions are treated by occluding the pore with petroleum jelly or a similar substance, which forces the larva to the surface for extraction; surgical extraction is occasionally needed. Infested wounds need removal of all larvae, debridement and regular dressing. Larval therapy using sterile Lucilia sericata maggots is a deliberate and controlled treatment for sloughy wounds and must not be confused with myiasis.`,
        },
      ],
    },
    {
      title: `Other Parasites the Surgeon Meets`,
      content: `Several other parasites are encountered less often but carry important surgical lessons.`,
      subsections: [
        {
          title: `Cysticercosis`,
          content: `Humans swallowing T. solium eggs (from a human tapeworm carrier, through faecal contamination) develop cysticerci in muscle, subcutaneous tissue, the eye and the brain. **Neurocysticercosis** is a leading cause of acquired epilepsy in pig-rearing communities worldwide. Surgical relevance includes obstructive hydrocephalus from intraventricular cysts or arachnoiditis (treated by ventriculoperitoneal shunting or endoscopic cyst removal), large cysts with mass effect and spinal cysts. Viable parenchymal cysts are treated with albendazole under corticosteroid cover (the IDSA/ASTMH guideline advises albendazole alone for one or two viable cysts and albendazole plus praziquantel for more than two) to control the inflammatory reaction to dying cysts; antiparasitic drugs are withheld in cysticercal encephalitis and used with caution when hydrocephalus is untreated. Subcutaneous nodules may be excised for diagnosis. The adult tapeworm in the intestine (taeniasis) is treated with praziquantel or niclosamide.`,
        },
        {
          title: `Strongyloides in the surgical patient`,
          content: `Strongyloides stercoralis is unusual among helminths in being able to complete its life cycle within the host (autoinfection), so infection can persist for decades. In patients given **corticosteroids** or other immunosuppressants, or with HTLV-1 infection, autoinfection may accelerate into **hyperinfection or disseminated strongyloidiasis**: larvae penetrate the bowel wall in huge numbers, carrying enteric bacteria and causing Gram-negative septicaemia, meningitis, pneumonitis, ileus and mortality that is very high. Surgeons see this in patients given steroids for chronic obstructive airway disease, malignancy or transplantation, and the ileus or peritonitis may be mistaken for a surgical abdomen. Patients from endemic areas who are about to receive high-dose or prolonged corticosteroids should be screened (serology, stool examination) or treated empirically with ivermectin 200 micrograms/kg orally once daily for 1–2 days. Established hyperinfection needs daily ivermectin until larvae clear, broad-spectrum antibiotics for the enteric sepsis and, wherever possible, reduction of the immunosuppression.`,
        },
        {
          title: `Liver flukes and rarer biliary parasites`,
          content: `Clonorchis sinensis and Opisthorchis species, acquired by eating raw freshwater fish, are endemic in East and Southeast Asia but not in Nigeria; they cause biliary obstruction, recurrent pyogenic cholangitis, intrahepatic stones and cholangiocarcinoma, and are treated with praziquantel. Fasciola hepatica and F. gigantica, acquired from watercress and other aquatic plants in sheep and cattle-rearing areas, cause a febrile hepatic phase with eosinophilia and later biliary obstruction; triclabendazole is the drug of choice and ERCP removes flukes from the bile duct. Fasciola gigantica infection of cattle is common in parts of Nigeria, but confirmed human cases are rarely reported.`,
        },
        {
          title: `Worms in the appendix, rectum and skin`,
          content: `- **Enterobius vermicularis** (threadworm) is a frequent incidental finding in appendicectomy specimens. Its role in causing appendicitis is debated; it may cause appendicular colic without inflammation. The patient and household are treated with albendazole or mebendazole, repeated after two weeks.
- **Trichuris trichiura** (whipworm) in heavy infection causes chronic dysentery, anaemia, growth retardation and **rectal prolapse** in children, sometimes with worms visible on the prolapsed mucosa. Treatment of the worms usually allows the prolapse to resolve without surgery.
- **Hookworm** (Necator americanus and Ancylostoma duodenale) causes chronic intestinal blood loss and iron deficiency anaemia, which matters in preoperative optimisation, especially in children and pregnant women.
- **Onchocerca volvulus** forms firm subcutaneous nodules over bony prominences that may be excised (nodulectomy) for diagnosis, and causes "hanging groin", which can be mistaken for hernia.
- **Loa loa** (the African eye worm), found in the rainforest belt of southern Nigeria and Central Africa, causes transient "Calabar swellings" and may be seen crossing the conjunctiva, from where it can be removed under local anaesthesia. Its importance to the surgeon is pharmacological: heavy Loa loa microfilaraemia is a contraindication to ivermectin and diethylcarbamazine because of the risk of encephalopathy.`,
        },
      ],
    },
    {
      title: `Antiparasitic Drugs and Perioperative Care`,
      content: `The surgeon must be comfortable prescribing the common antiparasitic drugs and must recognise how parasitic infection affects perioperative care. Doses below are standard adult or weight-based regimens drawn from WHO and national guidance; local formularies and guidelines may differ and should be checked, particularly for children and in pregnancy.`,
      subsections: [
        {
          title: `Common antiparasitic regimens`,
          content: `| Drug | Main surgical uses | Usual regimen | Important cautions |
|---|---|---|---|
| Albendazole | Ascaris, hookworm, Trichuris, Enterobius, CE, cysticercosis | 400 mg orally single dose for soil-transmitted helminths (200 mg at 12–23 months); 10–15 mg/kg/day in two doses for CE | Avoid in first trimester; monitor LFTs and FBC on long courses |
| Mebendazole | Soil-transmitted helminths | 500 mg orally single dose or 100 mg twice daily for 3 days | Avoid in first trimester |
| Pyrantel pamoate | Ascaris, Enterobius | 10–11 mg/kg orally single dose (maximum 1 g) | Paralyses worms; useful in partial obstruction where available; do not combine with piperazine (antagonistic) |
| Piperazine | Ascaris obstruction (traditional) | Weight-based single or short course | Flaccid paralysis; limited availability; neurotoxicity in renal failure |
| Metronidazole | Invasive amoebiasis | 750 mg orally three times daily for 7–10 days; children 35–50 mg/kg/day in three doses | Metallic taste, disulfiram-like reaction with alcohol |
| Tinidazole | Invasive amoebiasis | 2 g orally once daily for 3–5 days | Avoid in first trimester |
| Paromomycin or diloxanide furoate | Luminal clearance after amoebiasis | Paromomycin 25–35 mg/kg/day in three doses for 7 days; diloxanide 500 mg three times daily for 10 days | Give after the tissue agent |
| Praziquantel | Schistosomiasis, liver flukes, taeniasis, cysticercosis | 40 mg/kg orally single dose for schistosomiasis | Avoid in ocular cysticercosis; WHO permits use in pregnancy |
| Ivermectin | Strongyloides, onchocerciasis, LF mass treatment | 200 micrograms/kg orally once daily for 1–2 days for Strongyloides (daily and prolonged in hyperinfection); 150–200 micrograms/kg single dose in MDA | Encephalopathy risk with heavy Loa loa infection; not given under 15 kg body weight or in pregnancy |
| Triclabendazole | Fascioliasis | 10 mg/kg orally, one or two doses | Biliary colic as flukes die |
| Doxycycline | Anti-Wolbachia therapy in filariasis | 200 mg orally daily for 4–6 weeks | Not in pregnancy or young children |`,
        },
        {
          title: `Perioperative considerations`,
          content: `- **Anaemia and malnutrition**: hookworm, schistosomiasis and heavy Ascaris or Trichuris infections cause iron deficiency anaemia and hypoalbuminaemia; optimise before elective surgery and deworm where appropriate.
- **Worm migration**: fever, starvation and anaesthesia stimulate adult Ascaris to migrate. Worms may be vomited or aspirated at induction, block nasogastric or endotracheal tubes, emerge through anastomoses, drain sites or wounds, or enter the bile duct after surgery. A heavily infected child undergoing elective surgery benefits from deworming beforehand, and many surgeons give an anthelmintic after any laparotomy in which worms are found.
- **Anastomotic leak by worms**: a worm can penetrate a fresh suture line; if worms are present, clear them from the bowel at operation where feasible and treat promptly after surgery.
- **Strongyloides before steroids or immunosuppression**: screen or treat empirically with ivermectin.
- **Hydatid anaphylaxis**: an unexpected cystic liver lesion at laparotomy should be treated as possibly hydatid until proven otherwise; do not incise it without isolating the field.
- **Amoebiasis and steroids**: exclude amoebiasis before giving steroids for presumed inflammatory bowel disease.
- **Portal hypertension**: patients with schistosomal splenomegaly may have hypersplenism with thrombocytopenia and large collateral veins that bleed at any abdominal operation.
- **Tetanus**: wounds associated with guinea worm, tungiasis and myiasis are tetanus-prone; check immunisation and give prophylaxis.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `The burden of surgical parasitosis falls hardest on children, pregnant women and the rural poor, often in places where diagnostic and therapeutic resources are least available.`,
      subsections: [
        {
          title: `Children`,
          content: `- Children carry the highest worm burdens and present with ascaris bolus obstruction, volvulus, intussusception, biliary ascariasis, trichuris rectal prolapse and urinary schistosomiasis.
- Dehydration, hypokalaemia, hypoglycaemia, anaemia and malnutrition are common and must be corrected before surgery.
- Doses are weight-based; albendazole and mebendazole are not given below 12 months in WHO deworming guidance.
- Amoebic colitis in children is more likely to be fulminant, and amoebic liver abscess, though less common than in adults, occurs and may be misdiagnosed as pneumonia.
- School-based deworming and schistosomiasis programmes have reduced the frequency of severe complications where they are sustained.`,
        },
        {
          title: `Pregnancy`,
          content: `- WHO recommends treating soil-transmitted helminths in pregnant women after the first trimester with single-dose albendazole or mebendazole in endemic areas, mainly to reduce anaemia.
- Praziquantel can be given to pregnant and lactating women with schistosomiasis according to WHO guidance.
- Metronidazole is generally considered acceptable in pregnancy when invasive amoebiasis requires it; fulminant amoebic colitis is more common and more lethal in pregnancy.
- Albendazole for CE is contraindicated in early pregnancy; non-urgent hydatid surgery is usually deferred until the second trimester or after delivery unless a complication forces earlier intervention.
- Ivermectin and doxycycline are avoided in pregnancy.`,
        },
        {
          title: `The elderly and immunocompromised`,
          content: `- An amoebic liver abscess, an inactive hydatid cyst or a schistosomal bladder lesion in an older patient may mimic malignancy; conversely, a necrotic hepatoma or bladder cancer may be mistaken for parasitic disease. Tissue diagnosis matters.
- Older patients are more likely to have comorbidities that limit major hydatid surgery, favouring albendazole, percutaneous treatment or watch-and-wait.
- People living with HIV, transplant recipients and those on steroids are at risk of disseminated strongyloidiasis and may have atypical presentations of other parasitic infections.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `- **Ultrasound is the cornerstone**: it diagnoses worm obstruction, biliary ascariasis, amoebic abscess, hydatid stage and schistosomal bladder and liver disease, guides aspiration and costs little. Every surgeon in an endemic area should develop basic point-of-care ultrasound skills.
- **A therapeutic trial** of metronidazole for a presumed amoebic abscess is reasonable where serology is unavailable, provided the patient is reassessed within 72 hours.
- **Simple laboratory tests** remain powerful: stool and urine microscopy, urine dipstick for haematuria, full blood count with eosinophil count and a liver panel.
- **Endoscopy and ERCP** are scarce outside major centres, so biliary ascariasis is more often managed conservatively or by open exploration, and variceal bleeding may need referral.
- **Scolicidal agents** such as hypertonic saline can be prepared locally from sterile sodium chloride, but concentration and sterility must be checked.
- **Referral**: complicated hydatid disease, schistosomal ureteric strictures and portal hypertension benefit from referral to hepatobiliary, urological or gastroenterology services.
- **Public health**: report cases, treat households, support mass drug administration, and advocate for water, sanitation and hygiene, safe slaughter practices and control of stray dogs. These measures, not surgery, have eliminated guinea worm from Nigeria and reduce every other condition in this lecture.`,
        },
        {
          title: `Prognosis`,
          content: `With timely treatment the prognosis of most surgical parasitoses is good. Uncomplicated ascaris obstruction and biliary ascariasis usually resolve without operation, and amoebic liver abscess responds to metronidazole in most patients. Mortality rises steeply with late presentation: gangrenous ascaris volvulus in a malnourished child, fulminant amoebic colitis, intrapericardial rupture of a left lobe abscess, ruptured hydatid cyst with anaphylaxis and disseminated strongyloidiasis all carry high mortality. Chronic schistosomiasis and filariasis cause lifelong disability through fibrosis, renal failure, bladder cancer, portal hypertension and lymphoedema, which is why early treatment and prevention are so valuable.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Surgical parasitosis comprises parasitic infections whose mechanical, suppurative, fibrotic or neoplastic complications need surgical diagnosis or treatment; in most of them antiparasitic drugs come first and surgery deals with what drugs cannot reverse.`,
    `Ascaris bolus obstruction is the commonest surgical complication of ascariasis, typically in children; partial obstruction usually settles with decompression, fluids and anthelmintic treatment.`,
    `At laparotomy for ascaris obstruction, milk the bolus into the colon; perform enterotomy on healthy bowel only if milking fails, and resect gangrenous bowel from volvulus or intussusception.`,
    `Biliary ascariasis is diagnosed by ultrasound, usually settles conservatively, and needs ERCP extraction if the worm remains, is dead or causes unresolving cholangitis or pancreatitis.`,
    `Amoebic liver abscess is usually a single right lobe abscess in an adult man, with sterile anchovy sauce contents; metronidazole cures most, followed by a luminal amoebicide.`,
    `Aspirate or drain an amoebic abscess for diagnostic doubt, failure to respond within 3–5 days, left lobe location, large size or impending rupture; pericardial rupture carries the highest mortality.`,
    `Never give steroids for bloody diarrhoea in an endemic area until amoebiasis has been excluded; fulminant amoebic colitis needs resection with stoma, not anastomosis.`,
    `Hepatic hydatid cysts are staged with the WHO-IWGE ultrasound classification (CL, CE1–CE5), which determines whether albendazole, PAIR, surgery or watch-and-wait is used.`,
    `Hydatid surgery depends on albendazole cover, isolation of the field with scolicide-soaked packs, closed decompression, complete removal of membranes and daughter cysts, closure of bile leaks and management of the cavity.`,
    `PAIR is for CE1 and CE3a cysts; never inject scolicide if the aspirate contains bile, because sclerosing cholangitis may follow.`,
    `S. haematobium causes bladder fibrosis, ureteric strictures and squamous cell carcinoma of the bladder; S. mansoni causes presinusoidal portal hypertension with preserved liver function.`,
    `Filarial hydrocele is the commonest chronic manifestation of lymphatic filariasis in men and is best treated by excision of the thickened sac; in Nigeria MDA uses ivermectin with albendazole.`,
    `Screen or empirically treat for Strongyloides before high-dose steroids in patients from endemic areas, to prevent fatal hyperinfection.`,
  ],

  examTips: [
    `When asked about a "worm mass" in a child, describe the conservative regimen first, then list the indications for surgery, and finish with the operative steps: milk, enterotomy if needed, resect if gangrenous, deworm afterwards.`,
    `For amoebic liver abscess, examiners want the distinction from pyogenic abscess (a table is ideal), the metronidazole regimen, the need for a luminal agent and a precise list of indications for aspiration.`,
    `Know the WHO-IWGE stages and be able to match each to treatment; "water lily sign" means CE3a, "honeycomb" or "rosette" means CE2, and calcified "eggshell" walls mean CE5.`,
    `In a hydatid viva, always mention telling the anaesthetist about anaphylaxis, scolicide-soaked packs, checking for bile before injecting scolicide, and perioperative albendazole.`,
    `For schistosomiasis, link the species to the venous plexus and the surgical consequence: S. haematobium and the bladder, S. mansoni and the portal system; name squamous cell carcinoma as the bladder cancer type.`,
    `If asked about guinea worm, state that Nigeria was certified free of transmission by WHO in 2013, that no drug kills the worm and that extraction is by slow winding onto a stick with tetanus prophylaxis.`,
  ],

  clinicalPearls: [
    `A child who vomits a worm and has a doughy mobile mass in the right iliac fossa has bolus obstruction until proven otherwise; ultrasound showing "railway track" echoes confirms it at the bedside.`,
    `Pain out of proportion to the signs in a patient with known ascariasis suggests a worm in the bile duct; a repeat ultrasound a few days later often shows that it has left.`,
    `Intercostal tenderness over the lower right ribs in a febrile young man is a classic sign of amoebic liver abscess.`,
    `The ultrasound cavity of a treated amoebic abscess may persist for months; treat the patient, not the scan.`,
    `Any unexpected cyst in the liver at laparotomy in a patient from a pastoral area should be treated as hydatid: pack the field and decompress through a closed system before opening it.`,
    `A teenager with massive splenomegaly, haematemesis and normal liver function in an endemic area probably has hepatosplenic schistosomiasis; they tolerate surgery and blood loss far better than a cirrhotic patient.`,
    `Haematuria in an adult who grew up in a schistosomiasis-endemic area needs cystoscopy, not just praziquantel; schistosomal squamous cell carcinoma presents late.`,
    `In fulminant amoebic colitis the serosa can look deceptively healthy over a necrotic mucosa; resect generously and do not anastomose.`,
  ],

  commonMistakes: [
    `Rushing a child with partial ascaris obstruction to theatre without a trial of conservative treatment, or conversely persisting with conservative care despite signs of strangulation.`,
    `Performing an enterotomy through oedematous or ischaemic bowel at the site of the bolus, instead of milking the worms onward or opening healthy proximal bowel.`,
    `Diagnosing amoebic liver abscess from a positive amoebic serology alone in an adult from an endemic area, and failing to consider pyogenic abscess or hepatoma.`,
    `Forgetting the luminal amoebicide after metronidazole, leaving intestinal cysts that cause relapse and transmission.`,
    `Aspirating a cystic liver lesion "to see what it is" without considering hydatid disease, risking anaphylaxis and peritoneal seeding.`,
    `Injecting scolicide into a hydatid cyst that communicates with the biliary tree, causing sclerosing cholangitis.`,
    `Operating on inactive CE4 or CE5 hydatid cysts that would be better left alone.`,
    `Giving corticosteroids for presumed ulcerative colitis without excluding amoebiasis, or to a patient from an endemic area without considering Strongyloides.`,
    `Treating haematuria in an adult from an endemic area with praziquantel alone without cystoscopic evaluation for bladder cancer.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on tropical surgery and the liver.`,
    `Farrar J, Hotez PJ, Junghanss T, Kang G, Lalloo D, White NJ, editors. Manson's Tropical Diseases. 23rd ed. London: Saunders Elsevier; 2014.`,
    `White AC Jr, Coyle CM, Rajshekhar V, et al. Diagnosis and treatment of neurocysticercosis: 2017 clinical practice guidelines by the Infectious Diseases Society of America (IDSA) and the American Society of Tropical Medicine and Hygiene (ASTMH). Clin Infect Dis. 2018;66(8):e49–e75.`,
    `Brunetti E, Kern P, Vuitton DA; Writing Panel for the WHO-IWGE. Expert consensus for the diagnosis and treatment of cystic and alveolar echinococcosis in humans. Acta Trop. 2010;114(1):1–16.`,
    `WHO Informal Working Group on Echinococcosis. International classification of ultrasound images in cystic echinococcosis for application in clinical and field epidemiological settings. Acta Trop. 2003;85(2):253–261.`,
    `Stanley SL Jr. Amoebiasis. Lancet. 2003;361(9362):1025–1034.`,
    `Haque R, Huston CD, Hughes M, Houpt E, Petri WA Jr. Amebiasis. N Engl J Med. 2003;348(16):1565–1573.`,
    `Khuroo MS. Ascariasis. Gastroenterol Clin North Am. 1996;25(3):553–577.`,
    `Colley DG, Bustinduy AL, Secor WE, King CH. Human schistosomiasis. Lancet. 2014;383(9936):2253–2264.`,
    `World Health Organization. Guideline: preventive chemotherapy to control soil-transmitted helminth infections in at-risk population groups. Geneva: WHO; 2017.`,
    `World Health Organization. Surgical approaches to the urogenital manifestations of lymphatic filariasis: report from an informal consultation. Geneva: WHO; 2002.`,
    `Bethony J, Brooker S, Albonico M, et al. Soil-transmitted helminth infections: ascariasis, trichuriasis, and hookworm. Lancet. 2006;367(9521):1521–1532.`,
    `Mejia R, Nutman TB. Screening, prevention, and treatment for hyperinfection syndrome and disseminated infections caused by Strongyloides stercoralis. Curr Opin Infect Dis. 2012;25(4):458–463.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 6-year-old boy from a rural community presents with 2 days of colicky abdominal pain and bilious vomiting; he vomited a long worm this morning. He is still passing flatus. The abdomen is mildly distended and soft, with a mobile, doughy mass in the right iliac fossa. Pulse 110/min, no peritonism. Ultrasound shows parallel echogenic strips in dilated small bowel. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and enterotomy to remove the worms`,
        `Oral albendazole and discharge home with review in a week`,
        `Nasogastric decompression, intravenous fluids and close observation`,
        `Colonoscopy to extract the worms`,
        `Barium enema to reduce the bolus`,
      ],
      correctAnswer: 2,
      explanation: `This is partial ascaris bolus obstruction without features of strangulation: flatus is passing, the abdomen is soft and there is no peritonism. Most such cases settle with nil by mouth, nasogastric decompression, fluids with potassium and an anthelmintic once the obstruction eases. Immediate laparotomy is reserved for complete or complicated obstruction or failure of conservative care. Discharging the child with albendazole ignores obstruction and dehydration. Colonoscopy cannot reach an ileal bolus, and a barium enema reduces intussusception, not a worm bolus.`,
    },
    {
      id: 'q2',
      question: `A 5-year-old girl with suspected ascaris obstruction was managed conservatively for 24 hours. She now has absolute constipation, increasing distension, fever and tenderness with guarding in the right iliac fossa. At laparotomy a segment of ileum containing a worm bolus has twisted through 360 degrees and is black and non-viable. What is the most appropriate operative step?`,
      options: [
        `Resect the gangrenous segment with its worms, with anastomosis or stoma according to the child's condition`,
        `Untwist the loop and milk the worms into the colon, leaving the bowel in place`,
        `Perform an enterotomy over the bolus and remove the worms, then close the bowel`,
        `Untwist the loop and perform a second-look laparotomy in 48 hours without resection`,
        `Close the abdomen and give piperazine through the nasogastric tube`,
      ],
      correctAnswer: 0,
      explanation: `Ascaris volvulus with frank gangrene requires resection of the non-viable bowel, which removes the worm bolus with it. Primary anastomosis suits a stable child, whereas a stoma is safer in the septic, unstable or severely malnourished child. Milking and enterotomy are appropriate for viable bowel only; enterotomy through gangrenous bowel invites leak and peritonitis. A planned second look is for doubtful viability, not obvious gangrene, and closing the abdomen with piperazine leaves dead bowel in situ.`,
    },
    {
      id: 'q3',
      question: `During laparotomy for ascaris obstruction in an 8-year-old, the bowel is viable and a firm worm bolus is found in the terminal ileum. Several attempts at gentle milking fail to move it into the caecum. What is the best next step?`,
      options: [
        `Resect the terminal ileum containing the bolus with ileocolic anastomosis`,
        `Perform an enterotomy directly over the bolus in the terminal ileum`,
        `Inject hypertonic saline into the bowel lumen and close the abdomen`,
        `Make an enterotomy in healthy bowel proximal to the bolus, extract the worms and close transversely`,
        `Perform an ileostomy above the bolus`,
      ],
      correctAnswer: 3,
      explanation: `When milking fails in viable bowel, the worms are extracted through an enterotomy placed in healthy, non-oedematous bowel proximal to the bolus, which is then closed transversely to avoid narrowing. The bowel directly over the bolus is often congested and thinned, so an enterotomy there is more likely to leak. Resection is unnecessary when the bowel is viable. Injecting saline and closing leaves the obstruction unrelieved, and an ileostomy is an excessive procedure that does not treat the bolus.`,
    },
    {
      id: 'q4',
      question: `A 32-year-old woman who had an endoscopic sphincterotomy for gallstones two years ago presents with sudden, severe epigastric pain radiating to the back. She writhes in pain but the abdomen is soft with mild epigastric tenderness. Bilirubin and amylase are normal. Ultrasound shows a long, echogenic, non-shadowing tubular structure that moves within the common bile duct. What is the most appropriate initial management?`,
      options: [
        `Immediate ERCP with basket extraction`,
        `Conservative treatment with analgesia, antispasmodics and fluids, and repeat ultrasound`,
        `Emergency common bile duct exploration`,
        `Laparoscopic cholecystectomy`,
        `Percutaneous transhepatic biliary drainage`,
      ],
      correctAnswer: 1,
      explanation: `This is biliary ascariasis, made more likely by her previous sphincterotomy, which leaves the ampulla patulous. Without cholangitis or pancreatitis, conservative care is appropriate because most worms leave the duct spontaneously within days, confirmed by repeat ultrasound; an anthelmintic is given once the episode settles. ERCP extraction is for persistent or dead worms, or unresolving cholangitis or pancreatitis. Duct exploration is for failed or unavailable endoscopy, cholecystectomy addresses gallbladder disease, and percutaneous drainage has no role.`,
    },
    {
      id: 'q5',
      question: `A 40-year-old trader presents with 10 days of fever and right upper quadrant pain. He has tender hepatomegaly and intercostal tenderness. WBC 16 × 10⁹/L with neutrophilia, eosinophils normal. Ultrasound shows a single 6 cm hypoechoic, round lesion in the posterosuperior right lobe abutting the capsule, with no wall echo. What is the most appropriate first-line treatment?`,
      options: [
        `Open surgical drainage`,
        `Albendazole 400 mg twice daily`,
        `Percutaneous catheter drainage followed by antibiotics`,
        `PAIR with hypertonic saline`,
        `Metronidazole 750 mg orally three times daily for 7–10 days, then a luminal amoebicide`,
      ],
      correctAnswer: 4,
      explanation: `The profile (young adult man, single posterosuperior right lobe lesion abutting the capsule, neutrophilia without eosinophilia) is typical of amoebic liver abscess. Metronidazole cures most uncomplicated abscesses, and a luminal amoebicide such as paromomycin or diloxanide eradicates intestinal cysts. Drainage, percutaneous or open, is reserved for specific indications such as failure to respond or a left lobe abscess. Albendazole and PAIR are hydatid treatments and are inappropriate for an amoebic abscess.`,
    },
    {
      id: 'q6',
      question: `A 35-year-old man has been on intravenous metronidazole for an amoebic liver abscess for 5 days. He remains febrile with worsening pain. Repeat ultrasound shows the abscess in segment III of the left lobe has enlarged to 8 cm. What is the most appropriate next step?`,
      options: [
        `Ultrasound-guided aspiration or catheter drainage of the abscess`,
        `Add chloroquine and continue observation for another week`,
        `Switch to oral tinidazole and discharge`,
        `Start albendazole for possible hydatid disease`,
        `Left hemihepatectomy`,
      ],
      correctAnswer: 0,
      explanation: `Two drainage indications coexist: failure to respond after 3–5 days of metronidazole and a left lobe abscess, which risks rupture into the pericardium with tamponade. Ultrasound-guided aspiration or catheter drainage is indicated, and the aspirate should be cultured to exclude secondary infection. Adding chloroquine and continuing to observe delays drainage in an enlarging left lobe abscess. Discharging a deteriorating patient is unsafe. Albendazole is unjustified by the imaging, and hepatectomy is unnecessary.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old man treated for an amoebic liver abscess 3 weeks ago is now afebrile, eating well and pain-free. Follow-up ultrasound shows a residual 5 cm hypoechoic cavity at the same site. What is the most appropriate action?`,
      options: [
        `Percutaneous aspiration of the residual cavity`,
        `Repeat a full course of metronidazole`,
        `Ensure a luminal amoebicide has been given and continue clinical follow-up`,
        `Laparoscopic deroofing of the cavity`,
        `CT-guided biopsy to exclude malignancy`,
      ],
      correctAnswer: 2,
      explanation: `The ultrasound cavity of a treated amoebic abscess commonly persists for months after clinical cure, so radiological persistence in a well patient is not an indication for further intervention. What matters is completion of treatment, including a luminal amoebicide to prevent relapse, and clinical review. Aspiration and deroofing expose the patient to needless procedures. Repeating metronidazole is unnecessary when he has responded, and biopsy is unjustified without features suggesting another diagnosis.`,
    },
    {
      id: 'q8',
      question: `A 38-year-old man with a known 9 cm left lobe amoebic liver abscess suddenly develops central chest pain and breathlessness. He is hypotensive with a raised jugular venous pressure and muffled heart sounds. What is the most urgent intervention?`,
      options: [
        `Chest drain insertion on the right side`,
        `Urgent CT of the chest and abdomen`,
        `Emergency laparotomy and drainage of the liver abscess`,
        `Increase metronidazole to the intravenous route and observe`,
        `Emergency pericardiocentesis`,
      ],
      correctAnswer: 4,
      explanation: `Rupture of a left lobe amoebic abscess into the pericardium causes cardiac tamponade, shown here by Beck's triad. The immediate life-saving step is pericardiocentesis, followed by drainage of the abscess and pericardium with continued metronidazole. A right chest drain treats rupture into the pleura, which is not this picture. CT delays treatment in a shocked patient. Laparotomy before relieving tamponade risks cardiac arrest, and observation alone is inappropriate.`,
    },
    {
      id: 'q9',
      question: `A 28-year-old woman from an endemic area presents with 3 weeks of bloody diarrhoea. A colonoscopy elsewhere was reported as "colitis, possibly ulcerative colitis", and prednisolone was started. She now has a distended abdomen, fever and tachycardia, and the radiograph shows a dilated transverse colon. What is the most likely explanation for her deterioration?`,
      options: [
        `Clostridioides difficile infection caused by the colonoscopy`,
        `Fulminant amoebic colitis aggravated by corticosteroids`,
        `Ischaemic colitis`,
        `Toxic megacolon caused by Schistosoma mansoni`,
        `Typhoid ileal perforation`,
      ],
      correctAnswer: 1,
      explanation: `Invasive amoebiasis is easily mistaken for ulcerative colitis, and corticosteroids precipitate fulminant necrotising amoebic colitis and toxic megacolon. Amoebiasis must be excluded before steroids are given for colitis in an endemic area. Clostridioides difficile usually follows antibiotics, not colonoscopy. Ischaemic colitis is unusual in a young woman. Schistosomal colonic disease causes polyps and chronic bleeding rather than toxic dilatation, and typhoid perforation affects the ileum with peritonitis, not colonic dilatation.`,
    },
    {
      id: 'q10',
      question: `At laparotomy for fulminant amoebic colitis, a 30-year-old man has multiple areas of colonic necrosis with two sealed perforations in the caecum and transverse colon. The colon is oedematous and friable. Which operation is most appropriate?`,
      options: [
        `Oversewing of the perforations and peritoneal lavage`,
        `Right hemicolectomy with primary ileocolic anastomosis`,
        `Defunctioning loop ileostomy alone`,
        `Subtotal colectomy with end ileostomy and closure or exteriorisation of the distal stump`,
        `Caecostomy tube and drainage`,
      ],
      correctAnswer: 3,
      explanation: `The colon in fulminant amoebic colitis is diffusely friable with hidden areas of necrosis, so the safest operation is resection of all involved colon, usually subtotal colectomy, with an end ileostomy and no anastomosis. Oversewing perforations fails because sutures cut through necrotic bowel. A right hemicolectomy leaves diseased transverse colon and risks anastomotic breakdown. A loop ileostomy or caecostomy leaves necrotic, perforated bowel in place, which continues to cause sepsis.`,
    },
    {
      id: 'q11',
      question: `A 34-year-old herdsman from northern Nigeria has a 7 cm unilocular anechoic cyst in the right lobe of the liver. The wall shows a double line, and fine echogenic particles settle when the patient turns ("snowflake sign"). Hydatid serology is positive. There is no biliary dilatation. According to the WHO-IWGE consensus, which is the preferred treatment?`,
      options: [
        `PAIR under albendazole cover`,
        `Albendazole alone for 3 months`,
        `Watch and wait with ultrasound every 6 months`,
        `Right hepatectomy`,
        `Percutaneous catheter drainage without scolicide`,
      ],
      correctAnswer: 0,
      explanation: `A unilocular anechoic cyst with a double-line wall and hydatid sand is a WHO CE1 cyst, which is active. For CE1 or CE3a cysts of 5–10 cm the WHO-IWGE consensus favours PAIR under albendazole cover. Albendazole alone is preferred for cysts under 5 cm. Watch and wait is for inactive CE4 and CE5 cysts. Formal hepatectomy is unnecessary for an uncomplicated cyst of this size, and drainage without scolicide risks recurrence and seeding.`,
    },
    {
      id: 'q12',
      question: `During PAIR of a hepatic hydatid cyst, the first aspirate is yellow-green, and a dipstick confirms bilirubin. What should the operator do next?`,
      options: [
        `Inject 95% ethanol, which is safe in the biliary tree`,
        `Inject 20% hypertonic saline and leave it for 15 minutes`,
        `Abandon scolicide injection and plan surgical treatment of the cystobiliary communication`,
        `Inject formalin to sclerose the biliary radicle`,
        `Leave a catheter on free drainage and inject scolicide the next day`,
      ],
      correctAnswer: 2,
      explanation: `Bile in the aspirate means the cyst communicates with the biliary tree. Any scolicide, whether hypertonic saline, ethanol or formalin, can then enter the ducts and cause chemical sclerosing cholangitis, so injection is contraindicated. The procedure should be abandoned and the cyst treated surgically, with suture-ligation of the biliary openings, under albendazole cover. Formalin is obsolete for this reason, and delaying scolicide injection by a day does not remove the communication.`,
    },
    {
      id: 'q13',
      question: `A 50-year-old man has an incidental 6 cm liver lesion with a thick, arch-shaped calcified wall and a solid heterogeneous interior on ultrasound. He is asymptomatic, liver function tests are normal and hydatid serology is weakly positive. What is the best management?`,
      options: [
        `PAIR with hypertonic saline`,
        `Total pericystectomy`,
        `Albendazole for 6 months`,
        `Percutaneous catheter drainage`,
        `Watch and wait with periodic ultrasound follow-up`,
      ],
      correctAnswer: 4,
      explanation: `A cyst with a thick calcified wall and solid contents is WHO stage CE5, an inactive cyst in which the parasite is dead or dying. The WHO-IWGE consensus recommends watch and wait for uncomplicated CE4 and CE5 cysts, because intervention adds risk without benefit. PAIR and catheter drainage are inappropriate for solid contents. Pericystectomy is a major operation offering no benefit for an inactive, asymptomatic cyst, and albendazole has no effect on a dead cyst.`,
    },
    {
      id: 'q14',
      question: `During open surgery for a 12 cm multivesicular (CE2) hydatid cyst of the right lobe, the anaesthetist has been warned. What is the correct order of the initial key steps?`,
      options: [
        `Incise the cyst, evacuate daughter cysts, then pack the field with scolicide-soaked swabs`,
        `Pack the field with scolicide-soaked swabs, decompress through a closed suction needle, inject scolicide if there is no bile, then open the cyst`,
        `Perform cholangiography, then incise the cyst and irrigate the cavity with formalin`,
        `Excise the pericyst intact without isolating the field, as spillage is not a concern with CE2 cysts`,
        `Open the cyst widely, wash the peritoneal cavity with saline, then start albendazole after discharge`,
      ],
      correctAnswer: 1,
      explanation: `The aim is to prevent spillage of viable protoscolices, which causes anaphylaxis and secondary echinococcosis. The field is isolated first with scolicide-soaked packs, the cyst is decompressed through a closed suction system, scolicide is injected if there is no bile, and only then is the cyst opened. Incising first invites spillage. Formalin is obsolete because it causes sclerosing cholangitis. Spillage matters with every active cyst, and albendazole should cover the operation itself, not start after discharge.`,
    },
    {
      id: 'q15',
      question: `A 26-year-old man with a known hepatic hydatid cyst is struck in the abdomen during a football match. Within 30 minutes he develops generalised urticaria, wheeze, abdominal pain and a blood pressure of 70/40 mmHg. What is the immediate priority?`,
      options: [
        `Emergency laparotomy to evacuate the ruptured cyst`,
        `Urgent CT of the abdomen`,
        `Start albendazole 400 mg twice daily`,
        `Intramuscular adrenaline 0.5 mg (1:1000), airway support and fluid resuscitation`,
        `Oral chlorphenamine and observation`,
      ],
      correctAnswer: 3,
      explanation: `Traumatic rupture of a hydatid cyst releases highly antigenic fluid and can cause anaphylaxis, shown here by urticaria, bronchospasm and hypotension. Immediate treatment is intramuscular adrenaline 0.5 mg of 1:1000 for an adult, airway management, oxygen and fluids. Laparotomy and CT come after resuscitation; surgery will then be needed for peritoneal spillage. Albendazole is important in preventing secondary echinococcosis but does nothing for anaphylaxis, and oral antihistamine alone is inadequate.`,
    },
    {
      id: 'q16',
      question: `A 42-year-old farmer from a rice-growing area with a dam reports painless terminal haematuria for many years and recent weight loss. A plain radiograph shows a thin curvilinear calcified outline of the bladder. Cystoscopy shows an irregular solid tumour on the bladder base. Which histological type is most likely?`,
      options: [
        `Urothelial (transitional cell) carcinoma`,
        `Squamous cell carcinoma`,
        `Adenocarcinoma of urachal origin`,
        `Small cell carcinoma`,
        `Sarcoma`,
      ],
      correctAnswer: 1,
      explanation: `Chronic Schistosoma haematobium infection, suggested by years of terminal haematuria in an endemic area and bladder wall calcification, causes chronic inflammation and squamous metaplasia leading to squamous cell carcinoma, which typically arises at a younger age and presents late. Urothelial carcinoma is the most common bladder cancer worldwide and is linked to smoking and chemical exposure, but the schistosomal association is with squamous cancer. Urachal adenocarcinoma arises at the dome. Small cell carcinoma and sarcoma are rare.`,
    },
    {
      id: 'q17',
      question: `A 17-year-old boy from an endemic area presents with a large haematemesis. He has massive splenomegaly but no jaundice, ascites or stigmata of chronic liver disease. Albumin and INR are normal. Ultrasound shows thick echogenic bands around the portal vein branches. What is the most likely underlying pathology?`,
      options: [
        `Presinusoidal portal hypertension from schistosomal periportal fibrosis`,
        `Hepatitis B-related cirrhosis`,
        `Budd–Chiari syndrome`,
        `Hepatocellular carcinoma with portal vein invasion`,
        `Hydatid cyst compressing the portal vein`,
      ],
      correctAnswer: 0,
      explanation: `Schistosoma mansoni eggs lodge in the presinusoidal portal tracts and cause periportal (Symmers' pipestem) fibrosis, seen on ultrasound as thick echogenic periportal bands. The result is presinusoidal portal hypertension with massive splenomegaly and variceal bleeding but preserved liver function, typical in adolescents and young adults. Cirrhosis impairs synthetic function and changes the liver texture. Budd–Chiari syndrome causes painful hepatomegaly and ascites. Hepatoma and hydatid compression would show a focal mass.`,
    },
    {
      id: 'q18',
      question: `A 45-year-old man from an area endemic for lymphatic filariasis has a large, long-standing scrotal swelling that transilluminates poorly. At operation the tunica vaginalis is thick, fibrotic and contains calcified plaques. What is the most appropriate procedure?`,
      options: [
        `Jaboulay eversion of the sac`,
        `Lord's plication of the sac`,
        `Aspiration and injection of a sclerosant`,
        `Orchidectomy`,
        `Excision of the sac with meticulous haemostasis`,
      ],
      correctAnswer: 4,
      explanation: `Filarial hydroceles typically have a thick, fibrotic, sometimes calcified tunica. Excision of the sac with careful haemostasis is preferred because eversion (Jaboulay) and plication (Lord) are designed for thin-walled idiopathic hydroceles and recur more often when the sac is thickened. Aspiration with sclerotherapy has a high recurrence rate and is unsuitable for a thick-walled, chronic filarial sac. Orchidectomy is unnecessary when the testis is healthy.`,
    },
    {
      id: 'q19',
      question: `A community health programme in south-east Nigeria plans mass drug administration for lymphatic filariasis. Onchocerciasis is co-endemic in the area. Which regimen is appropriate?`,
      options: [
        `Diethylcarbamazine with albendazole`,
        `Diethylcarbamazine alone`,
        `Ivermectin with albendazole`,
        `Praziquantel with albendazole`,
        `Doxycycline for 6 weeks for the whole community`,
      ],
      correctAnswer: 2,
      explanation: `Where onchocerciasis is co-endemic, as in much of Nigeria, mass treatment for lymphatic filariasis uses ivermectin with albendazole. Diethylcarbamazine, alone or with albendazole, is avoided because the rapid killing of Onchocerca microfilariae can cause severe skin and eye reactions. Praziquantel treats schistosomiasis, not filariasis. Doxycycline is effective against Wolbachia but its 4–6 week course and contraindications in pregnancy and young children make it unsuitable for community-wide mass administration.`,
    },
    {
      id: 'q20',
      question: `A 65-year-old man who grew up in a rural endemic area is admitted with an exacerbation of chronic obstructive pulmonary disease and started on high-dose prednisolone. Ten days later he develops abdominal distension, ileus, a serpiginous rash on the trunk and Escherichia coli bacteraemia. Which parasite is most likely responsible?`,
      options: [
        `Ascaris lumbricoides`,
        `Entamoeba histolytica`,
        `Schistosoma mansoni`,
        `Strongyloides stercoralis`,
        `Trichuris trichiura`,
      ],
      correctAnswer: 3,
      explanation: `Strongyloides can complete its life cycle within the host and persists for decades. Corticosteroids trigger hyperinfection, in which larvae penetrate the bowel wall en masse, carrying enteric bacteria and causing Gram-negative sepsis, ileus and a serpiginous rash. It should be prevented by screening or empirical ivermectin before steroids. Ascaris and Trichuris do not multiply within the host. Amoebiasis may worsen with steroids but causes colitis, not this syndrome, and schistosomes do not cause Gram-negative hyperinfection.`,
    },
    {
      id: 'q21',
      question: `A 40-year-old woman from northern Ghana has a painful blister on the ankle from which a long white worm emerges when she bathes her foot. The surrounding skin is mildly inflamed. What is the most appropriate management?`,
      options: [
        `Clean the wound, wind the worm a few centimetres a day onto a stick, and give tetanus prophylaxis`,
        `Give albendazole to kill the worm, then remove it`,
        `Pull the worm out completely at once with forceps`,
        `Give ivermectin and wait for the worm to be absorbed`,
        `Amputate the affected toe to prevent spread`,
      ],
      correctAnswer: 0,
      explanation: `This is dracunculiasis (guinea worm). No drug kills the worm, so management is slow extraction by winding a few centimetres a day onto a stick, together with wound care, tetanus prophylaxis and treatment of secondary bacterial infection. Pulling forcefully breaks the worm, and the retained fragment causes intense inflammation and abscess formation. Albendazole and ivermectin are ineffective. Amputation has no role. Preventing the patient from entering water sources protects the community.`,
    },
    {
      id: 'q22',
      question: `A 3-year-old child with poor growth and chronic mucoid bloody diarrhoea presents with recurrent rectal prolapse. Small, thin worms are seen attached to the prolapsed mucosa. Haemoglobin is 7.5 g/dL. What is the most appropriate management?`,
      options: [
        `Rectopexy`,
        `Anthelmintic treatment, correction of anaemia and nutrition, and manual reduction of the prolapse`,
        `Delorme's procedure`,
        `Injection sclerotherapy of the rectal mucosa`,
        `Thiersch anal encirclement`,
      ],
      correctAnswer: 1,
      explanation: `Heavy Trichuris trichiura (whipworm) infection causes chronic dysentery, anaemia, growth failure and rectal prolapse in children, and the worms may be seen on the prolapsed mucosa. Treatment of the infection with an anthelmintic, correction of anaemia and malnutrition, and manual reduction usually allows the prolapse to resolve. Surgical procedures such as rectopexy, Delorme's operation and Thiersch encirclement are unnecessary in this context, and sclerotherapy is reserved for persistent prolapse after the cause has been treated.`,
    },
    {
      id: 'q23',
      question: `A 24-year-old man presents with a first generalised seizure. CT of the brain shows two small cystic lesions with eccentric dots in the cerebral parenchyma and mild perilesional oedema; there is no hydrocephalus. His family rears pigs. In addition to anticonvulsants, which is the most appropriate treatment?`,
      options: [
        `Urgent craniotomy and excision of the largest cyst`,
        `Ventriculoperitoneal shunt`,
        `Praziquantel single dose without steroids`,
        `Metronidazole for 10 days`,
        `Albendazole with corticosteroid cover`,
      ],
      correctAnswer: 4,
      explanation: `Small parenchymal cysts with a scolex (the eccentric dot) in a pig-rearing community indicate neurocysticercosis. One or two viable cysts are treated with albendazole under corticosteroid cover to control the inflammatory reaction to dying cysts; praziquantel is added when there are more than two. Anticonvulsants control seizures. Craniotomy is reserved for large cysts with mass effect, and shunting is for hydrocephalus, absent here. Antiparasitic drugs without steroids risk worsening oedema, and metronidazole has no activity against cestodes.`,
    },
    {
      id: 'q24',
      question: `A 30-year-old woman at 10 weeks' gestation is found on ultrasound to have an asymptomatic 6 cm CE1 hydatid cyst in the right lobe of the liver. Which is the most appropriate plan?`,
      options: [
        `Start albendazole immediately and perform PAIR within 2 weeks`,
        `Immediate open cystectomy under general anaesthesia`,
        `Defer treatment and albendazole, monitor with ultrasound, and plan definitive treatment later in or after pregnancy unless complications arise`,
        `Recommend termination of pregnancy to allow albendazole treatment`,
        `PAIR with formalin as scolicide`,
      ],
      correctAnswer: 2,
      explanation: `Albendazole is teratogenic in animals and contraindicated in early pregnancy. An asymptomatic, uncomplicated cyst can be monitored and definitive treatment deferred until the second trimester or after delivery, unless rupture, infection or rapid growth forces earlier action. Starting albendazole now risks fetal harm. Immediate surgery in the first trimester adds anaesthetic and obstetric risk without urgent need. Termination is not justified for an asymptomatic cyst, and formalin is obsolete because it causes sclerosing cholangitis.`,
    },
    {
      id: 'q25',
      question: `A 40-year-old man has a fever and a 6 cm liver abscess. He has had cholangitis from common bile duct stones in the past. Blood cultures grow Klebsiella pneumoniae, aspiration yields foul, creamy pus with Gram-negative bacilli, and amoebic serology is weakly positive. Which statement best explains these findings?`,
      options: [
        `This is an amoebic abscess, as confirmed by the positive serology, and metronidazole alone is sufficient`,
        `Klebsiella is a contaminant, and the abscess is amoebic`,
        `The abscess is hydatid, and PAIR should be performed`,
        `This is a pyogenic abscess; the weakly positive serology most likely reflects past exposure in an endemic area`,
        `This is a mixed amoebic and hydatid abscess requiring surgery`,
      ],
      correctAnswer: 3,
      explanation: `Previous biliary disease, Klebsiella bacteraemia and foul purulent aspirate containing Gram-negative bacilli all point to a pyogenic abscess, which needs antibiotics against enteric organisms and drainage. Amoebic antibodies persist for years after infection, so a weakly positive serology in an adult from an endemic area does not prove current amoebic disease. Treating with metronidazole alone would fail. Dismissing Klebsiella as a contaminant ignores matching blood and pus cultures, and nothing in the findings suggests hydatid disease.`,
    },
  ],
};

export default article;
