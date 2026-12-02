# Verify: datta-meghe-university-online (DMIHER, Wardha), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 9 of 19)
**Site record:** `lib/data.ts:6471-6523` (programDetails.MBA at `:6497`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/datta-meghe-university-online and https://edifyedu.in/universities/datta-meghe-university-online/mba
**Official sources:** https://www.dmiheronline.edu.in/master-of-business-administration (contact cdoe.admission@dmiher.edu.in; robots.txt 404). The main site https://www.dmiher.edu.in/ is a script-only app (2,974-byte shell, bare domain returns 404), so I could not confirm that it links the online portal.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | dmiheronline.edu.in, "DMIHER(DU)", admission email on the dmiher.edu.in domain. Main-site link not verifiable (script-only shell) | https://www.dmiheronline.edu.in/ | 2026-11-28 | FOUND / UNCLEAR | MISSING ON OUR SITE |
| 2 | Fee | `:6499` fees '₹80K – ₹80K'; `:6485-6486` feeMin 60000 / feeMax 200000 | Course Fees: "₹80,000/- (Tuition Fees/Yr)". FAQ: total fee "typically divided semester-wise", contact admissions for details. No programme total | https://www.dmiheronline.edu.in/master-of-business-administration | 2026-11-28 | FOUND | DIFFERS (official figure is tuition per year; our string reads as a programme total. feeMin/feeMax are placeholders) |
| 3 | EMI | `:6487` emiFrom 2500 | No EMI on the page | same | 2026-11-28 | NOT FOUND | DIFFERS (remove) |
| 4 | Duration | `:6500` '2 Years' | "Two Academic Years from the year of joining the program"; FAQ: four semesters | same | 2026-11-28 | FOUND | MATCH |
| 5 | Eligibility | `:6488` 'Graduation with 50% marks from recognized university' | At least 50% (45% reserved category) in graduation AND a qualifying score in DMIHER CET-2024, MAH-MBA CET-2024, CAT-2024, CMAT-2024, MAT-2024 or any national or state management entrance in 2024. Final-year students may apply | same | 2026-11-28 | FOUND | DIFFERS (entrance-test requirement missing; the page still prints 2024 test years) |
| 6 | Exam mode | `:6482` 'Online' | FAQ: "Exams are conducted online using a secure proctored system." Location not stated | same | 2026-11-28 | FOUND | MATCH ("from home" not stated) |
| 7 | Specialisations | `:6498` Marketing, Finance, Human Resource Management | The page gives three different lists. Elective cards: Marketing Management, Financial Management, Human Resource Management, Operations Management, Hospital and Healthcare Management, Information Technology. "Specializations" line: IT & Systems, Financial Management, Marketing Management, Foreign Trade Management, HR Management, Hospital & Healthcare Management, Supply Chain & Logistics Management. Menu: adds Entrepreneurship, no Hospital | same | 2026-11-28 | FOUND / UNCLEAR | DIFFERS (we list 3; the portal lists 6 to 7, inconsistently) |
| 8 | Description copy | `:6491` "...from Datta Meghe Institute of Higher Education & R. NAAC A++..." | Name: Datta Meghe Institute of Higher Education and Research (Deemed to be University) | NAAC xlsx r227 | 2026-11-28 | FOUND | DIFFERS (name truncated to "& R.") |
| 9 | UGC-DEB 2026-27 | `:6481` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION, Online(OL), "Datta Meghe Institute of Higher Education & Research". Online every year since 2021-22 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:6479` 'A++' | A++, cycle 4, CGPA 3.78, declared 19-07-2023 (r227) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:6478` nirf 49; badge `:6521` 'NIRF #49 (University)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 4 · DIFFERS 5 · MISSING ON OUR SITE 1 · NOT CHECKED 1

## Notes

- The site menu also links an "Admission Notification-CDOE-2024-25 (January-2025)" document. Not opened. It may carry a fuller fee table.
- City: NAAC address is Sawangi (Meghe), Wardha, Maharashtra. Our record says 'Wardha / Nagpur' (`:6475`).
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. Is dmiheronline.edu.in the portal DMIHER itself operates? It uses a dmiher.edu.in email, but the main site is script-only and I could not see a link to it.
2. Which specialisation list is current? The MBA page carries three that disagree.
3. Rs 80,000 is "Tuition Fees/Yr". Should the hub show "Rs 80,000 a year (tuition)" with no total, since no total is published?
