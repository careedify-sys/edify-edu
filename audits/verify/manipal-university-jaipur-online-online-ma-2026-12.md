# Verify: manipal-university-jaipur-online (Manipal University Jaipur Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c5) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Page on our site:** https://edifyedu.in/universities/manipal-university-jaipur-online/ma
**Site record:** `lib/data.ts:1694` (fee comment `:1706`; programs `:1765` lists 'MA'; no programDetails MA block); `data/university-profiles/manipal-university-jaipur-online.json:526-547` programmes.MA
**Official sources read today:** https://jaipur.manipal.edu/ (header "Online Courses" menu lists MA(J&MC) and Master of Arts in Economics, both linking to onlinemanipal.com)
**Blocked:** https://www.onlinemanipal.com/master-of-arts-economics (onlinemanipal.com is Cloudflare-blocked; treated as blocked per brief, not fetched); https://www.onlinemanipal.com/master-of-arts-in-journalism-mass-communication/ (same); https://muj.onlinemanipal.com (onlinemanipal.com subdomain; treated as blocked)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List), not refetched. NAAC not checked. nirfindia.org returns 403 (blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | No reachable official MA page (see blocked) | - | 2026-12-03 | BLOCKED | profile pageUrl (see site record) | MATCH (nothing new to show) |
| 2 | Fee | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | lib/data.ts:1706 code comment '//   MA JMC, MA Economics 80,000 each (sem 20,000)' (from the 2026-10-07 panel); not rendered, no programDetails MA block | MATCH (neither shows an MA fee) |
| 3 | Duration | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | profile `:541` '24 months (4 semesters)' (source onlinemanipal.com, read earlier) | MATCH (kept, not re-verified): NOT PUBLISHED on a reachable official page today (decision: keep the profile line, it was sourced from the official portal earlier; re-verify when onlinemanipal.com is reachable) |
| 4 | Eligibility | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | profile `:537` "Bachelor's degree (summary tile)" | MATCH (kept, not re-verified; source blocked) |
| 5 | MA subjects | Journalism & Mass Communication (portal: yes); Economics (portal: yes); International Relations (portal: no) | https://jaipur.manipal.edu/ | 2026-12-03 | FOUND | profile `:530` names JMC and 'MA International Relations' | FIX: profile omits MA Economics (on jaipur.manipal.edu menu and DEB online 2026-27) and names MA International Relations, which has no DEB online row and is not in the MUJ online menu (decision: drop International Relations, add Economics) |
| 6 | Curriculum | NOT PUBLISHED (decision: drop the line) | - | 2026-12-03 | NOT PUBLISHED | profile curriculum empty or one line | MATCH (nothing shown) |
| 7 | Learning method | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 8 | Exam mode | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 9 | Student/career support | NOT PUBLISHED on a reachable official page (portal blocked) | - | 2026-12-03 | NOT PUBLISHED | none for MA | MATCH (nothing shown) |
| 10 | UGC-DEB online: MA Journalism & Mass Communication | row 11362, 2026-27 July Online(OL) Manipal University (Rajasthan), MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 Online(OL) row 580 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | on our site | MATCH |
| 11 | UGC-DEB online: MA Economics | row 11364, 2026-27 July Online(OL) Manipal University (Rajasthan), MASTER OF ARTS (ECONOMICS); 2025-26 Online(OL) row 2156 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | not on our site | FIX (subject missing on our site) |
| 12 | UGC-DEB online: MA International Relations | no online row for Manipal University (Rajasthan) in 2025-26 or 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | ABSENT | on our site | FIX (remove from our site: no DEB online row) |
| 13 | NAAC | Not checked today | - | 2026-12-03 | NOT CHECKED | Not checked today; lib/data.ts:1749 shows 'A+'. | MATCH (out of scope today) |

**Counts:** FIX 3 · MATCH 10 · UNCLEAR 0

## Notes
- MAJOR: note only. No reachable official page prints the online MA fee today (onlinemanipal.com blocked). The jaipur.manipal.edu/foa/ma-economics.php page is the on-campus MA, not the online one; not used. The code comment at :1706 stays as Rishi's figure; nothing renders it.
- DEB lists the institution as 'Manipal University', Rajasthan.
- Fee, duration, eligibility, syllabus, learning method, exam mode and support are only on onlinemanipal.com, which is blocked: NOT PUBLISHED on a reachable official page (decision: drop new lines; do not add any).
- profile pageUrl `:527` points to onlinemanipal.com; could not re-verify today.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No MA programDetails block exists for this university, so no templated placeholder range (₹48K – ₹117K / ₹58K – ₹130K / ₹39K – ₹97K) applies here.
- Facts no reachable official page states are marked NOT PUBLISHED (decision: drop the line); nothing invented.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
