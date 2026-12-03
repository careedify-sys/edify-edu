# Verify: manonmaniam-sundaranar-university-online (Manonmaniam Sundaranar University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c5)
**Page on our site:** https://edifyedu.in/universities/manonmaniam-sundaranar-university-online/ma
**Site record:** `lib/data.ts:2565` (programs `:2588` lists 'MA'; no programDetails MA block; no officialUrl); `data/university-profiles/manonmaniam-sundaranar-university-online.json:219-240` programmes.MA
**Official sources read today:** https://www.msuonline.in/ma-listing.php, https://www.msuonline.in/ma-tamil.php, https://www.msuonline.in/ma-economics.php, https://www.msuonline.in/ma-english.php, https://www.msuonline.in/ma-jmc.php, https://www.msuonline.in/ma-history.php, https://www.msuonline.in/Examination-Guidelines.php, https://www.msuniv.ac.in/msuniv_distance_education_home.php (links msuonline.in)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List), not refetched. NAAC not checked. nirfindia.org returns 403 (blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA page on the university portal | https://www.msuonline.in/ma-listing.php | 2026-12-03 | FOUND | profile pageUrl (see site record) | MATCH |
| 2 | Fee | NOT PUBLISHED (decision: drop the line) | - | 2026-12-03 | NOT PUBLISHED | no MA fee: no programDetails MA block (top-level feeMin/feeMax :2579-2580 '60000-200000' are not MA); profile MA block has no fee | MATCH (neither shows an MA fee) |
| 3 | Duration | 4 semesters (curriculum tables Semester I-IV); a duration in years is not printed visibly | https://www.msuonline.in/ma-english.php | 2026-12-03 | FOUND | profile `:234` null | FIX (missing on our site; add '4 semesters' only) |
| 4 | Eligibility | Per subject. Tamil: B.A degree in Tamil (or any degree with four semesters of Part I Tamil). Economics and History: any undergraduate degree (10+2+3, 10+3+3 or 10+2+4 patterns). English: Pass in any UG degree with English as one of the subjects. JMC: not printed | https://www.msuonline.in/ma-tamil.php ; https://www.msuonline.in/ma-economics.php ; https://www.msuonline.in/ma-history.php ; https://www.msuonline.in/ma-english.php | 2026-12-03 | FOUND | profile `:230` null | FIX (missing on our site) |
| 5 | MA subjects | Tamil (portal: yes); Economics (portal: yes); English (portal: yes); Journalism & Mass Communication (portal: yes); History (portal: yes) | https://www.msuonline.in/ma-listing.php | 2026-12-03 | FOUND | profile `:223` names Tamil, Economics, English, JMC, History | MATCH (5 of 5); semester course lists MISSING ON OUR SITE |
| 6 | Curriculum | Course lists published for: Tamil, Economics, English, Journalism & Mass Communication, History (see JSON) | https://www.msuonline.in/ma-listing.php | 2026-12-03 | FOUND | profile curriculum empty or one line | FIX (missing on our site) |
| 7 | Learning method | LMS (lms.msuonline.in); Live Session link; Discussion forum link | https://www.msuonline.in/ma-english.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 8 | Exam mode | Two options: online from home (MCQ part online; subjective part via online proctoring, laptop/desktop with camera) or at the university premises with prior permission. Internal assignments are handwritten, uploaded as PDF and the hard copy posted | https://www.msuonline.in/Examination-Guidelines.php | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 9 | Student/career support | NOT PUBLISHED (decision: drop the line) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 10 | UGC-DEB online: MA Tamil | row 4963, 2026-27 July Online(OL) Manonmaniam Sundaranar University, MASTER OF ARTS (TAMIL); 2025-26 Online(OL) row 1442 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 11 | UGC-DEB online: MA Economics | row 4966, 2026-27 July Online(OL) Manonmaniam Sundaranar University, MASTER OF ARTS (ECONOMICS); 2025-26 Online(OL) row 3660 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 12 | UGC-DEB online: MA English | row 4964, 2026-27 July Online(OL) Manonmaniam Sundaranar University, MASTER OF ARTS (ENGLISH); 2025-26 Online(OL) row 3452 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 13 | UGC-DEB online: MA Journalism & Mass Communication | row 4968, 2026-27 July Online(OL) Manonmaniam Sundaranar University, MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 Online(OL) row 1653 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 14 | UGC-DEB online: MA History | row 4965, 2026-27 July Online(OL) Manonmaniam Sundaranar University, MASTER OF ARTS (HISTORY); 2025-26 Online(OL) row 766 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 15 | NAAC | Not checked today | - | 2026-12-03 | NOT CHECKED | Not checked today; lib/data.ts:2573 shows 'A+'. | MATCH (out of scope today) |

**Counts:** FIX 5 · MATCH 10 · UNCLEAR 0

## Notes
- No visible fee. The Tamil, Economics, English and History page sources hold a fee table inside an HTML comment (not displayed to visitors); a hidden figure is not a published fee (decision: drop the line, add no fee). JMC page has no fee at all.
- MA Tamil: medium of instruction and examination is Tamil (printed on the Tamil page).
- DEB also lists MSU MA subjects in ODL mode (rows 13576-13581 etc.); those are distance, not online. MA Criminology and Police Science is ODL only.
- Support services: page links a 'Student Support Services' item but the MA pages state none (decision: drop the line).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No MA programDetails block exists for this university, so no templated placeholder range (₹48K – ₹117K / ₹58K – ₹130K / ₹39K – ₹97K) applies here.
- Facts no reachable official page states are marked NOT PUBLISHED (decision: drop the line); nothing invented.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
