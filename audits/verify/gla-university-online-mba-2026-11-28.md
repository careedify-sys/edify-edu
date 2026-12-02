# Verify: gla-university-online (GLA University, Mathura, GLA Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 17 of 19)
**Site record:** `lib/data.ts:7128-7209` (programFees `:7129` has no mba key; programDetails.MBA at `:7155`). No `officialUrl`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/gla-university-online and https://edifyedu.in/universities/gla-university-online/mba
**Official sources:** https://glaonline.com/program/online-mba and https://glaonline.com/faq (glaonline.com is linked from https://www.gla.ac.in/). robots.txt allows.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | glaonline.com, linked from gla.ac.in | https://www.gla.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee (total) | `:7157` '₹1.76L – ₹2.2L'; `:7144-7145` feeMin 140000 / feeMax 220000 | "Total Program Fee" block: Registration Fee (One-Time) ₹500; Alumni Fee (One-Time) ₹1,800; Tuition Fee** ₹97,000; Exam Fee ₹6,000. ** "A benefit of ₹4000 on total program fee". No single grand total printed | https://glaonline.com/program/online-mba | 2026-11-28 | FOUND | DIFFERS (our range matches nothing published; tuition is ₹97,000 for the programme) |
| 3 | Fee plans | None | Semester: registration ₹500, alumni ₹1,800 (one-time), tuition ₹24,250, exam ₹1,500 a semester. Annual: tuition* ₹48,500, exam ₹3,000 a year; * "A benefit of ₹2000 on annual fee" (first year only). Header: "Per Semester Fee: ₹24,250" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:7146` emiFrom 5833 | "NO-COST EMI AVAILABLE"; no amount printed | same | 2026-11-28 | FOUND | DIFFERS (no EMI amount is published) |
| 5 | Duration | `:7158` '2 Years' | "Duration: 24 Months"; four semesters | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:7147` 'Graduation with 50% marks from recognized university' | FAQ: a bachelor's degree from a recognised university (any discipline). No percentage in the text read | same | 2026-11-28 | FOUND | DIFFERS (no 50% figure; the page's Eligibility Criteria tab was not read separately) |
| 7 | Exam mode | `:7141` 'Online' | "All end-semester examinations are conducted online through a secure, AI-proctored examination platform." | https://glaonline.com/faq | 2026-11-28 | FOUND | MATCH ("from home" not stated) |
| 8 | Specialisations | `:7156` 16 tracks: Finance & Accounting, Marketing & Sales, Human Resource Management, Operations Management, IT & Systems, Logistics & SCM, Banking & Insurance, Entrepreneurship, Retail Management, Project Management, Advertising & Brand Management, Aviation Management, Oil & Gas Management, Media Management, Healthcare Management, General Management | 8: Banking and Financial Services, Business Analytics, Operations Management, Supply Chain Management, Finance Management, Human Resource Management, Information Technology Management, Marketing Management | https://glaonline.com/program/online-mba | 2026-11-28 | FOUND | DIFFERS (10 of our 16 are not offered; Business Analytics is missing) |
| 9 | UGC-DEB 2026-27 | `:7140` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION, Online(OL), "G.L.A. University". Online every year since 2021-22 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:7138` 'A+' | GLA UNIVERSITY, MATHURA: A+, cycle 2, CGPA 3.46, declared 24-01-2023 (r477) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:7136-7137` nirf 999, nirfMgt 999 (none claimed) | Portal: "Ranked by NIRF" with no category. nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (no claim) |

**Counts:** MATCH 4 · DIFFERS 4 · MISSING ON OUR SITE 2 · NOT CHECKED 1

## Notes

- The page header runs an "Alumni Offer" with a marketed percentage. Not recorded.
- Each specialisation has its own page under `/program/online-mba/online-mba-<spec>`; their fees were not compared today.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. GLA prints components (₹500 + ₹1,800 + ₹97,000 + ₹6,000) and a ₹4,000 "benefit" but no grand total. House rule forbids adding them up. Should the hub show the component table only?
2. Ten of our sixteen MBA tracks are not on glaonline.com. Do the spec pages for those ten (for example Aviation, Oil & Gas, Media) need noindexing or redirects?
