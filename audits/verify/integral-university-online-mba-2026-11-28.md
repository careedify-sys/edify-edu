# Verify: integral-university-online (Integral University CDOE), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2876-2964` (MBA block `:2901-2910`) · **Live pages:** https://edifyedu.in/universities/integral-university-online and `/mba` (not re-fetched)
**Official sources:** https://iulonline.in/mba, https://iulonline.in/ and https://iulonline.in/faqs (rendered today; robots.txt 404 = allow). Main site https://www.iul.ac.in/ is BLOCKED (robots): its robots.txt has "User-agent: ClaudeBot / Disallow: /", so it was not fetched.
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | Portal iulonline.in, "Center for Distance and Online Education, Integral University, Dasauli ... Lucknow"; it links back to https://iul.ac.in/. Whether iul.ac.in links the portal could not be checked | https://iulonline.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl); main-site link BLOCKED (robots) |
| 2 | Fee total | feeMin/feeMax 110000 (`:2890-2891`); pd.fees '₹1.1L' (`:2903`) | "Semester Fee : ₹ 17000/", "Total Fee : ₹ 67500/" | https://iulonline.in/mba | 2026-11-28 | FOUND | DIFFERS (portal total Rs 67,500; we show Rs 1.1L) |
| 3 | Per semester | Not on record | "Semester Fee : ₹ 17000/" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:2892` emiFrom 4583 | No EMI on the page | same | 2026-11-28 | NOT FOUND | DIFFERS (4,583 is 1,10,000 / 24, our own division) |
| 5 | Duration | `:2904` '2 Years' | "Course Duration 2 Years Program" | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:2893` 'Graduation with 50% marks from recognized university' | "Bachelor Degree Completed from a Recognized University" (home card adds "or Equivalent"). No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal) |
| 7 | Exam mode | `:2887` examMode 'Online' | FAQ: learners "enrol, study through the provided e-content, give semestrial exams, and earn a degree online"; an online program is one where a learner "gives exams ... virtually" | https://iulonline.in/faqs | 2026-11-28 | FOUND | MATCH (online; proctoring not described) |
| 8 | Specialisations | `:2902` 7: Finance, HRM, Marketing, Retail Management, Investment Management, Information System Management, International Business | The MBA page lists no specialisations | https://iulonline.in/mba | 2026-11-28 | NOT FOUND | UNCLEAR (none of the 7 is confirmed on the portal) |
| 9 | Tagline | `:2895` 'Comprehensive curriculum with mandatory \"Summer' | n/a | `lib/data.ts:2895` | 2026-11-28 | FOUND | DIFFERS (truncated, with escaped quotes) |
| 10 | UGC-DEB 2026-27 | `:2886` 'UGC DEB' | Integral University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:2884` 'A+' | INTEGRAL UNIVERSITY: A+, cycle 2, CGPA 3.40, declared 19-05-2023 (xlsx row 461) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:2883` nirf 999 | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 13 | Salary / hirers | `:2906-2907` '₹4L – ₹12L per annum'; TCS, Infosys, Wipro, HDFC Bank | Not printed | https://iulonline.in/mba | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |

**Counts (first word of the verdict column):** MATCH 4 · DIFFERS 5 (rows 2, 4, 6, 9, 13) · MISSING ON OUR SITE 2 (rows 1, 3) · UNCLEAR 2 (rows 8, 12)

## Questions

- The portal names no MBA specialisations. Do the 7 spec pages have any official source (prospectus, PPR)? If not, they should not be indexed.
- iul.ac.in blocks ClaudeBot in robots.txt, so the main-site link to iulonline.in could not be confirmed. Can Rishi confirm iulonline.in is Integral's official online portal?
