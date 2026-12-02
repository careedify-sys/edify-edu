# Verify: amrita-vishwa-vidyapeetham-online (Amrita Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:1147-1240` (MBA block `:1174-1182`) · **Live pages:** https://edifyedu.in/universities/amrita-vishwa-vidyapeetham-online and `/mba` (not re-fetched)
**Official sources:** https://onlineamrita.com/program/online-mba/ plus spec pages /online-mba-in-healthcare-management/, /online-mba-in-business-analytics/, /online-mba-fintech/, /online-mba-esg/, /mba-with-acca-online/, /online-mba-dual-specialization/, /online-mba-in-artificial-intelligence/ (all rendered today); https://www.amrita.edu/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | Portal https://onlineamrita.com; amrita.edu links "Online Degree" and "Amrita Online" to it | https://www.amrita.edu/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee, MBA (main MBA page; Finance, Marketing, HR and Operations spec pages not read) | feeMin 176000 (`:1163`); pd.fees '₹1.76L – ₹2.60L' (`:1176`) | Indian students: "Rs. 44,000 Semester Fee", "Rs. 83,600 1–Year Fee (5% discount)", "Rs. 1,76,000 Total Tuition Fee". Foreign nationals: Rs 53,000 / Rs 1,00,700 / Rs 2,12,000 | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | MATCH on Rs 1,76,000; per-semester and 1-year plans MISSING ON OUR SITE |
| 3 | Fee exclusions | Not shown | "Registration fee -Rs. 700"; "Examination Fee -Rs. 2750 Per Semester" (outside the tuition total) | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee, spec tiers | feeMax 260000 (`:1164`) | Total Tuition Fee: Business Analytics Rs 2,24,000; FinTech Rs 2,20,000; ESG Rs 1,96,000; International Finance and Accounting (ACCA) Rs 2,60,000; AI Rs 2,44,000; Dual Specialization Rs 2,44,000; Healthcare Management "₹2,94,000" struck through, "₹2,44,000 ... Total tuition fee after introductory discount" ("Introductory offer: Get ₹50,000 off") | spec pages listed above | 2026-11-28 | FOUND | MATCH on the Rs 2,60,000 top; per-spec fees MISSING ON OUR SITE |
| 5 | EMI | `:1165` emiFrom 7333 | "₹7792 per month - Zero Cost EMI" (general MBA); spec pages Rs 8,625 to Rs 11,292 | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | DIFFERS (7,333 vs 7,792) |
| 6 | Duration | `:1177` '2 Years' | "Minimum: 2 years", "Maximum: 4 years" | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | MATCH (maximum 4 years MISSING ON OUR SITE) |
| 7 | Eligibility | `:1166` 'Graduation with 50% marks from recognized university' | "minimum of 50% marks in UG"; passed 10+2; undergraduate degree of minimum 3 years; final-year students may apply with last completed semester results | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | MATCH (3-year degree and final-year clause could be added) |
| 8 | Exam mode | `:1160` examMode 'Online' | Not stated on the MBA or spec pages read | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations | `:1175` 10: Artificial Intelligence, Business Analytics, FinTech, ESG, International Finance and Accounting, Marketing, Finance, Operations Management, Human Resource Management, General Management | 11 listed: Artificial Intelligence; Healthcare Management; Business Analytics (with Grant Thornton); FinTech (with Grant Thornton); ESG (with Grant Thornton); International Finance & Accounting; Marketing; Finance; Operations Management; Human Resources; General Management. Plus "7 Dual-Specializations" (major-minor) | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | DIFFERS (Healthcare Management missing on our site; dual specialisation route missing) |
| 10 | UGC-DEB 2026-27 | `:1159` 'UGC DEB' | Amrita Vishwa Vidyapeetham, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:1157` 'A++' | AMRITA VISHWA VIDYAPEETHAM: A++, cycle 3, CGPA 3.70, declared 17-08-2021 (xlsx row 372) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH (declared over 5 years ago; no newer cycle in the list) |
| 12 | NIRF | nirf 8, nirfMgt 26, nirfEng 23 (`:1154-1156`) | nirfindia.org 403. Portal claims "8th Ranked by Govt. Of India" (no category or year printed) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 13 | Salary claim | `:1179` '₹4L – ₹12L per annum' | Portal: "Average 33.94% salary growth reported by Amrita Online MBA graduates"; no salary range | https://onlineamrita.com/program/online-mba/ | 2026-11-28 | FOUND | DIFFERS (our range is unsourced) |
| 14 | City | `:1151` city '' | NAAC address: Ettimadai, Coimbatore | NAAC xlsx row 372 | 2026-11-28 | FOUND | MISSING ON OUR SITE |

**Counts (first word of the verdict column):** MATCH 6 (rows 2, 4, 6 also note a gap) · DIFFERS 3 (rows 5, 9, 13) · MISSING ON OUR SITE 3 (rows 1, 3, 14) · UNCLEAR 2 (rows 8, 12)

## Questions

- Healthcare Management shows a struck-through Rs 2,94,000 and an introductory Rs 2,44,000. Which figure should the spec page carry, and do we show the strike-through?
- Exam mode is not printed on any MBA page. Keep 'Online' only with another official source?
