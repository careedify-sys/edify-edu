# Verify: central-university-tamil-nadu-online (CUTN, Tiruvarur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9977-10035` (MBA block `:10002-10011`) · **Pages affected:** https://edifyedu.in/universities/central-university-tamil-nadu-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://www.cutnonline.in (linked from https://cutn.ac.in; robots allow all but /admin). Page read: `/online-mba`. Sitemap also lists `/online-mba/fees`, `/eligibility`, and spec pages for marketing, finance, operations-management and human-resource-management (not read).
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | CUTN Online MBA, "delivered fully online" | https://www.cutnonline.in/online-mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | cutn.ac.in links https://www.cutnonline.in/ | https://cutn.ac.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee total | `:9991-9993` 0; `:10004` 'Not published' | "Total program fee: ₹81,454 (Indian students), USD 1287 (International Students)" | https://www.cutnonline.in/online-mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee table | Not shown | Totals row: Sem I ₹24,804; Sem II ₹19,550; Sem III ₹19,550; Sem IV ₹17,550; Annual Fee (Year 1) ₹44,354; Total Fee ₹81,454. Component rows: Tuition ₹17,550 each semester; Admission Fee ₹4,754; Study Material ₹2,000; Alumni Fee ₹500 (column placement of the one-time items is not clear in the page text) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (use the printed totals row) |
| 5 | Exclusions | Not shown | "the exam fee is announced during registration", so exam fees sit outside ₹81,454 | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 6 | Duration | `:10005` '2 Years' | 2 years (4 semesters) | same | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:9994` 'Graduation in any discipline'; `:9995` eligibilityPct 0 | Bachelor's degree from a recognised university; minimum 50% General, 45% OBC (NCL)/EWS, 40% SC/ST/PWD | same | 2026-11-28 | FOUND | DIFFERS |
| 8 | Exam mode | `:9988` 'Online' | "exams are held throughout" the 4 semesters; mode not stated | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations | `:10003` ['General'] | Marketing, Finance, Operations Management and Human Resource Management; plus Business Analytics, a 12-credit final project and MOOCs as "learning extras" | same | 2026-11-28 | FOUND | DIFFERS |
| 10 | UGC-DEB online MBA, 2026-27 | `:9986` 'UGC DEB' | "Central University of Tamil Nadu", Central University: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July (UG/PG column blank on this row) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC grade | `:9984` naac '' | Row r393: A+, cycle 2, CGPA 3.44, declared 23-05-2024 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | City | `:9980` city '' | Neelakudi, Tiruvarur, Tamil Nadu | NAAC r393 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | NIRF | `:9983` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 6 · MATCH 2 · UNCLEAR 2

## Notes

- A refund-policy PDF is linked from the portal: https://pages.cutnonline.in/Fees-Refund.pdf (not read).

## Questions

1. Publish CUTN's ₹81,454 total with the note that exam fees are announced at exam registration?
