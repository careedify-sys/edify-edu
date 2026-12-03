# Verify: dayalbagh-educational-institute-online (Dayalbagh Educational Institute), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:9304-9380` (MA block `:9358-9367`; specs `:9359`; fees `:9360`; eligibility `:9321`); `data/university-profiles/dayalbagh-educational-institute-online.json:238` programmes.MA
**Pages affected:** https://edifyedu.in/universities/dayalbagh-educational-institute-online/ma and `/ma/political-science` (in `lib/data/valid-urls.json`). Live pages not fetched.
**Official sources read today:** https://www.dei.ac.in/dei/distanceEducation/ ; online programme list https://www.dei.ac.in/dei/distanceEducation/index.php/2014-05-03-05-27-40 ; fee page https://www.dei.ac.in/dei/distanceEducation/index.php/fee-structure ; CIQA 2025-26 report PDF (pdftotext).
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | "UGC Entitled 5 UG/PG Programmes in ONLINE MODE"; the only MA is "Master of Arts, Theology" | https://www.dei.ac.in/dei/distanceEducation/index.php/2014-05-03-05-27-40 | 2026-12-03 | FOUND | `:9327` programs includes 'MA' | MATCH |
| 2 | Subjects | Theology only | same | 2026-12-03 | FOUND | `:9359` English, Political Science, Sociology, Psychology, Economics, History, Public Administration | DIFFERS (0 of 7 backed; Theology missing) |
| 3 | Fee | M.A. (Theology), "Fee (Rs.)" column: 2,825/-. Period not stated | https://www.dei.ac.in/dei/distanceEducation/files/CIQA%202025-26/CIQA%202025-26.pdf | 2026-12-03 | FOUND | `:9360` '₹48K – ₹117K' | DIFFERS |
| 4 | Duration | 2 years, 76 credits | same | 2026-12-03 | FOUND | `:9361` '2 Years' | MATCH |
| 5 | Eligibility | Graduate with Honours, or Graduate with at least 55% marks or CGPA 5.5/10 | same | 2026-12-03 | FOUND | `:9321` '50% in graduation'; profile `:249` matches official | DIFFERS (data.ts) |
| 6 | Curriculum | Not in the pages read | n/a | 2026-12-03 | NOT PUBLISHED | none | n/a (drop) |
| 7 | Learning method | Videos or e-content on the DEI portal, at own pace; SWAYAM four-quadrant e-content | CIQA PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | "Proctored examination (conventional pen-paper based)"; no computer-based online exam | CIQA PDF | 2026-12-03 | FOUND | `:9315` 'Online' | DIFFERS |
| 9 | Support | Each mentor counsels fewer than 50 learners in online programmes | CIQA PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB online MA | Row 11286: 2026-27 July Online(OL) MASTER OF ARTS (THEOLOGY); 2025-26 row 3489. No other DEI MA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 11 | NAAC | A+, cycle 3, declared 09-08-2019; flagged POSSIBLY LAPSED in the 19 Nov audit | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:9312` 'A+' | MATCH (grade; validity flagged) |

**Counts:** MATCH 4 · DIFFERS 4 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- **Templated block:** all 7 template specs and the ₹48K-₹117K range are unbacked. The real online MA is Theology, which we do not list.
- valid-urls.json carries `/ma/political-science`, which is not an online DEI programme.
- The separate fee-structure page has an undated table without column labels and no MA Theology row. It was not used.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: record 2,825/- as printed with no period. Do not convert it to a year or a total.
- Curriculum: NOT PUBLISHED (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
