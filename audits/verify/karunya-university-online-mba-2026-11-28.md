# Verify: karunya-university-online (Karunya Institute of Technology and Sciences, KCODE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:4718-4765` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today (robots allow):** https://kcode.karunya.edu/admission/feestructure, https://kcode.karunya.edu/courses/master-of-business-administration, https://kcode.karunya.edu/admission/eligibility-criteria, https://kcode.karunya.edu/admission/examination-details. kcode.karunya.edu is a subdomain of karunya.edu. Neither the static nor the rendered https://www.karunya.edu/ home page showed a link to it.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University table and the 101-150 rank-band page (read with Obscura `--obey-robots` after curl/WebFetch 403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | kcode.karunya.edu, "Centre for Online and Distance Education", Karunya Institute of Technology and Sciences (Deemed to be University) | https://kcode.karunya.edu/ | 2026-11-28 | FOUND (main-domain link not seen) | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee as printed | Fee table, MBA, "Indian (Per Semester)": "Rs.35000". Course page: "Semester fee : Rs:35000". No programme total printed | https://kcode.karunya.edu/admission/feestructure ; course page | 2026-11-28 | FOUND (per semester only) | `:4745` MBA.fees '₹1,40,000' (a total Karunya does not print); `:4732-4733` feeMin 60000, feeMax 200000 | DIFFERS (site prints ₹1,40,000; Karunya prints only Rs 35,000 per semester) |
| 3 | Per-semester fee | Rs 35,000 per semester | fee page | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Exclusions | "Examination Fees Rs.500(per Course)" | fee page | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 5 | Fee page currency | "The last date for admission and fee payment is Sept 2024." | fee page | 2026-11-28 | UNCLEAR | n/a | UNCLEAR (the fee table may be from the 2024 intake) |
| 6 | EMI | "Easy EMI on Debit & Credit cards" via selected banks; no monthly figure | fee page | 2026-11-28 | NOT FOUND (no figure) | `:4734` emiFrom 2500 | DIFFERS (₹2,500 is not published) |
| 7 | Duration | "2 Years Covering 4 Semesters" | course page | 2026-11-28 | FOUND | `:4746` '2 Years' | MATCH |
| 8 | Eligibility | Eligibility page: 10+2+3 or 10+2+4 degree, "minimum aggregate of 50%". Course page: "A Pass in Bachelor's or Master's degree" | eligibility page; course page | 2026-11-28 | UNCLEAR (two pages disagree) | `:4735` 50% | UNCLEAR (matches the eligibility page, not the course page) |
| 9 | Exam mode | "Examination Centre: Remote proctoring from HEI" | https://kcode.karunya.edu/admission/examination-details | 2026-11-28 | FOUND | `:4729` examMode 'Online' | MATCH |
| 10 | Specialisations | Course page header: Finance, Marketing, Human Resources, Entrepreneurship, Information System, Business Analytics. Elective groups on the same page: Finance, HR, Logistics, Marketing, Business Analytics, Entrepreneurship. Eligibility page: Finance, Marketing, HR, Logistics and Supply Chain Management | course page; eligibility page | 2026-11-28 | FOUND (lists differ) | `:4744` specs ['Finance'] only | DIFFERS (site lists 1; Karunya lists 4 to 6) |
| 11 | UGC-DEB 2026-27 | Row 11421: 2026-27, July, Online(OL), Karunya Institute of Technology and Sciences, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 5927 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | KARUNYA INSTITUTE OF TECHNOLOGY AND SCIENCES (U-0460), cycle 2, CGPA 3.53, A++, declared 16-08-2022 | NAAC xlsx Sl 379 | 2026-11-28 | FOUND | `:4726` 'A++' | MATCH |
| 13 | NIRF | University 2025, rank band 101-150 (category University; no single rank) | https://www.nirfindia.org/Rankings/2025/UniversityRanking150.html | 2026-11-28 | FOUND | `:4724` nirf 999; no badge | MISSING ON OUR SITE |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 4 · UNCLEAR 2 · MATCH 4

## Notes
- NRI fee USD 2,000 per annum and foreign-national fee USD 3,000 per annum, exam fee USD 10 per course. Our site makes no claim.
- The course page's overview paragraph ("School of Management Offers MBA Specialization in ...") appears to describe the campus school; the header line above it is the online list.

## Questions
- Karunya's online MBA fee page says the last date for admission and fee payment was Sept 2024. Is Rs 35,000 per semester still the current fee? https://kcode.karunya.edu/admission/feestructure
- Which specialisation list is current? The course page and the eligibility page give different lists. https://kcode.karunya.edu/courses/master-of-business-administration
