import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Anatomy Essentials: Landmarks and Relations for Safe Surgery`,

  overview: `Surgery is applied anatomy. Almost every serious iatrogenic injury a surgeon causes, the transected common bile duct, the divided recurrent laryngeal nerve, the ligated ureter, the spinal accessory nerve cut during a "simple" node biopsy, the femoral artery punctured above the inguinal ligament, is at heart an error of anatomical recognition. The operator was looking at a structure and believed it to be something else, or did not know that something important lay just beneath the tissue being divided. Good surgeons are not those who never meet difficult anatomy; they are those who know where the danger lies before they begin, recognise when the field no longer looks as it should, and stop.

This lecture is not a replacement for a regional anatomy textbook. It is a surgeon's selection: the landmarks, relations, triangles, planes and variants that matter most often in general surgical practice and in the final MBBS, WACS and NPMCN examinations. It is organised by region, and for each region it asks three questions. What must I be able to find? What can I injure? How do I avoid injuring it, and what do I do if I have?

The regions covered are the anterior abdominal wall and its incisions; the inguinal canal and the myopectineal orifice, from both the open and the laparoscopic view; the femoral triangle and femoral canal; the peritoneal cavity, lesser sac and hepatoduodenal ligament; the biliary tree and the hepatocystic triangle; the arterial supply and venous drainage of the gut; the retroperitoneum and its trauma zones; the pelvis, rectum and anal canal; the neck, including the thyroid bed; the axilla; the chest wall for tube thoracostomy and decompression; and the limbs, where compartments, nerves at fracture sites and emergency vascular access are the practical concerns. Throughout, attention is paid to anatomical variation, to the different anatomy of children, pregnant women and the elderly, and to practice in settings such as ours, where intraoperative cholangiography, nerve monitoring and CT angiography are not always available and the surgeon's anatomical knowledge is often the only safety net.

