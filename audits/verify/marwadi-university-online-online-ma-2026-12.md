# Verify: marwadi-university-online (Marwadi University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:3793-3912` (programs `:3839` lists 'MA'; programDetails `:3840` has MBA, MCA, BBA, BCA, B.Com, MSc, NO MA block); `data/university-profiles/marwadi-university-online.json:379` programmes.MA
**Official sources read today:** https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ (WebFetch; cross-read with agent-reach)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA in English page on marwadiuniversity.online | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | profile `:380` pageUrl same | MATCH |
| 2 | Fee | Semester Wise INR 15,000; One Time Program Fees INR 49,000 (Indian). SAARC 17,000 / 57,000 | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | `:3830-3831` 60000-200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | 2 Years (4 Semesters) | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | profile `:393` '2 years (4 semesters)' | MATCH |
| 4 | Eligibility | Bachelor's in English or a related field; summary "BA or BA (Hons) in English" | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | profile `:389` same; `:3833` 50% line | MATCH (profile); FIX lib 50% line for MA |
| 5 | MA subjects | English only | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | profile `:383` MA English | MATCH |
| 6 | Course list | 18 course titles printed; semester split not readable | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | profile `:388` curriculum [] | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | 100% Online, live and recorded classes, LMS | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | NOT PUBLISHED | profile `:397` null | MATCH |
| 9 | Student support | Admissions guidance; campus library and lab access | https://marwadiuniversity.online/online-master-of-arts-ma-in-english/ | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | Row 11473, 2026-27 July Online(OL), MASTER OF ARTS (ENGLISH); 2025-26 row 3695 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3826` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 4 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English | yes | yes | yes | row 11473, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 3695 |

## Notes
- Page claims 'UGC & AICTE Approved'; AICTE does not approve MA programmes. Not repeated.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.
- Page text spells 'Grammer' and 'Litrature'; corrected spelling used in JSON.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
