# Verify: nmims-online (NMIMS CDOE), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2391-2496` (feePlans `:2398-2429`, MBA block `:2460-2475`) · **Live pages:** https://edifyedu.in/universities/nmims-online and `/mba` (not re-fetched)
**Official sources:** https://online.nmims.edu/programs/hub/mba-online (rendered today), https://www.nmims.edu/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:2393` officialUrl https://online.nmims.edu | nmims.edu links "Distance & Online Education" and "Continuing Education" to https://online.nmims.edu/ | https://www.nmims.edu/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee, one-time | feePlans 'One-time payment' 196000 (`:2403`); feeMin 196000 | "Students also have the option to pay the full program fee of ₹196,000/-" | https://online.nmims.edu/programs/hub/mba-online | 2026-11-28 | FOUND | MATCH |
| 3 | Fee, annual | feePlans Annual instalment 105000 x 2, total 210000 (`:2404`) | "Option 1 Annual payment (in INR) MBA 1,05,000/-". No two-year total printed | same | 2026-11-28 | FOUND | DIFFERS (instalment matches; the Rs 2,10,000 total is derived and not printed) |
| 4 | Fee, semester | feePlans Semester instalment 55000 x 4, total 220000 (`:2405`); feeMax 220000 (`:2449`); pd.fees '₹1.96L–₹2.20L' (`:2471`) | "Option 2 Semester-wise fee payment (in INR) MBA 55,000/-". No total printed | same | 2026-11-28 | FOUND | DIFFERS (Rs 2,20,000 upper bound is derived; publish Rs 55,000 per semester and Rs 1,05,000 per year as printed) |
| 5 | Extras | extras: Admission processing 1200; Exam 800 per subject per attempt; Project 800 per attempt (`:2407-2411`) | "Admission Processing Fee of ₹1,200/-"; "Exam fee : ₹800/- per subject, per attempt"; "Project fee : ₹800/- per attempt" | same | 2026-11-28 | FOUND | MATCH |
| 6 | Initial amount | admissionPayments initial 10000 (`:2431`) | "An initial amount of ₹10,000/- from the program fee will be collected at the time of registration" | same | 2026-11-28 | FOUND | MATCH |
| 7 | EMI | `:2450` emiFrom 8167 | No EMI figure printed; "(Finance options available)" | same | 2026-11-28 | NOT FOUND | DIFFERS (8,167 has no source on the page) |
| 8 | Scholarship | Not in record | 20% discount on the programme fee for Armed, Paramilitary and other forces personnel and dependents | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 9 | Duration | `:2472` '2 Years (4-year max validity)' | "2 Years Duration", "4 Years Validity", "4 Semesters" | same | 2026-11-28 | FOUND | MATCH |
| 10 | Eligibility | `:2452` 'Graduation in any discipline with 50% marks (45% for SC/ST/OBC/PwD)' | Bachelor's (10+2+3) in any discipline or AIU-recognised equivalent "with minimum 50% marks at Graduation Level. (45% for SC/ST/OBC/PwD)"; work experience not required | same | 2026-11-28 | FOUND | MATCH |
| 11 | Exam mode | `:2445` examMode 'Online'; tagline `:2454` "slot-based online exams" | "Evaluation: IA + TEE". Exam mode (online, slot-based, proctored) is not stated on this page | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 12 | Specialisations | `:2461-2470` 7: Business Management, Financial Management, HRM, Information Technology Management, Marketing Management, Operations and Data Sciences Management, Business Analytics | "MBA (Marketing)", "MBA (Business Management)", "MBA (Finance)", "MBA (Human Resources)", "MBA (Operations and Data Sciences)", "MBA (Information Technology Management)", "MBA (Business Analytics)" | same | 2026-11-28 | FOUND | MATCH on the 7 tracks; names DIFFER slightly (portal: Marketing, Finance, Human Resources, Operations and Data Sciences, without "Management") |
| 13 | Admission dates | Not in record | Registration from 24 September 2026; no late fee to 14 February 2027; last date of admission 16 March 2027 | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | MBA (Working Executive) | feePlans 'wx' Year 1 2,50,000 + Year 2 2,00,000, total 450000; one-time 400000 (`:2414-2427`) | Not on this page (separate WX page, not read today). DEB register lists "MASTER OF BUSINESS ADMINISTRATION (WORKING EXECUTIVE)" online for 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND | UNCLEAR (the 4,50,000 row adds two years together; check the WX page prints that total) |
| 15 | UGC-DEB 2026-27 | `:2444` 'UGC DEB' | SVKM's Narsee Monjee Institute of Management Studies, 2026-27, July, Online(OL): MASTER OF BUSINESS ADMINISTRATION and MBA (WORKING EXECUTIVE) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 16 | NAAC | `:2442` 'A++' | SVKM'S NMIMS: A++, cycle 4, CGPA 3.67, declared 28-06-2025 (xlsx row 232) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 17 | NIRF | nirf 52, nirfMgt 24, nirfEng 55 (`:2439-2441`); rankingBadge 'NIRF #24 (Management 2025)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts (first word of the verdict column):** MATCH 9 (rows 12 also note a gap) · DIFFERS 3 (rows 3, 4, 7) · MISSING ON OUR SITE 2 (rows 8, 13) · UNCLEAR 3 (rows 11, 14, 17)

## Questions

- The fee rule says never add up parts into a total. Our annual (Rs 2,10,000) and semester (Rs 2,20,000) totals, and the feeMax/pd.fees upper bound, are products of the printed instalments. Replace them with the printed instalments only?
- Where does emiFrom 8,167 come from? No EMI is printed.
- "Slot-based online exams" in the tagline: is there an official NMIMS exam page that says this?
