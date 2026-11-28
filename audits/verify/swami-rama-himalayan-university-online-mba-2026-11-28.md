# Verify: swami-rama-himalayan-university-online (SRHU, Dehradun), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9898-9976` (MBA block `:9923-9932`) · **Pages affected:** https://edifyedu.in/universities/swami-rama-himalayan-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://srhuonline.com (linked from https://www.srhu.edu.in; robots disallows only /demo). Pages read: home, `/mba-ol.html`, `/fee-structure.html`.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | "Online MBA", Mode of Learning: Online | https://srhuonline.com/mba-ol.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | srhu.edu.in links https://srhuonline.com/ | https://www.srhu.edu.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee total | `:9912-9914` 0; `:9925` 'Not published' | Indian students: "Total Regular Fee ₹ 75,000" (fee page); "Total Fee ₹ 75,000" (MBA page) | https://srhuonline.com/fee-structure.html ; /mba-ol.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Semester and year plan | Not shown | Enrollment Fee ₹1,000 (Sem I only); Program Fee ₹16,500 a semester; Exam Fee ₹2,000 a semester; Total Semester Fee ₹19,500 (Sem I), ₹18,500 (Sem II to IV); Total Year Fee ₹38,000 and ₹37,000 | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | Discounted plans and struck prices | Not shown | Yearly payment: total ₹71,000 ("Pay yearly & save ₹4,000"); MBA page shows ₹37,000 struck, ₹35,000 a year, ₹75,000 struck, ₹71,000. One-time payment: ₹69,000 ("Pay upfront & save ₹6,000"), ₹75,000 struck | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 6 | Extra charges | Not shown | Supplementary Examination Fee ₹1,000 per course, if applicable | https://srhuonline.com/mba-ol.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 7 | Conflicting summary row | n/a | Fee page "Quick Comparison": MBA Yearly Payment ₹35,000, Regular Fee ₹37,500, Savings ₹2,500, which does not match the ₹38,000 and ₹37,000 year totals above it | https://srhuonline.com/fee-structure.html | 2026-11-28 | FOUND | UNCLEAR |
| 8 | Duration | `:9926` '2 Years' | Duration 2 Years | https://srhuonline.com/mba-ol.html | 2026-11-28 | FOUND | MATCH |
| 9 | Eligibility | `:9915` "Graduation in any discipline..."; `:9916` eligibilityPct 0 | Any graduation degree with at least 50% (45% reserved category), OR CA, CS, ICWA or CMA. With 2 years' work experience: a Bachelor's degree in any discipline | https://srhuonline.com/mba-ol.html | 2026-11-28 | FOUND | DIFFERS |
| 10 | Exam mode | `:9909` 'Online' | Not stated on the pages read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 11 | Specialisations | `:9924` ['General'] | Single, Dual or Capstone options. Specialisations: Marketing Management; Financial Management; Human Resource Management; Business Intelligence & Business Analytics; Logistics & Supply Chain Management; Information Technology Management; Banking & Financial Services; Pharmaceutical Management; Hospital & Healthcare Management | https://srhuonline.com/mba-ol.html (page script data) | 2026-11-28 | FOUND | DIFFERS |
| 12 | UGC-DEB online MBA, 2026-27 | `:9907` 'UGC DEB' | "Swami Rama Himalayan University", Private University, Uttarakhand: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 13 | NAAC grade | `:9905` naac '' | Row r428: A+, cycle 1, CGPA 3.27, declared 18-10-2024 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | City | `:9901` city '' | Jolly Grant, Dehradun, Uttarakhand | NAAC r428 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 15 | NIRF | `:9904` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 7 · MATCH 2 · UNCLEAR 3

## Notes

- International students: US$450 course fee a year and US$50 exam fee a year for PG programmes, plus a US$15 one-time enrollment fee.
- A separate "MBA with Internship" page (`/mba-with-internship.html`) exists and was not read.

## Questions

1. SRHU's own fee page has two yearly figures for the MBA (₹38,000/₹37,000 and a "Regular Fee" of ₹37,500). Which should the hub show beside the ₹75,000 total?
