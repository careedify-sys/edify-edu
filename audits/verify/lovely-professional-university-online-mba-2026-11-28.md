# Verify: lovely-professional-university-online (LPU Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 1 of 20)
**Site record:** `lib/data.ts:623-768` (MBA block `:679-700`, feeBreakdown.mba `:648`) · **Live pages:** https://edifyedu.in/universities/lovely-professional-university-online and `/mba` (not re-fetched; values below are from `lib/data.ts`)
**Official sources:** https://www.lpuonline.com/online-mba-course (rendered in headless Chromium with the honest UA; fee widget clicked through Semester / Lumpsum / One-Time Payment / Standard), https://www.lpuonline.com/sitemap-program.xml slugs in page HTML, https://www.lpu.in/ (main site). robots.txt allows both.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (full register downloaded today, 14,038 rows), NAAC valid-accreditation xlsx "as on 14-08-2025" (downloaded today from naac.gov.in), nirfindia.org (BLOCKED today: 403 to the honest UA and to WebFetch).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `lib/data.ts:625` officialUrl https://www.lpuonline.com | Portal is lpuonline.com; lpu.in links it in the nav as "ONLINE EDUCATION" and "Online Education Admissions" | https://www.lpu.in/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee, semester plan | feeBreakdown.mba net max 161600 "by payment plan (lump sum to semester-wise)" (`:648`); feeMin 161600 (`:667`) | Fee type "Semester": "Actual Fee: Rs. 50,000", "Applicable Fee: Rs. 40,400 per sem" with the 20% Student Grant, "valid until 30th Nov '26". No semester-wise total is printed (Rs 1,61,600 appears nowhere on the page) | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | DIFFERS (site prints a derived Rs 1,61,600 total; the portal prints only Rs 40,400 per sem, list Rs 50,000) |
| 3 | Fee, lump sum | feeBreakdown.mba net min 146240 (`:648`) | Fee type "Lumpsum": "Actual Fee: Rs. 2,00,000", "Applicable Fee: Rs. 1,46,240", "With current with 20% + 10%, valid until 30th Nov '26" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH (the offer expires 30 Nov 2026; recheck on 1 Dec) |
| 4 | List fee | feeBreakdown.mba list 200000; feeMax 200000 (`:668`); pd.fees '₹1.61L–₹2.00L' (`:694`) | Lumpsum "Actual Fee: Rs. 2,00,000" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH for 2,00,000; pd.fees lower bound DIFFERS (1.61L is derived, see row 2) |
| 5 | What the fee includes | Not shown | "includes an examination fee of ₹2000 per semester and excludes the initial non-refundable registration fee of ₹1000" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 6 | EMI | `:669` emiFrom 6708 | FAQ: "24-month No-Cost EMI option available from ₹6,733/month" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | DIFFERS (6,708 vs 6,733) |
| 7 | Duration | `:695` '2 Years (4 Semesters); extendable to 4 years' | "2 Years", "Total of 4 semesters"; no extension period printed on this page | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH for 2 years / 4 semesters; "extendable to 4 years" UNCLEAR (not on page) |
| 8 | Eligibility | `:670` 'Graduation with 50% marks from recognized university'; eligibilityPct 50 | "Bachelor's degree (any discipline) or equivalent" OR "Completed Company Secretary (CS)" from ICSI. No percentage printed | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal; CS route missing) |
| 9 | Exam mode | `:664` examMode 'Online' | "Flexible Online Exams"; "Flexible exam schedule based on personal preferences". Proctoring and from-home not stated | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH (online; proctored/from home not stated) |
| 10 | Specialisations | `:680-693` 12 specs: Finance, Marketing, HRM, Operations Management, Business Analytics, Digital Marketing, Data Science, Information Technology, International Business, Hospital and Healthcare Management, Logistics and Supply Chain Management, Banking and Financial Services | "12 career-focused specializations", single or dual. Spec page slugs in the page: finance, marketing, human-resource-management, operations-management, business-analytics, digital-marketing, data-science, information-technology, international-business, hospital-and-healthcare-management, logistics-and-supply-chain-management, banking-and-financial-services. Rendered names seen: "Banking & Financial Services", "Hospital & Healthcare Management", "Information Technology", "International Business" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH (12 of 12) |
| 11 | Dual specialisation | Tagline `:672` "DUAL specialization option ... at ₹40,400/sem" | "LPU Online offers both Single and Dual Specialization options" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MATCH |
| 12 | Learning model | Not in record | "LIVE + Recorded"; "LIVE lectures by top-tier faculty on weekends"; "8-10 hours/week" recommended | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | Intake | Not in record | "Application Deadline: 30th Nov '26"; "Batches start every 6 months" | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | UGC-DEB 2026-27 | `:663` approvals 'UGC DEB'; ugc true | Register: Lovely Professional University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION. An ODL row also exists (spelled "ADMINSTRATION") | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 15 | NAAC | `:661` 'A++' | LOVELY PROFESSIONAL UNIVERSITY: A++, cycle 1, CGPA 3.68, declared 12-08-2023 (xlsx row 301). Portal also prints "A++, with a score of 3.68" | NAAC xlsx as on 14-08-2025 (naac.gov.in) | 2026-11-28 | FOUND | MATCH |
| 16 | NIRF | `:658-660` nirf 31, nirfMgt 44, nirfEng 48; rankingBadge 'NIRF #44 (Management 2025)' | nirfindia.org returned HTTP 403 to the honest UA and to WebFetch | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 17 | International fee | Not in record | FAQ: African countries $505 per semester, other countries $1,850 per semester (with the 20% grant) | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | MISSING ON OUR SITE (optional) |

**Counts (first word of the verdict column):** MATCH 9 (rows 4 also note a gap) · DIFFERS 3 (rows 2, 6, 8) · MISSING ON OUR SITE 4 (rows 5, 12, 13, 17) · UNCLEAR 1 (rows 16)

## Notes

- Rs 1,61,600 is Rs 40,400 x 4. The portal never prints that product, so under the fee rule it should not be shown as a total. Show "Rs 40,400 per semester (list Rs 50,000)" and "Rs 1,46,240 lump sum (list Rs 2,00,000)".
- Both grant prices carry "valid until 30th Nov '26". They may change on 1 Dec 2026.
- Placement figures on the portal are individual testimonials ("6 LPA", "Upto 10 LPA"). `pd.avgSalary` '₹5L – ₹15L per annum' (`:697`) and topCompanies (`:698`) match nothing published on this page.

## Questions

- Do we keep "extendable to 4 years" in the duration? The MBA page does not print it.
- Should the hub show the Lumpsum price as the headline fee, given that it expires 30 Nov 2026?
