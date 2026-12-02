# Verify: manipal-university-jaipur-online (Manipal University Jaipur), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, note differences only.**
**Site record:** `lib/data.ts:1693-1856` (BCA block `:1810-1818`; fee comment `:1698-1708`; `programFees.bca` `:1709`); `data/university-profiles/manipal-university-jaipur-online.json:299` programmes.BCA
**Official sources read today:** https://www.onlinemanipal.com/online-bca-degree-muj (Obscura `--obey-robots`, honest UA; no 403 this time; visible text plus the page's own JSON-LD).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (MUJ is listed as "Manipal University", Rajasthan). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | MUJ online BCA page on onlinemanipal.com | https://www.onlinemanipal.com/online-bca-degree-muj | 2026-12-02 | FOUND | profile `:299` pageUrl same; `:1696` officialUrl | MATCH |
| 2 | Fee | "Semester Fee INR 24,000"; "Course Fee INR 1,44,000"; no-cost EMI available. Scholarships up to 20% for categories (percentage only) | same | 2026-12-02 | FOUND | `:1813` '₹1.44L'; `:1709` programFees.bca 144000 | MATCH |
| 3 | Duration | 36 months, 6 semesters; 15-20 hours per week | same | 2026-12-02 | FOUND | `:1814` '3 Years (6 Semesters)' | MATCH |
| 4 | Eligibility | 10+2 from a recognised national or state board, or a 10+3 diploma from a recognised institute. No % or maths requirement | same (FAQ JSON-LD) | 2026-12-02 | FOUND | `:1757` 'Graduation with 50% marks' (top-level); profile `:309` '10+2' | DIFFERS (top-level); profile MATCH but omits diploma route |
| 5 | Specialisations | Six: Agentic AI & Intelligent Systems; Cyber Security; Cloud Computing; Data Science & Analytics; Generative AI & Intelligent Systems (curriculum selector names it "Generative AI and Intelligent Application"); Full Stack Software Development | same | 2026-12-02 | FOUND | `:1812` the same six plus 'General Management' | MATCH on six; 'General Management' not on the page (comment `:1811` cites Rishi's MUJ chart, 2026-11-13) |
| 6 | Curriculum | Semester 1-6 core subjects and per-specialisation electives printed; "124 Credits" (see JSON) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 6 "Project". Internship not printed | same | 2026-12-02 | FOUND (project) | `:1816` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | 100% online: enrolment, orientation, classes, assignments, projects, exams; course mentors; 24x7 support; workshops; optional campus immersion; Coursera access at a discount (INR 3,999, struck INR 13,999) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Term-end exams "computer-based and online proctored", from home; Safe Exam Browser on Windows + Chrome; CA:TEE 30:70; 40% to pass each | same (FAQ) | 2026-12-02 | FOUND | `:1751` 'Online' | MATCH |
| 10 | Career support | Placement assistance; AI-powered placement portal with unlimited mock interviews; placement drives and job fairs; live industry interaction sessions | same | 2026-12-02 | FOUND | no topCompanies in BCA block | MATCH |
| 11 | UGC-DEB 2026-27 | Row 11942: 2026-27, July, Online(OL), Manipal University (Rajasthan), BCA. 2025-26 Online row 814 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 8 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- Fee matches the published ₹1,44,000 total and ₹24,000 semester fee.
- 'General Management' is not printed as a BCA specialisation on the page today. Our record carries it from Rishi's MUJ chart (owner-supplied, `:1811`). Owner decisions stand; recorded as a difference only.
- The Generative AI track has two names on the same page (tile vs curriculum selector). Our record uses the selector name.
- Resit, revaluation and duplicate-certificate charges are extra (FAQ).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Internship: NOT PUBLISHED. Decision: drop the line.
- 'General Management' spec: owner-supplied (Rishi chart); no change proposed, difference noted.
- Proposed FIX (not a fee): BCA eligibility to "10+2 or 10+3 diploma".
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
