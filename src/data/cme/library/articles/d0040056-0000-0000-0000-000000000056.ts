import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Management of Inflammatory Bowel Disease: Ulcerative Colitis and Crohn Disease`,

  overview: `Inflammatory bowel disease (IBD) is the collective name for two chronic, relapsing, immune-mediated inflammatory disorders of the gut: ulcerative colitis (UC) and Crohn disease (CD). A third group, IBD unclassified (IBDU), describes colitis that cannot be confidently assigned to either. Ulcerative colitis is a continuous mucosal inflammation that begins in the rectum and extends proximally for a variable distance, never beyond the colon apart from a short "backwash" ileitis. Crohn disease is a patchy, transmural, often granulomatous inflammation that can affect any part of the gastrointestinal tract from mouth to anus, most commonly the terminal ileum, and which characteristically produces strictures, fistulas, abscesses and perianal disease.

For the surgeon the difference between the two diseases is fundamental. In ulcerative colitis the disease is confined to an organ that can be removed, so proctocolectomy cures the intestinal disease, and the surgical questions are when to operate, how to keep the patient alive through an acute severe attack, and whether to restore continuity with an ileal pouch. In Crohn disease surgery is never curative: the disease recurs, usually just proximal to the anastomosis, and a patient may face several operations over a lifetime. The guiding principles are therefore to operate only for complications or failure of medical treatment, to remove as little bowel as possible, to control sepsis and restore nutrition before any anastomosis, and to prevent recurrence afterwards.

Medical therapy has changed greatly over the last three decades. Biologic agents (anti-TNF antibodies such as infliximab and adalimumab, anti-integrin vedolizumab, anti-interleukin agents such as ustekinumab) and small molecules have reduced, but not removed, the need for surgery. Surgery remains a planned, valuable treatment that should be offered at the right time rather than a last resort after years of steroid dependence and malnutrition. Modern IBD care is delivered by a multidisciplinary team in which the colorectal surgeon, gastroenterologist, radiologist, histopathologist, stoma nurse, dietitian and psychologist plan together.

IBD was long regarded as rare in sub-Saharan Africa. Published Nigerian experience consists largely of small hospital case series, but the disease is increasingly recognised as urbanisation, dietary change and access to colonoscopy grow. In our setting it must be distinguished carefully from intestinal tuberculosis, amoebic colitis, schistosomiasis and infective colitis, and its treatment is constrained by the cost of biologics, limited access to stoma appliances and specialist nursing, and late presentation with complications. This lecture covers the definitions, epidemiology, pathology and classification of IBD, the indications for surgery, the management of acute severe colitis, the elective operations for ulcerative colitis including the ileal pouch, the operative principles for Crohn disease of the small bowel, colon and perineum, complications, prevention of postoperative recurrence, special groups and practice in resource-limited settings.`,

  learningObjectives: [
    `Contrast the pathology, distribution and natural history of ulcerative colitis and Crohn disease, and explain why surgery cures one and not the other`,
    `Classify IBD using the Montreal classification and assess severity of colitis with the Truelove and Witts criteria`,
    `List the emergency, urgent and elective indications for surgery in ulcerative colitis and Crohn disease`,
    `Manage acute severe ulcerative colitis from admission through medical rescue to timely subtotal colectomy, including recognition of toxic megacolon and perforation`,
    `Compare the elective operations for ulcerative colitis, including restorative proctocolectomy with ileal pouch–anal anastomosis, and counsel a patient about their outcomes and complications`,
    `Apply the principles of bowel-conserving surgery in Crohn disease, including resection margins, strictureplasty, management of abscess and fistula, and preoperative optimisation`,
    `Plan the management of perianal Crohn disease, including examination under anaesthesia, setons and combined medical therapy`,
    `Outline prevention and surveillance of postoperative Crohn recurrence and colitis-associated neoplasia`,
    `Adapt the diagnosis and surgical management of IBD to a resource-limited Nigerian setting, including exclusion of intestinal tuberculosis`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `Ulcerative colitis and Crohn disease share a clinical pattern of relapse and remission, extraintestinal manifestations and response to immunosuppression, but differ in distribution, depth of inflammation and complications. About 10–15% of patients with colitis cannot be classified at first presentation and are labelled IBD unclassified; when the label is applied to a colectomy specimen the older term indeterminate colitis is used. This matters surgically, because the decision to construct an ileal pouch depends on confidence that the patient does not have Crohn disease.`,
      subsections: [
        {
          title: `Global burden`,
          content: `IBD is most common in Northern Europe and North America, where prevalence exceeds 0.3% of the population. A systematic review of population-based studies published in 2017 showed that while incidence has stabilised in Western countries, it is rising in newly industrialised countries in Asia, South America and Africa, mirroring urbanisation and westernised diet. The peak age of onset is 15–30 years, with a smaller second peak in the sixth and seventh decades. Ulcerative colitis affects men and women roughly equally; Crohn disease is slightly more common in women in Western series.

Smoking has opposite effects in the two diseases: it roughly doubles the risk of Crohn disease and worsens its course and postoperative recurrence, whereas ulcerative colitis is more common in ex-smokers and non-smokers. Appendicectomy for true appendicitis in early life appears protective against ulcerative colitis. A family history is present in about 10–15% of patients, and more than 200 susceptibility loci have been identified, including NOD2 variants associated with ileal, stricturing Crohn disease.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Reliable population-based incidence figures for Nigeria do not exist. Hospital reports from Lagos, Ibadan, Enugu and other centres describe small numbers of patients, frequently diagnosed late, and many after initial treatment for tuberculosis, amoebiasis or typhoid. The true burden is almost certainly underestimated because colonoscopy and histopathology are not universally available, and because the clinical picture overlaps with infections common in the region.

Several practical consequences follow. First, every patient presenting with chronic bloody diarrhoea, chronic right iliac fossa pain with a mass, or a perianal fistula that will not heal should have IBD in the differential diagnosis. Second, intestinal tuberculosis must be actively excluded before steroids or anti-TNF agents are given, because both can cause disseminated tuberculosis. Third, many patients come to the surgeon with complications (perforation, obstruction, fistula, toxic colitis) rather than with uncomplicated disease, which shapes the type of operation that is safe.`,
        },
      ],
    },
    {
      title: `Pathology and Pathophysiology`,
      content: `IBD arises from an inappropriate, sustained immune response to the intestinal microbiota in a genetically susceptible host, triggered and modulated by environmental factors. Defects in epithelial barrier function, autophagy and innate immune sensing of bacteria (as with NOD2 variants) allow bacterial antigens to drive chronic T-cell activation, with excess production of TNF-alpha, interleukin-12/23 and other cytokines. This is why the biologic agents that block these pathways work, and why diversion of the faecal stream quietens Crohn disease of the distal bowel.`,
      subsections: [
        {
          title: `Ulcerative colitis`,
          content: `The inflammation is confined to the mucosa and superficial submucosa. It starts at the dentate line and spreads proximally in continuity, without skip lesions. Macroscopically the mucosa is granular, friable and haemorrhagic, with superficial ulcers and, in long-standing disease, inflammatory pseudopolyps, loss of haustra and a shortened, narrowed "lead-pipe" colon. Microscopically there is diffuse crypt architectural distortion, crypt abscesses, goblet cell depletion and a heavy plasma cell infiltrate at the base of the mucosa.

The rectum may appear relatively spared after topical treatment, and a caecal patch of inflammation around the appendiceal orifice can occur in left-sided disease; neither feature means the patient has Crohn disease. In fulminant colitis the inflammation can extend through the muscle layer, the colon loses its tone and dilates (toxic megacolon), and the thin wall may perforate.`,
        },
        {
          title: `Crohn disease`,
          content: `The inflammation is transmural and discontinuous. Early lesions are aphthous ulcers over lymphoid follicles; these coalesce into deep linear (serpiginous) ulcers separated by oedematous mucosa, giving a cobblestone appearance. Transmural inflammation produces fibrosis and thickening of the wall, strictures, and fissures that penetrate through the wall to form abscesses and fistulas into adjacent bowel, bladder, vagina or skin. Mesenteric fat wraps around the antimesenteric border of the diseased bowel (creeping fat), a reliable operative sign of active disease. Non-caseating granulomas are found in only about a third to a half of resection specimens, so their absence does not exclude the diagnosis.

The behaviour of the disease tends to evolve: most patients present with inflammatory disease, and over ten to twenty years an increasing proportion develop stricturing or penetrating complications. Fibrotic strictures do not respond to anti-inflammatory drugs, which is the main reason most patients with ileal Crohn disease eventually need an operation.`,
        },
        {
          title: `Distinguishing the two diseases`,
          content: `| Feature | Ulcerative colitis | Crohn disease |
| --- | --- | --- |
| Distribution | Rectum and colon, continuous | Mouth to anus, skip lesions |
| Rectal involvement | Almost always | Often spared |
| Depth | Mucosal | Transmural |
| Granulomas | Absent | Present in a minority |
| Fistulas and abscesses | Rare | Common |
| Perianal disease | Uncommon, minor | Common, often complex |
| Strictures | Uncommon (suspect cancer) | Common |
| Terminal ileum | Normal or mild backwash | Commonly diseased |
| Effect of smoking | Protective | Harmful |
| Proctocolectomy | Cures intestinal disease | Does not cure; recurrence |`,
        },
      ],
    },
    {
      title: `Classification and Severity Assessment`,
      content: `Classification describes the extent and behaviour of disease, predicts complications and guides choice of operation. The Montreal classification is the standard for both diseases. Severity scoring of an attack of colitis decides who must be admitted, and day-by-day reassessment decides who needs rescue therapy or colectomy.`,
      subsections: [
        {
          title: `Montreal classification of Crohn disease`,
          content: `| Category | Code | Definition |
| --- | --- | --- |
| Age at diagnosis | A1 | 16 years or younger |
| Age at diagnosis | A2 | 17–40 years |
| Age at diagnosis | A3 | Over 40 years |
| Location | L1 | Terminal ileum |
| Location | L2 | Colon |
| Location | L3 | Ileocolon |
| Location | L4 | Isolated upper GI (modifier added to L1–L3) |
| Behaviour | B1 | Non-stricturing, non-penetrating |
| Behaviour | B2 | Stricturing |
| Behaviour | B3 | Penetrating (fistula, abscess) |
| Modifier | p | Perianal disease present |

Stricturing and penetrating behaviour, perianal disease, young age at onset and the need for steroids at diagnosis are features of a disabling course and of a higher chance of surgery.`,
        },
        {
          title: `Montreal classification of ulcerative colitis`,
          content: `| Code | Extent | Definition |
| --- | --- | --- |
| E1 | Proctitis | Limited to the rectum |
| E2 | Left-sided colitis | Distal to the splenic flexure |
| E3 | Extensive colitis | Proximal to the splenic flexure (pancolitis) |