The diseases that bring patients to the operating table in Nigeria shape which anatomy we use most. Inguinal hernia is among the commonest elective general surgical operations in West Africa, and large, long-standing scrotal hernias distort the canal. Typhoid ileal perforation, uncommon in high-income countries, remains a frequent emergency here and demands knowledge of the terminal ileum. Tuberculous and lymphomatous cervical lymphadenopathy keeps the posterior triangle under the knife. Large multinodular goitres stretch and displace the recurrent laryngeal nerve. Breast cancer presents late, often with advanced axillary disease. Road traffic injury fills the trauma theatre with retroperitoneal haematomas and limb compartment syndromes. The anatomy below is chosen with this case mix in mind.`,

  learningObjectives: [
    `Describe the layers of the anterior abdominal wall, the composition of the rectus sheath above and below the arcuate line, and the course of its nerves and vessels, and use this to choose and close abdominal incisions safely.`,
    `Describe the boundaries and contents of the inguinal canal, femoral triangle and femoral canal, distinguish direct, indirect and femoral hernias anatomically, and identify the danger zones of laparoscopic groin repair.`,
    `Define the hepatocystic triangle and the critical view of safety, list the common biliary and hepatic arterial variants, and explain how bile duct injury occurs and is prevented.`,
    `Outline the arterial supply and venous drainage of the foregut, midgut and hindgut, including the watershed areas of the colon and the portosystemic anastomoses.`,
    `Describe the retroperitoneal zones used in trauma and the visceral rotation manoeuvres that expose the aorta, inferior vena cava, duodenum and kidneys.`,
    `Trace the course of the ureter and the pelvic autonomic nerves and identify the points at which they are injured during pelvic and colorectal surgery.`,
    `Describe the surgical anatomy of the neck and thyroid bed, including the recurrent and superior laryngeal nerves, the parathyroid glands, the spinal accessory nerve in the posterior triangle and the landmarks for the facial nerve trunk in parotid surgery.`,
    `Describe the boundaries, nodal levels and nerves of the axilla, the safe triangle for chest drain insertion, and the compartments and vulnerable nerves of the limbs.`,
  ],

  sections: [
    {
      title: `Principles: Planes, Landmarks and Variation`,
      content: `Three ideas run through all of surgical anatomy: planes, landmarks and variation. Mastering them is more useful than memorising long lists.`,
      subsections: [
        {
          title: `Surgical planes`,
          content: `Most safe dissection follows planes that were created during embryological development, when organs rotated and their mesenteries fused to the posterior abdominal wall or to each other. These fusion planes are relatively free of large vessels and nerves, so dissection within them is bloodless and preserves the structures on either side. Examples are the plane between the mesocolon and the retroperitoneum (Toldt's fascia) used in colonic mobilisation, the plane outside the mesorectal fascia used in total mesorectal excision, the plane between the gallbladder and the cystic plate, the capsular plane of the thyroid, and the plane between the posterior rectus sheath and the rectus muscle used in many hernia repairs.

The practical rule is simple. If dissection becomes bloody, if fat appears where there should be areolar tissue, or if a structure appears that should not be there, the surgeon has probably left the plane. The right response is to stop, re-establish orientation from a known landmark, and re-enter the correct plane, not to push on.`,
        },
        {
          title: `Surface anatomy and transverse planes`,
          content: `Surface landmarks let the surgeon place incisions, ports, drains and needles accurately before the skin is opened, and they remain the basis of clinical examination.

| Landmark or plane | Definition | Structures related to it |
|---|---|---|
| Transpyloric plane | Halfway between jugular notch and pubic symphysis, roughly at the tips of the ninth costal cartilages | Pylorus (variable), neck of pancreas, origin of superior mesenteric artery, renal hila, duodenojejunal flexure nearby, fundus of gallbladder at the right costal margin |
| Subcostal plane | Across the lowest points of the tenth costal cartilages | Third part of duodenum, origin of inferior mesenteric artery nearby |
| Supracristal plane | Across the highest points of the iliac crests | Aortic bifurcation; the usual landmark for lumbar puncture below the spinal cord |
| McBurney's point | Junction of the lateral and middle thirds of the line from anterior superior iliac spine to umbilicus | Approximate surface marking of the base of the appendix |
| Midinguinal point | Midway between anterior superior iliac spine and pubic symphysis | Femoral artery pulse |
| Midpoint of the inguinal ligament | Midway between anterior superior iliac spine and pubic tubercle | Deep inguinal ring lies just above it |
| Gallbladder fundus | Where the lateral border of the right rectus meets the costal margin | Murphy's sign is elicited here |

Surface markings are approximate. Body habitus, posture, pregnancy and pathology move viscera, and imaging or direct vision should confirm the position of a structure whenever a needle or knife depends on it.`,
        },
        {
          title: `Anatomical variation`,
          content: `Textbook anatomy describes the commonest arrangement, not the only one. Variation is especially frequent in arteries (hepatic, cystic, renal, obturator), in ducts (accessory and aberrant bile ducts) and in nerves (the non-recurrent laryngeal nerve). Because variants are individually uncommon but collectively frequent, a surgeon who operates often will meet them regularly. The safe principle is never to divide a structure until it has been positively identified along its course, not merely at one point. "It is probably the cystic duct" is not identification.

Variants are best anticipated from preoperative imaging when it exists, recognised at operation by tracing structures, and recorded in the operation note so that the next surgeon knows. When a variant is found that has been divided or damaged, it should be documented and the patient told.`,
        },
      ],
    },
    {
      title: `The Anterior Abdominal Wall and Incisions`,
      content: `The anterior abdominal wall is opened in almost every abdominal operation, and its anatomy decides where incisions go, how they are closed and why some of them fail.`,
      subsections: [
        {
          title: `Layers of the wall`,
          content: `From superficial to deep, the wall consists of skin; superficial fascia, with a fatty layer (Camper's fascia) and a deeper membranous layer (Scarpa's fascia); the three flat muscles, external oblique, internal oblique and transversus abdominis, with their aponeuroses; transversalis fascia; extraperitoneal fat; and parietal peritoneum. In the midline the aponeuroses interlace to form the linea alba, and on either side the rectus abdominis lies within the rectus sheath.

Scarpa's fascia is continuous below with the membranous layer of the perineum (Colles' fascia) and the dartos of the scrotum, and it fuses with the fascia lata just below the inguinal ligament. This explains why urine extravasated from a ruptured bulbar urethra tracks into the scrotum, perineum and anterior abdominal wall but not into the thigh. Scarpa's fascia is also the layer closed in the groin and in abdominoplasty to reduce dead space.`,
        },
        {
          title: `The rectus sheath and the arcuate line`,
          content: `The composition of the rectus sheath changes at two levels.

| Level | Anterior wall | Posterior wall |
|---|---|---|
| Above the costal margin | External oblique aponeurosis | No sheath; rectus lies on the costal cartilages |
| Costal margin to arcuate line | External oblique aponeurosis and anterior lamina of internal oblique aponeurosis | Posterior lamina of internal oblique aponeurosis and transversus aponeurosis |
| Below the arcuate line | All three aponeuroses | Transversalis fascia only, then extraperitoneal fat and peritoneum |

The arcuate line lies roughly a third to half of the way from the umbilicus to the pubic symphysis. Below it the posterior sheath is weak, which matters in three ways: a rectus sheath haematoma from a torn inferior epigastric vessel spreads freely below the line and can present as a tender lower abdominal mass mimicking an acute abdomen; posterior component separation and retromuscular mesh placement must account for the change; and in laparoscopic preperitoneal hernia repair the space below the arcuate line is entered easily.`,
        },
        {
          title: `Nerves and blood supply`,
          content: `The wall is supplied by the lower six thoracic nerves (the seventh to eleventh intercostal nerves and the subcostal nerve) and by the first lumbar nerve through its iliohypogastric and ilioinguinal branches. They run forward in the neurovascular plane between internal oblique and transversus abdominis, then pierce the posterior rectus sheath near its lateral edge to supply rectus abdominis. The dermatome at the umbilicus is the tenth thoracic. Because the nerves enter the rectus from its lateral side, a long vertical incision along the lateral border of the rectus (or a lateral paramedian incision) can denervate the muscle and cause bulging, whereas a midline incision divides no motor nerves. The transversus abdominis plane block targets this same neurovascular plane.

The arterial supply comes from the superior epigastric artery (terminal branch of the internal thoracic) and the inferior epigastric artery (from the external iliac), which anastomose within the rectus sheath behind the muscle, supplemented by the lower intercostal, subcostal, lumbar and deep circumflex iliac arteries and, superficially, the superficial epigastric and superficial circumflex iliac branches of the femoral artery. The inferior epigastric artery runs upward lateral to the rectus initially, then behind it; its perforators near the umbilicus are the basis of the deep inferior epigastric perforator flap in breast reconstruction. At laparoscopy, lateral ports should be placed under vision lateral to the rectus edge to avoid it; injury causes troublesome abdominal wall bleeding or a delayed rectus sheath haematoma.`,
        },
        {
          title: `Choosing and closing incisions`,
          content: `| Incision | Anatomy | Typical uses | Notes |
|---|---|---|---|
| Midline laparotomy | Through linea alba | Trauma, peritonitis, most emergencies | Fast, bloodless, extensible, no nerves divided; higher incisional hernia risk |
| Paramedian | Through anterior sheath, rectus retracted laterally | Now uncommon | Retracting rather than splitting rectus protects its nerves |
| Kocher (right subcostal) | Parallel to and about two fingerbreadths below the costal margin | Open cholecystectomy, biliary and liver surgery | Divides rectus and some intercostal nerves; may be extended as a rooftop |
| Transverse and Pfannenstiel | Pfannenstiel: curved skin incision above the pubis, sheath opened transversely, recti separated in the midline | Caesarean section, gynaecological and bladder surgery | Strong closure, cosmetically good, limited access |
| Gridiron and Lanz | Over McBurney's point, muscles split in the line of their fibres | Open appendicectomy | Iliohypogastric and ilioinguinal nerves at risk at the lower end |
| Rutherford Morison | Oblique, extending a gridiron upwards and laterally | Retrocaecal appendix, extraperitoneal access to the iliac vessels and ureter | Divides muscles |

Midline wounds fail mainly because sutures cut through the linea alba or because too little suture is used. The principles of modern closure follow from that anatomy: a continuous slowly absorbable monofilament, a suture length at least four times the wound length (Jenkins' rule), and, from the STITCH trial, small bites placed about 5 mm from the wound edge and about 5 mm apart in the aponeurosis only, which reduced incisional hernia compared with large bites. Including muscle and fat in the bite does not add strength.

The linea semilunaris, the lateral border of the rectus sheath, is where the Spigelian aponeurosis lies; Spigelian hernias occur here, usually near the arcuate line, and are often interparietal, lying beneath the external oblique and therefore difficult to feel.`,
        },
      ],
    },
    {
      title: `The Inguinal Canal and Groin Hernia`,
      content: `Groin hernia surgery is the commonest elective operation many West African surgeons perform. Recurrence, chronic pain, testicular atrophy and vascular injury all follow from anatomical errors.`,
      subsections: [
        {
          title: `Boundaries and contents of the canal`,
          content: `The inguinal canal is an oblique intermuscular passage about 4 cm long in the adult, running from the deep inguinal ring to the superficial inguinal ring. The deep ring is an opening in the transversalis fascia just above the midpoint of the inguinal ligament, immediately lateral to the inferior epigastric vessels. The superficial ring is a triangular defect in the external oblique aponeurosis above and lateral to the pubic tubercle.

| Wall | Formed by |
|---|---|
| Anterior | External oblique aponeurosis throughout, reinforced laterally by internal oblique |
| Posterior | Transversalis fascia throughout, reinforced medially by the conjoint tendon |
| Roof | Arching fibres of internal oblique and transversus abdominis |
| Floor | Inguinal ligament, with the lacunar ligament medially |

In the male the canal transmits the spermatic cord and the ilioinguinal nerve, which lies on (not within) the cord. In the female it transmits the round ligament of the uterus. The cord contains the vas deferens, the testicular artery, the artery to the vas, the cremasteric artery, the pampiniform plexus, lymphatics, the genital branch of the genitofemoral nerve, sympathetic fibres and the remnant of the processus vaginalis. Its three coverings, external spermatic fascia, cremasteric fascia and internal spermatic fascia, are derived from external oblique, internal oblique and transversalis fascia respectively.

The obliquity of the canal and the shutter action of the internal oblique and transversus, which contract and lower the roof when intra-abdominal pressure rises, protect against herniation. Their failure, together with a patent processus vaginalis or a weakened transversalis fascia, underlies the different hernia types.`,
        },
        {
          title: `Direct, indirect and femoral hernias`,
          content: `The inguinal (Hesselbach's) triangle is bounded medially by the lateral border of the rectus abdominis, laterally by the inferior epigastric vessels and inferiorly by the inguinal ligament.

| Feature | Indirect inguinal | Direct inguinal | Femoral |
|---|---|---|---|
| Route | Through deep ring, along canal, within the cord coverings | Through the posterior wall within Hesselbach's triangle | Through the femoral ring into the femoral canal |
| Relation to inferior epigastric vessels | Lateral | Medial | Below the inguinal ligament |
| Relation to pubic tubercle | Neck above and medial | Above and medial | Below and lateral |
| Usual age and sex | All ages; almost all childhood hernias; commonest in both sexes | Older men; rare in women | Commoner in women than in men, but inguinal hernia is still commoner in women |
| Descent into scrotum | Common | Uncommon | No |
| Strangulation risk | Moderate | Low (wide neck) | High (narrow, rigid neck) |
| Control by pressure over deep ring | Controlled | Not controlled | Not controlled |

Clinical distinction between direct and indirect hernias is unreliable; the definitive distinction is made at operation by the relation of the sac to the inferior epigastric vessels. A pantaloon (saddlebag) hernia has both components straddling the vessels. In children, almost all hernias are indirect through a patent processus vaginalis, and herniotomy (high ligation of the sac) is sufficient; a posterior wall repair is unnecessary.`,
        },
        {
          title: `The myopectineal orifice and laparoscopic anatomy`,
          content: `Fruchaud's myopectineal orifice is the single area of weakness through which all groin hernias pass. It is bounded by the arching fibres of internal oblique and transversus above, the lateral border of rectus medially, the iliopsoas laterally and the pecten pubis (pectineal or Cooper's ligament) below. The inguinal ligament divides it into the inguinal and femoral parts. Laparoscopic and open preperitoneal mesh repairs cover the whole orifice, which is why they repair direct, indirect and femoral defects at once.

From the laparoscopic (posterior) view the surgeon must recognise:

- **The triangle of doom:** bounded medially by the vas deferens and laterally by the gonadal vessels, with its apex at the deep ring; it contains the external iliac artery and vein. No dissection with sharp instruments and no tacks here.
- **The triangle of pain:** lateral to the gonadal vessels and below the iliopubic tract; it contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and, deeper, the femoral nerve. Tacks placed here cause chronic neuropathic thigh pain.
- **The corona mortis:** a vascular connection between the obturator and the inferior epigastric or external iliac vessels crossing the superior pubic ramus. It is present in a substantial minority of patients and bleeds vigorously if torn during dissection onto Cooper's ligament or during division of the lacunar ligament.
- **The iliopubic tract:** the posterior counterpart of the inguinal ligament; fixation should be above it laterally.`,
        },
        {
          title: `Nerves and chronic pain after open repair`,
          content: `Three nerves are at risk in open inguinal repair: the ilioinguinal nerve on the cord, the iliohypogastric nerve on the internal oblique above the cord, and the genital branch of the genitofemoral nerve running with the cord (often with the external spermatic vein, the "blue line"). Chronic postoperative inguinal pain is the commonest long-term complication of hernia repair. The HerniaSurge guidelines recommend identifying the nerves and, where a nerve is at risk from the mesh or sutures, a planned (pragmatic) resection rather than leaving a nerve trapped or partially injured; routine prophylactic neurectomy of healthy nerves is not recommended.

Testicular atrophy follows ischaemic orchitis from thrombosis of the pampiniform plexus, usually after extensive dissection of the cord in recurrent or large scrotal hernias. Dissection of the distal sac in a large indirect hernia can be avoided by dividing the sac in the canal and leaving the distal part open.`,
        },
      ],
    },
    {
      title: `The Femoral Triangle and Femoral Canal`,
      content: `The femoral triangle is crossed by the main vessels of the lower limb just below the skin. It is the site of femoral hernias, arterial and venous access, groin node dissection, injection injuries and many penetrating wounds.`,
      subsections: [
        {
          title: `Boundaries and contents`,
          content: `The femoral triangle is bounded superiorly by the inguinal ligament, laterally by the medial border of sartorius and medially by the medial border of adductor longus. Its floor, from lateral to medial, is iliopsoas, pectineus and adductor longus; its roof is fascia lata, pierced at the saphenous opening by the great saphenous vein. The apex continues as the adductor (subsartorial) canal.

From lateral to medial its contents are the femoral nerve, femoral artery, femoral vein, the femoral canal (an empty space containing fat and the lymph node of Cloquet) and the deep inguinal lymphatics: the familiar NAVEL order. The femoral sheath, a funnel of transversalis fascia in front and iliac fascia behind, encloses the artery, vein and canal but not the nerve, which lies outside it, lateral to the artery.

The saphenofemoral junction lies about 2.5–4 cm below and lateral to the pubic tubercle, at the saphenous opening. The profunda femoris artery arises from the lateral side of the femoral artery about 3.5–5 cm below the inguinal ligament.`,
        },
        {
          title: `The femoral canal and femoral hernia`,
          content: `The femoral ring, the upper opening of the canal, is bounded anteriorly by the inguinal ligament, posteriorly by the pectineal ligament over the pecten pubis, medially by the sharp free edge of the lacunar ligament and laterally by the femoral vein. Three of these boundaries are rigid, which is why femoral hernias strangulate readily and often present as a small, tense, irreducible lump in an elderly woman with intestinal obstruction. A Richter's hernia, in which only part of the bowel circumference is trapped, is characteristic and may cause strangulation without complete obstruction.

When the neck of a strangulated femoral hernia must be enlarged, the safe direction is medial, by incising the lacunar ligament. Before cutting, the surgeon should feel for an abnormal obturator artery running along the lacunar edge (the corona mortis), because division causes bleeding that retracts into the pelvis. Cutting laterally risks the femoral vein.

The three classical open approaches are the low (Lockwood) infrainguinal approach, the transinguinal (Lotheissen) approach through the posterior wall of the inguinal canal, and the high (McEvedy) approach through a vertical or oblique incision with preperitoneal access. The high or transinguinal approaches are preferred for strangulation because they permit bowel resection.`,
        },
        {
          title: `Arterial access and groin injection injury`,
          content: `For percutaneous femoral arterial access the artery should be punctured where it lies over the femoral head, below the inguinal ligament and above the bifurcation. The inguinal ligament is not reliably marked by the skin crease, which lies below it, so fluoroscopic or ultrasound localisation over the femoral head is preferred. A puncture above the ligament cannot be compressed against bone and can bleed silently into the retroperitoneum, presenting as hypotension and flank or back pain hours after the procedure. A puncture below the bifurcation, into the superficial femoral or profunda artery, raises the risk of pseudoaneurysm and arteriovenous fistula.

Groin injection by people who inject drugs, and infected femoral pseudoaneurysms from such injection, occur in our setting too. Exploration of a groin abscess must assume a vessel may be involved; proximal control of the external iliac artery through a separate suprainguinal incision, before the abscess is opened, can be lifesaving.`,
        },
      ],
    },
    {
      title: `Peritoneal Spaces, Liver Inflow and the Spleen`,
      content: `Peritoneal anatomy explains where pus, blood and fluid collect, how the lesser sac is entered, how hepatic inflow is controlled in haemorrhage, and how the spleen is mobilised safely.`,
      subsections: [
        {
          title: `Spaces and recesses`,
          content: `The peritoneal cavity is divided by the transverse mesocolon into supracolic and infracolic compartments, and the infracolic compartment by the root of the small bowel mesentery into right and left spaces. The paracolic gutters connect these to the pelvis. In the supine patient the hepatorenal pouch (Morison's pouch) is the most dependent part of the upper abdomen, which is why free fluid is sought there in the focused assessment with sonography for trauma and why subhepatic abscesses form there after perforated duodenal ulcer or appendicitis that tracks up the right gutter. In the erect or sitting patient, fluid gravitates to the pelvis: the rectovesical pouch in men and the rectouterine pouch (of Douglas) in women, where pelvic abscesses can be felt rectally or vaginally and drained.

The subphrenic spaces on each side, the left subhepatic space and the lesser sac are the other classical sites of intraperitoneal abscess. The left paracolic gutter is partly closed above by the phrenicocolic ligament, so fluid in the left gutter tends to pass to the pelvis rather than to the left subphrenic space.`,
        },
        {
          title: `The lesser sac and epiploic foramen`,
          content: `The lesser sac (omental bursa) lies behind the stomach and lesser omentum and in front of the pancreas. It communicates with the greater sac only through the epiploic foramen (of Winslow), whose boundaries are anteriorly the free edge of the lesser omentum (the hepatoduodenal ligament), posteriorly the inferior vena cava, superiorly the caudate process of the liver and inferiorly the first part of the duodenum.

The lesser sac is entered surgically by dividing the gastrocolic omentum (to inspect the posterior stomach and pancreas, or to drain a pancreatic collection), through the lesser omentum, or through the transverse mesocolon. Posterior gastric ulcers perforate into the lesser sac and can erode into the pancreas or splenic artery.`,
        },
        {
          title: `The hepatoduodenal ligament and Pringle manoeuvre`,
          content: `The hepatoduodenal ligament is the free right edge of the lesser omentum. It contains the portal triad: the common bile duct anteriorly on the right, the hepatic artery proper anteriorly on the left, and the portal vein posteriorly between them. Lymphatics and autonomic nerves accompany them.

Compressing the ligament between finger and thumb through the epiploic foramen, or with a soft vascular clamp, occludes hepatic arterial and portal venous inflow: the Pringle manoeuvre. If bleeding from a liver injury stops, the source is inflow, from the hepatic artery or portal vein branches. If massive dark bleeding continues, the source is probably the hepatic veins or retrohepatic inferior vena cava, which the manoeuvre does not control; these are the most lethal liver injuries and are usually managed by perihepatic packing and damage control, ideally with transfer to a hepatobiliary unit. Persistent arterial bleeding may also come from a replaced or accessory left hepatic artery arising from the left gastric artery, which runs in the lesser omentum outside the clamp. Tolerable clamping time in a normal liver is commonly stated as up to about an hour, and intermittent clamping (for example 15 minutes on and 5 minutes off) is often used; recommendations vary, and cirrhotic livers tolerate less.`,
        },
        {
          title: `The spleen and its ligaments`,
          content: `The spleen lies in the left upper quadrant under the ninth to eleventh ribs, its long axis along the tenth rib, and is normally not palpable. Fractures of the lower left ribs in blunt trauma should therefore prompt a search for splenic injury. It is held by peritoneal folds whose contents determine the safe order of splenectomy.

| Ligament | Connects | Contents of surgical importance |
|---|---|---|
| Gastrosplenic | Greater curve of stomach to hilum | Short gastric and left gastroepiploic vessels |
| Splenorenal (lienorenal) | Hilum to front of left kidney | Splenic artery and vein, and often the tail of the pancreas |
| Splenocolic | Lower pole to splenic flexure | Small vessels; traction tears the capsule |
| Splenophrenic | Upper pole and back to diaphragm | Usually avascular; divided to mobilise the spleen medially |

The splenic artery runs a tortuous course along the upper border of the pancreas, and the splenic vein runs behind the pancreas, receiving short pancreatic tributaries. In an emergency the spleen is mobilised by dividing the lateral peritoneal attachments and lifting it forward and medially into the wound, so the hilum can be clamped under vision. The tail of the pancreas frequently reaches the hilum and is injured by mass clamping, causing a pancreatic fistula or left subphrenic collection; the short gastric vessels should be ligated close to the spleen so that the gastric wall is not caught. Accessory spleens (splenunculi), most often near the hilum or in the gastrosplenic ligament, are present in a minority of people and must be sought and removed when splenectomy is done for immune thrombocytopenia, or the disease may recur.`,
        },
      ],
    },
    {
      title: `Biliary Anatomy and the Hepatocystic Triangle`,
      content: `Bile duct injury during cholecystectomy is the archetypal anatomical catastrophe. Its incidence after laparoscopic cholecystectomy is commonly reported at roughly 0.3–0.6%, higher than in the open era, and it causes cholangitis, strictures, secondary biliary cirrhosis, litigation and death. Most injuries result from misidentification, not from poor technical skill.`,
      subsections: [
        {
          title: `The hepatocystic triangle`,
          content: `Calot originally described a triangle bounded by the cystic duct, the common hepatic duct and the cystic artery. In modern surgical usage the hepatocystic triangle (often still called Calot's triangle) is bounded by the cystic duct and gallbladder neck inferolaterally, the common hepatic duct medially and the inferior surface of the liver superiorly. It contains the cystic artery, usually arising from the right hepatic artery, the cystic lymph node (of Lund or Mascagni), fat and connective tissue, and sometimes the right hepatic artery itself or an aberrant bile duct.

Rouviere's sulcus, a cleft in the liver to the right of the hilum that marks the level of the right posterior pedicle, is a useful laparoscopic landmark: dissection should stay above (ventral to) a line drawn from the sulcus to the base of segment IV, which keeps the surgeon away from the common bile duct.`,
        },
        {
          title: `The critical view of safety`,
          content: `Strasberg's critical view of safety is a method of target identification. It has three criteria, all of which must be met before any structure is clipped or divided:

1. The hepatocystic triangle is cleared of fat and fibrous tissue; the common bile duct and common hepatic duct do not need to be exposed.
2. The lower third of the gallbladder is separated from the liver bed (the cystic plate).
3. Two, and only two, structures are seen entering the gallbladder.

The critical view should be confirmed from both the anterior and posterior aspects and documented, preferably by photograph. The commonest mechanism of major injury, the "classical injury", occurs when the common bile duct is mistaken for the cystic duct, clipped and divided, and the dissection then continues upward with excision of a segment of the duct, often with injury to the right hepatic artery.`,
        },
        {
          title: `Variants that cause injury`,
          content: `| Variant | Approximate frequency | Danger |
|---|---|---|
| Cystic artery not from right hepatic artery, or double cystic artery | Common | Unrecognised second artery bleeds; artery outside the triangle may be missed |
| Right hepatic artery looping close to the gallbladder (caterpillar or Moynihan's hump) | Uncommon | Mistaken for the cystic artery and ligated |
| Replaced or accessory right hepatic artery from the superior mesenteric artery | Roughly one in ten | Runs behind the portal vein and along the right of the bile duct; injured in cholecystectomy and pancreatic surgery |
| Aberrant right posterior sectoral duct draining into the common hepatic or cystic duct | Uncommon but important | Divided as if it were the cystic duct; causes bile leak or segmental stricture |
| Short or absent cystic duct | Uncommon | Common duct tented and clipped |
| Long cystic duct running parallel to the common duct | Variable | Low insertion leads to misidentification |

The blood supply of the supraduodenal bile duct comes mainly from small axial arteries running along its sides at about the 3 and 9 o'clock positions, fed predominantly from below by the retroduodenal and gastroduodenal arteries. Excessive circumferential dissection of the duct or diathermy close to it devascularises it and causes late ischaemic stricture.`,
        },
        {
          title: `Classification and bail-out strategies`,
          content: `| Strasberg class | Description |
|---|---|
| A | Leak from the cystic duct stump or a duct of Luschka in the liver bed |
| B | Occlusion of an aberrant right hepatic duct |
| C | Transection without ligation of an aberrant right hepatic duct (leak) |
| D | Lateral injury to a major duct |
| E (E1–E5) | Circumferential injury or stricture of the main ducts, graded by level after Bismuth |

When the critical view cannot be achieved because of dense inflammation, fibrosis or Mirizzi syndrome, the surgeon should bail out rather than persist: subtotal cholecystectomy (fenestrating or reconstituting), fundus-first dissection, conversion to open surgery, or placement of a cholecystostomy tube. In Nigerian practice, where intraoperative cholangiography is often unavailable, these strategies, together with a low threshold for asking a senior colleague, are the main defence. A recognised injury should not be repaired by a surgeon without hepatobiliary experience; the correct action is to drain widely and refer.`,
        },
      ],
    },
    {
      title: `Blood Supply of the Gut`,
      content: `The arterial supply of the gut follows its embryological division into foregut, midgut and hindgut. The coeliac trunk arises from the aorta at about the level of the twelfth thoracic vertebra, the superior mesenteric artery at about the first lumbar vertebra and the inferior mesenteric artery at about the third lumbar vertebra. Knowing the arcades and watershed areas allows the surgeon to predict which resections are safe and where ischaemia will appear first.`,
      subsections: [
        {
          title: `Stomach and duodenum`,
          content: `The coeliac trunk divides into the left gastric, splenic and common hepatic arteries. The stomach is supplied along the lesser curve by the left gastric artery and the right gastric artery (usually from the hepatic artery proper), along the greater curve by the left gastroepiploic artery (from the splenic) and the right gastroepiploic artery (from the gastroduodenal), and at the fundus by the short gastric arteries from the splenic artery. This rich anastomotic network allows several vessels to be ligated: a gastric conduit for oesophagectomy survives mainly on the right gastroepiploic artery (usually with the right gastric), so the gastroepiploic arcade must be handled with great care during mobilisation.

The gastroduodenal artery passes behind the first part of the duodenum. A posterior duodenal ulcer erodes into it and causes major upper gastrointestinal haemorrhage, whereas anterior ulcers tend to perforate. When endoscopic therapy fails, the bleeding vessel is under-run through a duodenotomy with sutures placed above, below and medially to control the gastroduodenal artery and its transverse pancreatic branch. Care is taken not to place deep sutures that catch the common bile duct, which runs close by.

The head of the pancreas and duodenum are supplied by superior pancreaticoduodenal arteries (from the gastroduodenal, a coeliac branch) and inferior pancreaticoduodenal arteries (from the superior mesenteric), forming arcades that link the coeliac and superior mesenteric territories. These arcades enlarge in coeliac stenosis and must be preserved in pancreatic surgery when that is present.`,
        },
        {
          title: `Small bowel and appendix`,
          content: `The superior mesenteric artery emerges behind the neck of the pancreas, crosses the third part of the duodenum and supplies the gut from the second part of the duodenum to about two thirds of the way along the transverse colon. Its branches are the inferior pancreaticoduodenal, jejunal and ileal, middle colic, right colic (inconsistent) and ileocolic arteries. Jejunal mesentery has few arcades and long straight vessels (vasa recta) with less fat; ileal mesentery has more arcades, shorter vasa recta and more fat, which helps identify a loop of bowel at operation.

The appendicular artery, a branch of the ileocolic, runs in the mesoappendix and is an end artery; thrombosis in appendicitis leads to gangrene and perforation, typically at the tip. The base of the appendix lies where the three taeniae coli converge on the caecum, a constant landmark at operation regardless of where the tip lies. Retrocaecal is the commonest position of the tip, followed by pelvic; a pelvic appendix may cause urinary or rectal symptoms, and a retrocaecal one may give flank tenderness and a positive psoas sign with little anterior guarding.

The terminal ileum carries the largest aggregations of Peyer's patches. In typhoid fever these ulcerate along the antimesenteric border and perforate, characteristically within about 60 cm of the ileocaecal valve. Meckel's diverticulum, the remnant of the vitellointestinal duct, also lies on the antimesenteric border of the ileum, usually within about 60 cm (2 feet) of the ileocaecal valve, and is present in roughly 2% of people.

The superior mesenteric vein normally lies to the right of the superior mesenteric artery. Reversal of this relation on ultrasound or CT suggests intestinal malrotation, which in a vomiting neonate with bile-stained vomit raises the urgent possibility of midgut volvulus.`,
        },
        {
          title: `Colon and watershed areas`,
          content: `The inferior mesenteric artery gives the left colic, sigmoid and superior rectal arteries. The colic arteries are joined near the bowel wall by the marginal artery (of Drummond), and sometimes by a more central arc (of Riolan) between the middle and left colic arteries.

| Watershed | Location | Clinical relevance |
|---|---|---|
| Griffiths' point | Splenic flexure, junction of middle colic (superior mesenteric) and left colic (inferior mesenteric) territories | Commonest site of ischaemic colitis; marginal artery may be deficient |
| Sudeck's point | Rectosigmoid, between the last sigmoid artery and the superior rectal artery | Classically described watershed; relevant to the level of anastomosis |

After aortic aneurysm repair with ligation of the inferior mesenteric artery, or after high ligation in colorectal cancer, the left colon depends on the marginal artery from the middle colic. Before anastomosis, the cut edge of the colon should bleed briskly with bright red blood; if it does not, the bowel should be resected back to a well-perfused level.`,
        },
        {
          title: `Portal venous system`,
          content: `The portal vein forms behind the neck of the pancreas from the union of the superior mesenteric and splenic veins; the inferior mesenteric vein usually drains into the splenic vein. It runs in the hepatoduodenal ligament behind the bile duct and hepatic artery and divides at the porta hepatis. Normal portal pressure is about 5–10 mmHg. In portal hypertension, blood is diverted through portosystemic anastomoses.

| Site | Portal tributary | Systemic tributary | Clinical result |
|---|---|---|---|
| Lower oesophagus | Left gastric vein | Oesophageal veins to azygos | Oesophageal varices |
| Anorectal junction | Superior rectal vein | Middle and inferior rectal veins | Rectal varices (distinct from haemorrhoids) |
| Umbilicus | Paraumbilical veins in the falciform ligament | Superficial epigastric veins | Caput medusae |
| Retroperitoneum | Colic and other bare-area veins | Lumbar, renal and phrenic veins | Retroperitoneal collaterals that bleed at surgery |

These collaterals make any abdominal operation in a patient with portal hypertension, including hernia repair in a cirrhotic patient with ascites, more hazardous.`,
        },
      ],
    },
    {
      title: `The Retroperitoneum and Trauma Exposure`,
      content: `The retroperitoneum contains the great vessels, kidneys, ureters, adrenals, pancreas, most of the duodenum and the ascending and descending colon. Injuries here are hidden from clinical examination and from diagnostic peritoneal lavage, and their exposure requires specific manoeuvres.`,
      subsections: [
        {
          title: `Zones of retroperitoneal haematoma`,
          content: `| Zone | Location | Main structures | Penetrating trauma | Blunt trauma |
|---|---|---|---|---|
| Zone 1 | Central, midline from aortic hiatus to sacral promontory | Aorta, inferior vena cava, origins of visceral arteries, pancreas, duodenum | Explore | Explore |
| Zone 2 | Lateral, perirenal on either side | Kidneys, renal vessels, ureters, colon | Explore (selective non-operative management is possible with good imaging) | Do not explore unless expanding, pulsatile or ruptured |
| Zone 3 | Pelvic | Iliac vessels, pelvic veins | Explore, after proximal control | Do not explore; control with pelvic binder, preperitoneal packing, external fixation or angioembolisation |

The reason for not opening a stable zone 2 or zone 3 haematoma after blunt trauma is that the retroperitoneum tamponades venous bleeding. Opening it releases the tamponade and frequently ends in nephrectomy or uncontrollable pelvic bleeding.`,
        },
        {
          title: `Medial visceral rotation manoeuvres`,
          content: `| Manoeuvre | Steps | Exposes |
|---|---|---|
| Kocher manoeuvre | Incise the peritoneum lateral to the second part of the duodenum and sweep duodenum and pancreatic head medially | Posterior duodenum, head of pancreas, distal common bile duct, inferior vena cava, right renal vein |
| Cattell–Braasch (right medial visceral rotation) | Mobilise the right colon and small bowel mesentery from the caecum up to the ligament of Treitz, combined with Kocher | Entire infrarenal inferior vena cava, infrarenal aorta, third and fourth parts of the duodenum, right kidney and ureter |
| Mattox (left medial visceral rotation) | Incise the white line of Toldt on the left and rotate the descending colon, spleen, pancreatic tail and stomach (with or without the left kidney) to the right | Aorta from the hiatus downward, coeliac trunk, superior mesenteric artery origin, left renal artery and vein, left iliac vessels |

The suprarenal aorta can also be controlled quickly at the hiatus by dividing the lesser omentum, retracting the stomach and oesophagus to the left and compressing the aorta against the spine.`,
        },
        {
          title: `Kidney, renal vessels and duodenum`,
          content: `At the renal hilum the structures run, from anterior to posterior, vein, artery, pelvis. The left renal vein crosses in front of the aorta just below the origin of the superior mesenteric artery, receiving the left gonadal, left adrenal and often a lumbar vein; it may be compressed between the two arteries (nutcracker phenomenon). In emergency, the left renal vein can be ligated close to the inferior vena cava because these tributaries provide outflow, whereas the right renal vein, which has no such collaterals, cannot. Accessory renal arteries are common and are end arteries, so dividing one infarcts the segment it supplies.

The duodenum has four parts. The second part receives the common bile duct and main pancreatic duct at the major papilla on its posteromedial wall; the third part is crossed by the superior mesenteric vessels; the fourth ends at the duodenojejunal flexure, suspended by the ligament of Treitz. Duodenal injury after blunt trauma often presents late, and retroperitoneal bile staining, crepitus or air lateral to the duodenum at laparotomy mandates a Kocher manoeuvre.`,
        },
      ],
    },
    {
      title: `The Pelvis, Ureter, Rectum and Anal Canal`,
      content: `Pelvic surgery takes place in a confined, bony space containing the ureters, the autonomic nerves of urinary and sexual function, and venous plexuses that can bleed catastrophically.`,
      subsections: [
        {
          title: `Course of the ureter and its danger points`,
          content: `The ureter runs on the psoas, passes behind the gonadal vessels, and enters the pelvis by crossing the common iliac artery near its bifurcation at the pelvic brim. In the pelvis it runs down the lateral wall, then turns medially toward the bladder. In women it passes beneath the uterine artery about 1.5–2 cm lateral to the supravaginal cervix ("water under the bridge"); in men it is crossed by the vas deferens.

Its blood supply comes from several sources along its course: from the medial side in the abdomen (renal, gonadal, aortic branches) and from the lateral side in the pelvis (iliac and vesical branches). Mobilisation should therefore preserve its adventitia and be approached from the side away from its supply.

The ureter is injured most often in gynaecological surgery, especially hysterectomy where the uterine artery is clamped, at the infundibulopelvic ligament when the ovarian vessels are ligated, and near the vaginal vault, and in colorectal surgery during sigmoid mobilisation (the left ureter) and low pelvic dissection. Injury recognised at operation should be repaired then; injury discovered afterwards often presents with flank pain, fever, ileus, rising creatinine, or a watery vaginal discharge from a ureterovaginal fistula some days to weeks after surgery. Identifying the ureter before dividing vessels, and preoperative ureteric stents in difficult re-operative or inflammatory pelvic surgery, reduce the risk.`,
        },
        {
          title: `Mesorectum and pelvic autonomic nerves`,
          content: `The rectum is enveloped by the mesorectum, a fatty sleeve containing its blood vessels and lymph nodes, wrapped in the mesorectal (visceral) fascia. Total mesorectal excision, described by Heald, removes the rectum and mesorectum intact by sharp dissection in the areolar "holy plane" between the mesorectal fascia and the parietal pelvic fascia. Doing so reduced local recurrence of rectal cancer dramatically and is now standard. Anteriorly lies Denonvilliers' fascia, separating the rectum from the prostate and seminal vesicles; posteriorly, the rectosacral (Waldeyer's) fascia must be divided sharply rather than torn, to avoid the presacral veins.

The superior hypogastric plexus lies in front of the aortic bifurcation and sacral promontory and divides into right and left hypogastric nerves, carrying sympathetic fibres that control ejaculation and the bladder neck. They are at risk during high ligation of the inferior mesenteric artery and at the start of posterior mesorectal dissection; injury causes retrograde ejaculation or anejaculation. The pelvic splanchnic nerves (nervi erigentes, parasympathetic, from the second to fourth sacral roots) join the hypogastric nerves at the inferior hypogastric (pelvic) plexus on the pelvic sidewall; injury here, or at the neurovascular bundles anterolateral to the lower rectum, causes erectile dysfunction and a neuropathic bladder.

Presacral venous bleeding, from the basivertebral veins entering through the sacral foramina, can be torrential and does not respond to ligation. It is controlled by direct pressure, packing, sacral thumbtacks or a muscle patch welded with diathermy.`,
        },
        {
          title: `The anal canal and the dentate line`,
          content: `The dentate (pectinate) line marks the junction of endoderm and ectoderm, and almost everything about the anal canal differs above and below it.

| Feature | Above the dentate line | Below the dentate line |
|---|---|---|
| Epithelium | Columnar (with a transitional zone) | Squamous (anoderm, then skin) |
| Arterial supply | Superior rectal artery | Inferior rectal artery |
| Venous drainage | Superior rectal vein to the portal system | Inferior rectal vein to the systemic system |
| Lymphatic drainage | Internal iliac and inferior mesenteric nodes | Superficial inguinal nodes |
| Nerve supply | Autonomic, so relatively insensitive to pain | Somatic (inferior rectal branch of pudendal), so very painful |
| Typical lesions | Internal haemorrhoids, adenocarcinoma | External haemorrhoids, fissure, squamous carcinoma |

The internal sphincter is the thickened continuation of the circular smooth muscle of the rectum; it maintains resting tone and is divided in lateral internal sphincterotomy for chronic fissure. The external sphincter is striated, supplied by the pudendal nerve, and with puborectalis forms the anorectal ring, which must be preserved in fistula surgery to maintain continence. Goodsall's rule describes the usual track of fistulae relative to a transverse line through the anus: external openings behind it usually track to the posterior midline, those in front usually run radially, although anterior openings far from the anus often do not follow the rule.`,
        },
      ],
    },
    {
      title: `The Neck, the Thyroid Bed and the Parotid`,
      content: `The neck packs the airway, the great vessels and several cranial nerves into a small space. Elective neck surgery in Nigeria is dominated by thyroidectomy for goitre and by lymph node biopsy, and emergency neck surgery by penetrating trauma.`,
      subsections: [
        {
          title: `Triangles and zones of the neck`,
          content: `The sternocleidomastoid divides each side of the neck into anterior and posterior triangles. The anterior triangle is subdivided into the submental, submandibular, carotid and muscular triangles. The carotid triangle, bounded by sternocleidomastoid, the superior belly of omohyoid and the posterior belly of digastric, contains the carotid bifurcation (usually at the level of the upper border of the thyroid cartilage), the internal jugular vein, the vagus nerve, the hypoglossal nerve crossing the internal and external carotid arteries above the bifurcation, and the ansa cervicalis. Within the carotid sheath the common carotid artery lies medially, the internal jugular vein laterally and the vagus nerve posteriorly between them.

For penetrating trauma the neck has traditionally been divided into three zones.

| Zone | Extent | Key structures | Exposure |
|---|---|---|---|
| Zone I | Clavicles and sternal notch to cricoid cartilage | Great vessels at the thoracic outlet, trachea, oesophagus, apex of lung | Difficult; may need sternotomy or supraclavicular extension |
| Zone II | Cricoid to angle of mandible | Carotid and jugular vessels, larynx, pharynx | Easiest; incision along the anterior border of sternocleidomastoid |
| Zone III | Angle of mandible to skull base | Distal internal carotid, cranial nerves, pharynx | Very difficult; often managed endovascularly |

In stable patients the trend is away from mandatory exploration by zone toward a "no zone" approach guided by clinical hard signs and CT angiography. Patients with hard signs (active bleeding, expanding haematoma, airway compromise, air bubbling from the wound, shock) need immediate operation. Where CT angiography is unavailable, careful serial examination and selective exploration remain appropriate.`,
        },
        {
          title: `Recurrent and superior laryngeal nerves`,
          content: `The recurrent laryngeal nerve supplies all the intrinsic muscles of the larynx except cricothyroid and the sensation of the larynx below the vocal folds. On the left it loops beneath the aortic arch and ascends in the tracheo-oesophageal groove; on the right it loops beneath the subclavian artery and ascends more obliquely. Its relation to the inferior thyroid artery is variable: it may pass in front of, behind or between the branches. It enters the larynx behind the cricothyroid joint, beneath the inferior constrictor, and is most often injured close to the ligament of Berry, where the thyroid is firmly attached to the trachea and the nerve lies immediately adjacent. Large or retrosternal goitres and re-operative surgery stretch and displace it.

A non-recurrent right laryngeal nerve, which passes directly from the vagus to the larynx, occurs in a small proportion of people (well under 1%) and is almost always associated with an aberrant right subclavian artery arising from the distal aortic arch. A non-recurrent left nerve is extremely rare and requires situs inversus.

Unilateral recurrent nerve palsy causes a hoarse, breathy voice and weak cough; bilateral palsy leaves both cords near the midline and causes stridor and airway obstruction, usually immediately after extubation, requiring reintubation or tracheostomy.

The external branch of the superior laryngeal nerve supplies cricothyroid, which tenses the cord. It runs close to the superior thyroid vessels as they approach the upper pole. Injury causes loss of high-pitched voice and voice fatigue, a serious disability for singers, teachers and clergy, with normal cord movement on simple laryngoscopy. It is protected by ligating the branches of the superior thyroid vessels individually and close to the gland rather than en masse high above it. The internal branch, sensory to the supraglottic larynx, pierces the thyrohyoid membrane; injury causes aspiration.`,
        },
        {
          title: `Parathyroid glands and safe thyroidectomy`,
          content: `The superior parathyroid glands arise from the fourth pharyngeal pouch, migrate little and are relatively constant in position, usually on the posterior aspect of the upper thyroid near the cricothyroid junction, posterior to the recurrent nerve. The inferior glands arise from the third pouch with the thymus, migrate further and are more variable: usually near the lower pole, but sometimes in the thyrothymic ligament, the thymus or the mediastinum. Both are supplied mainly by the inferior thyroid artery.

Safe thyroidectomy is built on this anatomy: identify the recurrent nerve, usually low in the tracheo-oesophageal groove or at the cricothyroid junction, and follow it to its entry into the larynx; dissect on the thyroid capsule, ligating the branches of the inferior thyroid artery close to the gland rather than the main trunk laterally, to preserve parathyroid blood supply; and autotransplant any parathyroid that is removed or devascularised into the sternocleidomastoid. Intraoperative nerve monitoring is an adjunct, not a substitute, and is unavailable in many Nigerian centres. Postoperative hypocalcaemia, from parathyroid devascularisation, is the commonest complication of total thyroidectomy and is usually temporary.

Tracheostomy is performed through the second to fourth tracheal rings, dividing or retracting the thyroid isthmus; the first ring is spared to avoid subglottic stenosis. Surgical cricothyroidotomy enters through the cricothyroid membrane, which lies just below the thyroid cartilage and is usually palpable even in an emergency.`,
        },
        {
          title: `Posterior triangle and other nerves at risk`,
          content: `The spinal accessory nerve emerges from the posterior border of sternocleidomastoid at about the junction of its upper and middle thirds, close to where the great auricular nerve winds round the muscle, and runs obliquely across the posterior triangle, covered only by skin, fat and investing fascia, to enter trapezius. It lies among the posterior triangle lymph nodes, which are the nodes most often biopsied for tuberculosis and lymphoma. Injury causes trapezius paralysis: shoulder pain, drooping of the shoulder, weakness of abduction above the horizontal, and lateral scapular winging. Node biopsy in the posterior triangle should be done with good lighting, under general anaesthesia if needed, by an operator who knows where the nerve lies, and preferably after fine needle aspiration has been tried.

The marginal mandibular branch of the facial nerve runs below the lower border of the mandible in a proportion of people, superficial to the facial vessels and deep to platysma. Incisions in the submandibular region are therefore placed at least two fingerbreadths below the mandible, and the facial vein can be ligated low and reflected upward to protect the nerve. The hypoglossal and lingual nerves are at risk during submandibular gland excision.

Neck nodes are described by levels: level I submental and submandibular; levels II, III and IV upper, middle and lower jugular; level V posterior triangle; level VI central compartment; and level VII superior mediastinal.`,
        },
        {
          title: `The facial nerve in parotid surgery and trauma`,
          content: `The facial nerve leaves the skull through the stylomastoid foramen, gives branches to the posterior belly of digastric, stylohyoid and the auricular muscles, and enters the parotid gland. Within the gland it divides at the pes anserinus into an upper and a lower division and then into its five terminal branches, temporal (frontal), zygomatic, buccal, marginal mandibular and cervical, which run in the plane between the superficial and deep parts of the gland. This plane is what makes superficial parotidectomy possible.

Classical landmarks for finding the main trunk before any branch is divided are:

- **The tragal pointer:** the nerve lies about 1 cm deep and slightly anterior and inferior to the tip of the tragal cartilage.
- **The posterior belly of digastric:** the trunk lies at roughly the same depth, just above its upper border where it attaches to the mastoid.
- **The tympanomastoid suture:** the nerve emerges a few millimetres deep to its outer end and is the most constant bony guide.
- **The styloid process:** the trunk lies lateral (superficial) to it, so palpating the styloid means the surgeon is already deep to the nerve.

When a large or recurrent tumour hides the trunk, a peripheral branch, such as the marginal mandibular nerve over the facial vessels or the buccal branch alongside the parotid duct, is found and followed backwards (retrograde dissection). The great auricular nerve is often divided in the approach, leaving numbness of the earlobe. Frey's syndrome, gustatory sweating over the parotid region, follows misdirected regeneration of parasympathetic fibres from the auriculotemporal nerve into the sweat glands of the skin.

In facial lacerations, a common teaching rule is that branch injuries behind a vertical line through the lateral canthus should be explored and repaired primarily, ideally within the first few days while the distal stumps still respond to stimulation, whereas injuries in front of that line involve small, interconnected branches that usually recover without repair. The parotid duct runs along the middle third of a line from the tragus to the midpoint of the upper lip; a deep cheek laceration along this line requires the duct to be checked.`,
        },
      ],
    },
    {
      title: `The Axilla`,
      content: `The axilla is a pyramidal space between the upper arm and the chest wall. Breast cancer surgery, hidradenitis suppurativa, axillary abscesses and lymph node biopsies bring surgeons into it frequently, and in Nigeria breast cancer often presents with bulky axillary disease.`,
      subsections: [
        {
          title: `Boundaries and contents`,
          content: `| Boundary | Formed by |
|---|---|
| Apex (cervicoaxillary canal) | Clavicle in front, first rib medially, upper border of scapula behind |
| Anterior wall | Pectoralis major and minor, clavipectoral fascia |
| Posterior wall | Subscapularis, teres major, latissimus dorsi |
| Medial wall | Serratus anterior over the upper ribs |
| Lateral wall | Intertubercular groove of the humerus, coracobrachialis and biceps |
| Base | Axillary fascia and skin |

The axilla contains the axillary artery and vein, the cords and branches of the brachial plexus, lymph nodes and fat. Pectoralis minor divides the axillary artery into three parts and is the reference point for the nodal levels.`,
        },
        {
          title: `Nodal levels`,
          content: `| Level | Position relative to pectoralis minor | Includes |
|---|---|---|
| Level I | Lateral to (below) the muscle | Anterior (pectoral), posterior (subscapular), lateral (humeral) groups |
| Level II | Behind the muscle | Central nodes; interpectoral (Rotter's) nodes between pectoralis major and minor are usually grouped here |
| Level III | Medial to (above) the muscle | Apical (infraclavicular) nodes |

Lymph spreads from the breast in a stepwise manner from level I to level III in most patients, and skip metastases to level III without level I disease are uncommon. Sentinel lymph node biopsy, using blue dye with or without radioisotope, identifies the first draining node and spares node-negative patients a full clearance; blue dye alone is feasible where nuclear medicine is not available, with appropriate training and audit.`,
        },
        {
          title: `Nerves and vein at risk`,
          content: `| Structure | Course | Effect of injury |
|---|---|---|
| Long thoracic nerve (C5–C7) | Descends on the outer surface of serratus anterior on the medial wall, behind the midaxillary line | Medial winging of the scapula, seen when the patient pushes against a wall |
| Thoracodorsal nerve and vessels (C6–C8) | Run down the posterior wall to latissimus dorsi | Weak adduction and internal rotation; loss of the latissimus dorsi flap for reconstruction |
| Intercostobrachial nerve (T2) | Crosses the axilla transversely from the second intercostal space to the arm | Numbness or pain of the medial and posterior upper arm; often sacrificed |
| Medial pectoral nerve | Pierces pectoralis minor to supply both pectoral muscles | Atrophy of the lateral part of pectoralis major |
| Lateral pectoral nerve | Medial to pectoralis minor, supplies pectoralis major | Atrophy of pectoralis major |
| Axillary vein | Upper limit of a level I–II dissection | Haemorrhage, air embolism, thrombosis; lymphoedema risk rises with dissection above it |

Seen from the surgeon's view during clearance, the dissection begins laterally at the latissimus dorsi edge, identifies the axillary vein as the upper limit, then finds the thoracodorsal bundle on the posterior wall and the long thoracic nerve on the chest wall, keeping both in view before the nodal fat is removed between them. Arm lymphoedema is the main long-term morbidity of axillary clearance and is more likely when clearance is combined with axillary radiotherapy.`,
        },
      ],
    },
    {
      title: `The Chest Wall: Drains, Decompression and Access`,
      content: `Emergency procedures on the chest are performed by surgeons of every specialty, often in the emergency room and often under pressure. Most of their complications come from ignoring a small number of anatomical facts.`,
      subsections: [
        {
          title: `The intercostal space and the safe triangle`,
          content: `Each intercostal neurovascular bundle runs in the costal groove along the lower border of the rib above, with the vein uppermost, then the artery, then the nerve. Any needle or drain is therefore passed just over the upper border of the rib below the chosen space. In the posterior chest, near the spine, the vessels are not yet protected by the groove and the intercostal artery is more exposed, which is one reason posterior drain sites are avoided.

The British Thoracic Society describes the safe triangle for chest drain insertion: bounded anteriorly by the lateral edge of pectoralis major, posteriorly by the lateral edge of latissimus dorsi, inferiorly by a horizontal line at the level of the nipple (approximately the fifth intercostal space), with its apex below the axilla. Inserting a drain here avoids the internal thoracic artery anteriorly, the thick back muscles posteriorly and, by staying above the fifth space, the diaphragm, liver and spleen, which rise high in expiration. Drains placed too low are a well-known cause of liver and splenic injury; blunt dissection with a finger sweep into the pleural space before the tube is passed is safer than the use of a trocar.`,
        },
        {
          title: `Needle decompression and pericardial access`,
          content: `For tension pneumothorax, the tenth edition of Advanced Trauma Life Support (ATLS) moved the recommended site of needle decompression in adults to the fourth or fifth intercostal space just anterior to the midaxillary line, because the chest wall is thinner there than in the second space in the midclavicular line and a standard cannula is more likely to reach the pleura. The second intercostal space in the midclavicular line remains the recommended site in children. Needle decompression is a temporising measure and should be followed by finger thoracostomy or tube thoracostomy.

The internal thoracic (internal mammary) artery runs vertically about 1–2 cm lateral to the sternal edge behind the costal cartilages. Anterior chest wounds near the sternum and medial extensions of a thoracotomy can injure it, and it must be ligated when an emergency anterolateral thoracotomy is extended across the sternum as a clamshell incision.

Pericardial access for tamponade is classically subxiphoid, directing the needle toward the left shoulder. Ultrasound guidance should be used where available. In trauma, needle pericardiocentesis is now regarded at best as a bridge to surgical decompression.`,
        },
        {
          title: `The diaphragm`,
          content: `The diaphragm transmits the inferior vena cava at the level of the eighth thoracic vertebra, the oesophagus with the vagal trunks at about the tenth, and the aorta with the thoracic duct and azygos vein behind the median arcuate ligament at about the level of the twelfth thoracic vertebra. Its domes rise as high as the fourth or fifth intercostal space in full expiration, which is why penetrating wounds below the nipple line or scapular tip must be assumed to have entered the abdomen as well as the chest. Left-sided diaphragmatic injuries are diagnosed more often than right-sided ones because the liver protects and conceals the right side; small left tears missed at the time can present months or years later as strangulated visceral herniation.`,
        },
      ],
    },
    {
      title: `The Limbs: Compartments, Nerves and Vascular Access`,
      content: `Most limb surgery falls to orthopaedic, plastic and vascular surgeons, but every surgeon must be able to recognise and decompress a compartment syndrome, predict nerve injury from a fracture or plaster, and gain venous access in a collapsed patient.`,
      subsections: [
        {
          title: `Compartments of the leg and fasciotomy`,
          content: `The leg has four osteofascial compartments, each with a nerve whose sensory territory is a useful early sign of raised pressure.

| Compartment | Main contents | Nerve and sensory sign |
|---|---|---|
| Anterior | Tibialis anterior, extensor hallucis longus, extensor digitorum longus, anterior tibial vessels | Deep peroneal nerve; numbness of the first web space |
| Lateral | Peroneus longus and brevis | Superficial peroneal nerve; numbness of the dorsum of the foot |
| Superficial posterior | Gastrocnemius, soleus, plantaris | Sural nerve; lateral foot |
| Deep posterior | Tibialis posterior, flexor digitorum longus, flexor hallucis longus, posterior tibial vessels | Tibial nerve; numbness of the sole |

Compartment syndrome is diagnosed clinically by pain out of proportion to the injury and pain on passive stretch of the muscles of the compartment; pallor and pulselessness are late signs, and a palpable pulse does not exclude it. Where pressure monitoring is available, a difference between diastolic blood pressure and compartment pressure of less than about 30 mmHg supports decompression.

All four compartments are released through two full-length incisions. The anterolateral incision, placed about 2 cm in front of the fibular shaft, opens the anterior and lateral compartments on either side of the intermuscular septum, taking care of the superficial peroneal nerve as it pierces the fascia in the lower third. The medial incision, about 2 cm behind the posteromedial border of the tibia, opens the superficial posterior compartment and then, by detaching soleus from the tibia, the deep posterior compartment, while protecting the great saphenous vein and saphenous nerve. Incomplete release of the deep posterior compartment is a common technical failure.`,
        },
        {
          title: `Nerves at fracture and plaster sites`,
          content: `| Site | Nerve | Typical cause | Deficit |
|---|---|---|---|
| Neck of fibula | Common peroneal | Fracture, tight plaster or bandage, lithotomy position, prolonged lateral pressure | Foot drop, numbness of dorsum of foot and lateral leg |
| Spiral groove of humerus | Radial | Midshaft humeral fracture | Wrist drop, numbness of the first dorsal web space |
| Supracondylar humerus (child) | Median (especially anterior interosseous) and brachial artery | Extension-type supracondylar fracture | Weak thumb and index flexion; absent radial pulse |
| Medial epicondyle | Ulnar | Fracture, elbow surgery | Clawing of ring and little fingers, weak interossei |
| Surgical neck of humerus and shoulder dislocation | Axillary | Anterior dislocation | Deltoid weakness, numbness over the regimental badge area |
| Posterior hip dislocation | Sciatic (mainly peroneal division) | Dashboard injury | Foot drop |
| Volar wrist | Median nerve and its recurrent motor branch | Wrist laceration, carpal tunnel release placed too far radially | Loss of thenar opposition, numbness of the radial three and a half digits |

Every limb injury, and every patient after plaster application or positioning on the operating table, needs a documented neurovascular examination before and after treatment.`,
        },
        {
          title: `Emergency venous and intraosseous access`,
          content: `When peripheral cannulation fails in a shocked patient, anatomy offers reliable alternatives. The great saphenous vein lies constantly just anterior and superior to the medial malleolus, where a venous cutdown can be performed even when the vein cannot be seen or felt; the saphenous nerve runs with it and should not be ligated with the vein. The intraosseous route, through the flat anteromedial surface of the proximal tibia a short distance below the tibial tuberosity (avoiding the growth plate), or the distal femur or proximal humerus, provides rapid access in children and adults. The femoral vein, medial to the femoral artery below the inguinal ligament, is the most accessible central vein in emergency when ultrasound is not available.

In children under about 12 years, surgical cricothyroidotomy is avoided because the cricoid cartilage is the only complete ring supporting the trachea; needle cricothyroidotomy with jet insufflation is used as a temporary measure.`,
        },
      ],
    },
    {
      title: `Special Groups and Safe Practice with Few Resources`,
      content: `The relations described in adult textbooks change in childhood, pregnancy and old age, and several classic errors follow from forgetting this. At the same time, much of the technology used elsewhere to compensate for uncertain anatomy, such as intraoperative cholangiography, indocyanine green fluorescence, nerve monitoring, CT angiography and ureteric stents, is unavailable or unreliable in many Nigerian hospitals. The surgeon's anatomical knowledge, judgement and willingness to stop or seek help are therefore the main safeguards.`,
      subsections: [
        {
          title: `Children`,
          content: `In infants the liver and spleen are relatively large and less protected by the costal margin, so they are injured more easily by blunt trauma. The bladder is an abdominal organ in infancy and can be entered by a low transverse incision or suprapubic puncture higher than expected. The umbilical vein remains patent for some days after birth and is used for emergency neonatal access. The processus vaginalis, if patent, underlies indirect hernia and hydrocoele, both of which are treated by ligation at the deep ring without posterior wall repair. The trachea is short, soft and easily compressed or kinked, and the larynx sits higher in the neck. Abdominal wall incisions in young children are often transverse because the abdomen is wider than it is long. Pyloric stenosis presents with a palpable pyloric "olive" in the right upper quadrant, and the pyloromyotomy depends on recognising the gastric side of the pylorus, where the thickened muscle ends gradually, and the duodenal side, where it ends abruptly and the mucosa is easily perforated.`,
        },
        {
          title: `Pregnancy`,
          content: `The enlarging uterus displaces the bowel upward and laterally, makes peritoneal signs less obvious because the parietal peritoneum is lifted away from the inflamed organ, and alters the site of pain. Classical teaching held that the appendix rises progressively toward the right upper quadrant; more recent imaging studies suggest the displacement is less consistent than taught and that right lower quadrant pain remains the commonest presentation of appendicitis in pregnancy. Laparoscopic port placement is adjusted above the fundus, usually by open entry. After about 20 weeks the gravid uterus compresses the inferior vena cava when the woman lies supine, reducing venous return; a left lateral tilt or manual displacement of the uterus to the left is necessary during resuscitation and surgery. The ureters are dilated (more on the right) and the bladder is displaced upward, increasing its vulnerability at caesarean section.`,
        },
        {
          title: `The elderly`,
          content: `Older patients have thinner abdominal walls and weaker aponeuroses, more direct and femoral hernias, and more diverticular disease of the sigmoid colon. Calcified arteries make clamping and anastomosis harder and change the significance of absent pulses. Kyphosis and loss of height alter surface landmarks. Peritoneal signs are often blunted, so anatomical knowledge of referred pain and of where collections form must be combined with a low threshold for imaging.`,
        },
        {
          title: `Habits that prevent injury`,
          content: `1. Know the danger structures of every operation before starting, and say them aloud at the team briefing of the WHO Surgical Safety Checklist.
2. Identify by tracing, not by position: follow a structure until there is no doubt about what it is.
3. Use the critical view of safety, capsular dissection of the thyroid, and identification of the ureter and recurrent laryngeal nerve as routine, not only in difficult cases.
4. Stay in the embryological plane, and treat unexpected bleeding or unfamiliar anatomy as a signal to stop and reorientate.
5. Know the bail-out options for each operation, such as subtotal cholecystectomy, damage-control packing or a staged procedure, and use them early.
6. Call a senior colleague before, not after, dividing an uncertain structure.
7. Record variants and difficulties in the operation note, and disclose injuries honestly to the patient.`,
        },
        {
          title: `Learning and teaching surgical anatomy`,
          content: `Cadaveric dissection remains central to anatomy teaching in Nigerian medical schools, but cadavers are scarce and dissection time is shrinking. Residents can supplement it with operative anatomy observed and narrated during surgery, review of CT and ultrasound images with radiologists, bedside ultrasound of the neck, groin and abdominal wall, surface anatomy practised on each other, and structured video review of laparoscopic procedures. Morbidity and mortality meetings that analyse injuries in anatomical terms, asking which structure was misidentified and why, teach more than those that simply count complications.

For examinations, the WACS and NPMCN fellowship examiners expect candidates to describe anatomy in surgical terms: what structure is at risk in a given operation, how it is identified and protected, and what happens if it is injured. Drawing a clear diagram of the inguinal canal, the hepatocystic triangle, the neck triangles, the axillary nodal levels or the leg compartments, labelled from the surgeon's viewpoint, is a quick way to show understanding in vivas and essays.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most serious iatrogenic injuries are errors of anatomical recognition; identify structures by tracing them along their course, not by their expected position.`,
    `Below the arcuate line the posterior rectus sheath is absent; the motor nerves of rectus enter laterally, so midline incisions spare them while lateral vertical incisions do not.`,
    `Close midline wounds with a continuous slowly absorbable suture, a suture to wound length ratio of at least 4:1, and small bites in the aponeurosis.`,
    `Indirect inguinal hernias emerge lateral to the inferior epigastric vessels, direct hernias medial to them within Hesselbach's triangle, and femoral hernias below the inguinal ligament, lateral to the pubic tubercle.`,
    `Laparoscopic groin repair: no tacks in the triangle of doom (external iliac vessels) or the triangle of pain (lateral femoral cutaneous and genitofemoral nerves), and beware the corona mortis.`,
    `The femoral canal is bounded by three rigid structures; enlarge a strangulated femoral hernia neck medially through the lacunar ligament after checking for an abnormal obturator artery.`,
    `The critical view of safety requires a cleared hepatocystic triangle, the lower third of the gallbladder off the cystic plate, and only two structures entering the gallbladder.`,
    `A Pringle manoeuvre controls hepatic arterial and portal inflow; continued dark bleeding suggests hepatic vein or retrohepatic caval injury.`,
    `Griffiths' point at the splenic flexure is the commonest site of colonic ischaemia; typhoid perforations lie on the antimesenteric border of the terminal ileum.`,
    `Explore all central (zone 1) retroperitoneal haematomas; do not open stable lateral or pelvic haematomas after blunt trauma.`,
    `The ureter is most often injured beneath the uterine artery, at the infundibulopelvic ligament, and during sigmoid mobilisation.`,
    `The recurrent laryngeal nerve is most at risk near the ligament of Berry; the external branch of the superior laryngeal nerve runs with the superior thyroid vessels.`,
    `The spinal accessory nerve lies superficially in the posterior triangle among the nodes most often biopsied; injury causes shoulder droop and weak abduction.`,
    `Find the facial nerve trunk before dividing any branch in parotidectomy, using the tragal pointer, posterior belly of digastric and tympanomastoid suture; explore facial branch injuries behind the lateral canthus line.`,
    `Insert chest drains in the safe triangle, over the upper border of the rib below, by blunt dissection; the adult needle decompression site is now the fourth or fifth space just anterior to the midaxillary line.`,
  ],

  examTips: [
    `When asked about any operation in a viva, volunteer the structures at risk, how you identify them and what happens if they are injured; examiners reward a surgeon's view of anatomy, not a list of relations.`,
    `Draw and label diagrams from the surgeon's viewpoint: the inguinal canal opened from the front, the laparoscopic view of the myopectineal orifice, the hepatocystic triangle, the neck zones and the leg compartments.`,
    `Know the definitive intraoperative distinction between direct and indirect hernia (relation to the inferior epigastric vessels), and that clinical distinction is unreliable.`,
    `State all three criteria of the critical view of safety exactly, and be ready to describe bail-out strategies when it cannot be achieved.`,
    `For retroperitoneal haematoma questions, answer by zone and by mechanism (blunt or penetrating), then name the manoeuvre (Kocher, Cattell–Braasch or Mattox) that exposes the injured structure.`,
    `In thyroid questions, distinguish recurrent laryngeal nerve palsy (hoarseness, or stridor if bilateral) from external branch of superior laryngeal nerve injury (loss of high pitch with normal cord movement).`,
    `Learn the dentate line comparison table; examiners frequently ask about the lymphatic drainage and pain sensitivity of lesions above and below it.`,
  ],

  clinicalPearls: [
    `If bleeding starts during a dissection that was previously dry, you have probably left the plane; stop, find a landmark and go back.`,
    `In a strangulated femoral hernia, run a finger along the lacunar ligament before cutting it; an abnormal obturator artery there will bleed into the pelvis out of reach.`,
    `"Two, and only two, structures entering the gallbladder" is the single most useful sentence in laparoscopic cholecystectomy; if you cannot see it, do not clip.`,
    `A shocked patient with flank pain a few hours after femoral catheterisation has a retroperitoneal bleed from a high puncture until proved otherwise.`,
    `A watery vaginal discharge some days after hysterectomy with a normal dye test of the bladder suggests a ureterovaginal rather than a vesicovaginal fistula.`,
    `Before biopsying a posterior triangle node, mark the junction of the upper and middle thirds of the posterior border of sternocleidomastoid; the spinal accessory nerve is never far from it.`,
    `Numbness of the first web space of the foot is an early, specific sign of anterior compartment syndrome; do not wait for the pulse to disappear.`,
    `In a pregnant patient beyond about 20 weeks, tilt her to the left before anything else in resuscitation; caval compression can mimic or worsen hypovolaemia.`,
  ],

  commonMistakes: [
    `Dividing a tubular structure in Calot's triangle as "the cystic duct" without achieving the critical view of safety, leading to transection of the common bile duct.`,
    `Opening a stable perirenal or pelvic haematoma after blunt trauma, releasing the tamponade and converting a manageable injury into nephrectomy or uncontrollable pelvic bleeding.`,
    `Mass ligation of the superior thyroid pedicle high above the upper pole, injuring the external branch of the superior laryngeal nerve.`,
    `Performing a posterior triangle lymph node biopsy under poor light and local anaesthesia by an inexperienced operator, dividing the spinal accessory nerve.`,
    `Inserting chest drains below the nipple line or with a trocar, injuring the liver, spleen or diaphragm.`,
    `Placing tacks below the iliopubic tract lateral to the gonadal vessels during laparoscopic hernia repair, causing chronic thigh pain.`,
    `Assuming that a palpable distal pulse excludes compartment syndrome, and releasing only the anterior and lateral compartments at fasciotomy.`,
    `Puncturing the femoral artery at the skin crease rather than over the femoral head, resulting in a high puncture above the inguinal ligament.`,
  ],

  references: [
    `Standring S, editor. Gray's Anatomy: The Anatomical Basis of Clinical Practice. 42nd ed. London: Elsevier; 2020.`,
    `Ellis H, Mahadevan V. Clinical Anatomy: Applied Anatomy for Students and Junior Doctors. 14th ed. Oxford: Wiley-Blackwell; 2018.`,
    `Moore KL, Dalley AF, Agur AMR. Clinically Oriented Anatomy. 8th ed. Philadelphia: Wolters Kluwer; 2018.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Skandalakis JE, editor. Skandalakis' Surgical Anatomy: The Embryologic and Anatomic Basis of Modern Surgery. Athens: Paschalidis Medical Publications; 2004.`,
    `Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.`,
    `Strasberg SM, Brunt LM. Rationale and use of the critical view of safety in laparoscopic cholecystectomy. J Am Coll Surg. 2010;211(1):132–138.`,
    `HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1–165.`,
    `Heald RJ, Husband EM, Ryall RD. The mesorectum in rectal cancer surgery: the clue to pelvic recurrence? Br J Surg. 1982;69(10):613–616.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Havelock T, Teoh R, Laws D, Gleeson F; BTS Pleural Disease Guideline Group. Pleural procedures and thoracic ultrasound: British Thoracic Society pleural disease guideline 2010. Thorax. 2010;65(Suppl 2):ii61–ii76.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old trader undergoes open repair of a right groin hernia. After the external oblique aponeurosis is opened, the sac is found emerging through the deep inguinal ring, lying within the cremasteric fibres alongside the cord and lateral to the inferior epigastric vessels. How should this hernia be classified?`,
      options: [`Direct inguinal hernia`, `Femoral hernia`, `Indirect inguinal hernia`, `Pantaloon hernia`, `Spigelian hernia`],
      correctAnswer: 2,
      explanation: `A sac passing through the deep ring, within the cord coverings and lateral to the inferior epigastric vessels is an indirect inguinal hernia; the relation to these vessels is the definitive operative distinction. A direct hernia bulges through the posterior wall medial to the vessels, within Hesselbach's triangle. A pantaloon hernia has components on both sides of the vessels. A femoral hernia emerges below the inguinal ligament through the femoral ring, and a Spigelian hernia passes through the linea semilunaris, usually near the arcuate line, not through the deep ring.`,
    },
    {
      id: `q2`,
      question: `A 68-year-old woman presents with vomiting and a tender, irreducible lump below and lateral to the left pubic tubercle. At operation through a high approach the neck of the sac is too tight to reduce the strangulated bowel. Which structure should be incised to enlarge the neck, after checking it for an abnormal artery?`,
      options: [`Lacunar ligament`, `Inguinal ligament`, `Pectineal (Cooper's) ligament`, `Femoral vein sheath`, `Conjoint tendon`],
      correctAnswer: 0,
      explanation: `The femoral ring is bounded medially by the sharp lacunar ligament, which is incised medially to release a tight femoral hernia neck. An abnormal obturator artery (corona mortis) may run along its edge and must be felt for first, as division causes bleeding into the pelvis. Laterally lies the femoral vein, which must not be cut. Dividing the inguinal ligament anteriorly weakens the groin and is rarely needed. The pectineal ligament is a bony posterior boundary that cannot be usefully incised, and the conjoint tendon is not a boundary of the femoral ring.`,
    },
    {
      id: `q3`,
      question: `A 52-year-old man complains of burning pain and numbness over the anterolateral thigh since a laparoscopic totally extraperitoneal inguinal hernia repair two weeks ago. The operation note records that the mesh was fixed with tacks below the iliopubic tract, lateral to the gonadal vessels. Which nerve has most likely been injured?`,
      options: [`Ilioinguinal nerve`, `Iliohypogastric nerve`, `Obturator nerve`, `Genital branch of the genitofemoral nerve`, `Lateral femoral cutaneous nerve`],
      correctAnswer: 4,
      explanation: `Tacks below the iliopubic tract lateral to the gonadal vessels lie in the triangle of pain, which contains the lateral femoral cutaneous nerve, the femoral branch of the genitofemoral nerve and the femoral nerve. Anterolateral thigh pain and numbness (meralgia paraesthetica pattern) point to the lateral femoral cutaneous nerve. The ilioinguinal and iliohypogastric nerves lie anterior to the preperitoneal space and are typically injured in open repair, causing groin and scrotal symptoms. The genital branch supplies the scrotum and cremaster. The obturator nerve is medial and causes adductor weakness.`,
    },
    {
      id: `q4`,
      question: `During a laparoscopic cholecystectomy for symptomatic gallstones, the registrar has dissected the gallbladder neck and asks whether it is now safe to clip. Which finding establishes the critical view of safety?`,
      options: [
        `The cystic duct has been followed to its junction with the common bile duct`,
        `The hepatocystic triangle is cleared, the lower third of the gallbladder is off the cystic plate, and only two structures enter the gallbladder`,
        `An intraoperative cholangiogram shows contrast flowing freely into the duodenum`,
        `Rouviere's sulcus is clearly visible to the right of the hilum`,
        `The cystic artery is seen crossing anterior to the common hepatic duct`,
      ],
      correctAnswer: 1,
      explanation: `Strasberg's critical view of safety has three criteria: a hepatocystic triangle cleared of fat and fibrous tissue, the lower third of the gallbladder separated from the cystic plate, and two, and only two, structures entering the gallbladder. Following the cystic duct to the common duct is unnecessary and itself risks injury. Cholangiography is a separate confirmatory technique. Rouviere's sulcus is a landmark that keeps dissection at a safe level but does not identify the structures. A cystic artery crossing the common hepatic duct is a variant that warns of danger.`,
    },
    {
      id: `q5`,
      question: `A 30-year-old man with blunt abdominal trauma undergoes laparotomy for a deep laceration of the right lobe of the liver. A Pringle manoeuvre is applied with a soft clamp across the hepatoduodenal ligament, but heavy dark bleeding continues from behind the right lobe. What is the most likely source?`,
      options: [`A replaced right hepatic artery`, `The portal vein`, `The cystic artery`, `The retrohepatic inferior vena cava or hepatic veins`, `The gastroduodenal artery`],
      correctAnswer: 3,
      explanation: `The Pringle manoeuvre occludes hepatic inflow, the hepatic artery and portal vein, in the hepatoduodenal ligament. Persistent dark bleeding from behind the liver suggests outflow injury, the hepatic veins or retrohepatic vena cava, which the clamp does not control; packing and damage control are usually needed. A replaced right hepatic artery runs within the hepatoduodenal ligament and is clamped. The portal vein is also controlled. The cystic and gastroduodenal arteries would not cause dark retrohepatic bleeding. A replaced left hepatic artery in the lesser omentum would escape the clamp, but it would bleed bright arterial blood.`,
    },
    {
      id: `q6`,
      question: `A 58-year-old man on regular diclofenac for arthritis presents with haematemesis and melaena. Endoscopy shows a large ulcer on the posterior wall of the duodenal bulb with a visible vessel; endoscopic therapy fails and he remains unstable. At laparotomy and duodenotomy, which artery is most likely to be bleeding?`,
      options: [`Gastroduodenal artery`, `Left gastric artery`, `Splenic artery`, `Right gastroepiploic artery`, `Superior mesenteric artery`],
      correctAnswer: 0,
      explanation: `The gastroduodenal artery passes directly behind the first part of the duodenum, so posterior bulbar ulcers erode into it and cause major bleeding. It is under-run with sutures above, below and medially to control its transverse pancreatic branch, avoiding the common bile duct. The left gastric artery bleeds from lesser curve gastric ulcers. The splenic artery is eroded by posterior gastric ulcers penetrating the pancreas. The right gastroepiploic artery is a downstream branch along the greater curve, and the superior mesenteric artery lies deeper, below the pancreatic neck.`,
    },
    {
      id: `q7`,
      question: `A 72-year-old man develops bloody diarrhoea and left-sided abdominal pain three days after open repair of an infrarenal aortic aneurysm, during which the inferior mesenteric artery was ligated. Colonoscopy shows ischaemic mucosa. Which segment is most characteristically affected and why?`,
      options: [
        `Caecum, because the ileocolic artery is an end artery`,
        `Rectum, because the superior rectal artery is ligated`,
        `Splenic flexure, at the junction of middle colic and left colic territories`,
        `Hepatic flexure, because the right colic artery is often absent`,
        `Terminal ileum, because Peyer's patches are poorly perfused`,
      ],
      correctAnswer: 2,
      explanation: `Griffiths' point at the splenic flexure is the watershed between the superior mesenteric (middle colic) and inferior mesenteric (left colic) territories, where the marginal artery may be deficient; after inferior mesenteric ligation it is the commonest site of ischaemic colitis. The rectum is usually protected by middle and inferior rectal supply from the internal iliac arteries. The caecum and hepatic flexure lie within the superior mesenteric territory, unaffected by inferior mesenteric ligation. The terminal ileum is supplied by the superior mesenteric artery and is not a watershed.`,
    },
    {
      id: `q8`,
      question: `A 12-year-old boy in Enugu has had fever and abdominal discomfort for two weeks and now has sudden generalised abdominal pain, guarding and free air under the diaphragm. At laparotomy where is the perforation most likely to be found?`,
      options: [`Anterior wall of the duodenal bulb`, `Proximal jejunum near the duodenojejunal flexure`, `Caecal pole`, `Sigmoid colon`, `Antimesenteric border of the terminal ileum within about 60 cm of the ileocaecal valve`],
      correctAnswer: 4,
      explanation: `The history suggests typhoid ileal perforation, still a common surgical emergency in Nigeria. Salmonella Typhi ulcerates the Peyer's patches, which are concentrated in the terminal ileum, and perforations occur on the antimesenteric border, usually within about 60 cm of the ileocaecal valve. The whole bowel must still be inspected, as perforations may be multiple. Duodenal ulcer perforation is uncommon in a child and has a different history. Jejunal, caecal and sigmoid perforations are much less typical of typhoid, although caecal involvement occasionally occurs.`,
    },
    {
      id: `q9`,
      question: `A 35-year-old motorcyclist undergoes laparotomy for a ruptured spleen after a road traffic crash. After splenectomy he is stable. A non-expanding, non-pulsatile haematoma is noted around the left kidney; he had microscopic haematuria. What is the most appropriate management of the haematoma?`,
      options: [
        `Open Gerota's fascia and explore the kidney`,
        `Leave it unexplored and image the kidney after operation`,
        `Perform a left nephrectomy`,
        `Perform a left medial visceral rotation to expose the aorta`,
        `Pack the left flank and plan a re-look in 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `A perirenal haematoma is a zone 2 lesion. After blunt trauma a stable, non-expanding, non-pulsatile zone 2 haematoma should be left closed, because the retroperitoneum tamponades bleeding and exploration often ends in unnecessary nephrectomy; the kidney is then assessed by imaging. Exploration is indicated for penetrating injury or an expanding or pulsatile haematoma. Nephrectomy without assessment is unjustified. A Mattox manoeuvre is for central zone 1 injuries of the aorta and its visceral branches. Packing a stable, non-bleeding haematoma adds nothing.`,
    },
    {
      id: `q10`,
      question: `A 25-year-old man with a gunshot wound to the upper abdomen is found at laparotomy to have a large central supramesocolic retroperitoneal haematoma. The surgeon needs rapid exposure of the suprarenal aorta, coeliac trunk and origin of the superior mesenteric artery. Which manoeuvre is most appropriate?`,
      options: [
        `Kocher manoeuvre`,
        `Cattell–Braasch manoeuvre`,
        `Pringle manoeuvre`,
        `Left medial visceral rotation (Mattox manoeuvre)`,
        `Division of the ligament of Treitz alone`,
      ],
      correctAnswer: 3,
      explanation: `Left medial visceral rotation, mobilising the descending colon, spleen, pancreatic tail and stomach to the right, exposes the aorta from the hiatus downward with the coeliac, superior mesenteric and left renal origins. The Kocher manoeuvre exposes the duodenum, pancreatic head and inferior vena cava. The Cattell–Braasch (right medial visceral rotation) exposes the infrarenal vena cava and aorta and the lower duodenum, not the suprarenal aorta. The Pringle manoeuvre controls hepatic inflow. Dividing the ligament of Treitz alone gives limited infrarenal exposure.`,
    },
    {
      id: `q11`,
      question: `A 46-year-old woman develops a continuous watery vaginal discharge ten days after an abdominal hysterectomy for a large fibroid uterus. Methylene blue instilled into the bladder does not stain a vaginal swab. At which site was the injured structure most likely damaged?`,
      options: [
        `Pelviureteric junction`,
        `Where the ureter passes beneath the uterine artery lateral to the cervix`,
        `Where the ureter crosses the common iliac bifurcation at the pelvic brim`,
        `Intramural ureter within the bladder wall`,
        `Where the ureter passes behind the gonadal vessels on psoas`,
      ],
      correctAnswer: 1,
      explanation: `A watery discharge with a negative bladder dye test suggests a ureterovaginal fistula. The commonest site of ureteric injury at hysterectomy is where the ureter passes beneath the uterine artery about 1.5–2 cm lateral to the cervix, where it is clamped or ligated with the vessel. Injury at the infundibulopelvic ligament near the pelvic brim also occurs, during ligation of the ovarian vessels, but is less frequent than injury at the uterine artery. The pelviureteric junction and the segment on psoas lie outside the operative field, and an intramural injury would more often produce a vesicovaginal pattern.`,
    },
    {
      id: `q12`,
      question: `A 28-year-old man had an excision biopsy of an enlarged lymph node from the left posterior triangle of the neck, under local anaesthesia, for suspected tuberculosis. Six weeks later he has a dull ache and drooping of the left shoulder and cannot fully abduct the arm above the horizontal. Which nerve has most likely been injured?`,
      options: [`Long thoracic nerve`, `Suprascapular nerve`, `Axillary nerve`, `Dorsal scapular nerve`, `Spinal accessory nerve`],
      correctAnswer: 4,
      explanation: `The spinal accessory nerve crosses the posterior triangle superficially, among the nodes commonly biopsied, to supply trapezius. Injury causes shoulder droop, aching, weakness of abduction above the horizontal and lateral scapular winging. The long thoracic nerve lies on serratus anterior in the axilla and causes medial winging. The suprascapular nerve affects initiation of abduction and external rotation. The axillary nerve supplies deltoid and is injured at the surgical neck of the humerus. The dorsal scapular nerve supplies the rhomboids and is rarely injured at superficial node biopsy.`,
    },
    {
      id: `q13`,
      question: `During total thyroidectomy for a large multinodular goitre, the surgeon is warned that the recurrent laryngeal nerve is most commonly injured at one particular point along its course. Where is this point?`,
      options: [
        `Close to the ligament of Berry, just before the nerve enters the larynx`,
        `Where it loops beneath the aortic arch`,
        `Within the carotid sheath behind the internal jugular vein`,
        `At the upper pole alongside the superior thyroid vessels`,
        `Anterior to the thyroid isthmus`,
      ],
      correctAnswer: 0,
      explanation: `The recurrent laryngeal nerve is most vulnerable near the ligament of Berry, where the thyroid is firmly fixed to the trachea and the nerve runs immediately beside it before entering the larynx behind the cricothyroid joint; traction, haemostasis and dissection here cause most injuries. The aortic arch is outside the operative field. The vagus, not the recurrent nerve, lies in the carotid sheath. The external branch of the superior laryngeal nerve, not the recurrent nerve, runs with the superior thyroid vessels. No laryngeal nerve lies anterior to the isthmus.`,
    },
    {
      id: `q14`,
      question: `A 34-year-old choir leader complains after a thyroid lobectomy that her voice tires quickly and she can no longer reach high notes. Flexible laryngoscopy shows both vocal cords moving normally. Which nerve has most likely been injured?`,
      options: [`Recurrent laryngeal nerve`, `Internal branch of the superior laryngeal nerve`, `Vagus nerve in the carotid sheath`, `External branch of the superior laryngeal nerve`, `Ansa cervicalis`],
      correctAnswer: 3,
      explanation: `The external branch of the superior laryngeal nerve supplies cricothyroid, which tenses the vocal cord; injury causes loss of high pitch and voice fatigue while cord abduction and adduction remain normal. It runs with the superior thyroid vessels and is injured by mass ligation of the upper pole pedicle. Recurrent nerve or vagal injury would paralyse the cord, visible at laryngoscopy. The internal branch is sensory to the supraglottis, causing aspiration rather than pitch change. The ansa cervicalis supplies strap muscles and does not affect voice.`,
    },
    {
      id: `q15`,
      question: `A preoperative CT of the neck and chest before thyroidectomy reports an incidental vascular anomaly. The consultant tells the registrar to expect a non-recurrent right laryngeal nerve. Which anomaly was most likely reported?`,
      options: [
        `Double aortic arch`,
        `Persistent left superior vena cava`,
        `Aberrant right subclavian artery arising from the distal aortic arch`,
        `Patent ductus arteriosus`,
        `Cervical rib on the right`,
      ],
      correctAnswer: 2,
      explanation: `The right recurrent nerve normally loops under the right subclavian artery. When the right subclavian artery arises aberrantly from the distal arch and passes behind the oesophagus (arteria lusoria), there is no vessel for the nerve to hook around, so it passes directly from the vagus to the larynx. A double aortic arch causes tracheal compression but not this anomaly. A persistent left superior vena cava and patent ductus arteriosus do not affect the right nerve. A cervical rib causes thoracic outlet syndrome.`,
    },
    {
      id: `q16`,
      question: `A 47-year-old woman notices, four weeks after mastectomy and axillary clearance, that her shoulder blade on the operated side sticks out when she pushes against a wall. Which structure was injured during the dissection?`,
      options: [`Thoracodorsal nerve`, `Medial pectoral nerve`, `Intercostobrachial nerve`, `Lateral pectoral nerve`, `Long thoracic nerve`],
      correctAnswer: 4,
      explanation: `The long thoracic nerve runs on the outer surface of serratus anterior on the medial wall of the axilla. Injury paralyses serratus anterior, producing medial winging of the scapula when the patient pushes forward. The thoracodorsal nerve supplies latissimus dorsi and causes weak adduction and internal rotation without winging. The pectoral nerves supply the pectoral muscles and cause atrophy of pectoralis major. The intercostobrachial nerve is sensory and causes numbness of the medial upper arm.`,
    },
    {
      id: `q17`,
      question: `A 52-year-old woman reports numbness over the inner and back of her upper arm since a level I–II axillary clearance for breast cancer. Shoulder movement and strength are normal. Which nerve was most likely divided?`,
      options: [`Intercostobrachial nerve`, `Thoracodorsal nerve`, `Long thoracic nerve`, `Axillary nerve`, `Musculocutaneous nerve`],
      correctAnswer: 0,
      explanation: `The intercostobrachial nerve, the lateral cutaneous branch of the second intercostal nerve, crosses the axilla transversely to supply the skin of the medial and posterior upper arm. It is frequently divided during axillary clearance, producing numbness or sometimes chronic pain, with no motor deficit. The thoracodorsal and long thoracic nerves are motor, causing weakness of latissimus dorsi or scapular winging. The axillary nerve affects deltoid and lateral arm sensation, and the musculocutaneous nerve affects elbow flexion and lateral forearm sensation.`,
    },
    {
      id: `q18`,
      question: `During axillary dissection for breast cancer in a 44-year-old woman, the surgeon retracts pectoralis minor and finds enlarged, firm nodes lying directly behind the muscle. To which nodal level do these belong?`,
      options: [`Level I`, `Interpectoral (Rotter's) group, separate from all levels`, `Level II`, `Level III`, `Internal mammary group`],
      correctAnswer: 2,
      explanation: `Axillary nodal levels are defined by pectoralis minor: level I nodes lie lateral to (below) the muscle, level II nodes lie behind it, and level III (apical) nodes lie medial to (above) it. Nodes directly behind the muscle are therefore level II. Rotter's interpectoral nodes lie between pectoralis major and minor and are usually grouped with level II, but these nodes lie behind, not in front of, pectoralis minor. Internal mammary nodes lie in the parasternal intercostal spaces, not in the axilla.`,
    },
    {
      id: `q19`,
      question: `A 23-year-old man with a stab wound to the right chest has a moderate haemothorax on chest X-ray and is haemodynamically stable. Which site and technique are most appropriate for tube thoracostomy?`,
      options: [
        `Second intercostal space in the midclavicular line, just below the rib above`,
        `Fifth intercostal space in the safe triangle, just over the upper border of the rib below, by blunt dissection`,
        `Fifth intercostal space in the midaxillary line, just below the lower border of the rib above`,
        `Seventh intercostal space in the posterior axillary line, using a trocar`,
        `Fourth intercostal space just lateral to the sternal edge`,
      ],
      correctAnswer: 1,
      explanation: `The safe triangle, between the lateral edges of pectoralis major and latissimus dorsi above a line at the nipple level (about the fifth space), avoids major vessels and the diaphragm. The intercostal neurovascular bundle runs under the lower border of each rib, so the drain passes over the upper border of the rib below, after blunt dissection rather than trocar insertion. The second space anteriorly is not used for haemothorax drainage. Going below the rib above risks the intercostal vessels. Low posterior sites risk the diaphragm and abdomen. A parasternal site risks the internal thoracic artery.`,
    },
    {
      id: `q20`,
      question: `A 40-year-old man with a tibial plateau fracture is placed in a tightly applied above-knee plaster cast. The next day he cannot dorsiflex his ankle or extend his toes and has numbness over the dorsum of the foot. Where is the injured nerve most likely being compressed?`,
      options: [`The tibial nerve in the popliteal fossa`, `The sciatic nerve at the greater sciatic notch`, `The deep peroneal nerve at the ankle`, `The common peroneal nerve at the neck of the fibula`, `The saphenous nerve at the medial knee`],
      correctAnswer: 3,
      explanation: `The common peroneal nerve winds superficially around the neck of the fibula, where it is compressed by tight plaster, bandages, fractures or poor positioning. Its deep branch supplies the ankle and toe extensors and its superficial branch the dorsum of the foot, so injury causes foot drop and dorsal numbness. Tibial nerve injury causes loss of plantarflexion and sole numbness. Sciatic injury at the notch would also affect hamstrings and the tibial component. Deep peroneal injury at the ankle spares dorsiflexion. The saphenous nerve is purely sensory to the medial leg.`,
    },
    {
      id: `q21`,
      question: `A 19-year-old man has a closed tibial shaft fracture after a motorcycle crash. Six hours later he has severe pain on passive plantar flexion of the toes and reduced sensation in the first web space of the foot. Dorsalis pedis pulse is palpable. Which compartment is primarily involved?`,
      options: [`Anterior compartment`, `Lateral compartment`, `Superficial posterior compartment`, `Deep posterior compartment`, `Interosseous compartment of the foot`],
      correctAnswer: 0,
      explanation: `Passive plantar flexion of the toes stretches the anterior compartment extensors, and the first web space is supplied by the deep peroneal nerve, which runs in the anterior compartment, so the anterior compartment is involved. A palpable pulse does not exclude compartment syndrome. Lateral compartment pressure affects the superficial peroneal nerve, numbing the dorsum of the foot. Deep posterior involvement affects the tibial nerve and the sole, with pain on passive toe extension. Fasciotomy must nevertheless release all four compartments.`,
    },
    {
      id: `q22`,
      question: `A 63-year-old man becomes hypotensive with right flank and back pain four hours after diagnostic coronary angiography through the right femoral artery. There is no groin swelling. A review of the access images shows the arterial puncture was above the inguinal ligament. What is the most likely complication?`,
      options: [`Arteriovenous fistula`, `Femoral artery pseudoaneurysm in the thigh`, `Retroperitoneal haemorrhage`, `Femoral nerve injury`, `Groin lymphocele`],
      correctAnswer: 2,
      explanation: `A puncture above the inguinal ligament enters the external iliac artery, which cannot be compressed against the femoral head; bleeding tracks silently into the retroperitoneum, presenting with hypotension and flank or back pain without a groin mass. Arteriovenous fistula and pseudoaneurysm are associated with low punctures below the bifurcation and usually produce a bruit or pulsatile groin swelling. Femoral nerve injury causes quadriceps weakness and thigh numbness, not shock. A lymphocele is a late, non-haemorrhagic swelling.`,
    },
    {
      id: `q23`,
      question: `A final-year student examining a patient with suspected acute cholecystitis is asked to place her fingers where the gallbladder fundus is normally found to elicit Murphy's sign. Where should she palpate?`,
      options: [`McBurney's point`, `The xiphisternum`, `The tip of the right twelfth rib`, `Just above the umbilicus in the midline`, `Where the lateral border of the right rectus meets the costal margin`],
      correctAnswer: 4,
      explanation: `The fundus of the gallbladder is classically marked where the lateral border of the right rectus abdominis (linea semilunaris) meets the costal margin, near the tip of the ninth costal cartilage, close to the transpyloric plane. Murphy's sign is elicited there by arrest of inspiration on palpation. McBurney's point marks the base of the appendix. The xiphisternum overlies the epigastrium. The twelfth rib tip is posterolateral, near the kidney. The periumbilical midline is the site of referred midgut pain, not of the gallbladder.`,
    },
    {
      id: `q24`,
      question: `A 55-year-old man has normal erections and urinary function but notices dry ejaculation (no ejaculate) after an anterior resection for upper rectal cancer with high ligation of the inferior mesenteric artery. Damage to which structure best explains this?`,
      options: [`Pudendal nerve`, `Pelvic splanchnic nerves (nervi erigentes)`, `Obturator nerve`, `Superior hypogastric plexus or hypogastric nerves`, `Genitofemoral nerve`],
      correctAnswer: 3,
      explanation: `The superior hypogastric plexus, lying in front of the aortic bifurcation and sacral promontory, and the hypogastric nerves carry sympathetic fibres controlling emission and bladder neck closure. They are injured at high inferior mesenteric ligation or posterior mesorectal dissection, causing retrograde ejaculation or anejaculation with preserved erection. The pelvic splanchnic nerves are parasympathetic; their injury causes erectile and bladder dysfunction. The pudendal nerve supplies the external sphincter and perineal sensation. The obturator and genitofemoral nerves do not control ejaculation.`,
    },
    {
      id: `q25`,
      question: `A 60-year-old woman has a biopsy-proven squamous cell carcinoma of the anal canal lying entirely below the dentate line. When staging her clinically, which lymph node group should be examined first for the primary nodal drainage of this tumour?`,
      options: [`Internal iliac nodes`, `Superficial inguinal nodes`, `Para-aortic nodes`, `Inferior mesenteric nodes`, `Obturator nodes`],
      correctAnswer: 1,
      explanation: `Below the dentate line the anal canal is derived from ectoderm, with somatic innervation, systemic venous drainage and lymphatic drainage to the superficial inguinal nodes, which must be examined clinically and imaged. Above the dentate line drainage is to the internal iliac and inferior mesenteric nodes, following the superior rectal vessels. Para-aortic nodes are distant nodal sites, and obturator nodes are part of the lateral pelvic sidewall group drained from the lower rectum, not the primary drainage of the perianal skin and lower anal canal.`,
    },
  ],
};

export default article;
