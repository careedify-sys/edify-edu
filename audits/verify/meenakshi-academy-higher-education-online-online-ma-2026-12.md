# Verify: meenakshi-academy-higher-education-online (Meenakshi Academy of Higher Education and Research), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:10009-10067` (MA block `:10054-10063`; specs `:10055`; fees `:10056`; eligibility `:10026`); `data/university-profiles/meenakshi-academy-higher-education-online.json:136` programmes.MA
**Pages affected:** https://edifyedu.in/universities/meenakshi-academy-higher-education-online/ma and `/ma/sociology` (in `lib/data/valid-urls.json`). Live pages not fetched.
**Official sources read today:** https://online.maher.ac.in/ ; MA English semester pages II-IV ; PG regulation PDF https://online.maher.ac.in/storage/2025/08/ONLINE-PG-REG-NEW-16.04.2025-1.pdf (pdftotext) ; registrar fee circular (linked as "Fee Structure" from the portal, hosted on Google Drive; rendered and read as an image).
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | Portal lists B.Com, B.A. English, M.A. English | https://online.maher.ac.in/ | 2026-12-03 | FOUND | `:10032` programs includes 'MA' | MATCH |
| 2 | Subjects | English only | same | 2026-12-03 | FOUND | `:10055` 7 template specs | DIFFERS (1 of 7 backed) |
| 3 | Fee | Circular MAHER/REG/390/2026, 13.08.2026: MA (English) "Program Fee per annum" Rs.12,000/-, AY 2026-27; includes tuition, exam and degree certificate fee | https://drive.google.com/file/d/1XHKp-5r6-FZ2BKQjGFFxGnEaoEaYrUYP/view?usp=drive_link | 2026-12-03 | FOUND | `:10056` '₹48K – ₹117K' | DIFFERS |
| 4 | Duration | Normal 2 years (4 semesters); maximum 4 years | PG regulation PDF | 2026-12-03 | FOUND | `:10057` '2 Years' | MATCH |
| 5 | Eligibility | BA English or any degree with minimum 50% in English (Foundation Course or minor); 45% SC/ST | PG regulation PDF | 2026-12-03 | FOUND | `:10026` '50% in graduation'; profile `:152` matches official | DIFFERS (data.ts) |
| 6 | Curriculum | Semester II-IV paper titles on the portal (see JSON); Semester I not found | semester pages | 2026-12-03 | FOUND (Sem I NOT PUBLISHED) | profile curriculum (credit split only) | MISSING ON OUR SITE |
| 7 | Learning method | Asynchronous audiovisual material, live interactive sessions (synchronous), LMS, four-quadrant | PG regulation PDF s.7 | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Examinations "conducted in a proctored manner"; 75% participation needed | PG regulation PDF s.8.4-8.5 | 2026-12-03 | FOUND | `:10020` 'Online' | MATCH (broadly) |
| 9 | UGC-DEB online MA | Row 6352: 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 4522 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 10 | NAAC | A+, cycle 2, CGPA 3.5, declared 23-11-2023 (r385) | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:10017` 'A+' | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · UNCLEAR 0

## Notes
- **Templated block:** only English is real. The other 6 template specs and the ₹48K-₹117K range are unbacked.
- valid-urls.json carries `/ma/sociology`, which is not offered.
- The portal course cards show "Free" for each semester. That is the LMS card, not the fee. Use the registrar circular.
- The fee circular is the university's own signed document, linked from online.maher.ac.in, but it is hosted on Google Drive.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: per annum as printed; never double it into a programme total.
- Semester I course list: NOT PUBLISHED (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
