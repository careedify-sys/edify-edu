# Verify: university-of-lucknow-online (LUCODE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5308-5374` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today (robots 404 = allow):** https://www.luonlineeducation.in/ (LUCODE, Lucknow University Centre for Online and Distance Education), its "MBA (Course Structure)" PDF effective 2026-27 https://www.luonlineeducation.in/Photo/Syllabus/MBA%20COURSE%20STRUCTURE.pdf, the LUCODE brochure https://www.luonlineeducation.in/messages/LUCODE%20Brochure%202205.pdf, and https://www.lkouniv.ac.in/ (links "LUCODE (Online Education)" to https://www.luonlineeducation.in/).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University and Management tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | luonlineeducation.in; lkouniv.ac.in links to it | https://www.lkouniv.ac.in/ | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee as printed | "For MBA, students fees per semester is 25000/-", "in addition examination fees as applicable". No total printed | https://www.luonlineeducation.in/ | 2026-11-28 | FOUND (per semester only) | `:5335` MBA.fees '₹80K – ₹80K'; tagline '₹80,000 total'; `:5322-5323` feeMin 60000, feeMax 200000 | DIFFERS (site ₹80,000 total vs Lucknow Rs 25,000 per semester, no total) |
| 3 | Per-semester fee | Rs 25,000 per semester, plus exam fees | same | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | EMI | None printed | same | 2026-11-28 | NOT FOUND | `:5324` emiFrom 2500 | DIFFERS |
| 5 | Duration | MBA students "have to pass four semesters (two years)" | same | 2026-11-28 | FOUND | `:5336` '2 Yrs' | MATCH |
| 6 | Eligibility | Not printed on the portal home page or brochure. Only "Only Citizens of india who are Residing in india can apply" | same | 2026-11-28 | NOT FOUND | `:5325` 50% | UNCLEAR |
| 7 | Exam mode | Students "come to the campus only once for the semester examination"; "by means of paper and pen" | same | 2026-11-28 | FOUND | `:5319` examMode 'Online' | DIFFERS (exams are on campus, pen and paper) |
| 8 | Specialisations | 2026-27 structure: three groups, A Financial Management, B Marketing, C Human Resource; choose "ANY ONE SPECIALISATION" in Semester III | MBA COURSE STRUCTURE PDF p.1 | 2026-11-28 | FOUND | `:5334` Marketing, Finance, Human Resources | MATCH |
| 9 | Single vs dual specialisation | Students choose any one specialisation | same | 2026-11-28 | FOUND | tagline 'Dual specialisation model' | DIFFERS |
| 10 | UGC-DEB 2026-27 | Row 6372: 2026-27, July, Online(OL), University of Lucknow, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 1678 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 11 | NAAC | UNIVERSITY OF LUCKNOW (U-0524), cycle 3, CGPA 3.55, A++, declared 26-07-2022 | NAAC xlsx Sl 429 | 2026-11-28 | FOUND | `:5316` 'A++' | MATCH |
| 12 | NIRF University | University 2025: IR-O-U-0524, score 47.26, rank 98 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:5314` nirf 98 | MATCH |
| 13 | NIRF Management | Management 2025: IR-M-U-0524, score 44.53, rank 100 (category Management) | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | FOUND | `:5315` nirfMgt 100 | MATCH |

**Counts:** DIFFERS 4 · MISSING ON OUR SITE 2 · UNCLEAR 1 · MATCH 6

## Notes
- The undated LUCODE brochure (last date 31 August 2025) lists "International Business, Marketing, Finance, HRM" under its BBA and MBA heading; the layout does not show which belong to the MBA. The 2026-27 course structure is newer and lists three groups.
- The Executive MBA (blended, on lkouniv.ac.in) is a different programme; not used.

## Questions
- Where does LUCODE publish the online MBA eligibility (minimum marks)? Not found on https://www.luonlineeducation.in/ or the brochure.
