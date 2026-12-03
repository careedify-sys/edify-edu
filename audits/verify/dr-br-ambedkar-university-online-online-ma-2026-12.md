# Verify: dr-br-ambedkar-university-online (Dr. Bhimrao Ambedkar University, Agra, CDOE), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · not MAJOR
**Site record:** `lib/data.ts:10665-10775` (MA block `:10762-10771`); `data/university-profiles/dr-br-ambedkar-university-online.json:287` programmes.MA
**Official sources read today:** https://www.dbrauagracdoe.com/online-ma-sociology.html (WebFetch, then Obscura `--obey-robots` text dump to confirm fee lines), https://www.dbrauagracdoe.com/online-programs.html, https://www.dbrauagracdoe.com/faqs.html (answers not rendered).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA (Sociology) page; Online Programs page lists only MA Sociology | https://www.dbrauagracdoe.com/online-ma-sociology.html | 2026-12-03 | FOUND | profile `:287` pageUrl same | MATCH |
| 2 | Fee | "Total Program Fee Rs. 24,500"; Year 1 Rs. 12,500 (incl. registration 500, exam 3,000, tuition 9,000); Year 2 Rs. 12,000 | same | 2026-12-03 | FOUND | `:10764` 'Not published' | DIFFERS (university publishes its own total; copy ₹24,500) |
| 3 | Duration | "2 Years (4 Sem)", 80 credits; maximum not printed | same | 2026-12-03 | FOUND | `:10765` '2 Years' | MATCH |
| 4 | Eligibility | "completed graduation from a recognised university"; no percentage printed | same | 2026-12-03 | FOUND | `:10694` top-level 45% (MBA rule); profile `:287` matches portal | DIFFERS (lib); MATCH (profile) |
| 5 | Subjects | Sociology only | https://www.dbrauagracdoe.com/online-programs.html | 2026-12-03 | FOUND | `:10763` ['Sociology'] | MATCH |
| 6 | Curriculum | Semester 1-4 course lists printed (see JSON) | MA page | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Learning method | "100% Online"; LMS access after fee payment | MA page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | MA page, FAQ page | 2026-12-03 | NOT FOUND | `:10688` examMode 'Online' (top-level) | NOT PUBLISHED |
| 9 | Support | Admission helpline, email, "Talk to a Program Expert" form | MA page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | Row 13779: 2026-27 July Online(OL) DR. B.R. AMBEDKAR UNIVERSITY, MASTER OF ARTS (SOCIOLOGY) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:10686` | MATCH |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The published total covers tuition, exam and registration (page FAQ). It is the university's own figure, not a sum.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee: set the MA fee to the published total ₹24,500 with the label the page uses. Same pattern as the MBA and BCA feeBreakdown rows.
- Eligibility: MA needs its own line ("graduation from a recognised university"); the 45% rule is MBA-only.
- Exam mode: not published for MA; drop any MA exam-mode line.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
