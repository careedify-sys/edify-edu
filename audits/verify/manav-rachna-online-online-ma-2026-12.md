# Verify: manav-rachna-online (Manav Rachna Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c5) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Page on our site:** https://edifyedu.in/universities/manav-rachna-online/ma
**Site record:** `lib/data.ts:3256` (programs `:3280` lists 'MA'; no programDetails MA block); `data/university-profiles/manav-rachna-online.json:503-536` programmes.MA
**Official sources read today:** https://manavrachnaonline.com/online-ma-english/, https://manavrachna.edu.in/ (links manavrachnaonline.com)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List), not refetched. NAAC not checked. nirfindia.org returns 403 (blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA page on the university portal | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile pageUrl (see site record) | MATCH |
| 2 | Fee | Domestic: Per Semester ₹27,000; Per Year ₹50,000; Pay Lumpsum Fee (One Time Payment) ₹98,240. EMI from ₹5,458 per month (18 months). International: $500 per semester; $1,000 per year; $1,900 lumpsum | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | no MA fee: no programDetails MA block (top-level feeMin/feeMax :3270-3271 '60000-200000' are not MA); profile MA block has no fee | FIX (missing on our site; MAJOR: note only, Rishi sets fees) |
| 3 | Duration | 2 years (4 semesters) | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile `:523` '2 years (4 semesters)' | MATCH |
| 4 | Eligibility | Indian students: Bachelor's degree (preferably in English or related disciplines) from a recognized university. International: equivalent Bachelor's plus AIU equivalence certificate | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile `:519` "Bachelor's degree (preferably English or related disciplines) from a recognised university." | MATCH |
| 5 | MA subjects | English (portal: yes); Economics (portal: no); Media and Communication (portal: no) | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile `:507` MA English only | MATCH (English). DEB also entitles MA Economics and MA Media and Communication online for 2026-27, but the portal publishes no page for either (guessed URLs 404; home page links only MA English): decision, do not add them |
| 6 | Curriculum | Course lists published for: English (see JSON) | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile curriculum empty or one line | FIX (missing on our site) |
| 7 | Learning method | Live lectures on Saturday and Sunday; Recorded lectures; 24/7 LMS access with e-resources and discussion forums; Faculty mentorship | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 8 | Exam mode | Online technology-enabled proctored exams; 30% internal (assignments), 70% end-term | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | none for MA | FIX (missing on our site) |
| 9 | Student/career support | Resume preparation, interview preparation, placement assistance; Virtual and offline placement drives | https://manavrachnaonline.com/online-ma-english/ | 2026-12-03 | FOUND | profile careerSupport (MA) | MATCH |
| 10 | UGC-DEB online: MA English | row 12372, 2026-27 July Online(OL) ManavRachna International Institute of Research & Studies, MASTER OF ARTS (ENGLISH); 2025-26 Online(OL) row 2868 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 11 | UGC-DEB online: MA Economics | row 12371, 2026-27 July Online(OL) ManavRachna International Institute of Research & Studies, MASTER OF ARTS (ECONOMICS); 2025-26 Online(OL) row 1100 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | not on our site | MATCH (not on portal, not added) |
| 12 | UGC-DEB online: MA Media and Communication | row 13500, 2026-27 July Online(OL) ManavRachna International Institute of Research & Studies, MASTER OF ARTS (MEDIA AND COMMUNICATION); no 2025-26 online row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | not on our site | MATCH (not on portal, not added) |
| 13 | NAAC | Not checked today | - | 2026-12-03 | NOT CHECKED | Not checked on naac.gov.in today; portal says MRIIRS holds NAAC A++; lib/data.ts:3264 shows 'A++'. | MATCH (out of scope today) |

**Counts:** FIX 4 · MATCH 9 · UNCLEAR 0

## Notes
- MAJOR: note only. The three domestic figures do not reconcile with each other (a year is cheaper than two semesters; the lumpsum is higher than two years); recorded exactly as printed, not summed or corrected.
- The degree-awarding body in DEB is ManavRachna International Institute of Research & Studies (MRIIRS), Haryana, a deemed university.
- The 'Overview & Structure' block wrongly describes 'Master of Administration ... Business Administration'; a page template error, ignored.
- Page names KPMG, EY, Infosys as associations; employer names not recorded per brief.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No MA programDetails block exists for this university, so no templated placeholder range (₹48K – ₹117K / ₹58K – ₹130K / ₹39K – ₹97K) applies here.
- Facts no reachable official page states are marked NOT PUBLISHED (decision: drop the line); nothing invented.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
