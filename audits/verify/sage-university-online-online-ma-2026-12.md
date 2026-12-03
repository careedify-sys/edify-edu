# Verify: sage-university-online (SAGE University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:10171-10250` (MA block `:10217-10226`; specs `:10218`; fees `:10219`; eligibility `:10189`). No profile JSON, no officialUrl.
**Pages affected:** https://edifyedu.in/universities/sage-university-online/ma and its spec pages (e.g. `/ma/economics`, which a web search shows titled with the ₹39K-₹97K range). No `/ma/` URL for SAGE in `lib/data/valid-urls.json`.
**Official sources read today:** sitemaps of https://sageuniversity.in (523 URLs, Indore) and https://sageuniversity.edu.in (812 URLs, Bhopal). Both list only campus MA pages; neither has an online, CDOE or ODL page. Earlier probes of online.* subdomains (28 Nov) found nothing. A web search returned only aggregators, which were not used.
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | No official online MA page. DEB lists three online MA rows for "Sage University", Madhya Pradesh | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND (DEB only) | `:10195` programs includes 'MA' | MATCH (DEB only) |
| 2 | Subjects | DEB 2026-27 Online(OL): Journalism & Mass Communication (11531), Economics (11532), English Literature (11537). 2025-26: JMC 819, Economics 1051 | same | 2026-12-03 | FOUND | `:10218` 7 template specs | DIFFERS (Economics and English backed by DEB only; 5 not offered; JMC missing) |
| 3 | Fee | No official online fee found | n/a | 2026-12-03 | NOT PUBLISHED | `:10219` '₹39K – ₹97K' | DIFFERS (unbacked; drop) |
| 4 | Duration | Not published for an online MA | n/a | 2026-12-03 | NOT PUBLISHED | `:10220` '2 Years' | n/a (drop) |
| 5 | Eligibility | Not published for an online MA | n/a | 2026-12-03 | NOT PUBLISHED | `:10189` '50% in graduation' | n/a (drop) |
| 6 | Curriculum, learning, support | Not published for an online MA | n/a | 2026-12-03 | NOT PUBLISHED | none | n/a |
| 7 | Exam mode | Not published | n/a | 2026-12-03 | NOT PUBLISHED | `:10182` 'Online' | n/a (unbacked; drop) |
| 8 | NAAC | A+ for "SAGE UNIVERSITY, INDORE" (r264, cycle 1, CGPA 3.41, declared 19-12-2023); no Bhopal row | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:10179` 'A+'; city Bhopal | MATCH on grade; campus mismatch already recorded 28 Nov |

**Counts:** MATCH 2 · DIFFERS 2 · NOT PUBLISHED 4 · UNCLEAR 0

## Notes
- **Templated block:** the whole MA block is unbacked by any SAGE page. Only Economics and English (as "English Literature", 2026-27 only) appear on DEB. Political Science, Sociology, Psychology, History and Public Administration have no online row. The fee range is backed by nothing.
- Campus pages such as sageuniversity.in/Courses/master-of-arts-economics describe on-campus programmes and are not evidence of online mode.
- DEB does not say which campus (Indore or Bhopal) holds the online grant. This is already open from the 28 Nov MBA sheet; no new question added.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- offersOnlineMa = true on DEB evidence. All fee, duration, eligibility and exam facts: NOT PUBLISHED (decision: drop the lines).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
