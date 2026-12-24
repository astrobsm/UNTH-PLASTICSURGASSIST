import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Abdominal Incisions: Surgical Approaches, Techniques and Closure',

  overview: `The abdominal incision is the doorway to every open abdominal operation. It is the first thing the surgeon does and the last thing the patient remembers, because the scar, the pain, the wound infection or the hernia that may follow are all products of decisions made in the first and last ten minutes of the operation. A good incision gives adequate exposure of the target organ, can be extended if the findings are unexpected, is quick to make and to close, preserves the nerves and blood supply of the abdominal wall, heals strongly, and leaves an acceptable scar.

For the medical student on a first surgery posting, abdominal incisions are an ideal entry point into surgical thinking. They bring together surface anatomy, the layered structure of the abdominal wall, the biology of wound healing, the mechanics of suture lines and the prevention of infection. For the house officer, the subject is intensely practical: you will consent patients for laparotomy, assist at the opening and closing of the abdomen, review wounds on the ward every morning, recognise the pink serous discharge that heralds a burst abdomen, and manage surgical site infection in patients who often present late and malnourished.

This lecture builds from first principles. It begins with the anatomy of the anterior abdominal wall and its neurovascular supply, explains why fascia heals slowly and how sutures fail, then describes each of the major incisions in turn: midline, paramedian, transverse, oblique, subcostal, thoracoabdominal, loin and the laparoscopic port. It then sets out how to choose an incision for a given operation and patient, how to open the abdomen safely step by step, and how to close it using the evidence that now underpins modern practice, notably the small-bites technique and the suture length to wound length ratio of at least four to one. Complications, including surgical site infection, wound dehiscence, incisional hernia, nerve injury and abdominal compartment syndrome, are discussed with their management. Finally, the lecture addresses special groups (children, pregnant women, the elderly and the obese) and the realities of practice in Nigerian and other resource-limited hospitals, where emergency laparotomy for typhoid perforation, trauma and late-presenting obstruction is common, wound infection rates are high, and the ideal suture is not always on the shelf.`,

  learningObjectives: [
    'Describe the layers of the anterior abdominal wall, the composition of the rectus sheath above and below the arcuate line, and the features of the linea alba that make it a favoured site for incision.',
    'Outline the segmental nerve supply and the arterial supply of the abdominal wall, and identify the structures at risk with each common incision.',
    'Compare the midline, paramedian, transverse, oblique, subcostal, thoracoabdominal and loin incisions in terms of exposure, extensibility, speed, nerve injury, hernia risk and cosmesis.',
    'Select an appropriate incision for common elective and emergency operations, taking account of the operation, the urgency, previous scars and the patient’s body habitus.',
    'Describe the safe sequence for opening the abdomen, including entry into the peritoneum without injury to bowel or bladder, and the measures that reduce surgical site infection.',
    'Explain the mechanics of fascial closure, including the suture length to wound length ratio, the small-bites technique and the choice of suture material, and apply them to closure of a midline laparotomy.',
    'Recognise, classify and manage surgical site infection, superficial and full-thickness wound dehiscence, incisional hernia and abdominal compartment syndrome.',
    'Adapt incision choice and closure to children, pregnant women, the elderly, the obese and practice in resource-limited settings.',
  ],

  sections: [
    {
      title: 'Principles and History of Abdominal Access',
      content: `An abdominal incision is a planned, controlled wound. Every incision trades one advantage against another, and the surgeon’s task is to choose the trade-off that best suits the operation and the patient. The classical requirements of an ideal incision are worth memorising because almost every examination question on the subject can be answered by applying them.

| Requirement | What it means in practice |
|---|---|
| Access | The incision lies over, and gives direct sight of, the organ to be operated on |
| Extensibility | It can be lengthened in a useful direction if the findings are unexpected |
| Speed | It can be opened and closed quickly, which matters in emergencies and trauma |
| Security | It heals strongly, with a low risk of dehiscence and incisional hernia |
| Preservation | Nerves, muscles and blood supply of the abdominal wall are spared |
| Comfort | Postoperative pain is modest and does not impair breathing and coughing |
| Cosmesis | The scar is acceptable, ideally lying in or parallel to skin tension lines |

No single incision satisfies all of these. The midline incision is unrivalled for speed, access and extensibility but carries the highest rate of incisional hernia. Transverse incisions are less painful, heal with finer scars and herniate less, but are slower and give poorer access to the whole abdomen. Muscle-splitting oblique incisions such as the gridiron are strong and comfortable but give limited exposure.`,
      subsections: [
        {
          title: 'A brief history',
          content: `The modern repertoire of incisions developed over little more than a century. Charles McBurney described the muscle-splitting approach to the appendix in 1894, and Lanz later popularised a transverse skin crease variant. Theodor Kocher described the right subcostal incision for the gallbladder. Hermann Pfannenstiel published his low transverse incision for gynaecological surgery in 1900, and it remains the standard approach for Caesarean section and many pelvic operations. Through most of the twentieth century the vertical midline laparotomy became the workhorse of general surgery, largely because of its speed and versatility, while the paramedian incision, once preferred because it was thought to be stronger, gradually fell out of use.

Two later developments changed the field. From the late 1980s laparoscopic surgery replaced many open incisions with small ports, shifting attention to port-site hernia and specimen extraction sites. From the 1970s onward, mechanical and clinical research into wound closure, beginning with Jenkins’ analysis of the burst abdomen and continuing through Israelsson’s work on suture length and the STITCH and PRIMA randomised trials, turned abdominal closure from a matter of personal habit into an evidence-based procedure.`,
        },
        {
          title: 'Why incisions matter to outcomes',
          content: `The consequences of the incision continue long after the patient leaves hospital. Incisional hernia follows a substantial minority of midline laparotomies; reported rates commonly range from about 10% to more than 20%, rising considerably in high-risk groups such as patients with obesity, abdominal aortic aneurysm or wound infection. In the STITCH trial, incisional hernia at one year occurred in 21% of patients closed with conventional large bites and 13% with small bites. Surgical site infection is the commonest complication of abdominal surgery worldwide and, as discussed later, is particularly frequent in low-income countries. Wound pain affects breathing and coughing, predisposing to atelectasis and pneumonia, and chronic pain from nerve entrapment can follow some incisions. The incision is therefore not a trivial preliminary but a determinant of morbidity, length of stay, cost and quality of life.`,
        },
      ],
    },
    {
      title: 'Anatomy of the Anterior Abdominal Wall',
      content: `The anterior abdominal wall is a layered, muscular and aponeurotic sheet stretched between the costal margins above and the pelvic brim below. Understanding the layers, the direction of their fibres and how they combine to form the rectus sheath and linea alba is the foundation of every incision.

From superficial to deep the layers are:

1. Skin, whose relaxed skin tension lines (often called Langer’s lines) run roughly transversely across the abdomen.
2. Superficial fascia, with a superficial fatty layer (Camper’s fascia) and a deeper membranous layer (Scarpa’s fascia).
3. The muscles and their aponeuroses: rectus abdominis medially, and laterally the external oblique, internal oblique and transversus abdominis.
4. Transversalis fascia, lining the deep surface of transversus abdominis.
5. Extraperitoneal (preperitoneal) fat, variable in thickness and containing the inferior epigastric vessels in the lower abdomen.
6. Parietal peritoneum.`,
      subsections: [
        {
          title: 'Skin and superficial fascia',
          content: `Skin tension lines over the abdomen are largely transverse, so a transverse incision lies parallel to the collagen bundles of the dermis, is pulled together rather than apart by the natural tension, and tends to heal with a narrower scar. A vertical incision crosses these lines and the scar is more prone to stretching. This is especially relevant in Nigerian practice because people of African descent have a higher tendency to hypertrophic and keloid scarring; incisions placed in tension lines, closed without tension and without excessive reaction, give the best chance of a good scar.

Camper’s fascia is fatty and varies enormously with body habitus. Scarpa’s fascia is membranous, holds sutures and is continuous below with the membranous layer of the perineum (Colles’ fascia) while fusing with the fascia lata just below the inguinal ligament. This continuity explains why extravasated urine from a ruptured bulbar urethra tracks up the abdominal wall but not into the thigh. Scarpa’s fascia has no meaningful role in the strength of an abdominal closure, and routine closure of the subcutaneous layer does not reduce infection or dehiscence in most patients.`,
        },
        {
          title: 'The flat muscles and their fibres',
          content: `The three lateral muscles are arranged like plywood, with fibres running in different directions, which gives strength and allows muscle-splitting incisions.

| Muscle | Fibre direction | Aponeurotic contribution |
|---|---|---|
| External oblique | Downwards and medially, like hands in the front pockets | Anterior rectus sheath; inferior free edge forms the inguinal ligament |
| Internal oblique | Upwards and medially, roughly at right angles to external oblique | Splits around rectus above the arcuate line; wholly anterior below it |
| Transversus abdominis | Horizontal | Posterior rectus sheath above the arcuate line; anterior below it |
| Rectus abdominis | Vertical, from pubic crest and symphysis to xiphoid and costal cartilages 5–7 | Enclosed in the rectus sheath; three or more tendinous intersections |

The tendinous intersections of rectus abdominis are adherent to the anterior sheath but not the posterior, so a paramedian incision must dissect the anterior sheath off the muscle at each intersection, where small vessels bleed. The pyramidalis is a small triangular muscle anterior to the lower rectus, inconstantly present.`,
        },
        {
          title: 'The rectus sheath and arcuate line',
          content: `Above the arcuate line, the anterior rectus sheath is formed by the external oblique aponeurosis and the anterior lamina of the internal oblique aponeurosis; the posterior sheath is formed by the posterior lamina of the internal oblique and the transversus aponeurosis. Below the arcuate line, all three aponeuroses pass in front of the rectus, and the posterior surface of the muscle rests only on transversalis fascia, extraperitoneal fat and peritoneum. The arcuate line is usually found somewhere between the umbilicus and the pubis, roughly midway in many people, and it marks the point where the inferior epigastric vessels enter the sheath.

Above the costal margin the rectus lies directly on the costal cartilages with no posterior sheath. The practical consequences are that a lower midline or paramedian incision has a thin posterior layer that holds sutures poorly, that the strong layer in any abdominal closure is the aponeurotic anterior sheath and linea alba, and that a Pfannenstiel incision, which divides the anterior sheath transversely, is strong because it divides aponeurosis along the line of its fibres.`,
        },
        {
          title: 'The linea alba and umbilicus',
          content: `The linea alba is the midline raphe where the aponeuroses of both sides interlace, extending from the xiphoid process to the pubic symphysis. It is relatively avascular and crossed by no major nerves, which is why a midline incision is quick and nearly bloodless. It is broader above the umbilicus, often one to two centimetres wide, and very narrow below, so a lower midline incision often opens one rectus sheath and exposes muscle fibres; this is not a mistake and the fibres are simply retracted.

The fibres of the linea alba are arranged in a lattice, predominantly transverse and oblique rather than vertical. A vertical midline incision therefore cuts across most of its fibres, and the lateral pull of the oblique muscles constantly tends to separate the edges. This mechanical fact underlies the higher hernia rate of midline incisions compared with transverse ones. The umbilicus is a natural weak point; the umbilical ring transmits the obliterated umbilical vessels and urachus in fetal life. The ligamentum teres (obliterated left umbilical vein) runs from the umbilicus upward in the free edge of the falciform ligament, slightly to the right of the midline, and the median umbilical ligament (urachus) runs downward to the bladder.`,
        },
      ],
    },
    {
      title: 'Nerves, Vessels and Structures at Risk',
      content: `The abdominal wall is supplied segmentally, and this fact governs which incisions are safe. Each spinal nerve supplies a horizontal band of skin and muscle, and the nerves enter the rectus from its lateral border. Cutting several adjacent nerves paralyses the segment of rectus they supply, producing a bulge or denervation weakness that mimics a hernia. Vessels, by contrast, form a rich anastomotic network, so devascularisation of the abdominal wall is uncommon except when two parallel incisions are placed close together.`,
      subsections: [
        {
          title: 'Segmental nerve supply',
          content: `The anterior rami of T7 to T11 (the thoracoabdominal nerves) leave the intercostal spaces and run forward in the neurovascular plane between internal oblique and transversus abdominis, the same plane as in the chest. T12 (the subcostal nerve) follows a similar course below the twelfth rib. L1 divides into the iliohypogastric and ilioinguinal nerves, which supply the lowest part of the wall, the inguinal region and the skin of the upper thigh and genitalia. The thoracoabdominal nerves pierce the posterior rectus sheath near its lateral border, supply the rectus, and end as anterior cutaneous branches.

Useful dermatome landmarks are T7 at the xiphoid, T10 at the umbilicus and L1 at the inguinal ligament and pubis. These landmarks are tested in examinations and are used every day by anaesthetists judging the height of a spinal block.

The consequences for incisions are as follows. A midline incision divides only the terminal cutaneous twigs and is neurologically safe. A paramedian incision with lateral retraction of rectus preserves the nerves; a lateral pararectal incision (Battle’s) along the lateral border of rectus risks dividing them and is obsolete for this reason. A long oblique or subcostal incision inevitably divides one or two segmental nerves, which is usually tolerated, but dividing three or more risks a weak, bulging flank. Muscle-splitting incisions in the iliac fossa and groin threaten the iliohypogastric and ilioinguinal nerves; injury can weaken the inguinal canal or cause chronic neuropathic pain.`,
        },
        {
          title: 'Arterial supply and venous drainage',
          content: `| Vessel | Origin | Course and relevance |
|---|---|---|
| Superior epigastric | Internal thoracic artery | Enters the rectus sheath behind the seventh costal cartilage and runs down on or within the back of rectus |
| Inferior epigastric | External iliac artery, just above the inguinal ligament | Runs upward medial to the deep inguinal ring, enters the sheath near the arcuate line; injured at lateral laparoscopic ports and in Maylard incisions |
| Deep circumflex iliac | External iliac artery | Runs laterally along the iliac crest; at risk in extended lower lateral incisions |
| Superficial epigastric and superficial circumflex iliac | Femoral artery | Run in the superficial fascia of the lower abdomen; bleed in Pfannenstiel and groin incisions |
| Lower intercostal, subcostal and lumbar arteries | Aorta | Accompany the nerves in the neurovascular plane and supply the flanks |

The superior and inferior epigastric arteries anastomose within the rectus. This is why the rectus can be raised on either vessel as a flap (for example the TRAM and DIEP flaps used in breast reconstruction), and why previous incisions matter to the reconstructive surgeon. Superficial veins drain upward to the axillary system and downward to the great saphenous vein, and around the umbilicus they connect with the paraumbilical veins of the portal system; this is the basis of caput medusae in portal hypertension, and such dilated veins bleed heavily when an incision crosses them. Lymph from skin above the umbilicus drains to axillary nodes and from below to superficial inguinal nodes.`,
        },
        {
          title: 'Deep structures at risk on entry',
          content: `- The bladder, which rises above the pubis when full and is always at risk in lower midline and Pfannenstiel incisions; a catheter or voiding before surgery reduces this risk.
- The urachus and median umbilical ligament in the lower midline.
- The ligamentum teres and falciform ligament in the upper midline; bleeding from the falciform vessels is a common nuisance.
- Small and large bowel adherent beneath previous scars, or distended in intestinal obstruction, which is the main danger at peritoneal entry.
- The liver and gallbladder under the right costal margin, and the spleen beneath the left; retractor injury to the spleen is a recognised complication of upper abdominal surgery.
- The pleura in high subcostal, loin and thoracoabdominal incisions, where the costodiaphragmatic recess extends below the twelfth rib posteriorly.
- The inferior epigastric vessels lateral to rectus in the lower abdomen.
- The gravid uterus and, in late pregnancy, a displaced appendix and bowel.`,
        },
      ],
    },
    {
      title: 'Wound Healing and the Mechanics of Closure',
      content: `Understanding why abdominal wounds fail requires an appreciation of how fascia heals and how a suture line behaves under load. The skin and fat heal quickly and contribute nothing to the strength of the closure. The strength of the abdominal wall lies in its aponeurosis, a poorly vascular collagenous tissue that heals slowly.`,
      subsections: [
        {
          title: 'The phases of fascial healing',
          content: `Healing passes through the familiar overlapping phases of haemostasis and inflammation (the first few days), proliferation with fibroblast activity and new collagen deposition (from about the third day through several weeks), and remodelling with cross-linking and reorganisation of collagen (over many months). Fascia regains only a small fraction of its original strength in the first week, perhaps half by six weeks, and never more than about 70–80% of normal even after a year. During the first one to two weeks the wound is held together almost entirely by the sutures, which is why technical errors usually become apparent as dehiscence in the first postoperative week and why the suture material must retain its strength for many weeks.

Factors that impair healing include infection, malnutrition and hypoalbuminaemia, anaemia, uraemia, jaundice, diabetes, corticosteroids and other immunosuppressants, chemotherapy, smoking, advanced age, obesity and raised intra-abdominal pressure. Many of these are common in patients undergoing emergency laparotomy in Nigeria, which partly explains high dehiscence and hernia rates.`,
        },
        {
          title: 'How sutures fail',
          content: `A sutured wound can fail in four ways: the suture breaks, the knot slips or unties, the suture cuts through the tissue, or the wound edges separate even though the suture is intact because the tissue between the bites has necrosed. In practice, the suture cutting through tissue is the dominant mode of failure. Bites that are placed too close to the edge, sutures pulled too tight, and tissue softened by infection all allow the suture to cut out.

Jenkins showed in 1976 that the length of an abdominal wound increases by up to about 30% when the abdomen distends with ileus, coughing or vomiting. A continuous suture that has just enough length to close the wound flat therefore becomes too tight when the abdomen distends, and it cuts through. If there is enough slack in the suture line, it can accommodate distension without strangulating the tissue. Geometric analysis led to the rule that the length of suture used should be at least four times the length of the wound.

Excessive tension is harmful for a second reason. Tight sutures compress the tissue within each bite, causing ischaemia, necrosis and softening, so that the suture eventually lies loose in a gap. The surgical aphorism is to approximate, not strangulate. The suture line should bring the fascial edges together snugly without blanching or bunching them.`,
        },
        {
          title: 'The suture length to wound length ratio',
          content: `The suture length to wound length ratio (SL:WL) is calculated by measuring the wound before closure and measuring the remnants of suture after closure, then subtracting from the original suture length. Israelsson and colleagues showed that a ratio below four was associated with a considerably higher rate of incisional hernia. A ratio of four or more can be achieved either with large bites far apart or with many small bites close together, but these are not equivalent: large bites far from the edge include muscle and fat, which compress and soften, whereas small bites confined to the aponeurosis hold firm.

The modern standard therefore combines both principles: a ratio of at least four to one, achieved with small bites of about five millimetres from the wound edge and five millimetres apart, taking aponeurosis only. With this technique a ratio of five or more is usual. A simple teaching method is to note that a 20 cm wound closed with bites 5 mm apart requires roughly 40 stitches (about two per centimetre).`,
        },
      ],
    },
    {
      title: 'Vertical Incisions: Midline and Paramedian',
      content: `The vertical midline incision through the linea alba is the standard approach for emergency laparotomy, trauma, most major gastrointestinal surgery, and any operation in which the diagnosis is uncertain. It may be upper (xiphoid to umbilicus), lower (umbilicus to pubis) or full length, and it is extended in whichever direction the pathology demands.`,
      subsections: [
        {
          title: 'Technique of the midline incision',
          content: `1. Mark the midline from the xiphoid toward the pubis; in obese patients the umbilicus can be displaced, so use the xiphoid and pubis as landmarks.
2. Incise the skin with the belly of the scalpel in one confident stroke, perpendicular to the skin, curving around the umbilicus rather than through it. Many surgeons skirt it on the left to avoid the ligamentum teres.
3. Deepen the incision through the fat to the linea alba with scalpel or diathermy, keeping exactly in the midline. Retract the fat with the fingers to identify the decussating fibres of the linea alba.
4. Incise the linea alba along its length, revealing preperitoneal fat and peritoneum.
5. Open the peritoneum at a point away from previous scars and, in the lower abdomen, toward the upper end of the wound where the bladder is not.
6. Divide the falciform ligament between ligatures if it obstructs the upper wound.

In the upper abdomen, the incision can be extended to the side of the xiphoid or the xiphoid excised for better access to the oesophageal hiatus. In the lower abdomen, the incision can reach the pubic symphysis; take care to stay in front of the bladder.`,
        },
        {
          title: 'Advantages and disadvantages',
          content: `| Advantages | Disadvantages |
|---|---|
| Fastest to open and close, ideal for emergencies and trauma | Highest incisional hernia rate of the conventional incisions |
| Almost bloodless, no muscle divided | Crosses skin tension lines; wider, more visible scar |
| No nerves divided, no denervation | More painful than transverse incisions, which impairs coughing |
| Access to all four quadrants and the retroperitoneum | Closure is under lateral tension from the oblique muscles |
| Easily extended upward or downward | Narrow linea alba below the umbilicus |
| Familiar to all surgeons | Burst abdomen is classically a midline complication |

The midline incision remains the correct choice for an undifferentiated acute abdomen, for haemodynamically unstable trauma, and wherever full exploration may be needed. The disadvantages are best addressed by good closure technique rather than by avoiding the incision when it is indicated.`,
        },
        {
          title: 'Re-entry through a previous midline scar',
          content: `Re-laparotomy through a previous midline incision carries a risk of bowel injury from adhesions to the undersurface of the scar. The safe approach is to extend the incision a few centimetres beyond either end of the old scar into virgin territory, open the peritoneum there where it is free of adhesions, and then work back under direct vision, dividing adhesions to the underside of the wound with scissors while the assistant elevates the wound edges. Excise only the skin scar if needed for cosmesis. Never enter through the middle of a scar with a scalpel held vertically, and never pull blindly on adherent bowel. An enterotomy recognised at the time should be repaired; one missed is a disaster.`,
        },
        {
          title: 'Why paramedian incisions fell from favour',
          content: `Vertical incisions placed away from the midline were popular for much of the twentieth century because of a belief, supported by some early studies, that they were stronger than midline incisions. They have largely been abandoned because they take longer, bleed more, give less extensible access and are awkward to re-enter. They remain important in examinations and in understanding the anatomy, and you will meet patients with old paramedian scars.`,
        },
        {
          title: 'The paramedian incision',
          content: `The skin is incised vertically about two to three centimetres lateral to the midline. The anterior rectus sheath is opened in the same line, and its medial part is dissected off the rectus, which is tedious at the tendinous intersections where small vessels need coagulation. The rectus muscle is then retracted laterally, which preserves its segmental nerves entering from the lateral side. The posterior sheath and peritoneum are then incised in the same line.

The theoretical strength comes from the shutter mechanism: after closure, the intact rectus lies between the anterior and posterior suture lines, buttressing them. The lateral paramedian variant, placed further out with lateral retraction of rectus, was claimed to have particularly low hernia rates. Disadvantages include slower opening and closure, more blood loss, restricted access to the opposite side, injury to the epigastric vessels, and difficulty in reopening. Above the arcuate line the posterior sheath is substantial; below it the posterior layer is flimsy.`,
        },
        {
          title: 'Pararectal and rectus-splitting incisions',
          content: `The lateral pararectal incision (Battle’s or Kammerer’s), placed along the lateral border of rectus, divides the segmental nerves as they enter the muscle and produces denervation and atrophy of the rectus. It is no longer used. A rectus-splitting (transrectus) incision divides the muscle vertically and denervates the medial portion; it is occasionally used for short, limited access such as a stoma site or a feeding tube. A stoma trephine itself is placed through the rectus muscle because this is thought to reduce parastomal hernia and prolapse compared with a stoma lateral to the rectus.`,
        },
      ],
    },
    {
      title: 'Transverse and Oblique Upper Incisions',
      content: `Transverse and oblique incisions follow the skin tension lines and the direction of the flat muscle fibres and segmental nerves. They are less painful, less likely to burst or herniate, and give better scars. Their limitation is access: they open one region of the abdomen well but give poor access elsewhere and are slower to make and close. They are favoured for elective operations where the target is known, and are especially useful in children, in whom the abdomen is relatively wider than it is long.`,
      subsections: [
        {
          title: 'The Kocher subcostal incision',
          content: `The right subcostal (Kocher) incision runs parallel to and about two to three centimetres below the costal margin, from near the midline laterally. The anterior rectus sheath and rectus muscle are divided, as is the lateral musculature to a variable extent; the superior epigastric vessels within the rectus are ligated, and the eighth and ninth intercostal nerves may need to be divided at the lateral end. It gives excellent exposure of the gallbladder, bile ducts and right lobe of the liver and was the standard approach for open cholecystectomy. On the left, the same incision gives access to the spleen.

Placing the incision too close to the costal margin leaves no cuff of fascia for closure; placing it too low loses the advantage of access to the subcostal organs. Closure is in layers or as a mass closure of the posterior and anterior fascia.`,
        },
        {
          title: 'Bilateral subcostal and its variants',
          content: `Extending the subcostal incision across the midline to the opposite costal margin creates a bilateral subcostal, rooftop or chevron incision. It gives superb access to the upper abdomen and is widely used for liver resection, pancreatic surgery, liver transplantation, total gastrectomy and adrenal surgery. An upward vertical extension to the xiphoid gives the Mercedes-Benz incision, used where the suprahepatic vena cava or hiatus must be reached. These incisions divide both recti and several segmental nerves; they are painful initially but well tolerated, and the hernia risk is concentrated at the junction of vertical and transverse limbs. An alternative for liver surgery is the J-shaped or reverse-L incision, a short upper midline continued as a right transverse limb.`,
        },
        {
          title: 'Transverse upper and supraumbilical incisions',
          content: `A transverse incision above the umbilicus, dividing one or both recti, is useful for operations on the transverse colon, the stomach and duodenum in selected patients, and is the classic laparotomy incision in neonates and infants. In the newborn, the liver occupies a large part of the upper abdomen and the abdomen is wider than it is long, so a right or left supraumbilical transverse incision gives access to almost the entire peritoneal cavity. It is used for neonatal intestinal obstruction, malrotation, intestinal atresia and necrotising enterocolitis. The rectus is divided with diathermy, the inferior epigastric or superior epigastric branches are coagulated, and closure is in layers with absorbable sutures.

For infantile hypertrophic pyloric stenosis, the classic open approach is a short transverse right upper quadrant incision over the palpable tumour; many surgeons now prefer a supraumbilical or circumumbilical skin crease incision (Bianchi type) or laparoscopy, which leave a near-invisible scar.`,
        },
      ],
    },
    {
      title: 'Lower Abdominal and Iliac Fossa Incisions',
      content: `The lower abdomen and pelvis are reached through incisions that range from the small muscle-splitting appendicectomy wound to the generous transverse incisions of gynaecological and pelvic surgery. These incisions are most often made by surgeons, obstetricians and urologists, and house officers in surgery and obstetrics must know them all.`,
      subsections: [
        {
          title: 'Gridiron and Lanz incisions',
          content: `McBurney’s point lies at the junction of the lateral and middle thirds of a line from the anterior superior iliac spine to the umbilicus. The gridiron incision is an oblique skin incision through this point, at right angles to the spinoumbilical line. The Lanz incision is a transverse skin crease incision centred on the same point (or slightly lower and more medial), with a better cosmetic result; deep to the skin the two are identical.

The deeper layers are split in the direction of their fibres, not cut:

1. The external oblique aponeurosis is incised in the line of its fibres, downward and medially.
2. The internal oblique and transversus are split bluntly with scissors or artery forceps, roughly at right angles to the first layer, and retracted.
3. The transversalis fascia and peritoneum are picked up between forceps, checked to be free of bowel, and opened.

Because no muscle is divided and the layers cross like a gridiron, the closed wound is strong and painless, and hernia is rare. The incision can be extended medially by incising the anterior rectus sheath and retracting the rectus, or laterally and upward by dividing the internal oblique and transversus (the Rutherford Morison extension), which gives access to a retrocaecal appendix or the ascending colon. Damage to the iliohypogastric nerve (and, less often, the ilioinguinal), which crosses this field within the muscle layers, can weaken the posterior wall of the inguinal canal and has been associated with later direct inguinal hernia.`,
        },
        {
          title: 'Pfannenstiel and Joel-Cohen incisions',
          content: `The Pfannenstiel incision is a gently curved transverse skin incision about two finger-breadths (approximately 2–3 cm) above the pubic symphysis, often within the pubic hair line. The anterior rectus sheath is divided transversely, the upper and lower flaps are dissected off the underlying rectus muscles, the recti are separated in the midline, and the peritoneum is opened vertically, avoiding the bladder at the lower end. Because the aponeurosis is divided along its fibres and the peritoneum vertically, the layers cross, and incisional hernia is rare. It gives good access to the pelvis, uterus, ovaries, bladder and prostate, and, because it is used for most Caesarean sections, it is among the most frequently performed abdominal incisions in the world. Its drawbacks are limited upward extensibility, bleeding from the superficial epigastric vessels and perforating vessels under the sheath flaps, haematoma beneath the sheath, and entrapment of the iliohypogastric or ilioinguinal nerves at the lateral ends, which causes chronic pain.

The Joel-Cohen incision is a straight transverse incision placed higher, about 3 cm below the line joining the anterior superior iliac spines. The deeper layers are opened with minimal sharp dissection and mostly by blunt stretching. It forms the basis of the Misgav Ladach method of Caesarean section, which is associated with shorter operating time and less blood loss than the traditional Pfannenstiel approach.`,
        },
        {
          title: 'Maylard and Cherney incisions',
          content: `When more pelvic exposure is needed than a Pfannenstiel gives, the rectus muscles themselves can be divided. In the Maylard incision, a transverse incision a little higher than Pfannenstiel’s divides the anterior sheath and both rectus muscles transversely, after the inferior epigastric vessels have been identified and ligated at the lateral border of each rectus. It gives wide access to the pelvic side walls for radical pelvic surgery. In patients with poor collateral circulation, for example severe aortoiliac disease, ligating the inferior epigastric arteries may compromise flow to the lower abdominal wall. In the Cherney incision, the rectus tendons are detached from the pubis and later resutured to the lower sheath, giving excellent access to the space of Retzius and the pelvic side walls.`,
        },
        {
          title: 'Groin and lower lateral incisions',
          content: `Inguinal hernia is approached through an incision about one to two centimetres above and parallel to the medial two-thirds of the inguinal ligament, or in a skin crease; the external oblique aponeurosis is opened along its fibres through the superficial ring, protecting the ilioinguinal nerve beneath it. Femoral hernia may be approached from below the inguinal ligament (low or Lockwood approach), through the inguinal canal (Lotheissen), or from above through a higher extraperitoneal approach (McEvedy), the last being preferred when strangulation is suspected because bowel can be resected. The lower lateral oblique or curvilinear incision with an extraperitoneal approach is used for renal transplantation, the iliac vessels and the lower ureter, exposing these structures without entering the peritoneum.`,
        },
      ],
    },
    {
      title: 'Thoracoabdominal, Loin and Retroperitoneal Access',
      content: `Some organs lie partly in the chest or deep in the retroperitoneum and are best reached by incisions that cross the costal margin or approach from the flank. These are specialist incisions, but the house officer will care for patients after them and must understand their particular complications, especially those affecting the pleura and breathing.`,
      subsections: [
        {
          title: 'The thoracoabdominal incision',
          content: `A thoracoabdominal incision runs along an intercostal space, usually the seventh or eighth, across the costal margin and into the upper abdomen, often joining an upper midline or oblique incision. The costal cartilage is divided and the diaphragm is incised, preferably peripherally and circumferentially to spare the phrenic nerve branches. The left-sided incision gives outstanding access to the oesophagogastric junction, the proximal stomach, the spleen and the left kidney and adrenal; the right-sided incision is used for major hepatic resections and the retrohepatic vena cava. It requires an intercostal chest drain, is painful, and benefits from epidural or paravertebral analgesia. Complications include pneumothorax, empyema, costochondritis and nonunion of the costal margin.`,
        },
        {
          title: 'Loin and flank incisions',
          content: `The loin (lumbotomy) incision, with the patient in the lateral position and the table broken to open the space between the costal margin and iliac crest, runs along or just below the twelfth rib, or through the bed of the eleventh or twelfth rib. The latissimus dorsi, external and internal oblique and transversus are divided, the twelfth rib may be resected, and the retroperitoneum is entered behind the peritoneum. It is used for open renal surgery (nephrectomy, pyeloplasty, renal stones) and for lumbar sympathectomy and some adrenal operations. The pleura reaches below the twelfth rib posteriorly and may be opened, so the house officer should check the post-operative chest radiograph for pneumothorax. The subcostal nerve (T12) is often stretched or divided, producing a bulge of the flank (pseudohernia) or numbness.

A posterior lumbotomy (a vertical incision lateral to the erector spinae) gives limited access to the kidney with little muscle division, and was once used for adrenalectomy and pyelolithotomy.`,
        },
      ],
    },
    {
      title: 'Laparoscopic Access and Extraction Sites',
      content: `Minimally invasive surgery has replaced many open incisions with ports of 5–12 mm. The principles of incision still apply, because each port is a small abdominal wound, and the larger incision needed to extract a specimen is a true abdominal incision with its own hernia risk. In many Nigerian hospitals laparoscopy is expanding, though open surgery still predominates, and the house officer should understand both.`,
      subsections: [
        {
          title: 'Creating the pneumoperitoneum',
          content: `There are three main ways of entering the abdomen for laparoscopy. The open (Hasson) technique uses a small incision at the umbilicus, dissection down to the linea alba, incision of the fascia under vision, entry into the peritoneum, and placement of a blunt port, with stay sutures in the fascia. It is the method most widely taught for general surgeons because visceral and vascular injury, though rare with any technique, can be recognised and avoided. The Veress needle technique inserts a spring-loaded needle blindly through the abdominal wall, confirms intraperitoneal placement by saline drop test and low opening pressure, then insufflates before inserting the first trocar. Direct optical entry uses a transparent trocar carrying the telescope.

When adhesions are expected at the umbilicus, for example after a midline laparotomy, entry can be made at Palmer’s point, about 3 cm below the left costal margin in the midclavicular line. Carbon dioxide is insufflated to an intra-abdominal pressure that is commonly 12–15 mmHg in adults and lower in children.`,
        },
        {
          title: 'Port placement and its hazards',
          content: `Working ports are placed under direct vision, triangulated toward the target organ. Lateral lower abdominal ports must avoid the inferior epigastric vessels, which run lateral to the rectus and can be seen laparoscopically lateral to the medial umbilical fold; transillumination of the wall shows superficial vessels but is unreliable for the deep inferior epigastric vessels. A bleeding epigastric vessel at a port site can be controlled by a transfixion suture placed above and below the port through the full thickness of the wall, by a balloon catheter tamponade, or by diathermy under vision.

Port-site hernia is most common at the umbilicus and at ports of 10 mm or larger. The European Hernia Society guidance suggests closing the fascia of trocar sites of 10 mm or more, particularly at the umbilicus. Children have a higher risk at smaller ports and closure of all port sites is common in paediatric practice.`,
        },
        {
          title: 'Specimen extraction incisions',
          content: `After laparoscopic colectomy, nephrectomy or similar procedures, the specimen must be removed through an incision. A Pfannenstiel extraction site carries a markedly lower incisional hernia rate than a periumbilical midline extraction site, and current guidance favours an off-midline transverse extraction where feasible. The specimen should be placed in a retrieval bag to protect the wound from tumour implantation and contamination. Hand-assisted laparoscopy uses a similar incision for a hand port.`,
        },
      ],
    },
    {
      title: 'Choosing the Right Incision',
      content: `Incision selection is a clinical decision that balances the needs of the operation against the condition of the patient. The questions to ask are: what organ must I reach, how certain am I of the diagnosis, how urgent is the operation, what previous scars are present, what is the body habitus, and what will happen if I need to extend?`,
      subsections: [
        {
          title: 'Incision by operation',
          content: `| Operation or situation | Usual incision | Comment |
|---|---|---|
| Undifferentiated acute abdomen, peritonitis, typhoid perforation | Midline, centred on the umbilicus and extended as needed | Fast, full exploration; avoid if diagnosis is certain and limited |
| Abdominal trauma with instability | Long midline, xiphoid to pubis | Speed and access are paramount |
| Appendicectomy, open | Lanz or gridiron | Laparoscopy is an alternative; midline if generalised peritonitis or diagnosis uncertain in the elderly |
| Open cholecystectomy | Right subcostal (Kocher) or upper midline | Laparoscopy is standard where available |
| Splenectomy, elective | Left subcostal or upper midline | Upper midline for trauma |
| Liver resection, pancreas, transplant | Bilateral subcostal, reverse-L or Mercedes-Benz | Wide upper abdominal exposure |
| Caesarean section, hysterectomy, pelvic surgery | Pfannenstiel or Joel-Cohen | Midline for suspected malignancy needing upper abdominal access |
| Open prostatectomy, bladder surgery | Pfannenstiel or lower midline | Extraperitoneal access to the space of Retzius |
| Oesophagogastric junction | Left thoracoabdominal or upper midline with hiatal access | Specialist |
| Nephrectomy, open | Loin, subcostal or thoracoabdominal | Depends on size and vascular control |
| Renal transplant | Lower lateral curvilinear (extraperitoneal) | Iliac vessels and bladder |
| Neonatal laparotomy | Transverse supraumbilical | Abdomen wider than long |
| Inguinal hernia | Groin incision parallel to inguinal ligament | Laparoscopic options available |`,
        },
        {
          title: 'Patient and situational factors',
          content: `- Urgency and physiology: in an unstable patient, speed matters more than cosmesis, and a midline incision is usually correct.
- Diagnostic certainty: a small, targeted incision is ideal only when the diagnosis is secure. When in doubt, choose an incision that can be extended, or start laparoscopically.
- Previous scars: use them if they give suitable access, because a second parallel incision close to an old one risks ischaemia of the intervening skin bridge. Remember the adhesions beneath.
- Body habitus: in a patient with a broad costal angle, transverse and subcostal incisions give good upper abdominal access; in a narrow, long abdomen, vertical incisions work better.
- Obesity: the umbilicus migrates downward, the panniculus harbours moisture and bacteria, and incisions in the deep fold beneath it heal poorly. A supraumbilical transverse or a midline incision kept out of the fold is preferred.
- Planned stoma: the stoma site should be marked preoperatively, and the incision should be placed so that the stoma can sit on a flat area of skin within the rectus, away from the wound and bony landmarks.
- Respiratory disease: transverse and lower incisions are less painful and interfere less with breathing; upper midline and subcostal incisions impair coughing most.
- Cosmesis and keloid tendency: favour transverse incisions in tension lines for elective surgery in young patients, especially those with a history of keloids.`,
        },
      ],
    },
    {
      title: 'Opening the Abdomen Safely',
      content: `The sequence of events from the anaesthetic room to the first look inside the abdomen is where many avoidable complications begin. The WHO Surgical Safety Checklist, appropriate antibiotic prophylaxis, correct skin preparation, sound draping and careful entry all contribute to a good outcome. The house officer is often responsible for parts of this sequence and must perform them correctly.`,
      subsections: [
        {
          title: 'Preparation before the knife',
          content: `1. Confirm consent, the procedure, the side where relevant, and the planned incision, and mark the site and any planned stoma site.
2. Complete the WHO Surgical Safety Checklist sign-in and time-out.
3. Give antibiotic prophylaxis within 60 minutes before the incision when indicated. A common regimen for clean-contaminated abdominal surgery is cefazolin 2 g IV (3 g for patients of 120 kg or more), adding metronidazole 500 mg IV for colorectal or appendiceal surgery; redose cefazolin if the operation exceeds about four hours or blood loss is heavy. Local guidelines differ according to resistance patterns, and in established peritonitis antibiotics are therapeutic, not prophylactic.
4. Remove hair only if it interferes, using clippers, never a razor, as close to surgery as possible.
5. Pass a urinary catheter for lower abdominal and pelvic operations, or ask the patient to void.
6. Prepare the skin with an alcohol-based antiseptic, preferably chlorhexidine in alcohol, allowing it to dry completely before draping and before using diathermy to avoid fire.
7. Drape to expose the planned incision with room to extend it.
8. Maintain normothermia and, in diabetic patients, reasonable glycaemic control throughout.`,
        },
        {
          title: 'Skin, fat and fascia',
          content: `Stretch the skin between thumb and forefinger of the non-dominant hand and incise it in a single, smooth, confident stroke using the belly (not the tip) of a number 10 or 22 blade held like a table knife, perpendicular to the skin to avoid bevelled edges. Repeated short scratches produce ragged edges that heal poorly. Deepen the incision through the fat with scalpel or diathermy; cutting diathermy produces similar wound outcomes to the scalpel and reduces blood loss. Control bleeding precisely, because a field of charred fat from indiscriminate coagulation is a breeding ground for infection. Identify the fascia clearly before incising it, and incise it in its full length rather than in small, uneven steps.`,
        },
        {
          title: 'Entering the peritoneum',
          content: `Peritoneal entry is the moment of greatest risk to the bowel. The standard technique is:

1. Pick up the peritoneum with two artery forceps or toothed forceps, held by surgeon and assistant, a short distance apart.
2. Release and regrasp once or twice so that any bowel caught beneath falls away.
3. Palpate the tented peritoneum between finger and thumb to confirm that no bowel is held.
4. Make a small nick with the scalpel held flat, allowing air to enter and the viscera to fall away.
5. Insert two fingers, palm up, to protect the viscera, and extend the peritoneal opening with scissors or diathermy between the fingers under direct vision.

In the lower abdomen, keep to the upper part of the wound until the bladder is identified. In obstruction, distended loops lie immediately under the peritoneum and are easily cut. Once inside, note and record the character and volume of any free fluid or pus, send a sample for culture where infection is suspected, and protect the wound edges. Self-retaining retractors should be positioned with care, padding the wound and avoiding pressure on the liver, spleen and femoral nerve (the latter at risk from deep lateral blades in the pelvis).`,
        },
        {
          title: 'Reducing surgical site infection',
          content: `The WHO global guidelines on prevention of surgical site infection make a series of recommendations of varying strength. Those most relevant to the incision include: bathing before surgery, avoiding razors, giving prophylactic antibiotics within the correct window, using alcohol-based antiseptic skin preparation, maintaining normothermia, using triclosan-coated sutures (a conditional recommendation), and considering wound protector devices in clean-contaminated, contaminated and dirty abdominal surgery (also conditional, as trials have been mixed). Irrigating the incision with povidone-iodine solution before closure is conditionally suggested. Prolonging antibiotic prophylaxis after the end of the operation is not recommended for the prevention of SSI.

In contaminated and dirty operations, changing gloves and instruments before closure is widely practised and is supported by the ChEETAh cluster-randomised trial in seven low and middle income countries (Nigeria among them), which showed fewer SSIs when sterile gloves and instruments were changed before abdominal wall closure. It is cheap and should be routine in clean-contaminated, contaminated and dirty laparotomies.`,
        },
      ],
    },
    {
      title: 'Closing the Abdomen: Evidence-Based Technique',
      content: `Closure is where the long-term fate of the wound is decided. The European Hernia Society guideline on closure of abdominal wall incisions (2015), updated jointly with the American Hernia Society in 2022, summarises the evidence. For elective midline laparotomy, it recommends a continuous suturing technique with a slowly absorbable monofilament suture, using the small-bites technique, achieving a suture length to wound length ratio of at least four to one, and not closing the peritoneum as a separate layer.`,
      subsections: [
        {
          title: 'The small-bites technique',
          content: `The STITCH trial, published in the Lancet in 2015, randomised patients undergoing elective midline laparotomy in the Netherlands to closure with small bites (5 mm from the wound edge and 5 mm apart, aponeurosis only) or large bites (at least 1 cm from the edge and 1 cm apart). Both used a slowly absorbable monofilament suture; the small-bites group used a smaller suture and needle. Incisional hernia at one year was significantly reduced with small bites (13% against 21%), without increasing SSI or operative time meaningfully.

The technique in practice:

1. Start at one end of the wound with a looped or single-strand slowly absorbable monofilament suture (polydioxanone), commonly USP 2-0 on a small needle for small bites; many surgeons start from both ends and tie in the middle.
2. Take each bite through the aponeurosis only, about 5 mm from the cut edge, avoiding fat and muscle.
3. Advance about 5 mm between bites.
4. Keep the suture snug but not tight, letting the assistant follow without pulling the suture line taut.
5. Count the stitches or measure the suture remnants to confirm a ratio of at least four; with small bites the ratio is usually well above this.
6. Secure the knot with an adequate number of throws, burying it beneath the fascia where possible.

The peritoneum is not closed separately: peritoneal closure adds time, does not reduce adhesions or hernia, and the mesothelium heals rapidly by itself.`,
        },
        {
          title: 'Choice of suture material',
          content: `| Suture | Type | Use in fascial closure |
|---|---|---|
| Polydioxanone (PDS) | Slowly absorbable monofilament, strength retained for weeks | Recommended standard for midline fascial closure |
| Polyglyconate and similar | Slowly absorbable monofilament | Acceptable alternative |
| Nylon or polypropylene | Non-absorbable monofilament | Strong; more chronic wound pain and suture sinus formation; acceptable where slowly absorbable sutures are unavailable |
| Polyglactin (Vicryl) | Rapidly absorbable braided | Loses strength too fast for midline fascia; associated with more hernia |
| Chromic catgut | Rapidly absorbed natural | Unsuitable for fascia |
| Silk and braided non-absorbable | Braided non-absorbable | Avoid in fascia: harbour bacteria and cause chronic sinuses |

Monofilament sutures glide through tissue, distribute tension along the length of a continuous suture line, and do not wick bacteria. Interrupted sutures take longer, use more knots (each a weak point and a focus for sinus formation), and have not been shown to reduce hernia or dehiscence in elective midline closure.`,
        },
        {
          title: 'Emergency and high-risk closure',
          content: `The evidence for small bites comes mainly from elective surgery, but the same principles are widely applied in emergency laparotomy, with attention to the quality of the tissue. In peritonitis with oedematous, friable fascia, bites may need to be somewhat larger to avoid cutting out, but the ratio of four to one remains the target. Retention or tension sutures through the full thickness of the wall are not supported by good evidence for routine primary closure; they cause pain and skin damage without proven benefit, although some surgeons still use them selectively in very high-risk or re-sutured abdomens. Where the fascia cannot be closed without excessive tension because of bowel oedema or visceral swelling, the abdomen should be left open (laparostomy) with temporary coverage, rather than forced closed at the risk of abdominal compartment syndrome.

Prophylactic mesh reinforcement is the most important recent development for high-risk patients. In the PRIMA trial, patients undergoing elective midline laparotomy who had an abdominal aortic aneurysm or a body mass index of 27 or more were randomised to primary suture alone, onlay mesh or sublay mesh. Incisional hernia at two years occurred in 30% with suture alone, 13% with onlay mesh and 18% with sublay mesh. Current EHS and AHS guidance suggests considering prophylactic mesh in high-risk elective midline laparotomy. Its role in contaminated emergency surgery is less certain, and in many resource-limited settings cost and availability are limiting factors.`,
        },
        {
          title: 'Closing transverse and oblique incisions',
          content: `Transverse and oblique incisions are usually closed in layers corresponding to the aponeurotic layers divided, using a continuous slowly absorbable or absorbable suture. In a gridiron incision, the peritoneum and transversalis fascia may be closed with a light absorbable suture, the split internal oblique and transversus are loosely approximated, and the external oblique aponeurosis is closed with a continuous absorbable suture. In Pfannenstiel closure, the rectus muscles fall together, the peritoneum may be left open, and the anterior sheath is closed with a continuous absorbable suture. In subcostal incisions, the posterior and anterior fascial layers are closed separately or together, depending on preference, while avoiding injury to the intercostal nerves at the lateral end.`,
        },
        {
          title: 'Skin closure and dressings',
          content: `In clean and clean-contaminated wounds, skin may be closed with interrupted sutures, staples or a continuous subcuticular absorbable suture; subcuticular closure gives the best cosmetic result and avoids suture removal. Routine subcutaneous drains and routine closure of the subcutaneous fat do not reduce infection in most patients and are not recommended. Cover the wound with a sterile dressing for the first 24–48 hours.

In contaminated and dirty wounds, especially after established peritonitis, the risk of SSI is high. Options include loosely spaced interrupted skin sutures, or leaving the skin and subcutaneous tissue open with the fascia closed and performing delayed primary closure after about three to five days if the wound is clean. Evidence on delayed primary closure is mixed, but in high-risk wounds in resource-limited settings many surgeons find it reduces deep wound infection. Negative pressure wound therapy over closed incisions in high-risk patients is supported by the WHO as a conditional recommendation, where the devices are available.`,
        },
        {
          title: 'Wound care on the ward',
          content: `The house officer reviews the wound every day, and a structured routine catches problems early:

- Leave the theatre dressing undisturbed for about 48 hours unless it is soaked, bleeding or the patient has unexplained fever or pain; then inspect the wound.
- Look for redness spreading from the edges, swelling, discharge (note whether it is pus, blood, clear fluid or pink serous fluid), skin edge necrosis and gaping.
- Feel for warmth, fluctuance and a fascial gap, and ask about increasing pain, which often precedes visible signs of infection.
- Record temperature trends; fever on the fourth to seventh day after laparotomy should prompt a look at the wound, the chest, the urine, the cannula sites and the abdomen.
- Patients may usually shower after about 48 hours; pat the wound dry and avoid soaking it in a bath until healed.
- Abdominal skin sutures or staples are commonly removed at about 7–10 days, later (10–14 days) in the malnourished, the obese, patients on steroids and after a transverse wound under tension. Removing alternate sutures first is a useful test in a doubtful wound.
- Subcuticular absorbable sutures need no removal; trim any knot ends that protrude.
- Advise avoidance of heavy lifting for several weeks, although there is little evidence to set an exact period; early walking and normal activity are encouraged.

Document the wound findings in the notes each day in words a colleague can follow, for example "wound clean and dry, edges apposed, no erythema", rather than a tick.`,
        },
        {
          title: 'Recognising scars at the bedside',
          content: `Inspecting the abdomen for scars is part of every abdominal examination and a favourite clinical examination task. Name the scar by its position and shape, then suggest the likely operation, and remember that the patient’s own history confirms it.

| Scar | Position | Likely previous operation |
|---|---|---|
| Midline | Xiphoid to pubis, or part of this line | Laparotomy for peritonitis, trauma, bowel resection, vascular surgery |
| Gridiron or Lanz | Right iliac fossa, oblique or transverse | Open appendicectomy |
| Kocher | Below and parallel to the right costal margin | Open cholecystectomy, biliary or liver surgery |
| Left subcostal | Below the left costal margin | Splenectomy |
| Rooftop or Mercedes-Benz | Both costal margins, with or without upper midline limb | Liver resection or transplant, pancreatic or gastric surgery |
| Pfannenstiel | Low transverse, above the pubis | Caesarean section, hysterectomy, open prostatectomy |
| Groin | Above and parallel to the inguinal ligament | Inguinal hernia repair, orchidopexy |
| Loin | Below the twelfth rib in the flank | Open nephrectomy, pyeloplasty, renal stone surgery |
| Lower lateral curvilinear | Iliac fossa, often with a palpable kidney beneath | Renal transplant |
| Small port scars | Umbilicus and two or three small scars | Laparoscopic surgery |

Also look for stoma sites, drain scars, a scar that bulges on coughing (incisional hernia), a keloid, and any discharging sinus, which suggests a retained non-absorbable suture or chronic infection.`,
        },
      ],
    },
    {
      title: 'Complications of Abdominal Incisions',
      content: `Complications of the incision fall into early and late categories. Early complications include bleeding and haematoma, surgical site infection, seroma, superficial and full-thickness wound dehiscence, and abdominal compartment syndrome. Late complications include incisional hernia, chronic pain and nerve entrapment, hypertrophic and keloid scars, suture sinuses, and adhesive bowel obstruction. The house officer is usually the first to see them and must recognise them early.`,
      subsections: [
        {
          title: 'Surgical site infection',
          content: `Surgical site infection (SSI) is classified by the CDC according to depth, and the risk depends heavily on the degree of contamination.

| SSI type | Definition | Typical features |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue, within 30 days | Erythema, warmth, tenderness, purulent discharge |
| Deep incisional | Fascia and muscle, within 30 days (up to 90 days for some procedures, such as mesh hernia repair) | Purulent discharge from deep layers, fascial separation, fever |
| Organ or space | Any part of the body deeper than the fascia and muscle that was opened or handled | Intra-abdominal abscess, anastomotic leak, peritonitis |

| Wound class | Example | Traditionally quoted SSI risk |
|---|---|---|
| Clean | Hernia repair, no viscus opened | Low, around 2% or less |
| Clean-contaminated | Elective cholecystectomy, controlled bowel opening | Moderate, below about 10% |
| Contaminated | Spillage of bowel contents, acute non-purulent inflammation | Higher, around 15–20% |
| Dirty | Established peritonitis, perforated viscus, old trauma | Highest, often quoted above 25% |

These traditional figures are only a guide; actual rates vary greatly by setting. The GlobalSurg collaborative found that SSI after gastrointestinal surgery was markedly more frequent in low-income countries than in high-income countries, about 23% against about 9%, a difference that persisted after adjustment for patient and operative factors.

SSI typically presents between the fourth and seventh postoperative days with pain, fever, redness and discharge. Management of superficial SSI is to open the wound by removing a few skin sutures, drain pus, send a swab for culture, irrigate, and pack or dress the wound to heal by secondary intention. Antibiotics are added for cellulitis spreading beyond the wound, systemic features or immunocompromise. Deep or organ space infection needs imaging, usually ultrasound or CT, and drainage percutaneously or surgically. Always examine the fascia in the opened wound: a gap in the fascia means impending dehiscence.`,
        },
        {
          title: 'Wound dehiscence and the burst abdomen',
          content: `Wound dehiscence ranges from superficial separation of skin and fat with the fascia intact, to complete (full-thickness) dehiscence with protrusion of viscera through the wound (evisceration or burst abdomen). Its reported incidence after laparotomy is in the order of 0.5–3%, higher after emergency surgery, and it is a serious event with significant mortality, which reflects the underlying illness as much as the wound itself.

| Factor group | Examples |
|---|---|
| Patient | Age over 65 years, male sex, malnutrition and hypoalbuminaemia, anaemia, jaundice, uraemia, diabetes, obesity, steroids, malignancy, chronic lung disease |
| Operative | Emergency surgery, midline incision, contaminated or dirty wound, poor technique (large bites, short suture length, tight sutures, rapidly absorbable sutures), re-laparotomy |
| Postoperative | Wound infection, raised intra-abdominal pressure from ileus, coughing, vomiting, ascites or straining |

Most dehiscences occur between about the fifth and eighth postoperative days. The classic warning sign is the discharge of serosanguinous, pink, salmon-coloured fluid from an apparently healing wound; this means the fascia has separated and peritoneal fluid is leaking through. The patient may feel something give way when coughing. When the house officer sees this fluid, the wound must be examined carefully for a fascial gap and a senior informed.

Management of a burst abdomen:

1. Reassure the patient; it is frightening but rarely immediately fatal.
2. Cover the exposed bowel with large sterile swabs or towels soaked in warm saline, and apply a binder or hand support; do not attempt to push viscera back on the ward.
3. Give analgesia, keep the patient nil by mouth, insert a nasogastric tube if there is ileus, and start intravenous fluids.
4. Correct anaemia, electrolyte disturbance and coagulopathy where time allows, and give antibiotics.
5. Inform the consultant and arrange early return to theatre.
6. In theatre, examine for the cause (for example an intra-abdominal abscess or anastomotic leak), wash out, and resuture the fascia with a mass closure using slowly absorbable or non-absorbable monofilament, with good bites of healthy tissue.
7. If the fascia cannot be closed safely, manage as an open abdomen with temporary closure or negative pressure therapy, accepting a planned ventral hernia to be repaired months later.

Partial dehiscence with a contained gap and no evisceration in an unfit patient is sometimes managed conservatively with dressings and a binder, accepting a later hernia.`,
        },
        {
          title: 'Incisional hernia',
          content: `An incisional hernia is a protrusion of abdominal contents through a defect in a previous incision. Most appear within the first two to three years, although they continue to arise for many years. Important risk factors are wound infection (one of the strongest), obesity, smoking, abdominal aortic aneurysm, diabetes, steroids, chronic lung disease, emergency surgery, midline incision and inadequate closure technique. Many are asymptomatic at first, but they enlarge with time, may cause pain, skin ulceration and, especially when the neck is narrow, incarceration and strangulation.

Diagnosis is clinical: a bulge in or near the scar, increasing on coughing or straining and reducible when lying down. Ultrasound or CT help define the defect in obese patients and in planning repair. Small defects can be repaired by suture, but recurrence after suture repair is high, and mesh repair (sublay, onlay or intraperitoneal, open or laparoscopic) is now standard for most defects. Prevention through good closure technique is far better than treatment; this is the strongest argument for teaching every house officer to close the abdomen correctly.`,
        },
        {
          title: 'Nerve injury, pain and scarring',
          content: `Chronic postsurgical pain after abdominal incisions is commonly related to entrapment or injury of segmental nerves, particularly the iliohypogastric and ilioinguinal nerves at the lateral ends of a Pfannenstiel or after groin surgery, and the anterior cutaneous branches in the rectus. Anterior cutaneous nerve entrapment presents with a small, exquisitely tender spot at the lateral edge of rectus that worsens when the patient tenses the abdominal muscles (Carnett’s sign). Treatment includes local anaesthetic injection, neurectomy in selected cases, and attention to preventing it by avoiding wide lateral extensions and careful placement of sutures.

Denervation of a segment of the abdominal wall after flank, loin or long subcostal incisions produces a bulge that is not a true hernia, because there is no fascial defect; this pseudohernia is diagnosed by examination and, if needed, imaging.

Hypertrophic scars remain within the boundaries of the original wound and may regress with time; keloids extend beyond the wound margins and do not regress spontaneously. Both are more frequent in people with darker skin and in wounds under tension or complicated by infection. Prevention includes tension-free closure and good wound care. Management includes silicone gel or sheets, pressure, and intralesional triamcinolone, with surgical excision combined with adjuvant therapy reserved for resistant lesions, because excision alone has a high recurrence rate.`,
        },
        {
          title: 'Intra-abdominal hypertension',
          content: `When an abdomen with oedematous bowel, packs, haemorrhage or ascites is closed tightly, the intra-abdominal pressure rises, impairing venous return, renal perfusion, ventilation and gut perfusion. The World Society of the Abdominal Compartment Syndrome defines intra-abdominal hypertension as a sustained pressure of 12 mmHg or more, and abdominal compartment syndrome as a sustained pressure above 20 mmHg with new organ dysfunction. Pressure is measured through the bladder catheter with the patient supine at end-expiration, using a small saline instillation.

| Grade of intra-abdominal hypertension | Pressure |
|---|---|
| Grade I | 12–15 mmHg |
| Grade II | 16–20 mmHg |
| Grade III | 21–25 mmHg |
| Grade IV | Above 25 mmHg |

Signs include a tense, distended abdomen, falling urine output, rising airway pressures and hypotension. Treatment includes nasogastric and rectal decompression, sedation and analgesia, avoidance of fluid overload, drainage of ascites, and ultimately decompressive laparotomy with the abdomen left open. Recognising when not to close the fascia is part of mature surgical judgement.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `The principles of incision and closure are universal, but their application changes with the patient and the setting. Children, pregnant women, elderly patients and the obese each present particular challenges, and practice in Nigerian and other resource-limited hospitals brings its own patterns of disease and constraints.`,
      subsections: [
        {
          title: 'Infants and children',
          content: `The infant abdomen is relatively wide and short, with a large liver and a shallow pelvis, and the bladder is an abdominal organ in early life. Transverse incisions are therefore favoured: the transverse supraumbilical incision for neonatal laparotomy, the right upper quadrant transverse or periumbilical incision for pyloromyotomy, and a skin crease groin incision for herniotomy. Transverse incisions in children heal well, cause less pain and dehisce rarely. The linea alba is thin and the abdominal wall weak in neonates, so care is taken at closure, usually with layered absorbable sutures. Umbilical incisions are favoured for laparoscopic access and give an almost invisible scar.

For antibiotic prophylaxis, cefazolin 30 mg/kg IV (to a maximum of the adult dose) is a commonly used regimen, with metronidazole where bowel is opened, but follow local paediatric guidelines. In Nigerian practice, common paediatric indications for laparotomy include intussusception, typhoid perforation, complicated appendicitis and congenital anomalies; late presentation with sepsis and malnutrition increases the risk of wound complications.`,
        },
        {
          title: 'Pregnancy',
          content: `Non-obstetric surgery in pregnancy, most commonly for appendicitis, requires attention to the enlarging uterus. In later pregnancy the appendix is classically described as displaced upward and laterally by the uterus (imaging studies suggest the upward shift is often less than once taught, and it varies), so an open incision should be placed over the point of maximal tenderness rather than at McBurney’s point, or a midline incision used if the diagnosis is uncertain. Laparoscopy is considered safe in all trimesters by international guidance, with open entry or a Veress entry placed above the uterine fundus (for example at Palmer’s point), lower insufflation pressures, and left lateral tilt to avoid aortocaval compression. Obstetric involvement is essential and fetal monitoring should be arranged according to gestation.

Caesarean section is among the commonest major abdominal operations in many Nigerian hospitals. The Pfannenstiel and Joel-Cohen incisions are standard; a vertical midline is reserved for situations such as extreme urgency in some units, very preterm or abnormal placentation where a classical uterine incision may be needed, or when wider exposure is anticipated.`,
        },
        {
          title: 'The elderly and the obese',
          content: `Elderly patients heal more slowly, are more likely to be malnourished, anaemic or on steroids, and are more susceptible to pulmonary complications and delirium from pain. Transverse incisions and good regional analgesia (epidural, transversus abdominis plane or rectus sheath blocks) help protect breathing. The decision for laparotomy must weigh frailty and goals of care.

In the obese, the incision should avoid the moist fold beneath the panniculus. Exposure is harder, wound infection, seroma and dehiscence are more frequent, and incisional hernia rates are substantially higher. Careful haemostasis, gentle tissue handling, small-bites closure with an adequate suture length, and consideration of prophylactic mesh in elective high-risk cases are recommended. Weight-based antibiotic dosing is important.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In Nigeria and much of West Africa, abdominal incisions are made most often in emergencies: typhoid intestinal perforation, perforated peptic ulcer, complicated appendicitis, abdominal trauma, strangulated hernia, sigmoid volvulus and late-presenting intestinal obstruction. Patients frequently arrive late, dehydrated, septic and malnourished, after a period of self-medication or traditional treatment. These features increase SSI, dehiscence and hernia.

Practical points include:

- Resuscitate before incising: correct fluid deficits, start antibiotics, insert a nasogastric tube and catheter. A well-resuscitated patient tolerates a laparotomy far better.
- Use the WHO Surgical Safety Checklist routinely; it costs nothing and reduces complications.
- When polydioxanone is unavailable, monofilament nylon or polypropylene is acceptable for fascial closure; avoid catgut and silk in fascia.
- Use the small-bites principle with whatever suitable monofilament is available, and count stitches or measure remnants to confirm the ratio.
- Consider leaving the skin open with delayed primary closure in heavily contaminated wounds.
- Change gloves and instruments before closing contaminated abdomens.
- Optimise nutrition early, including enteral feeding, because hypoalbuminaemia and malnutrition impair healing.
- Teach patients and relatives to recognise wound infection and the pink discharge of dehiscence, because many will be discharged early to homes far from the hospital.
- Audit wound outcomes locally; a unit cannot reduce its SSI rate without knowing it.`,
        },
      ],
    },
  ],

  keyPoints: [
    'An ideal incision gives access, can be extended, is quick, heals strongly, preserves nerves and blood supply, is comfortable and leaves an acceptable scar; no incision does all of these perfectly.',
    'The strength of an abdominal closure lies in the aponeurosis; skin, fat and peritoneum contribute nothing to it.',
    'Above the arcuate line the rectus sheath has anterior and posterior layers; below it, all aponeuroses pass anterior to rectus and only transversalis fascia lies behind.',
    'The abdominal wall is supplied segmentally by T7 to L1, with T10 at the umbilicus; the nerves run between internal oblique and transversus and enter rectus from its lateral side.',
    'The midline incision is the standard for emergency and trauma laparotomy because it is fast, bloodless, nerve-sparing and extensible, but it has the highest incisional hernia rate.',
    'Transverse and muscle-splitting incisions are less painful, stronger and give better scars, but provide more limited access.',
    'Suture failure is usually from the suture cutting through tissue; tight sutures and large bites cause necrosis and softening, so approximate, do not strangulate.',
    'Close elective midline laparotomies with continuous slowly absorbable monofilament, small bites about 5 mm from the edge and 5 mm apart, and a suture length to wound length ratio of at least 4 to 1.',
    'Do not close the peritoneum separately, and do not use rapidly absorbable or braided non-absorbable sutures for fascial closure.',
    'Prophylactic mesh reduces incisional hernia in high-risk elective midline laparotomy, as shown in the PRIMA trial.',
    'Pink, serosanguinous discharge from a laparotomy wound around the first postoperative week means fascial dehiscence until proved otherwise.',
    'Surgical site infection is the commonest complication of abdominal incisions and is markedly more frequent in low-income settings, so prevention bundles matter most where resources are scarce.',
  ],

  examTips: [
    'When asked to compare incisions, structure your answer around the requirements of an ideal incision: access, extensibility, speed, strength, nerve preservation, pain and cosmesis.',
    'Know the composition of the rectus sheath above and below the arcuate line, and the dermatome landmarks T7 (xiphoid), T10 (umbilicus) and L1 (groin); they are favourite viva questions.',
    'Be able to describe the layers encountered in a gridiron incision in order and explain why it is a strong incision.',
    'Quote the evidence for closure: Jenkins’ rule of suture length at least four times wound length, the STITCH trial of small bites, and the PRIMA trial of prophylactic mesh.',
    'For a burst abdomen, examiners expect immediate ward management first (reassurance, moist sterile cover, analgesia, fluids, nil by mouth, senior review) before the operative plan.',
    'Use the CDC classification for SSI (superficial incisional, deep incisional, organ or space) and the wound contamination classes when discussing infection risk.',
    'In the clinical examination, always look for and comment on abdominal scars and name the probable incision and operation, because this reveals the patient’s surgical history.',
  ],

  clinicalPearls: [
    'Pink "salmon-coloured" fluid soaking the dressing of a laparotomy wound in the first week is the classic herald of a burst abdomen; open the dressing, look for a fascial gap and call your senior.',
    'Enter a previously operated abdomen by extending the incision into virgin territory beyond the old scar, then work back under vision.',
    'In the lower abdomen, always ensure the bladder is empty and open the peritoneum at the upper end of the wound.',
    'Count your stitches: a 20 cm midline closed with small bites needs roughly 40 bites, about two per centimetre; if you used only ten, the bites were too large or too far apart.',
    'In a neonate, a transverse supraumbilical incision gives access to virtually the whole abdomen.',
    'A tender spot at the lateral edge of rectus that worsens on tensing the abdominal wall (Carnett’s sign) suggests anterior cutaneous nerve entrapment rather than intra-abdominal pathology.',
    'When fascia will not close without forcing, do not force it; leave the abdomen open rather than risk abdominal compartment syndrome.',
    'In an opened infected wound, always palpate the fascia with a gloved finger; a gap means impending dehiscence and needs senior review.',
  ],

  commonMistakes: [
    'Choosing a small targeted incision when the diagnosis is uncertain, leading to inadequate access or an awkward second incision.',
    'Placing a second incision parallel and close to an old scar, creating an ischaemic skin bridge that may necrose.',
    'Pulling the continuous fascial suture tight to make the wound look neat, which strangulates tissue and promotes dehiscence and hernia.',
    'Taking large bites that include fat and muscle, rather than small bites of aponeurosis, and failing to achieve a suture length of at least four times the wound length.',
    'Using rapidly absorbable sutures such as polyglactin or catgut, or braided silk, for fascial closure.',
    'Shaving the abdomen with a razor the evening before surgery, rather than clipping only if needed just before the operation.',
    'Dismissing serosanguinous wound discharge in the first postoperative week as a minor wound problem rather than recognising impending dehiscence.',
    'Attempting to push eviscerated bowel back into the abdomen on the ward instead of covering it with warm saline-soaked sterile packs and arranging return to theatre.',
  ],

  references: [
    'Williams NS, O’Connell PR, McCaskie AW, editors. Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
    'Standring S, editor. Gray’s Anatomy: The Anatomical Basis of Clinical Practice. 42nd ed. London: Elsevier; 2021.',
    'Jenkins TPN. The burst abdominal wound: a mechanical approach. British Journal of Surgery. 1976;63(11):873–876.',
    'Israelsson LA, Jonsson T. Suture length to wound length ratio and healing of midline laparotomy incisions. British Journal of Surgery. 1993;80(10):1284–1286.',
    'Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.',
    'Jairam AP, Timmermans L, Eker HH, et al. Prevention of incisional hernia with prophylactic onlay and sublay mesh reinforcement versus primary suture only in midline laparotomies (PRIMA): 2-year follow-up of a multicentre, double-blind, randomised controlled trial. Lancet. 2017;390(10094):567–576.',
    'Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.',
    'Deerenberg EB, Henriksen NA, Antoniou GA, et al. Updated guideline for closure of abdominal wall incisions from the European and American Hernia Societies. British Journal of Surgery. 2022;109(12):1239–1250.',
    'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.',
    'GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infectious Diseases. 2018;18(5):516–525.',
    'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Medicine. 2013;39(7):1190–1206.',
    'NIHR Global Research Health Unit on Global Surgery. Routine sterile glove and instrument change at the time of abdominal wound closure to prevent surgical site infection (ChEETAh): a pragmatic, cluster-randomised trial in seven low-income and middle-income countries. Lancet. 2022;400(10365):1767–1776.',
    'Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. New England Journal of Medicine. 2009;360(5):491–499.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 28-year-old man is brought in 30 minutes after a stab wound to the abdomen. His pulse is 130/min, blood pressure 80/50 mmHg despite two litres of crystalloid, and the abdomen is distended. He is taken straight to theatre. Which incision is most appropriate?',
      options: [
        'Bilateral subcostal (rooftop) incision',
        'Long midline incision from xiphoid to pubis',
        'Right paramedian incision',
        'Transverse supraumbilical incision',
        'Incision extending the stab wound itself',
      ],
      correctAnswer: 1,
      explanation: 'In an unstable trauma patient, the priorities are speed and access to all four quadrants and the retroperitoneum. A long midline incision is the fastest to open, almost bloodless, and can be extended. A rooftop incision is slow and gives poor pelvic access. A paramedian incision is slower and limits access to the opposite side. A transverse incision restricts upper and pelvic access, and extending the stab wound gives unpredictable, inadequate exposure.',
    },
    {
      id: 'q2',
      question: 'During a lower midline laparotomy, a medical student notices that the incision has exposed vertical red muscle fibres instead of a clear white line. Which anatomical feature best explains this finding?',
      options: [
        'The rectus sheath has no anterior layer below the arcuate line',
        'The tendinous intersections are adherent to the posterior sheath',
        'The pyramidalis muscle always covers the lower linea alba',
        'The linea alba is very narrow below the umbilicus',
        'The external oblique muscle extends to the midline below the umbilicus',
      ],
      correctAnswer: 3,
      explanation: 'The linea alba is broad above the umbilicus but very narrow below it, so a lower midline incision commonly opens one rectus sheath and exposes muscle fibres. Below the arcuate line it is the posterior, not the anterior, layer that is deficient. Tendinous intersections adhere to the anterior sheath. Pyramidalis is inconstant and small, and the external oblique becomes aponeurotic well lateral to the midline, so it does not explain muscle in the wound.',
    },
    {
      id: 'q3',
      question: 'A 35-year-old woman develops a tender spot at the lateral edge of her right rectus muscle six months after an appendicectomy extended medially. The tenderness increases when she lifts her head and shoulders off the couch with the examining finger on the spot. What is the most likely diagnosis?',
      options: [
        'Anterior cutaneous nerve entrapment',
        'Incisional hernia at the medial end of the scar',
        'Chronic recurrent appendicitis of a stump',
        'Rectus sheath haematoma',
        'Ovarian cyst causing referred pain',
      ],
      correctAnswer: 0,
      explanation: 'Pain that increases when the abdominal wall is tensed (a positive Carnett’s sign) suggests an abdominal wall source, and a localised tender spot at the lateral rectus edge is typical of anterior cutaneous nerve entrapment. An incisional hernia would present with a bulge on coughing. Stump appendicitis and an ovarian cyst are intra-abdominal, so tensing the wall should reduce tenderness. A rectus sheath haematoma is acute, painful and usually follows anticoagulation or trauma.',
    },
    {
      id: 'q4',
      question: 'You are closing a 20 cm elective midline laparotomy. Which closure technique is best supported by current evidence for reducing incisional hernia?',
      options: [
        'Interrupted polyglactin sutures 1 cm from the edge and 1 cm apart',
        'Continuous nylon with bites 2 cm from the edge, plus retention sutures',
        'Continuous slowly absorbable monofilament, bites 5 mm from the edge and 5 mm apart',
        'Layered closure of peritoneum then linea alba with chromic catgut',
        'Continuous polydioxanone with bites 1 cm from the edge, pulled tight to evert the edges',
      ],
      correctAnswer: 2,
      explanation: 'The STITCH trial showed that continuous small bites with slowly absorbable monofilament, about 5 mm from the edge and 5 mm apart, reduced incisional hernia compared with large bites. Rapidly absorbable polyglactin and catgut lose strength too early. European and American Hernia Society guidance favours small bites over large bites, and routine retention sutures have no proven benefit. Pulling the suture tight strangulates tissue, which causes necrosis and cut-through, so it increases failure.',
    },
    {
      id: 'q5',
      question: 'A 62-year-old man is on the fifth day after an emergency laparotomy for a perforated duodenal ulcer. The nurse reports that his dressing is soaked with pink serous fluid, but the skin sutures look intact. What is the most likely explanation?',
      options: [
        'Superficial surgical site infection',
        'A normal seroma that requires no action',
        'Anastomotic leak from a duodenal repair',
        'Subcutaneous haematoma',
        'Fascial dehiscence with peritoneal fluid leaking through the wound',
      ],
      correctAnswer: 4,
      explanation: 'Serosanguinous, salmon-coloured discharge from an apparently intact wound in the first week is the classic warning sign of fascial dehiscence, as peritoneal fluid escapes through the fascial gap. Superficial infection produces erythema and pus. A seroma is usually clear and straw coloured and should not be dismissed in this setting. A duodenal leak gives bile-stained fluid and peritonitis. A haematoma produces dark blood and swelling, not thin pink fluid.',
    },
    {
      id: 'q6',
      question: 'On the ward, the nurse calls you because a patient’s laparotomy wound has opened and loops of small bowel are visible on the abdominal wall. What is the most appropriate immediate action?',
      options: [
        'Gently replace the bowel into the abdomen and apply a tight binder',
        'Apply a dry gauze dressing and arrange a CT scan of the abdomen',
        'Cover the bowel with warm saline-soaked sterile packs, give analgesia and inform the senior surgeon',
        'Suture the skin over the bowel under local anaesthesia at the bedside',
        'Start oral fluids and observe for 24 hours before deciding',
      ],
      correctAnswer: 2,
      explanation: 'A burst abdomen requires calm reassurance, coverage of the bowel with warm, moist sterile packs to prevent drying and contamination, analgesia, nil by mouth, intravenous fluids and urgent senior review for return to theatre. Pushing bowel back on the ward risks injury and contamination. Dry gauze adheres to bowel and damages the serosa. Bedside skin closure is unsafe and fails. Delay and oral fluids are inappropriate for evisceration.',
    },
    {
      id: 'q7',
      question: 'A 24-year-old woman with a clinical diagnosis of acute appendicitis is to have an open appendicectomy. Which incision gives the best combination of access, strength and cosmesis?',
      options: [
        'Lanz incision',
        'Lower midline incision',
        'Right paramedian incision',
        'Pfannenstiel incision',
        'Right subcostal incision',
      ],
      correctAnswer: 0,
      explanation: 'The Lanz incision is a transverse skin crease incision over McBurney’s point, with a muscle-splitting deep approach identical to the gridiron. It is strong, comfortable and gives a good scar. A lower midline is used when diagnosis is uncertain or peritonitis is generalised, but it herniates more. Paramedian incisions are obsolete. A Pfannenstiel gives poor access to the caecum, and a subcostal incision is too high for a normally placed appendix.',
    },
    {
      id: 'q8',
      question: 'In a gridiron incision, which layer is encountered immediately after the external oblique aponeurosis has been split in the line of its fibres?',
      options: [
        'Transversalis fascia',
        'Transversus abdominis muscle',
        'Posterior rectus sheath',
        'Parietal peritoneum',
        'Internal oblique muscle',
      ],
      correctAnswer: 4,
      explanation: 'The layers in a gridiron incision are skin, subcutaneous fat, external oblique aponeurosis, internal oblique muscle, transversus abdominis, transversalis fascia, extraperitoneal fat and peritoneum. The internal oblique, whose fibres run roughly at right angles to the external oblique, lies immediately deep to it. Transversus and transversalis fascia lie deeper. The posterior rectus sheath is a medial structure not seen in a standard gridiron, and peritoneum is the last layer.',
    },
    {
      id: 'q9',
      question: 'Several years after an open appendicectomy through a muscle-splitting incision, a man develops a direct inguinal hernia on the same side. Injury to which nerve during the original operation is most likely to have contributed?',
      options: [
        'Genitofemoral nerve',
        'Iliohypogastric nerve',
        'Lateral cutaneous nerve of the thigh',
        'Obturator nerve',
        'Subcostal nerve',
      ],
      correctAnswer: 1,
      explanation: 'The iliohypogastric nerve (L1) crosses the muscle layers of the gridiron field and supplies the lower fibres of internal oblique and transversus, which reinforce the posterior wall of the inguinal canal. Injury weakens this area and has been linked to direct hernia (some texts also implicate the ilioinguinal nerve, which is not offered). The genitofemoral nerve lies on psoas, the lateral cutaneous nerve of the thigh is near the anterior superior iliac spine below the field, the obturator nerve is in the pelvis, and the subcostal nerve is higher.',
    },
    {
      id: 'q10',
      question: 'A house officer measures the length of a midline wound (25 cm) before closure and calculates that 75 cm of suture was used for the fascial closure. What does this imply?',
      options: [
        'The closure is ideal because the ratio exceeds two to one',
        'The closure is ideal because the ratio is exactly three to one',
        'The suture was too long and will cause excess knots',
        'The ratio is below four to one, implying bites were too few or too large',
        'The ratio is irrelevant provided the suture is slowly absorbable',
      ],
      correctAnswer: 3,
      explanation: 'A suture length of 75 cm for a 25 cm wound gives a ratio of three to one, below the recommended minimum of four to one derived from Jenkins’ work and confirmed by Israelsson. A low ratio means bites were too few, too far apart or too tight, and is associated with higher hernia rates. A ratio of two or three is not ideal. Suture length does not determine the number of knots, and material alone does not compensate for poor geometry.',
    },
    {
      id: 'q11',
      question: 'A 3-day-old neonate with bilious vomiting is taken to theatre for suspected malrotation with volvulus. Which incision is most commonly used?',
      options: [
        'Right transverse supraumbilical incision',
        'Upper midline incision',
        'Pfannenstiel incision',
        'Right paramedian incision',
        'Lanz incision',
      ],
      correctAnswer: 0,
      explanation: 'In neonates the abdomen is wider than it is long, so a transverse supraumbilical incision gives access to virtually the entire peritoneal cavity, heals well and dehisces rarely. An upper midline gives poor access in this proportion of abdomen and herniates more. A Pfannenstiel is a pelvic incision. Paramedian incisions are obsolete, and a Lanz incision gives access only to the right iliac fossa, insufficient for a Ladd procedure.',
    },
    {
      id: 'q12',
      question: 'A woman undergoing elective hysterectomy through a Pfannenstiel incision is reviewed three months later with sharp, burning pain radiating into the labium majus at the lateral end of her scar. Which structure is most likely to be involved?',
      options: [
        'Femoral nerve',
        'Inferior epigastric artery',
        'Ilioinguinal nerve',
        'Pudendal nerve',
        'Lateral cutaneous nerve of the thigh',
      ],
      correctAnswer: 2,
      explanation: 'The ilioinguinal and iliohypogastric nerves can be entrapped at the lateral ends of a Pfannenstiel incision, causing burning pain radiating to the groin and labium. The femoral nerve is at risk from deep lateral retractor blades, producing quadriceps weakness rather than labial pain. The inferior epigastric artery is a vessel and causes bleeding, not neuropathic pain. The pudendal nerve is perineal, and the lateral cutaneous nerve of the thigh supplies the lateral thigh.',
    },
    {
      id: 'q13',
      question: 'A 55-year-old woman with a BMI of 34 is to undergo an elective midline laparotomy for colon cancer. Which additional measure at closure has been shown in a randomised trial to reduce incisional hernia in such high-risk patients?',
      options: [
        'Separate closure of the peritoneum',
        'Subcutaneous suction drain',
        'Routine full-thickness retention sutures',
        'Interrupted figure-of-eight fascial sutures',
        'Prophylactic mesh reinforcement',
      ],
      correctAnswer: 4,
      explanation: 'The PRIMA trial randomised high-risk patients (abdominal aortic aneurysm or BMI of 27 or more) to primary suture, onlay mesh or sublay mesh, and found significantly fewer incisional hernias at two years with mesh. Peritoneal closure has no benefit. Subcutaneous drains do not reduce infection or hernia. Routine retention sutures are not recommended, and interrupted fascial sutures have not been shown superior to continuous closure.',
    },
    {
      id: 'q14',
      question: 'A 40-year-old woman with a previous lower midline scar from a myomectomy now requires a laparotomy for adhesive small bowel obstruction. What is the safest way to enter the peritoneum?',
      options: [
        'Incise through the centre of the old scar with a scalpel',
        'Make a new parallel paramedian incision 2 cm from the old scar',
        'Use a Pfannenstiel incision below the old scar',
        'Extend the incision beyond the old scar and enter through virgin tissue',
        'Insert a Veress needle at the umbilicus and proceed laparoscopically',
      ],
      correctAnswer: 3,
      explanation: 'Adhesions are densest beneath an old scar. Extending the incision into previously unoperated tissue allows safe peritoneal entry, after which adhesions under the scar are divided under vision. Incising directly through the scar risks enterotomy. A parallel incision close to the old scar risks ischaemia of the intervening skin. A Pfannenstiel gives poor access to the small bowel, and blind Veress insertion at a scarred umbilicus with distended bowel is hazardous.',
    },
    {
      id: 'q15',
      question: 'During a laparoscopic appendicectomy, brisk bleeding occurs from a left iliac fossa port placed just lateral to the rectus sheath. Which vessel is most likely injured?',
      options: [
        'Superficial circumflex iliac artery',
        'Inferior epigastric artery',
        'Deep circumflex iliac artery',
        'External iliac artery',
        'Superior epigastric artery',
      ],
      correctAnswer: 1,
      explanation: 'The inferior epigastric artery arises from the external iliac artery and ascends lateral to the rectus before entering the sheath, so lateral lower abdominal ports placed near the rectus edge commonly injure it. The superficial circumflex iliac is small and superficial. The deep circumflex iliac runs along the iliac crest, more laterally. External iliac injury is a deep vascular catastrophe at primary entry, and the superior epigastric supplies the upper abdomen.',
    },
    {
      id: 'q16',
      question: 'A 7-year-old child has a laparotomy for typhoid ileal perforation with extensive faecal contamination. The fascia is closed. What is the most appropriate management of the skin and subcutaneous tissue?',
      options: [
        'Subcuticular absorbable closure and a waterproof dressing',
        'Tight interrupted nylon skin sutures and a pressure dressing',
        'Skin staples and removal of the dressing at 24 hours',
        'Closure of the subcutaneous fat with catgut, then skin with silk',
        'Leave the skin open and consider delayed primary closure',
      ],
      correctAnswer: 4,
      explanation: 'A dirty wound after faecal peritonitis carries a very high risk of SSI. Leaving skin and fat open, with delayed primary closure after a few days if the wound is clean, is a widely used option in resource-limited settings. Primary subcuticular closure, staples or tight interrupted sutures trap contaminated tissue. Subcutaneous closure does not reduce infection and silk is a braided material that harbours bacteria.',
    },
    {
      id: 'q17',
      question: 'Which statement best describes the composition of the rectus sheath below the arcuate line?',
      options: [
        'All three flat muscle aponeuroses pass anterior to rectus; only transversalis fascia lies behind',
        'The internal oblique aponeurosis splits to enclose the rectus muscle',
        'The transversus aponeurosis forms the posterior layer of the sheath',
        'The external oblique aponeurosis passes behind the rectus',
        'There is no anterior sheath; the rectus lies directly under subcutaneous fat',
      ],
      correctAnswer: 0,
      explanation: 'Below the arcuate line, the aponeuroses of external oblique, internal oblique and transversus all pass in front of the rectus, which therefore rests posteriorly on transversalis fascia, extraperitoneal fat and peritoneum. The split of internal oblique to enclose the rectus occurs above the arcuate line, where transversus contributes to the posterior layer. External oblique always passes anteriorly, and the anterior sheath is present throughout.',
    },
    {
      id: 'q18',
      question: 'A 70-year-old man with chronic obstructive pulmonary disease requires an elective open cholecystectomy because laparoscopy is not available. Which incision is most likely to give good access while limiting postoperative respiratory compromise?',
      options: [
        'Long midline incision from xiphoid to pubis',
        'Left subcostal incision',
        'Right lateral paramedian incision',
        'Right subcostal (Kocher) incision with regional analgesia',
        'Mercedes-Benz incision',
      ],
      correctAnswer: 3,
      explanation: 'A right subcostal incision gives direct access to the gallbladder and bile ducts. Combined with good regional analgesia, such as rectus sheath or transversus abdominis plane blocks, it limits pain-related respiratory compromise. A full-length midline is unnecessarily large and painful. A left subcostal approach is on the wrong side. A paramedian is slower and offers no respiratory advantage, and a Mercedes-Benz incision is far larger than required.',
    },
    {
      id: 'q19',
      question: 'On the second day after a tight fascial closure following a laparotomy for gross bowel distension, a ventilated patient in the intensive care unit has a tense abdomen, urine output of 10 mL/h and rising ventilator airway pressures. Bladder pressure is 26 mmHg. What is the most appropriate definitive management?',
      options: [
        'Increase intravenous fluid boluses to improve urine output',
        'Start furosemide infusion and recheck pressure in 12 hours',
        'Decompressive laparotomy with the abdomen left open',
        'Insert a rectal tube and continue observation only',
        'Increase the positive end-expiratory pressure and continue sedation',
      ],
      correctAnswer: 2,
      explanation: 'A sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction (oliguria, raised airway pressures) defines abdominal compartment syndrome. When medical measures fail or the pressure is this high, decompressive laparotomy with an open abdomen is definitive. Fluid boluses worsen bowel oedema. Diuretics do not treat the cause. A rectal tube is a useful adjunct but insufficient alone, and increasing PEEP does not relieve intra-abdominal pressure.',
    },
    {
      id: 'q20',
      question: 'A house officer is preparing a patient for an elective colectomy. Which preoperative practice is most consistent with WHO guidance for preventing surgical site infection?',
      options: [
        'Shave the abdomen with a razor the night before surgery',
        'Clip hair only if necessary and use alcohol-based chlorhexidine skin preparation',
        'Give the prophylactic antibiotic after skin closure',
        'Continue prophylactic antibiotics for five days after surgery',
        'Prepare the skin with aqueous povidone-iodine and drape immediately while wet',
      ],
      correctAnswer: 1,
      explanation: 'WHO guidance advises against razors, recommending clipping only if hair must be removed, and recommends alcohol-based antiseptic preparation, preferably chlorhexidine. Shaving causes microabrasions colonised by bacteria. Antibiotics must be given before incision, within about 60 minutes, not after closure. Extending prophylaxis after surgery is not recommended. Alcohol-based solutions are preferred to aqueous ones, and must be allowed to dry before draping to avoid diathermy fires.',
    },
    {
      id: 'q21',
      question: 'Why is a vertical midline incision more prone to incisional hernia than a transverse incision of similar length?',
      options: [
        'The linea alba has a richer blood supply that delays healing',
        'Vertical incisions divide more segmental nerves',
        'Vertical incisions cannot be closed with continuous sutures',
        'The linea alba fibres run mainly transversely and lateral muscle pull separates the edges',
        'The peritoneum is thicker in the midline and heals poorly',
      ],
      correctAnswer: 3,
      explanation: 'The fibres of the linea alba run mainly transversely and obliquely, so a vertical incision cuts across most of them, and the lateral pull of the oblique and transversus muscles tends to separate the edges. A transverse incision runs with the fibres and is pulled together. The linea alba is relatively avascular. A midline incision divides almost no nerves. Vertical incisions are closed with continuous sutures, and peritoneum contributes nothing to strength.',
    },
    {
      id: 'q22',
      question: 'A 30-year-old woman at 30 weeks of gestation has signs of acute appendicitis. An open operation is planned. Where should the incision be placed?',
      options: [
        'At McBurney’s point as in a non-pregnant patient',
        'Over the point of maximal tenderness, which is often higher than McBurney’s point',
        'Through a Pfannenstiel incision to avoid the uterus',
        'Through a left paramedian incision',
        'Through a loin incision with the patient prone',
      ],
      correctAnswer: 1,
      explanation: 'In later pregnancy the enlarging uterus tends to displace the appendix upward, so an open incision should be centred on the point of maximal tenderness, or a midline used if the diagnosis is uncertain. McBurney’s point may be far from the appendix at 30 weeks. A Pfannenstiel incision lies over the gravid uterus and gives no access to the appendix. A left paramedian is on the wrong side, and a prone loin incision is inappropriate.',
    },
    {
      id: 'q23',
      question: 'Which suture material is least suitable for closure of the linea alba after an emergency laparotomy?',
      options: [
        'Polydioxanone',
        'Monofilament nylon',
        'Polypropylene',
        'Polyglyconate',
        'Chromic catgut',
      ],
      correctAnswer: 4,
      explanation: 'Fascia heals slowly and depends on the suture for several weeks. Chromic catgut is rapidly absorbed and loses strength far too early, and its use in fascia is associated with dehiscence and hernia. Polydioxanone and polyglyconate are slowly absorbable monofilaments recommended for closure. Nylon and polypropylene are non-absorbable monofilaments that provide lasting strength, at the cost of more pain and sinuses, and remain acceptable alternatives in resource-limited settings.',
    },
    {
      id: 'q24',
      question: 'A patient has had a laparoscopic sigmoid colectomy. The surgeon must choose an extraction site for the specimen. Which choice is associated with the lowest risk of incisional hernia?',
      options: [
        'Pfannenstiel incision',
        'Periumbilical midline incision',
        'Upper midline incision',
        'Extension of the left iliac fossa port vertically',
        'Extension of the umbilical port vertically',
      ],
      correctAnswer: 0,
      explanation: 'A Pfannenstiel incision divides the aponeurosis transversely along its fibres and opens the peritoneum vertically, so the layers cross and it rarely herniates. Studies of extraction sites show substantially lower incisional hernia rates than with midline or periumbilical extraction. Vertical umbilical and periumbilical extensions weaken an inherently weak point. An upper midline is far from the specimen and also herniates, and a vertical lateral extension divides nerves and muscle.',
    },
    {
      id: 'q25',
      question: 'A 25-year-old Nigerian woman with a history of keloid scars after ear piercing requires an elective gynaecological laparotomy for a benign ovarian cyst. Which approach best minimises her risk of a disfiguring scar while giving adequate access?',
      options: [
        'Lower midline incision closed with tight interrupted nylon',
        'Paramedian incision closed in layers',
        'Pfannenstiel incision with tension-free subcuticular closure',
        'Long midline incision with staples',
        'Pfannenstiel incision closed with tight interrupted silk skin sutures',
      ],
      correctAnswer: 2,
      explanation: 'A Pfannenstiel incision lies along skin tension lines and within the hair-bearing area, giving the best scar, and provides good access to a benign ovarian mass. Tension-free subcuticular closure reduces stimuli for keloid formation. Vertical incisions cross tension lines and stretch. Tight sutures, staples and braided silk increase tension, reaction and track marks, all of which worsen scarring in a keloid-prone patient.',
    },
  ],
};

export default article;
