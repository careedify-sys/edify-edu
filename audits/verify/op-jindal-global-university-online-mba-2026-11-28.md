# Verify: op-jindal-global-university-online (O.P. Jindal Global University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7700-7740` (MBA block `:7726-7735`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/op-jindal-global-university-online and https://edifyedu.in/universities/op-jindal-global-university-online/mba
**Official sources read today (robots allows all on both hosts):**
- https://jgu.edu.in/ (main site), https://jgu.edu.in/admissions?programme=online, https://jgu.edu.in/jgbs/admissions/online-mba (rendered with crawl4ai; the static HTML is thin), https://jgu.edu.in/rankings-and-recognitions
- https://jguonline.edu.in/ and https://jguonline.edu.in/program/mba-in-business-analytics
**Not fetched:** upgrad.com pages. JGU's "MBA in 7 Specializations (Online)" and "MBA in Business & Law (Online)" link out to upgrad.com for details, fees and applications. upGrad is a delivery partner, not a university domain, so it is outside the approved source list.
**Prior work:** `audits/verify/conflicts-scrape-2026-11-28.md` section 2 (duration).
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | jguonline.edu.in, linked from jgu.edu.in as "Online" under Admissions. JGU lists three online MBAs: "MBA in Business & Law (Online)", "MBA in Business Analytics (Online)", "MBA in 7 Specializations (Online)" | https://jgu.edu.in/ ; https://jgu.edu.in/admissions?programme=online | 2026-11-28 | FOUND | MISSING ON OUR SITE (`officialUrl: 'https://jguonline.edu.in'`) |
| 2 | Which MBA the record describes | `:7727` seven specs incl. Strategy & Leadership, AI for Business, Digital Finance; `:7728` ₹2,00,000; `:7729` 1 Year | The 7-specialisation MBA page on jgu.edu.in says it is "offered in partnership with upGrad" and sends every detail link to upgrad.com. JGU's own pages publish fee, duration and eligibility only for the MBA in Business Analytics | https://jgu.edu.in/jgbs/admissions/online-mba ; https://jguonline.edu.in/program/mba-in-business-analytics | 2026-11-28 | FOUND | UNCLEAR (the record mixes the upGrad 7-spec MBA with the Business Analytics MBA's fee) |
| 3 | Fee, MBA in Business Analytics | `:7728` fees '₹2,00,000'; `:7715-7716` feeMin = feeMax = 200000 | "Fees INR 2,00,000". Payment table: "Registration Amount INR 25,000" upon acceptance of offer letter; "Instalment 1 INR 75,000" before batch commencement; "Instalment 2 INR 1,00,000" by 15th May 27 | https://jguonline.edu.in/program/mba-in-business-analytics | 2026-11-28 | FOUND | MATCH for the Business Analytics MBA; UNCLEAR for the 7-spec MBA (fee only on upgrad.com) |
| 4 | Payment plan | Not shown | Registration ₹25,000, then ₹75,000 and ₹1,00,000 instalments (row 3) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:7717` emiFrom 8333 | "JODO EMI Facility For Course Fee"; no amount printed | same | 2026-11-28 | FOUND (no amount) | DIFFERS (site shows ₹8,333 a month, which the university does not print) |
| 6 | Duration | `:7729` '1 Year (12 Months)'; `highlightExtra` '1-Year MBA' | Business Analytics: "Duration 12 months"; FAQ: a one-year course divided into four terms; 72 credits | same | 2026-11-28 | FOUND | MATCH (Business Analytics MBA) |
| 7 | Batch | Not checked | "Batch Start January 2027"; "Applications Closing on 31st December 2026" | same | 2026-11-28 | FOUND | n/a (reference) |
| 8 | Eligibility | `:7718` 'Graduation with 50% marks from recognized university' | "Bachelor's degree in any discipline with minimum 50% aggregate score from a recognized university." Selection: review of documents and relevant work experience | same | 2026-11-28 | FOUND | MATCH |
| 9 | Exam mode | `:7712` examMode 'Online' | Not stated on the MBA page; footer links an "Examinations" page (not read) | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 10 | Specialisations | `:7727` Finance; Human Resource Management; Marketing; Strategy & Leadership; Supply Chain & Operations Management; AI for Business; Digital Finance | JGU's own pages name the programme "MBA in 7 Specializations (Online)" but do not list the seven names; the list is only on upgrad.com. The Business Analytics MBA has an optional "AI Specialization" certificate track in Term 4 | https://jgu.edu.in/jgbs/admissions/online-mba ; https://jguonline.edu.in/program/mba-in-business-analytics | 2026-11-28 | NOT FOUND (on a university domain) | UNCLEAR |
| 11 | UGC-DEB 2026-27, online | `:7711` approvals 'UGC Recognised' (no DEB claim) | No O.P. Jindal Global University row of any kind for 2025-26 or 2026-27. Last MBA row: 1963, 2021-22, "Online (Entitled)", "MASTER OF BUSINESS ADMINISTRATION-GENERAL". 2022-23 rows exist for BBA and MA Public Policy only | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND (2026-27) | UNCLEAR (site does not claim DEB; absence may reflect Institution of Eminence status, see Question 2) |
| 12 | Institution of Eminence | approvals 'Institution of Eminence (MoE)' | JGU states it is recognised as an Institution of Eminence under the UGC (Institutions of Eminence Deemed to be Universities) Regulations, 2017 | https://jgu.edu.in/rankings-and-recognitions | 2026-11-28 | FOUND | MATCH (university's statement; ugc.gov.in not checked) |
| 13 | AACSB | approvals 'AACSB (Business School)' | MBA page: "Our programme is accredited by AACSB" | https://jguonline.edu.in/program/mba-in-business-analytics | 2026-11-28 | FOUND | MATCH (university's statement; AACSB database not checked) |
| 14 | NAAC | `:7708` 'A'; approvals 'NAAC A' | O.P. Jindal Global University is not in the NAAC valid-accreditation list as on 14-08-2025. The only "Jindal" row is O.P. JINDAL UNIVERSITY, Raigarh, Chhattisgarh (U-0832, A, 30-05-2024), a different institution. JGU's rankings page read today does not mention NAAC | naac.gov.in xlsx as on 14-08-2025 ; https://jgu.edu.in/rankings-and-recognitions | 2026-11-28 | NOT FOUND | DIFFERS (site claims NAAC A with no matching regulator row) |
| 15 | NIRF | `:7707` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 10 · NOT FOUND 4 · BLOCKED 1. Compare: MATCH 5 (rows 3 for BA MBA, 6, 8, 12, 13) · DIFFERS 2 (rows 5, 14) · MISSING ON OUR SITE 2 (rows 1, 4) · UNCLEAR 5 (rows 2, 9, 10, 11 and the 7-spec half of row 3) · n/a 2.

## Notes

- The Business Analytics MBA core list (FAQ) includes Business Economics, Marketing Management, Financial Accounting, Design Thinking, Prescriptive Analytics, Artificial Intelligence and Machine Learning. Useful for a hub syllabus block if Rishi decides the record should describe this programme.
- `rankingBadge` (`:7738`) 'Institution of Eminence · AACSB' is consistent with JGU's own pages.

## Questions

1. The JGU record mixes two programmes: its seven specialisation names come from the upGrad-delivered "MBA in 7 Specializations (Online)", whose fee and list are published only on upgrad.com, while its ₹2,00,000 / 12-month facts match JGU's own "MBA in Business Analytics" page. Which programme should the JGU MBA hub describe? (https://jgu.edu.in/jgbs/admissions/online-mba ; https://jguonline.edu.in/program/mba-in-business-analytics)
2. JGU has no UGC-DEB register row after 2022-23 and is not on the NAAC valid list as on 14-08-2025, yet the site shows "NAAC A". Should the NAAC A claim come off until a regulator source is found? (https://deb.ugc.ac.in/Home/HEI_Prog_List ; naac.gov.in xlsx)
