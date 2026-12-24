-- ============================================================================
-- CME library: put articles under the right topic.
--
-- The original import filed many Surgery 1 and Surgery 4 articles (and one
-- Surgery 3 article) under unrelated topics, e.g. "Abdominal Wall Hernias"
-- under "Endocrine Surgery - Adrenal and Parathyroid". This script:
--   * adds 6 Surgery 4 topics that had no home (hernias, emergency general
--     surgery, HPB, colorectal/anorectal, upper GI, perioperative care);
--   * moves each listed article to its correct topic.
-- It renames and deletes nothing: test-bank questions also hang off topics,
-- so existing topics are left exactly as they are.
-- Each move only happens while the article still sits under the wrong topic
-- it was imported with, so running the script twice changes nothing.
-- All or nothing. The table at the end shows each article's topic afterwards.
-- ============================================================================

BEGIN;

INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000101-0000-0000-0000-000000000101', id, 'Hernias and the Abdominal Wall', 'Groin, ventral and incisional hernias and abdominal wall reconstruction', 151 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;
INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000102-0000-0000-0000-000000000102', id, 'Emergency General Surgery', 'Acute abdomen, intestinal obstruction, mesenteric ischaemia and gastrointestinal bleeding', 152 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;
INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000103-0000-0000-0000-000000000103', id, 'Hepatobiliary and Pancreatic Surgery', 'Gallstones, biliary tract disease and pancreatitis', 153 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;
INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000104-0000-0000-0000-000000000104', id, 'Colorectal and Anorectal Surgery', 'Benign colorectal, anorectal and perianal disease, including IBD, diverticular disease and volvulus', 154 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;
INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000105-0000-0000-0000-000000000105', id, 'Upper Gastrointestinal Surgery', 'Peptic ulcer disease and benign gastroduodenal surgery', 155 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;
INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT 'c4000106-0000-0000-0000-000000000106', id, 'Perioperative Care', 'Preoperative assessment and postoperative complications', 156 FROM rotation_categories WHERE id = 'a0000004-0000-0000-0000-000000000004'
  ON CONFLICT (id) DO NOTHING;