Severity is graded S0 (remission) to S3 (severe). Extensive disease carries a higher risk of colectomy and of colorectal cancer than proctitis.`,
        },
        {
          title: `Truelove and Witts criteria`,
          content: `The Truelove and Witts criteria (1955), modified for current practice, remain the bedside standard for identifying acute severe ulcerative colitis (ASUC). A patient has ASUC if there are six or more bloody stools a day plus at least one sign of systemic toxicity.

| Parameter | Mild | Severe |
| --- | --- | --- |
| Bloody stools per day | Fewer than 4 | 6 or more |
| Pulse | Normal | Over 90 per minute |
| Temperature | Normal | Over 37.8 °C |
| Haemoglobin | Normal | Under 105 g/L |
| ESR | Under 20 mm/h | Over 30 mm/h |
| CRP (modern addition) | Normal | Over 30 mg/L |

Moderate disease lies between the two columns. ASUC is a medical emergency with a historical mortality of about a quarter before corticosteroids; with modern combined medical and surgical care mortality in specialist centres is now around 1%, and most deaths follow delayed surgery.`,
        },
      ],
    },
    {
      title: `Clinical Features and Investigations`,
      content: `Ulcerative colitis presents with bloody diarrhoea, urgency, tenesmus and mucus, with systemic upset in more severe attacks. Crohn disease presents more variably: chronic diarrhoea (often without blood in ileal disease), colicky abdominal pain, weight loss, fever, a right iliac fossa mass, subacute obstruction, perianal abscess or fistula, or growth failure in a child. Both diseases cause extraintestinal manifestations: peripheral arthropathy, sacroiliitis and ankylosing spondylitis, erythema nodosum, pyoderma gangrenosum, episcleritis and uveitis, primary sclerosing cholangitis (PSC, mainly with UC), gallstones and oxalate renal stones (with ileal Crohn disease or resection), and venous thromboembolism.`,
      subsections: [
        {
          title: `Laboratory tests`,
          content: `- Full blood count: anaemia (iron deficiency, chronic disease, B12 deficiency after ileal disease), leucocytosis, thrombocytosis as a marker of inflammation.
- CRP and ESR: CRP tracks activity better in Crohn disease than in ulcerative colitis; a rising CRP on steroids predicts failure.
- Urea, electrolytes and magnesium: hypokalaemia and hypomagnesaemia worsen colonic dilatation.
- Albumin: a marker of severity and of operative risk, not of nutrition alone.
- Liver function tests: cholestatic pattern suggests PSC.
- Stool: microscopy and culture, Clostridioides difficile toxin, ova and cysts and trophozoites (Entamoeba histolytica), and where relevant schistosome ova; repeated samples in our setting.
- Faecal calprotectin: distinguishes inflammatory from functional symptoms and monitors response, where available.
- Before immunosuppression: HIV, hepatitis B and C serology, and screening for latent and active tuberculosis.`,
        },
        {
          title: `Endoscopy and histology`,
          content: `Ileocolonoscopy with multiple biopsies from each segment, including the terminal ileum and rectum, is the key diagnostic test. In ASUC a full colonoscopy is dangerous; a limited unprepared flexible sigmoidoscopy with minimal air insufflation is enough to confirm colitis, grade severity and take biopsies for histology and cytomegalovirus (CMV) immunohistochemistry. Upper endoscopy is indicated for upper GI symptoms in Crohn disease and in children. Histology must specifically look for caseating granulomas and acid-fast bacilli, and tissue should be sent for mycobacterial culture and GeneXpert where tuberculosis is possible.`,
        },
        {
          title: `Imaging`,
          content: `- Plain abdominal radiograph: in ASUC, to measure the transverse colon (over 5.5–6 cm suggests toxic megacolon), look for mucosal islands and small bowel distension (which predicts failure of medical treatment), and detect free gas.
- Erect chest radiograph and CT: CT is the test of choice for suspected perforation or abscess; steroids mask peritonism, so threshold for CT is low.
- MR enterography: the standard for mapping small bowel Crohn disease without radiation; shows length and number of strictures, prestenotic dilatation, activity, fistulas and abscesses.
- CT enterography: an alternative where MRI is unavailable.
- Pelvic MRI: the gold standard for mapping perianal fistulas, combined with examination under anaesthesia.
- Intestinal ultrasound: cheap, repeatable and increasingly used to assess wall thickness, stricture and abscess; valuable in resource-limited centres with a skilled operator.
- Barium follow-through and small bowel enema: still useful for mapping strictures where cross-sectional imaging is not available.`,
        },
      ],
    },
    {
      title: `Indications for Surgery`,
      content: `The indications are best grouped by urgency. Surgery is not a failure of medical treatment; it is a treatment option, and the decision to operate should be made jointly by surgeon, gastroenterologist and patient before the patient becomes malnourished and steroid-dependent.`,
      subsections: [
        {
          title: `Ulcerative colitis`,
          content: `| Urgency | Indication |
| --- | --- |
| Emergency | Perforation; uncontrolled haemorrhage; toxic megacolon not improving within 24–72 hours |
| Urgent | Acute severe colitis failing intravenous steroids and medical rescue |
| Elective | Chronic disease refractory to or dependent on steroids, or intolerant of medical therapy |
| Elective | Dysplasia not amenable to endoscopic resection, or colorectal cancer |
| Elective | Growth failure in children; disabling extraintestinal disease (some) |
| Elective | Benign-appearing colonic stricture, which must be presumed malignant |

Colectomy rates for ulcerative colitis have fallen with modern medical therapy; most population studies now report roughly 10–15% of patients undergoing colectomy within ten years of diagnosis, the risk being highest in the first years and with extensive disease.`,
        },
        {
          title: `Crohn disease`,
          content: `| Urgency | Indication |
| --- | --- |
| Emergency | Free perforation; massive haemorrhage; toxic colitis |
| Urgent | Complete obstruction; abscess not drainable percutaneously; severe colitis failing medical therapy |
| Elective | Fibrotic stricture causing obstructive symptoms |
| Elective | Internal or external fistula causing symptoms (enterovesical, enterocutaneous, high output) |
| Elective | Disease refractory to medical therapy or with unacceptable drug toxicity |
| Elective | Growth failure in children |
| Elective | Dysplasia or cancer (colonic or small bowel) |
| Elective | Limited ileocaecal disease, as an alternative to biologics |

About half of patients with Crohn disease need an intestinal resection within ten years of diagnosis, although this proportion is falling with earlier use of biologics. Internal fistulas between loops of small bowel that cause no symptoms, and a stricture that is asymptomatic, are not in themselves indications for surgery.`,
        },
        {
          title: `Early surgery as a first-line option`,
          content: `The LIR!C trial randomised adults with limited (under 40 cm), non-stricturing terminal ileal Crohn disease that had failed conventional therapy to laparoscopic ileocaecal resection or infliximab. Quality of life at one year was similar, and long-term follow-up showed that a substantial proportion (roughly two in five) of the infliximab group eventually needed resection, whereas only about a quarter of the surgery group later needed anti-TNF therapy. European (ECCO) guidelines therefore regard laparoscopic resection as a reasonable alternative to biologic therapy for limited ileocaecal disease. In a Nigerian setting, where a year of infliximab may cost more than most families can pay, this evidence strongly supports discussing early, planned resection.`,
        },
        {
          title: `Medical therapy the surgeon must know`,
          content: `The surgeon does not prescribe maintenance therapy, but must know what each drug does, when it has failed, and what it means for operative risk.

| Drug group | Examples and usual dose | Surgical relevance |
| --- | --- | --- |
| Aminosalicylates | Mesalazine 2.4–4.8 g/day orally, plus topical | First line in mild to moderate UC; little role in Crohn disease or in preventing its recurrence |
| Corticosteroids | Prednisolone 40 mg/day orally, tapered over about 8 weeks; IV hydrocortisone in ASUC | Induce, never maintain; over 20 mg/day for over 6 weeks raises septic risk; need perioperative cover |
| Thiopurines | Azathioprine 2–2.5 mg/kg/day orally; mercaptopurine 1–1.5 mg/kg/day | Maintenance; check TPMT activity where possible; usually continued through surgery |
| Methotrexate | 25 mg weekly by injection, then 15 mg weekly | Crohn disease maintenance; teratogenic |
| Anti-TNF agents | Infliximab, adalimumab | Most effective for fistulas; exclude TB and hepatitis B first; need not delay necessary surgery |
| Other biologics | Vedolizumab (gut-selective), ustekinumab, newer anti-IL-23 agents | Available data do not show a clear rise in postoperative complications |
| Small molecules | Tofacitinib, upadacitinib (JAK inhibitors), ozanimod | Venous thrombosis and infection risks; perioperative practice varies |

Steroid dependence (inability to reduce prednisolone below 10 mg/day within three months, or relapse within three months of stopping) and steroid refractoriness (active disease despite prednisolone up to 0.75 mg/kg/day for four weeks) are the standard definitions of failure of steroid therapy, and both should prompt a discussion of surgery alongside escalation of drug treatment. In Nigeria, mesalazine, prednisolone and azathioprine are the drugs most patients can obtain; biologics are available in some centres but are rarely affordable for long.`,
        },
      ],
    },
    {
      title: `Acute Severe Ulcerative Colitis`,
      content: `Acute severe ulcerative colitis is the commonest reason for emergency surgery in IBD. Management is joint from the day of admission: the surgeon should see the patient within 24 hours, meet the stoma nurse early, and be involved in the daily decision. The aim is to give medical therapy a fair, time-limited trial without allowing the patient to deteriorate to perforation or exhaustion.`,
      subsections: [
        {
          title: `Initial management on admission`,
          content: `1. Admit under joint medical and surgical care; record stool chart, vital signs and abdominal girth.
2. Send blood tests, stool for culture and C. difficile toxin, and stool microscopy for amoebae (especially important in Nigeria).
3. Plain abdominal radiograph; CT if perforation is suspected.
4. Unprepared flexible sigmoidoscopy with biopsies, including for CMV.
5. Intravenous corticosteroids: hydrocortisone 100 mg intravenously 6-hourly or methylprednisolone 60 mg intravenously daily; higher doses add nothing.
6. Intravenous fluids, correction of potassium and magnesium, and transfusion to keep haemoglobin above about 80 g/L.
7. Low molecular weight heparin thromboprophylaxis: the risk of venous thromboembolism is high and rectal bleeding is not a contraindication.
8. Stop opioids, antidiarrhoeals, anticholinergics and NSAIDs, which can precipitate megacolon.
9. Nutritional support; enteral nutrition is preferred if needed.
10. Antibiotics only if infection is suspected or the patient is toxic.`,
        },
        {
          title: `Assessment on the third day of steroids`,
          content: `Response is assessed formally after 72 hours of intravenous steroids. The Oxford (Travis) criteria predict that about 85% of patients will need colectomy during that admission if, on the third day, stool frequency is above 8 per day, or between 3 and 8 per day with a CRP above 45 mg/L. Other predictors of failure are a low albumin, colonic dilatation, mucosal islands, small bowel distension on the radiograph, and deep ulcers at endoscopy.

