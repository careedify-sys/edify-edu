# Verify: choudhary-charan-singh-university-online (CCSU Meerut, CDOE), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1)
**Site record:** `lib/data.ts:10410-10507` (MA block `:10493-10502`; top-level eligibility `:10433`; NAAC `:10422`); `data/university-profiles/choudhary-charan-singh-university-online.json:330` programmes.MA · **Live page:** https://edifyedu.in/universities/choudhary-charan-singh-university-online/ma
**Official sources read today:** https://www.ccsuniversitycdoe.com/online-programs.html; the six online MA pages `masters-history-ol.html`, `masters-economics-ol.html`, `masters-english-ol.html`, `masters-in-education-ol.html`, `masters-political-science-ol.html`, `masters-sociology-ol.html`; `faqs.html` (plain HTTP; robots.txt allows all but /demo). The 2026-11-28 MBA sheet records that ccsuniversity.ac.in links this CDOE domain.
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) via the 2026-11-28 MBA sheet.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Online Programs page lists six MAs: Education, Economics, Sociology, Political Science, English, History | https://www.ccsuniversitycdoe.com/online-programs.html | 2026-12-03 | FOUND | profile `:330` pageUrl masters-history-ol.html, says History is the only online MA | FIX (profile stale: six online MAs now) |
| 2 | Fee | Same on all six pages: Registration ₹ 200 (1st year); Exam ₹ 3,000 a year; Course ₹ 11,000 a year; "Total Fees ₹ 28,200/-" | each MA page | 2026-12-03 | FOUND | `:10495` '₹28,200' | MATCH |
| 3 | Duration | "Duration: 2 Years"; maximum not printed | each MA page | 2026-12-03 | FOUND | `:10496` '2 Years' | MATCH |
| 4 | Eligibility | Varies by subject. History/English/Political Science/Sociology: bachelor's 50% aggregate, or 45% in the subject, or a master's with 50%. Economics: 50% in Economics or allied subjects; also maths UG/10+2, B.B.A., B.Com., B.C.A. Education: B.Ed. or equivalent with 50%. 5% SC/ST relaxation | each MA page | 2026-12-03 | FOUND | MA block none; top-level `:10433` 'any discipline with 45% aggregate' | FIX (MA rules differ per subject) |
| 5 | MA subjects | Six, named in row 1 | online-programs page | 2026-12-03 | FOUND | `:10494` ['Sociology','History','English','Political Science','Education','Economics'] | MATCH |
| 6 | Semester course lists | Semesters I-IV printed for all six (see JSON) | each MA page | 2026-12-03 | FOUND | profile curriculum empty | FIX (missing on our site) |
| 7 | Learning method | Lectures, study materials and assessments "through a digital platform" (online FAQ) | https://www.ccsuniversitycdoe.com/online-programs.html | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 8 | Exam mode | Not stated for online programmes. The FAQ says ODL exams are held offline at exam centres; that is ODL, not online | https://www.ccsuniversitycdoe.com/faqs.html | 2026-12-03 | NOT PUBLISHED (online) | profile `:330` 'NOT FOUND' | MATCH (decision: drop the line) |
| 9 | Student/career support | Not stated beyond "Digital Learning Support" | online-programs page | 2026-12-03 | NOT PUBLISHED | `:10500` internshipType 'Not published' | MATCH |
| 10 | UGC-DEB | 2026-27 July Online(OL), Choudhary Charan Singh University: Sociology 13653, History 13654, English 13655, Political Science 13656, Education 13657, Economics 13658. No 2025-26 online MA rows | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:10501` 'UGC-DEB entitled MA' | MATCH |
| 11 | NAAC | Chaudhary Charan Singh University, Meerut: A++, cycle 3, CGPA 3.66, declared 10-03-2023 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:10422` 'A++' | MATCH |

**Counts:** MATCH 7 · FIX 4 · UNCLEAR 0

## Notes
- The Education page HTML also has a commented-out note saying the exam fee is billed each semester, plus a semester-wise column set. Neither is displayed, so neither is recorded. The displayed total is ₹28,200.
- History-page semesters each include a "Research Project" (practical). Economics includes an industrial visit, a 4-week summer internship and a field survey. Education includes 10 days of school observation and a 20-day internship. All are printed.
- `:10501` careerOutcome says "the same fee for every subject". All six pages confirm this.

## Decisions
- Eligibility: show it per subject from each MA page, not the top-level 45% line.
- Profile `:330`: replace the "History only" claim with the six online MAs.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
