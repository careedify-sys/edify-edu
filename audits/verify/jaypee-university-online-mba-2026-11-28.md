# Verify: jaypee-university-online (JIIT Online), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5787-5858` (`officialUrl`, `programFees.mba`, `feePlans.mba` present; Rishi confirmed 2026-11-18)
**Official sources read today (robots allow):** https://www.jiitonline.com/academics/online-mba-programs/ and https://www.jiit.ac.in/ (links to https://www.jiitonline.com). The August 2026 brochure https://www.jiitonline.com/wp-content/uploads/2026/08/BBAMBABCAMCA-combine-brochure-1.pdf was downloaded again; its fee page has no extractable text today, so the EMI row relies on the 16 Nov read. Prior sheet: `audits/verify/jaypee-university-online-2026-11-16.md`.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University and Management tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | jiitonline.com; jiit.ac.in links to it | https://www.jiit.ac.in/ | 2026-11-28 | FOUND | `:5796` officialUrl 'https://www.jiitonline.com' | MATCH |
| 2 | Fee total and label | "Total Program Investment ₹1,75,000/-", covering tuition, "All Examination Fees" and "Admission Processing Fee". Body text: "The programme fee is ₹1,75,000" | https://www.jiitonline.com/academics/online-mba-programs/ | 2026-11-28 | FOUND | `:5798` programFees.mba 175000; `:5824-5825` 175000; `:5837` '₹1.75L' | MATCH |
| 3 | Stale FAQ range | FAQ still says approximately "Rs. 1,50,000 to 2,50,000" | same | 2026-11-28 | FOUND | Not used (Rishi, 18 Nov: stale) | MATCH (correctly not used) |
| 4 | EMI | Page: "Zero Cost EMI", no figure. Brochure (16 Nov read): "EMI Starts at: ₹5,850/- Per Month", no tenure | programme page; brochure | 2026-11-28 | FOUND (figure from 16 Nov read) | `:5826` emiFrom 5850; feePlans EMI 5850 | MATCH |
| 5 | Duration | "Two-year structured learning pathway across four semesters" | programme page | 2026-11-28 | FOUND | `:5838` '2 Yrs' | MATCH |
| 6 | Eligibility | "Minimum 3-year degree from a recognized institution"; "At least 40% aggregate with all subjects cleared" | same | 2026-11-28 | FOUND | `:5827` 'Graduation with 50% marks...' | DIFFERS (JIIT prints 40%, we show 50%) |
| 7 | Exam mode | Video "Understanding the Online Examination System"; link "Proctored Exam Instructions and Guidelines" | same | 2026-11-28 | FOUND | `:5821` 'Online' | MATCH |
| 8 | Specialisations | Choose 1 Major and 1 Minor. Majors: Human Resource Management, Financial Management, Marketing Management, Information Technology & Business Analytics. Minors: General Management, Marketing, Financial, Operations, IT & Business Analytics, HRM, AI & Data Science, Fintech, Hospital & Healthcare Management | same | 2026-11-28 | FOUND | `:5836` Marketing, Finance, Human Resource Management, IT & Business Analytics | MATCH (majors; minors not shown on our site) |
| 9 | UGC-DEB 2026-27 | Row 13647: 2026-27, July, Online(OL), Jaypee Institute of Information Technology, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 677 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 10 | NAAC | JAYPEE INSTITUTE OF INFORMATION TECHNOLOGY (U-0522), cycle 2, CGPA 3.1, A, declared 24-01-2023 | NAAC xlsx Sl 471 | 2026-11-28 | FOUND | `:5818` 'A' (comment says recheck on naac.gov.in) | MATCH (the recheck is now done) |
| 11 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5816` nirf 999; badge 'NAAC A accredited' | MATCH (no University/Management claim) |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 0 · MATCH 10

## Notes
- NAAC also lists JAYPEE UNIVERSITY OF INFORMATION TECHNOLOGY, Waknaghat (A+), a different HEI. Do not mix them.
- `nirfEng` 83 (`:5817`) was not checked (Engineering category, outside the MBA scope).

## Questions
- None blocking. The eligibility line should read 40% as JIIT prints it.
