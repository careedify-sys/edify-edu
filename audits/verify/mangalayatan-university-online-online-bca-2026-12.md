# Verify: mangalayatan-university-online (Mangalayatan University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · not MAJOR
**Site record:** `lib/data.ts:1389-1518` (BCA block `:1474-1483`); `data/university-profiles/mangalayatan-university-online.json:242` programmes.BCA
**Official sources read today:** https://www.muonline.ac.in/courses/bca (Obscura `--obey-robots`); MU Online general brochure https://www.muonline.ac.in/Documents/MU%20Online%20Brochure.pdf; https://www.muonline.ac.in/academic-faq.php. The BCA brochure link on the page (/brochures/BCA (2026-27).pdf) returns 404.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked. Context: Mangalayatan appears in a Dec-2024 MoE complaint list; facts recorded only.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | BCA course page on muonline.ac.in | https://www.muonline.ac.in/courses/bca | 2026-12-02 | FOUND | `:1395` officialUrl; profile `:242` pageUrl same | MATCH |
| 2 | Fee | "Total Fee: ₹70,000 (all inclusive)". Course fee ₹10,000 per semester; exam fee ₹1,500 per semester; full-year fee ₹23,000; one-time registration ₹1,000 | same | 2026-12-02 | FOUND | `:1476` '₹70K – ₹103K' | DIFFERS: FIX to ₹70,000 (all inclusive) |
| 3 | Duration | 3 Years (6 semesters); maximum not stated | same | 2026-12-02 | FOUND | `:1477` '3 Yrs' | MATCH |
| 4 | Eligibility | "Applicants must have completed their 10+2 from a recognized board". No % or maths requirement | same | 2026-12-02 | FOUND | `:1429` '10+2 ... and a graduation degree' (top-level, MBA); profile `:252` matches | DIFFERS (top-level) |
| 5 | Specialisations | None named for BCA; single curriculum | same | 2026-12-02 | FOUND | `:1475` 'General' | MATCH |
| 6 | Curriculum | Semester 1-6 subjects with course codes printed; Sem 6 marked "applicable for change" (see JSON) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 6 "Project CSB-3291". Internship not printed | same | 2026-12-02 | FOUND (project) | `:1481` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | Recorded and live lectures; LMS (walkthrough guide); virtual lab access in Sem 5-6; curated notes | course page; brochure | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Brochure: "Proctored online exams"; "Write proctored exam from home". Final and mock exams run on an online exam portal linked from the site | MU Online Brochure; course page | 2026-12-02 | FOUND | `:1422` 'Online' | MATCH |
| 10 | Career support | "Placement Assistance & Recruitment"; career guidance and interview preparation. No employer named in text | course page | 2026-12-02 | FOUND | `:1479` Amazon, TCS, Wipro, Infosys, Capgemini, HCL, ICICI Bank, HDFC Bank, Reliance Industries | NOT PUBLISHED for employers (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 11334: 2026-27, July, Online(OL), Mangalayatan University, BCA. 2025-26 Online row 5740 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- Proposed FIX (not MAJOR): BCA fee `:1476` '₹70K – ₹103K' to '₹70,000 (all inclusive)', copied as published. The ₹103K upper bound has no official source.
- Exit option: UG diploma (DCA) after completing two semesters of the first year.
- Re-evaluation fee Rs 500 per subject (academic FAQ).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: FIX to the published all-inclusive total ₹70,000.
- Internship and employer list: NOT PUBLISHED. Decision: drop the lines.
- Exam mode resolved from the official MU Online brochure (proctored online, from home).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