-- Abdominal Incisions: Surgical Approaches and Techniques: Blood Conservation Techniques -> Abdominal Wound Incisions
UPDATE cme_articles SET topic_id = 'b0000011-0000-0000-0000-000000000011', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100008-0000-0000-0000-000000000008' AND topic_id = 'b0000008-0000-0000-0000-000000000008';
-- Blood Conservation Strategies and Autotransfusion in Modern Surgical Practice: TPR Chart and Pyrexia Patterns -> Blood Conservation Techniques
UPDATE cme_articles SET topic_id = 'b0000008-0000-0000-0000-000000000008', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100002-0000-0000-0000-000000000002' AND topic_id = 'b0000002-0000-0000-0000-000000000002';
-- Clinical Mensuration and Physical Examination in Surgery: Surgical Wounds and Antibiotic Prophylaxis -> Mensuration and Gauges in Medical Practice
UPDATE cme_articles SET topic_id = 'b0000006-0000-0000-0000-000000000006', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100010-0000-0000-0000-000000000010' AND topic_id = 'b0000010-0000-0000-0000-000000000010';
-- Intraoperative Monitoring: Principles and Practice: Nasogastric Intubation -> Intraoperative Monitoring
UPDATE cme_articles SET topic_id = 'b0000015-0000-0000-0000-000000000015', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100012-0000-0000-0000-000000000012' AND topic_id = 'b0000012-0000-0000-0000-000000000012';
-- Nasogastric Intubation: Indications, Techniques, and Management: Abdominal Wound Incisions -> Nasogastric Intubation
UPDATE cme_articles SET topic_id = 'b0000012-0000-0000-0000-000000000012', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100011-0000-0000-0000-000000000011' AND topic_id = 'b0000011-0000-0000-0000-000000000011';
-- Surgical Wounds and Evidence-Based Wound Management: Sutures and Surgical Needles -> Surgical Wounds and Antibiotic Prophylaxis
UPDATE cme_articles SET topic_id = 'b0000010-0000-0000-0000-000000000010', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100005-0000-0000-0000-000000000005' AND topic_id = 'b0000005-0000-0000-0000-000000000005';
-- Sutures and Surgical Instruments: A Comprehensive Guide: Mensuration and Gauges in Medical Practice -> Sutures and Surgical Needles
UPDATE cme_articles SET topic_id = 'b0000005-0000-0000-0000-000000000005', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100006-0000-0000-0000-000000000006' AND topic_id = 'b0000006-0000-0000-0000-000000000006';
-- TPR Charts and Patient Monitoring in Surgical Care: Intraoperative Monitoring -> TPR Chart and Pyrexia Patterns
UPDATE cme_articles SET topic_id = 'b0000002-0000-0000-0000-000000000002', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'a1100015-0000-0000-0000-000000000015' AND topic_id = 'b0000015-0000-0000-0000-000000000015';
-- Perioperative Cardiac Risk Assessment: Evidence-Based Strategies: Venous Thromboembolism Prevention -> Preoperative Assessment and Optimization
UPDATE cme_articles SET topic_id = 'c0000130-0000-0000-0000-000000000130', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0000415-0000-0000-0000-000000000115' AND topic_id = 'c0000180-0000-0000-0000-000000000180';
-- Abdominal Wall Hernias: Endocrine Surgery - Adrenal and Parathyroid -> Hernias and the Abdominal Wall
UPDATE cme_articles SET topic_id = 'c4000101-0000-0000-0000-000000000101', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040049-0000-0000-0000-000000000049' AND topic_id = 'c4000043-0000-0000-0000-000000000043';
-- Acute Appendicitis: Bariatric Surgery -> Emergency General Surgery
UPDATE cme_articles SET topic_id = 'c4000102-0000-0000-0000-000000000102', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040050-0000-0000-0000-000000000050' AND topic_id = 'c4000044-0000-0000-0000-000000000044';
-- Acute Limb Ischemia: Varicose Veins and Venous Ulcers -> Peripheral Arterial Disease
UPDATE cme_articles SET topic_id = 'c4000005-0000-0000-0000-000000000005', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040039-0000-0000-0000-000000000039' AND topic_id = 'c4000001-0000-0000-0000-000000000001';
-- Acute Pancreatitis Management: Cerebrovascular Disorders -> Hepatobiliary and Pancreatic Surgery
UPDATE cme_articles SET topic_id = 'c4000103-0000-0000-0000-000000000103', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040044-0000-0000-0000-000000000044' AND topic_id = 'c4000038-0000-0000-0000-000000000038';
-- Adrenal Tumors and Adrenalectomy: Functional Neurosurgery -> Endocrine Surgery - Adrenal and Parathyroid
UPDATE cme_articles SET topic_id = 'c4000043-0000-0000-0000-000000000043', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040047-0000-0000-0000-000000000047' AND topic_id = 'c4000041-0000-0000-0000-000000000041';
-- Bariatric Surgery Overview: Pancreatic Cancer -> Bariatric Surgery
UPDATE cme_articles SET topic_id = 'c4000044-0000-0000-0000-000000000044', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040032-0000-0000-0000-000000000032' AND topic_id = 'c4000028-0000-0000-0000-000000000028';
-- Biliary Tract Surgery: Spinal Disorders -> Hepatobiliary and Pancreatic Surgery
UPDATE cme_articles SET topic_id = 'c4000103-0000-0000-0000-000000000103', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040043-0000-0000-0000-000000000043' AND topic_id = 'c4000037-0000-0000-0000-000000000037';
-- Brain Tumors: A Surgical Perspective: Gastric Cancer -> Brain Tumors
UPDATE cme_articles SET topic_id = 'c4000036-0000-0000-0000-000000000036', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040029-0000-0000-0000-000000000029' AND topic_id = 'c4000025-0000-0000-0000-000000000025';
-- Colonic Volvulus: Surgical Infections -> Colorectal and Anorectal Surgery
UPDATE cme_articles SET topic_id = 'c4000104-0000-0000-0000-000000000104', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040053-0000-0000-0000-000000000053' AND topic_id = 'c4000047-0000-0000-0000-000000000047';
-- Common Anorectal Disorders: Traumatic Brain Injury -> Colorectal and Anorectal Surgery
UPDATE cme_articles SET topic_id = 'c4000104-0000-0000-0000-000000000104', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040041-0000-0000-0000-000000000041' AND topic_id = 'c4000035-0000-0000-0000-000000000035';
-- Diverticular Disease: Transplant Surgery Principles -> Colorectal and Anorectal Surgery
UPDATE cme_articles SET topic_id = 'c4000104-0000-0000-0000-000000000104', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040051-0000-0000-0000-000000000051' AND topic_id = 'c4000045-0000-0000-0000-000000000045';
-- Gastrointestinal Bleeding: Surgical Ethics and Principles -> Emergency General Surgery
UPDATE cme_articles SET topic_id = 'c4000102-0000-0000-0000-000000000102', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040055-0000-0000-0000-000000000055' AND topic_id = 'c4000049-0000-0000-0000-000000000049';
-- Head and Neck Cancer Overview: Soft Tissue Sarcomas -> Head and Neck Cancer
UPDATE cme_articles SET topic_id = 'c4000033-0000-0000-0000-000000000033', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040036-0000-0000-0000-000000000036' AND topic_id = 'c4000032-0000-0000-0000-000000000032';
-- Hydrocephalus: Principles and Management: Thyroid Cancer -> Hydrocephalus and CSF Disorders
UPDATE cme_articles SET topic_id = 'c4000039-0000-0000-0000-000000000039', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040031-0000-0000-0000-000000000031' AND topic_id = 'c4000027-0000-0000-0000-000000000027';
-- Intestinal Obstruction: Hydrocephalus and CSF Disorders -> Emergency General Surgery
UPDATE cme_articles SET topic_id = 'c4000102-0000-0000-0000-000000000102', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040045-0000-0000-0000-000000000045' AND topic_id = 'c4000039-0000-0000-0000-000000000039';
-- Mesenteric Ischemia: Surgical Critical Care -> Emergency General Surgery
UPDATE cme_articles SET topic_id = 'c4000102-0000-0000-0000-000000000102', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040052-0000-0000-0000-000000000052' AND topic_id = 'c4000046-0000-0000-0000-000000000046';
-- Necrotizing Fasciitis: Lung Cancer -> Surgical Infections
UPDATE cme_articles SET topic_id = 'c4000047-0000-0000-0000-000000000047', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040040-0000-0000-0000-000000000040' AND topic_id = 'c4000030-0000-0000-0000-000000000030';
-- Nutritional Support in Surgery: Melanoma and Skin Cancer -> Surgical Nutrition
UPDATE cme_articles SET topic_id = 'c4000048-0000-0000-0000-000000000048', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040035-0000-0000-0000-000000000035' AND topic_id = 'c4000031-0000-0000-0000-000000000031';
-- Organ Transplantation Fundamentals: Liver Tumors -> Transplant Surgery Principles
UPDATE cme_articles SET topic_id = 'c4000045-0000-0000-0000-000000000045', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040033-0000-0000-0000-000000000033' AND topic_id = 'c4000029-0000-0000-0000-000000000029';
-- Pilonidal Disease: Surgical Nutrition -> Colorectal and Anorectal Surgery
UPDATE cme_articles SET topic_id = 'c4000104-0000-0000-0000-000000000104', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040054-0000-0000-0000-000000000054' AND topic_id = 'c4000048-0000-0000-0000-000000000048';
-- Postoperative Complications: Vascular Injuries -> Perioperative Care
UPDATE cme_articles SET topic_id = 'c4000106-0000-0000-0000-000000000106', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040060-0000-0000-0000-000000000060' AND topic_id = 'c4000006-0000-0000-0000-000000000006';
-- Preoperative Assessment: Cardiac Tamponade and Chest Trauma -> Perioperative Care
UPDATE cme_articles SET topic_id = 'c4000106-0000-0000-0000-000000000106', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040059-0000-0000-0000-000000000059' AND topic_id = 'c4000007-0000-0000-0000-000000000007';
-- Primary Hyperparathyroidism: Pediatric Neurosurgery -> Endocrine Surgery - Adrenal and Parathyroid
UPDATE cme_articles SET topic_id = 'c4000043-0000-0000-0000-000000000043', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040048-0000-0000-0000-000000000048' AND topic_id = 'c4000042-0000-0000-0000-000000000042';
-- Retroperitoneal Tumors: Abdominal Trauma -> Soft Tissue Sarcomas
UPDATE cme_articles SET topic_id = 'c4000032-0000-0000-0000-000000000032', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040057-0000-0000-0000-000000000057' AND topic_id = 'c4000009-0000-0000-0000-000000000009';
-- Soft Tissue Sarcomas: Head and Neck Cancer -> Soft Tissue Sarcomas
UPDATE cme_articles SET topic_id = 'c4000032-0000-0000-0000-000000000032', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040037-0000-0000-0000-000000000037' AND topic_id = 'c4000033-0000-0000-0000-000000000033';
-- Spleen: Trauma and Splenectomy: Peripheral Nerve Surgery -> Abdominal Trauma
UPDATE cme_articles SET topic_id = 'c4000009-0000-0000-0000-000000000009', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040046-0000-0000-0000-000000000046' AND topic_id = 'c4000040-0000-0000-0000-000000000040';
-- Subarachnoid Hemorrhage: Esophageal Cancer -> Cerebrovascular Disorders
UPDATE cme_articles SET topic_id = 'c4000038-0000-0000-0000-000000000038', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040030-0000-0000-0000-000000000030' AND topic_id = 'c4000026-0000-0000-0000-000000000026';
-- Surgical Critical Care Essentials: Plastic and Reconstructive Surgery -> Surgical Critical Care
UPDATE cme_articles SET topic_id = 'c4000046-0000-0000-0000-000000000046', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040038-0000-0000-0000-000000000038' AND topic_id = 'c4000034-0000-0000-0000-000000000034';
-- Surgical Management of IBD: Comprehensive Surgical Review -> Colorectal and Anorectal Surgery
UPDATE cme_articles SET topic_id = 'c4000104-0000-0000-0000-000000000104', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040056-0000-0000-0000-000000000056' AND topic_id = 'c4000050-0000-0000-0000-000000000050';
-- Surgical Management of Peptic Ulcer Disease: Brain Tumors -> Upper Gastrointestinal Surgery
UPDATE cme_articles SET topic_id = 'c4000105-0000-0000-0000-000000000105', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040042-0000-0000-0000-000000000042' AND topic_id = 'c4000036-0000-0000-0000-000000000036';
-- Surgical Site Infections: Lung Cancer -> Surgical Infections
UPDATE cme_articles SET topic_id = 'c4000047-0000-0000-0000-000000000047', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040034-0000-0000-0000-000000000034' AND topic_id = 'c4000030-0000-0000-0000-000000000030';
-- Surgical Wound Management: Chronic Leg Ulcers -> Plastic and Reconstructive Surgery
UPDATE cme_articles SET topic_id = 'c4000034-0000-0000-0000-000000000034', updated_at = CURRENT_TIMESTAMP
 WHERE id = 'd0040058-0000-0000-0000-000000000058' AND topic_id = 'c4000002-0000-0000-0000-000000000002';