Patients who fail to respond are offered medical rescue therapy or colectomy. Rescue therapy is either infliximab (5 mg/kg intravenously at weeks 0, 2 and 6; some units use a higher or accelerated regimen because severe colitis increases drug loss in the stool, but the evidence for this is not conclusive and guidelines differ) or ciclosporin (2 mg/kg/day by continuous intravenous infusion, with monitoring of levels, blood pressure, renal function and magnesium). The CYSIF and CONSTRUCT trials found the two agents broadly similar in short-term efficacy. Sequential use of the second agent after failure of the first is associated with high toxicity and should be avoided except in specialist centres.`,
        },
        {
          title: `When to operate`,
          content: `The response to rescue therapy should be assessed within 4–7 days. If there is no clear improvement the patient should have colectomy. Delay increases postoperative complications and mortality, and the patient who has spent two to three weeks on intravenous steroids, losing weight and albumin, comes to theatre in the worst possible condition. Indications for immediate operation at any stage are:

- Free perforation, or localised peritonism with a rising pulse.
- Toxic megacolon (transverse colon over 6 cm with systemic toxicity) that does not improve within 24–72 hours, or any deterioration.
- Massive haemorrhage requiring ongoing transfusion.
- Clinical deterioration on medical therapy, whatever the day.

CMV reactivation is found in a proportion of steroid-refractory patients; if biopsies show significant CMV inclusion bodies, intravenous ganciclovir is given alongside continued therapy, but this should not delay colectomy in a deteriorating patient.`,
        },
        {
          title: `Toxic megacolon`,
          content: `Toxic megacolon is total or segmental non-obstructive dilatation of the colon of at least 6 cm with systemic toxicity. It complicates ulcerative colitis, Crohn colitis, C. difficile, amoebic and other infective colitis. Triggers include hypokalaemia, opioids, anticholinergics, barium enema and colonoscopy. The patient is toxic, with tachycardia, fever, abdominal distension and tenderness, though steroids may mask signs; diarrhoea may paradoxically decrease. Management is resuscitation, correction of electrolytes, intravenous steroids (or appropriate antimicrobials for infective causes), broad-spectrum antibiotics, nasogastric decompression and repositioning manoeuvres (prone or knee-elbow position) to redistribute gas. Failure to improve within 24–72 hours, worsening dilatation, or perforation demands subtotal colectomy. Perforation in toxic megacolon carries a mortality several times higher than that of surgery before perforation.`,
        },
      ],
    },
    {
      title: `Emergency Operation: Subtotal Colectomy`,
      content: `The operation of choice for acute severe or fulminant colitis is subtotal colectomy with end ileostomy, leaving the rectum (or rectosigmoid) in place. It removes most of the diseased colon, rescues the patient quickly, avoids a pelvic dissection in a sick and immunosuppressed patient, preserves the pelvic planes and nerves for later reconstruction, and provides the whole colon for histology, which clarifies whether the disease is ulcerative colitis or Crohn disease before any decision about a pouch.`,
      subsections: [
        {
          title: `Operative principles`,
          content: `- Mark the stoma site preoperatively, ideally with the stoma nurse, on the right iliac fossa through the rectus muscle, avoiding skin creases, scars and the belt line.
- Laparoscopic surgery is feasible and safe in experienced hands even in acute colitis, and reduces adhesions and wound complications; open surgery through a midline incision is appropriate for perforation, gross dilatation or instability.
- Handle the friable, dilated colon gently; decompress it if necessary to prevent perforation and faecal soiling.
- Divide the mesentery close to the bowel in benign disease, preserving the ileocolic vessels where a later pouch is planned (they may help pouch reach), but perform a formal oncological dissection if cancer is suspected.
- Preserve the superior rectal artery and avoid entering the presacral space, which would make later pelvic dissection harder and risk nerve injury.
- Fashion a spouted Brooke ileostomy about 2–3 cm long so that effluent drains away from the skin.`,
        },
        {
          title: `Managing the rectal stump`,
          content: `There are three common ways to manage the distal end, and each unit should have a consistent policy:

| Option | Technique | Main issue |
| --- | --- | --- |
| Intraperitoneal closure | Stapled or sutured closure at the sacral promontory | Stump blowout causes pelvic sepsis |
| Subcutaneous placement | Closed stump brought to lie in the lower wound | Leak causes only a wound infection |
| Mucous fistula | Open end brought out as a second stoma | Second appliance needed |

A rectal tube placed transanally for 2–3 days decompresses the stump and is widely used to reduce stump leakage. Rectal bleeding from the retained rectum is common and is managed with topical steroids or mesalazine.`,
        },
        {
          title: `After the emergency`,
          content: `The patient is weaned off steroids, recovers weight and fitness, and is reviewed with the final histology after about three to six months. The options for the rectum are then completion proctectomy with ileal pouch–anal anastomosis, completion proctectomy leaving a permanent ileostomy, or occasionally ileorectal anastomosis if the rectum is relatively spared. Some patients choose to keep the ileostomy and rectal stump indefinitely; they must then undergo endoscopic surveillance of the rectum because of the continuing cancer risk.`,
        },
      ],
    },
    {
      title: `Elective Surgery for Ulcerative Colitis`,
      content: `Elective surgery is offered for chronic refractory disease, steroid dependence, intolerance of medical treatment, and neoplasia. The patient must make an informed choice between a permanent ileostomy and a restorative procedure, and should meet a stoma nurse and, ideally, a patient who has had a pouch.`,
      subsections: [
        {
          title: `Choice of operation`,
          content: `| Operation | Advantages | Disadvantages |
| --- | --- | --- |
| Proctocolectomy with end ileostomy | One operation; removes all disease; no pouch complications | Permanent stoma; perineal wound problems; pelvic nerve injury |
| Restorative proctocolectomy with IPAA | Avoids permanent stoma; anal defaecation | Multiple stages; pouchitis; frequency; fertility reduction; pouch failure |
| Colectomy with ileorectal anastomosis | No stoma; no pelvic dissection; preserves fertility | Rectal disease persists; cancer risk; surveillance; often fails later |
| Continent (Kock) ileostomy | Stoma without appliance | High revision rate for valve slippage; few surgeons perform it |

Restorative proctocolectomy is the most common choice for younger, motivated patients with good anal sphincter function. Panproctocolectomy with end ileostomy suits older patients, those with poor sphincter function or low rectal cancer, those who do not want multiple operations, and patients in settings where long-term pouch follow-up cannot be guaranteed.`,
        },
        {
          title: `Restorative proctocolectomy and the ileal pouch`,
          content: `In 1978 Parks and Nicholls described restorative proctocolectomy with an ileal reservoir: the colon and rectum are removed, the terminal ileum is folded to make a reservoir, and the reservoir is joined to the anal canal. The J pouch, made from two limbs of ileum each about 15–20 cm long joined side to side with linear staplers, is now standard because it is simple to construct and empties spontaneously. S and W pouches are alternatives; the S pouch gives extra reach of 2–4 cm, but its efferent limb must be kept short (under about 2 cm), because a long efferent limb kinks and causes evacuation difficulty that may need intubation of the pouch.

Key technical points:

- The rectum is dissected close to the bowel wall or in the mesorectal plane; both are acceptable in benign disease, provided the hypogastric nerves and pelvic plexus are preserved to protect sexual and bladder function.
- Reach is the commonest technical problem; it is improved by full mobilisation of the small bowel mesentery to the third part of the duodenum, scoring the peritoneum, and selective division of ileocolic or superior mesenteric branches.
- The anastomosis is usually double-stapled at the top of the anal canal, leaving a cuff of 1–2 cm of anal transition zone, which gives better continence; mucosectomy with a hand-sewn anastomosis removes all at-risk mucosa and is preferred for patients with dysplasia in the lower rectum.
- The rectal cuff must not be left long: a cuff over 2 cm predisposes to cuffitis and poor function.`,
        },
        {
          title: `Staging the pouch operation`,
          content: `| Approach | Stages | Typical use |
| --- | --- | --- |
| One-stage | Proctocolectomy and IPAA without a diverting ileostomy | Selected well patients in expert units |
| Two-stage | Proctocolectomy and IPAA with loop ileostomy; then closure | Elective, well-nourished patient off high-dose steroids |
| Modified two-stage | Subtotal colectomy; then completion proctectomy and IPAA without diversion | After emergency colectomy in selected patients |
| Three-stage | Subtotal colectomy; then proctectomy and IPAA with loop ileostomy; then closure | Acute severe colitis, high-dose steroids, malnutrition, uncertain diagnosis |

Patients taking more than about 20 mg of prednisolone a day for over six weeks, those who are malnourished, and those whose diagnosis is uncertain should generally undergo a staged approach beginning with subtotal colectomy. Anastomotic leak from a pouch causes pelvic sepsis that commonly ends in pouch failure, which is why a defunctioning loop ileostomy is used in most elective pouches.`,
        },
        {
          title: `Outcomes after IPAA`,
          content: `A well-functioning pouch typically produces 4–7 semi-formed motions a day and one or two at night. Most patients have good continence, though minor night-time seepage is common, and quality of life is generally high. Pouch failure, defined as the need for excision or permanent diversion, occurs in about 5–10% of patients at ten years and rises with time; the main causes are pelvic sepsis, Crohn disease of the pouch, and poor function.

Female fecundity is reduced after open pelvic surgery, probably by adhesions around the fallopian tubes; laparoscopic surgery appears to reduce this effect. Young women should be counselled about this, and some choose to delay proctectomy (keeping a subtotal colectomy and ileostomy) until their family is complete. Erectile and ejaculatory dysfunction in men is uncommon with careful nerve-preserving dissection but must be included in consent.`,
        },
      ],
    },
    {
      title: `Complications of the Ileal Pouch`,
      content: `Complications are divided into early (surgical) complications and late inflammatory, mechanical and functional problems. A patient with a pouch needs lifelong access to a team that understands it.`,
      subsections: [
        {
          title: `Early complications`,
          content: `- Anastomotic or pouch suture-line leak and pelvic sepsis: presents with fever, pain, and pus per anum; managed with CT-guided or transanal drainage, antibiotics and diversion if not already diverted. Untreated sepsis produces a fibrotic, poorly compliant pouch.
