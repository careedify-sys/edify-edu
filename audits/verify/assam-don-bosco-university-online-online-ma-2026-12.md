# Verify: assam-don-bosco-university-online (Assam Don Bosco University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:5902-6010` (programs `:5948` lists 'MA'; programDetails `:5949` has MBA, MCA, BBA, BCA, NO MA block); `data/university-profiles/assam-don-bosco-university-online.json:279` programmes.MA
**Official sources read today:** https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa ; https://dbuniversity.ac.in/dbucdoe/ (WebFetch; raw HTML checked with curl for fee figures)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA in Public Administration page | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | profile `:280` pageUrl same | MATCH |
| 2 | Fee | NOT PUBLISHED (decision: drop the line) (behind a fee-details form) | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | NOT PUBLISHED | `:5938-5939` 96000 (not MA) | MATCH (show no MA fee) |
| 3 | Duration | 2-year PG programme, 4 semesters; max not stated | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | profile `:293` '2 Years' | MATCH |
| 4 | Eligibility | "A Bachelor's degree or equivalent qualification from a recognized university or institution." | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | profile `:289`; `:5942` | MATCH |
| 5 | MA subjects | Public Administration only | https://dbuniversity.ac.in/dbucdoe/ | 2026-12-03 | FOUND | profile `:283` Public Administration | MATCH |
| 6 | Course list | Semesters 1-4 printed (see JSON) | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | profile `:288` curriculum [] | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | LMS; live and recorded lectures; study material, quizzes, forums | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | Online via LMS with live video proctoring, facial recognition, AI monitoring | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | profile `:297` 'NOT FOUND on the MA page' | FIX (DIFFERS) |
| 9 | Student support | Academic guidance, LMS tech help, helpdesk, exam support | https://dbuniversity.ac.in/dbucdoe/online-ma-in-pa | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | Row 11564, 2026-27 July Online(OL), MASTER OF ARTS (PUBLIC ADMINISTRATION); no 2025-26 online row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:5934` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 4 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| Public Administration | yes | yes | yes | row 11564, 2026-27 July Online(OL) MASTER OF ARTS (PUBLIC ADMINISTRATION); no 2025-26 online row |

## Notes
- Fee is behind a 'Get Fee Details' form; no rupee figure in the page HTML. Scholarship percentages printed; not recorded. Decision: fee NOT PUBLISHED, show none for MA.
- Page header says 'Admissions Open 2026'; the CDOE homepage says 2027. Recorded only.
- Profile examMode (profile :297) says NOT FOUND on the MA page; today the page states online proctored exams. FIX.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
