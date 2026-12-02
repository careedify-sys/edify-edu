# Verify: uttaranchal-university-online (Uttaranchal University Online (MAJOR: do not change fees, list differences only)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02) · **MAJOR university: DO NOT CHANGE fees, list differences only**
**Site record:** `lib/data.ts:4798-4932` (`programFees.bca` `:4815`; BCA block `:4904-4916`); `data/university-profiles/uttaranchal-university-online.json:308`. **Hub:** https://edifyedu.in/universities/uttaranchal-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://www.onlineuu.in/bca.php and https://www.onlineuu.in/faqs.php (static HTML).
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | BCA page on onlineuu.in ("Official website of Uttaranchal University's Online Degree Program") | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | `:4800` officialUrl https://onlineuu.in | MATCH |
| 2 | Fee (total) | "Total Program Fee: INR 1,20,000 INR 1,08,000" (before / after Early Bird scholarship) | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | `:4909` "₹1,08,000–₹1,20,000"; `:4815` bca {fee 108000, feeMax 120000} | MATCH (DO NOT CHANGE: major university) |
| 3 | Fee (other plans) | One Time Fee INR 1,14,000 / INR 1,02,000 (scholarship plus 6,000 additional concession); Annual INR 38,000 / 34,000; Semester INR 20,000 / 18,000. Fees include exam fee Rs 2,500 per semester | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Code comment `:4809` has 1,02,000 one-time; not shown on the hub | MISSING ON OUR SITE (list only) |
| 4 | EMI | "No-Cost EMI: Starting at INR 2,417" | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Top-level `:4860` emiFrom 3733 (MBA); hub prints no BCA EMI | MISSING ON OUR SITE (list only) |
| 5 | Duration | "Duration 3 Years Total of 6 semesters" | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | `:4910` "3 Yrs" | MATCH |
| 6 | Eligibility | "10+2 Pass candidates from a recognised board". No percentage | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Hub: none (top-level `:4861` is the MBA rule); profile `:308` matches | MISSING ON OUR SITE (hub); MATCH (profile) |
| 7 | Credits | 120 credits; 20 per semester | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Specialisations | None | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | `:4905` specs ["General"] | MATCH |
| 9 | Curriculum | Sem 1-6 course list with codes OBCA-111 to OBCA-364 (see JSON); Project-I (Sem 5), Project-II (Sem 6) | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Learning method | Live + recorded model; 60+ live sessions, 120+ TA sessions, 30+ case studies and projects; LMS and e-library; dedicated mentor | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 11 | Exam mode | FAQ: "Examination will be conducted through online proctored mode"; mock test offered | https://www.onlineuu.in/faqs.php | 2026-12-02 | FOUND | `:4853` examMode "Online" | MATCH |
| 12 | Career support | Job assistance ("complete placement assistance"); career assistance and exclusive virtual job fairs | https://www.onlineuu.in/bca.php | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 13 | Employers named | Recruiter logos only; no employer named in text | https://www.onlineuu.in/bca.php | 2026-12-02 | NOT FOUND | `:4913` topCompanies Amazon, Accenture, Infosys, TCS, Cognizant, Capgemini, Wipro, ICICI Bank, Citibank, Reliance Retail | DIFFERS (no text source) |
| 14 | UGC-DEB 2026-27 | Row 11368: 2026-27, July, Online(OL), Uttaranchal University, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 7367 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 1 · MATCH 6 · MISSING 7

## Notes
- Major university: no fee change is proposed. The printed figures match our range.
- The page also shows a stale banner "Last date of application : 31st March 2025" next to "Admissions Open for January 2027 Session".
- The scholarship is marketed as a percentage; only the rupee figures are recorded here.

## Questions
- None.
