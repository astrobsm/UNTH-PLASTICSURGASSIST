import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical (Obstructive) Jaundice: Evaluation and Management`,

  overview: `Jaundice is the yellow discolouration of the skin, sclerae and mucous membranes caused by an excess of bilirubin in the blood and tissues. It becomes clinically visible when the serum bilirubin rises above roughly 40–50 µmol/L (about 2.5–3 mg/dL), and it is best seen in natural daylight in the sclerae and under the tongue, particularly in dark-skinned patients in whom skin colour change is easily missed.

"Surgical jaundice" is the working term surgeons use for jaundice caused by mechanical obstruction to the flow of bile, anywhere from the small intrahepatic ducts to the ampulla of Vater. It is also called obstructive, cholestatic or post-hepatic jaundice. It matters to the surgeon for three reasons. First, it is often curable or at least relievable: removing a stone, resecting a tumour or bypassing an obstruction restores bile flow. Second, obstruction produces systemic effects (coagulopathy, renal failure, infection, malnutrition and poor wound healing) that make the jaundiced patient a high-risk surgical patient. Third, an obstructed, infected biliary tree (acute cholangitis) can kill within hours unless it is drained.

The key clinical task is therefore a sequence of questions that this lecture follows:

1. Is this jaundice, and is the excess bilirubin conjugated or unconjugated?
2. Is the cause obstructive (surgical) or hepatocellular/haemolytic (medical)?
3. If obstructive, at what level is the obstruction and what is its nature: stone, benign stricture, or tumour?
4. Is the patient septic (cholangitis) and therefore in need of urgent drainage?
5. Is the patient fit for, and is the lesion amenable to, curative treatment, or is palliation the goal?
6. How do we prepare the jaundiced patient so that the treatment does not kill them?

