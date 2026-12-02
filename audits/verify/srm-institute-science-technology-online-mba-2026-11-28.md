# Verify: srm-institute-science-technology-online (SRMIST, Directorate of Online Education), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 12 of 19)
**Site record:** `lib/data.ts:6726-6852` (programDetails.MBA at `:6753`, syllabus `:6762-6768`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/srm-institute-science-technology-online and https://edifyedu.in/universities/srm-institute-science-technology-online/mba
**Official sources:** https://www.srmonline.in/ ("SRM Online, UGC ENTITLED ONLINE DEGREES"; links SRMIST ERP and alumni systems) and its MBA page https://degrees.srmonline.in/online-mba-srm (robots allows both). **The main site https://www.srmist.edu.in/ returns HTTP 403 (robots.txt included), so the main-site link could not be checked.**
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | srmonline.in / degrees.srmonline.in. srmist.edu.in refuses the request (403) | https://www.srmonline.in/ | 2026-11-28 | FOUND / main site BLOCKED | MISSING ON OUR SITE |
| 2 | Fee (total) | `:6755` '₹1.89L total (₹47,250/sem)'; `:6742-6743` feeMin 150000 / feeMax 189000 | "The Course Fee is ₹ 1,89,000 + GST". Full Fee Payment Plan: "Total Fee Payment ₹ 1,89,000" | https://degrees.srmonline.in/online-mba-srm | 2026-11-28 | FOUND | DIFFERS ("+ GST" missing; ₹47,250 a semester is not published; feeMin 150000 has no source) |
| 3 | Semester plan | `:6755` '₹47,250/sem' | Semester-wise Fee Plan: Semester 1 to 4 ₹ 52,500 each. "Total Fee (on semester-wise payment): ₹ 2,10,000" | same | 2026-11-28 | FOUND | DIFFERS (₹52,500 a semester, total ₹2,10,000 on that plan) |
| 4 | Exclusions | Not shown | "Examination fee is not included in the program fee." GST is added to the ₹1,89,000 course fee | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:6744` emiFrom 6250 | "EMI starting at ₹ 7,042/month only"; zero-interest EMI; plans up to 24 months; zero-cost EMI tied to the upfront plan | same | 2026-11-28 | FOUND | DIFFERS (₹7,042 a month as published) |
| 6 | Duration | `:6756` '2 Years (4 Semesters)' | "2-year online MBA"; Semester 1 to 4 | same | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:6745` 'Graduation with minimum 50% aggregate marks from recognized university' | Bachelor's from any recognised university, any discipline, "with 50% in the qualifying exams" or equivalent. SRMIST entrance test; 2+ years' work experience or a GMAT/GRE/CAT/MAT score exempts it; interview if selected | same | 2026-11-28 | FOUND | MATCH (entrance test and interview could be added) |
| 8 | Exam mode | `:6739` 'Online' | No exam-mode sentence on the MBA page | same | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; not stated) |
| 9 | Specialisations | `:6754` Marketing, Finance, Human Resource Management, Data Science, Business Analytics | 11: AI & Data Science, Business Analytics, Logistics & Supply Chain, Healthcare & Hospital Management, HR, IT Management, International Business, Marketing, Finance, Pharmaceutical Management, E-Commerce and Retail Management | same | 2026-11-28 | FOUND | DIFFERS ("Data Science" is "AI & Data Science"; 6 missing) |
| 10 | Syllabus | `:6762-6768` semester-wise list | The page has a "Download Curriculum" link and semester tabs; not compared today | same | 2026-11-28 | NOT CHECKED | UNCLEAR (our syllabus is unverified) |
| 11 | UGC-DEB 2026-27 | `:6738` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION, Online(OL); also MBA (GENERAL) in ODL. Online in 2021-22 to 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:6736` 'A++' | SRM INSTITUTE OF SCIENCE AND TECHNOLOGY: A++, cycle 4, CGPA 3.58, declared 16-06-2024 (r367) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:6733-6735` nirf 11, nirfEng 14, nirfMgt 56; badge `:6851` 'NIRF #56 (Management 2025)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 4 · DIFFERS 5 · MISSING ON OUR SITE 2 · UNCLEAR 1 · NOT CHECKED 1

## Notes

- The page prints "48% Premium: MBAs out-earn B.Tech graduates". A marketed percentage; do not reuse it.
- The Online Career Service Track (OCST) is "available at an additional cost". Not part of the course fee.
- audits/naac-audit-2026-11-19.md found that `data/naac-verified.json` holds Karunya's validTill for SRM. Still open.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. srmist.edu.in blocks us (403), so we cannot see whether it links srmonline.in. Can Rishi confirm srmonline.in is SRMIST's own portal (the page names SRMIST and links SRMIST's ERP)?
2. Which SRM figure should the hub lead with: ₹1,89,000 + GST (upfront) or ₹2,10,000 (semester-wise)? Both are published. Never print one without its label.
