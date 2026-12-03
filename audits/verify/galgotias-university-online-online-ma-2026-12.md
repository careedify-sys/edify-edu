# Verify: galgotias-university-online (Galgotias University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c5) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Page on our site:** https://edifyedu.in/universities/galgotias-university-online/ma
**Site record:** `lib/data.ts:1859` (programs `:1910` lists 'MA'; no programDetails MA block); `data/university-profiles/galgotias-university-online.json:348-367` programmes.MA
**Official sources read today:** https://galgotiasonline.edu.in/ma-english-online-courses-india.php, https://galgotiasonline.edu.in/online-ma-economics-degree-india.php, https://galgotiasonline.edu.in/online-ma-political-science-programs-india.php, https://www.galgotiasuniversity.edu.in/ (links galgotiasonline.edu.in)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List), not refetched. NAAC not checked. nirfindia.org returns 403 (blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA page on the university portal | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | profile pageUrl (see site record) | MATCH |
| 2 | Fee | Same table on all three MA pages: Registration Fee (One Time) 1,200; Exam Fee Per Year 4,000; Yearly Tuition Fee 15,000; Alumni Fee (One Time) 1,000; Total Course Fee 40,200 (INR) | https://galgotiasonline.edu.in/ma-english-online-courses-india.php ; https://galgotiasonline.edu.in/online-ma-economics-degree-india.php ; https://galgotiasonline.edu.in/online-ma-political-science-programs-india.php | 2026-12-03 | FOUND | no MA fee: no programDetails MA block (top-level feeMin/feeMax :1898-1900 are MBA ₹80,200); profile MA block has no fee | FIX (missing on our site; MAJOR: note only, Rishi sets fees) |
| 3 | Duration | 2 Years (24 months, 4 Sem) | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | profile `:363` '2 years (24 months, 4 semesters)' | MATCH |
| 4 | Eligibility | Graduation Pass (all three subjects) | https://galgotiasonline.edu.in/ma-english-online-courses-india.php ; https://galgotiasonline.edu.in/online-ma-economics-degree-india.php ; https://galgotiasonline.edu.in/online-ma-political-science-programs-india.php | 2026-12-03 | FOUND | profile `:359` 'Graduation pass' | MATCH |
| 5 | MA subjects | English (portal: yes); Economics (portal: yes); Political Science (portal: yes) | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | profile `:352` names English, Economics, Political Science | MATCH (3 of 3); semester course lists MISSING ON OUR SITE (profile curriculum empty) |
| 6 | Curriculum | Course lists published for: English, Economics, Political Science (see JSON) | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | profile curriculum empty or one line | FIX (missing on our site) |
| 7 | Learning method | GULP platform with live classes, recorded lectures, assessments and discussion forums; Flexible, self-paced model; Optional offline engagements | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 9 | Student/career support | Continuous academic guidance, technical assistance and progress monitoring; Career services: resume building, interview preparation and LinkedIn workshops; faculty-led mentorship; skill development and industry insight series | https://galgotiasonline.edu.in/ma-english-online-courses-india.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 10 | UGC-DEB online: MA English | row 11398, 2026-27 July Online(OL) Galgotias University, MASTER OF ARTS (ENGLISH); 2025-26 Online(OL) row 3257 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 11 | UGC-DEB online: MA Economics | row 11397, 2026-27 July Online(OL) Galgotias University, MASTER OF ARTS (ECONOMICS); 2025-26 Online(OL) row 1478 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 12 | UGC-DEB online: MA Political Science | row 11404, 2026-27 July Online(OL) Galgotias University, MASTER OF ARTS (POLITICAL SCIENCE); 2025-26 Online(OL) row 2366 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 13 | NAAC | Not checked today | - | 2026-12-03 | NOT CHECKED | Not checked today; lib/data.ts:1892 shows 'A+'. | MATCH (out of scope today) |

**Counts:** FIX 4 · MATCH 9 · UNCLEAR 0

## Notes
- MAJOR: note only. The university publishes its own total, ₹40,200, on each MA page; that is the figure to copy if an MA fee is ever shown. A '15% Off limited period' banner is a marketed percentage and is not recorded.
- The fee line items as listed do not add to 40,200 unless the per-year items are taken twice; the page's own total is copied, nothing summed.
- Each MA page also carries MBA course tables that do not belong to the MA; ignored.
- Exam mode is not described on the MA pages, only links to 'ETE Notification' (decision: drop the line).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No MA programDetails block exists for this university, so no templated placeholder range (₹48K – ₹117K / ₹58K – ₹130K / ₹39K – ₹97K) applies here.
- Facts no reachable official page states are marked NOT PUBLISHED (decision: drop the line); nothing invented.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