In Nigerian and wider West African practice, patients frequently present late, deeply jaundiced, wasted, sometimes already septic, and often with malignant disease that is beyond resection. Imaging may be limited to ultrasound, ERCP may be available only in a few centres, and the cost of investigations falls on the family. A clear, logical approach that makes the most of history, examination, simple biochemistry and a well-performed ultrasound scan is therefore not old-fashioned; it is the backbone of safe practice. This lecture covers definitions and bilirubin physiology, epidemiology, surgical anatomy, pathophysiology, causes and classification systems, clinical assessment, investigations, diagnostic algorithms, preoperative preparation, acute cholangitis, management of the major causes, operative principles, complications, prognosis, special groups and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe normal bilirubin metabolism and use it to explain the biochemical and clinical differences between haemolytic, hepatocellular and obstructive jaundice.`,
    `List the causes of surgical jaundice by anatomical level and by nature (benign or malignant), and apply the Bismuth–Corlette, Strasberg, Todani and Csendes classifications.`,
    `Take a focused history and perform an examination that localises the obstruction and distinguishes stone from malignancy, including correct use of Courvoisier's law.`,
    `Select and interpret investigations (liver function tests, coagulation, ultrasound, CT, MRCP, EUS, ERCP and PTC) in a logical, cost-conscious sequence.`,
    `Diagnose and grade acute cholangitis using the Tokyo Guidelines 2018 and plan resuscitation, antibiotics and timely biliary drainage.`,
    `Prepare a jaundiced patient for intervention, with particular attention to coagulopathy, renal protection, infection, nutrition and the indications for preoperative biliary drainage.`,
    `Outline the curative and palliative options for choledocholithiasis, Mirizzi syndrome, benign biliary strictures, periampullary and pancreatic cancer, hilar cholangiocarcinoma and choledochal cysts.`,
    `Recognise the special features of obstructive jaundice in neonates and children, pregnancy and the elderly, and adapt management to resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions and Bilirubin Metabolism`,
      content: `A sound grasp of bilirubin metabolism is the foundation for interpreting every jaundiced patient. Each step of the pathway can fail, and the pattern of abnormality in blood, urine and stool tells you where it has failed.`,
      subsections: [
        {
          title: `Production and transport of bilirubin`,
          content: `About 80% of bilirubin comes from the breakdown of haemoglobin from senescent red cells in the reticuloendothelial system of the spleen, liver and bone marrow; the rest comes from myoglobin, cytochromes and ineffective erythropoiesis. Haem is converted by haem oxygenase to biliverdin, which biliverdin reductase converts to unconjugated bilirubin. An adult produces roughly 250–350 mg of bilirubin a day.

Unconjugated bilirubin is lipid soluble and water insoluble. It travels in plasma tightly bound to albumin, so it is not filtered by the glomerulus and does not appear in urine, however high the level. Drugs that displace it from albumin (for example sulphonamides and ceftriaxone in neonates) raise the free fraction, which can cross the blood–brain barrier and cause kernicterus in the newborn.`,
        },
        {
          title: `Hepatic uptake, conjugation and excretion`,
          content: `At the sinusoidal membrane the hepatocyte takes up bilirubin, binds it to intracellular proteins (ligandin) and conjugates it with glucuronic acid using the enzyme UDP-glucuronyl transferase (UGT1A1). Conjugated bilirubin is water soluble. It is actively secreted across the canalicular membrane into bile by the transporter MRP2; this energy-dependent step is the rate-limiting step of the whole pathway, which is why conjugated bilirubin accumulates first when hepatocytes are injured.

Bile flows through canaliculi, ductules and the intrahepatic ducts to the right and left hepatic ducts, the common hepatic duct and the common bile duct, and enters the duodenum at the ampulla of Vater. In the terminal ileum and colon, bacteria deconjugate bilirubin and reduce it to urobilinogen. Most is oxidised to stercobilin, which gives stool its brown colour. About 10–20% of urobilinogen is reabsorbed (the enterohepatic circulation); most is re-excreted by the liver and a small amount appears in urine.`,
        },
        {
          title: `What happens when bile cannot reach the gut`,
          content: `When the bile duct is obstructed, conjugated bilirubin regurgitates into the blood. Because it is water soluble and loosely bound, it is filtered by the kidney and the urine becomes dark ("tea-coloured" or "Coca-Cola" urine). No bilirubin reaches the gut, so no urobilinogen is formed: the stool becomes pale, putty-coloured or clay-coloured, and urinary urobilinogen disappears. Bile salts also fail to reach the gut, so fat and the fat-soluble vitamins A, D, E and K are malabsorbed, producing steatorrhoea and a prolonged prothrombin time. Bile salts retained in the skin contribute to pruritus.

In prolonged obstruction, some conjugated bilirubin binds covalently to albumin to form delta-bilirubin, which has the half-life of albumin (about 19–21 days). This explains why jaundice may fade slowly over weeks even after a perfectly successful drainage procedure, and why a slowly falling bilirubin does not necessarily mean that the stent has failed.`,
        },
        {
          title: `The classical classification of jaundice`,
          content: `| Type | Mechanism | Predominant bilirubin | Urine | Stool | Typical causes |
|---|---|---|---|---|---|
| Pre-hepatic (haemolytic) | Overproduction exceeds hepatic capacity | Unconjugated | No bilirubin; urobilinogen increased | Normal or dark | Sickle cell crisis, G6PD deficiency, malaria, haemolytic transfusion reaction |
| Hepatic (hepatocellular) | Impaired uptake, conjugation or excretion | Mixed (unconjugated in Gilbert syndrome) | Bilirubin present; urobilinogen variable | Normal or pale | Viral hepatitis B, C or E, alcohol, drugs, cirrhosis, Gilbert syndrome |
| Post-hepatic (obstructive) | Mechanical block to bile flow | Conjugated | Dark, bilirubin present; urobilinogen absent | Pale | Stones, strictures, tumours, choledochal cyst, parasites |

This classification is useful for teaching, but real patients overlap. Long-standing obstruction damages hepatocytes (secondary biliary cirrhosis) and produces a mixed picture; severe hepatitis causes intrahepatic cholestasis with pale stools that mimics obstruction; and a patient with sickle cell disease may have both haemolysis and pigment stones obstructing the common bile duct. Gilbert syndrome, a common benign inherited reduction in UGT1A1 activity, causes mild unconjugated hyperbilirubinaemia during fasting or illness and must not lead to unnecessary investigation.`,
        },
      ],
    },
    {
      title: `Epidemiology`,
      content: `The causes of obstructive jaundice vary greatly between populations, and the surgeon should know both the global pattern and the local one.`,
      subsections: [
        {
          title: `Global pattern`,
          content: `In high-income countries, choledocholithiasis is the commonest cause of obstructive jaundice overall, reflecting the high prevalence of cholesterol gallstones (roughly 10–15% of adults in Western populations). Stones are found in the common bile duct in roughly 10–15% of patients undergoing cholecystectomy for symptomatic gallstones. Carcinoma of the head of the pancreas is the commonest malignant cause, followed by cholangiocarcinoma, ampullary and duodenal carcinoma, and nodal or metastatic compression at the porta hepatis. Iatrogenic bile duct injury after cholecystectomy, which occurs in roughly 0.3–0.5% of laparoscopic cholecystectomies in large series, is an important cause of benign stricture. In East and South-East Asia, recurrent pyogenic cholangitis (hepatolithiasis) and liver fluke infestation (Clonorchis and Opisthorchis) are important causes, the flukes also being a recognised risk factor for cholangiocarcinoma.`,
        },
        {
          title: `Nigerian and West African pattern`,
          content: `Hospital series from Nigerian teaching hospitals have repeatedly reported that malignant obstruction, particularly carcinoma of the head of the pancreas and other periampullary tumours, together with cholangiocarcinoma and hepatocellular carcinoma, accounts for a large share of surgical jaundice, often more than stones. Gallstone disease was once considered rare in Africans; it is now encountered more often, a change usually attributed to wider ultrasound use, urbanisation, dietary change and rising obesity. Pigment stones associated with haemolytic disease, especially sickle cell anaemia, are a distinctive local cause in children, adolescents and young adults.

Other locally relevant features are:

- Hepatocellular carcinoma is common in West Africa because of endemic hepatitis B infection and aflatoxin exposure; it causes jaundice by parenchymal replacement, hilar compression or tumour invasion of the ducts.
- Biliary ascariasis occurs in endemic areas, especially in children and in pregnancy.
- Late presentation is the rule rather than the exception. Many patients have used herbal remedies first, and some herbal preparations are themselves hepatotoxic, which confuses the biochemical picture.
- Medical causes such as viral hepatitis, malaria, sickle cell crisis and drug-induced liver injury are common and must be excluded before a patient is labelled "surgical".

Precise national incidence figures are not available, and local series differ by centre, so trainees should be cautious about quoting percentages and should know the pattern seen in their own hospital.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Biliary Tree`,
      content: `Anatomy explains the clinical signs (why a distended gallbladder points to a low obstruction), guides imaging interpretation, and is the basis of every safe operation on the bile ducts.`,
      subsections: [
        {
          title: `The ducts`,
          content: `The right hepatic duct is formed by the right anterior and right posterior sectoral ducts and is short (about 1 cm). The left hepatic duct is longer (about 2–3 cm), runs horizontally beneath segment IV at the base of the umbilical fissure, and is the duct most easily reached surgically (for example in the Hepp–Couinaud approach used for high hepaticojejunostomy). The two join at the hilar confluence, which lies anterior to the portal vein bifurcation, to form the common hepatic duct.

The cystic duct, 2–4 cm long with spiral mucosal folds (the valves of Heister), joins the common hepatic duct to form the common bile duct (CBD). The CBD is about 7–8 cm long and has four parts: supraduodenal (in the free edge of the lesser omentum, to the right of the hepatic artery and anterior to the portal vein), retroduodenal, pancreatic (in a groove or tunnel on the back of the head of the pancreas) and intraduodenal. It usually joins the main pancreatic duct to form a common channel at the ampulla of Vater, which opens on the major duodenal papilla in the second part of the duodenum, guarded by the sphincter of Oddi.

The normal CBD diameter on ultrasound is up to about 6 mm. It tends to widen slightly with age and after cholecystectomy, so a duct of 8–10 mm in an elderly patient who has had a cholecystectomy is not necessarily obstructed; it must be interpreted together with symptoms and liver function tests.`,
        },
        {
          title: `The gallbladder and Calot's triangle`,
          content: `The gallbladder lies in the gallbladder fossa on the inferior surface of segments IV and V. Its fundus projects beyond the liver edge at the tip of the ninth costal cartilage where the lateral border of the right rectus sheath meets the costal margin: this is where a distended gallbladder is palpated. Hartmann's pouch, a bulge of the neck, is where stones often impact.

The hepatocystic triangle is bounded by the cystic duct, the common hepatic duct and the inferior surface of the liver. Calot's original triangle (1891) had the cystic artery as its upper border; the larger hepatocystic triangle is the area cleared to obtain the critical view of safety, and in practice the two names are often used interchangeably. It contains the cystic artery, usually a branch of the right hepatic artery, and the cystic lymph node (of Lund). Anatomical variants are common: an aberrant or accessory right hepatic duct, a right hepatic artery running anterior to the common hepatic duct, a short cystic duct, or a low insertion of the cystic duct. Misidentification of the CBD as the cystic duct is the classic mechanism of major bile duct injury, and the "critical view of safety" was developed specifically to prevent it.`,
        },
        {
          title: `Blood supply and the head of the pancreas`,
          content: `The supraduodenal CBD is supplied by small axial arteries running at the 3 o'clock and 9 o'clock positions, arising mainly from the retroduodenal and gastroduodenal arteries below and the right hepatic artery above. Most of the flow comes from below. Excessive stripping of the duct during exploration, or a high injury that devascularises the duct, explains why ischaemic strictures follow, and why a hepaticojejunostomy for injury should be made at a well-vascularised level, usually at or above the confluence.

The head of the pancreas lies in the C-loop of the duodenum, intimately related to the distal CBD, the portal and superior mesenteric veins posteriorly and the superior mesenteric artery to the left. This explains why a small tumour in the head obstructs the CBD early (and is sometimes resectable), whereas a tumour of the body or tail causes jaundice only late, by hilar nodal or hepatic metastases. Involvement of the superior mesenteric artery, coeliac axis or common hepatic artery, or of the portal/superior mesenteric vein in a way that cannot be reconstructed, determines resectability.`,
        },
      ],
    },
    {
      title: `Pathophysiology of Biliary Obstruction`,
      content: `Obstruction of bile flow is not simply a cosmetic yellow colour. It is a multisystem disorder, and its systemic effects explain why the morbidity and mortality of surgery in jaundiced patients have historically been high. Each effect has a corresponding preventive measure in the preoperative bundle described later.`,
      subsections: [
        {
          title: `Local effects on the liver and ducts`,
          content: `Raised pressure in the biliary tree dilates the ducts above the block. Bile stasis favours bacterial colonisation, usually by enteric organisms ascending from the duodenum (Escherichia coli, Klebsiella, Enterococcus and, less often, anaerobes). When biliary pressure rises above roughly 20–25 cm H2O, bacteria and endotoxin reflux across the hepatocyte tight junctions into the hepatic sinusoids and the systemic circulation (cholangiovenous reflux). This is the mechanism of the rapid septicaemia of acute cholangitis, and it explains why drainage, not antibiotics alone, is the definitive treatment.

Prolonged obstruction causes periportal inflammation, ductular proliferation, fibrosis and eventually secondary biliary cirrhosis with portal hypertension. Recovery of hepatic function after drainage takes weeks.`,
        },
        {
          title: `Systemic effects`,
          content: `| System | Effect | Mechanism | Practical consequence |
|---|---|---|---|
| Coagulation | Prolonged prothrombin time and INR | Malabsorption of vitamin K, so factors II, VII, IX and X are not carboxylated | Give parenteral vitamin K before any procedure |
| Kidney | Acute kidney injury (historically "hepatorenal" in the jaundiced) | Endotoxaemia, hypovolaemia, renal vasoconstriction, direct tubular toxicity of bile salts and bilirubin | Generous hydration, urine output monitoring, avoid nephrotoxins |
| Immune system | Increased infection risk | Reduced Kupffer cell clearance, loss of gut bile salts, bacterial translocation, impaired cell-mediated immunity | Prophylactic antibiotics, early drainage of sepsis |
| Gut | Endotoxaemia | Absence of bile salts that normally bind endotoxin; mucosal barrier dysfunction | Underpins renal and septic complications |
| Wound | Poor healing, dehiscence, incisional hernia | Malnutrition, impaired collagen synthesis, sepsis | Careful closure, nutrition |
| Cardiovascular | Bradycardia, hypotension, reduced response to inotropes | Bile salts and vasodilatory effects | Cautious anaesthesia, monitor closely |
| Nutrition | Weight loss, sarcopenia, fat-soluble vitamin deficiency | Malabsorption, anorexia, malignancy | Nutritional assessment and support |
| Skin | Pruritus, scratch marks | Retained pruritogens (bile salts, lysophosphatidic acid among others) | Symptom control; relief by drainage |

The recognised predictors of poor outcome after surgery in obstructive jaundice include a high bilirubin (above about 200 µmol/L), low haematocrit, low albumin, raised creatinine, malignant cause and older age. In the classic analysis by Dixon and colleagues (1983), an initial haematocrit below 30%, a bilirubin above 200 µmol/L and a malignant cause were the strongest predictors of death. These are worth remembering because the questions in examinations about "risk factors for postoperative renal failure in jaundice" draw directly on them.`,
        },
      ],
    },
    {
      title: `Causes and Classification Systems`,
      content: `Causes can be grouped by anatomical level, by nature (benign versus malignant) or by mechanism (in the lumen, in the wall, outside the wall). The three-tier "lumen, wall, outside" grouping is useful in viva voce examinations because it is easy to recall and complete.`,
      subsections: [
        {
          title: `Causes by mechanism`,
          content: `| Site | Benign | Malignant |
|---|---|---|
| In the lumen | Choledocholithiasis, hepatolithiasis, Ascaris lumbricoides, liver flukes, hydatid daughter cysts, blood clot (haemobilia), sludge | Intraductal papillary tumour, tumour fragments |
| In the wall | Postoperative and ischaemic strictures, primary sclerosing cholangitis, IgG4-related cholangitis, choledochal cyst, biliary atresia, papillary stenosis, HIV cholangiopathy | Cholangiocarcinoma (hilar or distal), gallbladder carcinoma invading the hepatic duct, ampullary carcinoma |
| Outside the wall | Mirizzi syndrome, chronic pancreatitis, pancreatic pseudocyst, duodenal diverticulum, tuberculous lymphadenopathy | Carcinoma of the head of the pancreas, duodenal carcinoma, nodal metastases at the porta hepatis, lymphoma, hepatocellular carcinoma compressing the hilum |

In practice, the five commonest surgical causes to have in mind are common duct stones, carcinoma of the head of the pancreas, other periampullary carcinoma, cholangiocarcinoma and benign (usually iatrogenic) stricture.`,
        },
        {
          title: `Bismuth–Corlette: hilar cholangiocarcinoma`,
          content: `Hilar cholangiocarcinoma (Klatskin tumour) is classified by the extent of ductal involvement, which guides resectability and drainage strategy.

| Type | Extent |
|---|---|
| I | Common hepatic duct below the confluence |
| II | Involves the confluence of right and left hepatic ducts |
| IIIa | Confluence plus the right hepatic duct |
| IIIb | Confluence plus the left hepatic duct |
| IV | Confluence plus both right and left hepatic ducts, or multifocal |

The Bismuth–Corlette system describes ductal spread only; it does not take account of vascular involvement, lobar atrophy or metastases, which also determine resectability. Type IV disease has traditionally been regarded as unresectable, although selected cases are now resected in specialist centres.`,
        },
        {
          title: `Strasberg: bile duct injury`,
          content: `| Type | Injury |
|---|---|
| A | Leak from the cystic duct stump or a small duct in the liver bed |
| B | Occlusion of an aberrant right hepatic duct |
| C | Transection without ligation of an aberrant right hepatic duct (leak) |
| D | Lateral injury to a major bile duct |
| E | Circumferential injury of the main duct, subdivided by Bismuth level |

Type E is subdivided using the Bismuth classification of strictures: E1, more than 2 cm of common hepatic duct remains below the confluence; E2, less than 2 cm remains; E3, the confluence is intact but no common hepatic duct remains; E4, the confluence is destroyed and the right and left ducts are separated; E5, injury to an aberrant right duct together with the common hepatic duct. Types A–D usually present with a bile leak; type E injuries present with jaundice, a leak, or both.`,
        },
        {
          title: `Todani: choledochal cysts`,
          content: `| Type | Description |
|---|---|
| I | Fusiform or cystic dilatation of the extrahepatic duct (commonest, roughly three-quarters of cases) |
| II | Diverticulum of the extrahepatic duct |
| III | Choledochocele (dilatation of the intraduodenal segment) |
| IVa | Multiple cysts, intrahepatic and extrahepatic |
| IVb | Multiple extrahepatic cysts only |
| V | Intrahepatic cysts only (Caroli disease) |

Choledochal cysts are associated with an abnormal pancreaticobiliary junction (a long common channel that allows pancreatic juice to reflux into the bile duct) and carry a substantial lifetime risk of cholangiocarcinoma, which is why the treatment is excision rather than drainage.`,
        },
        {
          title: `Csendes: Mirizzi syndrome`,
          content: `Mirizzi syndrome is obstruction of the common hepatic duct by a stone impacted in Hartmann's pouch or the cystic duct, causing extrinsic compression and, with time, erosion into the duct.

| Type | Description |
|---|---|
| I | External compression of the common hepatic duct, no fistula |
| II | Cholecystobiliary fistula involving less than one-third of the duct circumference |
| III | Fistula involving up to two-thirds of the circumference |
| IV | Fistula with complete destruction of the duct wall |
| V | Any of the above plus a cholecystoenteric fistula (Va without, Vb with gallstone ileus) |

Csendes described types I–IV in 1989; type V was added later by Csendes and colleagues. The classification guides surgery: type I needs cholecystectomy (often subtotal); higher types need repair of the duct over a T-tube, choledochoplasty with a gallbladder flap, or a bilioenteric anastomosis.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `A careful history and examination localise the obstruction and suggest its nature in most patients before any scan is done. The examiner wants to see that you think in terms of "is this obstructive, where is the block, and what is it?"`,
      subsections: [
        {
          title: `History`,
          content: `- **Onset and pattern.** Stone jaundice is often sudden, follows biliary colic, and fluctuates as the stone floats and impacts (intermittent jaundice). Malignant jaundice is classically painless, insidious and progressive. A periampullary tumour may cause fluctuating jaundice as the tumour necroses and sloughs, sometimes with melaena.
- **Pain.** Colicky right upper quadrant or epigastric pain radiating to the right scapula suggests stones. Persistent dull epigastric pain boring through to the back suggests pancreatic cancer invading the retroperitoneal nerves, and usually means advanced disease.
- **Fever and rigors.** Fever with rigors in a jaundiced patient is cholangitis until proven otherwise, and it is more typical of stones or of an instrumented (stented) malignant stricture than of an untouched malignant block.
- **Urine and stool.** Dark urine and pale stools confirm cholestasis. A history of "silver stools" (pale stools mixed with altered blood) is a classic but rare sign of ampullary carcinoma.
- **Pruritus.** Often precedes visible jaundice and can be disabling.
- **Weight loss, anorexia, new-onset diabetes.** Suggest pancreatic cancer.
- **Previous surgery.** A recent cholecystectomy raises the possibility of bile duct injury or a retained stone; previous gastrectomy alters endoscopic access.
- **Risk factors for medical jaundice.** Alcohol, blood transfusion, injecting drug use, sexual history and hepatitis B status, herbal and conventional drugs (including antituberculous drugs, co-amoxiclav and anabolic steroids), travel and malaria, sickle cell disease and family history.`,
        },
        {
          title: `Examination`,
          content: `- **General.** Depth of jaundice, scratch marks, wasting, pallor, signs of dehydration and fever. Look for stigmata of chronic liver disease (palmar erythema, spider naevi, gynaecomastia, testicular atrophy, flapping tremor, ascites, caput medusae), which point to a hepatocellular cause or to secondary biliary cirrhosis.
- **Supraclavicular nodes.** An enlarged left supraclavicular node (Virchow's node, Troisier's sign) indicates disseminated intra-abdominal malignancy.
- **Abdomen.** Hepatomegaly (smooth and tender in obstruction, hard and irregular with metastases or hepatocellular carcinoma), a palpable gallbladder, an epigastric mass, ascites and a periumbilical nodule (Sister Mary Joseph nodule).
- **Rectal examination.** Pale stool on the glove confirms cholestasis; a mass in the rectovesical pouch (Blumer's shelf) indicates peritoneal seeding.
- **Signs of sepsis.** Tachycardia, hypotension and confusion suggest severe cholangitis.`,
        },
        {
          title: `Courvoisier's law`,
          content: `Ludwig Courvoisier observed in 1890 that in the presence of jaundice a palpable, non-tender gallbladder is unlikely to be due to stones. The modern restatement is: **in a jaundiced patient, a palpable gallbladder is unlikely to be caused by gallstones**. The explanation usually given is that recurrent stone disease makes the gallbladder fibrotic and unable to distend, whereas a malignant obstruction of the distal CBD in a previously healthy gallbladder allows it to distend.

Courvoisier's law is a statement about probability, not a rule without exceptions, and it has important limitations:

- A stone impacted in Hartmann's pouch with a second stone in the CBD can produce a distended gallbladder (mucocele) with jaundice.
- Mirizzi syndrome can produce a palpable gallbladder with jaundice from stones.
- Primary duct stones (formed in the CBD, as in recurrent pyogenic cholangitis) or a stone impacted at the ampulla in a patient whose gallbladder has not been scarred by previous cholecystitis can occasionally allow the gallbladder to distend.
- A hilar cholangiocarcinoma or any obstruction above the cystic duct insertion does not distend the gallbladder; the gallbladder is collapsed despite malignancy. This is a limitation of the sign rather than an exception to the law.
- A carcinoma of the gallbladder itself may present as a hard mass with jaundice.

Remember that the law says nothing about the converse: an impalpable gallbladder does not exclude malignancy.`,
        },
        {
          title: `Clinical triads and pentads`,
          content: `| Eponym | Features | Significance |
|---|---|---|
| Charcot's triad | Fever (often with rigors), jaundice, right upper quadrant pain | Acute cholangitis; specific but present in only a minority of patients |
| Reynolds' pentad | Charcot's triad plus hypotension and altered mental state | Severe (suppurative) cholangitis needing urgent drainage |
| Courvoisier's sign | Jaundice with a palpable, non-tender gallbladder | Suggests distal malignant obstruction |
| Troisier's sign | Palpable left supraclavicular node | Disseminated abdominal malignancy |

Charcot's triad has high specificity but low sensitivity for cholangitis, which is why the Tokyo Guidelines replaced it with diagnostic criteria based on inflammation, cholestasis and imaging.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations should answer four questions in order: is this cholestasis; is the duct dilated (obstruction) or not (hepatocellular cause); where is the block and what is it; and is the lesion resectable and the patient fit? Each test should be chosen because its answer will change management.`,
      subsections: [
        {
          title: `Blood tests and their patterns`,
          content: `| Test | Obstructive pattern | Hepatocellular pattern | Haemolytic pattern |
|---|---|---|---|
| Total bilirubin | Raised, mostly conjugated | Raised, mixed | Raised, mostly unconjugated |
| Alkaline phosphatase (ALP) | Markedly raised, often more than 3 times normal | Normal or mildly raised | Normal |
| Gamma-glutamyl transferase (GGT) | Raised in parallel with ALP | Variable | Normal |
| ALT and AST | Mildly raised; may spike very high briefly when a stone impacts | Markedly raised, often in the hundreds or thousands | Normal |
| Prothrombin time | Prolonged; corrects with parenteral vitamin K | Prolonged; does not correct with vitamin K | Normal |
| Albumin | Normal early, falls with chronicity and malignancy | Low in chronic disease | Normal |
| Full blood count | Leucocytosis in cholangitis; anaemia in malignancy | Variable | Anaemia, reticulocytosis |
| Urine | Bilirubin present, urobilinogen absent | Bilirubin present | Urobilinogen increased, no bilirubin |

Additional tests: urea, creatinine and electrolytes (renal function before contrast and surgery); blood glucose; amylase or lipase (gallstone pancreatitis); hepatitis B surface antigen and hepatitis C antibody; malaria parasites and haemoglobin electrophoresis where relevant; blood cultures if febrile; and group and cross-match.

The vitamin K correction test is a useful bedside discriminator: if the prolonged prothrombin time corrects within 24–48 hours of parenteral vitamin K, hepatocellular synthetic function is intact and the coagulopathy is due to malabsorption from obstruction.

CA 19-9 is the tumour marker most used in pancreatic and biliary cancer, but it is not a diagnostic test: it is raised by cholestasis and cholangitis alone, it is not produced by people who are Lewis antigen negative, and its main value is in assessing prognosis and response after the jaundice has been relieved. Alpha-fetoprotein supports a diagnosis of hepatocellular carcinoma.`,
        },
        {
          title: `Ultrasound: the first and most important scan`,
          content: `Transabdominal ultrasound is cheap, portable, widely available in Nigeria and free of radiation. In experienced hands it answers the central question (are the ducts dilated?) with high sensitivity. It shows:

- Dilated intrahepatic ducts ("double-barrel" or "too many tubes" sign beside the portal veins) and the diameter of the CBD.
- The level of obstruction: dilated intrahepatic ducts with a normal CBD point to a hilar block; dilatation of both intrahepatic and extrahepatic ducts points to a distal block.
- Gallstones in the gallbladder (sensitivity above 90%), and sometimes stones in the CBD (sensitivity for duct stones is much lower, often quoted around 50% or less, because bowel gas obscures the distal duct).
- A pancreatic head mass, liver metastases, ascites, a choledochal cyst or worms in the duct (Ascaris appears as a long echogenic tubular structure, sometimes moving).

A normal ultrasound with non-dilated ducts in a jaundiced patient points towards a hepatocellular cause, but early obstruction (within 24–48 hours), intermittent stones, sclerosing cholangitis and a cirrhotic, non-compliant liver can all cause obstruction without dilatation.`,
        },
        {
          title: `Cross-sectional and endoscopic imaging`,
          content: `| Investigation | Strengths | Limitations | Main role |
|---|---|---|---|
| Contrast-enhanced CT (pancreatic protocol, triple phase) | Shows mass, level of block, nodes, metastases, vascular involvement | Misses many CBD stones; contrast nephrotoxicity; radiation | Staging and resectability of suspected malignancy |
| MRCP | Non-invasive, no contrast or radiation, excellent ductal map, high sensitivity for stones above about 5 mm | Cost, availability, claustrophobia, small stones and ampullary lesions may be missed | Diagnosis of stones and strictures; planning drainage of hilar tumours |
| Endoscopic ultrasound (EUS) | Most sensitive test for small CBD stones and small pancreatic or ampullary tumours; allows fine-needle aspiration or biopsy | Operator dependent; limited availability | Intermediate-risk stones; tissue diagnosis; small tumours |
| ERCP | Diagnostic and therapeutic: sphincterotomy, stone extraction, stenting, brushings | Invasive; pancreatitis (roughly 3–5%), bleeding, perforation, cholangitis | Treatment of CBD stones, cholangitis drainage, palliative stenting |
| Percutaneous transhepatic cholangiography (PTC) | Shows the ducts above the block; allows external or internal drainage | Bleeding, bile leak, sepsis; needs corrected coagulation | Hilar block, failed ERCP, altered anatomy |
| Intraoperative cholangiography | Confirms or excludes duct stones at cholecystectomy and defines anatomy | Needs fluoroscopy | Detecting unsuspected stones; reducing misidentification |

Diagnostic ERCP has largely been replaced by MRCP and EUS because of its complication rate; ERCP should be performed when a therapeutic procedure is expected. If a resection for a potentially resectable pancreatic head cancer is planned, CT staging should be performed before any stent is inserted, because the stent and the inflammation it causes degrade the images.`,
        },
        {
          title: `Tissue diagnosis`,
          content: `Tissue diagnosis is obtained by ERCP brushings or biopsy, EUS-guided fine-needle aspiration or biopsy, percutaneous biopsy of a liver metastasis, or at surgery. A patient with a typical, clearly resectable pancreatic head mass does not need a preoperative biopsy before a Whipple operation in most guidelines, because a negative biopsy does not exclude cancer and delays treatment. Tissue is required before chemotherapy or neoadjuvant treatment, in suspected lymphoma or autoimmune (IgG4) pancreatitis, and before palliation, so that the family can be counselled accurately.`,
        },
        {
          title: `A step-by-step diagnostic algorithm`,
          content: `The following sequence is practical in a Nigerian teaching hospital and maps on to most international guidance.

1. Confirm jaundice and obtain liver function tests with fractionated bilirubin, full blood count, coagulation profile, urea, electrolytes and creatinine, and hepatitis serology.
2. Decide whether the pattern is cholestatic (high conjugated bilirubin and ALP) or hepatocellular (very high transaminases) or haemolytic (unconjugated bilirubin, anaemia, reticulocytosis).
3. Screen immediately for cholangitis: fever, rigors, hypotension, confusion, leucocytosis. If present, resuscitate, take blood cultures, start antibiotics and plan drainage according to severity (see the cholangitis section).
4. Perform abdominal ultrasound to look for duct dilatation, the level of obstruction, gallstones, masses and metastases.
5. If ducts are dilated with gallstones and a CBD stone is seen, proceed to ERCP for clearance followed by cholecystectomy, or to cholecystectomy with CBD exploration.
6. If ducts are dilated and the cause is unclear or a mass is suspected, obtain contrast-enhanced CT (pancreatic protocol) for diagnosis and staging, and MRCP if a hilar lesion or stone remains a question.
7. If the stone risk is intermediate (abnormal tests or mild dilatation without a seen stone), use MRCP or EUS, or intraoperative cholangiography at cholecystectomy, rather than diagnostic ERCP.
8. If ducts are not dilated, think hepatocellular causes first: review drugs, hepatitis serology, autoimmune markers, and consider MRCP if sclerosing cholangitis or a non-dilating obstruction is suspected, or liver biopsy.
9. For malignancy, decide resectability (CT, with EUS or laparoscopy where available) and fitness; discuss in a multidisciplinary meeting; then choose resection or palliation.

The common errors at this stage are doing a diagnostic ERCP before CT in a potentially resectable cancer, failing to recognise cholangitis, and labelling every jaundiced patient with an abdominal mass as inoperable without staging.`,
        },
      ],
    },
    {
      title: `Preoperative Preparation of the Jaundiced Patient`,
      content: `Preparation is aimed at the systemic effects described in the pathophysiology section. It applies to any intervention, whether ERCP, PTC or open surgery, and it is one of the most frequently examined topics in Part I and finals.`,
      subsections: [
        {
          title: `The preparation bundle`,
          content: `- **Coagulation.** Give vitamin K (phytomenadione) 10 mg by slow intravenous injection daily for 3 days and recheck the INR. Give it slowly (diluted, over several minutes or as a short infusion) because rapid intravenous injection can cause rare anaphylactoid reactions. Intramuscular injection is a traditional alternative still widely used, but absorption is less predictable and it can cause a haematoma in a coagulopathic patient, so the intravenous route is preferred where available. If urgent intervention is needed before vitamin K has worked, or if there is bleeding, give fresh frozen plasma (commonly 10–15 mL/kg); platelet transfusion if platelets are low.
- **Renal protection.** Correct hypovolaemia and maintain a good urine output (at least 0.5 mL/kg/hour, many surgeons aim higher) with intravenous crystalloid started the night before surgery and continued through it. Insert a urinary catheter and monitor hourly output in deep jaundice. Avoid nephrotoxins (aminoglycosides where possible, NSAIDs) and minimise contrast load. Mannitol, oral bile salts and lactulose have been used to reduce endotoxaemia and renal injury, but trials have not shown consistent benefit and they are no longer routine.
- **Infection.** Give prophylactic antibiotics at induction for any biliary intervention, chosen to cover Gram-negative enteric organisms, and therapeutic antibiotics if cholangitis is present. Take bile for culture at operation.
- **Nutrition.** Assess weight loss, albumin and muscle mass. Give oral nutritional supplements, or enteral feeding by nasojejunal tube in severe malnutrition. Fat-soluble vitamins are replaced.
- **Anaemia and glucose.** Correct significant anaemia and control new or existing diabetes.
- **Hepatitis B status.** Know the patient's status for staff safety and for the possibility of coexisting liver disease.
- **Pruritus.** Colestyramine (cholestyramine) 4–8 g orally daily, taken at least an hour apart from other drugs because it binds them, may help partial obstruction but is ineffective when obstruction is complete; antihistamines mainly give sedation, and second-line agents (such as rifampicin or naltrexone) are used only under specialist advice. Biliary drainage is the definitive treatment.
- **Thromboprophylaxis and consent.** Malignancy and major surgery raise venous thromboembolism risk; once coagulation is corrected, mechanical and pharmacological prophylaxis are used according to local protocol. Counselling must cover the realistic risk of the operation and the possibility of palliation only.`,
        },
        {
          title: `Should we drain the bile duct before surgery?`,
          content: `Intuitively, relieving jaundice before a major resection ought to make surgery safer. In practice, routine preoperative biliary drainage (PBD) before pancreatoduodenectomy introduces bacteria into a previously sterile biliary tree and causes stent-related complications (cholangitis, occlusion, pancreatitis, perforation). The Dutch multicentre randomised trial reported by van der Gaag and colleagues in the New England Journal of Medicine (2010) randomised patients with pancreatic head cancer and bilirubin roughly 40–250 µmol/L to early surgery within one week or to PBD followed by surgery. Serious complications were significantly more frequent in the drainage group, mainly because of complications of the drainage itself, with no benefit in surgical outcome.

Preoperative drainage is therefore indicated selectively:

- Acute cholangitis.
- Very high bilirubin (thresholds vary; many centres drain above about 250 µmol/L) or severe pruritus.
- When surgery will be delayed, for example for neoadjuvant chemotherapy, nutritional rehabilitation or because of waiting lists, which is the usual situation in resource-limited settings.
- Renal impairment or other organ dysfunction related to jaundice.
- Hilar cholangiocarcinoma before major hepatectomy, where the future liver remnant is drained to allow it to recover (practice differs between Eastern and Western centres).

When drainage is needed before resection of a distal malignant stricture, a short self-expanding metal stent is now often preferred to a plastic stent because it occludes less often.`,
        },
      ],
    },
    {
      title: `Acute Cholangitis`,
      content: `Acute cholangitis is infection of an obstructed biliary tree. It ranges from a mild illness that responds to antibiotics to a fulminant septic shock that is fatal without urgent drainage. The commonest causes are CBD stones, an occluded or recently placed stent, a malignant stricture after instrumentation and benign strictures, including those at a bilioenteric anastomosis.`,
      subsections: [
        {
          title: `Tokyo Guidelines 2018: diagnosis`,
          content: `The Tokyo Guidelines 2018 (TG18) define cholangitis by three groups of criteria:

| Group | Criteria |
|---|---|
| A. Systemic inflammation | Fever above 38 °C and/or shaking chills; laboratory evidence of inflammation (white cell count below 4 or above 10 × 10⁹/L, raised CRP) |
| B. Cholestasis | Jaundice (total bilirubin of 2 mg/dL, about 34 µmol/L, or more); abnormal liver tests (ALP, GGT, AST or ALT above 1.5 times the upper limit of normal) |
| C. Imaging | Biliary dilatation; evidence of the cause on imaging (stone, stricture, stent) |

A **suspected** diagnosis requires one item in A plus one item in either B or C. A **definite** diagnosis requires one item in each of A, B and C.`,
        },
        {
          title: `Tokyo Guidelines 2018: severity`,
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of at least one organ system: cardiovascular (hypotension needing dopamine at 5 µg/kg/min or more, or any noradrenaline); neurological (disturbed consciousness); respiratory (PaO2/FiO2 below 300); renal (oliguria, creatinine above 2.0 mg/dL); hepatic (INR above 1.5); haematological (platelets below 100 × 10⁹/L) |
| Grade II (moderate) | No organ dysfunction but any two of: white cell count above 12 or below 4 × 10⁹/L; fever of 39 °C or more; age 75 years or more; total bilirubin of 5 mg/dL or more; hypoalbuminaemia (below 0.7 times the lower limit of normal) |
| Grade I (mild) | Does not meet grade II or III criteria |`,
        },
        {
          title: `Management`,
          content: `1. Resuscitate: oxygen, intravenous access, crystalloid fluid resuscitation guided by blood pressure, pulse, urine output and lactate; catheterise; treat hypoglycaemia; manage in a high-dependency setting if grade II or III.
2. Take blood cultures (and bile culture at drainage) and start intravenous antibiotics promptly, within an hour in septic shock. Choice depends on severity, whether infection is community or healthcare acquired, local resistance patterns and renal function. Commonly used regimens include piperacillin–tazobactam 4.5 g IV 6–8-hourly, or a third-generation cephalosporin such as ceftriaxone 1–2 g IV daily combined with metronidazole 500 mg IV 8-hourly, with carbapenems reserved for resistant organisms. Guidelines differ, so follow the hospital antibiogram.
3. Correct coagulopathy with vitamin K, and fresh frozen plasma if drainage is needed urgently.
4. Drain the biliary tree according to severity. Grade I: antibiotics, then drainage if there is no response within 24 hours, and treatment of the cause. Grade II: early drainage alongside antibiotics (TG18 says "early" without fixing a window; many units aim for within 24–48 hours). Grade III: urgent drainage as soon as the patient has been resuscitated and organ support started.
5. Choose the drainage method: endoscopic (ERCP with sphincterotomy and stone extraction, or a plastic stent or nasobiliary drain if the patient is too unstable for complete clearance) is the first choice. Percutaneous transhepatic drainage is used if ERCP fails or is unavailable, or for hilar obstruction. Open surgical drainage (CBD exploration with T-tube insertion) carries a much higher mortality in septic patients and is a last resort when neither endoscopic nor radiological drainage is possible.
6. Treat the underlying cause once the patient has recovered: clear remaining stones and perform cholecystectomy, or plan definitive surgery for a stricture or tumour.

Antibiotic duration after adequate source control is short, typically 4–7 days (TG18). A minimum of 2 weeks is recommended if there is bacteraemia with Enterococcus or Streptococcus, and treatment continues until the anatomical problem is resolved if source control is incomplete.`,
        },
      ],
    },
    {
      title: `Management of the Major Causes`,
      content: `Once the cause is known, management follows from the nature of the obstruction, the patient's fitness and the resources available.`,
      subsections: [
        {
          title: `Choledocholithiasis`,
          content: `CBD stones may be primary (formed in the duct, usually brown pigment stones related to stasis and infection) or, much more commonly, secondary (passed from the gallbladder). The ASGE 2019 guideline stratifies the probability of CBD stones in patients with symptomatic gallstones:

| Risk | Criteria | Recommended next step |
|---|---|---|
| High | CBD stone seen on ultrasound or cross-sectional imaging; or total bilirubin above 4 mg/dL with a dilated CBD; or ascending cholangitis | ERCP (or cholecystectomy with intraoperative cholangiography and duct exploration) |
| Intermediate | Abnormal liver tests, age above 55 years, or a dilated CBD on ultrasound | EUS or MRCP, or intraoperative cholangiography or laparoscopic ultrasound |
| Low | None of the above | Cholecystectomy without further duct imaging |

Treatment options:

- **Two-stage approach.** ERCP with sphincterotomy and stone extraction (balloon or basket), followed by laparoscopic cholecystectomy, preferably during the same admission or within about two weeks, because recurrent biliary events are common if cholecystectomy is delayed.
- **Single-stage approach.** Laparoscopic cholecystectomy with laparoscopic CBD exploration, either transcystic for small stones in a narrow duct or by choledochotomy for large stones in a dilated duct. Randomised evidence suggests similar clearance rates to the two-stage approach with shorter hospital stay, but it needs skill and equipment.
- **Open CBD exploration.** Still appropriate and commonly practised where ERCP and advanced laparoscopy are unavailable. Choledochotomy, extraction with Desjardins forceps, irrigation and a balloon catheter, choledochoscopy where available, and closure over a T-tube or primary closure in selected cases.
- **Difficult stones.** Large or impacted stones may need mechanical, electrohydraulic or laser lithotripsy, papillary balloon dilatation, or a plastic stent with later re-attempt. In elderly frail patients, a long-term stent is an accepted option.
- **Drainage procedures.** Choledochoduodenostomy or Roux-en-Y hepaticojejunostomy for a very dilated duct (above about 15–20 mm) with multiple primary stones or a distal benign stricture.`,
        },
        {
          title: `Mirizzi syndrome`,
          content: `Mirizzi syndrome is often first recognised at operation as a densely inflamed Calot's triangle with a large impacted stone. Preoperative suspicion comes from ultrasound or MRCP showing a stone in the neck with dilatation of the common hepatic duct above and a normal duct below. At surgery, a fundus-first approach and a subtotal cholecystectomy reduce the risk of bile duct injury. Type I is managed by cholecystectomy; types II–IV require repair of the duct defect over a T-tube or with a gallbladder remnant flap, or a Roux-en-Y hepaticojejunostomy when the duct is extensively destroyed. Concurrent gallbladder carcinoma should be considered, especially in elderly patients.`,
        },
        {
          title: `Benign strictures and bile duct injury`,
          content: `Benign strictures follow cholecystectomy (the commonest cause), other upper abdominal surgery, chronic pancreatitis, primary sclerosing cholangitis, IgG4 disease and trauma. A patient who becomes jaundiced, develops bile leakage from a drain or wound, or simply fails to recover within a few days of cholecystectomy must be investigated for duct injury with liver tests and imaging, not reassured.

Principles of management of an injury:

- If recognised at operation and the surgeon lacks hepatobiliary experience, place a drain and refer; a poorly performed immediate repair converts a manageable injury into a complex one.
- Control sepsis and bile leakage first (percutaneous drainage of collections, endoscopic stenting for leaks of types A and D).
- Define the anatomy fully with MRCP, and with PTC if needed.
- Definitive repair of a transection (type E) is a tension-free, mucosa-to-mucosa Roux-en-Y hepaticojejunostomy to healthy, well-vascularised duct, usually performed either early (within a few days, before inflammation develops, in a specialist centre) or delayed (after about 6–12 weeks, when inflammation has settled). End-to-end duct repair has a high stricture rate and is generally avoided.
- Long-term follow-up is needed because anastomotic strictures may present years later with cholangitis.`,
        },
        {
          title: `Carcinoma of the head of pancreas and periampullary cancer`,
          content: `Periampullary tumours arise from the head of the pancreas, ampulla of Vater, distal CBD or periampullary duodenum. Their presentation is similar (progressive painless jaundice, weight loss, a palpable gallbladder), but prognosis differs substantially: pancreatic ductal adenocarcinoma has the worst outlook, whereas ampullary and duodenal tumours present earlier, are more often resectable and have considerably better survival after resection.

Resectability on CT (NCCN categories):

| Category | Key features |
|---|---|
| Resectable | No arterial contact (coeliac axis, SMA, common hepatic artery); no venous contact or contact of 180° or less without contour irregularity |
| Borderline resectable | Limited arterial contact or venous involvement that can be safely resected and reconstructed |
| Locally advanced | Arterial encasement (more than 180° of SMA or coeliac axis) or unreconstructable venous involvement |
| Metastatic | Liver, peritoneal, distant nodal or lung metastases |

Only a minority of patients (often quoted as 15–20% in Western series, and fewer in late-presenting African populations) are resectable at diagnosis. Resectable disease is treated by pancreatoduodenectomy followed by adjuvant chemotherapy; borderline disease is increasingly treated with neoadjuvant chemotherapy first in specialist centres.

For unresectable or metastatic disease, palliation addresses three problems:

- **Jaundice.** Endoscopic stenting with a self-expanding metal stent is preferred when survival is expected to be more than a few months, because metal stents remain patent longer than plastic stents. Surgical bypass (hepaticojejunostomy or choledochojejunostomy, with or without cholecystectomy) is used when the patient is found unresectable at laparotomy, or when stenting is unavailable or fails.
- **Duodenal obstruction.** Gastrojejunostomy or endoscopic duodenal stenting. A prophylactic gastrojejunostomy is often added when bypassing the bile duct at laparotomy, because a significant proportion of patients later develop gastric outlet obstruction. Combined biliary and gastric bypass is often called a "double bypass".
- **Pain.** Opioid analgesia following the WHO ladder, and coeliac plexus block (percutaneous, EUS-guided or at operation).

Cholecystojejunostomy is a simpler bypass, but it depends on a patent cystic duct with its insertion well clear of the tumour, and it fails more often than a bypass to the hepatic duct.`,
        },
        {
          title: `Hilar cholangiocarcinoma and gallbladder cancer`,
          content: `Hilar cholangiocarcinoma presents with painless jaundice, a collapsed gallbladder and dilated intrahepatic ducts with a normal-calibre CBD. Risk factors include primary sclerosing cholangitis, choledochal cyst, hepatolithiasis and liver flukes. MRCP is the key study for ductal extent and contrast-enhanced CT for vascular involvement, lobar atrophy and metastases; both should ideally be done before any stent is placed. Curative treatment requires resection of the bile duct with en bloc hepatectomy (usually including the caudate lobe) and hepaticojejunostomy, which is a specialist operation. Most patients are unresectable at presentation and are palliated by drainage of enough functioning liver: endoscopic or percutaneous stents, with MRCP used to target drainage and avoid contaminating ducts that cannot be drained, followed by chemotherapy where available. A practical aim, used in several guidelines, is to drain at least half of the functioning liver volume; draining an atrophic lobe relieves little jaundice and invites cholangitis.

Carcinoma of the gallbladder causes jaundice when it invades the hepatic duct or hilum, which usually indicates advanced disease. It is associated with long-standing gallstones, porcelain gallbladder and gallbladder polyps larger than 1 cm.`,
        },
        {
          title: `Other causes`,
          content: `- **Choledochal cyst.** Excision of the cyst with Roux-en-Y hepaticojejunostomy for types I and IV; excision of a type II diverticulum; endoscopic sphincterotomy for many choledochoceles (type III); and liver resection or transplantation for localised or diffuse Caroli disease. Cystenterostomy (draining the cyst into the bowel) is obsolete because it leaves the malignant potential and causes cholangitis.
- **Biliary ascariasis.** Most cases settle with conservative management: analgesia and antispasmodics, intravenous fluids, nil by mouth while vomiting, antibiotics if cholangitis is present, and anthelmintic treatment (albendazole 400 mg orally as a single dose is widely used; mebendazole and pyrantel are alternatives, and albendazole and mebendazole are generally avoided in the first trimester of pregnancy). Many worms return to the duodenum spontaneously, which can be confirmed on repeat ultrasound. Worms that remain in the duct or cause cholangitis are extracted at ERCP; surgery is reserved for failures and complications such as liver abscess.
- **Hepatocellular carcinoma.** Jaundice usually signifies advanced disease or underlying cirrhosis and generally indicates that resection is not possible; palliation is the usual goal.
- **Chronic pancreatitis.** A long, smooth tapering distal CBD stricture; managed by endoscopic stenting or surgical bypass, after excluding malignancy.`,
        },
      ],
    },
    {
      title: `Operative Principles`,
      content: `Every operation on the jaundiced patient shares common principles: adequate preparation, prophylactic antibiotics, a urinary catheter and careful fluid balance, gentle handling of an engorged and friable liver, meticulous haemostasis, bile culture, and mucosa-to-mucosa anastomosis without tension to healthy, well-perfused duct.`,
      subsections: [
        {
          title: `Common bile duct exploration and T-tube`,
          content: `Open exploration is performed through a right subcostal or upper midline incision. After cholecystectomy (or with the gallbladder in situ), the supraduodenal CBD is exposed, two stay sutures are placed and a longitudinal choledochotomy of about 1–1.5 cm is made. Stones are removed with Desjardins forceps, scoops, irrigation through a soft catheter and a Fogarty or biliary balloon; a choledochoscope confirms clearance where available. A Kocher manoeuvre helps to palpate the distal duct and push impacted stones upwards.

A latex T-tube (commonly size 12–16 Fr in adults; latex provokes a brisker fibrous tract than silicone) is placed with its short limbs in the duct and its long limb brought out through a separate stab incision, and the choledochotomy is closed around it with fine absorbable sutures. A completion T-tube cholangiogram is ideally performed at about 7–10 days; if it shows free flow into the duodenum and no residual stones, the tube is clamped and then removed once a mature tract has formed, usually after about two weeks or more (longer in malnourished or steroid-treated patients, in whom tract formation is slow). Retained stones can be extracted through the mature tract under radiological guidance (the Burhenne technique, usually after about 4–6 weeks so that the tract is robust) or by ERCP.

Primary closure of the duct without a T-tube is acceptable in selected patients with complete clearance and a healthy duct, and reduces T-tube complications, but requires confidence in clearance.`,
        },
        {
          title: `Bilioenteric bypass`,
          content: `| Procedure | Indication | Comment |
|---|---|---|
| Choledochoduodenostomy (side-to-side) | Dilated duct with multiple primary stones, distal benign stricture | Simple; risk of "sump syndrome" (debris collecting in the blind distal duct) |
| Roux-en-Y hepaticojejunostomy | Bile duct injury, choledochal cyst excision, hilar or high strictures, malignant bypass | Standard reconstruction; Roux limb about 40–60 cm to prevent reflux |
| Choledochojejunostomy | Malignant distal obstruction at laparotomy | Durable palliation |
| Cholecystojejunostomy | Malignant distal obstruction with a patent cystic duct well clear of tumour | Simpler but more likely to fail as tumour advances |`,
        },
        {
          title: `Pancreatoduodenectomy (Whipple procedure)`,
          content: `The classical Whipple operation removes the head of the pancreas, the duodenum, the distal CBD and gallbladder, the distal stomach and the first part of the jejunum, together with regional lymph nodes. The pylorus-preserving variant (Traverso–Longmire) keeps the stomach and pylorus; survival and complication rates are broadly similar. Reconstruction is by pancreaticojejunostomy (or pancreaticogastrostomy), hepaticojejunostomy and gastrojejunostomy or duodenojejunostomy.

The principal complications are postoperative pancreatic fistula (defined and graded by the International Study Group of Pancreatic Surgery), delayed gastric emptying, post-pancreatectomy haemorrhage, which can be sudden and is often heralded by a small "sentinel" bleed, bile leak, intra-abdominal abscess and, later, exocrine and endocrine insufficiency. Mortality is low in high-volume centres and higher in low-volume units, which is why many health systems centralise this operation. Patients need pancreatic enzyme replacement and monitoring for diabetes after resection.`,
        },
      ],
    },
    {
      title: `Complications and Prognosis`,
      content: `Complications arise from the disease itself, from the jaundice, and from the procedures used to treat it.`,
      subsections: [
        {
          title: `Complications and their management`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Acute kidney injury | Falling urine output, rising creatinine | Restore volume, stop nephrotoxins, treat sepsis, renal replacement therapy if needed |
| Bleeding | Wound or drain bleeding, haematemesis, falling haemoglobin | Vitamin K, fresh frozen plasma, platelets, surgical or radiological control |
| Cholangitis and sepsis | Fever, rigors, rising bilirubin | Antibiotics, check stent or drain patency, re-drain |
| Post-ERCP pancreatitis | Abdominal pain and raised amylase after ERCP | Supportive care; rectal NSAID (indometacin or diclofenac 100 mg) before or after ERCP reduces risk in suitable patients |
| Bile leak | Bile in drain or wound, biliary peritonitis | Drain collections, endoscopic stent or sphincterotomy, relaparotomy for uncontrolled peritonitis |
| Retained stones | T-tube cholangiogram or recurrent symptoms | ERCP, or extraction through the T-tube tract |
| Stent occlusion | Recurrent jaundice or cholangitis | Stent exchange; metal stent for longer expected survival |
| Wound complications | Infection, dehiscence, incisional hernia | Nutrition, careful closure, wound care |
| Secondary biliary cirrhosis | Portal hypertension after long obstruction | Relieve obstruction early; may need transplant assessment |`,
        },
        {
          title: `Prognosis`,
          content: `Benign causes such as CBD stones carry an excellent prognosis once the duct is cleared and the gallbladder removed, provided the patient survives any cholangitis. Severe cholangitis remains lethal when drainage is delayed. Bile duct injury carries long-term morbidity, with a risk of recurrent stricture and, if poorly managed, secondary biliary cirrhosis.

Malignant obstructive jaundice has a poor prognosis overall. Pancreatic ductal adenocarcinoma has a five-year survival of only about 20–30% even after resection with adjuvant chemotherapy (higher in selected trial populations given modern combination regimens), and median survival of only months when unresectable. Ampullary carcinoma has substantially better results after resection. Hilar cholangiocarcinoma is resectable in a minority, and survival after palliation is short. In Nigeria, late presentation means that most malignant cases are managed palliatively, which makes the quality of palliation (relief of jaundice, itch, pain and vomiting, and honest communication with the family) the main determinant of the patient's experience.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The causes and management of obstructive jaundice differ importantly at the extremes of age and in pregnancy.`,
      subsections: [
        {
          title: `Neonates and children`,
          content: `Physiological neonatal jaundice is unconjugated. Any infant with jaundice persisting beyond 14 days (21 days if preterm), or with pale stools and dark urine at any age, must have a fractionated (split) bilirubin measured. Conjugated hyperbilirubinaemia in an infant is always pathological.

**Biliary atresia** is the most important surgical cause. It is a progressive obliterative cholangiopathy of the extrahepatic ducts that presents with persistent conjugated jaundice, acholic stools and hepatomegaly in an otherwise thriving infant. Investigation includes ultrasound (small or absent gallbladder, "triangular cord" sign), hepatobiliary scintigraphy (no excretion into the bowel), and liver biopsy, with operative cholangiography as the definitive test. Treatment is the Kasai portoenterostomy, and outcome depends strongly on age at operation: results are best when it is performed before about 60 days of life. Without surgery, cirrhosis and death occur in early childhood; many survivors eventually need liver transplantation. Late referral is a well-recognised problem in Nigeria, where pale stools are often not noticed or not reported; stool colour cards are a simple screening tool.

Other paediatric causes include choledochal cyst (classically pain, jaundice and a mass, though the full triad is uncommon), pigment stones in sickle cell disease and other haemolytic anaemias, biliary ascariasis, and inspissated bile syndrome.`,
        },
        {
          title: `Pregnancy`,
          content: `Jaundice in pregnancy is more often medical (viral hepatitis, intrahepatic cholestasis of pregnancy, acute fatty liver of pregnancy, HELLP syndrome, hyperemesis gravidarum) than surgical, and these causes must be excluded with the obstetric team. Gallstones are more common in pregnancy because oestrogen increases bile cholesterol saturation and progesterone reduces gallbladder emptying.

Ultrasound is the first-line imaging. MRCP without gadolinium is safe when further imaging is needed. ERCP can be performed with fetal shielding and minimised fluoroscopy when there is cholangitis or a confirmed CBD stone. Laparoscopic cholecystectomy is safest in the second trimester but can be performed in any trimester when clinically necessary, because recurrent biliary complications themselves endanger the fetus.`,
        },
        {
          title: `The elderly`,
          content: `Elderly patients are more likely to have malignancy, may present atypically (confusion, falls, or septic shock without fever or pain), have less physiological reserve and frequently have comorbidity. Age of 75 years or more is a grade II criterion in the Tokyo cholangitis guidelines. Endoscopic treatment is usually preferred to open surgery for stones in frail patients; a long-term biliary stent is an acceptable option when cholecystectomy is too risky. For malignancy, decisions should be based on physiological fitness and the patient's wishes rather than chronological age alone.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals lack ERCP, MRCP, EUS and interventional radiology, or have them intermittently, and patients often pay out of pocket. Good care is still possible if the surgeon is deliberate about priorities.`,
      subsections: [
        {
          title: `Making the most of what is available`,
          content: `- **Clinical skill first.** History, examination, Courvoisier's sign and a careful rectal examination narrow the differential cheaply.
- **Ultrasound is the workhorse.** A well-performed scan, ideally by an experienced sonologist or the surgeon, establishes dilatation, level, stones and often the cause. Repeating it after a few days can clarify an early or intermittent obstruction.
- **Prioritise tests that change management.** In a patient with obvious hepatic metastases and ascites, a CT is not needed to decide on palliation; in a fit patient with a small pancreatic head mass, CT staging is essential before deciding on resection or bypass.
- **Open surgery remains a valid option.** Open CBD exploration with T-tube drainage and open bilioenteric bypass are safe, effective and cheap when performed carefully. Surgical palliation (biliary bypass with gastrojejunostomy) avoids repeated stent exchanges that patients may not be able to afford or reach.
- **Percutaneous drainage** under ultrasound guidance can be developed in centres without fluoroscopy and can be lifesaving in cholangitis when ERCP is unavailable.
- **Refer appropriately.** Bile duct injuries, hilar tumours and resectable pancreatic cancers do best in centres with hepatobiliary expertise; the referring surgeon's job is to control sepsis, protect the kidneys and transfer the patient with complete information.`,
        },
        {
          title: `Common local pitfalls`,
          content: `- Assuming every jaundiced patient with fever has "malaria" or "hepatitis" and missing cholangitis.
- Long periods of herbal treatment before presentation, which delays diagnosis and may add drug-induced liver injury.
- Operating before vitamin K has corrected the INR, or without adequate fluid and urine output monitoring.
- Inadequate counselling about cost and prognosis, so that families abandon treatment halfway.
- Forgetting the infective, parasitic and haemolytic causes that are commoner in the tropics, such as Ascaris, sickle cell pigment stones and tuberculous lymphadenopathy at the porta hepatis.

Whatever the setting, structured multidisciplinary discussion between surgeons, physicians, radiologists, pathologists and oncologists improves decisions, and honest early palliative care planning improves the experience of patients with incurable disease.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Surgical jaundice is conjugated hyperbilirubinaemia caused by mechanical obstruction of bile flow; it presents with dark urine, pale stools and often pruritus.`,
    `The main surgical causes are CBD stones, carcinoma of the head of the pancreas and other periampullary tumours, cholangiocarcinoma and benign (often iatrogenic) strictures; in Nigerian series malignancy is a major share.`,
    `Obstructive jaundice is a multisystem disorder: coagulopathy from vitamin K malabsorption, acute kidney injury from endotoxaemia and hypovolaemia, infection, malnutrition and poor wound healing.`,
    `Courvoisier's law: in a jaundiced patient, a palpable gallbladder is unlikely to be caused by stones. It has exceptions and says nothing about an impalpable gallbladder.`,
    `Ultrasound is the first imaging test: duct dilatation confirms obstruction and the level of dilatation localises it.`,
    `MRCP and EUS have replaced diagnostic ERCP; ERCP is reserved for therapy. Stage a potentially resectable tumour with CT before any stent is placed.`,
    `Acute cholangitis is diagnosed and graded by the Tokyo Guidelines 2018; treatment is resuscitation, antibiotics and drainage timed to severity, preferably endoscopic.`,
    `Preoperative preparation includes parenteral vitamin K 10 mg daily for 3 days, generous hydration with urine output monitoring, antibiotic prophylaxis and nutritional support.`,
    `Routine preoperative biliary drainage before pancreatoduodenectomy increases complications; drain selectively, for cholangitis, very high bilirubin or when surgery will be delayed.`,
    `Palliation of malignant obstruction addresses jaundice, duodenal obstruction and pain; metal stents last longer than plastic stents, and surgical bypass is a valid alternative.`,
    `Conjugated jaundice in an infant is always pathological; biliary atresia needs a Kasai portoenterostomy, ideally before about 60 days of life.`,
    `Choledochal cysts are excised, not drained, because of their malignant potential.`,
  ],

  examTips: [
    `Structure any long-answer question as: definition, bilirubin physiology, causes (lumen, wall, outside), clinical features, investigations, preparation, definitive treatment, complications. Examiners reward a logical framework.`,
    `Be able to state Courvoisier's law exactly and give at least two exceptions; then state that it does not apply in reverse.`,
    `Know the TG18 diagnostic criteria (A inflammation, B cholestasis, C imaging) and the three severity grades, with timing of drainage for each grade.`,
    `When asked about preoperative preparation, list the problems (bleeding, renal failure, infection, malnutrition) and match a measure to each, with the vitamin K dose and duration.`,
    `In a vignette with painless progressive jaundice, weight loss and a palpable gallbladder, the next best test is contrast-enhanced CT, not ERCP; if the vignette adds rigors and hypotension, the answer becomes urgent biliary drainage.`,
    `Learn the Bismuth–Corlette, Strasberg and Todani classifications as tables; they are favourite short-note and viva questions.`,
    `Remember the van der Gaag (2010) trial as the evidence against routine preoperative biliary drainage.`,
  ],

  clinicalPearls: [
    `Look for jaundice in the sclerae and under the tongue in daylight; in dark skin it is easily missed under fluorescent ward lights.`,
    `A prolonged prothrombin time that corrects after parenteral vitamin K points to obstruction; one that does not correct points to hepatocellular failure.`,
    `Fluctuating jaundice with melaena or anaemia in an elderly patient suggests an ampullary tumour that is bleeding and sloughing.`,
    `A collapsed gallbladder with dilated intrahepatic ducts and a normal CBD means the block is above the cystic duct: think hilar cholangiocarcinoma, hilar nodes or Mirizzi syndrome.`,
    `Bilirubin may fall slowly after successful drainage because of delta-bilirubin bound to albumin; judge stent function by the trend and by symptoms, not one result.`,
    `CA 19-9 rises in benign obstruction and cholangitis; measure it after the jaundice is relieved if you want it to mean anything.`,
    `A patient who is "not quite right" a few days after cholecystectomy, with abdominal distension or a rising bilirubin, has a bile duct injury or leak until proven otherwise.`,
    `In a deeply jaundiced patient, catheterise and chart hourly urine output before, during and after any procedure; oliguria is the earliest warning of renal injury.`,
  ],

  commonMistakes: [
    `Labelling a febrile jaundiced patient as malaria or viral hepatitis and missing acute cholangitis, which needs urgent drainage.`,
    `Performing a diagnostic ERCP and inserting a stent before CT staging of a potentially resectable pancreatic head cancer.`,
    `Proceeding to intervention with an uncorrected INR, or giving vitamin K and never rechecking the INR before the procedure.`,
    `Relying on antibiotics alone in severe cholangitis instead of draining the obstructed biliary tree.`,
    `Assuming non-dilated ducts on ultrasound exclude obstruction, when early, intermittent or sclerosing obstruction may not dilate the ducts.`,
    `Removing a T-tube before a cholangiogram has confirmed clearance and before a mature tract has formed.`,
    `Draining a choledochal cyst into the bowel rather than excising it.`,
    `Attempting a repair of a bile duct injury without hepatobiliary expertise, rather than draining and referring.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Jarnagin WR, editor. Blumgart's Surgery of the Liver, Biliary Tract, and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `Badoe EA, Archampong EQ, da Rocha-Afodu JT, editors. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Accra: Ghana Publishing Corporation; 2009.`,
    `Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.`,
    `Miura F, Okamoto K, Takada T, et al. Tokyo Guidelines 2018: initial management of acute biliary infection and flowchart for acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):31–40.`,
    `Gomi H, Solomkin JS, Schlossberg D, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3–16.`,
    `Dixon JM, Armstrong CP, Duffy SW, Davies GC. Factors affecting morbidity and mortality after surgery for obstructive jaundice: a review of 373 patients. Gut. 1983;24(9):845–852.`,
    `ASGE Standards of Practice Committee; Buxbaum JL, Abbas Fehmi SM, Sultan S, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075–1105.`,
    `Williams E, Beckingham I, El Sayed G, et al. Updated guideline on the management of common bile duct stones (CBDS). Gut. 2017;66(5):765–782.`,
    `van der Gaag NA, Rauws EA, van Eijck CH, et al. Preoperative biliary drainage for cancer of the head of the pancreas. N Engl J Med. 2010;362(2):129–137.`,
    `Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.`,
    `Todani T, Watanabe Y, Narusue M, Tabuchi K, Okajima K. Congenital bile duct cysts: classification, operative procedures, and review of thirty-seven cases including cancer arising from choledochal cyst. Am J Surg. 1977;134(2):263–269.`,
    `Csendes A, Díaz JC, Burdiles P, Maluenda F, Nava O. Mirizzi syndrome and cholecystobiliary fistula: a unifying classification. Br J Surg. 1989;76(11):1139–1143.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Pancreatic Adenocarcinoma. Plymouth Meeting, PA: NCCN; current version.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 62-year-old man has had progressive painless jaundice for 6 weeks, generalised itching and 8 kg weight loss. His urine is dark and stools pale. A non-tender, smooth, pear-shaped mass moves with respiration below the right costal margin. Which is the most likely diagnosis?`,
      options: [
        `Choledocholithiasis with a chronically inflamed gallbladder`,
        `Hilar cholangiocarcinoma (Bismuth type IV)`,
        `Carcinoma of the head of the pancreas`,
        `Acute viral hepatitis`,
        `Mirizzi syndrome type I`,
      ],
      correctAnswer: 2,
      explanation: `Progressive painless jaundice with weight loss and a palpable non-tender gallbladder (Courvoisier's sign) points to malignant obstruction of the distal CBD, most commonly carcinoma of the pancreatic head. Hilar cholangiocarcinoma obstructs above the cystic duct, so the gallbladder is collapsed. Choledocholithiasis usually causes painful, fluctuating jaundice, and a chronically inflamed gallbladder is fibrotic and does not distend. Viral hepatitis does not produce a palpable gallbladder. Mirizzi syndrome is a rare exception to Courvoisier's law and usually presents with pain.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman with known gallstones presents with fever of 39.2 °C, rigors, jaundice and right upper quadrant pain. Blood pressure is 80/50 mmHg despite 2 L of crystalloid, and she is confused. Ultrasound shows a dilated CBD of 12 mm with a distal stone. After resuscitation and antibiotics, what is the most appropriate next step?`,
      options: [
        `Urgent ERCP with biliary drainage`,
        `Emergency open cholecystectomy and CBD exploration`,
        `Continue antibiotics for 48 hours and reassess`,
        `Elective laparoscopic cholecystectomy in 6 weeks`,
        `MRCP to confirm the stone before any intervention`,
      ],
      correctAnswer: 0,
      explanation: `She has Reynolds' pentad and TG18 grade III cholangitis (cardiovascular and neurological dysfunction). Definitive treatment is urgent biliary decompression once resuscitation and organ support have started, and endoscopic drainage is the first choice. Antibiotics alone fail because raised intrabiliary pressure drives bacteraemia. Open surgery in a shocked septic patient has much higher mortality and is reserved for failure of endoscopic and percutaneous routes. MRCP delays treatment, and the ultrasound already shows the cause.`,
    },
    {
      id: 'q3',
      question: `A jaundiced 58-year-old man has an INR of 2.1. Which result after 10 mg of intravenous vitamin K daily for 3 days would best support an obstructive rather than a hepatocellular cause of the coagulopathy?`,
      options: [
        `INR unchanged at 2.1`,
        `INR rises to 2.6`,
        `Platelet count falls to 80 × 10⁹/L`,
        `Fibrinogen rises above normal`,
        `INR falls to 1.1`,
      ],
      correctAnswer: 4,
      explanation: `In obstruction, the coagulopathy is due to malabsorption of fat-soluble vitamin K, because bile salts cannot reach the gut; hepatocyte synthetic function is preserved. Parenteral vitamin K bypasses the gut and corrects the INR within 24–48 hours. An unchanged or worsening INR indicates hepatocellular failure, in which the liver cannot synthesise clotting factors even with vitamin K. Platelet count and fibrinogen are not the measures used for this bedside discriminating test.`,
    },
    {
      id: 'q4',
      question: `A 34-year-old woman presents with jaundice 5 days after an apparently uneventful laparoscopic cholecystectomy. MRCP shows complete transection of the common hepatic duct with about 1 cm of duct remaining below the confluence. What Strasberg class is this injury?`,
      options: [
        `Strasberg A`,
        `Strasberg E2`,
        `Strasberg D`,
        `Strasberg B`,
        `Strasberg E4`,
      ],
      correctAnswer: 1,
      explanation: `Complete circumferential injury of the main duct is Strasberg type E, subdivided by the length of common hepatic duct remaining. Less than 2 cm remaining below the confluence is E2; more than 2 cm would be E1. E4 means the confluence itself is destroyed. Type A is a cystic stump or liver bed leak, type B is occlusion of an aberrant right duct, and type D is a lateral injury without transection. Definitive repair would be a Roux-en-Y hepaticojejunostomy.`,
    },
    {
      id: 'q5',
      question: `A 55-year-old man has painless jaundice. Ultrasound shows dilated intrahepatic ducts, a normal-calibre CBD and a collapsed gallbladder. There are no gallstones. What is the most appropriate next investigation?`,
      options: [
        `Diagnostic ERCP with stent placement`,
        `Endoscopic ultrasound of the pancreatic head`,
        `Hepatobiliary scintigraphy`,
        `MRCP before any biliary instrumentation`,
        `Oral cholecystography`,
      ],
      correctAnswer: 3,
      explanation: `Dilated intrahepatic ducts with a normal CBD and collapsed gallbladder indicate a hilar obstruction, most likely hilar cholangiocarcinoma. MRCP maps the ductal anatomy and Bismuth–Corlette extent non-invasively and should be done before any stent, because instrumentation introduces infection and artefact and may contaminate ducts that cannot be drained. ERCP first risks cholangitis. EUS is best for distal lesions. Scintigraphy and oral cholecystography do not define a hilar stricture.`,
    },
    {
      id: 'q6',
      question: `A 64-year-old woman with a 2.5 cm pancreatic head mass on pancreatic-protocol CT has no vascular contact and no metastases. Bilirubin is 180 µmol/L; she has no fever and surgery can be scheduled within one week. What is the best management of her jaundice?`,
      options: [
        `Proceed directly to pancreatoduodenectomy without preoperative biliary drainage`,
        `Routine ERCP and plastic stent, then surgery after 6 weeks`,
        `Percutaneous transhepatic drainage for 4 weeks before surgery`,
        `Cholecystojejunostomy first, then resection later`,
        `Wait until the bilirubin falls spontaneously below 50 µmol/L`,
      ],
      correctAnswer: 0,
      explanation: `The van der Gaag trial (2010) showed that routine preoperative biliary drainage before pancreatoduodenectomy in patients with bilirubin up to about 250 µmol/L increased serious complications without improving surgical outcome. Early surgery is preferred when it can be done promptly and there is no cholangitis. Drainage is reserved for cholangitis, very high bilirubin, or expected delay. A staged bypass is unnecessary, and malignant obstruction does not resolve spontaneously.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old woman with biliary colic has a total bilirubin of 5.2 mg/dL (about 89 µmol/L) and a CBD of 9 mm on ultrasound, but no stone is seen in the duct. She has no fever. According to the ASGE 2019 guideline, what is the most appropriate next step?`,
      options: [
        `Laparoscopic cholecystectomy without any duct assessment`,
        `MRCP to look for a stone`,
        `EUS to look for a stone`,
        `ERCP for duct clearance, then cholecystectomy`,
        `Repeat liver function tests in 4 weeks`,
      ],
      correctAnswer: 3,
      explanation: `A total bilirubin above 4 mg/dL together with a dilated CBD places her in the ASGE high-risk group even without a visualised stone, so proceeding to therapeutic ERCP (or cholecystectomy with intraoperative cholangiography and exploration) is recommended. MRCP and EUS are appropriate for intermediate-risk patients, such as those with abnormal liver tests or dilatation alone. Cholecystectomy without duct assessment risks a retained stone, and waiting leaves her exposed to cholangitis or pancreatitis.`,
    },
    {
      id: 'q8',
      question: `Which of the following best explains why a jaundiced patient is at increased risk of acute kidney injury after biliary surgery?`,
      options: [
        `Direct obstruction of the renal tubules by unconjugated bilirubin crystals`,
        `Endotoxaemia due to absence of intestinal bile salts, combined with hypovolaemia`,
        `Hypercalcaemia caused by retained bile salts`,
        `Renal artery thrombosis from vitamin K deficiency`,
        `Excessive aldosterone production by the cholestatic liver`,
      ],
      correctAnswer: 1,
      explanation: `Bile salts normally bind and detoxify endotoxin in the gut lumen. In obstruction their absence allows endotoxin absorption, and reduced Kupffer cell clearance lets it reach the systemic circulation, causing renal vasoconstriction and tubular injury, aggravated by hypovolaemia. Hence generous hydration and urine output monitoring. Unconjugated bilirubin is albumin-bound and not filtered; vitamin K deficiency causes bleeding, not thrombosis; hypercalcaemia and aldosterone excess are not the mechanism.`,
    },
    {
      id: 'q9',
      question: `A 9-year-old boy with sickle cell anaemia presents with right upper quadrant pain and jaundice. Bilirubin is 120 µmol/L, of which 90 µmol/L is conjugated, and ALP is markedly raised. Ultrasound shows multiple gallstones and a CBD of 9 mm. What is the most likely explanation for his jaundice?`,
      options: [
        `Acute haemolytic crisis alone`,
        `Gilbert syndrome`,
        `Hepatic sequestration crisis`,
        `Transfusion-transmitted hepatitis C`,
        `Choledocholithiasis from pigment stones`,
      ],
      correctAnswer: 4,
      explanation: `Chronic haemolysis in sickle cell disease produces black pigment gallstones. Predominantly conjugated bilirubin, a markedly raised ALP and a dilated CBD indicate obstruction, most likely a stone in the duct. Haemolysis alone causes unconjugated hyperbilirubinaemia without duct dilatation. Gilbert syndrome is mild unconjugated jaundice. Hepatic sequestration causes painful hepatomegaly and falling haemoglobin without a dilated duct. Hepatitis C causes a hepatocellular pattern. Duct clearance and cholecystectomy are needed.`,
    },
    {
      id: 'q10',
      question: `A 78-year-old man has jaundice, fever of 39.3 °C and a white cell count of 14 × 10⁹/L. Bilirubin is 4 mg/dL and ultrasound shows a dilated CBD with a distal stone. Blood pressure, consciousness, urine output, platelets and INR are normal. Using the Tokyo Guidelines 2018, how is his cholangitis graded and managed?`,
      options: [
        `Grade I; antibiotics alone with no drainage required`,
        `Grade III; immediate drainage before resuscitation`,
        `Grade II; antibiotics and early biliary drainage`,
        `Grade III; urgent laparotomy`,
        `Not cholangitis; observe without antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `He meets the definite diagnostic criteria (fever and leucocytosis, jaundice, dilated duct). With no organ dysfunction he is not grade III, so urgent laparotomy or drainage before resuscitation is wrong. He has at least two grade II criteria: white cell count above 12 × 10⁹/L, fever of 39 °C or more and age 75 or over. Grade II cholangitis is treated with antibiotics and early biliary drainage, ideally within 24–48 hours. Antibiotics alone are appropriate only for grade I disease that responds.`,
    },
    {
      id: 'q11',
      question: `A 6-week-old girl has had jaundice since the second week of life. She is feeding and gaining weight well. Her stools are pale and urine dark. Conjugated bilirubin is 110 µmol/L of a total 160 µmol/L. Ultrasound shows a small, contracted gallbladder. What is the most appropriate management?`,
      options: [
        `Phototherapy and review in 2 weeks`,
        `Urgent referral for operative cholangiography and Kasai portoenterostomy`,
        `Stop breastfeeding for 48 hours`,
        `Oral ursodeoxycholic acid and review at 3 months`,
        `Exchange transfusion`,
      ],
      correctAnswer: 1,
      explanation: `Conjugated hyperbilirubinaemia with acholic stools and a small gallbladder in a thriving infant is biliary atresia until proven otherwise. Outcome depends on age at Kasai portoenterostomy, with best results before about 60 days, so she needs urgent referral. Phototherapy and exchange transfusion treat unconjugated hyperbilirubinaemia and do nothing here. Breast milk jaundice is unconjugated. Ursodeoxycholic acid and waiting would lose the window for successful surgery.`,
    },
    {
      id: 'q12',
      question: `Which statement about Courvoisier's law is correct?`,
      options: [
        `An impalpable gallbladder in a jaundiced patient excludes malignancy`,
        `A palpable gallbladder in a jaundiced patient is always due to pancreatic cancer`,
        `It applies equally to hilar and distal obstruction`,
        `A tender palpable gallbladder confirms carcinoma of the ampulla`,
        `In a jaundiced patient, a palpable gallbladder is unlikely to be caused by stones`,
      ],
      correctAnswer: 4,
      explanation: `Courvoisier's law is a probability statement: in the presence of jaundice, a palpable gallbladder is unlikely to be caused by stones, because stone disease usually leaves a fibrotic gallbladder. It does not work in reverse, so an impalpable gallbladder does not exclude malignancy, and hilar tumours above the cystic duct leave the gallbladder collapsed. There are exceptions, such as Mirizzi syndrome and a mucocele with a duct stone, so "always" is wrong.`,
    },
    {
      id: 'q13',
      question: `A 52-year-old man has had an open CBD exploration with T-tube insertion for multiple stones. On the eighth postoperative day a T-tube cholangiogram shows a 6 mm stone in the distal CBD with contrast flowing into the duodenum. He is well. What is the best plan?`,
      options: [
        `Leave the T-tube in place for a mature tract, then extract the stone radiologically through the tract or by ERCP`,
        `Remove the T-tube immediately and observe`,
        `Re-explore the CBD at open surgery the next day`,
        `Clamp the T-tube permanently and discharge without follow-up`,
        `Start oral ursodeoxycholic acid as the definitive treatment`,
      ],
      correctAnswer: 0,
      explanation: `A retained stone with a T-tube in place is best managed by allowing the tract to mature (usually several weeks) and then extracting the stone through the tract under radiological guidance, or by ERCP. Removing the tube now loses this access and risks bile leakage and later cholangitis. Re-operation carries unnecessary morbidity. Ursodeoxycholic acid rarely dissolves pigment or established duct stones and is not definitive. A retained stone must not be left without a plan.`,
    },
    {
      id: 'q14',
      question: `At laparotomy for presumed resectable carcinoma of the pancreatic head, a 66-year-old woman is found to have small peritoneal metastases. She is deeply jaundiced and has early satiety. What is the most appropriate operation?`,
      options: [
        `Pancreatoduodenectomy with peritonectomy`,
        `Close the abdomen and refer for endoscopic stenting later`,
        `Hepaticojejunostomy combined with gastrojejunostomy`,
        `Cholecystectomy alone`,
        `External T-tube drainage of the CBD`,
      ],
      correctAnswer: 2,
      explanation: `Peritoneal metastases make her unresectable, so palliation is the goal. Because she is already at laparotomy, a durable biliary bypass (hepaticojejunostomy or choledochojejunostomy) relieves the jaundice, and an added gastrojejunostomy treats or prevents duodenal obstruction, suggested by her early satiety. Resection does not benefit metastatic disease. Closing and stenting later is reasonable if she were not already open, but here it wastes the operation. An external T-tube causes fluid loss and poor quality of life, and cholecystectomy relieves nothing.`,
    },
    {
      id: 'q15',
      question: `A 28-year-old woman at 20 weeks' gestation has right upper quadrant pain, jaundice and a bilirubin of 85 µmol/L. Ultrasound shows gallstones and a CBD of 10 mm with a probable distal stone. She is afebrile. What is the most appropriate management?`,
      options: [
        `Termination of pregnancy before biliary intervention`,
        `Defer all treatment until after delivery`,
        `CT of the abdomen with intravenous contrast to confirm the stone`,
        `ERCP with stone extraction using fetal shielding and minimal fluoroscopy, then laparoscopic cholecystectomy in the second trimester`,
        `Open CBD exploration with T-tube`,
      ],
      correctAnswer: 3,
      explanation: `Symptomatic choledocholithiasis in pregnancy should be treated, because cholangitis and pancreatitis threaten both mother and fetus. ERCP is safe with shielding and minimal fluoroscopy, and the second trimester is the safest time for laparoscopic cholecystectomy. MRCP without gadolinium, not CT, is used if more imaging is needed. Deferring treatment exposes her to recurrent complications for 20 weeks. Termination is not indicated, and open exploration is more invasive than necessary.`,
    },
    {
      id: 'q16',
      question: `A 38-year-old woman has intermittent jaundice and right upper quadrant pain. MRCP shows a fusiform dilatation of the extrahepatic bile duct with a long common pancreaticobiliary channel; the intrahepatic ducts are normal. What is the recommended treatment?`,
      options: [
        `Cystoduodenostomy`,
        `Endoscopic sphincterotomy alone`,
        `Observation with annual ultrasound`,
        `Cystojejunostomy`,
        `Excision of the cyst with Roux-en-Y hepaticojejunostomy`,
      ],
      correctAnswer: 4,
      explanation: `This is a Todani type I choledochal cyst, associated with an abnormal pancreaticobiliary junction and a substantial risk of cholangiocarcinoma. Treatment is complete excision of the extrahepatic cyst with Roux-en-Y hepaticojejunostomy. Internal drainage into the duodenum or jejunum relieves obstruction but leaves the malignant epithelium in place and causes reflux cholangitis, so it is obsolete. Sphincterotomy suits some type III choledochoceles only. Observation ignores both symptoms and cancer risk.`,
    },
    {
      id: 'q17',
      question: `A 74-year-old man has unresectable pancreatic head cancer with liver metastases and is jaundiced with severe itching. His expected survival is about 6 months. ERCP is available. What is the best method of relieving his jaundice?`,
      options: [
        `Plastic stent changed every 3 months`,
        `Open hepaticojejunostomy`,
        `Endoscopic self-expanding metal stent`,
        `Percutaneous external biliary drain left in permanently`,
        `Cholestyramine alone`,
      ],
      correctAnswer: 2,
      explanation: `For malignant distal obstruction with expected survival beyond a few months, a self-expanding metal stent stays patent longer than a plastic stent, reducing repeated procedures and episodes of cholangitis. Open bypass is more invasive and not justified in a frail patient with metastases when endoscopic stenting is available. A permanent external drain loses bile and electrolytes and impairs quality of life. Cholestyramine does not work when obstruction is complete; drainage itself relieves the pruritus.`,
    },
    {
      id: 'q18',
      question: `A 47-year-old woman undergoing open cholecystectomy is found to have a large stone impacted in Hartmann's pouch eroding into the common hepatic duct, with a fistula involving about one-quarter of the duct circumference. Which Csendes type of Mirizzi syndrome is this?`,
      options: [
        `Type II`,
        `Type I`,
        `Type III`,
        `Type IV`,
        `Type Vb`,
      ],
      correctAnswer: 0,
      explanation: `Csendes type II is a cholecystobiliary fistula involving less than one-third of the duct circumference. Type I is external compression without a fistula; type III involves up to two-thirds of the circumference; type IV involves complete destruction of the duct wall; type V adds a cholecystoenteric fistula, with Vb indicating gallstone ileus. Type II is usually managed by subtotal cholecystectomy with repair of the defect over a T-tube or with a gallbladder remnant flap.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old jaundiced man is scheduled for a Roux-en-Y hepaticojejunostomy. Bilirubin is 310 µmol/L, creatinine is normal and INR has corrected after vitamin K. Which perioperative measure most directly reduces his risk of postoperative acute kidney injury?`,
      options: [
        `Routine oral lactulose for 2 weeks`,
        `Gentamicin prophylaxis at induction`,
        `Restricting intravenous fluids to avoid hepatic congestion`,
        `Intravenous crystalloid before and during surgery with urinary catheter and hourly urine output monitoring`,
        `Routine high-dose mannitol for all jaundiced patients`,
      ],
      correctAnswer: 3,
      explanation: `Hypovolaemia combined with endotoxaemia drives renal injury in jaundiced patients, so the established core measure is adequate hydration from before surgery, with a catheter and hourly urine output monitoring. Mannitol, lactulose and oral bile salts have been tried, but trials have not shown consistent benefit and they are not routine. Gentamicin is nephrotoxic and best avoided. Fluid restriction increases the risk of prerenal and then established renal failure.`,
    },
    {
      id: 'q20',
      question: `A 26-year-old woman from a rural community presents with colicky epigastric pain, mild jaundice and vomiting. Ultrasound shows a long, echogenic, tubular, moving structure within a mildly dilated CBD. She is afebrile with stable observations. What is the most appropriate initial management?`,
      options: [
        `Immediate open CBD exploration`,
        `Conservative treatment with analgesia, fluids and an anthelmintic, with ERCP extraction if symptoms persist`,
        `Pancreatoduodenectomy`,
        `Percutaneous transhepatic drainage`,
        `Laparoscopic cholecystectomy only`,
      ],
      correctAnswer: 1,
      explanation: `The ultrasound appearance is typical of biliary ascariasis. Most patients settle with conservative treatment (analgesia, fluids, antispasmodics, antibiotics if infected) and an anthelmintic such as albendazole, as worms often leave the duct spontaneously. ERCP extraction is used for persistent symptoms, cholangitis or a worm remaining in the duct. Open exploration is reserved for failure or complications. Percutaneous drainage and cholecystectomy do not address the worm, and resection is inappropriate for a benign parasitic cause.`,
    },
    {
      id: 'q21',
      question: `Six days after laparoscopic cholecystectomy, a 41-year-old woman has abdominal distension, anorexia and low-grade fever. Bilirubin is 52 µmol/L. Ultrasound shows a moderate subhepatic fluid collection without duct dilatation. What is the most appropriate next step?`,
      options: [
        `Percutaneous drainage of the collection and imaging of the biliary tree (MRCP or ERCP) to define the leak`,
        `Reassure her that this is postoperative ileus and discharge`,
        `Immediate end-to-end repair of the common bile duct by the operating surgeon`,
        `Start antibiotics alone and review in a week`,
        `CA 19-9 to exclude malignancy`,
      ],
      correctAnswer: 0,
      explanation: `A patient who fails to progress after cholecystectomy with a subhepatic collection and a raised bilirubin has a bile leak or duct injury until proven otherwise. Sepsis and bile are controlled first by percutaneous drainage, then the anatomy is defined; a cystic stump leak (Strasberg A) can be treated by an ERCP stent. Reassurance or antibiotics alone miss a treatable leak. Immediate end-to-end repair by a non-specialist has a high stricture rate. CA 19-9 is irrelevant.`,
    },
    {
      id: 'q22',
      question: `A 68-year-old man is deeply jaundiced from a distal biliary stricture. CA 19-9 is 900 U/mL. After stenting, his bilirubin returns to normal and CA 19-9 falls to 25 U/mL. What is the best interpretation?`,
      options: [
        `The tumour has responded to stenting`,
        `The initial CA 19-9 elevation was largely due to cholestasis, so the marker is unreliable in the presence of jaundice`,
        `The patient is Lewis antigen negative`,
        `The stent has occluded`,
        `This confirms pancreatic adenocarcinoma`,
      ],
      correctAnswer: 1,
      explanation: `CA 19-9 rises in benign biliary obstruction and cholangitis, so a very high level in a jaundiced patient is not diagnostic of cancer. Its normalisation after drainage shows that much of the elevation was due to cholestasis. A stent does not treat a tumour. Lewis-negative patients cannot produce CA 19-9 at all, so the initial high value excludes that. An occluded stent would cause the bilirubin to rise. The marker is best measured after jaundice is relieved.`,
    },
    {
      id: 'q23',
      question: `A 71-year-old man has a hilar cholangiocarcinoma involving the confluence and extending into the right hepatic duct but not the left. What is the Bismuth–Corlette type?`,
      options: [
        `Type I`,
        `Type II`,
        `Type IIIb`,
        `Type IIIa`,
        `Type IV`,
      ],
      correctAnswer: 3,
      explanation: `Bismuth–Corlette type IIIa is a tumour involving the confluence and extending into the right hepatic duct; IIIb is the same on the left. Type I is confined to the common hepatic duct below the confluence, type II involves the confluence only, and type IV involves both hepatic ducts or is multifocal. A type IIIa tumour, if otherwise resectable, would be treated by bile duct resection with extended right hepatectomy including the caudate lobe.`,
    },
    {
      id: 'q24',
      question: `A 60-year-old woman has jaundice. Bilirubin is 140 µmol/L, ALT 1,850 U/L, ALP mildly raised, and the INR does not correct with intravenous vitamin K. Ultrasound shows normal-calibre ducts and no gallstones. What is the most likely category of jaundice?`,
      options: [
        `Extrahepatic obstruction by a CBD stone`,
        `Haemolytic jaundice`,
        `Malignant distal biliary obstruction`,
        `Mirizzi syndrome`,
        `Hepatocellular jaundice`,
      ],
      correctAnswer: 4,
      explanation: `Very high transaminases with only a mildly raised ALP, a coagulopathy that does not correct with parenteral vitamin K and non-dilated ducts indicate hepatocellular injury, such as viral or drug-induced hepatitis. Obstruction gives a predominantly cholestatic pattern with dilated ducts and a vitamin K-responsive INR. Haemolysis produces unconjugated bilirubin with normal liver enzymes. Mirizzi syndrome dilates the common hepatic duct above the impacted stone, and ultrasound here shows no stones.`,
    },
    {
      id: 'q25',
      question: `A 45-year-old woman presents to a district hospital with gallstones, a dilated CBD containing several 15 mm stones and a bilirubin of 95 µmol/L. She is afebrile. There is no ERCP service within reach and she cannot afford transfer. Her INR has been corrected. What is the most appropriate definitive management?`,
      options: [
        `Cholecystectomy alone and observe the duct stones`,
        `Percutaneous transhepatic stent placed by the surgeon without imaging`,
        `Open cholecystectomy with CBD exploration and T-tube drainage`,
        `Long-term oral antibiotics`,
        `Oral ursodeoxycholic acid for 6 months`,
      ],
      correctAnswer: 2,
      explanation: `Where ERCP and advanced laparoscopy are unavailable, open cholecystectomy with CBD exploration, stone extraction and T-tube drainage is safe, effective and affordable after adequate preparation. Large duct stones will not pass spontaneously, so cholecystectomy alone leaves her at risk of cholangitis and pancreatitis. Dissolution therapy rarely works for large duct stones, and prolonged antibiotics treat nothing definitively. Percutaneous stenting needs imaging guidance and expertise and is not definitive for stones.`,
    },
  ],
};

export default article;
