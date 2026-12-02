# Verify: vivekananda-global-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4160-4251` (MBA block `:4186-4195`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/vivekananda-global-university-online/mba (not fetched today).
**Official sources read:** https://onlinevgu.com/programs/online-mba, /programs/online-mba-international-finance, /programs/online-mba-digital-finance-and-accounting-analytics (robots allows both agents). The main site https://vgu.ac.in/ links "Online MBA" and "Online MBA-IF" to onlinevgu.com.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | onlinevgu.com, linked from vgu.ac.in | https://vgu.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee | `:4188` fees '₹150K – ₹150K' | "₹37,500 per semester"; "Semester fee ₹37,500". Specialisation tiles: "₹75,000/yr". No programme total printed. Separate programmes: MBA-DFAA "₹1,20,000/yr"; MBA-IF "₹60,000 per semester" | https://onlinevgu.com/programs/online-mba | 2026-11-28 | FOUND | DIFFERS (site prints a total the portal does not) |
| 3 | Fee components | Not shown | "Registration fee ₹1,000" (separate line from the semester fee) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:4176` emiFrom 2500 | No EMI amount printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 5 | Duration | `:4189` '2 Years' | "2 Years", 4 semesters | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:4177` 'Graduation with 50% marks from recognized university' | "Any bachelor's degree, any discipline, from any recognised university"; no entrance exam. No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 7 | Exam mode | `:4171` examMode 'Online' | The same page says "Examinations are online and proctored; attending campus is not required." and, under Proctoring, "Hybrid", "On-campus human proctors combined with AI-enabled remote proctoring." | same | 2026-11-28 | UNCLEAR | UNCLEAR (page contradicts itself) |
| 8 | Specialisations | `:4187` ['General Management', 'Digital Marketing', 'Retail Management', 'Fintech', 'Human Resource Management', 'Operations Management'] | "Choose from 12 specialisations": MBA-DFAA (Digital Finance and Accounting Analytics); Human Resource Management; Finance Management; Marketing; Digital Marketing; Agri Business; IT Management; International Business Management; Operations Management; Healthcare Management; Business Analytics; Logistics & Supply Chain Management. Separate: MBA in International Finance (ACCA/CMA tracks) | same ; https://onlinevgu.com/programs/online-mba-international-finance | 2026-11-28 | FOUND | DIFFERS (General Management, Retail Management and Fintech are not listed) |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Online(OL), 2026-27, Session July: "MASTER OF BUSINESS ADMINISTRATION" and "(INTERNATIONAL FINANCE)". Also an ODL MBA row for 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | Intake | Hub (not read today) | Portal: "start learning in January 2027". Register 2026-27 rows carry Session July only | MBA page ; register | 2026-11-28 | FOUND | n/a (see Questions) |
| 11 | NAAC | `:4168` 'A+' | Row 338: VIVEKANANDA GLOBAL UNIVERSITY JAIPUR, cycle 1, CGPA 3.29, A+, declared 16-08-2022 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:4167` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 13 | City | `:4164` 'Jaipur', state 'Rajasthan' | NAAC address: Sector-36, NRI Road, Jagatpura, Jaipur | NAAC xlsx row 338 | 2026-11-28 | FOUND | MATCH |

**Counts:** MATCH 4 · DIFFERS 4 · MISSING ON OUR SITE 2 · UNCLEAR 1 · not verifiable 2

## Notes

- `audits/exam-mode-verified-2026-11-16.csv` already recorded a VGU learner brochure snippet about on-campus human proctors plus AI remote proctoring. Today's page carries both statements.

## Questions

1. VGU's MBA page says exams are online and need no campus visit, and also says proctoring is "Hybrid" with on-campus human proctors. Which should the hub state? Page: https://onlinevgu.com/programs/online-mba
2. VGU prints Rs 37,500 a semester and Rs 75,000 a year but no total. Show those as printed and drop the Rs 1,50,000 total?
3. The portal advertises a January 2027 start, but the 2026-27 DEB rows show a July session only. Treat January as covered?
