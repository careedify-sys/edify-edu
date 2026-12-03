# Verify: central-university-himachal-pradesh-online (Central University of Himachal Pradesh), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:5123-5210` (programs `:5157` lists 'MA'; programDetails `:5158` has MBA only, NO MA block; programFees `:5144` MBA only); `data/university-profiles/central-university-himachal-pradesh-online.json:197` programmes.MA
**Official sources read today:** https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-economics-programme ; https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-history-programme ; https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-political-science-programme ; https://cdoe.cuhimachal.ac.in/fees-structure ; https://cdoe.cuhimachal.ac.in/faqs (WebFetch)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Separate pages for Online MA Economics, History, Political Science | https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-economics-programme | 2026-12-03 | FOUND | profile `:198` pageUrl Economics | MATCH |
| 2 | Fee | Totals as printed: History ₹25,200; Economics ₹25,950; Pol. Sci. ₹25,450 (semester splits in JSON); July 2025 session; ₹2,000 Samarth reg. excluded | https://cdoe.cuhimachal.ac.in/fees-structure | 2026-12-03 | FOUND | `:5144-5147` MBA 96800 only | FIX (MISSING ON OUR SITE) |
| 3 | Duration | 2 Years (4 Semesters); max not printed | https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-economics-programme | 2026-12-03 | FOUND | profile `:211` 'Two years' | MATCH |
| 4 | Eligibility | Three-year bachelor's or equivalent with 120 credits; no entrance test | https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-economics-programme | 2026-12-03 | FOUND | profile `:207` same | MATCH |
| 5 | MA subjects | Economics; History; Political Science | https://cdoe.cuhimachal.ac.in/fees-structure | 2026-12-03 | FOUND | profile `:201` all three | MATCH |
| 6 | Course lists | Semesters 1-2 printed for each subject (see JSON) | https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-arts-history-programme | 2026-12-03 | FOUND (partial) | profile `:206` curriculum [] | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | SWAYAM LMS, recorded lectures, periodic live discussion sessions | https://cdoe.cuhimachal.ac.in/faqs | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | "Proctored examinations will be conducted" | https://cdoe.cuhimachal.ac.in/faqs | 2026-12-03 | FOUND | profile `:215` 'Proctored exams' | MATCH |
| 9 | Student support | Helpdesk-cum-LSS cell; SWAYAM orientation sessions | https://cdoe.cuhimachal.ac.in/faqs | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | 2026-27 July Online(OL): 11525 Pol. Sci., 11526 History, 11527 Economics | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:5137` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 4 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| Economics | yes | yes | yes | row 11527, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS); 2025-26 row 2719 |
| History | yes | yes | yes | row 11526, 2026-27 July Online(OL) MASTER OF ARTS (HISTORY); 2025-26 row 3170 |
| Political Science | yes | yes | yes | row 11525, 2026-27 July Online(OL) MASTER OF ARTS (POLITICAL SCIENCE); 2025-26 row 2063 |

## Notes
- The fee page labels its figures as the July 2025 session while the header refers to July 2026; recorded as printed with that caveat.
- The university prints its own totals; copy exactly. The ₹2,000 Samarth registration fee is excluded from Semester I and is not to be added.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
