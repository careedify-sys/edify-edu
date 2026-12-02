# Verify: galgotias-university-online (Galgotias University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, note differences only.**
**Site record:** `lib/data.ts:1858-1968` (BCA block `:1944-1953`; `programFees.bca` `:1882`); `data/university-profiles/galgotias-university-online.json:309` programmes.BCA
**Official sources read today:** https://galgotiasonline.edu.in/online-bca-programs-india.php and https://galgotiasonline.edu.in/faq.php (Obscura `--obey-robots`, honest UA). Brochure is behind a form.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on galgotiasonline.edu.in | https://galgotiasonline.edu.in/online-bca-programs-india.php | 2026-12-02 | FOUND | `:1864` officialUrl; profile `:309` pageUrl same | MATCH |
| 2 | Fee | "Total Course Fee 83,200". Table: Registration Fee (one time) 1,200; Exam Fee per year 4000; Yearly Tuition Fee 23000; Alumni Fee (one time) 1000. Banner "15% Off, limited period offer" (percentage only) | same | 2026-12-02 | FOUND | `:1946` '₹83,200'; `:1882` programFees.bca 83200 | MATCH |
| 3 | Duration | "3 Years"; "36 months. 6 Sem"; maximum not stated | same | 2026-12-02 | FOUND | `:1947` '3 Yrs' | MATCH |
| 4 | Eligibility | "Twelveth Pass" (curriculum header). No % or maths requirement printed | same | 2026-12-02 | FOUND | `:1903` 'Graduation pass from a recognised university' (top-level, MBA); profile `:319` null | DIFFERS |
| 5 | Specialisations | No BCA specialisation. Elective choices: Sem 3 (Human Computer Interaction / System Admin / Digital Marketing), Sem 4 (Generative AI / IoT / Computer Graphics), Sem 5 (Virtual Reality / Cryptography & Blockchain). A "Major Specialization" block (Marketing, Finance, HR...) on the page is a management-programme template, not BCA | same | 2026-12-02 | FOUND | `:1945` 'General Management', 'Elective-based' | DIFFERS ('General Management' is not a BCA option) |
| 6 | Curriculum | Semester 1-6 subjects printed (see JSON) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 5 Minor Project and Internship; Sem 6 Capstone Project | same | 2026-12-02 | FOUND | `:1951` 'Industry project and virtual internship' | MATCH ("virtual" not printed) |
| 8 | Learning method | GULP digital platform: live classes, recorded lectures, assessments, discussion forums; regular lab work and small projects; optional offline academic interactions | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | FAQ: "Exams are conducted online with proper proctoring"; final exams conducted online | https://galgotiasonline.edu.in/faq.php | 2026-12-02 | FOUND | `:1894` 'Online' | MATCH |
| 10 | Career support | Career and placement assistance: career progression guidance, workshops on resume, interviews and LinkedIn, faculty mentorship. No employer named in text | BCA page | 2026-12-02 | FOUND | `:1949` Accenture, Amazon, Cognizant ... '830+ recruiters' | NOT PUBLISHED for employers (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 11403: 2026-27, July, Online(OL), Galgotias University, BCA. 2025-26 Online row 4403 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- Fee matches the published total ₹83,200. The comment at `:1882` gives the exam fee as 12000; the page prints "Exam Fee Per Year 4000". The total is unaffected; the comment wording is out of date. Not summed here.
- The page intro says the BCA "focuses on core business principles", a template carry-over; the curriculum itself is computing.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Employer list ('830+ recruiters' and names): NOT PUBLISHED in page text. Decision: drop the line.
- Proposed FIX (not a fee): specs `:1945` drop 'General Management'; describe as general BCA with Sem 3-5 electives. Eligibility for BCA to "12th pass".
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