COMMIT;

SELECT c.code AS category, a.title, t.name AS topic
  FROM cme_articles a JOIN topics t ON t.id = a.topic_id JOIN rotation_categories c ON c.id = a.category_id
 WHERE a.id IN ('a1100008-0000-0000-0000-000000000008', 'a1100002-0000-0000-0000-000000000002', 'a1100010-0000-0000-0000-000000000010', 'a1100012-0000-0000-0000-000000000012', 'a1100011-0000-0000-0000-000000000011', 'a1100005-0000-0000-0000-000000000005', 'a1100006-0000-0000-0000-000000000006', 'a1100015-0000-0000-0000-000000000015', 'd0000415-0000-0000-0000-000000000115', 'd0040049-0000-0000-0000-000000000049', 'd0040050-0000-0000-0000-000000000050', 'd0040039-0000-0000-0000-000000000039', 'd0040044-0000-0000-0000-000000000044', 'd0040047-0000-0000-0000-000000000047', 'd0040032-0000-0000-0000-000000000032', 'd0040043-0000-0000-0000-000000000043', 'd0040029-0000-0000-0000-000000000029', 'd0040053-0000-0000-0000-000000000053', 'd0040041-0000-0000-0000-000000000041', 'd0040051-0000-0000-0000-000000000051', 'd0040055-0000-0000-0000-000000000055', 'd0040036-0000-0000-0000-000000000036', 'd0040031-0000-0000-0000-000000000031', 'd0040045-0000-0000-0000-000000000045', 'd0040052-0000-0000-0000-000000000052', 'd0040040-0000-0000-0000-000000000040', 'd0040035-0000-0000-0000-000000000035', 'd0040033-0000-0000-0000-000000000033', 'd0040054-0000-0000-0000-000000000054', 'd0040060-0000-0000-0000-000000000060', 'd0040059-0000-0000-0000-000000000059', 'd0040048-0000-0000-0000-000000000048', 'd0040057-0000-0000-0000-000000000057', 'd0040037-0000-0000-0000-000000000037', 'd0040046-0000-0000-0000-000000000046', 'd0040030-0000-0000-0000-000000000030', 'd0040038-0000-0000-0000-000000000038', 'd0040056-0000-0000-0000-000000000056', 'd0040042-0000-0000-0000-000000000042', 'd0040034-0000-0000-0000-000000000034', 'd0040058-0000-0000-0000-000000000058')
 ORDER BY c.code, a.title;
