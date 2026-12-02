# Verify: sathyabama-university-online (Sathyabama Institute of Science and Technology), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 1 of 19)
**Site record:** `lib/data.ts:6034-6082` (programDetails.MBA at `:6059`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown` on this record. Live pages (not fetched today): https://edifyedu.in/universities/sathyabama-university-online and https://edifyedu.in/universities/sathyabama-university-online/mba
**Official sources:** https://sist.sathyabama.ac.in/odl/ (linked from https://www.sathyabama.ac.in/ as "Online Learning"). Pages read: `/odl/coursepage-mba.html`, `/odl/fee.html`, `/odl/general.html`. All fetched with the honest toolkit UA; robots.txt allows.
**Regulators:** UGC-DEB register (fetched today, 11.2 MB), NAAC valid-accreditation xlsx "as on 14-08-2025" (fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | Online programmes portal at sist.sathyabama.ac.in/odl/; the main site links it as "Online Learning" | https://sist.sathyabama.ac.in/odl/ ; https://www.sathyabama.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (add officialUrl) |
| 2 | Fee (total) | `:6061` fees '₹45K – ₹90K'; `:6048-6049` feeMin 60000 / feeMax 200000 | MBA page fee tab: "Year I Rs. 45,000/-", "Year II Rs. 45,000/-". Fee page: "M.B.A - 45,000 / - Year". No programme total is printed | https://sist.sathyabama.ac.in/odl/coursepage-mba.html ; https://sist.sathyabama.ac.in/odl/fee.html | 2026-11-28 | FOUND | DIFFERS (official: Rs 45,000 a year, Year I and Year II; no total published, so the ₹90K upper bound is a sum we made. feeMin/feeMax are placeholders) |
| 3 | Fee plans / extras | None shown | Fee collected online only through the Sathyabama Fee Portal (cards, net banking) or an Indian Bank challan. No registration, application or exam fee is printed | https://sist.sathyabama.ac.in/odl/fee.html | 2026-11-28 | NOT FOUND (no extras printed) | MATCH (site makes no claim) |
| 4 | EMI | `:6050` emiFrom 2500 | No EMI on any page read | https://sist.sathyabama.ac.in/odl/fee.html | 2026-11-28 | NOT FOUND | DIFFERS (remove emiFrom 2500) |
| 5 | Duration | `:6062` '2 Years' | "Two Years Online Degree Programme"; admission page: PG duration TWO years, maximum FOUR years | https://sist.sathyabama.ac.in/odl/coursepage-mba.html ; https://sist.sathyabama.ac.in/odl/general.html | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:6051` 'Graduation with 50% marks from recognized university' | MBA page: passed undergraduate "with a minimum of 50% marks"; no maximum age. Admission page (PG, all programmes): 10+2+3 degree "with Mathematics as a subject" at +2 or UG level | https://sist.sathyabama.ac.in/odl/coursepage-mba.html ; https://sist.sathyabama.ac.in/odl/general.html | 2026-11-28 | FOUND / UNCLEAR | MATCH on the 50% rule (the general PG Mathematics clause is unclear for the MBA, see Questions) |
| 7 | Exam mode | `:6045` examMode 'Online' | Admission page gives only the pattern: continuous assessment 30%, end-semester 70%. No sentence on where or how exams are held | https://sist.sathyabama.ac.in/odl/general.html | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; the university does not state it. Same finding as audits/exam-mode-verified-2026-11-16.md) |
| 8 | Specialisations | `:6060` Finance, Marketing, Human Resource Management, Systems, Operations Management, Business Analytics, Healthcare, Tourism & Hospitality, Entrepreneurship | Semester III functional electives: FINANCE, MARKETING, HUMAN RESOURCE MANAGEMENT, SYSTEMS, OPERATIONS. Semester IV non-functional electives: BUSINESS ANALYTICS, HEALTH CARE MANAGEMENT, TOURISM AND HOSPITALITY MANAGEMENT, ENTREPRENEURSHIP | https://sist.sathyabama.ac.in/odl/coursepage-mba.html | 2026-11-28 | FOUND | MATCH (same nine; align names: "Operations", "Health Care Management", "Tourism and Hospitality Management". Note the official split into a functional and a non-functional elective) |
| 9 | UGC-DEB 2026-27 | `:6044` approvals 'UGC DEB'; `:6043` ugc true | Register: MASTER OF BUSINESS ADMINISTRATION, mode Online(OL), 2026-27, session July. Online in 2021-22, 2023-24, 2024-25, 2025-26; 2022-23 row is ODL | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:6042` naac 'A++' | A++, cycle 3, CGPA 3.73, declared 19-05-2023 (Universities sheet r368) | NAAC xlsx (URL in Notes) | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:6040` nirf 53; `:6041` nirfEng 53; badge 'NIRF #53 (University)' | nirfindia.org returned HTTP 403 to the toolkit UA and to WebFetch, robots.txt included | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (nirfEng equals the University rank; see Questions) |

**Counts:** MATCH 6 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT CHECKED 1

## Notes

- NAAC source: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx (fetched today, 200).
- `/odl/general.html` carries hidden gambling spam links (13 matches for "togel"/"slot" in the HTML). Do not link that page from our site; link `/odl/coursepage-mba.html` and `/odl/fee.html` instead.
- The banner reads "Online Degree Programs Admission Open - June 2026". No January 2027 intake is mentioned.
- Semester-wise curriculum is published on the MBA page (Semester I: Organizational Dynamics, Managerial Economics, Financial Reporting and Analysis, Legal Aspects of Business, Corporate Accountability, Managerial Computing, Statistics for Management, Managerial Communication). Not compared, the record holds no syllabus.

## Questions

1. The PG admission policy asks for Mathematics at +2 or UG level. Does that apply to the online MBA, or only to M.Sc Mathematics? The MBA page itself states only 50%.
2. Our fee string '₹45K – ₹90K' should become "Rs 45,000 a year (Year I and Year II)". No total is published. Should the hub show a total at all?
3. `nirfEng` 53 is identical to the University rank. Confirm it against the NIRF 2025 Engineering table when nirfindia.org is reachable.
