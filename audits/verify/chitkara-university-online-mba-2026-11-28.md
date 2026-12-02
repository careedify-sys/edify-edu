# Verify: chitkara-university-online (Chitkara University Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:1997-2045` (MBA block `:2023-2031`) · **Live pages:** https://edifyedu.in/universities/chitkara-university-online and `/mba` (not re-fetched)
**Official sources:** https://www.chitkara.edu.in/online/ (programme hub) and the major pages /online-mba-in-human-resource-management/, /online-mba-in-international-finance-accounting-with-acca/, /online-mba-in-global-accounting-and-artificial-intelligence/, /online-mba-in-cyber-security/, /online-mba-in-pharmaceutical-management/ (all rendered today). The portal sits on the university's own domain.
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | Portal is https://www.chitkara.edu.in/online/ on the university's own domain. The rendered chitkara.edu.in home page exposed no /online/ link today | https://www.chitkara.edu.in/online/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee, standard majors | feeMin 200000 (`:2012`); pd.fees '₹2L' (`:2025`) | "Per Semester Fee ₹50,000/-", "Full Course Fee ₹2,00,000/-" on HR, Cyber Security, Global Accounting, Pharmaceutical Management pages | https://www.chitkara.edu.in/online/online-mba-in-human-resource-management/ | 2026-11-28 | FOUND | MATCH on Rs 2,00,000; per-semester Rs 50,000 MISSING ON OUR SITE |
| 3 | Fee, International Finance & Accounting (ACCA) | feeMax 200000 (`:2013`) | "Per Semester Fee ₹75,000/-", "Full Course Fee ₹3,00,000/-" | https://www.chitkara.edu.in/online/online-mba-in-international-finance-accounting-with-acca/ | 2026-11-28 | FOUND | DIFFERS (our max is Rs 2,00,000; the ACCA major is Rs 3,00,000) |
| 4 | EMI | `:2014` emiFrom 8333 | "Attractive EMI Options Starting from ₹6999/- Per Month" (same on every major page read) | same pages | 2026-11-28 | FOUND | DIFFERS (8,333 vs 6,999) |
| 5 | Exclusions | Not shown | Not printed on the major pages read | same | 2026-11-28 | NOT FOUND | MATCH (no claim either side) |
| 6 | Duration | `:2026` '2 Yrs' | FAQ: "a 2-year program divided into 4 semesters" | https://www.chitkara.edu.in/online/online-mba-in-human-resource-management/ | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:2015` 'Graduation with 50% marks from recognized university' | "Completed graduation or equivalent qualification from a recognized university or institution"; foreign education needs an AIU equivalence certificate. No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal) |
| 8 | Exam mode | `:2009` examMode 'Online' | An "Examinations & Evaluation" FAQ heading exists; the answer did not render and no exam-mode statement was found | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations (majors) | `:2024` 8: Finance, Marketing, Pharmaceutical Management, Human Resource Management, International Finance & Accounting, Cyber Security, Data Science & AI, Global Accounting | Hub menu, 8 majors: FINANCE; MARKETING; HUMAN RESOURCE MANAGEMENT; PHARMACEUTICAL MANAGEMENT; INTERNATIONAL FINANCE & ACCOUNTING (page "...with ACCA"); CYBER SECURITY; DATA SCIENCE & ARTIFICIAL INTELLIGENCE; GLOBAL ACCOUNTING (page "...global-accounting-and-artificial-intelligence") | https://www.chitkara.edu.in/online/ | 2026-11-28 | FOUND | MATCH (8 of 8) |
| 10 | AI minor | Not in record | "Minor in Artificial Intelligence in Business as part of all MBA Majors" | https://www.chitkara.edu.in/online/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 11 | UGC-DEB 2026-27 | `:2008` 'UGC DEB' | Chitkara University (Punjab), 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:2006` 'A+' | CHITKARA UNIVERSITY (Rajpura, Punjab): A+, cycle 1, CGPA 3.26, declared 07-09-2021 (xlsx row 305). Do not confuse with Chitkara University, Himachal Pradesh, row 124 (A+, 3.42, 30-03-2023) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH (declared over 5 years ago; no newer cycle in the list) |
| 13 | NIRF | nirf 78, nirfMgt 78 (`:2004-2005`); rankingBadge 'NIRF #78 (Management 2025)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (University and Management both 78 is worth a recheck) |
| 14 | Hirers | `:2029` Google, Amazon, Deloitte, Adobe, Microsoft, PolicyBazaar ... | Portal: "500+ campus recruiters across 26 industry sectors" (campus-wide); no online-MBA hirer list | same | 2026-11-28 | FOUND | DIFFERS (our names are not on the MBA pages) |
| 15 | careerOutcome text | `:2031` "...from Chitkara University – Centre for Di, recognised..." | n/a | `lib/data.ts:2031` | 2026-11-28 | FOUND | DIFFERS (truncated string "Centre for Di") |

**Counts (first word of the verdict column):** MATCH 6 (rows 2 also note a gap) · DIFFERS 5 (rows 3, 4, 7, 14, 15) · MISSING ON OUR SITE 2 (rows 1, 10) · UNCLEAR 2 (rows 8, 13)

## Questions

- The ACCA major costs Rs 3,00,000. Should the hub range become Rs 2,00,000 to Rs 3,00,000, with the ACCA price on its spec page only?
