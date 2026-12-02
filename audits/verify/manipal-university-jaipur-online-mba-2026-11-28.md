# Verify: manipal-university-jaipur-online (MUJ via Online Manipal), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:1496-1659` (programFees/feePlans/feeBreakdown `:1512-1532`, MBA block `:1569-1591`) · **Live pages:** https://edifyedu.in/universities/manipal-university-jaipur-online and `/mba` (not re-fetched)
**Official sources:** https://www.onlinemanipal.com/online-mba-manipal-university-jaipur (rendered today, Indian Nationals tab), https://jaipur.manipal.edu/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:1499` officialUrl https://www.onlinemanipal.com | jaipur.manipal.edu header links "ONLINE COURSES" to muj.onlinemanipal.com and "Master of Business Administration (MBA)" to the onlinemanipal.com MUJ MBA page | https://jaipur.manipal.edu/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee, full payment | feePlans.mba Full fee 184000 / discounted 156400 (`:1519`); feeMin 156400, feeMax 184000 | "Full Fee Payment INR 1,84,000 INR 1,56,400", "15% discount" (1,84,000 shown as the pre-discount figure) | https://www.onlinemanipal.com/online-mba-manipal-university-jaipur | 2026-11-28 | FOUND | MATCH |
| 3 | Fee, annual | feePlans Annual instalment 92000 x 2 (`:1520`) | "Annual Fee Payment INR 92,000 INR 78,200", "15% discount" | same | 2026-11-28 | FOUND | MATCH on 92,000; the discounted Rs 78,200 instalment is MISSING ON OUR SITE (we show only totals) |
| 4 | Fee, semester | feePlans Semester 46000 x 4; perSemester list 46000 net 39100 (`:1521`, `:1530`) | "Semester Fee Payment INR 46,000 INR 39,100", "15% discount" | same | 2026-11-28 | FOUND | MATCH |
| 5 | EMI | emiFrom 6517 (`:1559`); feePlans row 'EMI (per month)' instalment 7667 (`:1522`); note "from ₹6,517 ... 6, 12 or 18-month tenures" | "No-cost EMI Starting INR 6,517/Month", "18/12/6-month tenure". Rs 7,667 is not printed | same | 2026-11-28 | FOUND | DIFFERS (the 7,667 row has no portal source today; 6,517 matches) |
| 6 | Extras | extras Application 500 (`:1524`) | "additional non-refundable application fee of INR 500"; loan/financing learners not eligible for other discounts | same | 2026-11-28 | FOUND | MATCH |
| 7 | Offer window | Not shown | "15% discount on program fee, early bird offer!", "Last date of admission: 28th Nov" (2026) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (offer ends today) |
| 8 | Duration | `:1588` '2 Years (4 Semesters)' | "24 months", "4 Sem" | same | 2026-11-28 | FOUND | MATCH |
| 9 | Eligibility | `:1560` 'Graduation with 50% marks from recognized university' | 10+2+3-year bachelor's from a recognised university or AIU-recognised equivalent; "minimum of 50% marks in aggregate in graduation (45% for reserved categories)" | same | 2026-11-28 | FOUND | MATCH (45% reserved-category floor and 3-year degree rule MISSING ON OUR SITE) |
| 10 | Exam mode | `:1554` examMode 'Online' | "100% online experience ... classes, assignments, projects, examinations". Proctoring not described on this page | same | 2026-11-28 | FOUND | MATCH (online; proctored/from home not stated) |
| 11 | Specialisations | `:1570-1586` 14: Finance, Marketing, HRM, Analytics and Data Science, Digital Marketing, Operations Management, International Business, Project Management, Supply Chain Management, Information System Management, IT and FinTech, BFSI, Retail Management, Artificial Intelligence for Business | Carousel lists 14: Artificial Intelligence for Business, Digital Marketing, Finance, Analytics and Data Science, Human Resource Management, Marketing, Project Management, Operations Management, International Business, Supply Chain Management, BFSI, IT & FinTech, Information System Management, Retail Management. Intro says "14 career-focused specializations"; a later card still says "13 Career-Focused Electives" | same | 2026-11-28 | FOUND | MATCH (14 of 14; our BFSI expansion is not printed on this page) |
| 12 | Super/dual | Tagline `:1562` "super or dual specialisation" | "one elective for super specialization or two electives for a dual specialization MBA" | same | 2026-11-28 | FOUND | MATCH |
| 13 | Scholarships | mbaScholarships (`:1534-1542`) | "Manipal Scholarship Scheme", "Exclusive scholarships of up to 20% for various categories" (category detail on a separate page, not read today) | same | 2026-11-28 | FOUND | MATCH (headline only) |
| 14 | Coursera add-on | addOns coursera 3999 for one year (`:1533`) | "Get Coursera Access at 70% Off"; "INR 13,999" and "INR 3,999" shown | same | 2026-11-28 | FOUND | MATCH |
| 15 | UGC-DEB 2026-27 | `:1553` 'UGC DEB' | "Manipal University" (Rajasthan), 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 16 | NAAC | `:1551` 'A+' | MANIPAL UNIVERSITY JAIPUR: A+, cycle 1, CGPA 3.28, declared 14-02-2020 (xlsx row 328) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH (declared over 5 years ago; possibly lapsed, see 19 Nov NAAC audit) |
| 17 | NIRF | nirf 58, nirfMgt 81 (`:1549-1550`); rankingBadge 'NIRF #81 (Management 2025)' | nirfindia.org 403. Portal shows only "Top 60" without a category or year | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts (first word of the verdict column):** MATCH 14 (rows 3, 9 also note a gap) · DIFFERS 1 (rows 5) · MISSING ON OUR SITE 1 (rows 7) · UNCLEAR 1 (rows 17)

## Questions

- Where does the Rs 7,667 a month EMI row (`lib/data.ts:1522`) come from? The portal prints only Rs 6,517 a month today. Drop the row or keep it as Rishi's chart figure?
- The 15% early-bird price says "Last date of admission: 28th Nov". Recheck on 29 Nov whether Rs 1,56,400 still applies.
