# Verify: mizoram-university-online (Mizoram University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:4556-4636` (programs `:4616` lists 'MBA','MA'; programDetails `:4617` has MBA only, NO MA block); `data/university-profiles/mizoram-university-online.json:103` programmes.MA
**Official sources read today:** https://mzu.edu.in/cdoe/ (WebFetch + curl text extraction of fee tables); https://mzu.edu.in/notifications-approvals-for-online-courses/ ; https://mzu.edu.in/admission-brochures/
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | CDOE page lists MA Education, Sociology, Economics, Political Science with fee tables | https://mzu.edu.in/cdoe/ | 2026-12-03 | FOUND | profile `:104` pageUrl same | MATCH |
| 2 | Fee | Per subject: Sem 1 9580, Sems 2-4 9370; 'Total fee for the entire program' 37690 (Indian/SAARC) | https://mzu.edu.in/cdoe/ | 2026-12-03 | FOUND | `:4607-4608` 60000-200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | NOT PUBLISHED (decision: drop the line) (fee tables imply 2 years / 4 semesters) | https://mzu.edu.in/cdoe/ | 2026-12-03 | NOT PUBLISHED | profile `:117` 'NOT FOUND' | MATCH |
| 4 | Eligibility | NOT PUBLISHED (decision: drop the line) | https://mzu.edu.in/cdoe/ | 2026-12-03 | NOT PUBLISHED | profile `:113` 'NOT FOUND'; `:4610` 50% line | FIX: do not apply 50% line to MA |
| 5 | MA subjects | Education; Sociology; Economics; Political Science | https://mzu.edu.in/cdoe/ | 2026-12-03 | FOUND | profile `:107` Education only | FIX (DIFFERS: 3 missing) |
| 6 | Course lists | NOT PUBLISHED (decision: drop the line) (Education syllabus on Google Drive, not read) | https://mzu.edu.in/cdoe/ | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 7 | Learning method | NOT PUBLISHED (decision: drop the line) | https://mzu.edu.in/cdoe/ | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | https://mzu.edu.in/cdoe/ | 2026-12-03 | NOT PUBLISHED | profile `:121` 'NOT FOUND' | MATCH |
| 9 | UGC-DEB online MA | 2026-27 July Online(OL): 6369 Education, 12382 Sociology, 12383 Pol. Sci., 12384 Economics; 2025-26 row 3428 Education only | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4603` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 3 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| Education | yes | yes | yes | row 6369, 2026-27 July Online(OL) MASTER OF ARTS (EDUCATION); 2025-26 row 3428 |
| Sociology | yes | no (site lists only "MA") | yes | row 12382, 2026-27 July Online(OL) MASTER OF ARTS (SOCIOLOGY); no 2025-26 online row |
| Economics | yes | no (site lists only "MA") | yes | row 12384, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS); no 2025-26 online row |
| Political Science | yes | no (site lists only "MA") | yes | row 12383, 2026-27 July Online(OL) MASTER OF ARTS (POLITICAL SCIENCE); no 2025-26 online row |

## Notes
- The CDOE fee tables do not label each row online or ODL. Decision: treat them as the online fees, because DEB lists only Online(OL) MA rows for Mizoram (no ODL MA rows in 2025-26 or 2026-27), the four MA subjects match the 2026-27 online rows exactly, and the same table's MBA specialisations match our online MBA record.
- Duration is not stated in words; the fee tables carry two year columns and four semester columns. Decision: duration NOT PUBLISHED, drop the line.
- Profile MA block (profile :103-124) names only MA Education; Sociology, Economics and Political Science are missing.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
