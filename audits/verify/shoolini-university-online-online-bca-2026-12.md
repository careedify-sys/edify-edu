# Verify: shoolini-university-online (Shoolini University of Biotechnology and Management Sciences), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, note differences only.**
**Site record:** `lib/data.ts:1520-1691` (BCA block `:1600-1609`; PAP comment `:1561`); `data/university-profiles/shoolini-university-online.json:321` programmes.BCA
**Official sources read today:** https://shoolini.online/bca.php (Obscura `--obey-robots`); Proctored Examination Methodology PDF (https://shoolini.online/uploads/mandatory_disclosure/9.Proctored%20Examination/Online_Proctored_exam_methodology.pdf, mandatory disclosure).
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | BCA page on shoolini.online | https://shoolini.online/bca.php | 2026-12-02 | FOUND | `:1521` officialUrl; profile `:321` pageUrl same | MATCH |
| 2 | Fee | Regular Fee ₹1,35,000. Offer 2 (Standard): ₹96,000 after scholarship, ₹16,000 per semester. Offer 1 (Pay After Placement BCA): ₹1,15,000 after scholarship; ₹16,292 per semester; ₹97,750 before placement; ₹17,250 after placement. Application fee ₹500 | same | 2026-12-02 | FOUND | `:1602` '₹90K – ₹110K' | DIFFERS (MAJOR: note only) |
| 3 | Duration | 3 Years, 6 semesters; maximum not stated | same | 2026-12-02 | FOUND | `:1603` '3 Years' | MATCH |
| 4 | Eligibility | 10+2 in any discipline with 40% marks; 60% for international students. No maths requirement | same | 2026-12-02 | FOUND | `:1557` 'Graduation with 50% marks' (top-level); profile `:336` matches | DIFFERS (top-level) |
| 5 | Specialisations | "Subject Areas": Artificial Intelligence and Machine Learning; Cyber Security; Full-Stack Development; Data Science (taken as electives in Sem 5-6) | same | 2026-12-02 | FOUND | `:1601` 'Web Development', 'Data Science', 'Cloud Technology & Information Security', 'Artificial Intelligence', 'Full Stack Development' | DIFFERS |
| 6 | Curriculum | Semester 1-6 "Course Of Study" printed, with open electives each semester (see JSON) | same | 2026-12-02 | FOUND | profile 1 outcome line | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 5 Minor Project; Sem 6 Major Project. Internship not printed | same | 2026-12-02 | FOUND (project) | `:1607` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | LMS; masterclasses with industry leaders; free value add-on of choice (Career Tigers, Global Gateway, govt test prep, upskilling courses) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | In-house AI-based proctoring for exams "online/physically invigilated" within campus; facial and ID verification, webcam and screen share (document dated 09-08-2022) | methodology PDF | 2026-12-02 | FOUND | `:1550` 'Online' | MATCH (note: document also allows on-campus invigilated exams) |
| 10 | Career support | Career Tigers Premium: AI interview prep, mock interviews, certifications, job matching. No employer named in text | same | 2026-12-02 | FOUND | `:1605` Accenture, Deloitte, Ericsson, ICICI Bank, KPMG and others | NOT PUBLISHED for employers (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 12373: 2026-27, July, Online(OL), Shoolini University of Biotechnology and Management Sciences, BCA. 2025-26 Online row 2212 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- Fee (MAJOR, note only): page prints ₹1,35,000 regular, ₹96,000 standard offer, ₹1,15,000 pay-after-placement offer. Our '₹90K – ₹110K' matches none. No change proposed.
- `lib/data.ts:1561` says the Pay-After-Placement line is an MBA offer. Today the BCA page prints a BCA-specific PAP offer with its own rupee figures ("OFFER 1: Pay After Placement BCA"). That comment is out of date for BCA.
- Discounts printed as percentages only (10% merit for 90%+ in Class 12, 15% if opting out of PAP, 10% full payment, 5% one-year advance). Not recorded as fees.
- The page markets "India's No 1 Pvt. University" (QS and THE 2023-24). Not recorded.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only.
- Internship and employer list: NOT PUBLISHED. Decision: drop the lines.
- Proposed FIX (not a fee): specs `:1601` to the four printed subject areas.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
