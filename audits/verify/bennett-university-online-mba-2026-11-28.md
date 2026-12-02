# Verify: bennett-university-online (Bennett University, Greater Noida), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:10391-10439` (MBA block `:10416-10425`) · **Pages affected:** https://edifyedu.in/universities/bennett-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://www.bennettonline.com (linked from https://www.bennett.edu.in; robots disallows only /wp-admin/). Page read: `/program/mba/` (fees, eligibility, structure, specialisations).
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | "Online MBA", 2 Years, 100% Online + Live Sessions, UGC Entitled | https://www.bennettonline.com/program/mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | bennett.edu.in links bennettonline.com and each MBA specialisation page | https://www.bennett.edu.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:10405-10407` 0; `:10418` 'Not published' | Semester Fees ₹52,500 / Semester (4); Annual Fees ₹1,05,000 / Year (2); Programme Fees ₹210,000 | https://www.bennettonline.com/program/mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Other charges | Not shown | Application Fee (Non-Refundable) ₹1,500. ₹5,000 collected at registration "as part of the total programme fee". Examination Fee ₹800 per attempt per course. Possible extra payments: arrear fees, re-registration, gateway charges, taxes | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:10407` emiFrom 0 | "No Cost EMI Option Available"; "EMI Starting ₹8,334 per month" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 6 | Scholarships | Not shown | Scholarships for defence personnel, Bennett alumni and Divyangjan learners, given as tuition waivers (stated as percentages; not recorded under the rupees-only rule) | same | 2026-11-28 | FOUND | n/a |
| 7 | Duration | `:10419` '2 Years' | 2 Years; 4 semesters; programme completion validity 4 years | same | 2026-11-28 | FOUND | MATCH |
| 8 | Eligibility | `:10408` "Graduation in any discipline for the MBA..."; `:10409` eligibilityPct 0 | Graduate with minimum 50% | same | 2026-11-28 | FOUND | DIFFERS |
| 9 | Exam mode | `:10402` 'Online' | Not stated on the MBA page | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 10 | Specialisations | `:10417` ['General'] | Sales and Marketing; Finance; Logistics & Supply Chain Management; Human Resource Management; Media Management; Business Analytics | same | 2026-11-28 | FOUND | DIFFERS |
| 11 | UGC-DEB online MBA, 2026-27 | `:10400` 'UGC DEB' | "Bennett University", Private University, Uttar Pradesh: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC grade | `:10398` naac '' | Row r469 "BENNETT UNIVERSITY": A+, cycle 1, CGPA 3.48, declared 23-01-2025 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | City | `:10394` city '' | TechZone II, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh | NAAC r469 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | NIRF | `:10397` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 6 · MATCH 2 · UNCLEAR 2

## Notes

- The page states the fee structure "is subject to change at the discretion of the University".

## Questions

1. Publish Bennett's "EMI Starting ₹8,334 per month" as printed? It is the university's own figure, not derived by us.
