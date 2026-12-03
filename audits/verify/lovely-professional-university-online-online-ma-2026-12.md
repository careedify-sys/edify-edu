# Verify: lovely-professional-university-online (Lovely Professional University, LPU Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:714-861` (`programs` `:770` includes 'MA'; no programDetails.MA block; `programFees` `:729` has no ma key); `data/university-profiles/lovely-professional-university-online.json:397` programmes.MA
**Official sources read today:** the four MA pages on lpuonline.com and the home page links (Obscura `--obey-robots` text and HTML; semester lists from each page's own course data; FAQ from its JSON-LD).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Four pages: MA English, History, Political Science, Sociology | https://www.lpuonline.com/ | 2026-12-03 | FOUND | profile `:397` pageUrl MA English | MATCH |
| 2 | Fee | All four: "Actual Fee:Rs. 20,000"; "Applicable Fee:Rs. 16,400 per sem" until 5 Dec '26; includes ₹2,000 exam fee per semester; excludes ₹1,000 registration | https://www.lpuonline.com/ma-english-course-online | 2026-12-03 | FOUND | no MA fee anywhere (`:770` only lists 'MA') | DIFFERS (MAJOR: note only) |
| 3 | Duration | 2 Years, total of 4 semesters | same | 2026-12-03 | FOUND | profile `:397` '2 Years, 4 semesters' | MATCH |
| 4 | Eligibility | "Graduation in any discipline or equivalent." (all four pages) | same (FAQ JSON-LD) | 2026-12-03 | FOUND | `:763` top-level MBA text; profile `:397` matches | DIFFERS (lib); MATCH (profile) |
| 5 | Subjects | English, History, Political Science, Sociology | https://www.lpuonline.com/ | 2026-12-03 | FOUND | `:770` 'MA', no subject; profile highlight names all four | DIFFERS (subjects not named in lib) |
| 6 | Curriculum | Semester 1-4 for all four subjects (see JSON) | the four MA pages | 2026-12-03 | FOUND | profile: one line, English Sem 1 only | MISSING ON OUR SITE |
| 7 | Learning method | Weekend LIVE lectures; "LIVE + Recorded" video lectures; LMS with mobile app; master classes | MA English page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | "Exams for Online mode Programs are conducted Online. There are no Offline Exams." End-term 70%, continuous 30% | MA pages (FAQ JSON-LD) | 2026-12-03 | FOUND | `:755` examMode 'Online'; profile `:397` same | MATCH |
| 9 | Support | Placement assistance and career support (no figures recorded) | MA English page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | 2026-27 July Online(OL): History 12314, Political Science 12315, Sociology 12316, English 12338. Economics last online 2023-24 (row 9737) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:754` | MATCH (four subjects) |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 3 · UNCLEAR 0

## Notes
- The per-semester figure carries an application deadline (5 Dec '26). The marketed grant percentage is not recorded.
- Never multiply ₹16,400 into a programme total; LPU prints no MA total.
- MA Economics: DEB online only up to 2023-24 and not on the portal. Do not list it.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee (MAJOR): note only. Portal prints ₹16,400 per semester (actual ₹20,000); our site shows no MA fee. No change proposed.
- Subjects: name English, History, Political Science and Sociology.
- Eligibility: MA line "Graduation in any discipline or equivalent"; the CS/CA/CMA text is MBA-only.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
