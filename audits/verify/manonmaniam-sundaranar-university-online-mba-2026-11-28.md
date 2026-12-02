# Verify: manonmaniam-sundaranar-university-online (MSU Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2313-2389` (MBA block from `:2337`) · **Live pages:** https://edifyedu.in/universities/manonmaniam-sundaranar-university-online and `/mba` (not re-fetched)
**Official sources:** https://www.msuonline.in/mba-listing.php (fee table, elective list) and https://www.msuonline.in/mba-fm.php (MBA (General) curriculum, eligibility, duration), both rendered today; https://www.msuniv.ac.in/msuniv_distance_education_home.php (main site, read with curl; robots.txt 404 = allow).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | msuniv.ac.in distance-education page links "ONLINE Programme" to https://www.msuonline.in/; portal footer "Copyright 2026 Of Manonmaniam Sundaranar University" | https://www.msuniv.ac.in/msuniv_distance_education_home.php | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee | pd.fees '₹80K – ₹80K' (`:2339`); feeMin 60000, feeMax 200000 (`:2326-2327`) | MBA (General) Online: 1st year "Total Fee 42,500.00" (application 50, registration 250, processing 200, special fee 2,000, tuition 40,000); 2nd year "Total Fee 40,000.00" (tuition 40,000). No programme total printed | https://www.msuonline.in/mba-listing.php | 2026-11-28 | FOUND | DIFFERS (Rs 80K matches no printed figure; publish the two year totals as printed, never their sum) |
| 3 | Exam and other fees | Not shown | Examination fee per subject 1,000; project 1,000; exam application 50; certificates (marks 4 x 100, completion 500, provisional 100, convocation 1,000) shown with "2,000.00" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:2328` emiFrom 2500 | No EMI on the page | same | 2026-11-28 | NOT FOUND | DIFFERS (placeholder) |
| 5 | Duration | `:2340` '2 Years' | "Duration Minimum- 2 years Maximum- 4 years"; four semesters | https://www.msuonline.in/mba-fm.php | 2026-11-28 | FOUND | MATCH (maximum 4 years MISSING ON OUR SITE) |
| 6 | Eligibility | `:2329` 'Graduation with 50% marks from recognized university' | "Minimum 50% marks in Graduation or Graduation less than 50 % with 2 year of minimum experience" | same | 2026-11-28 | FOUND | MATCH (the below-50% with 2 years' experience route MISSING ON OUR SITE) |
| 7 | Exam mode | `:2323` examMode 'Online' | "Examination Guidelines" and "Exam Portal" links only; mode not stated on the MBA pages | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 8 | Specialisations / electives | `:2338` 5: Financial Management, Entrepreneurship, Marketing Management, Human Resource Management, Production and Logistics Management | Degree is "MBA (General)" with semester 3 and 4 electives. Elective groups on the curriculum page: Entrepreneurship; Finance; Human Resource; Marketing; Production Management; Logistics Management; System. Listing page tiles: Supply Chain Management; Finance Management; Entrepreneurship; Marketing Management; Human Resource Management; Production Management; System | https://www.msuonline.in/mba-fm.php ; https://www.msuonline.in/mba-listing.php | 2026-11-28 | FOUND | DIFFERS (we merge Production and Logistics into one and omit System; and these are electives within MBA (General)) |
| 9 | Syllabus version | Not on record | "MBA SYLLABUS FOR JULY 2026 ONWARDS"; older curriculum applies to students enrolled before July 2026 | https://www.msuonline.in/mba-fm.php | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 10 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Manonmaniam Sundaranar University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION (GENERAL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:2320` 'A+' | MANONMANIAM SUNDARANAR UNIVERSITY: A+, cycle 4, CGPA 3.46, declared 20-06-2025 (xlsx row 365) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:2319` nirf 999 | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 13 | Portal tracking tag | n/a | Portal links carry "?source=ALAGAPPA" (another university's name) in their query strings | https://www.msuonline.in/ | 2026-11-28 | FOUND | UNCLEAR (vendor template; no effect on facts, noted for the record) |

**Counts (first word of the verdict column):** MATCH 4 (rows 5, 6 also note a gap) · DIFFERS 3 (rows 2, 4, 8) · MISSING ON OUR SITE 3 (rows 1, 3, 9) · UNCLEAR 3 (rows 7, 12, 13)

## Questions

- MSU prints a first-year total (Rs 42,500) and a second-year total (Rs 40,000) but no programme total. Show both year figures as printed, with no sum?
- Spec pages: the degree is MBA (General) with electives. Relabel our 5 spec pages as elective tracks, and add System?
