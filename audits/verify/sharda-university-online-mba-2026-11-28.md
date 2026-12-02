# Verify: sharda-university-online (Sharda Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2130-2249` (feePlans `:2142-2154`, MBA block `:2180-2188`) · **Live pages:** https://edifyedu.in/universities/sharda-university-online and `/mba` (not re-fetched)
**Official sources:** https://shardaonline.ai/programs/sharda/mba/ (rendered today; page footer "Curriculum and fees last reviewed: 5 November 2026"). Main site https://www.sharda.ac.in/ is BLOCKED (robots): its robots.txt disallows ClaudeBot, so it was not fetched.
**Prior work:** `audits/verify/sharda-university-online-2026-11-16.md`.
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:2139` officialUrl https://shardaonline.ai | Portal is shardaonline.ai. Whether sharda.ac.in links it could not be checked | https://www.sharda.ac.in/robots.txt | 2026-11-28 | BLOCKED | UNCLEAR (BLOCKED (robots) for the main-site link) |
| 2 | Fee total | feePlans 'Total programme fee' 150000 (`:2146`); feeMin/feeMax 150000; pd.fees '₹1,50,000' | Indian nationals: "TOTAL PROGRAM FEE ₹1,50,000" | https://shardaonline.ai/programs/sharda/mba/ | 2026-11-28 | FOUND | MATCH |
| 3 | Per semester / per year | Semester 37500 x 4, Annual 75000 x 2 (`:2147-2148`) | "PER SEMESTER ₹37,500", "PER YEAR ₹75,000" | same | 2026-11-28 | FOUND | MATCH |
| 4 | Registration and exam | extras Registration 500 one-time, Examination 3500 a year (`:2150`) | Domestic: "Registration ₹ 500", "Exam / Year ₹ 3,500". SAARC Rs 1,000 / Rs 5,000; other countries $10 / $60 | same | 2026-11-28 | FOUND | MATCH |
| 5 | EMI | `:2171` emiFrom 0 | "No Cost EMI available on education loans availed by domestic students"; no monthly figure | same | 2026-11-28 | FOUND | MATCH |
| 6 | Foreign national fee | Not shown | "TOTAL PROGRAM FEE $2,400", $600 per semester, $1,200 per year | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (optional) |
| 7 | Campus-immersion variant | Excluded by design (`:2137-2138`) | "Campus Immersion Fees": ₹80,000 per semester, ₹1,60,000 per year, ₹3,20,000 (domestic only) | same | 2026-11-28 | FOUND | MATCH (correctly kept out of the online fee) |
| 8 | Duration | `:2183` '2 Years' | "2 Years · 4 Semesters" | same | 2026-11-28 | FOUND | MATCH |
| 9 | Eligibility | `:2172` 'Graduation with 50% marks from recognized university' | "ELIGIBILITY Graduation". No percentage printed on the page | same | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal) |
| 10 | Exam mode | `:2166` examMode 'Online' | No statement of exam mode. A UI mock-up shows an "AI · ASSESSMENT ... PROCTORED" screen; "Exam Portal" link in the menu | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 11 | Mode label on page | n/a | Snapshot tile prints "MODE Full-Time" and "CAMPUS Gr. Noida" on the online MBA page | same | 2026-11-28 | FOUND | UNCLEAR (looks like a template error on the portal; do not copy) |
| 12 | Specialisations | `:2181` 6: Marketing, Finance, Human Resource Management, Data Science and Analytics, Healthcare and Hospital Administration, Strategic Human Resource Management | "7 Specialisations", "3 Sub-Tracks Each": Business Analytics and AI; Marketing and Digital Growth; Finance and Capital Markets; Operations and Supply Chain Management; HR and People Analytics; Economics and International Business; Healthcare and Hospital Administration. A tile elsewhere says "SPECIALIZATIONS 8" | same | 2026-11-28 | FOUND | DIFFERS (5 of our 6 names do not match; Operations and SCM, Economics and International Business missing; "Strategic HRM" not offered) |
| 13 | Intake | Not in record | "INTAKE July/Jan" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | UGC-DEB 2026-27 | `:2165` 'UGC DEB' | Sharda University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 15 | NAAC | `:2163` 'A+'; portal "NAAC A+ accredited" | SHARDA UNIVERSITY: **A**, cycle 2, CGPA 3.27, declared 17-01-2023 (xlsx row 467) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | DIFFERS (NAAC list says A; the portal and our site say A+. No newer cycle in the list; the 19 Nov audit found none in SC results to 12-12-2025) |
| 16 | NIRF | nirf 87 (`:2161`); rankingBadge 'NIRF #87 (University 2025)' | nirfindia.org 403. Portal: "NIRF #87 (2025)" with no category | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 17 | Salary / hirers | avgSalary 'Not Mentioned'; topCompanies TCS, Infosys, Wipro, HDFC Bank (`:2185-2186`) | Portal prints "₹1.62 CR HIGHEST PACKAGE" and "Salary ranges based on 2024 placement data" (university-wide, not online-MBA outcomes) | same | 2026-11-28 | FOUND | DIFFERS (our hirer list is unsourced) |

**Counts (first word of the verdict column):** MATCH 7 · DIFFERS 4 (rows 9, 12, 15, 17) · MISSING ON OUR SITE 2 (rows 6, 13) · UNCLEAR 4 (rows 1, 10, 11, 16)

## Questions

- NAAC grade: the NAAC list (as on 14-08-2025) gives Sharda University grade A (3.27). Sharda prints A+. Is there a newer NAAC result Rishi holds? Until then, the regulator figure is A.
- Which seven specialisation names should the hub use? The portal's names are compound ("Finance and Capital Markets"); our spec slugs may need renaming or 301s.
