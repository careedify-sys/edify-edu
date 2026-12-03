# Verify: guru-jambheshwar-university-online (Guru Jambheshwar University of Science and Technology), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:9715-9790` (MA block `:9757-9766`; specs `:9758`; fees `:9759`; eligibility `:9740`). No profile JSON.
**Pages affected:** https://edifyedu.in/universities/guru-jambheshwar-university-online/ma plus `/ma/psychology` and `/ma/public-administration` (in `lib/data/valid-urls.json`). Live pages not fetched.
**Official sources read today:** CDOE site ddegjust.ac.in: Online PG list https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 ; Online Mode Admission page ; Eligibility page ; fee PDF "Fee Structure July 2026" (rendered page 3 with PyMuPDF and read as an image). www.gjust.ac.in is robots-blocked for ClaudeBot (recorded 28 Nov); prospectus page timed out on 28 Nov.
**Regulators:** UGC-DEB register copy (read 2026-12-03; register spells "Guru Jambeshwar"). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | Online PG list includes "Master of Arts (Mass Communication)", code 84 | https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 | 2026-12-03 | FOUND | `:9746` programs includes 'MA' | MATCH |
| 2 | Subjects | Fee PDF "ONLINE MODE PROGRAMMES": M.A. (Mass Communication), M.A. (English), M.A. (Hindi) | https://ddegjust.ac.in/Portal/Upload/Fee_Structure_page-0002_30July2026_17-23-54-47.pdf (p.3) | 2026-12-03 | FOUND | `:9758` 7 template specs | DIFFERS (English only backed; Mass Communication and Hindi missing) |
| 3 | Fee | Each of the three: 1st-4th installment, Tuition 8500/-, Exam 1400/-, Reg. 100/-, "Grand Total" 10000/- per installment. No programme total | same | 2026-12-03 | FOUND | `:9759` '₹39K – ₹97K' | DIFFERS |
| 4 | Duration | 2 years | Online PG list | 2026-12-03 | FOUND | `:9760` '2 Years' | MATCH |
| 5 | Eligibility | MA Mass Communication: "Graduate in any discipline with atleast 50% marks" (pass marks for Haryana SC). English/Hindi not printed | Online PG list | 2026-12-03 | FOUND (MC only) | `:9740` '50% in graduation' | MATCH (MC) |
| 6 | Curriculum | Not in the pages read | n/a | 2026-12-03 | NOT PUBLISHED | none | n/a (drop) |
| 7 | Learning method | Not described; LMS link only (lms.ddegjust.ac.in) | Online Mode Admission page | 2026-12-03 | NOT PUBLISHED | none | n/a (drop) |
| 8 | Exam mode | Not stated for online programmes | same | 2026-12-03 | NOT PUBLISHED | `:9727` 'Online' | n/a (unbacked; drop) |
| 9 | UGC-DEB online MA | 2026-27 July Online(OL): Hindi row 28, English row 29, Mass Communication row 12332. 2025-26 Online(OL): 45, 1378, 3395 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 10 | NAAC | A+, cycle 4, CGPA 3.38, declared 18-10-2022 (r128) | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:9724` 'A+' | MATCH |

**Counts:** MATCH 4 · DIFFERS 2 · NOT PUBLISHED 4 · UNCLEAR 0

## Notes
- **Templated block:** English is the only one of our 7 specs that runs online. The ₹39K-₹97K range is unbacked.
- valid-urls.json carries `/ma/psychology` and `/ma/public-administration`. Neither runs online.
- **Spelling trap:** the 2025-26 and 2026-27 DEB rows say "Jambeshwar". A grep on "Jambheshwar" finds only 2024-25 row 5120, which would make the online MA look lapsed.
- The PDF says "installment", not semester. The 10000/- "Grand Total" is per installment. Do not multiply it into a programme total.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Exam mode "Online" on our site has no backing for online programmes. Recorded as NOT PUBLISHED (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
