# Verify: hindustan-institute-technology-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3217-3269` (MBA block `:3244-3253`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry exists for this record. **Hub:** https://edifyedu.in/universities/hindustan-institute-technology-online/mba (not fetched today; comparison is against `lib/data.ts`).
**Official sources read:** https://code.hindustanuniv.ac.in/mba/ (HTTP, robots allows both UniversalScraper and ClaudeBot) and the CODE brochure PDF https://code.hindustanuniv.ac.in/pdf/centre-for-open-and-digital-education-brochure.pdf (undated).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (fetched today, 14,036 rows). NAAC valid-accreditation xlsx "as on 14-08-2025" (re-downloaded today from naac.gov.in). nirfindia.org returns HTTP 403 on robots.txt, so NIRF is BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | Online MBA lives at code.hindustanuniv.ac.in/mba/. The main site hindustanuniv.ac.in links "Centre for Open and Digital Education(CODE)" to https://code.hindustanuniv.ac.in/ | https://code.hindustanuniv.ac.in/mba/ ; https://hindustanuniv.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (add `officialUrl: 'https://code.hindustanuniv.ac.in/mba/'`) |
| 2 | Mode | `examMode: 'Online'`, approvals 'UGC DEB' | "Entitled by AICTE and offered through OL mode" | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | FOUND | MATCH |
| 3 | Fee (total and plans) | `:3246` fees '₹120K – ₹120K' | Three official figures disagree. (a) Fee table "Course Fee": "MBA BY OL" I Year Rs 66,000, II Year Rs 66,000; semester plan Rs 33,000 for each of I-IV Sem. The table prints no total. (b) FAQ on the same page: national students "the total fee costs ₹120,000/-", semester-wise "₹30,000 x 4", year-wise "₹60,000 x 2". (c) Brochure PDF: "MBA by ODL /OL 60,000 54,000"; semesters 30,000 / 30,000 / 27,000 / 27,000. Nothing struck through | https://code.hindustanuniv.ac.in/mba/ ; brochure PDF above | 2026-11-28 | UNCLEAR | UNCLEAR (site matches only the FAQ total; the fee table disagrees) |
| 4 | Fee components / exclusions | Not shown | Application fee "INR Rs.1000 + applicable bank charges". "Examination fees of INR Rs.3000/-will be charged annually" (separate from course fee). Brochure: application fee 1102/- including bank charges | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:3234` emiFrom 2500 | No EMI plan or amount printed on the MBA page | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 6 | Duration | `:3247` '2 Years' | "Duration of MBA is 2 years"; registration valid for 4 academic years | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:3235` 'Graduation with 50% marks from recognized university' | Bachelor's of any discipline, "minimum of 50% aggregate"; reserved category "reduced to 45% aggregate" | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | FOUND | MATCH (45% relaxation not shown on site) |
| 8 | Exam mode | `:3229` examMode 'Online' | MBA page and brochure do not state the exam mode or location | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | NOT FOUND | n/a (not verifiable today) |
| 9 | Specialisations | `:3245` specs ['Finance'] | The page conflicts with itself. Program Structure "Electives offered": Finance, Marketing & Human Resource Management, Tourism Management, Aviation Management, Hospital Management, Logistics & Supply Chain Management, Sports Management, Operations Management. Curriculum tab: Finance, Marketing, Human Resource Management (HRM), Hospital Management, Logistics and Supply Chain Management, Operations Management. Descriptive cards also name General Management, FinTech, Project Management, Information and Technology Management, Healthcare Management, Digital Marketing and e-Commerce, Analytics and Data Science, Sports Management | https://code.hindustanuniv.ac.in/mba/ | 2026-11-28 | FOUND | DIFFERS (site lists one track; portal lists 6 to 16 depending on section) |
| 10 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July (listed 3 times). 2025-26: "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", Online(OL). Institution: "Hindustan Institute of Technology and Science", Deemed University | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:3226` naac 'A+' | Row 394: HINDUSTAN INSTITUTE OF TECHNOLOGY AND SCIENCE, cycle 2, CGPA 3.48, A+, declared 06-10-2023 | NAAC xlsx https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:3223-3225` nirf 999, nirfMgt 999, nirfEng 75 | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/EngineeringRanking.html | 2026-11-28 | BLOCKED | n/a (nirfEng 75 unverified today) |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 2 · UNCLEAR 1 · not verifiable 2

## Notes

- The fee table and the FAQ sit on the same page and give different annual figures (66,000 vs 60,000). The brochure gives a third split (60,000 then 54,000). Do not publish a total until the university confirms which one applies to the 2026-27 intake.
- The page also offers "Scholarships and concessions" to Armed Forces, Police and front-line health workers, with no amount.

## Questions

1. Which Hindustan CODE MBA fee is current: Rs 66,000 a year (Rs 33,000 a semester, fee table), Rs 1,20,000 total (FAQ), or Rs 60,000 + Rs 54,000 (brochure)? Page: https://code.hindustanuniv.ac.in/mba/
2. Which specialisation list should the hub carry? The same page gives three different lists.
