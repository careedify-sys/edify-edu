# Verify: jain-university-online (JAIN (Deemed-to-be University)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:410-556` (BCA block `:532-541`); `data/university-profiles/jain-university-online.json:237` programmes.BCA
**Official sources read today:** https://onlinejain.com/online-bca and the five elective pages under https://onlinejain.com/online-bca/ (Obscura `--obey-robots`, honest UA; no challenge). Brochure button has no URL.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page plus one page per elective | https://onlinejain.com/online-bca | 2026-12-02 | FOUND | profile `:237` pageUrl same; `data.ts:412` officialUrl onlinejain.com | MATCH |
| 2 | Fee | Per elective. Computer Science and IT: ₹1,20,000 one-time; ₹40,000 annually; ₹20,000 semesterly. The other four electives: ₹1,50,000 one-time; ₹50,000 annually; ₹25,000 semesterly. Additional: ₹2,500 one-time registration + ₹3,000 per year exam fee (India) | https://onlinejain.com/online-bca/computer-science-and-information-technology ; https://onlinejain.com/online-bca/artificial-intelligence-and-machine-learning | 2026-12-02 | FOUND | `:534` '₹135K – ₹135K'; no `programFees.bca` | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "3 Years"; maximum not stated | https://onlinejain.com/online-bca | 2026-12-02 | FOUND | `:535` '3 Yrs'; profile '3 years' | MATCH |
| 4 | Eligibility | Pass in 10+2 from State Board / CBSE / NIOS / IGCSE / IB / ICSE; those due to appear may apply. No % floor, no maths requirement | elective pages (same text on CS-IT and AIML) | 2026-12-02 | FOUND | `:460` 'Graduation with 50% marks' (top-level, MBA); profile `:247` null | DIFFERS |
| 5 | Specialisations | 5 electives: Computer Science and Information Technology; Cyber Security and Artificial Intelligence; Cloud and DevOps; Data Science and Artificial Intelligence; Artificial Intelligence and Machine Learning | https://onlinejain.com/online-bca | 2026-12-02 | FOUND | `:533` 'Computer Science & IT', 'Data Science', 'Cyber Security', 'Artificial Intelligence', 'Cloud Computing' | DIFFERS (names and pairing) |
| 6 | Curriculum | Semester 1-6 subject lists printed per elective (see JSON) | elective pages | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 6 "Major Project"; capstone "AI-augmented portfolio project". Internship not mentioned | elective pages; https://onlinejain.com/online-bca | 2026-12-02 | FOUND | `:539` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | "Live + Recorded Classes"; weekend live classes; 1:1 mentorship; AI companion "JO"; discussion forums; optional LinkedIn Learning add-on (₹1,200/year) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Only "Flexible Assessments & Examinations". Also searched onlinejain.com home page and the official online-BCA blog: no exam-mode statement | elective pages; https://onlinejain.com/ ; https://onlinejain.com/blogs/is-online-bca-worth-it | 2026-12-02 | NOT FOUND | `:453` 'Online' (top-level) | NOT PUBLISHED (decision: drop the line) |
| 10 | Career support | Career Readiness Program (resume, LinkedIn, interview prep, soft skills); "Placement cell" listed | https://onlinejain.com/online-bca | 2026-12-02 | FOUND | `:538` topCompanies list of 10 employers | NOT PUBLISHED for employers (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 12431: 2026-27, July, Online(OL), JAIN(Deemed-to- be University), BACHELOR OF COMPUTER APPLICATIONS. 2025-26 Online row 285. Also ODL rows 11634, 1614 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 3 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 3 · UNCLEAR 0

## Notes
- Fee depends on the elective: ₹1,20,000 for CS-IT and ₹1,50,000 for the other four. Our single '₹135K' figure matches neither and has no official source.
- The page markets a "₹8-25 LPA" target salary. Not recorded.
- 2026-27 has both Online(OL) and ODL rows for JAIN BCA; the online row is 12431.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only. Portal prints ₹1,20,000 (CS-IT) and ₹1,50,000 (other four electives) one-time; we show ₹135K. No change proposed.
- Exam mode: NOT PUBLISHED on any official JAIN Online page read (BCA, five electives, home, BCA blog). Decision: drop the line from BCA copy.
- Internship and employer list: NOT PUBLISHED. Decision: drop the lines.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
