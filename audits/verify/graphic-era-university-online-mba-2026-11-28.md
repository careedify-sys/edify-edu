# Verify: graphic-era-university-online (Graphic Era Deemed to be University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7742-7826` (MBA block `:7798-7807`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/graphic-era-university-online and https://edifyedu.in/universities/graphic-era-university-online/mba
**Official sources read today (robots allows all):**
- https://geu.ac.in/ (main site)
- https://geuonline.com/ , https://geuonline.com/mba/ (fee table, eligibility, duration), https://geuonline.com/wp-content/uploads/2025/09/MBA-Scheme-and-Syllabus-July-2024-Onwards.pdf (specialisations), https://geuonline.com/examination/ , https://geuonline.com/wp-content/uploads/2026/11/ODL-and-OL-Back-Exam-Notification-Notice-Nov-2026-v2.pdf
- https://geuonline.com/tuition-fees (linked as "Detailed Plans") returned HTTP 404.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | geuonline.com presents itself as Graphic Era's online programmes site (UGC-approved online programmes; exam notices signed by the Director CDOE; ERP on student.geu.ac.in). The geu.ac.in home page read today has no link to geuonline.com | https://geuonline.com/ ; https://geu.ac.in/ | 2026-11-28 | FOUND (portal) / NOT FOUND (main-site link) | MISSING ON OUR SITE (see Question 2 before adding) |
| 2 | Fee | `:7800` MBA fees '₹75K – ₹180K'; `:7758-7759` feeMin 75000 / feeMax 180000 | "Fee Structure": Year I: Tuition Fee 35000, Exam Fee 2500, Online Course Material 2500, "Total Fee Per Year" 40000. Year II: the same four figures. No programme total printed | https://geuonline.com/mba/ | 2026-11-28 | FOUND | DIFFERS (site range is far above the published ₹40,000 a year) |
| 3 | Fee components | Not shown | Exam fee and course material are inside the ₹40,000 "Total Fee Per Year". Back paper fee ₹500 per paper | https://geuonline.com/mba/ ; back-exam notice PDF | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:7760` emiFrom 3125 | Not published; the "Detailed Plans" page is a 404 | https://geuonline.com/tuition-fees | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 5 | Duration | `:7801` '2 Years' | "2 Years Minimum duration"; "5 Years Maximum duration" | https://geuonline.com/mba/ | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:7761` '50% in graduation' | "A person with 10+2+3 or its equivalent examination in any stream" from a recognised university or council. No percentage printed | https://geuonline.com/mba/ | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 7 | Exam mode | `:7755` examMode 'Online' | Not stated. Exam notices cover end-term "70 Marks Exam" and back papers; back-paper forms are filled online. LMS quiz circulars exist. No statement of proctored-from-home or centre | https://geuonline.com/examination/ ; back-exam notice PDF | 2026-11-28 | NOT FOUND (mode not stated) | UNCLEAR |
| 8 | Specialisations | `:7799` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | MBA page: "This program offers Major & Minor specializations", chosen at the start and not changeable. Scheme (July 2024 onwards): Major and Minor groups Marketing, Finance, Human Resource, Artificial Intelligence, LSCM (logistics and supply chain) | https://geuonline.com/mba/ ; https://geuonline.com/wp-content/uploads/2025/09/MBA-Scheme-and-Syllabus-July-2024-Onwards.pdf | 2026-11-28 | FOUND | DIFFERS (official five: Marketing, Finance, Human Resource, Artificial Intelligence, LSCM, as major/minor pairs; site has Data Science, Digital Marketing, International Business, Operations Management, none of which are groups) |
| 9 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:7754`) | Register row 11321: 2026-27, July, Online(OL), Graphic Era, "MASTER OF BUSINESS ADMINISTRATION", PG. 2025-26 Online row 3255 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:7752` 'A+' | GRAPHIC ERA DEEMED TO BE UNIVERSITY, U-0555, cycle 2, CGPA 3.29, A+, declared 23-08-2022 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 426 | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF University | `:7749` nirf 48; approvals 'NIRF #48 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (no year on site) |
| 12 | NIRF Management | `:7750` nirfMgt 52; approvals 'NIRF #52 (Management)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (no year on site) |

**Counts:** FOUND 8 · NOT FOUND 2 · BLOCKED 2. Compare: MATCH 3 · DIFFERS 4 (rows 2, 4, 6, 8) · MISSING ON OUR SITE 2 (rows 1, 3) · UNCLEAR 3.

## Notes

- The geuonline.com MBA page carries a placeholder curriculum block (ESTU course codes, "Relational Communication", "Public Relations Campaigns") under Semesters 2-4. It is template text on the university's page, not the MBA syllabus; do not use it. The linked scheme PDF is the real syllabus.
- The site title says Graphic Era is "the first and only University" in Uttarakhand approved for online education. Not checked.

## Questions

1. Graphic Era's portal prints the online MBA at ₹40,000 a year (tuition 35,000 + exam 2,500 + course material 2,500), with no programme total. Should the hub show ₹40,000 per year only? (https://geuonline.com/mba/)
2. geu.ac.in's home page has no link to geuonline.com today. Is geuonline.com confirmed as Graphic Era's own domain for `officialUrl`? (https://geu.ac.in/ ; https://geuonline.com/)
