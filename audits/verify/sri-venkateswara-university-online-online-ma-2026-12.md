# Verify: sri-venkateswara-university-online (Sri Venkateswara University, CDOE), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · not MAJOR
**Site record:** `lib/data.ts:10859-10932` (MA block `:10919-10928`); `data/university-profiles/sri-venkateswara-university-online.json:185` programmes.MA
**Official sources read today:** https://www.svuonline.in/online-ma-english and https://www.svuonline.in/online-ma-economics (WebFetch, then Obscura `--obey-robots` text dump to confirm fee and eligibility lines).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Separate pages for MA English and MA Economics | https://www.svuonline.in/online-ma-english | 2026-12-03 | FOUND | profile `:185` pageUrl English page | MATCH |
| 2 | Fee | Both subjects: Semester ₹11,500; Annual ₹23,000; Total ₹46,000, "total Fee is including the exam fees". Economics page also: registration ₹1,000; international ₹60,000 total | both MA pages | 2026-12-03 | FOUND | `:10921` 'Not published' | DIFFERS (published total ₹46,000) |
| 3 | Duration | 2 years, 4 semesters; maximum not printed | both MA pages | 2026-12-03 | FOUND | `:10922` '2 Years' | MATCH |
| 4 | Eligibility | English: three-year bachelor's, any discipline. Economics: same, plus Economics studied at UG; no % printed | both MA pages | 2026-12-03 | FOUND | `:10881` 'Graduation in any discipline' (no Economics rule); profile `:185` states both | DIFFERS (lib, Economics); MATCH (profile) |
| 5 | Subjects | English, Economics | MA English page links | 2026-12-03 | FOUND | `:10920` ['Economics', 'English'] | MATCH |
| 6 | Curriculum | Semester 1-4 lists for both subjects (see JSON) | both MA pages | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Learning method | Economics: LMS web and mobile, "Live and Recorded Classes", e-books. English: LMS, virtual classrooms; recorded lectures not confirmed by the page | both MA pages | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Economics: "Take remote-proctored online exams". English: end-semester exams per regulations, mode not stated | both MA pages | 2026-12-03 | FOUND | `:10875` examMode 'Online'; profile `:185` per-subject | MATCH (Economics); English mode NOT PUBLISHED |
| 9 | Support | LMS credentials within 48 hours, academic support (Economics); CDOE help desk (English) | both MA pages | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | Rows 12021 (Economics) and 12022 (English): 2026-27 July Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:10873` | MATCH |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 3 · UNCLEAR 0

## Notes
- The Economics page prints third-party salary ranges and an uncategorised NIRF claim. Not recorded.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee: copy the published total ₹46,000 (exam fees included) for both subjects. Keep the ₹1,000 registration separate; never add it.
- Eligibility: MA Economics must say Economics at UG is required.
- Exam mode: state remote-proctored online exams for Economics only; drop the mode line for English.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
