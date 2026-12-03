# Verify: central-university-tamil-nadu-online (Central University of Tamil Nadu), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · not MAJOR
**Site record:** `lib/data.ts:11047-11115` (MA block `:11102-11111`); `data/university-profiles/central-university-tamil-nadu-online.json:167` programmes.MA
**Official sources read today:** https://www.cutnonline.in/online-ma-english and https://www.cutnonline.in/online-ma-hindi (WebFetch, then Obscura `--obey-robots` text and HTML dumps; semester 2-4 tabs read from the page's own embedded data; FAQ answers from its FAQPage JSON-LD).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Online MA in English; Online MA in Hindi | https://www.cutnonline.in/online-ma-english | 2026-12-03 | FOUND | `:11051` officialUrl; profile `:167` pageUrl English page | MATCH |
| 2 | Fee | Total Fee ₹56,406 (both subjects). Sem I ₹18,542; Sem II ₹13,288; Sem III ₹13,288; Sem IV ₹11,288. Exam fee "To be announced during the examination registration process" | both MA pages | 2026-12-03 | FOUND | `:11104` 'Not published' | DIFFERS (published total ₹56,406) |
| 3 | Duration | 2 Years; PG Diploma exit after first year | MA English page | 2026-12-03 | FOUND | `:11105` '2 Years' | MATCH |
| 4 | Eligibility | Bachelor's; 55% General, 50% OBC/EWS (NCL), 45% SC/ST/PWD. English: English as a major subject. Hindi: Hindi studied as a language, or Oriental B.A. Hindi with 50% | both MA pages | 2026-12-03 | FOUND | `:11074` 50/45/40 (MBA rule); profile `:167` 55/50 only | DIFFERS |
| 5 | Subjects | English, Hindi | MA English page links | 2026-12-03 | FOUND | `:11103` ['Hindi', 'English'] | MATCH |
| 6 | Curriculum | Semester 1-4 lists for both subjects (see JSON) | both MA pages | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Learning method | FAQ: "recorded content, study materials, and academic support" via the online platform | MA English page (JSON-LD) | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | both MA pages | 2026-12-03 | NOT FOUND | `:11068` examMode 'Online' (top-level) | NOT PUBLISHED |
| 9 | Support | "academic support" named in FAQ, no detail | MA English page | 2026-12-03 | FOUND (thin) | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | Rows 11602 (Hindi) and 11604 (English): 2026-27 July Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:11066` | MATCH |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The page also prints salary ranges and an uncategorised NIRF rank. Not recorded.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee: copy the published total ₹56,406; state the exam fee is announced at exam registration. Never add it in.
- Eligibility: MA needs its own 55/50/45 line plus the subject rule; the top-level MBA rule is wrong for MA.
- Exam mode: not published for MA; drop the line.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
