# Verify: aligarh-muslim-university-online (Aligarh Muslim University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:4125-4195` (programs `:4150` lists 'MA'; programDetails `:4151` has MBA, B.Com, BA, M.Com, NO MA block); no `data/university-profiles/aligarh-muslim-university-online.json`
**Official sources read today:** Attempted https://amuonline.ac.in/ (HTTP 500 via WebFetch, curl and Obscura), https://cdeamu.ac.in/ (DNS failure), https://amu.ac.in/amucentres/amu-murshidabad-centre/regional-centre-of-centre-for-distance-and-online-education (read; lists M.Com only among masters, no MA)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Not readable: amuonline.ac.in HTTP 500; cdeamu.ac.in DNS failure | https://amuonline.ac.in/ | 2026-12-03 | BLOCKED | `:4150` 'MA'; no profile | UNREADABLE today (decision: DEB-only) |
| 2 | Fee | NOT PUBLISHED (decision: drop the line); official portal down | https://amuonline.ac.in/ | 2026-12-03 | NOT PUBLISHED | `:4141-4142` 60000-200000 (not MA) | MATCH (show no MA fee) |
| 3 | Duration | NOT PUBLISHED (decision: drop the line) (DEB names Public Administration '02 YEARS') | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 4 | Eligibility | NOT PUBLISHED (decision: drop the line) | https://amuonline.ac.in/ | 2026-12-03 | NOT PUBLISHED | `:4144` 50% line (university-wide) | FIX: do not apply 50% line to MA |
| 5 | MA subjects (DEB) | Economics, History, Political Science, English, Urdu, Hindi, Public Administration | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4150` 'MA' only | FIX (MISSING ON OUR SITE) |
| 6 | Course lists | NOT PUBLISHED (decision: drop the line) | https://amuonline.ac.in/ | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 7 | Learning method | NOT PUBLISHED (decision: drop the line) | https://amuonline.ac.in/ | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | https://amuonline.ac.in/ | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 9 | UGC-DEB online MA | 2026-27 July Online(OL): 11271-11276 (Economics, History, Pol. Sci., English, Urdu, Hindi), 13508 Public Administration | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4137` 'UGC DEB' | MATCH |

**Counts:** MATCH 6 · FIX 2 · UNCLEAR 0 · other 1

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| Economics | portal unreadable | no (site lists only "MA") | yes | row 11271, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS); 2025-26 row 3481 |
| History | portal unreadable | no (site lists only "MA") | yes | row 11272, 2026-27 July Online(OL) MASTER OF ARTS (HISTORY); 2025-26 row 1667 |
| Political Science | portal unreadable | no (site lists only "MA") | yes | row 11273, 2026-27 July Online(OL) MASTER OF ARTS (POLITICAL SCIENCE); 2025-26 row 2134 |
| English | portal unreadable | no (site lists only "MA") | yes | row 11274, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 3675 |
| Urdu | portal unreadable | no (site lists only "MA") | yes | row 11275, 2026-27 July Online(OL) MASTER OF ARTS (URDU); 2025-26 row 1668 |
| Hindi | portal unreadable | no (site lists only "MA") | yes | row 11276, 2026-27 July Online(OL) MASTER OF ARTS (HINDI); 2025-26 row 125 |
| Public Administration | portal unreadable | no (site lists only "MA") | yes | row 13508, 2026-27 July Online(OL) MASTER OF ARTS (PUBLIC ADMINISTRATION) – 02 YEARS; no 2025-26 online row |

## Notes
- offersOnlineMa is true on the DEB register alone (seven online MA subjects in 2026-27). The university's online portal could not be read today, so fee, duration, eligibility, syllabus, learning and exam mode are NOT PUBLISHED (decision: drop the lines; add only the DEB-backed subject list).
- Search results carried MA fee figures from aggregators only; none used.
- Re-try amuonline.ac.in in a later pass; it served HTTP 500 rather than a bot block.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
