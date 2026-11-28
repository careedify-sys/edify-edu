# Verify: arka-jain-university-online (ARKA JAIN University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7326-7364` · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/arka-jain-university-online and https://edifyedu.in/universities/arka-jain-university-online/mba
**Official sources read today:** https://www.arkajainuniversity.ac.in/ (main site; robots.txt 404), https://onlineaju.ac.in/ (robots allows all), https://onlineaju.ac.in/mba/, https://onlineaju.ac.in/mba-dual-specialization/, https://onlineaju.ac.in/examination/ and two exam notices linked from it (both scanned images, no text layer).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC valid-accreditation list as on 14-08-2025 (xlsx on naac.gov.in); nirfindia.org returned HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl`. `:7327` name 'ARKA JAIN University – JGI Online (arkajain.edu.in) Online' | Portal is onlineaju.ac.in, linked from the main site as "ARKA JAIN ONLINE". Contact email on the portal is at ajucde.ac.in. arkajain.edu.in was not seen on either official page | https://www.arkajainuniversity.ac.in/ ; https://onlineaju.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (`officialUrl: 'https://onlineaju.ac.in'`); name DIFFERS (drop "JGI Online (arkajain.edu.in)") |
| 2 | Fee, single-specialisation MBA | `:7352` fees '₹1.08L'; `:7339-7340` feeMin = feeMax = 108500 | "Affordable Online MBA Program Fees & Structure": One-time Registration Fee ₹2,500; Semester Fee ₹25,000; Examination fees ₹3,000 "Paid Yearly"; Yearly Fee ₹50,000; "Total Program ₹1,00,000" "Paid Total" | https://onlineaju.ac.in/mba/ | 2026-11-28 | FOUND | DIFFERS (university's own total is ₹1,00,000; the site's ₹1,08,500 is not printed anywhere and appears to add registration and exam fees, which the house rule forbids) |
| 3 | Fee, dual-specialisation MBA | Not on the site | One-time Registration Fee ₹2,500; Semester Fee ₹29,125; Examination fees ₹3,000 "Paid Yearly"; Yearly Fee ₹58,250; "Total Program ₹1,16,500" | https://onlineaju.ac.in/mba-dual-specialization/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Excluded fees | Not shown | Registration ₹2,500 one-time (paid with the application form) and exam ₹3,000 a year are listed as separate rows next to the ₹1,00,000 total | https://onlineaju.ac.in/mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:7341` emiFrom 4521 | No EMI plan or amount printed on the MBA pages | https://onlineaju.ac.in/mba/ | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 6 | Duration | `:7353` '2 Yrs' | "The total duration of the program is 2 years, which consists of 4 semesters" | https://onlineaju.ac.in/mba/ | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:7342` 'Graduation with 50% marks from recognized university' | Bachelor degree of minimum 3 years, at least 50% marks ("45% Marks in case of candidates belonging to reserved category"); final-semester students may apply. The FAQ on the same page instead says SC/ST get a 5% relaxation | https://onlineaju.ac.in/mba/ | 2026-11-28 | FOUND | MATCH on 50% (3-year degree, relaxation and final-semester clause could be added; see Question 2) |
| 8 | Exam mode | `:7336` examMode 'Online' | Home page: "Examinations scheduled in the evening". The exam page lists notices for "MBA OL" internal and end-semester exams; mode (proctored from home or centre) is not stated in any text read. The linked notices are image scans | https://onlineaju.ac.in/ ; https://onlineaju.ac.in/examination/ | 2026-11-28 | NOT FOUND (mode not stated) | UNCLEAR |
| 9 | Specialisations | `:7351` ['Marketing', 'Finance', 'Human Resource Management'] | "Master of Business Administration with specialization in": Finance; Marketing; Human Resource Management; Data Analytics & AI; Operations & Supply Chain Management; Project Management; Healthcare Management. A separate "MBA (DUAL)" programme also exists | https://onlineaju.ac.in/mba/ ; https://onlineaju.ac.in/mba-dual-specialization/ | 2026-11-28 | FOUND | DIFFERS (site lists 3 of 7; missing Data Analytics & AI, Operations & Supply Chain Management, Project Management, Healthcare Management, and the dual MBA) |
| 10 | Live classes | Not checked on site | "Live Interactive Sessions", "Classes conducted on Saturdays and Sundays" | https://onlineaju.ac.in/ | 2026-11-28 | FOUND | n/a (reference for the hub) |
| 11 | UGC-DEB 2026-27, online | `:7335` approvals 'UGC DEB' | Register rows 11517 ("MASTER OF BUSINESS ADMINISTRATION (GENERAL)") and 12365 ("MASTER OF BUSINESS ADMINISTRATION"), both 2026-27, July, Online(OL), ARKA Jain University, Private University, Jharkhand. ODL row 13003 also exists | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:7333` 'A'; approvals 'NAAC A' | ARKA JAIN UNIVERSITY, U-0920, cycle 1, CGPA 3.15, grade A, declared 22-02-2024 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 152 | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:7332` nirf 999 (no rank shown) | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 10 · NOT FOUND 2 · BLOCKED 1. Compare: MATCH 4 · DIFFERS 4 (rows 1 name, 2, 5, 9) · MISSING ON OUR SITE 3 (rows 1 URL, 3, 4) · UNCLEAR 1 · n/a 2.

## Notes

- `approvals` carries 'WES Recognised' (`:7335`). Not checked today (outside the MBA field list).
- Tagline (`:7344`) claims "First NAAC A-Grade State Private University in Bihar AND Jharkhand". Not checked today.

## Questions

1. The site's MBA fee ₹1,08,500 (`lib/data.ts:7339-7340`, `:7352`) is not printed by ARKA JAIN. The portal's own total is ₹1,00,000 for the single-specialisation MBA and ₹1,16,500 for the dual MBA, with registration ₹2,500 and exam ₹3,000 a year listed separately. Should the hub carry ₹1,00,000 as the total with the two extras as separate lines? (https://onlineaju.ac.in/mba/)
2. Reserved-category relaxation is printed two ways on the same page: "45% Marks" for reserved categories in the Eligibility block, and "5% relaxation" for SC/ST in the FAQ. Which should the site use? (https://onlineaju.ac.in/mba/)
