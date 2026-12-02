# Verify: marwadi-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3436-3539` (`officialUrl` `:3440`, `feeVerifiedOn` `:3441`, `feeBreakdown` `:3443-3447` has bba, bcom and msc only; MBA block `:3471-3480`). **Hub:** https://edifyedu.in/universities/marwadi-university-online/mba (not fetched today).
**Official sources read:** https://marwadiuniversity.online/master-of-business-administration-online-mba-programs/ , https://marwadiuniversity.online/ and /faq/ (robots allows both agents). Main site https://www.marwadiuniversity.ac.in/ links "MBA" to the online MBA page above.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:3440` officialUrl 'https://marwadiuniversity.online' | Portal is marwadiuniversity.online; main site links it | https://www.marwadiuniversity.ac.in/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee, one-time | `:3473` fees '₹99,000' | "Duration and Programme Fees", Indian Students (INR): "One Time Program Fees INR 99,000". Nothing struck through | https://marwadiuniversity.online/master-of-business-administration-online-mba-programs/ | 2026-11-28 | FOUND | MATCH |
| 3 | Fee, semester-wise plan | No `feeBreakdown.mba` | Indian Students: "Semester Wise INR 30,000", 2 Years (4 semester). International: Semester Wise USD 600. SAARC: Semester Wise INR 33,000; One Time INR 1,09,000. The page prints no semester-plan total | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (add the INR 30,000 semester-wise plan with its label; do not multiply it) |
| 4 | Fee exclusions | Not shown | Step 1 says applicants "pay registration fees"; the amount is not printed | same | 2026-11-28 | NOT FOUND | n/a |
| 5 | EMI | `:3462` emiFrom 2500 | No EMI printed on the MBA page or FAQ | same ; https://marwadiuniversity.online/faq/ | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 6 | Duration | `:3474` '2 Years' | "2 Years (4 Semesters)"; Mode "100% Online" | same | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:3463` 'Graduation with 50% marks from recognized university' | Indian applicants: 10+2+3 bachelor's from a recognised university; "Minimum 50% marks in graduation (45% for reserved categories)" | same | 2026-11-28 | FOUND | MATCH (45% relaxation not shown) |
| 8 | Exam mode | `:3457` examMode 'Online' | Home page: "Convenient online proctored examinations" with a self-chosen exam schedule. Location not stated | https://marwadiuniversity.online/ | 2026-11-28 | FOUND | MATCH |
| 9 | Specialisations | `:3472` ['Finance', 'Marketing', 'Human Resource Management'] | MBA page names no specialisation; the course outline is one common four-semester list. Register: "MASTER OF BUSINESS ADMINISTRATION (GENERAL)" | MBA page above ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (site invents 3 tracks; official is a general MBA) |
| 10 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", Online(OL), 2026-27, Session July; also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:3454` 'A+' | Row 99: MARWADI UNIVERSITY, cycle 1, CGPA 3.31, A+, declared 09-11-2023 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:3453` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 13 | City | `:3450` city '' | Portal footer and NAAC: Rajkot-Morbi Road, Rajkot, Gujarat | MBA page footer ; NAAC xlsx row 99 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Rajkot) |

**Counts:** MATCH 7 · DIFFERS 2 · MISSING ON OUR SITE 2 · not verifiable 2

## Questions

1. The Marwadi MBA is a single general programme on the portal and the register. Remove the Finance, Marketing and HRM spec pages, or keep them until Marwadi publishes electives? Hub: https://edifyedu.in/universities/marwadi-university-online/mba
