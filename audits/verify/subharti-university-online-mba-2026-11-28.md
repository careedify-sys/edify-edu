# Verify: subharti-university-online (Swami Vivekanand Subharti University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7288-7324` · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/subharti-university-online and https://edifyedu.in/universities/subharti-university-online/mba
**Official sources read today:** https://subhartionline.in/ (home, online programme cards), https://subhartionline.in/fee-structure.php, https://subhartionline.in/mba-syllabus.php, https://subhartionline.in/document/mba/MBA%20EVALUATION%20SCHEME%20(OL)%202025-26.pdf, https://subhartionline.in/examination-schedule.php and its December 2026 1st-semester schedule PDF. robots.txt on subhartionline.in returns 404 (allow all). Main site https://subharti.org/ allows all agents.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (fetched today, 14,045 rows); NAAC valid-accreditation list as on 14-08-2025 (xlsx on naac.gov.in, Universities sheet); nirfindia.org returned HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` in the record | Online portal is subhartionline.in. The main site links to it twice: "SUBHARTI ONLINE LEARNING (OL PROGRAMS)" and "Subharti Online Learning". The main site also links subhartidde.com for the Centre for Distance and Online Education | https://subharti.org/ ; https://subhartionline.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (add `officialUrl: 'https://subhartionline.in'`) |
| 2 | Programme name | `:7312` 'MBA'; specs list implies single-track specialisations | "Master of Business Administration (General) Online" | https://subhartionline.in/ | 2026-11-28 | FOUND | DIFFERS (official name carries "(General)") |
| 3 | Fee, fee-structure page | `:7314` MBA fees '₹80K – ₹80K'; `:7301-7302` feeMin 60000 / feeMax 200000 | Table "FEE STRUCTURE SESSION 2025-26 OF ONLINE PROGRAMME": MBA, column "Semester Fee in Rupees" = 30000. "Other Fees": "Registration fee: Rs. 3000 (Non refundable & Non Transferable)"; "Examination Fee : Rs. 2000 per Semester." No programme total printed | https://subhartionline.in/fee-structure.php | 2026-11-28 | FOUND | DIFFERS (site prints ₹80K and a ₹60K-₹2L range; the university prints only a per-semester fee, no total) |
| 4 | Fee, home-page programme card | same as row 3 | MBA card: "INR 32000/-* Examination Fee Included", labelled "Fee Per Semester". The asterisk is not explained on the card | https://subhartionline.in/ | 2026-11-28 | FOUND | DIFFERS (and see Question 1: two per-semester figures on one portal) |
| 5 | Excluded / extra fees | Not shown | Registration Rs 3,000 one-time (non-refundable); exam Rs 2,000 per semester on the fee page; the home card says exam fee is included in Rs 32,000 | https://subhartionline.in/fee-structure.php ; https://subhartionline.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 6 | EMI | `:7303` emiFrom 2500 | No EMI plan or amount printed on the pages read | https://subhartionline.in/fee-structure.php | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 7 | Duration | `:7315` '2 Years' | Card: "Duration: 2 Years (4 Semesters)". Fee table column "Duration": "MAX 5 YEARS" | https://subhartionline.in/ ; https://subhartionline.in/fee-structure.php | 2026-11-28 | FOUND | MATCH (maximum 5 years could be added) |
| 8 | Eligibility | `:7304` 'Graduation with 50% marks from recognized university'; `:7305` eligibilityPct 50 | Card: "Graduation in any discipline from a recognized university". Fee table: "GRADUATION OR EQUIVALENT". No minimum percentage printed | https://subhartionline.in/ ; https://subhartionline.in/fee-structure.php | 2026-11-28 | FOUND | DIFFERS (no 50% rule is published) |
| 9 | Exam mode | `:7298` examMode 'Online' | Exam schedule PDF heads the papers "REGULAR/CARRY OVER EXAMINATIONS FOR ONLINE LEARNING PROGRAMS"; mode (proctored from home or centre) is not stated | https://subhartionline.in/document/schedule/1ST-SEMESTER-OL-THEORY-EXAM-SCHEDULE-DEC-2026.pdf | 2026-11-28 | NOT FOUND (mode not stated) | UNCLEAR |
| 10 | Specialisations | `:7313` ['Marketing Management', 'Financial Management', 'Human Resource Management'] | Fee table specialisation: "GENERAL (Combination of any 2 Subjects)". Evaluation scheme (effective 2025-26): "Discipline Specific Elective (Choose two disciplines)" from Marketing Management, Financial Management, Human Resource Management, Information Technology Management | https://subhartionline.in/fee-structure.php ; https://subhartionline.in/document/mba/MBA%20EVALUATION%20SCHEME%20(OL)%202025-26.pdf | 2026-11-28 | FOUND | DIFFERS (missing Information Technology Management; the model is two electives inside an MBA (General), not a single specialisation) |
| 11 | UGC-DEB 2026-27, online | `:7297` approvals 'UGC DEB' | Register row 11558: 2026-27, July, Online(OL), Swami Vivekanand Subharti University, Private University, Uttar Pradesh, "MASTER OF BUSINESS ADMINISTRATION - (GENERAL)", PG. Also 2025-26 Online row 1807. ODL MBA rows also exist (11936 for 2026-27) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:7295` 'A'; approvals 'NAAC A' | SWAMI VIVEKANAND SUBHARTI UNIVERSITY, U-0543, cycle 2, CGPA 3.22, grade A, declared 10-08-2022 | naac.gov.in xlsx, valid accreditation as on 14-08-2025, Universities sheet Sl 465 | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:7294` nirf 999 (no rank shown) | nirfindia.org returned HTTP 403 to curl and WebFetch; not retried by any other route | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 10 · NOT FOUND 2 · BLOCKED 1. Compare: MATCH 3 · DIFFERS 6 · MISSING ON OUR SITE 2 · UNCLEAR 1 · n/a 1.

## Notes

- The evaluation-scheme PDF calls the unit "Centre for Distance & Online Education". Total credits 110.
- The portal also links an "Approval for OL Program" PDF (https://subhartionline.in/document/UGC_20250911172456_1.pdf). Not read today.

## Questions

1. Subharti's portal prints two MBA per-semester figures: Rs 30,000 "Semester Fee" plus Rs 2,000 exam a semester on the fee page (2025-26 table), and "INR 32000/-* Examination Fee Included" on the home card. Which label should the site carry, and should the 2025-26 table be used for the 2026-27 intake? (https://subhartionline.in/fee-structure.php ; https://subhartionline.in/)
2. Neither page prints a programme total. Under the house rule, the site cannot add up four semesters. Should the hub show the per-semester figure only?
