# Verify: jain-university-online (JAIN Deemed-to-be University, JAIN Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:410-557` (`programs` `:466` includes 'MA'; no programDetails.MA block; no programFees.ma); `data/university-profiles/jain-university-online.json:285` programmes.MA
**Official sources read today:** https://onlinejain.com/online-ma and https://onlinejain.com/online-ma/jainology-comparative-religions-philosophy (WebFetch, then Obscura `--obey-robots` text and HTML; semester 2-4 from the page's own data; FAQ from its JSON-LD); https://onlinejain.com/all-programs (links).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA hub with one elective card | https://onlinejain.com/online-ma | 2026-12-03 | FOUND | profile `:285` pageUrl same | MATCH |
| 2 | Fee | "Total MA Fees" ₹15,000, pay one-time. Additional: ₹2,500 one-time registration + ₹1,500 per year examination fee | https://onlinejain.com/online-ma/jainology-comparative-religions-philosophy | 2026-12-03 | FOUND | no MA fee anywhere (`:466` only lists 'MA') | DIFFERS (MAJOR: note only) |
| 3 | Duration | 2 Years; maximum not printed | same | 2026-12-03 | FOUND | profile `:285` '2 years' | MATCH |
| 4 | Eligibility | Three-year bachelor's in any stream from a UGC-recognised university; final-semester students may apply; no % | same | 2026-12-03 | FOUND | `:460` 'Graduation with 50% marks' (top-level); profile null | DIFFERS |
| 5 | Subjects | One: Jainology, Comparative Religion and Philosophy | https://onlinejain.com/online-ma | 2026-12-03 | FOUND | `:466` 'MA' with no subject; profile highlight names Jainology | DIFFERS (subject not named in lib) |
| 6 | Curriculum | Semester 1-4, five courses each (see JSON) | elective page | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Learning method | "Live + Recorded Classes"; live classes on weekends; discussion forums; 1:1 mentorship | elective page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Only "Flexible Assessments & Examinations". NOT PUBLISHED (decision: drop the line) | elective page | 2026-12-03 | NOT FOUND | `:453` examMode 'Online' (top-level) | NOT PUBLISHED |
| 9 | Support | Career Readiness Program (resume, LinkedIn, interview prep); batch owner support | elective page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | 2026-27 July Online(OL): Jainology 12440; also English 12434, JMC 12435, Economics 12436, Public Policy 12437 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:452` | MATCH (Jainology); four DEB subjects not offered on portal |

**Counts:** MATCH 3 · DIFFERS 3 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- DEB entitles five online MA subjects for 2026-27, but the portal sells only Jainology. Do not list English, JMC, Economics or Public Policy as offered.
- The ₹15,000 figure sits beside an early-bird banner. The figure is recorded as printed; the offer is not.
- The registration and per-year exam fees are outside the printed total. Do not add them up.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee (MAJOR): note only. Portal prints "Total MA Fees" ₹15,000 plus ₹2,500 registration and ₹1,500 a year exam fee; our site shows no MA fee. No change proposed.
- Subjects: name the single subject, Jainology, Comparative Religion and Philosophy.
- Eligibility: MA line should be "three-year bachelor's, any stream", no 50% floor.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
