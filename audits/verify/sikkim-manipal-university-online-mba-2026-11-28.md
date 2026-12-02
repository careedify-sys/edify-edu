# Verify: sikkim-manipal-university-online (SMU via Online Manipal), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:1753-1861` (feePlans `:1761`, MBA block `:1786-1802`) · **Live pages:** https://edifyedu.in/universities/sikkim-manipal-university-online and `/mba` (not re-fetched)
**Official sources:** https://www.onlinemanipal.com/online-mba-sikkim-manipal-university (redirects to https://www.onlinemanipal.com/online-mba-degree-dual-specialization-smu; rendered today, Indian Nationals tab), https://smu.edu.in/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:1756` officialUrl https://www.onlinemanipal.com | smu.edu.in header links "Centre for Distance & Online Education (CDOE)" to smu.onlinemanipal.com and "Online Master of Business Administration (MBA)" to onlinemanipal.com | https://smu.edu.in/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee, full payment | feePlans.mba 'Programme fee' total 120000 (`:1761`); feeMin/feeMax 120000; pd.fees '₹1.20L' | "Full Fee Payment INR 1,20,000 INR 1,08,000", "10% discount" | https://www.onlinemanipal.com/online-mba-degree-dual-specialization-smu | 2026-11-28 | FOUND | MATCH on 1,20,000; discounted Rs 1,08,000 MISSING ON OUR SITE |
| 3 | Fee, annual | Not on record ("No payment-mode split on record", `:1760`) | "Annual Fee Payment INR 60,000 INR 54,000", "10% discount" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee, semester | Not on record | "Semester Fee Payment INR 30,000 INR 27,000", "10% discount" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:1777` emiFrom 5000 | "No-cost EMI Starting INR 4,500/Month", "12/6-month tenure" | same | 2026-11-28 | FOUND | DIFFERS (5,000 vs 4,500) |
| 6 | Extras | Not shown | "additional non-refundable application fee of INR 500" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 7 | Tagline fee | `:1780` "LOWEST FEES among all 3 Manipal MBA programs – ₹1.1L ..." | The portal prints Rs 1,20,000 (list) and Rs 1,08,000 (after 10%); Rs 1.1L is printed nowhere | same | 2026-11-28 | FOUND | DIFFERS (and "LOWEST" is a derived superlative) |
| 8 | Duration | `:1796` '2 Years' | "24 months", "4 Sem" | same | 2026-11-28 | FOUND | MATCH |
| 9 | Eligibility | `:1778` 'Graduation with 50% marks from recognized university' | 10+2+3, 10+2+4 or 10+3+3 bachelor's in any discipline, or AIU-recognised equivalent; "minimum of 50% marks in aggregate in graduation (45% marks in case of candidates belonging to reserved category)" | same | 2026-11-28 | FOUND | MATCH (45% reserved floor MISSING ON OUR SITE) |
| 10 | Exam mode | `:1772` examMode 'Online' | "100% online experience ... classes, assignments, projects, examinations, and placement" | same | 2026-11-28 | FOUND | MATCH (proctored/from home not stated) |
| 11 | Specialisations | `:1787-1794` 6: Marketing, Finance, Human Resource Management, Systems (IT Management), Operations and Supply Chain Management, Healthcare | "Dual Specializations Offered": Marketing, Finance, HR, Systems, Operations & Supply Chain Management, Healthcare | same | 2026-11-28 | FOUND | MATCH (6 of 6; our "(IT Management)" gloss is not on the page) |
| 12 | Dual mandatory | Tagline "ONLY Manipal MBA with Mandatory Dual" | Page title "Online MBA with Dual Specialization"; "Specialization: Dual" | same | 2026-11-28 | FOUND | MATCH on dual; "ONLY" is our own comparative |
| 13 | Offer window | Not shown | "10% discount on program fee, early bird offer!", "Last date of admission: 28th Nov" (28th November 2026) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | UGC-DEB 2026-27 | `:1771` 'UGC DEB' | "Sikkim- Manipal University", 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 15 | NAAC | `:1769` 'A+' | SIKKIM MANIPAL UNIVERSITY: A+, cycle 1, CGPA 3.28, declared 23-08-2022 (xlsx row 353) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 16 | NIRF | `:1768` nirf 999 (unranked) | nirfindia.org 403. Portal: "Ranked 151-200 Amongst India's Top 200 Universities in 2025" (no ranking body named in the rendered text) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 17 | Salary / hirers | `:1798-1799` '₹5L – ₹9L per annum'; 10 company names | Not printed on the MBA page | same | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |

**Counts (first word of the verdict column):** MATCH 9 (rows 2, 9 also note a gap) · DIFFERS 3 (rows 5, 7, 17) · MISSING ON OUR SITE 4 (rows 3, 4, 6, 13) · UNCLEAR 1 (rows 16)

## Questions

- The portal's "151-200" band in 2025: is that NIRF University? If nirfindia.org confirms it, nirf 999 is wrong.
- The tagline's "₹1.1L" and "LOWEST" claims: rewrite needed (taglines are on Rishi's rewrite list).
