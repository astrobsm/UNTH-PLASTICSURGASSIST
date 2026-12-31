# Live check: 30–31 Dec 2026 features

Use a **test patient** with a made-up name (for example "Test Patient Ada", hospital number TEST-001). Never use a real patient.
Sign in as a consultant unless a step says otherwise. For each step, tick it if it worked. If it didn't, write what you saw and send a screenshot.

## 1. Condition review → letters, MDT, weekly reviews (cb0003d)
- [ ] Open the test patient → start a **Chronic leg ulcer** review. Enter weight, height and age.
- [ ] Before signing: the care plan shows a **7-day meal plan**, a **dietitian letter** (calories, protein, fluid, condition) and **Referrals** with tick boxes.
- [ ] Send the review for approval, then approve and sign it from **Approvals**.
- [ ] Consults → **Delivered** tab: one outgoing consult per ticked unit. Print one, and tap the WhatsApp button. It must only open WhatsApp, not send anything.
- [ ] MDT page: each invited unit is now on the patient's team.
- [ ] Patient timeline: a **weekly review slot** for each unit. Mark one week Done.
- [ ] As a dietitian: the meal plan is in the approvals queue and a push notification arrived.

## 2. Approvals queue (new today)
- [ ] Nutrition item → **Request changes** with a reason. The author sees "Sent back for changes" on the nutrition page.
- [ ] Scribe plan → **Edit then approve**: untick one line, add an instruction, approve. The saved plan matches.
- [ ] Back on the signed leg-ulcer review: after the dietitian approves, the care plan shows "approved by <name> on <date>".
- [ ] Discharge summary pending approval → approve it from the patient's Discharge tab.

## 3. Results
- [ ] Add a lab result for the test patient: creatinine 250 µmol/L, K 5.9.
- [ ] Patient Summary tab: small **trend charts** appear. Investigations → Trends shows the full charts.
- [ ] Prescribe **metformin** and **lisinopril**: red/amber warnings show the result date. Continuing needs a one-line reason.
- [ ] In a review with creatinine and eGFR boxes: eGFR fills itself and says "Calculated". Typing a lab value makes it say "From lab".
- [ ] Results review → **Request repeat** on a "repeat" line. The request form prints, and the ward round shows "repeat due".

## 4. Theatre and antibiotics
- [ ] Book the test patient for an elective operation. The booking list shows a **readiness badge**; opening it lists the missing items (Hb, INR, consent…).
- [ ] Prescribe IV ceftriaxone with no duration: the stewardship panel asks for an indication and review date.

## 5. Trackers and reports
- [ ] **Wound Healing Tracker** (menu → Ward → Wounds): the test patient's wound appears if it has two measurements.
- [ ] **Follow-up Tracker**: the signed review's follow-up appears under "due". The WhatsApp link only opens WhatsApp.
- [ ] **Outcome Audit**: export PDF and Excel. Check that **no patient names** appear anywhere.
- [ ] **Consumables Cost**: lines appear with "price missing" (no price list exists yet).

## 6. Burns and safety
- [ ] Burn Care → **Charts to re-check**: the list loads. Mark one row "Checked — chart correct".
- [ ] Old burn chart with photo-estimate regions: the red banner shows on the monitoring screen.
- [ ] Admin page: no invented figures (uptime, "92% health"). Backup tab points to Supabase.

## 7. Handouts and weight
- [ ] Any condition review → handout language **Igbo**, then **Pidgin**: prints, with the "draft translation" notice.
- [ ] Vital Signs → "Can't weigh? Estimate from knee height + MUAC": an adult gets "est." weight; a child gets a reason instead.

## 8. Claude features (still never tested live)
- [ ] Wound photo → Claude draft review → edit → consultant signs.
- [ ] Meeting deck: generate one section, export PPTX.