- Haemorrhage from the pouch staple lines: usually settles with saline or dilute adrenaline irrigation, occasionally endoscopic clips.
- Small bowel obstruction: occurs in up to a fifth to a quarter of patients over time, from adhesions or at the loop ileostomy.
- High-output ileostomy and dehydration: output over about 1.5 L/day needs oral rehydration solution, restriction of hypotonic fluids, loperamide and sometimes codeine.
- Portal or mesenteric venous thrombosis.`,
        },
        {
          title: `Pouchitis and cuffitis`,
          content: `Pouchitis is non-specific inflammation of the ileal reservoir and is the commonest long-term complication, affecting up to half of patients at some time after IPAA for ulcerative colitis (it is rare after pouch surgery for familial adenomatous polyposis). It presents with increased frequency, urgency, cramps, incontinence, and sometimes fever and bleeding. Diagnosis requires pouchoscopy with biopsies, because symptoms alone do not distinguish pouchitis from cuffitis, irritable pouch syndrome, Crohn disease of the pouch, CMV or C. difficile infection, or a stricture. The pouchitis disease activity index (PDAI) combines symptoms, endoscopy and histology.

Acute pouchitis is treated with ciprofloxacin 500 mg twice daily or metronidazole for two weeks; ciprofloxacin is better tolerated. Chronic antibiotic-dependent or refractory pouchitis may need combination antibiotics, probiotic preparations (evidence variable), budesonide, or biologics such as vedolizumab. Cuffitis is inflammation of the retained rectal cuff and responds to topical mesalazine or steroids.`,
        },
        {
          title: `Other late problems`,
          content: `- Pouch-anal anastomotic stricture: dilatation under anaesthesia or digitally; fibrotic long strictures may need advancement or pouch revision.
- Pouch-vaginal fistula: often a sign of Crohn disease or prior sepsis; repair by transvaginal or transanal flap, or redo pouch.
- Crohn disease of the pouch: new fistulas, afferent limb ulceration or strictures occurring more than six to twelve months after surgery should prompt this diagnosis; treat medically, and some patients need pouch excision.
- Neoplasia: dysplasia and cancer of the cuff or pouch are rare but do occur, mainly in patients who had dysplasia or cancer in the original colectomy specimen; these patients need regular pouchoscopy.
- Efferent limb syndrome (S pouch) and twisted pouch cause evacuation difficulty.`,
        },
      ],
    },
    {
      title: `Surgery for Small Bowel and Ileocaecal Crohn Disease`,
      content: `The terminal ileum is the commonest site of Crohn disease and the commonest site of surgery. Because the disease will recur and the patient may need further operations, every decision is governed by the need to conserve bowel, avoid septic complications and leave the patient in the best state for lifelong medical care. Short bowel syndrome, defined as less than about 200 cm of functioning small bowel, is the feared end-point of repeated resections and is largely preventable.`,
      subsections: [
        {
          title: `Preoperative optimisation`,
          content: `Septic and nutritional complications of Crohn surgery are strongly predicted by modifiable factors, so elective or semi-elective operations should be preceded by optimisation:

1. Treat sepsis first: drain abscesses percutaneously under ultrasound or CT guidance and give antibiotics; percutaneous drainage often converts an emergency into an elective single-stage resection weeks later.
2. Restore nutrition: exclusive enteral nutrition with a polymeric feed for 4–6 weeks reduces inflammation, raises albumin and lowers postoperative complications; parenteral nutrition is reserved for those who cannot be fed enterally.
3. Reduce corticosteroids: prednisolone over 20 mg a day for more than six weeks increases infectious complications and anastomotic leak; wean where possible, and give perioperative steroid cover to patients who have been on steroids.
4. Stop smoking.
5. Correct anaemia, electrolytes and micronutrient deficiencies.
6. Map the disease fully with MR enterography and colonoscopy, so that every stricture and fistula is known before the abdomen is opened.

The effect of preoperative anti-TNF therapy on complications has been debated; the prospective PUCCINI study found no independent increase in postoperative infection, and current guidance is that biologics need not delay necessary surgery, though elective timing can be planned around dosing.`,
        },
        {
          title: `Resection principles`,
          content: `- Resect only the segment responsible for the complication. Margins of 2 cm of macroscopically normal bowel are enough: a randomised trial by Fazio and colleagues found no difference in recurrence between 2 cm and 12 cm margins, and microscopic disease at the margin does not increase recurrence, so frozen section is unnecessary.
- Assess the whole small bowel from the duodenojejunal flexure to the ileocaecal valve, measure its length and record it, and identify every stricture (a Foley catheter with a balloon or a marble drawn through an enterotomy can identify strictures that are not obvious).
- The thickened mesentery bleeds; it is best controlled by overlapping clamps and suture ligation or an energy device designed for thick tissue.
- Laparoscopic ileocaecal resection is the standard approach for primary disease in experienced centres, with fewer adhesions, hernias and wound complications.
- Inspect and record the length of residual small bowel at the end of the operation; this figure is essential for future surgeons.`,
        },
        {
          title: `Anastomosis or stoma`,
          content: `A primary anastomosis is appropriate in a well-nourished patient without sepsis. Wide stapled side-to-side (functional end-to-end) anastomosis and hand-sewn end-to-end anastomosis have similar recurrence rates in randomised comparison. The Kono-S anastomosis, an antimesenteric hand-sewn configuration with a supporting column, showed lower endoscopic recurrence in the SuPREMe-CD trial and is being adopted in some centres. Removal of the diseased mesentery with the bowel has been reported to reduce surgical recurrence, but this is still under evaluation.

An end stoma or a defunctioning stoma is wiser when there is intra-abdominal abscess or contamination, albumin is very low, the patient is on high-dose steroids, the patient is unstable, or there are multiple risk factors for leak. Anastomotic leak after Crohn resection is a serious event that often leads to further resection, so the threshold for a stoma should be low in the emergency.`,
        },
        {
          title: `Strictureplasty`,
          content: `Strictureplasty widens a fibrotic stricture without resection, conserving bowel. It is indicated for multiple strictures spread over a long length of small bowel, strictures in a patient who has already lost substantial bowel, short recurrent strictures at a previous anastomosis, and duodenal strictures. It is contraindicated with abscess, phlegmon or fistula at the site, a suspicion of malignancy, a stricture near a segment to be resected, and severe malnutrition. A suspicious stricture should be biopsied, because small bowel adenocarcinoma can arise in long-standing Crohn disease.

| Technique | Stricture length | Method |
| --- | --- | --- |
| Heineke–Mikulicz | Under about 10 cm | Longitudinal incision closed transversely |
| Finney | About 10–20 cm | Bowel folded and closed as a side-to-side U |
| Michelassi (side-to-side isoperistaltic) | Long or multiple close strictures | Segment divided, overlapped and joined side to side |

Recurrence after strictureplasty is comparable to that after resection, and most recurrences occur at new sites. Colonic strictures should not be treated by strictureplasty because of the risk of hidden cancer.`,
        },
        {
          title: `Endoscopic balloon dilatation`,
          content: `Short (under about 5 cm), straight, fibrotic strictures, especially anastomotic strictures, without associated fistula or abscess can be treated by endoscopic balloon dilatation. Technical success is high and many patients avoid or postpone surgery, though repeated dilatations are often needed, and perforation occurs in a small percentage. Dilatation is not suitable for long, angulated or multiple strictures, or where cancer is suspected.`,
        },
        {
          title: `Gastroduodenal Crohn disease and short bowel`,
          content: `Gastroduodenal Crohn disease is uncommon and usually coexists with distal disease. Most patients respond to acid suppression and medical therapy; surgery is for obstruction, and occasionally fistula from a diseased ileum or colon into the duodenum. Short duodenal strictures are treated by endoscopic balloon dilatation or by strictureplasty; longer or multiple strictures are bypassed by gastrojejunostomy, which carries a risk of stomal ulceration and is combined with acid suppression. Resection of the duodenum is rarely justified. A duodenal fistula from a diseased ileocolic segment is managed by resecting the source and closing the duodenal defect, sometimes with a jejunal serosal patch.

Short bowel syndrome results from repeated resections or a massive single resection. Patients with less than about 100 cm of small bowel ending in a jejunostomy, or less than about 50–60 cm in continuity with the colon, are usually dependent on parenteral nutrition. Management is staged: control of fluid and electrolyte losses with oral rehydration solution, restriction of hypotonic drinks, proton pump inhibitors, loperamide and codeine; then nutritional adaptation; and, in selected patients, intestinal rehabilitation including GLP-2 analogues (teduglutide) or bowel-lengthening procedures in specialist centres. Prevention, by bowel-conserving surgery, is far more realistic in our setting, where home parenteral nutrition is rarely available.`,
        },
      ],
    },
    {
      title: `Penetrating Disease: Abscess and Fistula`,
      content: `Penetrating (B3) Crohn disease produces intra-abdominal abscesses, inflammatory masses and fistulas. The diseased bowel segment is almost always the source, and the target organ (bladder, sigmoid colon, vagina, skin or another loop) is usually a healthy innocent bystander.`,
      subsections: [
        {
          title: `Intra-abdominal abscess`,
          content: `Abscesses present with fever, pain and a tender mass, and are confirmed by CT or ultrasound. Management follows a step-up approach: antibiotics alone for small abscesses (under about 3 cm), percutaneous drainage for larger accessible collections, and surgery when drainage is impossible or fails. After successful drainage, most patients still need elective resection of the diseased segment once sepsis has resolved and nutrition has improved, usually after 4–6 weeks. Immunosuppression, particularly anti-TNF agents, should be withheld until sepsis is controlled.`,
        },
        {
          title: `Types of internal fistula`,
          content: `| Fistula | Presentation | Surgical approach |
| --- | --- | --- |
| Ileo-ileal or ileocaecal | Often asymptomatic | Treat only if symptomatic; resect diseased segment with it |
| Ileosigmoid | Diarrhoea from bypass | Resect ileum; close sigmoid defect (sigmoid resection only if diseased) |
| Enterovesical | Pneumaturia, faecaluria, recurrent UTI | Resect bowel; close bladder; catheter 7–10 days |
| Enterovaginal or rectovaginal | Gas or faeces per vagina | Resect bowel source; vaginal repair; flap for low fistulas |
| Enterocutaneous | Bowel content through skin or wound | SNAP approach; elective resection later |

Enterovesical fistula is an indication for surgery because of recurrent urinary sepsis. Cystoscopy may show bullous oedema at the dome; CT shows gas in the bladder without instrumentation.`,
        },
        {
          title: `Enterocutaneous fistula`,
          content: `Enterocutaneous fistulas in Crohn disease arise spontaneously or, more often, after surgery (anastomotic leak or drain site). Management follows the SNAP principle:

- S: Sepsis control and skin protection; drain collections, protect skin with stoma appliances or wound managers.
- N: Nutrition; enteral feeding if output allows, parenteral nutrition for high-output fistulas (over 500 mL/day), with fluid and electrolyte replacement.
- A: Anatomy; define the fistula and the remaining bowel with fistulography and cross-sectional imaging.
- P: Procedure or plan; spontaneous closure is unlikely when the fistula arises from diseased bowel, has distal obstruction, or is lined by epithelium, so definitive resection is planned after at least three to six months, when the abdomen has softened and the patient is anabolic.

