# Verify: university-of-calicut-online (University of Calicut, CDOE), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · not MAJOR
**Site record:** `lib/data.ts:10592-10663` (MA block `:10641-10650`); `data/university-profiles/university-of-calicut-online.json:105` programmes.MA (all null)
**Official sources read today:** https://cdoe.uoc.ac.in/programmes/ and the five MA pages (WebFetch); PG Prospectus 2026 August PDF and Fee Structure August 2026 PDF (downloaded, text-extracted with scraping-env pdf_tools).
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Programmes page lists M.A. Sociology, History, Political Science, Economics, Arabic Language and Literature | https://cdoe.uoc.ac.in/programmes/ | 2026-12-03 | FOUND | `:10595` officialUrl cdoe.uoc.ac.in; profile `:105` pageUrl null | MATCH (profile pageUrl missing) |
| 2 | Fee | Per semester, no total. Scheme B: 1st sem ₹8,400 + Registration Fee; 2nd sem onwards ₹5,250; exam ₹525 per course. Scheme A: ₹7,350 then ₹4,200; exam ₹265 per course. Registration ₹630 (₹265 SC/ST). Same for all MA subjects | https://cdoe.uoc.ac.in/ma-history/ ; https://cdoe.uoc.ac.in/wp-content/uploads/2026/09/Fee_Structure-August2026.pdf | 2026-12-03 | FOUND | `:10643` 'Not published' | DIFFERS (per-semester fee is published; show per-semester, never a summed total) |
| 3 | Duration | "4 semesters spread over two years"; maximum "as specified by the UGC" (no number) | PG Prospectus 2026 (2.4) https://cdoe.uoc.ac.in/wp-content/uploads/2026/07/PG-Prospectus-2026-August-FINAL-4.pdf | 2026-12-03 | FOUND | `:10644` '2 Years' | MATCH |
| 4 | Eligibility | Per subject. History, Sociology, Political Science: any degree, 50% aggregate. Economics: BA Economics (50%) or B.Sc. Stats/Maths/CS (70%) or B.Com (60%). Arabic: BA Arabic or Arabic as Common Course, 50%. OBC/OEC up to 5% relaxation; SC/ST/PwD pass | PG Prospectus 2026 (3.2) | 2026-12-03 | FOUND | `:10613` top-level MBA text (50% plus CAT/CMAT/KMAT); MA block has none; profile null | DIFFERS |
| 5 | Subjects | Political Science, Economics, History, Sociology, Arabic Language and Literature | https://cdoe.uoc.ac.in/programmes/ | 2026-12-03 | FOUND | `:10642` same five | MATCH |
| 6 | Curriculum | Semester 1-4 course lists printed on each of the five MA pages (see JSON) | the five MA pages | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Learning method | Classes online under both schemes; Scheme B "fully Online Programme"; Self-Learning Material charged each semester | PG Prospectus 2026 (section 4) | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Learner picks a scheme. Scheme A: exams offline in affiliated colleges, five Kerala districts only. Scheme B: exams online | PG Prospectus 2026 (section 4) | 2026-12-03 | FOUND | `:10607` examMode 'Online' | DIFFERS (true for Scheme B only) |
| 9 | Support | SUVEGA Student Help Desk (support.uoc.ac.in); CDOE email and phone | https://cdoe.uoc.ac.in/ma-history/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | Online(OL) 2026-27 July rows: Political Science 11596, Economics 11597, History 11598, Sociology 11599, Arabic 13650 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:10605` | MATCH (all five subjects) |
| 11 | NAAC | Prospectus self-reports A+, CGPA 3.45, valid to 20 Sep 2027. naac.gov.in not checked | PG Prospectus 2026 p.5 | 2026-12-03 | NOT CHECKED ON REGULATOR | `:10603` 'A+' | MATCH (self-reported only) |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 3 · UNCLEAR 0

## Notes
- No total is printed. Per-semester components are recorded as printed and not added up.
- Fee PDF footnote: all fees are subject to an annual increase; figures are for the August 2026 intake.
- Not in the placeholder-range cluster. The site carries 'Not published', not a templated range.

## Decisions (no questions; resolve or decide)
- Fee: show per-semester Scheme B figures with the registration and per-course exam fee named separately. Never label a figure "Total".
- Eligibility: the MA hub should carry its own per-subject eligibility; the top-level MBA text is wrong for MA.
- Exam mode: say the learner chooses online exams (Scheme B) or centre exams in five Kerala districts (Scheme A).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
