import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Physiology and the Metabolic Response to Trauma',
  overview: `Every operation, every fracture, every burn and every severe infection sets off a coordinated set of changes in the body that we call the metabolic (or stress) response to injury. Within minutes the patient's hypothalamus, sympathetic nervous system, adrenal glands, liver, muscle, fat, kidneys, endothelium and immune cells change their behaviour. Heart rate rises, salt and water are retained, the blood glucose climbs despite high insulin levels, skeletal muscle is broken down to supply amino acids, the liver switches its protein synthesis from albumin to acute phase proteins, the blood becomes more ready to clot, and the patient develops fever, anorexia and fatigue. These changes evolved to keep an injured animal alive long enough to escape, stop bleeding, fight contamination and heal its wound without eating.

In the modern surgical patient the same response, if large or prolonged, becomes harmful. It causes muscle wasting and weakness, hyperglycaemia and infection, fluid overload and oedema, ileus, venous thromboembolism, cardiac strain in older patients, delayed wound healing and, at its extreme, organ dysfunction and death. Much of modern perioperative care, including careful fluid prescribing, regional anaesthesia, minimally invasive surgery, avoidance of hypothermia, early feeding, glycaemic control and the Enhanced Recovery After Surgery (ERAS) programmes, is an attempt to keep the useful parts of this response and blunt the harmful parts.

The WACS and NPMCN Part I examiners expect you to understand this topic from first principles. You should be able to define homeostasis and the stress response; name the stimuli that start it; describe the ebb and flow phases of Cuthbertson and the clinical phases of Moore; explain the neuroendocrine, cytokine and acute phase changes; compare the metabolism of simple starvation with the metabolism of injury; predict the water, sodium and potassium changes after surgery and prescribe fluids that respect them; calculate nitrogen balance and energy needs; recognise when the response has become pathological; and describe how the response is modified in children, older adults, pregnant women and malnourished patients.

This lecture begins with history and definitions, then follows the response from its afferent triggers through its hormonal, inflammatory and metabolic effects to its impact on each organ system. It then covers assessment and monitoring, fluid and electrolyte management, nutritional support, the ways the response can be deliberately modulated, the pathological states that follow an excessive response, special groups, and the practical realities of caring for injured and post-operative patients in Nigeria and other resource-limited settings, where late presentation, pre-existing malnutrition and limited intensive care change how these principles are applied.`,
  learningObjectives: [
    'Define homeostasis and the metabolic response to injury, and outline the historical contributions of Bernard, Cannon, Cuthbertson and Moore',
    'Describe the afferent stimuli and mediators that initiate and sustain the stress response, including neural signals, cytokines and damage-associated molecular patterns',
    'Explain the neuroendocrine changes after injury, listing each hormone, its direction of change and its clinical consequence',
    'Contrast the metabolism of simple starvation with that of injury and sepsis, with reference to glucose, protein and fat metabolism and nitrogen balance',
    'Predict the water, sodium, potassium and acid–base changes after surgery and prescribe perioperative fluids that respect them',
    'Estimate energy and protein requirements, calculate nitrogen balance, and plan safe nutritional support while preventing refeeding syndrome',
    'Describe how anaesthetic, surgical and perioperative techniques, including ERAS elements, modulate the stress response and the evidence behind them',
    'Recognise pathological extensions of the response (SIRS, CARS, multiple organ dysfunction, persistent catabolism) and adapt management for children, older adults, pregnant women and patients in resource-limited settings'
  ],
  sections: [
    {
      title: 'Homeostasis, Definitions and History',
      content: `**Homeostasis** is the maintenance of a stable internal environment despite changes outside. Claude Bernard described the "milieu intérieur" in the nineteenth century, and Walter Cannon coined the word homeostasis in the 1920s and described the "fight or flight" sympathoadrenal reaction. Injury is the most severe challenge to homeostasis that most people ever face.

The **metabolic response to injury** (also called the stress response, the neuroendocrine response or the systemic response to trauma) is the sum of the neuroendocrine, immunological, haematological and metabolic changes that follow tissue injury of any cause: accidental trauma, surgery, burns, infection or ischaemia. Its magnitude is broadly proportional to the severity of the insult, and it is modified by the patient's age, nutritional state, comorbidities and drugs, and by the care given.

The key historical milestones are worth knowing because examiners still quote them.

| Contributor | Period | Contribution |
| --- | --- | --- |
| Claude Bernard | 1870s | Described the internal environment and its constancy |
| Walter Cannon | 1920s–1930s | Named homeostasis; described the sympathoadrenal fight or flight reaction |
| David Cuthbertson | 1930s–1940s | Measured nitrogen loss after long bone fractures in Glasgow; described the ebb and flow phases |
| Hans Selye | 1930s–1950s | Described the general adaptation syndrome and the role of the adrenal cortex |
| Francis Moore | 1950s | Described four clinical phases of convalescence after surgery in Boston |
| Henrik Kehlet | 1990s onward | Showed that multimodal perioperative care can reduce the stress response and speed recovery; foundation of ERAS |

### Why the response exists

The response is best understood as an evolutionary survival programme for an injured animal that cannot eat or drink. It conserves circulating volume (salt and water retention, vasoconstriction), mobilises fuel (glucose, fatty acids and amino acids), supplies substrates for healing and immune cells, limits bleeding (hypercoagulability), fights contamination (fever and the acute phase response) and enforces rest (anorexia and fatigue). In modern surgical care, where we can give fluids, blood, antibiotics and nutrition, the same programme is often excessive and becomes a cause of morbidity in its own right.

### The determinants of magnitude

Four broad factors determine how large the response is: the severity and type of injury (a laparotomy produces more than a laparoscopy; a major burn produces the largest response of all), the presence of ongoing stimuli (infection, dead tissue, pain, hypovolaemia, hypothermia), the patient's reserve (age, nutrition, chronic disease) and the treatment given (anaesthesia, analgesia, fluids, feeding). The response to elective surgery is usually modest and self-limiting; the response to major trauma, burns or sepsis can last weeks and consume a large proportion of the body's lean tissue.`
    },
    {
      title: 'Triggers, Mediators and Modifying Factors',
      content: `The response begins with signals from the injured area and from the circulation that reach the brain, the endocrine glands and the immune system. Some signals travel along nerves; others are carried in the blood. Knowing these afferent pathways explains why regional anaesthesia, haemostasis, debridement and source control blunt the response.`,
      subsections: [
        {
          title: 'Afferent Neural Signals',
          content: `Somatic and visceral afferent nerves from the wound transmit nociceptive signals through the spinal cord and brainstem to the hypothalamus. This neural input is the main driver of the early endocrine response to surgery. The classical evidence is that the cortisol and glucose response to pelvic and lower limb surgery is largely abolished by an extensive epidural or spinal block, and that patients with spinal cord transection or denervated limbs show a reduced response to injury below the lesion. Upper abdominal and thoracic surgery are harder to block completely, which is one reason why the response to them is only partly reduced by epidural analgesia.

Baroreceptor and volume receptor input (from the carotid sinus, aortic arch and atria) signals hypovolaemia, and chemoreceptors signal hypoxaemia and acidosis. These stimuli increase sympathetic outflow and the release of vasopressin and renin. Pain, fear and anxiety act through the limbic system and cortex to amplify hypothalamic output.`
        },
        {
          title: 'Humoral Signals: Cytokines and DAMPs',
          content: `Damaged cells release **damage-associated molecular patterns (DAMPs)**, such as mitochondrial DNA, high-mobility group box 1 protein (HMGB1), heat shock proteins and ATP. Invading microbes provide **pathogen-associated molecular patterns (PAMPs)**, such as endotoxin (lipopolysaccharide) and bacterial DNA. Both are recognised by pattern recognition receptors, especially the toll-like receptors, on macrophages, neutrophils, endothelium and other cells. This explains why sterile trauma and infection produce strikingly similar systemic responses.

Activated cells release pro-inflammatory cytokines, chiefly tumour necrosis factor alpha (TNF-α), interleukin 1 (IL-1) and interleukin 6 (IL-6). TNF-α and IL-1 appear first and act mainly locally; IL-6 is the main circulating cytokine after surgery and its plasma level correlates with the extent of tissue damage. IL-6 drives fever, the hepatic acute phase response and part of the muscle catabolism. Cytokines also reach the hypothalamus, where they stimulate corticotrophin releasing hormone and set the temperature higher.`
        },
        {
          title: 'Other Stimuli That Sustain the Response',
          content: `Several factors keep the response going after the initial insult. Each is a target for treatment.

| Stimulus | Mechanism | Clinical counter-measure |
| --- | --- | --- |
| Hypovolaemia | Baroreceptor activation, sympathetic and RAAS drive | Prompt haemorrhage control and adequate resuscitation |
| Pain | Nociceptive input to the hypothalamus | Multimodal analgesia; regional blocks |
| Infection | PAMPs, cytokine release | Source control, appropriate antibiotics |
| Dead or ischaemic tissue | DAMPs, ongoing cytokine release | Early debridement, revascularisation, burn excision |
| Hypothermia | Shivering, catecholamine release, coagulopathy | Warm fluids, warm theatre, forced-air warming |
| Starvation | Loss of the insulin signal, glycogen depletion | Avoid prolonged fasting; early enteral feeding |
| Immobility | Insulin resistance, muscle loss, VTE | Early mobilisation and physiotherapy |
| Anxiety and fear | Limbic activation of the hypothalamus | Explanation, reassurance, good communication |`
        },
        {
          title: 'Factors That Modify the Magnitude',
          content: `The size and duration of the response vary widely between patients and procedures. Recognising the factors that increase it helps to identify patients at highest risk.

| Factor | Effect on the response | Example |
| --- | --- | --- |
| Severity of tissue injury | Larger injury, larger response | Open laparotomy versus laparoscopic surgery |
| Type of injury | Burns produce the greatest and longest response | Burns over 40% total body surface area |
| Infection and sepsis | Amplifies and prolongs it | Peritonitis from typhoid perforation |
| Dead or ischaemic tissue | Sustains it until removed | Undebrided crush injury, necrotising fasciitis |
| Ongoing hypovolaemia and hypothermia | Amplifies it | Delayed resuscitation, cold theatre |
| Age | Older adults have less reserve; children have high metabolic rates and small stores | Hip fracture in an 80-year-old |
| Nutritional state | Malnourished patients mount a blunted but more harmful response | Chronic disease, cancer cachexia |
| Sex and genetics | Variation in cytokine gene expression | Unexplained individual variability |
| Anaesthesia and analgesia | Regional techniques and opioids reduce it | Spinal for lower limb surgery |
| Drugs | Steroids, beta-blockers modify it; etomidate suppresses cortisol synthesis | Long-term prednisolone |
| Preoperative state | Prolonged fasting and anxiety increase insulin resistance | Fasting from midnight with afternoon surgery |`
        },
        {
          title: 'Burns as the Extreme Example',
          content: `Major burns produce the largest and most prolonged stress response seen in clinical practice. Resting energy expenditure may rise to about one and a half to two times normal, catecholamine levels stay high for many months, and muscle wasting, insulin resistance, growth delay in children and impaired immunity can persist for a year or more after the burn. The burn wound is a continuing source of inflammatory mediators and fluid loss until it is excised and closed.

This explains several key principles of burn care: early excision and grafting to remove the stimulus; early enteral feeding with high protein intake; maintaining a warm environment (ambient temperatures of roughly 28–33 °C are commonly used to reduce the energy cost of evaporative heat loss); and pharmacological modulation. In a landmark randomised trial in severely burned children, Herndon and colleagues showed that propranolol reduced resting energy expenditure and muscle protein catabolism. The synthetic anabolic steroid oxandrolone has also been used to promote lean mass recovery after major burns.`
        },
        {
          title: 'Effects of Anaesthetic Agents and Drugs',
          content: `General anaesthesia by itself does little to prevent the stress response, although high-dose opioids can suppress the pituitary response during surgery. Neuraxial blocks (spinal and epidural) are the most effective anaesthetic technique for reducing the endocrine and metabolic response to lower abdominal, pelvic and lower limb surgery, because they block the afferent signals.

Etomidate inhibits adrenal 11-beta-hydroxylase and suppresses cortisol synthesis for many hours after even a single induction dose; this has raised concern about its use in septic patients. Long-term glucocorticoid therapy suppresses the HPA axis so that the patient cannot mount a cortisol response, which is the basis for perioperative steroid cover. Beta-blockers attenuate the cardiovascular effects of catecholamines, but starting high doses of beta-blockers immediately before non-cardiac surgery increased stroke and mortality in the POISE trial, so they are not started routinely just before surgery.`
        }
      ]
    },
    {
      title: 'Phases of the Response: Ebb, Flow and Recovery',
      content: `Cuthbertson's studies of patients with long bone fractures led him to describe two phases, which remain the standard framework. The **ebb phase** occupies the first hours after injury, usually up to 24–48 hours; the **flow phase** follows and lasts days to weeks depending on the severity of injury. The flow phase is subdivided into a catabolic period and a later anabolic (recovery) period.

| Feature | Ebb phase | Flow phase: catabolic | Flow phase: anabolic |
| --- | --- | --- | --- |
| Timing | First 24–48 hours | From about the second or third day; days to weeks | Weeks to months |
| Metabolic rate | Reduced | Increased | Returning towards normal |
| Oxygen consumption | Reduced | Increased | Normalising |
| Cardiac output | Low or falling (hypovolaemia) | High (hyperdynamic) | Normal |
| Body temperature | Often low | Raised | Normal |
| Blood glucose | Raised (glycogenolysis) | Raised (gluconeogenesis, insulin resistance) | Normal |
| Insulin | Suppressed | Normal or high, with resistance | Normal sensitivity returns |
| Nitrogen balance | Little change yet | Strongly negative | Positive |
| Dominant hormones | Catecholamines, cortisol, vasopressin | Cortisol, glucagon, catecholamines, cytokines | Insulin, growth hormone, IGF-1, anabolic steroids |
| Clinical priority | Resuscitation, haemorrhage control | Source control, nutrition, glycaemic control, mobilisation | Rehabilitation, rebuilding lean mass |

### The ebb phase

The ebb phase corresponds to the period of shock or near shock: hypovolaemia, reduced cardiac output, vasoconstriction, reduced oxygen consumption and a tendency to hypothermia. Glycogen is broken down rapidly, so blood glucose rises, while insulin secretion is suppressed by catecholamines acting on alpha-adrenergic receptors in the pancreatic islets. The priority is resuscitation. A patient who is not resuscitated may pass from the ebb phase into irreversible shock and death (sometimes called the necrobiotic phase).

### The flow phase

Once the circulation is restored, the patient enters the flow phase: a hypermetabolic, hyperdynamic state with increased cardiac output, raised oxygen consumption, fever, increased heat production and accelerated breakdown of muscle protein. Resting energy expenditure rises in proportion to injury severity: modestly (often about 10%) after uncomplicated elective surgery, more after multiple trauma and sepsis, and most of all after major burns, where it may approach double the normal value. The catabolic flow phase supplies amino acids for wound healing, acute phase proteins and immune cells, but at the cost of skeletal muscle. When the stimulus resolves, the patient becomes anabolic: appetite returns, nitrogen balance becomes positive and lean tissue is slowly rebuilt, which takes much longer than it took to lose.

### Moore's clinical phases

Francis Moore described convalescence after uncomplicated major surgery in four clinical phases. These are less used today but remain popular with examiners.

| Moore phase | Typical timing | Features |
| --- | --- | --- |
| Adrenergic–corticoid (injury) phase | First 2–4 days | Catabolism, sodium and water retention, potassium loss, apathy, ileus, fever |
| Corticoid withdrawal (turning point) | Around the fourth to seventh day | Diuresis of retained water, return of appetite and interest, bowel function returns |
| Spontaneous anabolism (muscle strength) | Weeks | Positive nitrogen balance, regain of muscle mass and strength |
| Fat gain | Months | Restoration of fat stores and body weight |`
    },
    {
      title: 'The Neuroendocrine Response',
      content: `The hypothalamus is the integrating centre. Afferent neural signals and circulating cytokines converge on it, and it activates two main effector limbs: the **sympathoadrenal axis** and the **hypothalamic–pituitary–adrenal (HPA) axis**. Alongside these, the posterior pituitary releases vasopressin, the kidney activates the renin–angiotensin–aldosterone system, and the pancreas shifts its output from insulin towards glucagon. The overall hormonal picture is one of increased catabolic hormones and resistance to the main anabolic hormone, insulin.`,
      subsections: [
        {
          title: 'The Sympathoadrenal Axis',
          content: `Sympathetic nerves release noradrenaline at their endings, and the adrenal medulla releases adrenaline into the blood. Plasma catecholamines rise within minutes of injury and stay raised for a day or more after major surgery, and for much longer after burns or sepsis.

The effects are tachycardia, increased myocardial contractility, peripheral and splanchnic vasoconstriction (preserving flow to the heart and brain), bronchodilatation, hepatic glycogenolysis and gluconeogenesis, lipolysis in fat, suppression of insulin release and stimulation of glucagon release, renin release from the juxtaglomerular apparatus, and increased metabolic rate. Catecholamines also contribute to ileus and to the reduced gut blood flow that can injure the intestinal mucosa.`
        },
        {
          title: 'The HPA Axis and Cortisol',
          content: `The hypothalamus releases corticotrophin releasing hormone (CRH), which stimulates the anterior pituitary to secrete adrenocorticotrophic hormone (ACTH). ACTH drives cortisol secretion from the adrenal cortex. After major surgery plasma cortisol rises within minutes, often to several times the normal level, and the normal diurnal rhythm and negative feedback are overridden. The rise usually settles within one or two days after uncomplicated surgery but persists in sepsis, burns and severe trauma.

Cortisol is the key catabolic hormone. It stimulates muscle proteolysis (releasing amino acids for gluconeogenesis and acute phase protein synthesis), stimulates hepatic gluconeogenesis, causes insulin resistance in muscle and fat, potentiates the actions of catecholamines and glucagon (a permissive effect that helps maintain vascular tone), promotes lipolysis, and has anti-inflammatory and immunosuppressive effects that limit the inflammatory response. Its mineralocorticoid action adds to sodium retention and potassium loss.

The clinical consequence of an inability to mount this cortisol response is acute adrenal insufficiency: unexplained hypotension, hyponatraemia, hyperkalaemia, hypoglycaemia and collapse in a patient on long-term steroids, or with unrecognised adrenal disease, who undergoes surgery or develops sepsis without steroid cover.`
        },
        {
          title: 'Hormonal Changes at a Glance',
          content: `| Hormone | Change after injury | Main effects and clinical consequences |
| --- | --- | --- |
| Adrenaline and noradrenaline | Increased | Tachycardia, vasoconstriction, glycogenolysis, lipolysis, insulin suppression |
| ACTH | Increased | Drives cortisol secretion |
| Cortisol | Increased | Proteolysis, gluconeogenesis, insulin resistance, anti-inflammatory action |
| Growth hormone | Increased | Lipolysis, insulin antagonism; its anabolic effect is blunted |
| IGF-1 | Decreased | Loss of anabolic drive (GH resistance) |
| Vasopressin (ADH) | Increased | Water retention, concentrated urine, dilutional hyponatraemia, vasoconstriction |
| Prolactin | Increased | Uncertain role; possibly immunomodulatory |
| Renin, angiotensin II, aldosterone | Increased | Sodium retention, potassium loss, vasoconstriction |
| Glucagon | Increased | Glycogenolysis, gluconeogenesis, ketogenesis |
| Insulin | Low early, normal or high later | Resistance to its action in muscle, liver and fat |
| TSH, T3, T4 | TSH often unchanged; T3 falls | Low T3 (sick euthyroid) state; reverse T3 rises |
| LH, FSH, testosterone, oestrogen | Decreased | Loss of anabolic sex steroid effect |
| Beta-endorphin | Increased | Endogenous analgesia |

Note the pattern: almost every hormone that mobilises fuel and conserves volume rises, while the anabolic hormones (insulin action, IGF-1, testosterone, T3) fall or become ineffective.`
        },
        {
          title: 'Vasopressin and the RAAS',
          content: `Vasopressin (antidiuretic hormone, ADH) is released from the posterior pituitary in response to pain, hypovolaemia, raised plasma osmolality, nausea, opioids and positive pressure ventilation. After major surgery it remains raised for several days. It inserts aquaporin 2 water channels in the renal collecting duct, so the kidney retains free water and the urine becomes small in volume and concentrated. Because the stimulus is not osmotic, water retention continues even when the plasma sodium is falling, which is why hypotonic fluids after surgery cause hyponatraemia.

Renin is released in response to reduced renal perfusion and sympathetic stimulation. Angiotensin II causes vasoconstriction and stimulates aldosterone release from the zona glomerulosa. Aldosterone acts on the distal tubule and collecting duct to reabsorb sodium in exchange for potassium and hydrogen ions. The result is a low urinary sodium (often below 20 mmol/L), increased urinary potassium loss and a tendency to metabolic alkalosis. Together, ADH and aldosterone explain the classic post-operative picture: oliguria, sodium and water retention, and a positive fluid balance in the first days.`
        }
      ]
    },
    {
      title: 'The Inflammatory, Immune and Acute Phase Response',
      content: `Tissue injury produces a local inflammatory response that, when large enough, spills into the circulation and becomes systemic. In parallel, the body mounts a counter-regulatory anti-inflammatory response. The balance between these two determines whether the patient recovers smoothly, develops organ dysfunction, or becomes vulnerable to secondary infection.`,
      subsections: [
        {
          title: 'Cytokines and Their Actions',
          content: `| Cytokine | Main source | Principal actions after injury |
| --- | --- | --- |
| TNF-α | Macrophages, monocytes | Early mediator; fever, endothelial activation, muscle proteolysis, cachexia |
| IL-1 | Macrophages | Fever (endogenous pyrogen), anorexia, endothelial activation |
| IL-6 | Macrophages, endothelium, fibroblasts | Main driver of hepatic acute phase proteins; fever; level reflects tissue damage |
| IL-8 | Macrophages, endothelium | Neutrophil chemotaxis and activation |
| IL-10 | Monocytes, T cells | Anti-inflammatory; suppresses pro-inflammatory cytokine release |
| IL-4 and IL-13 | T helper cells | Anti-inflammatory, favour a Th2 response |
| IL-1 receptor antagonist | Macrophages | Blocks IL-1 action |

Other mediators include complement fragments (C3a, C5a), prostaglandins and leukotrienes, platelet activating factor, nitric oxide (vasodilatation), bradykinin, histamine and reactive oxygen species from neutrophils.`
        },
        {
          title: 'The Acute Phase Response',
          content: `Under the influence of IL-6, and to a lesser extent IL-1 and TNF-α, the liver reprogrammes its protein synthesis. **Positive acute phase proteins** increase: C-reactive protein (CRP), fibrinogen, serum amyloid A, haptoglobin, alpha-1 antitrypsin, alpha-1 acid glycoprotein, complement components, ferritin and caeruloplasmin. **Negative acute phase proteins** decrease: albumin, transferrin, prealbumin (transthyretin) and retinol binding protein.

CRP begins to rise within hours of surgery, typically peaks around the second or third post-operative day and then falls if recovery is uncomplicated. A CRP that keeps rising, or rises again after an initial fall, should prompt a search for a complication such as anastomotic leak, collection or wound infection. Serum iron and zinc fall as they are sequestered (hepcidin, driven by IL-6, traps iron in macrophages), which contributes to the anaemia of inflammation.

The fall in serum albumin after injury is due mainly to redistribution through leaky capillaries and reduced synthesis, not acute malnutrition. Albumin is therefore a marker of illness severity and prognosis rather than a measure of nutritional status in the acutely injured patient, and giving albumin infusions does not reverse the catabolic state.`
        },
        {
          title: 'SIRS, CARS and Immune Paralysis',
          content: `The **systemic inflammatory response syndrome (SIRS)** was defined in 1992 as two or more of: temperature above 38 °C or below 36 °C, heart rate above 90/min, respiratory rate above 20/min or PaCO2 below 4.3 kPa, and white cell count above 12 × 10^9/L or below 4 × 10^9/L (or more than 10% immature forms). SIRS is very common after major surgery and trauma and is not specific to infection. The Sepsis-3 consensus of 2016 moved away from SIRS for defining sepsis, which is now life-threatening organ dysfunction caused by a dysregulated host response to infection, identified by an acute rise in the SOFA score of 2 points or more. SIRS remains a useful description of the sterile inflammatory response to injury.

The **compensatory anti-inflammatory response syndrome (CARS)** runs alongside SIRS: IL-10, IL-1 receptor antagonist, cortisol and other mediators suppress monocyte function (with reduced HLA-DR expression), cause lymphocyte apoptosis and shift T helper responses away from cell-mediated immunity. This explains why patients after major surgery and trauma are prone to wound infection, pneumonia and line sepsis in the following days.

In some patients, especially older adults with severe injury or sepsis managed in intensive care, inflammation and immunosuppression persist together with ongoing catabolism. This state has been described as **persistent inflammation, immunosuppression and catabolism syndrome (PICS)**, and such patients have prolonged stays, recurrent infections, profound muscle wasting and poor long-term outcomes.

The traditional "two-hit" model holds that a first insult (the injury or operation) primes the immune system, so that a second insult (an infection, a further operation or a transfusion) provokes an exaggerated response and multiple organ dysfunction. This is the physiological basis of damage control surgery: in a critically injured, physiologically exhausted patient, the definitive operation is deliberately deferred to avoid a large second hit.`
        }
      ]
    },
    {
      title: 'Metabolic Changes: Carbohydrate, Protein and Fat',
      content: `The net effect of the hormonal and cytokine changes is to mobilise fuel and building blocks from the body's own stores, chiefly skeletal muscle and adipose tissue, and deliver them to the liver, the wound and the immune system. Understanding this flow of substrates explains stress hyperglycaemia, muscle wasting and the nutritional requirements of injured patients.`,
      subsections: [
        {
          title: 'Carbohydrate Metabolism and Stress Hyperglycaemia',
          content: `Liver glycogen stores are small (roughly 75–100 g in an adult) and are largely exhausted within about 24 hours of fasting and injury. Thereafter glucose comes from **gluconeogenesis** in the liver and, to a lesser extent, the kidney, using amino acids (especially alanine and glutamine from muscle), lactate (via the Cori cycle) and glycerol (from fat).

At the same time, peripheral tissues become resistant to insulin: insulin-stimulated glucose uptake in muscle and fat is reduced, partly through cortisol, catecholamines, growth hormone and TNF-α interfering with insulin signalling and the translocation of the GLUT4 transporter. Insulin fails to suppress hepatic glucose output. The combination of increased production and reduced peripheral uptake causes **stress hyperglycaemia**, which is seen even in people without diabetes and is more marked in those with diabetes.

Glucose is preferentially directed to tissues that take it up independently of insulin: the brain, red cells, renal medulla, immune cells and the wound. The wound itself is a major glucose consumer and lactate producer. Post-operative insulin resistance after major abdominal surgery can persist for two to three weeks, and its degree is related to the magnitude of surgery and to the length of preoperative fasting.

Hyperglycaemia is harmful: it impairs neutrophil function, increases wound and other infections, causes osmotic diuresis and fluid loss, and is associated with worse outcomes after surgery, trauma and stroke. However, very tight glycaemic control in critically ill patients increases severe hypoglycaemia and, in the NICE-SUGAR trial, increased mortality compared with a moderate target.`
        },
        {
          title: 'Protein Metabolism and Nitrogen Balance',
          content: `In health, whole body protein synthesis and breakdown are balanced. After injury both increase, but breakdown increases more, so the patient loses protein. Skeletal muscle is the main source: amino acids, particularly the branched-chain amino acids, glutamine and alanine, are released and travel to the liver (for gluconeogenesis and acute phase protein synthesis), the gut (glutamine is a major fuel for enterocytes), immune cells and the wound.

The lost nitrogen appears in the urine, mainly as urea. Daily urinary nitrogen excretion can rise from a normal of roughly 10–15 g to 20 g or more after major trauma and sepsis, and higher still after major burns. Each gram of nitrogen corresponds to about 6.25 g of protein, which is roughly 30 g of wet lean tissue. A patient losing 20 g of nitrogen a day is therefore losing over half a kilogram of muscle a day. Muscle loss is accelerated by immobility, and it cannot be fully prevented by feeding during the catabolic phase: nutrition reduces the deficit but does not abolish it. This is why rehabilitation and mobilisation are as important as calories.

Nitrogen balance is estimated as:

Nitrogen balance (g/day) = protein intake (g/day) ÷ 6.25 − (24-hour urinary urea nitrogen in g + 4)

The figure of 4 g approximates non-urinary losses through the stool and skin plus urinary non-urea nitrogen. The formula becomes unreliable when there are large wound, fistula or burn losses, or renal failure.`
        },
        {
          title: 'Fat Metabolism',
          content: `Adipose tissue is the largest energy store, holding enough energy for several weeks in a normal adult. Catecholamines, glucagon, cortisol and growth hormone stimulate hormone-sensitive lipase, so triglycerides are broken down to free fatty acids and glycerol. Free fatty acids become the main fuel of most tissues after injury, and glycerol is used for gluconeogenesis.

In contrast with simple starvation, ketone body production is relatively suppressed after injury because insulin levels remain relatively high. The brain therefore cannot switch to ketones as efficiently, and continues to demand glucose that must be made from protein. This failure of "ketoadaptation" is the key reason why injured patients lose muscle much faster than people who are simply starved.`
        },
        {
          title: 'Starvation Versus Injury',
          content: `Comparing simple starvation with the response to injury is a favourite examination question.

| Feature | Simple starvation | Injury and sepsis |
| --- | --- | --- |
| Resting energy expenditure | Falls (adaptive) | Rises (hypermetabolism) |
| Insulin | Low | Normal or high with resistance |
| Catabolic hormones | Little change | Markedly increased |
| Blood glucose | Low normal | Raised |
| Ketone production | Marked; brain adapts to ketones | Limited; brain keeps using glucose |
| Main fuel | Fat | Mixed; fat with large protein contribution |
| Muscle protein breakdown | Falls after the first days (protein sparing) | Remains high |
| Urinary nitrogen loss | Falls to about 3–5 g/day | Rises, often above 15–20 g/day |
| Response to feeding | Rapid reversal of catabolism | Catabolism reduced but not abolished |
| Acute phase response | Absent | Present |

The practical message is that the injured patient cannot protect his muscle by adapting to starvation, so prolonged fasting after surgery or trauma is particularly damaging.`
        }
      ]
    },
    {
      title: 'Water, Electrolytes and Acid–Base After Surgery',
      content: `The changes in water and electrolyte handling after injury are predictable, and much iatrogenic harm in surgical wards arises from ignoring them. The patient retains salt and water, loses potassium, and has a reduced ability to excrete a water or sodium load. At the same time, capillaries become leaky and fluid moves into the interstitial space.`,
      subsections: [
        {
          title: 'Sodium and Water Retention',
          content: `Vasopressin causes retention of free water, and aldosterone causes retention of sodium. The urine output after surgery is therefore often low (around 0.5 mL/kg/h or a little less) even in a patient who is adequately filled, and the urine sodium is low. This physiological oliguria does not by itself indicate hypovolaemia, and treating it reflexly with repeated fluid boluses produces oedema, weight gain and dilutional hyponatraemia.

The kidney's ability to excrete an excess sodium load is reduced for several days, so a patient given several litres of 0.9% saline after surgery retains much of it. Lobo and colleagues showed in 2002 that restricting salt and water after elective colonic resection, compared with a standard liberal regimen, led to earlier return of gut function and shorter hospital stay.

Hyponatraemia after surgery usually reflects water excess rather than sodium deficit. It is most dangerous in children and in premenopausal women, in whom acute hyponatraemic encephalopathy can occur at sodium levels that adults tolerate. For this reason hypotonic solutions such as 5% dextrose and 0.18% saline in 4% dextrose should not be used as routine maintenance fluid after surgery in children, and are used with great care in adults.`
        },
        {
          title: 'Potassium and Acid–Base Changes',
          content: `Potassium is released from damaged and catabolised cells and from cells during acidosis, and aldosterone increases its urinary excretion. In the first day or two, urinary potassium loss is high. Hyperkalaemia can occur with extensive tissue destruction (crush injury, reperfusion of an ischaemic limb, rhabdomyolysis, massive transfusion) or renal failure. Later, hypokalaemia is common, especially with gastrointestinal losses (nasogastric aspirates, vomiting, diarrhoea, fistulae) and during refeeding, and it contributes to ileus and arrhythmias. Potassium supplementation is generally withheld on the day of surgery unless the plasma level is low, then given as maintenance (about 1 mmol/kg/day) once urine output is established.

The aldosterone effect and nasogastric loss of acid tend to produce metabolic alkalosis. Hypoperfusion produces lactic acidosis. Large volumes of 0.9% saline, which contains 154 mmol/L of chloride, produce hyperchloraemic metabolic acidosis, which may worsen renal blood flow. In the SMART trial (2018) of over 15,000 critically ill adults, balanced crystalloids resulted in a small reduction in the composite of death, new renal replacement therapy or persistent renal dysfunction compared with saline.`
        },
        {
          title: 'The Third Space and the Glycocalyx',
          content: `Traditional teaching described a "third space": fluid sequestered in injured tissue and the bowel wall, functionally lost from the circulation, which was replaced with generous crystalloid. This concept was used to justify large intraoperative volumes and is now considered exaggerated.

Current thinking emphasises the **endothelial glycocalyx**, a gel layer lining the endothelium that is central to the barrier function of capillaries. Inflammation, ischaemia–reperfusion, surgical trauma and rapid volume overload (which releases atrial natriuretic peptide) damage it. When the glycocalyx is injured, fluid and protein leak into the interstitium, and further crystalloid given to "fill the third space" leaks out too, producing tissue oedema, impaired anastomotic and wound healing, gut wall oedema and prolonged ileus, and pulmonary oedema.

Around the second to fourth day after uncomplicated surgery the stimulus wanes, vasopressin and aldosterone levels fall, and the retained fluid returns to the circulation and is excreted: the **post-operative diuresis**. Intravenous fluids should be reduced as oral intake and this diuresis begin. A patient who does not show this turning point, or whose positive balance keeps growing, should be assessed for a complication.`
        },
        {
          title: 'Composition of Common Crystalloids',
          content: `| Fluid | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | Buffer | Notes |
| --- | --- | --- | --- | --- | --- |
| Plasma (for comparison) | 135–145 | 3.5–5.0 | 95–105 | Bicarbonate 22–26 | Reference values |
| 0.9% sodium chloride | 154 | 0 | 154 | None | High chloride; hyperchloraemic acidosis with large volumes |
| Hartmann's (compound sodium lactate) | 131 | 5 | 111 | Lactate 29 | Balanced; widely available in Nigeria |
| Plasma-Lyte 148 | 140 | 5 | 98 | Acetate and gluconate | Balanced; costly in many settings |
| 5% dextrose | 0 | 0 | 0 | None | Free water after glucose is metabolised; not for resuscitation |
| 0.18% saline in 4% dextrose | 31 | 0 | 31 | None | Hypotonic once glucose is used; hyponatraemia risk |
| 0.45% saline in 5% dextrose | 77 | 0 | 77 | None | Hypotonic in vivo; use with care |

Remember that dextrose solutions behave as free water once the glucose is metabolised, and that glucose-containing solutions are maintenance fluids, never resuscitation fluids.`
        }
      ]
    },
    {
      title: 'Effects on Organ Systems',
      content: `The stress response touches every organ system. Recognising its expected effects helps to distinguish the normal post-operative course from a developing complication.

| System | Expected effects | Clinical consequences |
| --- | --- | --- |
| Cardiovascular | Tachycardia, increased contractility and oxygen demand; later hyperdynamic circulation | Myocardial ischaemia and infarction in patients with coronary disease; atrial fibrillation |
| Respiratory | Increased oxygen consumption and CO2 production, raised minute ventilation; pain limits deep breathing and coughing | Atelectasis, hypoxaemia, pneumonia; ARDS after severe insults |
| Renal | Sodium and water retention, reduced free water clearance; reduced renal blood flow with hypovolaemia | Oliguria, oedema, hyponatraemia; acute kidney injury if hypoperfused or exposed to nephrotoxins |
| Gastrointestinal | Reduced splanchnic flow, impaired motility, mucosal barrier dysfunction | Ileus, stress ulceration, possible bacterial translocation, anorexia |
| Haematological | Raised fibrinogen, factor VIII and platelets; reduced fibrinolysis; neutrophilia, lymphopenia; anaemia of inflammation | Venous thromboembolism; delayed haemoglobin recovery |
| Immune | SIRS followed by relative immunosuppression | Wound infection, pneumonia, urinary and line infections |
| Musculoskeletal | Muscle proteolysis, made worse by immobility | Weakness, falls, impaired cough, prolonged rehabilitation |
| Central nervous | Fatigue, low mood, sleep disturbance; delirium in vulnerable patients | Post-operative delirium, especially in older adults |
| Wound | Inflammatory phase of healing; competes with other tissues for substrates | Delayed healing in malnutrition, hyperglycaemia or ongoing sepsis |
| Thermoregulation | Raised hypothalamic set point in the flow phase | Low-grade fever in the first 48 hours is common and usually non-infective |`,
      subsections: [
        {
          title: 'Hypercoagulability and Thromboembolism',
          content: `After injury the blood moves towards a prothrombotic state. Fibrinogen, factor VIII and von Willebrand factor rise as acute phase reactants; platelets increase in number and reactivity; plasminogen activator inhibitor 1 increases so fibrinolysis is suppressed (the post-operative "fibrinolytic shutdown"); and antithrombin may fall. Combined with venous stasis from immobility and endothelial damage, this completes Virchow's triad and explains the high risk of deep vein thrombosis and pulmonary embolism after major surgery, pelvic and lower limb fractures, burns and malignancy.

Every surgical patient should have a documented venous thromboembolism risk assessment, and mechanical and, where appropriate, pharmacological prophylaxis, together with early mobilisation and avoidance of dehydration. In the opposite direction, severe trauma with shock can cause an early acute traumatic coagulopathy driven by hypoperfusion and activation of protein C, so the same patient may be coagulopathic in the first hours and prothrombotic a few days later.`
        },
        {
          title: 'Gut Function and Ileus',
          content: `Post-operative ileus results from sympathetic inhibition of gut motility, local inflammation in the bowel wall after handling, opioids, electrolyte disturbance (especially hypokalaemia) and bowel wall oedema from fluid overload. Physiological ileus after abdominal surgery typically resolves in a few days, with the small bowel recovering first and the colon last.

Measures that shorten ileus include minimally invasive surgery, gentle handling of bowel, avoiding fluid overload, opioid-sparing analgesia (including epidural analgesia for open surgery), correction of potassium and magnesium, early oral intake and mobilisation, and avoiding routine nasogastric tubes. Prolonged ileus beyond the expected time should prompt a search for a cause: intra-abdominal sepsis, anastomotic leak, mechanical obstruction or electrolyte disorder.`
        },
        {
          title: 'Fever After Surgery',
          content: `A temperature up to about 38.5 °C in the first 48 hours after surgery is common and is usually caused by cytokines (IL-1, IL-6, TNF-α) released from the operative wound rather than by infection. Atelectasis is often blamed but the evidence that it causes fever is weak. Fever after the third day is more likely to indicate a complication. A useful sequence to consider is the timing of the main causes.

| Typical timing | Likely causes to consider |
| --- | --- |
| First 48 hours | Cytokine response to surgery, transfusion reaction, aspiration, early necrotising infection (rare but deadly), malignant hyperthermia intraoperatively |
| Third to fifth day | Pneumonia, urinary tract infection, line infection |
| Fifth to tenth day | Wound infection, anastomotic leak, intra-abdominal or pelvic collection |
| From about the fifth day onwards | Deep vein thrombosis and pulmonary embolism, drug fever, Clostridioides difficile colitis |

In the tropics, also remember malaria, which is common after surgery in endemic areas (possibly because of the relative immunosuppression of surgery, or transmission by transfusion), and typhoid in patients from endemic areas. These timings are a guide, not a rule.`
        },
        {
          title: 'Wound Healing and the Stress Response',
          content: `The wound is a metabolically active organ with first call on glucose, amino acids, oxygen and micronutrients. A proportionate stress response supports it: the inflammatory phase of healing depends on the same neutrophils, macrophages and cytokines that drive the systemic response, and the amino acids released from muscle supply collagen synthesis. An excessive or prolonged response works against it.

| Factor linked to the stress response | Effect on the wound | Practical counter-measure |
| --- | --- | --- |
| Protein–energy malnutrition and catabolism | Reduced fibroblast activity and collagen synthesis; weaker scar | Screen, feed early, meet protein targets |
| Hyperglycaemia | Impaired neutrophil function, more infection, poor collagen deposition | Moderate glycaemic control |
| Exogenous or endogenous glucocorticoids | Suppressed inflammation, fewer macrophages, delayed epithelialisation and contraction | Use the lowest effective dose; vitamin A is traditionally used to counter steroid effects, on limited evidence |
| Vasoconstriction, hypovolaemia and hypothermia | Low tissue oxygen tension; more wound infection | Adequate filling, warmth, analgesia, oxygen where hypoxaemic |
| Oedema from fluid overload | Poor perfusion of skin edges, flap and anastomotic compromise | Avoid salt and water excess |
| Deficiency of vitamin C, zinc or other micronutrients | Defective collagen cross-linking and epithelialisation | Correct identified or likely deficiencies |
| Immobility | Pressure injuries over sacrum and heels | Turning, pressure-relieving surfaces, early mobilisation |

For the plastic and reconstructive surgeon this matters in everyday decisions: timing of elective reconstruction until the catabolic phase has settled and nutrition is restored, early excision and closure of burns, and recognising that a wound which fails to heal is often a sign of an uncorrected systemic problem rather than a local one.`
        }
      ]
    },
    {
      title: 'Assessment, Monitoring and Investigations',
      content: `There is no single test that measures "the stress response". Instead, the surgeon assesses its effects and watches for signs that the response is excessive or that a complication is driving it. Monitoring is clinical first, supported by targeted investigations.`,
      subsections: [
        {
          title: 'Clinical Monitoring',
          content: `A structured daily review of the post-operative or injured patient should include:

- Vital signs and their trend: heart rate, blood pressure, respiratory rate, oxygen saturation, temperature and conscious level, ideally recorded on an early warning score chart
- Fluid balance: input and output charts, including drains, nasogastric aspirates and stoma output, cumulative balance and, where possible, daily weight
- Urine output, interpreted in the context of the expected antidiuresis rather than in isolation
- Signs of fluid overload: peripheral and sacral oedema, raised jugular venous pressure, basal crackles, rising oxygen requirement
- Signs of hypovolaemia: tachycardia, cool peripheries, prolonged capillary refill, falling urine output, postural hypotension
- Pain scores and the effectiveness of analgesia
- Gut function: nausea, abdominal distension, passage of flatus and stool, tolerance of oral intake
- Wound inspection and drain contents
- Mobility and nutrition: how much the patient is actually eating, not what has been prescribed`
        },
        {
          title: 'Laboratory Investigations and Interpretation',
          content: `| Investigation | Expected change after uncomplicated surgery | When to worry |
| --- | --- | --- |
| Serum sodium | May fall slightly from water retention | Below 130 mmol/L, or a rapid fall; symptoms of confusion or seizures |
| Serum potassium | Often normal or slightly low after the first day | Hyperkalaemia with tissue necrosis or renal injury; hypokalaemia with ileus or losses |
| Urea and creatinine | Urea may rise slightly with catabolism | Creatinine rise of 26.5 µmol/L in 48 hours or more (KDIGO AKI) |
| Blood glucose | Raised, especially in diabetes | Persistent values above 10 mmol/L, or any hypoglycaemia |
| CRP | Rises, peaks around the second to third day, then falls | Persistent rise or second rise after the third day |
| White cell count | Neutrophilia, relative lymphopenia | Rising after the third day, or very low counts |
| Albumin | Falls by redistribution and reduced synthesis | Very low values signal severe illness, not just malnutrition |
| Lactate | Normal if perfusion adequate | Above 2 mmol/L suggests hypoperfusion, sepsis or ischaemic bowel |
| Magnesium and phosphate | Often fall | Marked falls during refeeding |
| Urinary sodium | Low (often below 20 mmol/L) | Interpret with diuretics and renal function |
| 24-hour urinary urea | Increased | Used to estimate nitrogen balance |

A falling CRP on the third or fourth day after major abdominal surgery is reassuring. Several studies have suggested that a high CRP on the third post-operative day after colorectal surgery should prompt a search for anastomotic leak, but the thresholds differ between studies and the test should support, not replace, clinical judgement.`
        },
        {
          title: 'Measuring Energy Expenditure',
          content: `**Indirect calorimetry** measures oxygen consumption and carbon dioxide production and calculates energy expenditure with the Weir equation. It is the reference method for estimating requirements in critically ill patients (recommended by ESPEN where available) but is rarely available in Nigerian hospitals.

In practice, predictive equations are used. The Harris–Benedict equation estimates basal energy expenditure from weight, height, age and sex, to which a stress factor is traditionally added. A simpler and widely used approach is weight-based: about 25–30 kcal/kg/day for most surgical and trauma patients, with lower targets in the first days of critical illness and in patients at risk of refeeding syndrome. Predictive equations are inaccurate in obesity, oedema, burns and extremes of age, so the plan should be reviewed regularly against the patient's progress.`
        }
      ]
    },
    {
      title: 'Perioperative Fluid and Electrolyte Management',
      content: `Fluid prescribing is the most common way in which surgeons act on their knowledge of the stress response. The principles are summarised in the British consensus guidelines on intravenous fluid therapy for adult surgical patients (GIFTASUP) and the NICE guideline on intravenous fluid therapy in adults in hospital (CG174). The NICE guideline uses "5 Rs": resuscitation, routine maintenance, replacement, redistribution and reassessment.`,
      subsections: [
        {
          title: 'A Stepwise Approach to Prescribing',
          content: `1. Assess the patient: history of losses, clinical examination for hypovolaemia or overload, fluid balance charts, weight and recent laboratory results.
2. Decide whether the patient needs resuscitation. If there are signs of hypovolaemia, give a bolus of balanced crystalloid or 0.9% saline (NICE suggests 500 mL over less than 15 minutes in adults) and reassess; in haemorrhage, give blood products early and control the bleeding.
3. If the patient can drink, stop or reduce intravenous fluid; oral intake is the best maintenance fluid.
4. If routine maintenance is needed, prescribe about 25–30 mL/kg/day of water, about 1 mmol/kg/day each of sodium, potassium and chloride, and 50–100 g/day of glucose to limit starvation ketosis. Use lower volumes (for example 20–25 mL/kg/day) in older, frail, malnourished or renal and cardiac patients.
5. Add replacement for ongoing losses (nasogastric aspirates, fistulae, drains, diarrhoea, burns), matching the composition of the fluid lost as closely as possible.
6. Consider redistribution: oedema with intravascular depletion in sepsis, hypoalbuminaemia or liver disease needs expert input rather than more crystalloid.
7. Reassess at least daily, with electrolytes, and stop intravenous fluid as soon as it is no longer needed.`
        },
        {
          title: 'Intraoperative and Early Post-operative Fluids',
          content: `The aim during surgery is to maintain normovolaemia while avoiding salt and water overload. For most elective surgery this means a modest maintenance infusion of balanced crystalloid with replacement of measured blood loss, avoiding the large "third space" volumes once given routinely. In high-risk patients and major surgery, goal-directed fluid therapy (using stroke volume or cardiac output monitoring to guide boluses) is recommended by some guidelines, although the benefit is smaller when the rest of the ERAS pathway is in place.

The RELIEF trial (2018) compared a restrictive regimen, designed to achieve roughly zero fluid balance, with a moderately liberal regimen in about 3,000 patients having major abdominal surgery. The restrictive regimen did not improve disability-free survival and was associated with more acute kidney injury. The current message is therefore to avoid both extremes: neither the large "third space" volumes of the past nor aggressive restriction, but a moderately liberal, individualised approach that avoids both overload and hypovolaemia (the RELIEF authors suggested a modest positive balance of about 1–2 litres by the end of surgery).

After surgery, the physiological antidiuresis means that a urine output somewhat below 0.5 mL/kg/h in an otherwise well patient does not automatically demand a bolus. Look at the whole patient: heart rate, perfusion, lactate, the trend of urine output and the cumulative balance.`
        },
        {
          title: 'Replacing Gastrointestinal Losses',
          content: `Losses from different parts of the gut differ in composition, and replacement should match them.

| Source | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | HCO3 (mmol/L) | Suggested replacement |
| --- | --- | --- | --- | --- | --- |
| Gastric aspirate | 20–80 | 5–20 | 100–150 | 0 | 0.9% saline with added potassium |
| Small bowel and ileostomy | 100–140 | 5–15 | 90–130 | 20–40 | 0.9% saline or Hartmann's with potassium |
| Biliary | 145 | 5 | 100 | 35 | Hartmann's |
| Pancreatic | 125–140 | 5 | 30–80 | 70–115 | Hartmann's; consider bicarbonate |
| Diarrhoea | 30–140 | 30–70 | 20–80 | 20–80 | Hartmann's with potassium |

The values are approximate and vary widely; measuring the electrolytes in large losses, and the plasma electrolytes daily, is more reliable than any table. Vomiting and nasogastric loss cause hypochloraemic, hypokalaemic metabolic alkalosis (classically in gastric outlet obstruction), which is corrected with 0.9% saline and potassium chloride.`
        }
      ]
    },
    {
      title: 'Nutritional Support in the Stressed Patient',
      content: `Nutrition cannot abolish the catabolic response, but it reduces the loss of lean tissue, supports immunity and wound healing, and shortens recovery. Malnutrition is common in surgical patients, and is often worse in low-resource settings because of late presentation, chronic infection, poverty and long periods of illness before surgery. Malnourished patients have higher rates of infection, wound dehiscence, anastomotic leak and death.`,
      subsections: [
        {
          title: 'Screening and Assessment',
          content: `Every surgical patient should be screened for malnutrition on admission. Validated tools include the Malnutrition Universal Screening Tool (MUST), which combines body mass index, unintentional weight loss and the effect of acute disease, and the Nutritional Risk Screening 2002 (NRS-2002), which adds disease severity. The Global Leadership Initiative on Malnutrition (GLIM) criteria of 2019 define malnutrition by a phenotypic criterion (weight loss, low BMI or reduced muscle mass) plus an aetiological criterion (reduced intake or absorption, or inflammation).

Useful bedside features include unintentional weight loss of more than 10% in 6 months, BMI below 18.5 kg/m², muscle wasting at the temples and shoulders, reduced grip strength, and reduced intake for more than a week. Mid-upper arm circumference is valuable when the patient cannot be weighed. Serum albumin alone is not a reliable nutritional marker in acute illness.

ESPEN identifies patients at severe nutritional risk before surgery as those with any of: weight loss above 10–15% within 6 months, BMI below 18.5 kg/m², a Subjective Global Assessment grade C or NRS-2002 score above 5, or serum albumin below 30 g/L in the absence of liver or renal dysfunction. Such patients benefit from 7–14 days of nutritional support before major elective surgery, even if this means delaying the operation.`
        },
        {
          title: 'Energy and Protein Requirements',
          content: `| Component | Typical adult requirement | Comments |
| --- | --- | --- |
| Energy | 25–30 kcal/kg/day | Lower in the first days of critical illness and in refeeding risk; higher in burns |
| Protein | 1.2–1.5 g/kg/day; up to 2 g/kg/day in burns and major trauma | ESPEN ICU guidance suggests about 1.3 g/kg/day delivered progressively |
| Water | 25–30 mL/kg/day | Adjust for losses, fever, renal and cardiac function |
| Sodium and potassium | About 1 mmol/kg/day each | Adjust to plasma levels and losses |
| Glucose | Not more than about 4–5 mg/kg/min in parenteral nutrition | Higher rates cause hyperglycaemia, fatty liver and excess CO2 |
| Micronutrients | Thiamine, zinc, vitamin C, vitamin A, selenium | Needs increase with wounds and burns; supplement deficiencies |

In critically ill patients, ESPEN recommends avoiding overfeeding in the first days: start below the full target (hypocaloric, not exceeding about 70% of estimated expenditure) and progress over 3–7 days. Overfeeding causes hyperglycaemia, fatty liver, excess carbon dioxide production that hinders ventilator weaning, and refeeding problems.`
        },
        {
          title: 'Route of Feeding',
          content: `The principle is: **if the gut works, use it**. Enteral nutrition maintains gut mucosal integrity, is cheaper and safer than parenteral nutrition, and is associated with fewer infectious complications.

- Oral intake should resume as early as possible after most operations, including after colorectal anastomoses, as part of ERAS; early feeding does not increase anastomotic leak
- Oral nutritional supplements are used when the patient cannot meet requirements from food alone
- Nasogastric tube feeding is used when swallowing is unsafe or intake inadequate; post-pyloric (nasojejunal) feeding when there is gastroparesis or high aspiration risk
- Surgical feeding gastrostomy or jejunostomy should be considered at laparotomy in patients expected to need prolonged feeding, such as after major upper gastrointestinal resections or severe trauma
- Parenteral nutrition is reserved for patients with an inadequate or non-functioning gut (for example high-output fistula, short bowel, prolonged ileus or obstruction), ideally through a dedicated central or peripherally inserted central catheter with strict asepsis

Enteral feeding is contraindicated in uncontrolled shock, intestinal obstruction, intestinal ischaemia and high-output proximal fistula. It is usually started within 24–48 hours of admission in critically ill patients once the circulation is stable.`
        },
        {
          title: 'Refeeding Syndrome',
          content: `Refeeding syndrome is a potentially fatal shift of fluid and electrolytes when a malnourished patient starts to be fed. During starvation, intracellular phosphate, potassium and magnesium are depleted even when plasma levels are normal. Feeding, especially with carbohydrate, stimulates insulin release, which drives these ions and glucose into cells, causing abrupt **hypophosphataemia** (the hallmark), hypokalaemia and hypomagnesaemia, together with sodium and water retention and thiamine deficiency. Consequences include arrhythmias, heart failure, respiratory muscle weakness, seizures, rhabdomyolysis, Wernicke's encephalopathy and death.

The NICE guideline on nutrition support in adults (CG32) identifies high-risk patients, for example those with BMI below 16 kg/m², unintentional weight loss above 15% in 3–6 months, little or no intake for more than 10 days, or low potassium, phosphate or magnesium before feeding. Alcohol misuse and certain drugs (insulin, diuretics, antacids, chemotherapy) also increase risk.

Prevention in high-risk patients, following NICE:

- Start nutrition at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases such as BMI below 14 kg/m²) and increase slowly over 4–7 days to full requirements
- Give thiamine (NICE suggests oral 200–300 mg daily, or intravenous vitamin B complex) before and during the first 10 days of feeding
- Provide potassium, phosphate and magnesium supplements unless plasma levels are high, and monitor them daily in the first days
- Restore circulating volume carefully and monitor fluid balance and cardiac status`
        },
        {
          title: 'Immunonutrition and Specific Nutrients',
          content: `Several nutrients have been studied for their ability to modify the immune and metabolic response. Immune-enhancing formulas containing arginine, omega-3 fatty acids and nucleotides have been recommended by ESPEN for malnourished patients undergoing major cancer surgery, though the evidence is not uniform. Glutamine, once thought to be conditionally essential in critical illness, did not help and was associated with increased mortality in high doses in the REDOXS trial in critically ill patients with multiple organ failure, and routine supplementation is no longer recommended in that group. The 2019 ESPEN intensive care guideline still suggested enteral glutamine for major burns and trauma, but the large RE-ENERGIZE trial (2022) of enteral glutamine in severe burns showed no benefit, so its role even there is now doubtful.

Growth hormone is a cautionary tale. In a large randomised trial published by Takala and colleagues in 1999, high-dose growth hormone given to critically ill adults to reverse catabolism roughly doubled mortality. The lesson is that the stress response is complex, and blocking or reversing a single component can do harm.`
        }
      ]
    },
    {
      title: 'Modulating the Stress Response: ERAS',
      content: `Enhanced Recovery After Surgery is a multimodal, evidence-based perioperative pathway that aims to reduce the surgical stress response, maintain organ function and speed recovery. It grew from the work of Kehlet in Denmark in the 1990s and is now coordinated internationally by the ERAS Society, with guidelines for colorectal, gynaecological, urological, orthopaedic, hepatobiliary, breast and reconstructive surgery and others. No single element is decisive; the benefit comes from combining many small gains and from high compliance with the whole pathway.`,
      subsections: [
        {
          title: 'Core ERAS Elements and Their Rationale',
          content: `| Phase | Element | How it reduces the stress response or its effects |
| --- | --- | --- |
| Before admission | Counselling and education | Reduces anxiety and sets expectations for early feeding and mobilisation |
| Before admission | Optimise anaemia, diabetes, nutrition; stop smoking and alcohol | Improves reserve and reduces complications |
| Before admission | Prehabilitation (exercise, nutrition) | Increases physiological reserve before the insult |
| Preoperative | Avoid prolonged fasting: clear fluids up to 2 hours, solids up to 6 hours | Reduces dehydration, thirst and insulin resistance |
| Preoperative | Carbohydrate loading drink the evening before and 2 hours before surgery | Reduces post-operative insulin resistance and protein loss |
| Preoperative | Avoid routine long-acting sedative premedication | Faster return of alertness and mobilisation |
| Preoperative | VTE and antimicrobial prophylaxis | Prevents thrombosis and surgical site infection |
| Intraoperative | Regional anaesthesia or analgesia where suitable | Blocks afferent signals; reduces opioid use and ileus |
| Intraoperative | Minimally invasive surgery where feasible | Less tissue trauma, smaller cytokine response |
| Intraoperative | Normothermia | Avoids shivering, catecholamine surge, coagulopathy and wound infection |
| Intraoperative | Balanced, goal-directed fluids; avoid salt and water overload | Avoids oedema, ileus and hyponatraemia |
| Intraoperative | Avoid routine drains and nasogastric tubes | Earlier mobilisation and feeding; less discomfort |
| Post-operative | Multimodal opioid-sparing analgesia | Less ileus, nausea and sedation |
| Post-operative | Prevention of nausea and vomiting | Allows early feeding |
| Post-operative | Early oral feeding | Limits catabolism and insulin resistance |
| Post-operative | Early mobilisation on the day of surgery | Limits muscle loss, insulin resistance, VTE and chest complications |
| Post-operative | Early removal of urinary catheter and intravenous lines | Reduces infection and encourages mobility |
| Post-operative | Glycaemic control | Reduces infection |
| Throughout | Audit of compliance and outcomes | Sustains quality |`
        },
        {
          title: 'Evidence and Outcomes',
          content: `Meta-analyses of randomised trials in colorectal surgery have shown that ERAS pathways shorten hospital stay and reduce overall complication rates without increasing readmissions or mortality. Higher compliance with ERAS elements is associated with better outcomes. The ERAS Society colorectal guideline (Gustafsson and colleagues, 2019) gives graded recommendations for each element.

ERAS principles have been adopted in a number of Nigerian and other African centres, particularly for caesarean section, colorectal and general surgery. Many elements cost nothing: shorter fasting, early feeding, early mobilisation, avoidance of unnecessary drains and tubes, and sensible fluid prescribing. Others, such as carbohydrate drinks, forced-air warming and goal-directed monitoring, may need local adaptation (for example a home-prepared or locally available clear carbohydrate drink where approved by the anaesthetist, warmed blankets, and warmed fluids from a water bath).`
        },
        {
          title: 'Glycaemic Control in Practice',
          content: `Post-operative and critical illness hyperglycaemia should be monitored and treated. Moderate targets are now favoured: most guidelines recommend keeping blood glucose roughly between 6 and 10 mmol/L in surgical inpatients (the American Diabetes Association uses 7.8–10 mmol/L, that is 140–180 mg/dL, for most hospitalised patients). The NICE-SUGAR trial (2009) showed that intensive control targeting 4.5–6.0 mmol/L in critically ill adults increased mortality and severe hypoglycaemia compared with a target of 10 mmol/L or less.

People with diabetes need a perioperative plan: they should be first on the list where possible, have their glucose checked frequently, have oral hypoglycaemics and insulin adjusted according to local or national guidance (in the UK, the Centre for Perioperative Care guideline), and receive a variable-rate intravenous insulin infusion with glucose-containing fluid if they will miss more than one meal or have poor control. Sodium–glucose co-transporter 2 inhibitors should be stopped before surgery because of the risk of euglycaemic ketoacidosis; guidance differs on how early (UK guidance omits them on the day before and the day of surgery, while United States regulators advise stopping at least three days before).`
        },
        {
          title: 'Perioperative Steroid Cover',
          content: `Patients taking long-term glucocorticoids (generally the equivalent of prednisolone 5 mg/day or more for over a month), or with known adrenal insufficiency, may be unable to mount a cortisol response and are at risk of an adrenal crisis. The 2020 guideline from the Association of Anaesthetists and endocrine societies (Woodcock and colleagues) recommends continuing the usual dose and giving supplementary hydrocortisone for surgery.

For major surgery, a typical regimen is hydrocortisone 100 mg intravenously at induction, followed by 200 mg over 24 hours as a continuous infusion (or 50 mg intravenously or intramuscularly every 6 hours), continued while the patient is nil by mouth or unwell, then doubling the usual oral dose for about 48 hours (longer after very major surgery) before returning to it. Regimens for minor procedures are smaller. Local protocols differ, and an endocrinologist should be involved for complex cases. Unexplained hypotension in a steroid-treated patient after surgery should be treated as adrenal crisis with hydrocortisone and fluids while other causes are sought.`
        }
      ]
    },
    {
      title: 'When the Response Becomes Pathological',
      content: `The stress response is useful when it is proportionate and brief. It becomes pathological when it is excessive, prolonged, or deficient. The surgeon's job is to recognise these states early and remove their drivers.

| Pathological state | Mechanism | Recognition | Management principles |
| --- | --- | --- | --- |
| Multiple organ dysfunction syndrome | Uncontrolled inflammation, hypoperfusion, second hits | Progressive failure of two or more organs; rising SOFA score | Source control, organ support, avoid further hits |
| Persistent catabolism (PICS) | Ongoing inflammation and immunosuppression | Weeks of ICU stay, wasting, recurrent infections | Nutrition, mobilisation, infection control, rehabilitation |
| Adrenal insufficiency | Suppressed or diseased adrenal axis | Refractory hypotension, hyponatraemia, hyperkalaemia, hypoglycaemia | Hydrocortisone, fluids, glucose |
| Severe stress hyperglycaemia | Insulin resistance, steroids, parenteral nutrition, sepsis | Glucose persistently above 10 mmol/L; hyperosmolar states | Insulin infusion, treat cause, moderate targets |
| Dilutional hyponatraemia | Non-osmotic ADH plus hypotonic fluids | Confusion, headache, seizures; low sodium | Stop hypotonic fluids, restrict water, hypertonic saline if severe |
| Fluid overload | Antidiuresis plus liberal fluids | Oedema, weight gain, crackles, hypoxaemia, prolonged ileus | Stop fluids, diuretics when appropriate |
| Refeeding syndrome | Insulin-driven intracellular shift | Low phosphate, potassium and magnesium after feeding starts | Slow feeding, thiamine, replace electrolytes |
| Wound failure | Catabolism, malnutrition, hyperglycaemia, infection | Dehiscence, non-healing wounds, pressure injuries | Nutrition, glucose control, debridement, offloading |`,
      subsections: [
        {
          title: 'Multiple Organ Dysfunction Syndrome',
          content: `MODS is the development of potentially reversible dysfunction in two or more organ systems in an acutely ill patient, such that homeostasis cannot be maintained without intervention. It may be primary (directly caused by the insult, such as lung contusion) or secondary (the result of the host's systemic response, often after a delay). Organ dysfunction is graded with scores such as the Sequential Organ Failure Assessment (SOFA), which assesses respiratory, coagulation, liver, cardiovascular, central nervous and renal function.

The mortality of MODS rises with the number of failing organs. There is no specific treatment; management is to control the source (drain pus, remove dead tissue, divert leaking bowel), resuscitate, give appropriate antibiotics, provide organ support, prevent complications, feed and mobilise. Prevention, through rapid resuscitation, early source control and damage control strategies, is far more effective than treatment.`
        },
        {
          title: 'Acute Hyponatraemia After Surgery',
          content: `Acute post-operative hyponatraemia is a preventable cause of death and brain injury. It typically follows infusion of hypotonic fluids in the presence of non-osmotic ADH secretion. Symptoms include headache, nausea, vomiting, confusion, seizures and coma; severe symptoms indicate cerebral oedema and are a medical emergency.

European guidance (Spasovski and colleagues, 2014) recommends for severe symptomatic hyponatraemia an immediate intravenous infusion of 150 mL of 3% hypertonic saline over 20 minutes, repeated as needed with serum sodium checks, aiming for a rise of about 5 mmol/L in the first hour, and limiting the total rise to 10 mmol/L in the first 24 hours. In chronic hyponatraemia, overly rapid correction risks osmotic demyelination. Prevention is better: use isotonic fluids for maintenance after surgery, measure sodium regularly, and take headache or vomiting in a post-operative patient on intravenous fluids seriously.`
        }
      ]
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `The response differs in children, older adults and pregnant women, and its management must be adapted to local resources. In Nigeria and much of West Africa, road traffic crashes, burns, typhoid intestinal perforation, obstetric complications and late-presenting malignancy are common reasons for major surgery, and many patients arrive late, dehydrated, septic and already malnourished.`,
      subsections: [
        {
          title: 'Children',
          content: `Infants and children have higher metabolic rates per kilogram, smaller glycogen and fat stores, a larger body surface area relative to weight and less protein reserve than adults. They become hypoglycaemic and hypothermic more easily and lose lean tissue faster during illness. Neonates have limited ability to concentrate or dilute urine and to excrete a sodium load.

Maintenance fluid volumes are traditionally calculated by the Holliday–Segar method: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg, and 20 mL/kg/day for each kilogram above 20 kg (the "4-2-1" rule in mL/kg/h). Post-operative children have high ADH levels and are at particular risk of hyponatraemic encephalopathy, so NICE guideline NG29 recommends isotonic crystalloids containing sodium 131–154 mmol/L (with glucose as needed) for routine maintenance, and restricting volume to 50–80% of the calculated maintenance in children at risk of water retention, including after surgery. In severely malnourished children, fluid and feeding must follow specific protocols (such as the WHO guidance on severe acute malnutrition) because they are at high risk of heart failure and refeeding syndrome. In the FEAST trial in African children with severe febrile illness, fluid boluses increased mortality, a reminder that more fluid is not always better in children who are not hypovolaemic from losses.`
        },
        {
          title: 'Older Adults',
          content: `Older patients have less physiological reserve in every organ, a smaller muscle mass (sarcopenia) and frequently multiple comorbidities and medications. They may not mount a fever or leucocytosis in response to infection, and a complication may present only as confusion, falls or reduced mobility. They are vulnerable to delirium, which is itself associated with increased mortality and loss of independence.

Practical priorities include assessment of frailty and cognition before surgery, avoiding prolonged fasting and dehydration, careful fluid prescribing at the lower end of maintenance ranges, opioid-sparing analgesia, early mobilisation, nutritional supplements, review of medications (including anticoagulants, antihypertensives, diuretics and steroids), and attention to hearing, vision, sleep and orientation to reduce delirium.`
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy is itself a physiologically altered state: plasma volume increases by up to about 40–50%, cardiac output rises, systemic vascular resistance falls, there is a physiological dilutional anaemia, respiratory alkalosis with reduced PaCO2, a hypercoagulable state, and insulin resistance in later pregnancy. A pregnant woman can lose a large volume of blood before her vital signs change, and fetal distress may be the first sign of maternal hypovolaemia because uterine blood flow is sacrificed early.

After trauma or surgery in pregnancy, resuscitate the mother first (the best treatment for the fetus), use left lateral uterine displacement after about 20 weeks to relieve aortocaval compression, give oxygen, avoid hypotension, provide VTE prophylaxis, and involve obstetricians early. Rhesus-negative women with abdominal trauma need anti-D consideration. Glucocorticoids may be given for fetal lung maturity when preterm delivery is likely, which will worsen maternal hyperglycaemia.`
        },
        {
          title: 'Applying the Principles With Limited Resources',
          content: `Most of the measures that blunt the harmful effects of the stress response are cheap. In a busy Nigerian teaching or district hospital, the following deliver much of the benefit:

- Resuscitate early and control bleeding and contamination quickly; delay to theatre for typhoid perforation, strangulated hernia or necrotising infection is the main driver of severe and prolonged catabolism
- Debride dead tissue and drain pus early, and use damage control principles in physiologically exhausted patients
- Prescribe fluids thoughtfully: use Hartmann's solution or 0.9% saline for resuscitation and replacement, avoid routine hypotonic dextrose–saline infusions, and stop drips as soon as patients can drink
- Measure electrolytes in all patients receiving intravenous fluids for more than a day or with large losses; where laboratory access is limited, prioritise sodium and potassium
- Avoid unnecessary fasting: allow clear fluids up to 2 hours before anaesthesia and feed early after surgery, including after many bowel operations
- Use locally available, affordable enteral feeds when patients cannot eat enough: blended family food through a nasogastric tube, milk-based feeds and locally prepared high-energy mixtures, with input from a dietitian where available
- Keep patients warm in theatre and recovery with blankets, warmed fluids and a warm room
- Use regional anaesthesia (spinal, nerve blocks, wound infiltration) and simple multimodal analgesia (paracetamol, non-steroidal anti-inflammatory drugs where safe, and opioids)
- Mobilise patients early with the help of family members and nurses, and give VTE prophylaxis to high-risk patients
- Screen for and correct anaemia, diabetes, HIV-related problems and malnutrition before elective surgery

Sickle cell disease is common in Nigeria and alters the response: dehydration, hypoxaemia, hypothermia, acidosis and pain can precipitate vaso-occlusive crises after surgery, so these patients need careful hydration, oxygen, warmth, analgesia and haematology input. Undiagnosed diabetes is increasingly common, so checking glucose in all major surgical patients is worthwhile.`
        },
        {
          title: 'Prognosis and Recovery',
          content: `After uncomplicated elective surgery, the stress response resolves within days, and most patients regain their preoperative function within weeks. After major trauma, burns or prolonged critical illness, recovery of lean mass and function can take months to years, and many patients never fully regain their previous level of activity. Muscle weakness, fatigue, psychological symptoms and cognitive impairment after intensive care are now recognised together as the post-intensive care syndrome.

Factors that predict poorer recovery include advanced age, frailty, pre-existing malnutrition, severity of the initial injury, sepsis, organ failure and prolonged immobility. Follow-up with attention to nutrition, physiotherapy and return to work is part of surgical care, not an optional extra.`
        }
      ]
    }
  ],
  keyPoints: [
    "The metabolic response to injury is a coordinated neuroendocrine, inflammatory and metabolic reaction whose magnitude is proportional to the severity of the insult",
    "It is triggered by afferent nerve signals from the wound, hypovolaemia, pain, cytokines and DAMPs or PAMPs, and is sustained by infection, dead tissue, hypothermia and starvation",
    "Cuthbertson's ebb phase (first 24–48 hours) is hypometabolic with priority on resuscitation; the flow phase is hypermetabolic and catabolic, followed by a slow anabolic recovery",
    "Catecholamines, cortisol, glucagon, growth hormone, vasopressin and aldosterone rise; insulin action, IGF-1, T3 and sex steroids fall or become ineffective",
    "Stress hyperglycaemia results from increased gluconeogenesis and peripheral insulin resistance; moderate glycaemic targets (about 6–10 mmol/L) are safer than tight control",
    "Skeletal muscle is broken down to supply amino acids; 1 g of urinary nitrogen represents about 6.25 g of protein and roughly 30 g of lean tissue",
    "Unlike simple starvation, injury raises energy expenditure and prevents ketoadaptation, so the injured patient loses muscle rapidly and feeding reduces but does not abolish catabolism",
    "ADH and aldosterone cause post-operative oliguria, sodium and water retention and potassium loss; physiological oliguria is not always hypovolaemia",
    "Hypotonic maintenance fluids after surgery cause dangerous hyponatraemia, especially in children and young women; use isotonic, preferably balanced, crystalloids",
    "IL-6 drives the acute phase response; CRP peaks around the second to third day and a persistent or second rise suggests a complication",
    "Albumin falls after injury because of redistribution and reduced synthesis; it is a marker of illness severity, not of acute nutritional status",
    "ERAS combines regional anaesthesia, minimally invasive surgery, normothermia, short fasting, carbohydrate loading, balanced fluids, early feeding and early mobilisation to reduce the stress response",
    "Patients on long-term steroids need perioperative hydrocortisone cover to prevent adrenal crisis",
    "Malnourished patients must be screened and fed cautiously, with thiamine and electrolyte replacement, to avoid refeeding syndrome"
  ],
  examTips: [
    "Draw a simple table of the hormones that rise and fall after injury, with one clinical consequence each; examiners reward organised answers",
    "When asked to describe the ebb and flow phases, give timing, metabolic rate, cardiac output, temperature, glucose, insulin and nitrogen balance for each, and the clinical priority",
    "Always contrast starvation with injury in terms of energy expenditure, insulin, ketoadaptation and nitrogen loss; this is a classic short note",
    "Know the nitrogen balance formula and the conversion factors (6.25 g protein and about 30 g lean tissue per gram of nitrogen) and be ready to do a calculation",
    "Link physiology to practice in every answer: ADH and aldosterone explain oliguria and why saline overload and hypotonic fluids are harmful",
    "Be able to list ERAS elements by phase (before, during and after surgery) and state how each reduces the stress response",
    "Quote landmark trials accurately but briefly: NICE-SUGAR for glycaemic control, Takala for growth hormone, Herndon for propranolol in burns, Lobo for fluid restriction, SMART for balanced crystalloids"
  ],
  clinicalPearls: [
    "A post-operative urine output a little below 0.5 mL/kg/h in a warm, well-perfused patient with normal heart rate is usually ADH-driven antidiuresis; look at the whole patient before giving another bolus",
    "A low-grade fever in the first 48 hours after surgery is usually cytokine-mediated; fever after the third day deserves a search for a complication",
    "A CRP that has not started to fall by the third or fourth day after a bowel anastomosis should make you think of a leak or collection before the patient looks unwell",
    "Headache, nausea or confusion in a post-operative patient on dextrose–saline is hyponatraemia until proven otherwise; check the sodium immediately",
    "Unexplained hypotension after surgery in a patient on long-term steroids, or recently stopped steroids, is adrenal crisis until proven otherwise; give hydrocortisone",
    "In a wasted patient who has eaten little for over a week, start feeding slowly and give thiamine first; the first sign of trouble is often a falling phosphate",
    "The quickest way to reduce a patient's catabolism is to remove its cause: drain the pus, excise the burn, debride the dead tissue and control the leak",
    "Weigh patients daily when you can; a rising weight in the first post-operative days is retained salt and water, not nutrition"
  ],
  commonMistakes: [
    "Treating physiological post-operative oliguria with repeated fluid boluses, causing oedema, ileus and hyponatraemia",
    "Prescribing hypotonic dextrose–saline as routine maintenance after surgery, especially in children, without checking electrolytes",
    "Using serum albumin as a measure of nutritional status in an acutely injured or septic patient, or giving albumin infusions to correct malnutrition",
    "Assuming all fever in the first 48 hours is infection and starting antibiotics, or assuming all later fever is just the stress response",
    "Keeping patients nil by mouth for prolonged periods before and after surgery, worsening insulin resistance and catabolism",
    "Aiming for very tight glucose control in critically ill patients, causing hypoglycaemia",
    "Forgetting steroid cover for patients on long-term corticosteroids",
    "Starting full feeding in severely malnourished patients without thiamine and electrolyte replacement, precipitating refeeding syndrome",
    "Adding potassium to fluids on the day of surgery without checking plasma levels and urine output in a patient with tissue destruction or renal injury"
  ],
  references: [
    "O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the metabolic response to injury.",
    "Moore FD. Metabolic Care of the Surgical Patient. Philadelphia: WB Saunders; 1959.",
    "Desborough JP. The stress response to trauma and surgery. Br J Anaesth. 2000;85(1):109–117.",
    "Cuthbertson DP. Post-shock metabolic response. Lancet. 1942;239(6189):433–437.",
    "Kehlet H. Multimodal approach to control postoperative pathophysiology and rehabilitation. Br J Anaesth. 1997;78(5):606–617.",
    "Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World J Surg. 2019;43(3):659–695.",
    "National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). London: NICE; 2013, updated 2017.",
    "National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital (NG29). London: NICE; 2015, updated 2020.",
    "National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32). London: NICE; 2006, updated 2017.",
    "Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48–79.",
    "Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650.",
    "NICE-SUGAR Study Investigators. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283–1297.",
    "Takala J, Ruokonen E, Webster NR, et al. Increased mortality associated with growth hormone treatment in critically ill adults. N Engl J Med. 1999;341(11):785–792.",
    "Herndon DN, Hart DW, Wolf SE, Chinkes DL, Wolfe RR. Reversal of catabolism by beta-blockade after severe burns. N Engl J Med. 2001;345(17):1223–1229.",
    "Lobo DN, Bostock KA, Neal KR, Perkins AC, Rowlands BJ, Allison SP. Effect of salt and water balance on recovery of gastrointestinal function after elective colonic resection: a randomised controlled trial. Lancet. 2002;359(9320):1812–1818.",
    "Semler MW, Self WH, Wanderer JP, et al. Balanced crystalloids versus saline in critically ill adults (SMART). N Engl J Med. 2018;378(9):829–839.",
    "Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery (RELIEF). N Engl J Med. 2018;378(24):2263–2274.",
    "Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia. 2020;75(5):654–663.",
    "Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.",
    "Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1–G47.",
    "Heyland D, Muscedere J, Wischmeyer PE, et al. A randomized trial of glutamine and antioxidants in critically ill patients (REDOXS). N Engl J Med. 2013;368(16):1489–1497.",
    "Heyland DK, Wibbenmeyer L, Pollack JA, et al. A randomized trial of enteral glutamine for treatment of burn injuries (RE-ENERGIZE). N Engl J Med. 2022;387(11):1001–1010.",
    "Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe febrile illness (FEAST). N Engl J Med. 2011;364(26):2483–2495.",
    "POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371(9627):1839–1847.",
    "Powell-Tuck J, Gosling P, Lobo DN, et al. British Consensus Guidelines on Intravenous Fluid Therapy for Adult Surgical Patients (GIFTASUP). 2008, updated 2011."
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 35-year-old man is brought to the emergency department 30 minutes after a motorcycle crash with an open tibial fracture and brisk bleeding. He is cold, pale and tachycardic. Which set of findings best describes the metabolic phase he is in?',
      options: [
        'Raised metabolic rate, high cardiac output, fever and strongly negative nitrogen balance',
        'Reduced metabolic rate, low cardiac output, tendency to hypothermia and suppressed insulin',
        'Reduced metabolic rate, high insulin sensitivity and positive nitrogen balance',
        'Normal metabolic rate, normal insulin and marked ketosis',
        'Raised metabolic rate with return of appetite and diuresis of retained fluid'
      ],
      correctAnswer: 1,
      explanation: 'In the first hours after injury the patient is in Cuthbertson\'s ebb phase: hypovolaemia, low cardiac output, reduced oxygen consumption and metabolic rate, a tendency to hypothermia and catecholamine-mediated suppression of insulin with hyperglycaemia from glycogenolysis. A raised metabolic rate with fever and negative nitrogen balance describes the later catabolic flow phase. Return of appetite and diuresis mark Moore\'s turning point. Positive nitrogen balance occurs only in the anabolic recovery phase, and marked ketosis is a feature of simple starvation.'
    },
    {
      id: 'q2',
      question: 'A 60-year-old woman had a sigmoid colectomy yesterday. She is warm and alert, pulse 84/min, blood pressure 132/78 mmHg, capillary refill under 2 seconds and lactate 1.1 mmol/L. Urine output has been 0.4 mL/kg/h for 6 hours, and her urinary sodium is 12 mmol/L. What is the most appropriate next step?',
      options: [
        'Give a 1,000 mL bolus of 0.9% saline over 30 minutes',
        'Give intravenous furosemide 40 mg',
        'Change maintenance fluid to 5% dextrose at 150 mL/h',
        'Continue current maintenance fluid and reassess clinically and with electrolytes',
        'Insert a central venous catheter to measure the central venous pressure'
      ],
      correctAnswer: 3,
      explanation: 'She shows no signs of hypovolaemia: normal heart rate, blood pressure, perfusion and lactate. Mild oliguria with a low urinary sodium on the first post-operative day is the expected effect of ADH and aldosterone. The right action is to continue sensible maintenance and reassess. A large saline bolus adds salt and water she cannot excrete, causing oedema and ileus. Furosemide is inappropriate without overload. Increasing 5% dextrose risks hyponatraemia, and a central line is invasive and unnecessary in a well-perfused patient.'
    },
    {
      id: 'q3',
      question: 'A 28-year-old woman is given 3 litres of 0.18% saline in 4% dextrose in the 24 hours after laparoscopic appendicectomy. The next morning she complains of headache and vomits, then has a generalised seizure. Which mechanism best explains her condition?',
      options: [
        'Non-osmotic vasopressin release causing retention of free water from hypotonic fluid',
        'Aldosterone-driven sodium loss in the urine',
        'Cerebral salt wasting from raised intracranial pressure',
        'Hyperglycaemia from the dextrose causing a hyperosmolar state',
        'Hypokalaemia from aldosterone causing cerebral irritability'
      ],
      correctAnswer: 0,
      explanation: 'After surgery, pain, nausea, opioids and stress cause vasopressin release that is not controlled by plasma osmolality. Once the dextrose is metabolised, 0.18% saline in 4% dextrose behaves largely as free water, which is retained, causing acute dilutional hyponatraemia and cerebral oedema; premenopausal women are especially vulnerable. Aldosterone retains rather than loses sodium. Cerebral salt wasting needs a primary brain injury. The glucose load is too small to cause a hyperosmolar state, and hypokalaemia causes weakness and arrhythmias rather than seizures.'
    },
    {
      id: 'q4',
      question: 'A 45-year-old man has been in intensive care for 7 days with peritonitis. His 24-hour urinary urea nitrogen is 18 g and he received 75 g of protein through a nasogastric tube in the same period. What is his approximate nitrogen balance?',
      options: [
        '+6 g/day',
        '−6 g/day',
        '−18 g/day',
        '−22 g/day',
        '−10 g/day'
      ],
      correctAnswer: 4,
      explanation: 'Nitrogen intake is protein divided by 6.25: 75 ÷ 6.25 = 12 g. Nitrogen output is urinary urea nitrogen plus about 4 g for faecal, skin and non-urea losses: 18 + 4 = 22 g. Balance is 12 − 22 = −10 g/day. A figure of −6 g ignores the 4 g of non-urinary losses, −18 g ignores intake entirely, and −22 g is output alone. A positive balance would be expected only in the anabolic phase, not during ongoing sepsis.'
    },
    {
      id: 'q5',
      question: 'Which feature most clearly distinguishes the metabolic response to major injury from the response to simple starvation of the same duration?',
      options: [
        'Use of fat as a major fuel',
        'Breakdown of liver glycogen in the first day',
        'Persistently raised energy expenditure with limited ketoadaptation and continued high protein breakdown',
        'Fall in plasma insulin concentration',
        'Use of glycerol as a substrate for gluconeogenesis'
      ],
      correctAnswer: 2,
      explanation: 'In simple starvation, energy expenditure falls, insulin falls, ketones rise and the brain adapts to use them, so muscle protein is spared and urinary nitrogen falls. After injury, catabolic hormones and cytokines raise energy expenditure, relatively preserved insulin limits ketogenesis, and the brain keeps demanding glucose from protein, so muscle breakdown stays high. Fat oxidation, glycogenolysis in the first day and glycerol use in gluconeogenesis occur in both states. A fall in insulin is characteristic of starvation, not injury.'
    },
    {
      id: 'q6',
      question: 'A 52-year-old man underwent an uncomplicated open right hemicolectomy. His CRP was 45 mg/L on day one, 160 mg/L on day two and 110 mg/L on day three, and he is eating and mobile. Which statement best interprets these results?',
      options: [
        'The pattern is consistent with the normal acute phase response, driven mainly by IL-6, and is reassuring',
        'The rise on the second day indicates an anastomotic leak and needs urgent CT',
        'The values indicate bacterial infection and antibiotics should be started',
        'CRP is produced by macrophages at the wound and reflects wound infection',
        'CRP is a negative acute phase protein and its fall indicates liver failure'
      ],
      correctAnswer: 0,
      explanation: 'CRP is a positive acute phase protein made by the liver in response to IL-6. After major surgery it typically rises to a peak around the second or third day and then falls if recovery is uncomplicated, which is the pattern here in a patient who is eating and mobile. A peak on the second day is not evidence of leak or infection; concern arises when CRP keeps rising or rises again after the third day. CRP is hepatic, not made by wound macrophages, and albumin, not CRP, is a negative acute phase protein.'
    },
    {
      id: 'q7',
      question: 'A 70-year-old woman with rheumatoid arthritis has taken prednisolone 10 mg daily for 3 years. She omitted her morning dose and received no perioperative steroid cover for an elective total knee replacement under spinal anaesthesia. Six hours after surgery, with the spinal block fully regressed, she is drowsy and hypotensive (78/40 mmHg) despite 1.5 litres of crystalloid; blood loss was modest. Her sodium is 129 mmol/L and potassium 5.6 mmol/L. What is the most appropriate immediate treatment?',
      options: [
        'Intravenous noradrenaline infusion',
        'Transfusion of 2 units of packed red cells',
        'Intravenous hydrocortisone 100 mg and further fluids',
        'Intravenous fludrocortisone',
        'Oral prednisolone 20 mg'
      ],
      correctAnswer: 2,
      explanation: 'Long-term prednisolone suppresses the HPA axis, so she cannot mount the cortisol response surgery demands. Refractory hypotension with hyponatraemia and hyperkalaemia suggests acute adrenal insufficiency. Treatment is immediate intravenous hydrocortisone 100 mg with fluids, and glucose if hypoglycaemic. Noradrenaline may support pressure but does not correct the deficiency, and vasopressors work poorly without cortisol. Blood loss was modest, so transfusion is not indicated. Fludrocortisone is not given intravenously, and oral prednisolone is too slow and unreliable in a collapsing patient.'
    },
    {
      id: 'q8',
      question: 'An anaesthetist wants to choose the technique that most effectively reduces the cortisol and hyperglycaemic response to an elective total hip replacement in a fit 60-year-old. Which technique is most effective?',
      options: [
        'Total intravenous anaesthesia with propofol',
        'Inhalational anaesthesia with sevoflurane',
        'Induction with etomidate',
        'Preoperative oral benzodiazepine premedication',
        'Central neuraxial (spinal or epidural) block covering the surgical dermatomes'
      ],
      correctAnswer: 4,
      explanation: 'The endocrine and metabolic response to lower abdominal and lower limb surgery is driven largely by afferent neural signals from the wound. A neuraxial block covering the relevant dermatomes interrupts these signals and largely abolishes the cortisol and glucose response. Propofol and sevoflurane general anaesthesia have little effect on the response once surgery begins. Etomidate suppresses cortisol by inhibiting adrenal enzymes, which is a harmful side effect, not modulation. Benzodiazepine premedication may reduce anxiety but does not block the surgical stimulus.'
    },
    {
      id: 'q9',
      question: 'A 40-year-old man with a 45% total body surface area flame burn is in the burns unit on the fifth day after injury. Which intervention has been shown in a randomised trial to reduce resting energy expenditure and muscle protein catabolism after severe burns?',
      options: [
        'High-dose recombinant growth hormone',
        'Propranolol to reduce heart rate',
        'Intravenous glutamine at high dose',
        'Delaying excision of the burn wound for three weeks',
        'Nursing the patient in a cool room to reduce fever'
      ],
      correctAnswer: 1,
      explanation: 'Herndon and colleagues showed that propranolol, titrated to reduce heart rate, decreased resting energy expenditure and muscle protein breakdown in severely burned children by blunting the catecholamine drive. High-dose growth hormone increased mortality in critically ill adults in the Takala trial. High-dose glutamine was associated with harm in critically ill patients with organ failure. Delaying excision prolongs the inflammatory stimulus, and a cool environment increases the energy cost of heat loss, so burn patients are kept warm.'
    },
    {
      id: 'q10',
      question: 'A 55-year-old man in intensive care after a laparotomy for perforated duodenal ulcer has blood glucose readings of 11–13 mmol/L. He is not known to have diabetes. Which glycaemic strategy is most appropriate?',
      options: [
        'No treatment, because stress hyperglycaemia is protective',
        'Insulin infusion targeting 4.5–6.0 mmol/L',
        'Oral metformin via the nasogastric tube',
        'Insulin infusion targeting a moderate range of roughly 6–10 mmol/L',
        'Stop all enteral feeding until glucose normalises'
      ],
      correctAnswer: 3,
      explanation: 'Sustained hyperglycaemia above 10 mmol/L impairs neutrophil function and increases infection, so it should be treated. The NICE-SUGAR trial showed that intensive control targeting 4.5–6.0 mmol/L increased mortality and severe hypoglycaemia compared with a moderate target, so a range of roughly 6–10 mmol/L (or 7.8–10 mmol/L in American guidance) is preferred. Ignoring hyperglycaemia above this range is not safe. Metformin is avoided in unstable critically ill patients because of lactic acidosis risk, and stopping feeding worsens catabolism.'
    },
    {
      id: 'q11',
      question: 'A 38-year-old woman with a gastric outlet obstruction from a chronic duodenal ulcer has vomited for 10 days. Which biochemical pattern is most likely?',
      options: [
        'Hyperchloraemic metabolic acidosis with hyperkalaemia',
        'Normal anion gap acidosis with hypokalaemia',
        'Raised anion gap metabolic acidosis with high lactate',
        'Hypochloraemic, hypokalaemic metabolic alkalosis with paradoxical aciduria',
        'Respiratory alkalosis with hypernatraemia'
      ],
      correctAnswer: 3,
      explanation: 'Vomiting gastric contents loses hydrogen and chloride ions, causing hypochloraemic metabolic alkalosis. Volume depletion stimulates aldosterone, which reabsorbs sodium in exchange for potassium and, as potassium becomes depleted, hydrogen ions, producing hypokalaemia and a paradoxically acid urine. Treatment is 0.9% saline with potassium chloride. Hyperchloraemic acidosis follows large saline infusions or diarrhoea, not vomiting. Lactic acidosis implies hypoperfusion, which is a late feature. Respiratory alkalosis with hypernatraemia does not fit gastric loss.'
    },
    {
      id: 'q12',
      question: 'A 30-year-old woman, BMI 15 kg/m², has eaten almost nothing for 3 weeks because of a malignant oesophageal stricture. Nasogastric feeding is to start. Which plan best prevents refeeding syndrome?',
      options: [
        'Start at about 10 kcal/kg/day or less, give thiamine before feeding, and replace potassium, phosphate and magnesium with daily monitoring',
        'Start full feeding at 30 kcal/kg/day to reverse malnutrition quickly',
        'Give intravenous 50% dextrose first to restore glycogen stores',
        'Delay all feeding until her albumin rises above 35 g/L',
        'Start parenteral nutrition at full target because the enteral route causes refeeding'
      ],
      correctAnswer: 0,
      explanation: 'She is at high risk (very low BMI, minimal intake for over 10 days). NICE recommends starting at no more than 10 kcal/kg/day, increasing slowly over 4–7 days, giving thiamine before and during early feeding, and supplementing and monitoring potassium, phosphate and magnesium. Full feeding or concentrated dextrose triggers the insulin surge that drives these ions into cells. Albumin is an inflammatory marker and should not delay feeding. Refeeding occurs with any route, and parenteral feeding is no safer.'
    },
    {
      id: 'q13',
      question: 'A 24-year-old man had a laparotomy for typhoid ileal perforation 2 days ago. His temperature is 38.2 °C, pulse 98/min, and the wound looks clean. He is passing flatus and his chest is clear. What is the most likely cause of the fever?',
      options: [
        'Anastomotic or repair leak',
        'Deep vein thrombosis',
        'Wound infection',
        'Urinary tract infection',
        'Cytokine-mediated response to tissue injury and the underlying illness'
      ],
      correctAnswer: 4,
      explanation: 'A low-grade fever in the first 48 hours after surgery is usually caused by IL-1, IL-6 and TNF-α released in response to tissue injury and, here, the ongoing resolution of peritonitis. He is otherwise improving, with a clean wound, passing flatus and a clear chest. Leaks and collections typically declare themselves around the fifth to tenth day, wound infection usually after the fifth day, and venous thromboembolism later in the first week or beyond. Urinary infection is possible but less likely without symptoms, especially this early.'
    },
    {
      id: 'q14',
      question: 'A house officer prescribes 0.9% saline 1 litre 6-hourly for 4 days to a 65-year-old man after open abdominal surgery. Which consequence is most likely?',
      options: [
        'Hypernatraemic dehydration',
        'Hypokalaemic metabolic alkalosis',
        'Hyperchloraemic metabolic acidosis, oedema and delayed return of gut function',
        'Dilutional hyponatraemia with cerebral oedema',
        'Hypoglycaemia from lack of glucose'
      ],
      correctAnswer: 2,
      explanation: 'Four litres a day of 0.9% saline delivers over 600 mmol of sodium and chloride daily to a patient whose kidneys are retaining sodium under aldosterone. The chloride load causes hyperchloraemic acidosis, and the salt and water excess causes weight gain, oedema, gut wall oedema and prolonged ileus, as Lobo and colleagues showed. Saline does not cause hyponatraemia; hypotonic fluids do. Hypernatraemia is possible but less typical than overload. Alkalosis would need gastric losses, and stress hyperglycaemia makes hypoglycaemia unlikely.'
    },
    {
      id: 'q15',
      question: 'A 58-year-old woman had an uncomplicated cholecystectomy 5 days ago. Her serum albumin has fallen from 39 g/L before surgery to 28 g/L. She is eating normally. What is the main reason for the fall?',
      options: [
        'Acute protein malnutrition from the brief perioperative fast',
        'Increased capillary leak and reduced hepatic synthesis as part of the acute phase response',
        'Loss of albumin into the bile drain',
        'Nephrotic-range proteinuria caused by anaesthesia',
        'Haemodilution from blood transfusion'
      ],
      correctAnswer: 1,
      explanation: 'Albumin is a negative acute phase protein. After injury, cytokines increase capillary permeability so albumin redistributes into the interstitium, and the liver reduces albumin synthesis in favour of acute phase proteins. These effects explain a fall within days. Albumin has a half-life of about 20 days, so a short fast cannot lower it this quickly, and it is not a reliable nutritional marker in acute illness. Drain losses are small after cholecystectomy, anaesthesia does not cause nephrotic syndrome, and nothing suggests she was transfused.'
    },
    {
      id: 'q16',
      question: 'A 3-year-old child weighing 14 kg is nil by mouth after laparotomy for intussusception. Using the Holliday–Segar method, what is the calculated daily maintenance fluid volume before any post-operative restriction?',
      options: [
        '700 mL',
        '1,000 mL',
        '1,400 mL',
        '1,500 mL',
        '1,200 mL'
      ],
      correctAnswer: 4,
      explanation: 'The Holliday–Segar method gives 100 mL/kg/day for the first 10 kg (1,000 mL) and 50 mL/kg/day for the next 10 kg, here 4 kg (200 mL), totalling 1,200 mL/day. 1,000 mL counts only the first 10 kg; 1,400 mL uses 100 mL/kg for all 14 kg; 700 mL uses 50 mL/kg throughout. After surgery, NICE NG29 advises considering restriction to 50–80% of this volume because of ADH-driven water retention, using an isotonic crystalloid with glucose as needed.'
    },
    {
      id: 'q17',
      question: 'Which hormonal change is characteristic of the flow phase after major trauma?',
      options: [
        'Increased IGF-1 with enhanced anabolic activity',
        'Raised glucagon and cortisol with peripheral insulin resistance',
        'Raised T3 with increased thyroid-driven thermogenesis',
        'Reduced vasopressin with a water diuresis',
        'Raised testosterone promoting muscle protein synthesis'
      ],
      correctAnswer: 1,
      explanation: 'In the catabolic flow phase, cortisol, glucagon and catecholamines remain raised and insulin levels may be normal or high, but tissues are resistant to its action, producing hyperglycaemia and proteolysis. IGF-1 falls despite raised growth hormone, reflecting growth hormone resistance. T3 falls in the sick euthyroid state, with a rise in reverse T3, so increased metabolic rate is not thyroid-driven. Vasopressin is raised, causing water retention, and testosterone falls after injury, contributing to the loss of anabolic drive.'
    },
    {
      id: 'q18',
      question: 'A 68-year-old man is scheduled for elective open anterior resection at a Nigerian teaching hospital with limited monitoring. Which preoperative measure from ERAS pathways most directly reduces post-operative insulin resistance?',
      options: [
        'Allowing clear fluids up to 2 hours before anaesthesia with a clear carbohydrate drink',
        'Fasting from midnight with intravenous 0.9% saline overnight',
        'Routine mechanical bowel preparation alone',
        'A long-acting benzodiazepine premedication',
        'Routine insertion of a nasogastric tube before induction'
      ],
      correctAnswer: 0,
      explanation: 'Prolonged fasting increases post-operative insulin resistance, and preoperative carbohydrate loading (a clear carbohydrate drink the evening before and up to 2 hours before anaesthesia) has been shown to reduce it and limit protein loss; it is cheap and can be adapted locally. Fasting from midnight with saline does the opposite and adds salt. Mechanical bowel preparation alone dehydrates the patient. Long-acting premedication delays mobilisation, and routine nasogastric tubes delay feeding and increase chest complications.'
    },
    {
      id: 'q19',
      question: 'A 62-year-old woman is on the fourth day after an open total abdominal hysterectomy. She has become breathless, with a pulse of 112/min and oxygen saturation of 90% on air. Her chest is clear and her left calf is swollen. Which feature of the stress response contributes most directly to this complication?',
      options: [
        'Increased fibrinolysis from raised tissue plasminogen activator',
        'Reduced platelet count from consumption',
        'Fall in fibrinogen as a negative acute phase protein',
        'Raised fibrinogen and factor VIII with suppressed fibrinolysis',
        'Increased antithrombin production by the liver'
      ],
      correctAnswer: 3,
      explanation: 'The likely diagnosis is pulmonary embolism from a deep vein thrombosis. After surgery, fibrinogen and factor VIII rise as acute phase reactants, platelets increase, and plasminogen activator inhibitor 1 increases, causing fibrinolytic shutdown. With stasis and endothelial injury this completes Virchow\'s triad. Fibrinolysis is reduced, not increased. Fibrinogen is a positive, not negative, acute phase protein. Platelet counts usually rise after surgery, and antithrombin tends to fall rather than rise, further favouring thrombosis.'
    },
    {
      id: 'q20',
      question: 'A 26-year-old man has a crushed lower limb after being trapped under a lorry for 6 hours. After extrication and reperfusion, which electrolyte disturbance poses the most immediate threat to life?',
      options: [
        'Hyponatraemia from vasopressin release',
        'Hypokalaemia from aldosterone action',
        'Hyperkalaemia from release of intracellular potassium from damaged muscle',
        'Hypercalcaemia from bone injury',
        'Hypophosphataemia from refeeding'
      ],
      correctAnswer: 2,
      explanation: 'Crushed and reperfused muscle releases large amounts of potassium, myoglobin, phosphate and acids. Hyperkalaemia can cause fatal arrhythmias within minutes of release, and acute kidney injury from myoglobin worsens it. Management includes cardiac monitoring, calcium, insulin with glucose, aggressive fluids and sometimes dialysis. Aldosterone-driven hypokalaemia occurs later in uncomplicated surgery. Hyponatraemia is a slower problem. Calcium usually falls, not rises, in rhabdomyolysis, and refeeding hypophosphataemia occurs only when a malnourished patient begins feeding.'
    },
    {
      id: 'q21',
      question: 'A 72-year-old man is in intensive care on the twenty-first day after a polytrauma laparotomy. He has had three hospital-acquired infections, profound muscle wasting, a persistently raised CRP and lymphopenia. Which description best fits his state?',
      options: [
        'Ebb phase with persistent hypovolaemia',
        'The anabolic phase of Moore',
        'Persistent inflammation, immunosuppression and catabolism syndrome',
        'Simple starvation with ketoadaptation',
        'Uncomplicated systemic inflammatory response'
      ],
      correctAnswer: 2,
      explanation: 'Weeks of intensive care with recurrent infections, ongoing inflammation (raised CRP), immunosuppression (lymphopenia) and severe muscle wasting in an older patient describe the persistent inflammation, immunosuppression and catabolism syndrome. The ebb phase occupies the first 24–48 hours. Moore\'s anabolic phase implies recovery with positive nitrogen balance. Simple starvation lacks the inflammatory and immunosuppressive features and spares protein. An uncomplicated SIRS response settles within days and does not involve repeated secondary infections.'
    },
    {
      id: 'q22',
      question: 'A 50-year-old woman is malnourished after weeks of a high-output proximal jejunal fistula following laparotomy for abdominal trauma. Oral intake leaks almost entirely through the fistula. Which nutritional route is most appropriate now?',
      options: [
        'Oral nutritional supplements only',
        'Nasogastric enteral feeding at full rate',
        'A feeding gastrostomy placed endoscopically',
        'Intravenous 5% dextrose infusions',
        'Parenteral nutrition through a dedicated central or PICC line'
      ],
      correctAnswer: 4,
      explanation: 'Enteral feeding is preferred whenever the gut works, but a high-output proximal fistula means feed delivered into the stomach or proximal bowel is lost before it can be absorbed, worsening losses. Parenteral nutrition through a dedicated line with strict asepsis is indicated, while managing the fistula and skin and replacing losses. Oral supplements and nasogastric or gastrostomy feeding would pour out through the fistula. Distal feeding through the fistula or a distal limb may help later. Dextrose provides inadequate energy and no protein.'
    },
    {
      id: 'q23',
      question: 'In the early response to sterile tissue injury such as a closed femoral fracture, what is the main mechanism by which immune cells detect damage and release cytokines?',
      options: [
        'Recognition of damage-associated molecular patterns such as mitochondrial DNA and HMGB1 by toll-like receptors',
        'Recognition of bacterial endotoxin from the gut by circulating antibodies',
        'Direct stimulation of macrophages by cortisol',
        'Release of cytokines from red blood cells in the haematoma',
        'Activation of B lymphocytes by complement fragments'
      ],
      correctAnswer: 0,
      explanation: 'Damaged cells release damage-associated molecular patterns, including mitochondrial DNA, HMGB1, heat shock proteins and ATP, which are recognised by pattern recognition receptors such as toll-like receptors on innate immune cells. This explains why sterile injury produces a systemic response resembling infection. Endotoxin translocation may contribute in shock but is not the primary mechanism, and antibodies are not the sensing system. Cortisol is anti-inflammatory. Red cells do not release cytokines, and B lymphocytes are not the first responders.'
    },
    {
      id: 'q24',
      question: 'A 34-year-old woman at 30 weeks of gestation is brought in after a road traffic crash. Her pulse is 96/min and blood pressure 110/70 mmHg, but cardiotocography shows fetal distress. What is the most appropriate initial interpretation and action?',
      options: [
        'Her vital signs are normal, so the fetal distress has an obstetric cause unrelated to the injury',
        'She may be significantly hypovolaemic despite near-normal vital signs; resuscitate her with left uterine displacement',
        'Deliver the baby immediately by caesarean section before maternal assessment',
        'Restrict fluids because pregnancy increases plasma volume',
        'Give a vasopressor to raise maternal blood pressure before fluids'
      ],
      correctAnswer: 1,
      explanation: 'Pregnancy increases plasma volume by up to about 40–50%, so a woman can lose a large volume before maternal vital signs change, while uterine blood flow is reduced early. Fetal distress may be the first sign of maternal hypovolaemia. The priority is maternal resuscitation with left lateral uterine displacement to relieve aortocaval compression, oxygen and fluids or blood. Dismissing the fetal distress is dangerous. Immediate delivery before maternal assessment is inappropriate, fluid restriction is wrong, and vasopressors before volume worsen uteroplacental perfusion.'
    },
    {
      id: 'q25',
      question: 'Which of the following trial findings has most influenced the move away from attempting to reverse post-injury catabolism with high-dose anabolic hormones in critically ill adults?',
      options: [
        'Insulin infusions targeting 4.5–6.0 mmol/L reduced ICU mortality',
        'Propranolol increased mortality in severe burns',
        'Glutamine supplementation markedly reduced infections in all ICU patients',
        'High-dose growth hormone was associated with increased mortality in critically ill adults',
        'Oxandrolone caused multiple organ failure in elective surgery'
      ],
      correctAnswer: 3,
      explanation: 'Takala and colleagues reported in 1999 that high-dose growth hormone given to critically ill adults to reduce catabolism nearly doubled mortality, a landmark warning that manipulating one part of the stress response can cause harm. NICE-SUGAR showed that intensive insulin targeting 4.5–6.0 mmol/L increased, not reduced, mortality. Propranolol reduced catabolism in burned children in Herndon\'s trial. High-dose glutamine was associated with harm in REDOXS, and oxandrolone has been used without such findings in burns.'
    }
  ]
};

export default article;
