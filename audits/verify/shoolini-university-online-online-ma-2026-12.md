# Verify: shoolini-university-online (Shoolini University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c5) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Page on our site:** https://edifyedu.in/universities/shoolini-university-online/ma
**Site record:** `lib/data.ts:1521` (programs `:1565` lists 'MA'; no programDetails MA block); `data/university-profiles/shoolini-university-online.json:405-426` programmes.MA
**Official sources read today:** https://shoolini.online/ma_eng.php, https://shoolini.online/majmc.php, https://shooliniuniversity.com/ (links online.shooliniuniversity.com, which redirects to shoolini.online)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List), not refetched. NAAC not checked. nirfindia.org returns 403 (blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA page on the university portal | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | profile pageUrl (see site record) | MATCH |
| 2 | Fee | MA English Literature: regular ₹84,000; fee after scholarship ₹60,000; ₹15,000 per semester (x 4); application ₹500. MA JMC: regular ₹1,33,333; fee after scholarship ₹80,000; ₹20,000 per semester (x 4); application ₹500 | https://shoolini.online/ma_eng.php ; https://shoolini.online/majmc.php | 2026-12-03 | FOUND | no MA fee anywhere: lib/data.ts has no programDetails MA block (top-level feeMin/feeMax :1554-1555 are MBA); profile MA block has no fee | FIX (missing on our site; MAJOR: note only, Rishi sets fees) |
| 3 | Duration | 2 years, 4 semesters | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | profile `:420` '2 Years, 4 semesters' | MATCH |
| 4 | Eligibility | English: Bachelor's degree with any discipline with minimum of 40% marks; 60% for international students. JMC: Graduation in any discipline with minimum 40% marks | https://shoolini.online/ma_eng.php ; https://shoolini.online/majmc.php | 2026-12-03 | FOUND | profile `:416` "Bachelor's degree in any discipline with minimum 40% marks (60% international)" | MATCH |
| 5 | MA subjects | English Literature (portal: yes); Journalism & Mass Communication (portal: yes) | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | profile `:409` names English Literature and JMC | MATCH (both subjects); semester course lists MISSING ON OUR SITE (profile curriculum empty) |
| 6 | Curriculum | Course lists published for: English Literature, Journalism & Mass Communication (see JSON) | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | profile curriculum empty or one line | FIX (missing on our site) |
| 7 | Learning method | Live sessions; LMS discussion forum/chat for faculty interaction; Self-learning material on the LMS; Calendar of due dates on the LMS | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 9 | Student/career support | Choice of one free add-on: interview-prep platform access, study-abroad pathway support, or government-exam prep/upskilling courses; Admissions counsellor contact | https://shoolini.online/ma_eng.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 10 | UGC-DEB online: MA English Literature | row 12375, 2026-27 July Online(OL) Shoolini University of Biotechnology and Management Sciences, MASTER OF ARTS (ENGLISH LITERATURE); 2025-26 Online(OL) row 428 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 11 | UGC-DEB online: MA Journalism & Mass Communication | row 10132, 2026-27 July Online(OL) Shoolini University of Biotechnology and Management Sciences, MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 Online(OL) row 1104 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 12 | NAAC | Not checked today | - | 2026-12-03 | NOT CHECKED | Not checked today; lib/data.ts:1548 shows 'A+'. | MATCH (out of scope today) |

**Counts:** FIX 4 · MATCH 8 · UNCLEAR 0

## Notes
- MAJOR: note only. Portal prints per-semester and after-scholarship totals; our site prints no MA fee. Marketed 'You save' percentages not recorded.
- The DEB register also lists Shoolini MA English Literature in ODL mode (row 12988, 2026-27); that is distance, not online.
- Both pages show 'August 2026' start and an expired 'January 2027 session' banner; intake not recorded.
- Pages claim '250+ hiring partners' and a 'Pay-after-Placement' link with no terms; not recorded as facts (no employer names, no placement figures).
- Exam mode is not stated on either MA page (decision: drop the line).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No MA programDetails block exists for this university, so no templated placeholder range (₹48K – ₹117K / ₹58K – ₹130K / ₹39K – ₹97K) applies here.
- Facts no reachable official page states are marked NOT PUBLISHED (decision: drop the line); nothing invented.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
