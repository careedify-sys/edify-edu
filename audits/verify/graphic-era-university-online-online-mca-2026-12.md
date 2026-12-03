# Verify: graphic-era-university-online (Graphic Era (Deemed to be University) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** lib/data.ts:8649-8741 (MCA block :8723-8732; examMode :8662; eligibility :8676); data/university-profiles/graphic-era-university-online.json:147 programmes.MCA; lib/data/page-content/graphic-era-university-online-mca.json
**Official sources read today:** MCA page, MCA Scheme and Syllabus (July 2024 onwards) PDF, Examination page and the Nov 2026 back-exam notice, all with polite_get.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Masters of Computer Applications page | https://geuonline.com/mca/ | 2026-12-03 | FOUND | profile :147 pageUrl https://geuonline.com/mca | MATCH |
| 2 | Fee | Year I and Year II each: tuition 37,500 + exam 2,500 + online course material 2,500; "Total Fee Per Year" 42,500. No programme total printed | https://geuonline.com/mca/ | 2026-12-03 | FOUND | :8725 fees "Not published"; hub JSON redFlags.0 "does not publish a single confirmed fee" | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "2 Years Minimum duration", "5 Years Maximum duration" | https://geuonline.com/mca/ | 2026-12-03 | FOUND | :8726 "2 Yrs"; profile "Minimum 2 years, maximum 5 years" | MATCH |
| 4 | Eligibility | "10+2+3 with mathematics or its equivalent examination in any stream" from a recognised Board/University/Council | https://geuonline.com/mca/ | 2026-12-03 | FOUND | MCA block none; top-level :8676 "A person with 10+2+3 or its equivalent examination in any stream" (no maths); hub JSON faqs.1 "mathematics or computer science" | DIFFERS |
| 5 | Specialisations | None. Discipline-specific electives in each semester; general electives in Sem 2 and 4 | https://geuonline.com/wp-content/uploads/2025/03/MCA-Scheme-and-Syllabus-July-2024-Onwards.pdf | 2026-12-03 | FOUND | :8724 ["General"] | MATCH |
| 6 | Curriculum | Scheme July 2024 onwards: Sem 1-4 courses, credits, electives, bridge and audit courses (see JSON). Semester credit totals 21 / 24 / 20 / 20 | https://geuonline.com/wp-content/uploads/2025/03/MCA-Scheme-and-Syllabus-July-2024-Onwards.pdf | 2026-12-03 | FOUND | profile :147 highlights only | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 2 Mini Project I / Research Publication; Sem 3 Mini Project II / Research Seminar; Sem 4 "Internship/Dissertation/Capstone Project" (8 credits) | https://geuonline.com/wp-content/uploads/2025/03/MCA-Scheme-and-Syllabus-July-2024-Onwards.pdf | 2026-12-03 | FOUND | :8730 "Industry project and virtual internship" | DIFFERS (print official wording) |
| 8 | Learning method | Online portal support plus personal counselling sessions; study material, video sessions, e-books, announcements, quizzes | https://geuonline.com/mca/ | 2026-12-03 | FOUND | profile :147 same | MATCH (profile); MISSING on hub |
| 9 | Exam mode | Not stated on the MCA page, examination page or Nov 2026 back-exam notice (notice: forms filled online; mode not stated). Internal 30 / external 70 per course | https://geuonline.com/mca/ ; https://geuonline.com/examination/ ; https://geuonline.com/wp-content/uploads/2026/11/ODL-and-OL-Back-Exam-Notification-Notice-Nov-2026-v2.pdf | 2026-12-03 | NOT FOUND | :8662 "Online" | NOT PUBLISHED |
| 10 | Career support | Not published for the MCA | https://geuonline.com/mca/ | 2026-12-03 | NOT FOUND | :8727-8731 roles, topCompanies | NOT PUBLISHED |
| 11 | UGC-DEB 2026-27 | Row 11320: 2026-27, July, Online(OL), Graphic Era, MCA. 2025-26 OL row 1474 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :8661 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :8659 "A+" | NOT CHECKED |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT PUBLISHED 2 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- MAJOR university. GEU prints Rs 42,500 per year for Year I and Year II. Our MCA block says "Not published" and the hub JSON says no fee is published, which is now false. Per-year figure only; no total may be made from it.
- The MCA page shows a leftover template block (communication-studies courses "ESTU 768" etc.) under the scheme links. Ignored; the scheme PDF is the source.
- A July 2023 scheme PDF is also linked; the July 2024 scheme is used as the current one.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: MAJOR, note only, no change to fee fields. FIX-LOG: portal prints Rs 42,500 per year (Years I and II), we show "Not published".
- Hub content JSON: redFlags.0 ("does not publish a single confirmed fee") and faqs.4 are inaccurate. Reword without a figure: the university publishes a per-year fee, not a programme total; confirm the current figure in writing. faqs.1 to the official Mathematics rule; faqs.2 may add the 5-year maximum.
- Eligibility: print "10+2+3 with Mathematics or equivalent". The top-level line without Mathematics must not reach MCA pages.
- Exam mode: not published. Drop "Online" from MCA copy (R1); print the 30/70 split only.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
