# Verify: pp-savani-university-online (P P Savani University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:3913-4024` (programs `:3959` lists 'MA'; programDetails `:3960` has MBA, BBA, BCA, M.Com, MSc, NO MA block); `data/university-profiles/pp-savani-university-online.json:240` programmes.MA
**Official sources read today:** https://www.ppsu.ac.in/centre-for-distance-and-online-education ; https://www.ppsu.ac.in/pp-savani-university-fees-structure-2026-2027 ; https://www.ppsu.ac.in/downloads/CDOE_Brochure(1).pdf (WebFetch; brochure via pdftotext)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | CDOE page lists MA (English) and MA (French), 2 years, OL mode | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | profile `:241` pageUrl same | MATCH |
| 2 | Fee | MA English ₹20,000/semester, One-Time ₹75,000; MA French ₹15,000/semester, One-Time ₹50,000 | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | `:3950-3951` 60000-200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | 2 years; semesters and maximum not printed | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | profile `:253` '2 years' | MATCH |
| 4 | Eligibility | "Graduation in a relevant discipline from a recognised university" (general PG rule) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | profile `:249` same; `:3953` 50% line | MATCH (profile); FIX lib 50% line for MA |
| 5 | MA subjects | English; French | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | profile `:245` says only French is in the online list | FIX (DIFFERS) |
| 6 | Course lists | NOT PUBLISHED (decision: drop the line) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 7 | Learning method | LMS with video lectures, e-books, quizzes, forums; live classes and webinars for online mode | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | NOT PUBLISHED | profile `:257` null | MATCH |
| 9 | Student support | Admissions helpline and email only | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-03 | FOUND | none | MATCH (nothing worth adding) |
| 10 | UGC-DEB online MA | 2026-27 July Online(OL): 11547 French, 11555 English; 2025-26 row 5981 French only | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3946` 'UGC DEB' | MATCH |

**Counts:** MATCH 7 · FIX 3 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English | yes | yes | yes | row 11555, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); no 2025-26 online row |
| French | yes | yes | yes | row 11547, 2026-27 July Online(OL) MASTER OF ARTS (FRENCH); 2025-26 row 5981 |

## Notes
- Profile curriculum claim (profile :244-246) says only MA (French) is in the online programme list. Today the page lists both MA (English) and MA (French) under 'List of UGC - Entitled Programmes' (OL Mode) with fees, and DEB 2026-27 has both. Decision: profile claim is stale, FIX.
- The 2026-27 university fee-structure page has no MA rows; the CDOE page is the only fee source.
- CDOE page states 'We do not provide any kind of refund.'
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
