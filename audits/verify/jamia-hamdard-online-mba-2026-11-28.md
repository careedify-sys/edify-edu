# Verify: jamia-hamdard-online (Jamia Hamdard), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7407-7499` (MBA block `:7472-7481`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/jamia-hamdard-online and https://edifyedu.in/universities/jamia-hamdard-online/mba
**Official sources read today (robots allows all on jamiahamdard.ac.in):**
- CDOE Prospectus 2026-27, "ODL and Online Programmes", file dated 1 Sept 2026: https://www.jamiahamdard.ac.in/uploads/files/Prospectus_FINAL_Version_1st_September_2026_(Digital).pdf. Page 21 ("List Of Online Programmes") is an image table; read by rendering the page. Exam rules on prospectus pages 69-70.
- "Details of Online Programmes" (CDOE 2026 sheet): https://www.jamiahamdard.ac.in/uploads/files/Details_of_ODL_and_Online_Programmes_of_CDOE,_JH_2026.pdf
- MBA Programme Project Report (undated, ODL): https://www.jamiahamdard.ac.in/CDOE/pdf/NEw%20PPR%20MBA%20.pdf
**Prior work:** `audits/verify/conflicts-scrape-2026-11-28.md` row 7 (Q77) and `audits/verify/c4-hidden-hub-fees-2026-11-28.md` (BCA/BBA/MA, same prospectus).
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | No separate online portal found. Online programmes sit under CDOE on the main domain (CDOE page https://www.jamiahamdard.ac.in/CDOE/CDOE.htm) | https://www.jamiahamdard.ac.in/CDOE/CDOE.htm | 2026-11-28 | FOUND | MISSING ON OUR SITE (`officialUrl: 'https://www.jamiahamdard.ac.in'`, as c4 sheet also proposes) |
| 2 | Fee, prospectus 2026-27 | `:7474` MBA fees '₹75K – ₹180K'; `:7422-7423` feeMin 75000 / feeMax 180000 | Master of Business Administration (MBA), code 666, Four semesters, column "Per Semester fees#" = ₹26,250. Footnote #: "Rs. 500/- admission fee (one time) and Rs. 2000/- Exam fee included". No programme total | Prospectus 2026-27 p.21 (PDF page 26) | 2026-11-28 | FOUND | DIFFERS (site range is far above anything published; university prints a per-semester fee only) |
| 3 | Fee, CDOE 2026 sheet | same | MBA, 666, Four, column "Total Fee with Registration" = ₹25,750. No per-semester column | https://www.jamiahamdard.ac.in/uploads/files/Details_of_ODL_and_Online_Programmes_of_CDOE,_JH_2026.pdf | 2026-11-28 | FOUND | DIFFERS; conflicts with row 2 (see Question 1) |
| 4 | Other fees | Not shown | Backlog fee "Rs.500/- per paper"; degree issuance ₹1500; provisional certificate ₹500 | Prospectus 2026-27 pp.70-71 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:7424` emiFrom 3125 | No EMI printed | Prospectus 2026-27 | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 6 | Duration | `:7475` '2 Years' | "Four" semesters (Duration in Semesters column) | Prospectus 2026-27 p.21 | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:7425` '50% in graduation' | "Bachelor's Degree in any Discipline". No percentage printed for the online MBA | Prospectus 2026-27 p.21 ; CDOE 2026 sheet | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 8 | Exam mode | `:7419` examMode 'Online' | Online programmes: proctored exams "conducted through the LMS on Qurio portal"; portal open 8.30 a.m. to 8.30 p.m., three hours per paper, flexible timing. ODL students sit exams at the Jamia Hamdard examination centre only | Prospectus 2026-27 pp.69-70 | 2026-11-28 | FOUND | MATCH (online proctored via LMS; "from home" is not stated in those words) |
| 9 | Specialisations | `:7473` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Neither the 2026-27 prospectus nor the 2026 sheet names any online MBA specialisation. The only MBA programme report found is for "MBA – ODL" (academic year 2020, Rs 20,000 per semester, admission needs 2 years' work experience); it is not the online programme | Prospectus 2026-27 ; https://www.jamiahamdard.ac.in/CDOE/pdf/NEw%20PPR%20MBA%20.pdf | 2026-11-28 | NOT FOUND | UNCLEAR (7 specs on the site have no official source; Data Science and Digital Marketing look like the shared template list) |
| 10 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:7418`) | Register row 12306: 2026-27, July, Online(OL), Jamia Hamdard, Deemed University, Delhi, "MASTER OF BUSINESS ADMINISTRATION", PG. 2025-26 Online row 1148 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | AICTE | approvals 'AICTE' (`:7418`) | Prospectus says CDOE programmes are approved by DEB-UGC "and AICTE" | Prospectus 2026-27, CDOE introduction | 2026-11-28 | FOUND | MATCH (university's own statement; AICTE portal not checked) |
| 12 | NAAC | `:7416` 'A+' | JAMIA HAMDARD (HAMDARD UNIVERSITY), U-0107, cycle 4, CGPA 3.41, A+, declared 15-12-2023 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 57 | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF University | `:7414` nirf 47; approvals 'NIRF #47 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (year not stated on site) |
| 14 | NIRF Management | `:7415` nirfMgt 87; rankingBadge 'NIRF #87 (Management)' (`:7497`) | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (badge carries no year) |

**Counts:** FOUND 10 · NOT FOUND 2 · BLOCKED 2. Compare: MATCH 5 · DIFFERS 4 (rows 2, 3, 5, 7) · MISSING ON OUR SITE 2 (rows 1, 4) · UNCLEAR 3.

## Notes

- The prospectus fee table is an image; the figure was read from a 110-dpi render of PDF page 26. The c4 sheet read the same page for BCA/BBA/MA.
- The 2026 CDOE sheet's column says "Total Fee with Registration" but lists MBA at ₹25,750 against ₹26,250 "Per Semester fees#" in the September prospectus. The prospectus is the newer document.

## Questions

1. Jamia Hamdard online MBA: the 1 Sept 2026 prospectus prints ₹26,250 "Per Semester fees#" (admission ₹500 one-time and exam ₹2,000 included). The earlier CDOE 2026 sheet prints ₹25,750 "Total Fee with Registration". Should the site carry ₹26,250 per semester from the prospectus, with no programme total? (https://www.jamiahamdard.ac.in/uploads/files/Prospectus_FINAL_Version_1st_September_2026_(Digital).pdf p.21)
2. No official page names the online MBA's specialisations. Should the hub show "General" only until the university publishes a list?
