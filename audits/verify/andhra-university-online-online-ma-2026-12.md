# Verify: andhra-university-online (Andhra University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:4960-5016` (MA block `:5002-5011`; top-level eligibility `:4982`); `data/university-profiles/andhra-university-online.json:169` programmes.MA · **Live page:** https://edifyedu.in/universities/andhra-university-online/ma
**Official sources read today:** https://onlineausde.andhrauniversity.edu.in/programme-detail/ma-sociology (WebFetch and agent-reach), https://onlineausde.andhrauniversity.edu.in/ (menu), https://onlineausde.andhrauniversity.edu.in/examination-guidelines.
**Blocked / dead:** https://andhrauniversity.edu.in/admissions/school-of-distance-education/sdeonline.html returned HTTP 404.
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) via the 2026-11-28 MBA sheet. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA Sociology; the only MA in the portal menu | https://onlineausde.andhrauniversity.edu.in/programme-detail/ma-sociology | 2026-12-03 | FOUND | profile `:169` pageUrl same | MATCH |
| 2 | Fee | Registration ₹1000; Program Fees ₹26,250 per year; Examination ₹2000 per year. Year 1 total ₹29,250, Year 2 ₹28,250, "Total ₹57,500" | same | 2026-12-03 | FOUND | `:5004` '₹30,000 total' | FIX (MAJOR: note only, no change proposed) |
| 3 | Duration | 2 years, 4 semesters; max not stated | same | 2026-12-03 | FOUND | `:5005` '2 Years (4 Semesters)' | MATCH |
| 4 | Eligibility | "Any Bachelor Degree with 10+2 [APOSS, NIOS & ITI (2 years) are eligible]" | same | 2026-12-03 | FOUND | MA block none; top-level `:4982` 'Graduation with 50% marks...'; profile `:169` truncated | FIX (no % floor printed) |
| 5 | MA subjects | Sociology only on the portal | portal menu and MA page | 2026-12-03 | FOUND | `:5003` ['Sociology'] | MATCH |
| 6 | Course list | Semester 1: Sociological Concepts; Research Methodology; Classical Sociological Theories; Indian Society. Semesters 2-4 are tabs with no text in the fetched page | MA page | 2026-12-03 | PARTIAL | profile `:169` one course named | FIX (add semester 1 list) |
| 7 | Learning method | LMS; live interactive classes; lecture recordings for revision; online study materials; assignments | MA page | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 8 | Exam mode | "The University conducts online, proctored examinations." MA Sociology pass: internal 9, external 21, aggregate 40 | https://onlineausde.andhrauniversity.edu.in/examination-guidelines | 2026-12-03 | FOUND | profile `:169` 'Online, proctored semester-end exams' | MATCH |
| 9 | Student support | Admissions and support helplines and email; MOOCs support email. No career service stated | MA page | 2026-12-03 | FOUND | `:5008` topCompanies generic categories; `:5009` 'Dissertation Project (Semester 4)' | FIX (semester 4 content not published; drop internshipType) |
| 10 | UGC-DEB, Sociology | Row 12275: 2026-27, July, Online(OL), Andhra University, MASTER OF ARTS (SOCIOLOGY). 2025-26 Online row 3149 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 11 | UGC-DEB, other MA subjects | 2026-27 Online(OL) rows also for Political Science 12279, Economics 12280, English 12281, Human Resource Management 12282, Journalism & Mass Communication 12283 | same | 2026-12-03 | FOUND | not listed | MATCH (portal does not run them; decision: do not add) |
| 12 | NAAC | ANDHRA UNIVERSITY: A++, cycle 4, CGPA 3.74, declared 09-11-2023 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:4973` 'A++' | MATCH |

**Counts:** MATCH 7 · FIX 5 (fee is MAJOR: note only) · UNCLEAR 0

## Notes
- Fee: the university prints its own Total ₹57,500. The site's "₹30,000 total" matches no printed figure. MAJOR: listed for Rishi, not changed.
- The page's summary table says the minimum mark is not specified. The site's 50% floor (top-level, MBA rule) does not apply to the MA.
- `:5010` careerOutcome cites "NIRF #23 University"; nirfindia.org is blocked, so this was not checked here.

## Decisions
- Fee (MAJOR): note only.
- Five more MA subjects hold DEB online rows but the portal offers only Sociology. Decision: do not add them; listing tracks the portal.
- internshipType `:5009`: semester 4 content is not in the page text. Decision: drop the line.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
