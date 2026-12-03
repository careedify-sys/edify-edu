# Verify: guru-ghasidas-vishwavidyalaya-online (Guru Ghasidas Vishwavidyalaya), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:3615-3698` (programs `:3639` lists 'MA'; programDetails `:3640` has MBA, MCA, BCA, B.Com, M.Com and NO MA block); no `data/university-profiles/guru-ghasidas-vishwavidyalaya-online.json`
**Official sources read today:** https://www.ggu.ac.in/cdoe-programs (WebFetch); admission brochure July 2025 PDF https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf (curl + pdftotext); syllabus PDFs under https://www.ggu.ac.in/media/cdoe/program/syllabus/
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | CDOE programmes page lists five online MA subjects, each 2 years (4 semesters), Online Learning | https://www.ggu.ac.in/cdoe-programs | 2026-12-03 | FOUND | `:3639` programs 'MA'; no MA block, no profile | FIX (MISSING ON OUR SITE) |
| 2 | Fee | Total Tuition Fees ₹55200.00 per subject (Pol. Sci. printed ₹55200.01); semesters 16700/12500/13500/12500. Brochure: 15700 + 1000 Reg., TOTAL 55,200 | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | `:3630-3631` feeMin 60000 / feeMax 200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | "Four Semester (2 Years)" under Minimum Duration; maximum not printed | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | none for MA | FIX (MISSING ON OUR SITE) |
| 4 | Eligibility | English Lit: B.A.(Hons)/B.A. with 50% aggregate, English as one subject. Others: any graduate, 50% aggregate. No upper age limit | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | `:3633` 'Graduation with 50% marks...' (university-wide) | MATCH on 50%; English-subject rule missing |
| 5 | MA subjects | English Literature; Journalism & Mass Communication; Economics; History; Political Science | https://www.ggu.ac.in/cdoe-programs | 2026-12-03 | FOUND | `:3639` 'MA' only, no subjects | FIX (MISSING ON OUR SITE) |
| 6 | Semester courses | Published for JMC, History, Political Science (see JSON); Economics PDF is image-only; English Lit not linked | https://www.ggu.ac.in/media/cdoe/program/syllabus/ | 2026-12-03 | FOUND (3 of 5) | none | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | Delivered through the SWAYAM platform | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | https://www.ggu.ac.in/cdoe-programs | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 9 | Student/career support | NOT PUBLISHED (decision: drop the line) | https://www.ggu.ac.in/cdoe-programs | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to show) |
| 10 | UGC-DEB online MA | 2026-27 July Online(OL): row 1 English Literature, 9902 Pol. Sci., 9903 Economics, 9904 History, 9905 JMC | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3625` approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · FIX 6 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English Literature | yes | no (site lists only "MA") | yes | row 1, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH LITERATURE); 2025-26 row 4447 |
| Journalism & Mass Communication | yes | no (site lists only "MA") | yes | row 9905, 2026-27 July Online(OL) MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 row 862 |
| Economics | yes | no (site lists only "MA") | yes | row 9903, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS); 2025-26 row 609 |
| History | yes | no (site lists only "MA") | yes | row 9904, 2026-27 July Online(OL) MASTER OF ARTS (HISTORY); 2025-26 row 1284 |
| Political Science | yes | no (site lists only "MA") | yes | row 9902, 2026-27 July Online(OL) MASTER OF ARTS (POLITICAL SCIENCE); 2025-26 row 863 |

## Notes
- Our site lists 'MA' in programs (lib/data.ts:3639) but has no MA programDetails block and no profile file, so subjects, fee, duration and eligibility for MA are all missing.
- The syllabus PDFs are campus (department) syllabi from 2018-19 and 2021-22 that the CDOE page links for its online MA. Recorded as linked; not proof the online cohort runs every elective.
- Brochure is for the July 2025 admission cycle (session 2025-26); the web page carries the same 55,200 total.
- The placeholder-cluster ranges (48K-117K, 58K-130K, 39K-97K) do not apply: no MA block exists for this university.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