Fistulas from active Crohn bowel rarely close with conservative treatment alone, unlike postoperative fistulas from healthy bowel.`,
        },
      ],
    },
    {
      title: `Crohn Colitis and Perianal Crohn Disease`,
      content: `Colonic Crohn disease (L2) and perianal disease frequently coexist, and the state of the rectum and anal canal largely determines the operation.`,
      subsections: [
        {
          title: `Surgery for Crohn colitis`,
          content: `| Disease pattern | Usual operation |
| --- | --- |
| Single short colonic segment | Segmental colectomy |
| Extensive colitis, rectum spared, good sphincters | Colectomy with ileorectal anastomosis |
| Pancolitis with rectal and severe perianal disease | Proctocolectomy with end ileostomy |
| Acute severe Crohn colitis | Subtotal colectomy with end ileostomy |
| Severe perianal disease, colon spared | Defunctioning stoma, sometimes proctectomy |

Ileal pouch–anal anastomosis is not generally recommended for Crohn disease, because pouch failure rates are high; it is offered only in highly selected patients with isolated colonic disease, no perianal or small bowel disease, and full understanding of the risks. When proctectomy is performed for Crohn disease, an intersphincteric dissection reduces the large, slow-healing perineal wound that is a recognised problem in these patients.`,
        },
        {
          title: `Perianal Crohn disease`,
          content: `Perianal disease affects about a quarter to a third of patients with Crohn disease and is commoner with colonic and rectal involvement. Lesions include skin tags, fissures, abscesses, fistulas, anorectal strictures and, rarely, cancer. Fissures in Crohn disease are often painless, broad, and lie off the midline. Assessment combines pelvic MRI and examination under anaesthesia (EUA), together with endoscopic assessment of rectal inflammation, because active proctitis greatly reduces the chance of healing.

Fistulas are classified anatomically by Parks (intersphincteric, transsphincteric, suprasphincteric, extrasphincteric) and practically as simple or complex. A simple fistula is low (superficial, low intersphincteric or low transsphincteric), has a single external opening, and has no abscess, rectovaginal communication, stricture or proctitis. All others are complex.`,
        },
        {
          title: `Treatment of perianal fistula`,
          content: `1. Drain sepsis first: incise and drain abscesses at EUA, keeping incisions close to the anal verge to keep any later fistula short.
2. Place loose (non-cutting) draining setons through complex fistula tracks to prevent recurrent abscess; cutting setons are avoided because of incontinence.
3. Start combined medical therapy once sepsis is drained: antibiotics (metronidazole or ciprofloxacin) as a bridge, plus anti-TNF therapy, which is the most effective agent. Infliximab is given at 5 mg/kg intravenously at weeks 0, 2 and 6 and then every 8 weeks, often with a thiopurine.
4. Consider removal of setons once the fistula responds, usually after the induction course.
5. Definitive closure is attempted only when proctitis is controlled: options include a mucosal advancement flap, ligation of the intersphincteric fistula tract (LIFT), and, in some countries, local injection of stem cells, whose trial evidence is mixed.
6. Fistulotomy is reserved for simple, low, superficial fistulas without proctitis, because division of sphincter muscle in a patient with diarrhoea and recurrent disease risks incontinence.
7. Refractory, destructive perianal disease may need a defunctioning stoma, and in a proportion of patients proctectomy.

Rectovaginal fistula in Crohn disease is particularly difficult; repairs succeed only when the rectum is not inflamed, and multiple attempts are often required.`,
        },
      ],
    },
    {
      title: `Postoperative Recurrence and Neoplasia Surveillance`,
      content: `After an ileocaecal resection for Crohn disease, endoscopic recurrence at the neoterminal ileum is seen in up to 70–90% of untreated patients within a year (Rutgeerts and colleagues, 1990), symptoms recur later, and a proportion of patients need further surgery within ten years. Recurrence prevention is therefore part of the operation.`,
      subsections: [
        {
          title: `Risk stratification and prophylaxis`,
          content: `Risk factors for early recurrence include active smoking, penetrating disease, previous intestinal resection, perianal disease, extensive small bowel resection, and young age. Smoking cessation is the most effective single measure and roughly halves the risk.

| Risk group | Common strategy |
| --- | --- |
| Low risk | No prophylaxis or metronidazole for about three months; colonoscopy at 6–12 months |
| High risk | Early thiopurine or anti-TNF prophylaxis; colonoscopy at 6–12 months |

The POCER trial showed that colonoscopy at six months with treatment step-up for recurrence was better than conventional drug therapy without early colonoscopy. Endoscopic recurrence is graded with the Rutgeerts score:

| Score | Endoscopic finding at neoterminal ileum |
| --- | --- |
| i0 | No lesions |
| i1 | Five or fewer aphthous lesions |
| i2 | More than five aphthous lesions with normal mucosa between, or lesions confined to the anastomosis |
| i3 | Diffuse aphthous ileitis with diffusely inflamed mucosa |
| i4 | Diffuse inflammation with large ulcers, nodules or narrowing |

Scores of i2 or above generally lead to escalation of therapy, because i3 and i4 predict clinical recurrence.`,
        },
        {
          title: `Colitis-associated cancer`,
          content: `Long-standing colitis (ulcerative or Crohn) increases the risk of colorectal cancer. Risk rises with duration and extent of disease, severity of inflammation, PSC, a family history of colorectal cancer, post-inflammatory polyps and strictures. Surveillance colonoscopy is recommended from about eight years after symptom onset for patients with colitis beyond the rectum, and annually from diagnosis for those with PSC, with intervals of one to five years set by risk. High-definition chromoendoscopy is the preferred technique.

The SCENIC consensus changed management of dysplasia: visible dysplastic lesions that are completely removed endoscopically can be followed by surveillance rather than colectomy. Colectomy is recommended for invisible high-grade dysplasia (confirmed by an expert pathologist), multifocal or unresectable dysplasia, dysplasia in a stricture, and cancer. Cancer in ulcerative colitis requires an oncological proctocolectomy with appropriate lymphadenectomy, and low rectal cancers may need preoperative radiotherapy, which damages a pouch and therefore usually favours a permanent ileostomy.`,
        },
      ],
    },
    {
      title: `Special Groups, Perioperative Care and Resource-Limited Practice`,
      content: `IBD surgery is most often performed in young adults, but children, pregnant women and the elderly need specific consideration, and practice in Nigeria requires adjustment to available resources without losing the core principles.`,
      subsections: [
        {
          title: `Children and adolescents`,
          content: `Paediatric IBD is more often extensive and more aggressive. Growth failure and delayed puberty are specific indications for surgery when medical therapy (including exclusive enteral nutrition, the first-line induction therapy for paediatric Crohn disease) has failed. A well-timed resection for localised ileocaecal disease before or early in puberty can restore growth. Transition to adult services is a vulnerable period when adherence falls.`,
        },
        {
          title: `Pregnancy`,
          content: `Conception during remission gives the best outcomes, and most IBD drugs, including thiopurines and anti-TNF agents, are continued in pregnancy because active disease is a greater threat to the fetus than the drugs; methotrexate is contraindicated. Emergency surgery for perforation, obstruction, haemorrhage or fulminant colitis should not be withheld because of pregnancy: fetal loss is higher when surgery is delayed than when it is performed promptly. Subtotal colectomy with end ileostomy is the usual operation for fulminant colitis in pregnancy. Women with an IPAA can usually deliver vaginally, but many specialists advise caesarean section to protect the sphincters; caesarean delivery is also advised with active perianal Crohn disease.`,
        },
        {
          title: `The elderly`,
          content: `Late-onset IBD is often colonic and may be confused with diverticular disease, ischaemic colitis or cancer. Older patients tolerate steroids and prolonged severe colitis poorly, so the decision for colectomy should not be delayed. Pouch surgery can be offered to fit older patients with good sphincter function, but function is less reliable, and many choose a permanent ileostomy.`,
        },
        {
          title: `Perioperative care`,
          content: `- Enhanced recovery principles apply: early feeding, early mobilisation, opioid-sparing analgesia and goal-directed fluids.
- Patients on steroids within the previous several months need perioperative steroid cover to prevent adrenal crisis.
- Extended thromboprophylaxis after discharge is commonly advised because IBD, surgery and steroids together greatly raise the risk of venous thromboembolism.
- Every new ileostomist needs stoma education, supply of appliances, and advice on hydration; high output is a common reason for readmission.
- Long-term follow-up covers bone health after steroids, B12 after ileal resection, iron, and vaccination before immunosuppression.`,
        },
        {
          title: `Intestinal tuberculosis versus Crohn disease`,
          content: `In Nigeria the most important differential diagnosis of ileocaecal Crohn disease is intestinal tuberculosis, and misdiagnosis in either direction is harmful: steroids or anti-TNF agents given to a patient with tuberculosis can cause dissemination, while months of antituberculous therapy delay treatment of Crohn disease.

| Feature | Intestinal tuberculosis | Crohn disease |
| --- | --- | --- |
| Ulcers | Transverse, circumferential | Longitudinal, aphthous, cobblestone |
| Ileocaecal valve | Patulous, gaping | Narrowed or ulcerated |
| Granulomas | Large, confluent, caseating | Small, sparse, non-caseating |
| Acid-fast bacilli, GeneXpert, culture | May be positive | Negative |
| Imaging | Necrotic nodes, ascites, short segment | Skip lesions, long segment, fistulas, creeping fat |
| Perianal fistula | Uncommon | Common |
| Chest radiograph | May show active or old tuberculosis | Usually normal |

When doubt persists after full assessment, many guidelines from high-tuberculosis regions advise a therapeutic trial of antituberculous therapy with reassessment (clinical and endoscopic) after about two to three months before immunosuppression is started.`,
        },
        {
          title: `Adapting care in Nigeria`,
          content: `- Make the diagnosis carefully: colonoscopy with biopsies, stool for amoebae and schistosome ova, HIV testing, and tuberculosis work-up before any immunosuppression.
