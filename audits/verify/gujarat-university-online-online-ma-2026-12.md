# Verify: gujarat-university-online (Gujarat University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:4196-4285` (programs `:4220` lists 'MA'; programDetails `:4221` has BCA, B.Com, BA, M.Com, MSc, NO MA block); `data/university-profiles/gujarat-university-online.json:338` programmes.MA
**Official sources read today:** https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English ; https://online.gujaratuniversity.ac.in/ (WebFetch)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | M.A. English course page on the CDOE online portal | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | profile `:339` pageUrl same | MATCH |
| 2 | Fee | Yearly: Indian ₹6,000; other than Indian ₹52,800 | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | `:4211-4212` 60000-200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | 2 Years; 96 credits; maximum not printed | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | profile `:352` '2 years' | MATCH |
| 4 | Eligibility | UG/Bachelor's/UG Honours, any stream, UGC-recognised university | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | profile `:348` same; `:4214` 50% line | MATCH (profile); FIX lib 50% line for MA |
| 5 | MA subjects | English only | https://online.gujaratuniversity.ac.in/ | 2026-12-03 | FOUND | profile `:342` MA English | MATCH |
| 6 | Course list | Semesters 1-4 printed (24 courses incl. seminars) | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | profile `:347` curriculum [] | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | Fully online, English medium; LMS and E-Library | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line); homepage has only an exam timetable notice | https://online.gujaratuniversity.ac.in/ | 2026-12-03 | NOT PUBLISHED | profile `:356` 'Online (portal: examinations are completely online)' | FIX (DIFFERS: drop line) |
| 9 | Student support | Grievance redressal, inquiry form, coordinators, phone/email | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=M.A.%20English | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | Row 12327, 2026-27 July Online(OL), MASTER OF ARTS (ENGLISH); 2025-26 row 274 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4206` 'UGC DEB' | MATCH |

**Counts:** MATCH 5 · FIX 5 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English | yes | yes | yes | row 12327, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 274 |

## Notes
- Profile examMode (profile :356) says examinations are completely online, sourced to the portal homepage. Neither the MA page nor the homepage states this today (only an 'External Exam Timetable' notice). Decision: drop the line, FIX.
- The ₹6,000 is labelled yearly on the MA page and shown as 'MA-English (₹6,000)' on the homepage card.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
