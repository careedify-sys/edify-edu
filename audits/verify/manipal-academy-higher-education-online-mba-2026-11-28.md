# Verify: manipal-academy-higher-education-online (MAHE via Online Manipal), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2498-2597` (feePlans `:2506`, MBA block `:2536-2545`) · **Live pages:** https://edifyedu.in/universities/manipal-academy-higher-education-online and `/mba` (not re-fetched)
**Official sources:** https://www.onlinemanipal.com/online-mba-degree-working-professionals-mahe (rendered today, Indian students), https://manipal.edu/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:2501` officialUrl https://www.onlinemanipal.com | The rendered manipal.edu home page exposed no link to an online portal today | https://manipal.edu/ | 2026-11-28 | NOT FOUND | UNCLEAR (main-site link not confirmed) |
| 2 | Fee, full payment | feePlans.mba 'Programme fee' total 292000 (`:2506`); feeMin/feeMax 292000; pd.fees '₹2.92L' | "Full Fee Payment INR 2,92,000 INR 2,77,400", "5% discount" | https://www.onlinemanipal.com/online-mba-degree-working-professionals-mahe | 2026-11-28 | FOUND | MATCH on 2,92,000; Rs 2,77,400 full-payment price MISSING ON OUR SITE |
| 3 | Fee, annual | Not on record | "Annual Fee Payment INR 1,46,000", "No discount" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee, semester | Not on record | "Semester Fee Payment INR 73,000", "No discount"; banner "15% scholarship on the first semester fee for a limited period" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:2526` emiFrom 12167 | "INR 12,167/Month" | same | 2026-11-28 | FOUND | MATCH |
| 6 | Extras | Not shown | "additional non-refundable application fee of INR 1500" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 7 | Duration | `:2539` '2 Years (4 Semesters)' | "24 months", "4 Sem" | same | 2026-11-28 | FOUND | MATCH |
| 8 | Eligibility | `:2527` 'Graduation with 50% marks from recognized university' | 10+2+3-year bachelor's or AIU-recognised equivalent; "minimum of 50% marks in aggregate in graduation"; "Work experience in reputed organizations is required. Fresh graduates must submit a Statement of Purpose (SOP) video" | same | 2026-11-28 | FOUND | DIFFERS (work-experience requirement and SOP route missing; the programme is for working professionals) |
| 9 | Exam mode | `:2521` examMode 'Online' | "100% online experience ... classes, assignments, projects, examinations, and placement" | same | 2026-11-28 | FOUND | MATCH (proctored/from home not stated) |
| 10 | Specialisations | `:2537` 9: Marketing, Finance, HRM, Business Analytics, Operations Management, Logistics & Supply Chain Management, Healthcare Management, Pharmaceutical Management, Data Science | 9: Hospital and Healthcare Management, Pharmaceutical Management, Finance, Business Analytics, Marketing, Data Science, Operations Management, Human Resource Management, Logistics & Supply Chain Management | same | 2026-11-28 | FOUND | DIFFERS on one name: "Healthcare Management" vs "Hospital and Healthcare Management" |
| 11 | UGC-DEB 2026-27 | `:2520` 'UGC DEB' | Manipal Academy of Higher Education, 2026-27, July, Online(OL): MASTER OF BUSINESS ADMINISTRATION and a separate MASTER OF BUSINESS ADMINISTRATION (BANKING AND FINANCIAL SERVICES) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH (the BFS MBA row is not on our site and not on the page read) |
| 12 | NAAC | `:2518` 'A++' | MAHE: A++, cycle 3, CGPA 3.65, declared 31-05-2022 (xlsx row 169) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF University | `:2513` nirf 3; approvals "NIRF #3 (University)" | nirfindia.org 403. Portal: "MAHE, India's 3rd-ranked university" (no body or year in the sentence) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 14 | NIRF Management badge | `:2517` nirfConstituent TAPMI #39 (2025), comment says "Moved out of nirfMgt 2026-11-13"; but `:2595` rankingBadge 'NIRF #39 (Management)' | The badge still attributes TAPMI's Management rank to MAHE Online, which the record's own comment says is wrong | `lib/data.ts:2514-2517` vs `:2595` | 2026-11-28 | FOUND | DIFFERS (internal contradiction; fix the badge) |
| 15 | Offer window | Not shown | "Last Admission Date 28th November 2026" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |

**Counts (first word of the verdict column):** MATCH 6 (rows 2 also note a gap) · DIFFERS 3 (rows 8, 10, 14) · MISSING ON OUR SITE 4 (rows 3, 4, 6, 15) · UNCLEAR 2 (rows 1, 13)

## Questions

- Should the MAHE MBA hub carry "work experience required; fresh graduates submit an SOP video" in the eligibility line?
- The DEB register lists a separate "MBA (Banking and Financial Services)" for MAHE online. Is it a live programme on onlinemanipal.com? It was not on the page read.