- Discuss surgery early, particularly for limited ileocaecal Crohn disease and for chronic steroid-dependent ulcerative colitis, where an operation may be cheaper and safer than long-term biologics that the family cannot sustain.
- Recognise ASUC early, give intravenous steroids, and do not prolong a failing trial; where infliximab or ciclosporin is unaffordable or unavailable, subtotal colectomy should not be postponed.
- Choose operations the patient can live with: a pouch needs reliable follow-up, pouchoscopy and antibiotics; a permanent ileostomy needs a steady supply of appliances. Both must be discussed honestly.
- Involve a trained stoma nurse; where none exists, train a ward nurse and connect patients with stoma support groups.
- Use ultrasound-guided drainage and enteral nutrition to optimise patients, both of which are cheap and widely available.
- Keep a record of operative findings and remaining bowel length, and use a unit IBD register to build the local evidence that is currently lacking.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Proctocolectomy cures the intestinal disease of ulcerative colitis; surgery for Crohn disease is never curative and the disease recurs, usually at the anastomosis.`,
    `Acute severe ulcerative colitis is defined by six or more bloody stools a day plus a sign of systemic toxicity (Truelove and Witts) and is a joint medical and surgical emergency.`,
    `Assess response to intravenous steroids on the third day; non-responders need rescue infliximab or ciclosporin or colectomy, and failure of rescue within 4–7 days means colectomy.`,
    `The emergency operation for colitis is subtotal colectomy with end ileostomy, leaving the rectum; proctectomy is never performed in the acute setting.`,
    `Restorative proctocolectomy with a J pouch is the usual elective restorative operation for ulcerative colitis; staged approaches are used for patients on high-dose steroids, malnourished or with uncertain diagnosis.`,
    `Pouchitis affects up to half of pouch patients and is treated with ciprofloxacin or metronidazole after confirmation by pouchoscopy.`,
    `Crohn surgery conserves bowel: resect only the complicated segment with 2 cm macroscopically clear margins, and use strictureplasty for multiple or recurrent small bowel strictures.`,
    `Control sepsis, restore nutrition and reduce steroids before Crohn resection; a stoma is safer than an anastomosis when these cannot be corrected.`,
    `Perianal Crohn fistulas are managed by draining sepsis, loose setons and anti-TNF therapy; fistulotomy is reserved for simple, low fistulas without proctitis.`,
    `Smoking cessation and risk-stratified prophylaxis with colonoscopy at 6–12 months reduce postoperative Crohn recurrence.`,
    `Long-standing colitis needs surveillance colonoscopy; invisible high-grade dysplasia, unresectable dysplasia and colonic strictures are indications for colectomy.`,
    `In Nigeria intestinal tuberculosis must be excluded before steroids or biologics, and the cost and supply of drugs and stoma appliances should shape the choice of operation.`,
  ],

  examTips: [
    `When asked to compare the surgery of ulcerative colitis and Crohn disease, structure the answer around cure versus recurrence, distribution of disease, and the principle of bowel conservation in Crohn disease.`,
    `In a long case of acute severe colitis, state the Truelove and Witts criteria, the third-day assessment with the Oxford criteria, rescue therapy and the timing of colectomy; examiners expect the surgeon to be involved from admission.`,
    `Always name the emergency operation precisely: subtotal colectomy with end ileostomy and preservation of the rectal stump, and explain why the rectum is left.`,
    `For the ileal pouch, know the stages, the J pouch, expected frequency, pouchitis and its treatment, pouch failure rate, and the effect on female fecundity; these are favourite viva questions.`,
    `Learn the three strictureplasty techniques with their indications by stricture length, and the contraindications (abscess, fistula, suspected cancer, colonic stricture).`,
    `In a Nigerian examination, any question on ileocaecal Crohn disease expects you to discuss differentiating it from intestinal tuberculosis.`,
    `Know the Montreal classification for both diseases and the Rutgeerts score; they appear in Part II written papers as table-completion questions.`,
  ],

  clinicalPearls: [
    `Steroids mask peritonism; a rising pulse, a falling albumin or increasing abdominal girth in a patient with severe colitis may be the only signs of impending perforation, so have a low threshold for CT.`,
    `A patient with severe colitis who reports fewer stools but looks worse may be developing toxic megacolon, not improving.`,
    `Creeping fat on the antimesenteric border is the surgeon's most reliable marker of active Crohn disease at operation; use it, not the mucosa, to judge the extent of disease.`,
    `Measure and document the residual small bowel length at every Crohn operation; the next surgeon will need it.`,
    `A colonic stricture in long-standing ulcerative colitis is cancer until proven otherwise, even if biopsies are negative.`,
    `New perianal fistula or afferent limb ulceration a year or more after a pouch for "ulcerative colitis" suggests the diagnosis was really Crohn disease.`,
    `Percutaneous drainage plus enteral nutrition often converts an emergency laparotomy in Crohn disease into a safe elective single-stage resection a few weeks later.`,
    `Do not forget amoebic colitis in Nigeria: steroids given for presumed ulcerative colitis can cause fulminant amoebic colitis and perforation.`,
  ],

  commonMistakes: [
    `Continuing intravenous steroids for a week or more without a third-day assessment and a clear decision, so that the patient comes to colectomy malnourished, septic or perforated.`,
    `Attempting proctectomy or pouch construction in the emergency setting instead of subtotal colectomy with end ileostomy.`,
    `Performing a wide resection with large margins or frozen sections in Crohn disease, which removes bowel without reducing recurrence and leads towards short bowel syndrome.`,
    `Fashioning a primary anastomosis in the presence of an untreated abscess, severe malnutrition and high-dose steroids, when a stoma would be safer.`,
    `Laying open a complex perianal Crohn fistula with fistulotomy or a cutting seton, causing incontinence in a patient with chronic diarrhoea.`,
    `Starting steroids or anti-TNF therapy for presumed Crohn disease without excluding intestinal tuberculosis, HIV, hepatitis B and amoebiasis.`,
    `Treating symptoms of pouch dysfunction with repeated antibiotics without pouchoscopy, missing cuffitis, Crohn disease of the pouch, stricture or infection.`,
    `Forgetting surveillance of a retained rectal stump or rectum after subtotal colectomy or ileorectal anastomosis.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Spinelli A, Bonovas S, Burisch J, et al. ECCO Guidelines on Therapeutics in Ulcerative Colitis: Surgical Treatment. J Crohns Colitis. 2022;16(2):179–189.`,
    `Adamina M, Bonovas S, Raine T, et al. ECCO Guidelines on Therapeutics in Crohn's Disease: Surgical Treatment. J Crohns Colitis. 2020;14(2):155–168.`,
    `Lamb CA, Kennedy NA, Raine T, et al. British Society of Gastroenterology consensus guidelines on the management of inflammatory bowel disease in adults. Gut. 2019;68(Suppl 3):s1–s106.`,
    `Truelove SC, Witts LJ. Cortisone in ulcerative colitis: final report on a therapeutic trial. Br Med J. 1955;2(4947):1041–1048.`,
    `Travis SP, Farrant JM, Ricketts C, et al. Predicting outcome in severe ulcerative colitis. Gut. 1996;38(6):905–910.`,
    `Parks AG, Nicholls RJ. Proctocolectomy without ileostomy for ulcerative colitis. Br Med J. 1978;2(6130):85–88.`,
    `Satsangi J, Silverberg MS, Vermeire S, Colombel JF. The Montreal classification of inflammatory bowel disease: controversies, consensus, and implications. Gut. 2006;55(6):749–753.`,
    `Rutgeerts P, Geboes K, Vantrappen G, et al. Predictability of the postoperative course of Crohn's disease. Gastroenterology. 1990;99(4):956–963.`,
    `Fazio VW, Marchetti F, Church M, et al. Effect of resection margins on the recurrence of Crohn's disease in the small bowel: a randomized controlled trial. Ann Surg. 1996;224(4):563–573.`,
    `Ponsioen CY, de Groof EJ, Eshuis EJ, et al. Laparoscopic ileocaecal resection versus infliximab for terminal ileitis in Crohn's disease (LIR!C): a randomised controlled, open-label, multicentre trial. Lancet Gastroenterol Hepatol. 2017;2(11):785–792.`,
    `De Cruz P, Kamm MA, Hamilton AL, et al. Crohn's disease management after intestinal resection: a randomised trial (POCER). Lancet. 2015;385(9976):1406–1417.`,
    `Present DH, Rutgeerts P, Targan S, et al. Infliximab for the treatment of fistulas in patients with Crohn's disease. N Engl J Med. 1999;340(18):1398–1405.`,
    `Laine L, Kaltenbach T, Barkun A, et al. SCENIC international consensus statement on surveillance and management of dysplasia in inflammatory bowel disease. Gastroenterology. 2015;148(3):639–651.`,
    `Ng SC, Shi HY, Hamidi N, et al. Worldwide incidence and prevalence of inflammatory bowel disease in the 21st century: a systematic review of population-based studies. Lancet. 2017;390(10114):2769–2778.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old woman with known extensive ulcerative colitis is admitted with 10 bloody stools a day, pulse 110 per minute, temperature 38.2 °C and haemoglobin 98 g/L. Stool tests for pathogens are pending. Which is the most appropriate initial treatment?`,
      options: [
        `Oral prednisolone 40 mg daily and review in clinic`,
        `Urgent subtotal colectomy on the day of admission`,
        `Intravenous hydrocortisone 100 mg 6-hourly with thromboprophylaxis`,
        `Loperamide and codeine to control stool frequency`,
        `Full colonoscopy to assess extent before treatment`,
      ],
      correctAnswer: 2,
      explanation: `She meets the Truelove and Witts criteria for acute severe colitis and needs admission, intravenous corticosteroids and low molecular weight heparin, as colitis greatly increases thrombotic risk. Oral prednisolone as an outpatient is inadequate for severe disease. Immediate colectomy is reserved for perforation, haemorrhage or toxic megacolon. Antidiarrhoeals and opioids can precipitate toxic megacolon. Full colonoscopy risks perforation; a limited unprepared flexible sigmoidoscopy is enough.`,
    },
    {
      id: 'q2',
      question: `A 30-year-old man with acute severe ulcerative colitis has received intravenous hydrocortisone for 72 hours. He still passes 9 bloody stools a day and his CRP is 60 mg/L. Abdominal radiograph shows a transverse colon of 5 cm with no free gas. What is the most appropriate next step?`,
      options: [
        `Offer rescue therapy with infliximab or ciclosporin, or colectomy`,
        `Continue intravenous steroids for another 7 days`,
        `Change to oral budesonide and discharge`,
        `Add intravenous metronidazole as the sole change`,
        `Perform total proctocolectomy with ileal pouch this week`,
      ],
      correctAnswer: 0,
      explanation: `By the Oxford criteria, more than 8 stools a day on the third day of intravenous steroids predicts colectomy in about 85%, so he needs rescue therapy or surgery now. Continuing steroids for another week delays the decision and increases operative risk. Budesonide is inadequate in severe disease. Antibiotics do not treat steroid-refractory colitis without infection. An ileal pouch must never be constructed in the acute setting; the emergency operation is subtotal colectomy.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man with acute severe colitis has a transverse colon of 8 cm on radiograph, pulse 124 per minute and a tender distended abdomen after 48 hours of intravenous steroids and correction of potassium. What operation is most appropriate?`,
      options: [
        `Total proctocolectomy with end ileostomy`,
        `Restorative proctocolectomy with J pouch and loop ileostomy`,
        `Loop ileostomy alone to defunction the colon`,
        `Subtotal colectomy with end ileostomy, preserving the rectum`,
        `Right hemicolectomy with ileocolic anastomosis`,
      ],
      correctAnswer: 3,
      explanation: `Toxic megacolon that is not improving needs urgent subtotal colectomy with end ileostomy. Leaving the rectum avoids a pelvic dissection in a sick, steroid-treated patient, preserves the planes for later pouch surgery and gives histology to confirm the diagnosis. Proctectomy and pouch construction are too long and hazardous in this setting. A loop ileostomy leaves a toxic, dilated colon in place and does not remove the source. Right hemicolectomy leaves diseased colon.`,
    },
    {
      id: 'q4',
      question: `Three months after emergency subtotal colectomy for ulcerative colitis, a 26-year-old teacher with good anal sphincter function wants to avoid a permanent stoma. Histology confirms ulcerative colitis without dysplasia. Which operation is most appropriate?`,
      options: [
        `Ileorectal anastomosis in the presence of active proctitis`,
        `Completion proctectomy with ileal pouch–anal anastomosis`,
        `Continent Kock ileostomy as first choice`,
        `Permanent end ileostomy and observation of the stump without surveillance`,
        `Segmental resection of the rectum with coloanal anastomosis`,
      ],
      correctAnswer: 1,
      explanation: `For a young, motivated patient with good sphincters and confirmed ulcerative colitis, completion proctectomy with ileal pouch–anal anastomosis is the standard restorative operation. Ileorectal anastomosis leaves inflamed rectum, so it suits only those with a relatively spared rectum. A Kock pouch is reserved for selected patients and has a high revision rate. Leaving a rectal stump without surveillance ignores its cancer risk. No colon remains for a coloanal anastomosis.`,
    },
    {
      id: 'q5',
      question: `A 32-year-old woman had an ileal J pouch for ulcerative colitis 3 years ago. For two weeks she has had 14 motions a day, urgency and cramps. Pouchoscopy shows diffuse inflammation of the pouch with a normal afferent limb, and stool tests are negative. What is the most appropriate treatment?`,
      options: [
        `Pouch excision and permanent ileostomy`,
        `Intravenous hydrocortisone`,
        `Loperamide alone`,
        `Infliximab induction`,
        `Ciprofloxacin for two weeks`,
      ],
      correctAnswer: 4,
      explanation: `This is acute pouchitis, confirmed endoscopically with infection excluded. First-line treatment is a two-week course of ciprofloxacin or metronidazole, with ciprofloxacin better tolerated. Pouch excision is reserved for pouch failure after other measures. Intravenous steroids are not used for acute pouchitis. Loperamide treats frequency but not inflammation. Biologics are used for chronic antibiotic-refractory pouchitis or Crohn disease of the pouch, not as first-line treatment.`,
    },
    {
      id: 'q6',
      question: `During laparotomy for obstructing ileal Crohn disease, the surgeon finds a 15 cm thickened segment of terminal ileum with creeping fat. Which resection margin is recommended?`,
      options: [
        `10 cm of normal bowel on each side`,
        `About 2 cm of macroscopically normal bowel`,
        `Microscopically clear margins confirmed by frozen section`,
        `Resection of all bowel with mucosal abnormality on palpation`,
        `Resection to include the whole ileum`,
      ],
      correctAnswer: 1,
      explanation: `The randomised trial of Fazio and colleagues showed no difference in recurrence between 2 cm and 12 cm margins, and microscopic disease at the margin does not increase recurrence. A 2 cm macroscopically normal margin is therefore enough. Wide margins and frozen-section-guided resections waste bowel without benefit and push patients towards short bowel syndrome. Resecting the whole ileum would cause bile acid and B12 malabsorption needlessly.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man with Crohn disease has had two previous small bowel resections. MR enterography shows four short fibrotic strictures, each 3–5 cm long, spread over 1.5 m of jejunum and ileum, with no abscess or fistula. Which approach best conserves bowel?`,
      options: [
        `Resection of the entire 1.5 m segment`,
        `Long-term total parenteral nutrition`,
        `Laparoscopic ileocaecal resection`,
        `Heineke–Mikulicz strictureplasty of each stricture`,
        `Defunctioning loop ileostomy`,
      ],
      correctAnswer: 3,
      explanation: `Multiple short strictures spread over a long length in a patient who has already lost bowel are the classic indication for strictureplasty, and the Heineke–Mikulicz technique suits strictures under about 10 cm. Resecting 1.5 m risks short bowel syndrome. Parenteral nutrition does not relieve obstruction and is a last resort. An ileocaecal resection would not treat jejunal and mid-ileal strictures. A loop ileostomy does not relieve proximal strictures.`,
    },
    {
      id: 'q8',
      question: `A 22-year-old woman with ileocaecal Crohn disease presents with fever and a tender right iliac fossa mass. CT shows a 6 cm abscess adjacent to the diseased terminal ileum. Albumin is 24 g/L and she is on prednisolone 40 mg daily. What is the best initial management?`,
      options: [
        `Percutaneous drainage, antibiotics and nutritional support, then planned resection`,
        `Immediate ileocaecal resection with primary anastomosis`,
        `Start infliximab to settle the inflammation`,
        `Increase prednisolone to 60 mg daily`,
        `Antibiotics alone and discharge`,
      ],
      correctAnswer: 0,
      explanation: `A large abscess should be drained percutaneously with antibiotics, nutrition restored and steroids weaned, allowing safer elective resection later. Immediate resection with anastomosis in a septic, malnourished, steroid-treated patient carries a high leak risk. Anti-TNF therapy is contraindicated with undrained sepsis. Increasing steroids worsens infection and wound healing. A 6 cm abscess is too large to treat with antibiotics alone, and discharge would be unsafe.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old man with ileal Crohn disease reports pneumaturia and recurrent urinary infections. CT shows gas in the bladder and a thickened terminal ileum adherent to the bladder dome. What is the most appropriate definitive operation?`,
      options: [
        `Partial cystectomy with preservation of the ileum`,
        `Long-term antibiotic prophylaxis only`,
        `Permanent suprapubic catheter`,
        `Defunctioning colostomy`,
        `Resection of the diseased ileum and closure of the bladder defect`,
      ],
      correctAnswer: 4,
      explanation: `In Crohn enterovesical fistula the diseased bowel is the source and the bladder is an innocent bystander, so the diseased ileum is resected and the bladder defect is closed, with catheter drainage for 7–10 days. Partial cystectomy alone leaves the source. Antibiotics do not close a fistula from diseased bowel and recurrent sepsis is likely. A suprapubic catheter does not treat it. A colostomy is distal to the ileal source and is pointless.`,
    },
    {
      id: 'q10',
      question: `A 27-year-old woman with Crohn colitis has a painful perianal swelling. EUA shows an abscess and a high transsphincteric fistula. Her rectum is inflamed. What is the most appropriate surgical step at EUA?`,
      options: [
        `Fistulotomy laying open the whole track`,
        `Cutting seton tightened weekly`,
        `Drainage of the abscess and a loose draining seton`,
        `Mucosal advancement flap at the same sitting`,
        `Abdominoperineal excision of the rectum`,
      ],
      correctAnswer: 2,
      explanation: `Sepsis is drained first and a loose seton placed through the complex track to prevent recurrent abscess, followed by anti-TNF therapy. Fistulotomy of a high transsphincteric track divides much sphincter and risks incontinence. Cutting setons have the same problem. An advancement flap will fail in the presence of sepsis and active proctitis. Proctectomy is reserved for refractory destructive disease after medical and local measures fail.`,
    },
    {
      id: 'q11',
      question: `A 33-year-old man with Crohn disease and a complex perianal fistula has had his abscess drained and a loose seton inserted. Tuberculosis screening is negative. Which drug regimen has the best evidence for healing his fistula?`,
      options: [
        `Infliximab 5 mg/kg intravenously at weeks 0, 2 and 6, then every 8 weeks`,
        `Oral mesalazine 4 g daily`,
        `Oral prednisolone 40 mg daily for three months`,
        `Rectal hydrocortisone foam`,
        `Oral loperamide`,
      ],
      correctAnswer: 0,
      explanation: `Anti-TNF therapy, with infliximab induction at weeks 0, 2 and 6 followed by maintenance every 8 weeks, is the most effective medical treatment for perianal Crohn fistulas, supported by randomised trials. Mesalazine has no proven role in fistula healing. Corticosteroids do not heal fistulas and may worsen perianal sepsis. Topical steroid foam treats proctitis, not fistulas. Loperamide may reduce stool frequency but does nothing to heal the track.`,
    },
    {
      id: 'q12',
      question: `Six months after an ileocaecal resection for Crohn disease, a 29-year-old smoker has colonoscopy. The neoterminal ileum shows diffuse aphthous ileitis with diffusely inflamed mucosa. What is the most appropriate interpretation and action?`,
      options: [
        `Rutgeerts i0; no action`,
        `Rutgeerts i1; repeat colonoscopy in five years`,
        `Normal postoperative appearance; reassure`,
        `Anastomotic ulcer only; start mesalazine`,
        `Rutgeerts i3; escalate therapy and stop smoking`,
      ],
      correctAnswer: 4,
      explanation: `Diffuse aphthous ileitis with diffusely inflamed mucosa is Rutgeerts i3, which predicts clinical recurrence and warrants escalation, for example to a thiopurine or anti-TNF agent, together with smoking cessation, the single most effective modifiable factor. i0 means no lesions and i1 five or fewer aphthous ulcers. This is not a normal postoperative appearance. Mesalazine has limited value in preventing recurrence, and the lesions are not confined to the anastomosis.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old woman with pancolitis for 18 years has surveillance chromoendoscopy. Random biopsies from flat mucosa show high-grade dysplasia at two separate sites, confirmed by a second expert pathologist. No visible lesion is seen. What is the most appropriate management?`,
      options: [
        `Repeat colonoscopy in five years`,
        `Endoscopic mucosal resection of the biopsy sites`,
        `Proctocolectomy`,
        `Increase mesalazine dose and repeat in one year`,
        `Start infliximab to reverse dysplasia`,
      ],
      correctAnswer: 2,
      explanation: `Confirmed invisible, multifocal high-grade dysplasia carries a high risk of synchronous or subsequent cancer and is an indication for proctocolectomy. A five-year interval ignores a serious finding. Endoscopic resection is for visible, discrete lesions, not invisible flat dysplasia. Increasing mesalazine or starting a biologic does not reverse established dysplasia. The SCENIC approach allows surveillance only after complete resection of visible dysplastic lesions.`,
    },
    {
      id: 'q14',
      question: `A 25-year-old man from Enugu has six months of right iliac fossa pain, weight loss and night sweats. Colonoscopy shows a patulous ileocaecal valve and transverse ulcers. Biopsies show large confluent granulomas with central necrosis. What is the most likely diagnosis?`,
      options: [
        `Crohn disease`,
        `Intestinal tuberculosis`,
        `Ulcerative colitis with backwash ileitis`,
        `Amoebic colitis`,
        `Caecal adenocarcinoma`,
      ],
      correctAnswer: 1,
      explanation: `Transverse ulcers, a patulous ileocaecal valve, night sweats and large confluent necrotising granulomas strongly favour intestinal tuberculosis, which must be confirmed with acid-fast staining, GeneXpert and culture and treated before any immunosuppression. Crohn disease has longitudinal ulcers and small, sparse, non-caseating granulomas. Ulcerative colitis does not cause granulomas. Amoebic colitis produces flask-shaped ulcers with trophozoites. Adenocarcinoma would show malignant glands.`,
    },
    {
      id: 'q15',
      question: `A 24-year-old man has 30 cm of non-stricturing terminal ileal Crohn disease that has relapsed despite azathioprine. He cannot afford long-term biologic therapy. What is the most appropriate recommendation?`,
      options: [
        `Long-term oral prednisolone`,
        `Total colectomy with ileorectal anastomosis`,
        `Repeated endoscopic balloon dilatation`,
        `Laparoscopic ileocaecal resection`,
        `Restorative proctocolectomy`,
      ],
      correctAnswer: 3,
      explanation: `The LIR!C trial showed laparoscopic ileocaecal resection gives similar quality of life to infliximab for limited terminal ileal disease, and ECCO accepts it as an alternative, which is especially attractive when biologics are unaffordable. Long-term steroids cause serious toxicity and do not maintain remission. Colectomy and proctocolectomy remove uninvolved colon. Balloon dilatation is for short fibrotic strictures, and this disease is non-stricturing.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old woman with Crohn disease is to have elective ileocaecal resection. She has lost 12% of her body weight, her albumin is 26 g/L and she has taken prednisolone 30 mg daily for three months. No abscess is present. What is the best preoperative strategy?`,
      options: [
        `Operate immediately to remove the source of inflammation`,
        `Stop all steroids abruptly the day before surgery`,
        `Increase steroids to 60 mg to induce remission first`,
        `Give intravenous albumin and operate the next day`,
        `Exclusive enteral nutrition for 4–6 weeks while tapering steroids`,
      ],
      correctAnswer: 4,
      explanation: `Malnutrition and prednisolone over 20 mg a day for more than six weeks increase septic complications and anastomotic leak. Exclusive enteral nutrition for 4–6 weeks with steroid tapering improves nutrition and reduces complications. Immediate surgery ignores modifiable risk. Abrupt steroid withdrawal risks adrenal crisis. Higher steroid doses worsen outcomes. Intravenous albumin raises serum levels transiently without correcting malnutrition or operative risk.`,
    },
    {
      id: 'q17',
      question: `Which patient with ulcerative colitis is most appropriately managed with a three-stage approach to restorative proctocolectomy?`,
      options: [
        `A well-nourished man in remission on mesalazine with a single dysplastic lesion`,
        `A woman with chronic active disease on azathioprine alone`,
        `A man with acute severe colitis failing infliximab rescue, on high-dose steroids`,
        `A man with familial adenomatous polyposis and no colitis`,
        `A woman with proctitis only, controlled with suppositories`,
      ],
      correctAnswer: 2,
      explanation: `A three-stage approach (subtotal colectomy, then proctectomy with pouch and loop ileostomy, then closure) is indicated for acute severe colitis, high-dose steroids, malnutrition or uncertain diagnosis, as in a man failing rescue therapy. A well-nourished patient in remission is suited to a two-stage operation. Azathioprine alone does not mandate three stages. Familial adenomatous polyposis is not colitis. Controlled proctitis is not an indication for surgery at all.`,
    },
    {
      id: 'q18',
      question: `A 34-year-old woman who wishes to have children asks about the effects of a planned open restorative proctocolectomy for ulcerative colitis. Which statement is the most accurate counselling?`,
      options: [
        `Female fecundity is reduced after pelvic pouch surgery, less so with a laparoscopic approach`,
        `Pouch surgery has no effect on fertility`,
        `Pregnancy is contraindicated after an ileal pouch`,
        `Vaginal delivery is impossible after an ileal pouch`,
        `She must have the pouch excised before any pregnancy`,
      ],
      correctAnswer: 0,
      explanation: `Pelvic dissection reduces female fecundity, probably through tubal adhesions, and laparoscopic surgery appears to reduce this effect; some women defer proctectomy until their family is complete. The statement that fertility is unaffected is wrong. Pregnancy is safe after an ileal pouch. Vaginal delivery is possible, although many specialists advise caesarean section to protect the sphincters. Pouch excision before pregnancy is not required.`,
    },
    {
      id: 'q19',
      question: `A 38-year-old man with extensive Crohn colitis has severe rectal involvement and destructive perianal disease with multiple fistulas despite infliximab. His small bowel is normal. Which operation is most appropriate?`,
      options: [
        `Restorative proctocolectomy with ileal pouch–anal anastomosis`,
        `Colectomy with ileorectal anastomosis`,
        `Segmental sigmoid colectomy`,
        `Proctocolectomy with end ileostomy`,
        `Fistulotomy of all perianal tracks`,
      ],
      correctAnswer: 3,
      explanation: `Extensive colitis with severe rectal and destructive perianal Crohn disease is best treated by proctocolectomy with permanent end ileostomy; intersphincteric dissection reduces perineal wound problems. An ileal pouch in Crohn disease with perianal disease has a high failure rate. Ileorectal anastomosis needs a spared rectum. Segmental colectomy leaves most disease behind. Laying open multiple complex fistulas causes incontinence and fails in active proctitis.`,
    },
    {
      id: 'q20',
      question: `A 27-year-old woman with Crohn disease is 24 weeks pregnant. She develops free perforation of the terminal ileum with generalised peritonitis. What is the most appropriate management?`,
      options: [
        `Conservative management until delivery`,
        `Prompt laparotomy with resection and, usually, a stoma`,
        `Immediate caesarean section and no bowel surgery`,
        `Percutaneous drainage and intravenous steroids`,
        `Start infliximab and observe`,
      ],
      correctAnswer: 1,
      explanation: `Free perforation with peritonitis is a surgical emergency and pregnancy is not a reason to delay. Fetal loss is greater with delayed surgery than with prompt operation, and resection with a stoma is usually safer than an anastomosis in peritonitis. Conservative management risks maternal and fetal death. Caesarean section does not treat the perforation. Percutaneous drainage cannot control free perforation, and immunosuppression is dangerous with peritonitis.`,
    },
    {
      id: 'q21',
      question: `After emergency subtotal colectomy with intraperitoneal closure of the rectal stump for fulminant colitis, a 31-year-old man develops fever, lower abdominal pain and a pelvic collection on CT on the fifth postoperative day. What is the most likely cause?`,
      options: [
        `Ileostomy retraction`,
        `Adhesive small bowel obstruction`,
        `Clostridioides difficile infection of the ileostomy`,
        `Rectal stump blowout`,
        `Pouchitis`,
      ],
      correctAnswer: 3,
      explanation: `Breakdown of the closed rectal stump causes pelvic sepsis and a pelvic collection; it is the main drawback of intraperitoneal closure, which is why some surgeons place the stump subcutaneously or use a mucous fistula and transanal rectal tube. Ileostomy retraction causes leakage and skin problems, not pelvic sepsis. Obstruction causes distension and vomiting. C. difficile causes high output. Pouchitis cannot occur because no pouch has been made.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old man has had ulcerative colitis for 20 years. Colonoscopy shows a tight stricture in the sigmoid colon that the scope cannot pass. Biopsies show active colitis only. What is the most appropriate management?`,
      options: [
        `Endoscopic balloon dilatation and surveillance`,
        `Surgical resection, treating the stricture as malignant until proven otherwise`,
        `Strictureplasty of the sigmoid colon`,
        `Increase mesalazine and repeat biopsies in a year`,
        `CT colonography and annual review`,
      ],
      correctAnswer: 1,
      explanation: `A stricture in long-standing ulcerative colitis has a high chance of harbouring cancer even when biopsies are benign, so colectomy is indicated. Balloon dilatation risks perforating or missing a carcinoma. Strictureplasty is never used for colonic strictures because of hidden malignancy. Increasing mesalazine and waiting a year risks progression of an unrecognised cancer. CT colonography may help image the proximal colon but does not exclude malignancy in the stricture.`,
    },
    {
      id: 'q23',
      question: `Eighteen months after a J pouch for presumed ulcerative colitis, a 28-year-old woman develops a pouch-vaginal fistula and deep ulceration of the afferent ileal limb. What is the most likely underlying diagnosis?`,
      options: [
        `Acute pouchitis`,
        `Cuffitis`,
        `Irritable pouch syndrome`,
        `Anastomotic stricture`,
        `Crohn disease of the pouch`,
      ],
      correctAnswer: 4,
      explanation: `New fistulas and afferent limb ulceration more than a year after pouch surgery suggest Crohn disease of the pouch, often a sign that the original diagnosis was wrong. Acute pouchitis causes diffuse pouch inflammation without fistulas or afferent limb disease. Cuffitis affects the retained rectal cuff. Irritable pouch syndrome is functional, with normal endoscopy. An anastomotic stricture causes evacuation difficulty, not ulceration of the afferent limb.`,
    },
    {
      id: 'q24',
      question: `A 19-year-old man with suspected ulcerative colitis is about to start high-dose steroids in Enugu. He has had bloody diarrhoea for three weeks and recently drank untreated well water. Which investigation is most important before steroids are started?`,
      options: [
        `Fresh stool microscopy for Entamoeba histolytica trophozoites`,
        `Serum carcinoembryonic antigen`,
        `Faecal occult blood test`,
        `Barium enema`,
        `Perinuclear ANCA serology`,
      ],
      correctAnswer: 0,
      explanation: `Amoebic colitis is common in Nigeria and closely mimics ulcerative colitis; steroids can convert it into fulminant necrotising colitis with perforation. Fresh stool microscopy, with serology and biopsy where available, must exclude it before steroids. CEA has no diagnostic role in colitis. Occult blood testing is pointless with visible blood. Barium enema in acute colitis is dangerous and can precipitate megacolon. pANCA is supportive only and does not exclude infection.`,
    },
    {
      id: 'q25',
      question: `A 23-year-old man has had an ileocaecal resection for Crohn disease. He smokes 20 cigarettes a day and the original disease was penetrating, with an abscess. Which plan best reduces his risk of postoperative recurrence?`,
      options: [
        `No treatment until symptoms recur`,
        `Mesalazine alone and clinical review in one year`,
        `Smoking cessation, early immunomodulator or anti-TNF prophylaxis and colonoscopy at 6–12 months`,
        `Repeat resection at the first sign of symptoms`,
        `Long-term oral prednisolone`,
      ],
      correctAnswer: 2,
      explanation: `Smoking and penetrating disease make him high risk. Smoking cessation roughly halves recurrence, early thiopurine or anti-TNF prophylaxis is advised in high-risk patients, and colonoscopy at 6–12 months, as in POCER, allows escalation when the Rutgeerts score is i2 or above. Waiting for symptoms misses silent endoscopic recurrence. Mesalazine has limited efficacy. Repeated resection risks short bowel syndrome. Long-term steroids do not prevent recurrence and are toxic.`,
    },
  ],
};

export default article;
