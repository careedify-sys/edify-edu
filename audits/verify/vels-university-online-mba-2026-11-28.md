# Verify: vels-university-online (VISTAS, Chennai), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 3 of 19)
**Site record:** `lib/data.ts:6125-6170` (programDetails.MBA at `:6149`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/vels-university-online and https://edifyedu.in/universities/vels-university-online/mba
**Official sources:** https://www.vistasonlineedu.in/online-mba (linked from https://vistas.ac.in/ as "Online Education"; www.velsuniv.ac.in now meta-redirects to vistas.ac.in). The "Other Fees" and "International Fees" tabs are script-only; a headless render (toolkit.fallback scrapling-browser) did not expose them either.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official name | `:6126` 'Vels Institute of Science, Technology & Advanced Online' | NAAC: VELS INSTITUTE OF SCIENCE, TECHNOLOGY AND ADVANCED STUDIES (VISTAS); portal: VISTAS (Deemed-to-be-University) | NAAC xlsx r387 ; https://www.vistasonlineedu.in/online-mba | 2026-11-28 | FOUND | DIFFERS ("Studies" was cut off; `:6144` description has the same cut) |
| 2 | Online portal | No `officialUrl` | vistasonlineedu.in, linked from vistas.ac.in | https://www.vistasonlineedu.in/ ; https://vistas.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 3 | Fee (total) | `:6151` fees '₹1,50,000'; `:6138-6139` feeMin 60000 / feeMax 200000 | Indian fees table: Program fees ₹26,000 each for Sem-I to Sem-IV, Total ₹1,04,000. Exam Fees ₹4,400 / ₹4,400 / ₹5,500 / ₹3,100, Total ₹17,400. Total row: ₹30,400 / ₹30,400 / ₹31,500 / ₹29,100, Total ₹1,21,400. The same page also prints "₹1,23,000 program fee" (highlights and comparison table) | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | FOUND / UNCLEAR | DIFFERS (₹1,50,000 appears nowhere. The page's own totals disagree: ₹1,21,400 in the table, ₹1,23,000 in the text) |
| 4 | Other fees | None | "Other Fees" and "International Fees" tabs exist but are not readable without script | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | NOT FOUND | UNCLEAR |
| 5 | EMI | `:6140` emiFrom 2500 | No EMI on the page | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | NOT FOUND | DIFFERS (remove) |
| 6 | Duration | `:6152` '2 Years' | Duration "2 Years"; 4 semesters | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:6141` 'Graduation with 50% marks from recognized university' | "Bachelor's degree in any discipline from a recognized university or institution." No percentage stated | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | FOUND | DIFFERS (drop the 50% figure) |
| 8 | Exam mode | `:6135` 'Online' | Examination "As per the relevant examination norms of the university"; end-semester exams per VISTAS guidelines. Mode and location not stated | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; not stated) |
| 9 | Specialisations | `:6150` ['Marketing Management', 'Finance', 'Human Re'] | Electives List: Finance, Marketing, Human Resource Management. The page also tells readers to check the 2026-27 prospectus for specialisations | https://www.vistasonlineedu.in/online-mba | 2026-11-28 | FOUND | DIFFERS ("Human Re" is truncated; use Finance, Marketing, Human Resource Management) |
| 10 | UGC-DEB 2026-27 | `:6134` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION, Online(OL); an ODL row too. Online first appears in 2025-26 (2023-24 and 2024-25 are ODL only) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:6132` 'A++' | A++, cycle 2, CGPA 3.52, declared 30-10-2024 (r387) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:6131` nirf 999 (none claimed) | Portal says "Ranked by NIRF" with no category or year. nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (site claims no rank, which is safe) |

**Counts:** MATCH 3 · DIFFERS 6 · MISSING ON OUR SITE 1 · UNCLEAR 1 · NOT CHECKED 1

## Notes

- The portal prints a career table with salary bands per role (for example "INR 8.5 – 12.0 LPA"). These are marketing figures, not outcome data. Not recorded as facts.
- Semester 1 courses: Management Concepts and Organizational Behavior, Business Data Analysis for Management Science, Managerial Economics, Financial Reporting Statements and Analysis, Legal Aspects of Business, Fundamentals of Business Analytics, plus two practicals.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. Which VISTAS total should we print: ₹1,21,400 (fee table, programme plus exam fees) or ₹1,23,000 (the page's text)? Both are on the same official page. Until someone decides, show the semester table and leave the total out.
2. The "Other Fees" tab may carry registration or other one-time fees. Can someone read it in a browser, or ask the university?
