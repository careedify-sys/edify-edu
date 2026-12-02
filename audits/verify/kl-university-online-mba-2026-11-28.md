# Verify: kl-university-online (KLEF Centre for Online Education), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2599-2673` (programFees `:2600`, MBA block from `:2627`) · **Live pages:** https://edifyedu.in/universities/kl-university-online and `/mba` (not re-fetched)
**Official sources:** https://kluonline.edu.in/mba (MBA HR, Marketing and Finance), /online-mba-data-science, /online-mba-digital-marketing, /online-mba-entrepreneurship, /online-mba-logistics-supply-chain-management, /faq (all rendered today); https://www.kluniversity.in/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | kluniversity.in links "Center for Online Education" to https://www.kluonline.edu.in/ | https://www.kluniversity.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee, MBA (HR/Marketing/Finance), Digital Marketing, Entrepreneurship | programFees.mba 73500, comment "all-in 73500 (tuition 64000 over 4 sems + exam 2000 + LMS 6000 + reg 1000)" (`:2600`); feeMin/feeMax 73500; pd.fees '₹73,500' | Fee table: App fee 500; Admission fee 1,000; 4 semesters; "Total-Tuition fee per programme" 64,000; Examination fee 2,000; LMS fee 6,000; "Total Fee" 73,500 | https://kluonline.edu.in/mba | 2026-11-28 | FOUND | MATCH on Rs 73,500 (the code comment omits the Rs 500 application fee; the published total includes it) |
| 3 | Fee, Data Science | Same 73500 for all specs | "MBA Data Science": tuition 84,000; exam 2,000; LMS 6,000; "Total Fee" 93,500 | https://kluonline.edu.in/online-mba-data-science | 2026-11-28 | FOUND | DIFFERS (spec fee Rs 93,500) |
| 4 | Fee, Logistics & SCM | Same 73500 | "MBA Logistics & Supply Chain Management": tuition 60,000; exam 2,000; LMS 2,000 ("500/- per sem"); "Total Fee" 65,500 | https://kluonline.edu.in/online-mba-logistics-supply-chain-management | 2026-11-28 | FOUND | DIFFERS (spec fee Rs 65,500; hub range should be Rs 65,500 to Rs 93,500 as published) |
| 5 | EMI | `:2618` emiFrom 3063 | No EMI on any MBA page | same pages | 2026-11-28 | NOT FOUND | DIFFERS (3,063 is our own division) |
| 6 | Duration | `:2630` '2 Yrs' | "MBA is a 2-year program with 4 semesters" | https://kluonline.edu.in/mba | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:2619` 'Graduation with 50% marks from recognized university' | "Graduates in any discipline are eligible for this course." No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal) |
| 8 | Exam mode | `:2613` examMode 'Online' | FAQ: evaluation is home assignments, quizzes and "Term End exams that include subjective questions"; learning "delivered digitally". Exam location/proctoring not stated | https://kluonline.edu.in/faq | 2026-11-28 | FOUND | UNCLEAR (online delivery stated; exam mode not stated) |
| 9 | Specialisations | `:2628` 7: Finance, Marketing, Human Resource Management, Logistics & SCM, Data Science, Digital Marketing, Entrepreneurship | Programmes: "MBA" (page title "MBA HR, Marketing & Finance"; electives FINANCE, HR, MARKETING plus sectoral electives such as Banking), "MBA Data Science", "MBA Digital Marketing", "MBA Entrepreneurship", "MBA Logistics & Supply Chain Management". /online-mba-finance-marketing-hr returns a 404 page | https://kluonline.edu.in/mba | 2026-11-28 | FOUND | MATCH (7 tracks; note Finance, HR and Marketing are electives inside one "MBA" programme) |
| 10 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Koneru Lakshmaiah Education Foundation, 2026-27, July, Online(OL): MASTER OF BUSINESS ADMINISTRATION; MBA (DATA SCIENCE; MBA (DIGITAL MARKETING). No separate rows for Entrepreneurship or LSCM | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH for the MBA; UNCLEAR for Entrepreneurship and LSCM as named programmes |
| 11 | NAAC | `:2610` 'A++' | No Koneru Lakshmaiah row in the NAAC valid-accreditation list as on 14-08-2025 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | NOT FOUND | UNCLEAR (A++ cannot be confirmed from naac.gov.in today; see 19 Nov NAAC audit "NOT LISTED") |
| 12 | NIRF | nirf 26, nirfMgt 70, nirfEng 35; rankingBadge 'NIRF #70 (Management)' (no year) | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (badge also lacks the year) |
| 13 | Hirers | `:2633` Google, Microsoft, IBM, ... TCS | Not printed on the MBA pages | https://kluonline.edu.in/mba | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |
| 14 | Contact domain | n/a | Admissions email online@klh.edu.in (KL Hyderabad domain) on the same footer | https://kluonline.edu.in/mba | 2026-11-28 | FOUND | UNCLEAR (portal shared with KLH?) |

**Counts (first word of the verdict column):** MATCH 4 · DIFFERS 5 (rows 3, 4, 5, 7, 13) · MISSING ON OUR SITE 1 (rows 1) · UNCLEAR 4 (rows 8, 11, 12, 14)

## Questions

- NAAC A++: no KLEF row in the NAAC list. Does Rishi hold a NAAC certificate or newer result for KLEF?
- Should spec pages carry their own totals (Data Science Rs 93,500, LSCM Rs 65,500)?
