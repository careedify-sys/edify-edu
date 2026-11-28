# Verify: bharati-vidyapeeth-university-online (BVDU School of Online Education), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5130-5233` (`officialUrl`, `feeBreakdown.mba`, `feePlans.mba` present; source "Rishi, confirmed 2026-11-13")
**Official sources read today:** https://bharatividyapeethonline.com/courses/mba/ (robots allow) and https://www.bvuniversity.edu.in/ (links to https://bharatividyapeethonline.com/).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University, Management and Management 101-125 pages (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | bharatividyapeethonline.com; bvuniversity.edu.in links to it | https://www.bvuniversity.edu.in/ | 2026-11-28 | FOUND | `:5134` officialUrl 'https://bharatividyapeethonline.com' | MATCH |
| 2 | Programme fee and label | "Program Fees (Tuition + Exam fees)" "₹ 1,76,000". Header: "Price ₹176,000.00". Summary row: "Fees INR 1,76,000" | https://bharatividyapeethonline.com/courses/mba/ | 2026-11-28 | FOUND | `:5182` MBA.fees '₹1,78,000'; `:5138` feeBreakdown list 178000 labelled 'total'; `:5137` programFees feeMax 178000 | DIFFERS (BVDU prints ₹1,76,000; ₹1,78,000 is ₹1,76,000 plus the two ₹1,000 fees added by us, confirmed by Rishi 13 Nov) |
| 3 | Registration and admission | "*Registration fees ₹ 1,000"; "*Admission fees ₹ 1,000"; "* Non-refundable fee" | same | 2026-11-28 | FOUND | `:5139` feePlans extras 'Registration and admission (included in the totals above)' 2000 | MATCH (amounts); see row 2 for the label |
| 4 | One-time payment plan | Not on the MBA page text today. The only fee image on the page is headed for the January 2021 batch (see `audits/verify/conflicts-scrape-2026-11-28.md` row 4) | same | 2026-11-28 | NOT FOUND | feePlans row 'One-time payment (₹1,66,000 + ₹2,000)' total 168000; programFees fee 168000 | UNCLEAR (source is Rishi, not the page) |
| 5 | Backlog exam fee | "Backlog Exam Fee Rs.400/-per subject will be charged separately" | same | 2026-11-28 | FOUND | Only in a code comment; not in `feePlans` | MISSING ON OUR SITE |
| 6 | EMI | No EMI figure printed | same | 2026-11-28 | NOT FOUND | `:5165` emiFrom 5375 | DIFFERS |
| 7 | Duration | "24 months", "4 Semesters"; complete "within four academic years" | same | 2026-11-28 | FOUND | `:5183` '2 Yrs' | MATCH |
| 8 | Eligibility | "Graduate (10+2+3) from any recognized university"; "at least 50% (45% for SC/ST)" | same | 2026-11-28 | FOUND | `:5166` 50% | MATCH |
| 9 | Exam mode | "Held at the end of each semester"; internal 30%, final 70%. Mode (online, centre) not stated on the MBA page | same | 2026-11-28 | NOT FOUND (mode) | `:5160` examMode 'Online' | UNCLEAR |
| 10 | Specialisations | 14 listed: Marketing, Financial, Human Resource, International Business, Production and Operations, Information Technology, Agribusiness, Retail, Project, Business Analytics, Event, Hospitality, Sports, Infrastructure Management | same | 2026-11-28 | FOUND | `:5175` 14 specs, same set | MATCH |
| 11 | UGC-DEB 2026-27 | Row 11697: 2026-27, July, Online(OL), Bharati Vidyapeeth (Deemed to be University), MASTER OF BUSINESS ADMINISTRATION. Also ODL row 11744 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | BHARATI VIDYAPEETH (DEEMED TO BE UNIVERSITY), PUNE (U-0292), cycle 4, CGPA 3.6, A++, declared 08-11-2024 | NAAC xlsx Sl 225 | 2026-11-28 | FOUND | `:5157` 'A++' | MATCH |
| 13 | NIRF | University 2025: IR-O-I-1361 Bharati Vidyapeeth, score 51.37, rank 59 (category University). Not in Management 2025 as the university | NIRF 2025 University page | 2026-11-28 | FOUND | `:5156` nirf 59; badge 'NIRF #59 (University 2025)' | MATCH |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 1 · UNCLEAR 2 · MATCH 8

## Notes
- "Number of batches in a year: 2 Batch (January – June)" as printed.
- NIRF Management 101-125 band lists "Bharati Vidyapeeth's Institute of Management and Entrepreneurship Development", a separate institute. It must not be shown as the university's rank.

## Questions
- BVDU prints the MBA programme fee as ₹1,76,000 (tuition and exam) with ₹1,000 registration and ₹1,000 admission listed separately. Our site prints ₹1,78,000 as the "total", which BVDU does not print. Keep Rishi's 13 Nov figure, or show ₹1,76,000 plus the two fees as separate lines? https://bharatividyapeethonline.com/courses/mba/
- The ₹1,66,000 one-time-payment figure is not on the MBA page today. Is there a current official source for it?
