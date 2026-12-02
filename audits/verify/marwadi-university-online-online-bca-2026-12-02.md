# Verify: marwadi-university-online (Marwadi University Online), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:3774-3893` (BCA block `:3858-3867`; `programFees` `:3781` has no bca); `data/university-profiles/marwadi-university-online.json:266`. **Hub:** https://edifyedu.in/universities/marwadi-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ (static HTML); BCA brochure https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA page on marwadiuniversity.online | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ | 2026-12-02 | FOUND | `:3779` officialUrl; profile pageUrl same page | MATCH |
| 2 | Fee | Indian students: "Semester Wise INR 15,000"; "One Time Program Fees INR 79,000". SAARC: 17,000 per semester / 91,000 one time. International: USD 500 per semester | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ | 2026-12-02 | FOUND | `:3860` fees "₹79,000" | MATCH (one-time figure); the semester-wise plan is not shown |
| 3 | Exam fee | Brochure: exam fee 2,500 (India) / 3,000 (SAARC) in the per-semester column; note "One Time Program Fees includes Examination Fees"; exam fee non-refundable | https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Duration | "3 Years (6 Semesters)" | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ | 2026-12-02 | FOUND | `:3861` "3 Years" | MATCH |
| 5 | Eligibility | Passed 12th Standard (10+2 pattern) from a recognised board. No percentage, no subject rule | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ ; https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | Hub: none (no BCA eligibility field); profile `:266` matches | MISSING ON OUR SITE (hub); MATCH (profile) |
| 6 | Specialisations | None. Sem 5 and 6 carry elective pairs (Data Visualization or ASP .NET; Machine Learning or Computer Graphics; Cloud Computing Fundamentals or Cyber Security Fundamentals) | https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | `:3859` specs ["Computer Applications"] | MATCH (general programme; our label is generic) |
| 7 | Credits | Brochure: Sem 1 20, Sem 2 20, Sem 3 21, Sem 4 18, Sem 5 22, Sem 6 20. No programme total printed | https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Internship / project | Summer Internship Project-1 (Sem 3) and -2 (Sem 5); Mini Project-4 Python (Sem 5); Mini Project-5 PHP (Sem 6) | https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | `:3865` internshipType "Industry project and virtual internship" | DIFFERS (generic wording) |
| 9 | Learning method | Page: 100% online; "Lifetime Access to Content"; study at your own pace; course material via LMS. Brochure: virtual classrooms (in a section that wrongly says "BBA") | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ ; https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Exam mode | Program structure: "Assessments Internal Assignments + Online Exams" | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ | 2026-12-02 | FOUND | `:3808` examMode "Online" | MATCH |
| 11 | Career support | Brochure "Placement Support": upskilling and certification, employability skill assessment, industry interaction, access to the university placement portal, placement drives and job fairs | https://marwadiuniversity.online/wp-content/uploads/2026/07/BCA-Brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 12 | Employers named | Recruiter section is logos only; no employer named in text | https://marwadiuniversity.online/bachelor-of-computer-application-online-bca-fees/ | 2026-12-02 | NOT FOUND | `:3864` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no text source) |
| 13 | UGC-DEB 2026-27 | Row 11475: 2026-27, July, Online(OL), Marwadi University, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 2818 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 2 · MATCH 6 · MISSING 5

## Notes
- The web course-outline tabs list SEM 7 and SEM 8 but both tabs are empty. Sem 4 on the web omits "Computer Networks", which the brochure lists.
- The brochure "Key Features" block describes a BBA (CA, CS, CMA, ACCA, Company Law); it is template text and was not used.

## Questions
- None.
