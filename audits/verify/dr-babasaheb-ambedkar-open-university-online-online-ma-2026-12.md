# Verify: dr-babasaheb-ambedkar-open-university-online (Dr. Babasaheb Ambedkar Open University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:3699-3792` (programs `:3729` lists 'MA'; programDetails `:3730` has MBA, MCA, BCA, B.Com, M.Com, NO MA block); `data/university-profiles/dr-babasaheb-ambedkar-open-university-online.json:219` programmes.MA
**Official sources read today:** https://baouonline.edu.in/ ; https://baouonline.edu.in/index.php/fees-structure ; https://baouonline.edu.in/index.php/meg ; https://baouonline.edu.in/index.php/mgt ; https://baouonline.edu.in/index.php/mso ; https://baouonline.edu.in/index.php/majmc (WebFetch)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Homepage lists MA English, Gujarati, Sociology and MAJMC with separate pages | https://baouonline.edu.in/ | 2026-12-03 | FOUND | profile `:220` pageUrl meg; `:3729` 'MA' | MATCH |
| 2 | Fee | English ₹3250/- per semester; Gujarati ₹6500/- per year; Sociology ₹6500/- per year; MAJMC ₹10000/- per semester. Reg. ₹1000, exam ₹100/course. No total printed | https://baouonline.edu.in/index.php/fees-structure | 2026-12-03 | FOUND | `:3720-3721` 60000-200000 (not MA); profile no fee | FIX (MISSING ON OUR SITE) |
| 3 | Duration | Not printed for English/Gujarati/Sociology; MAJMC max 8 years, Sem-1 to Sem-4 | https://baouonline.edu.in/index.php/majmc | 2026-12-03 | PARTLY FOUND | profile `:238` null | MATCH (null); add MAJMC only if wanted |
| 4 | Eligibility | "Bachelors degree of any recognized university or professional degree." MAJMC: graduates of any faculty | https://baouonline.edu.in/index.php/meg | 2026-12-03 | FOUND | profile `:234` same; `:3723` 50% line | MATCH (profile); FIX lib 50% line for MA |
| 5 | MA subjects | English; Gujarati; Sociology; Journalism and Mass Communication | https://baouonline.edu.in/ | 2026-12-03 | FOUND | profile `:223` all four | MATCH |
| 6 | Course lists | English sem 1 only; Gujarati and Sociology year-wise; MAJMC sem 1-4 (see JSON) | https://baouonline.edu.in/index.php/meg | 2026-12-03 | FOUND | profile `:228` English sem 1 only | FIX (MISSING ON OUR SITE) for 3 subjects |
| 7 | Learning method | SLM PDFs and YouTube video lectures per unit; MAJMC: study-centre counselling | https://baouonline.edu.in/index.php/mgt | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | Assignments 30% + term-end 70%; exams July/January; online vs centre not stated | https://baouonline.edu.in/index.php/mso | 2026-12-03 | FOUND | profile `:239` 'Assignments plus term-end evaluation (70% weightage)' | MATCH |
| 9 | Student support | Programme coordinator contact; helpdesk email and toll-free line | https://baouonline.edu.in/index.php/meg | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | 2026-27 July Online(OL): 25 Sociology, 12317 Gujarati, 12318 English, 12319 JMC | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3715` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 4 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English | yes | yes | yes | row 12318, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 2202 |
| Gujarati | yes | yes | yes | row 12317, 2026-27 July Online(OL) MASTER OF ARTS (GUJARATI); 2025-26 row 1298 |
| Sociology | yes | yes | yes | row 25, 2026-27 July Online(OL) MASTER OF ARTS (SOCIOLOGY); 2025-26 row 3742 |
| Journalism and Mass Communication (MAJMC) | yes | yes | yes | row 12319, 2026-27 July Online(OL) MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 row 3741 |

## Notes
- Profile copy (profile :219-245) already names English, Gujarati, Sociology and MAJMC: MATCH with the portal and DEB.
- MAJMC page anomalies: states 36 credits though 21 four-credit courses are listed, and carries an MSc Cyber Security eligibility line. Recorded, not used.
- The MAJMC page mentions study-centre counselling, which reads as ODL text on an online page; recorded as printed.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
