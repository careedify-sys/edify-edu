# Verify: maharshi-dayanand-university-online (Maharshi Dayanand University, Rohtak), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:9793-9852` (MA block `:9828-9837`; specs `:9829`; fees `:9830`; eligibility `:9810`); `data/university-profiles/maharshi-dayanand-university-online.json:129` programmes.MA
**Pages affected:** https://edifyedu.in/universities/maharshi-dayanand-university-online/ma plus `/ma/english`, `/ma/political-science`, `/ma/psychology` and `/ma/sociology` (in `lib/data/valid-urls.json`). Live pages not fetched.
**Official sources read today:** CDOE page https://mdu.ac.in/Department/OfficeMain.aspx?Dept=43 ; CDOE Prospectus 2026-27 PDF https://mdu.ac.in/UpFiles/UpPdfFiles/2026/Aug/4_08-07-2026_14-30-05_CDOE%20Prospectus%202026-27.pdf (pdftotext).
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | "Programs offered through Online Mode": five Master of Arts programmes | Prospectus 2026-27 p.12 | 2026-12-03 | FOUND | `:9816` programs includes 'MA' | MATCH |
| 2 | Subjects | Online: Hindi, Political Science, Public Administration, Economics, History. English, Sanskrit, JMC are ODL only | Prospectus p.12; CDOE page | 2026-12-03 | FOUND | `:9829` English, Political Science, Sociology, Psychology, Economics, History, Public Administration | DIFFERS (4 of 7 backed; English ODL only; Sociology, Psychology not offered; Hindi missing) |
| 3 | Fee | Online Mode: "Total Fee per Annum (For Indian Students)" 28451 for each online M.A.; foreign 168206 | Prospectus p.21 | 2026-12-03 | FOUND | `:9830` '₹48K – ₹117K' | DIFFERS |
| 4 | Duration | Two years | Prospectus p.12 | 2026-12-03 | FOUND | `:9831` '2 Years' | MATCH |
| 5 | Eligibility | Bachelor Degree in any discipline, at least 45% aggregate (42.75% for listed Haryana categories) | Prospectus p.13-14 | 2026-12-03 | FOUND | `:9810` '50% in graduation'; profile `:140` 'NOT FOUND' | DIFFERS |
| 6 | Curriculum | Online-programme scheme of examinations prints Sem I-IV course titles (see JSON). Hindi titles in a legacy font, not extractable | Prospectus pp.77-84 | 2026-12-03 | FOUND (Hindi NOT PUBLISHED) | none | MISSING ON OUR SITE |
| 7 | Learning method | Own LMS; "contact programmes and online sessions"; Student Support Services Camps | Prospectus pp.5, 17 | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Each course: Assignment 30 + Term End Examination 70. Proctoring/centre not stated | Prospectus pp.77-84 | 2026-12-03 | FOUND (partial) | `:9804` 'Online' | DIFFERS (online exam not stated; drop 'Online') |
| 9 | UGC-DEB online MA 2026-27 | July Online(OL): Hindi 4941, History 10822, Political Science 10823, Economics 10824, Public Administration 12361. English only ODL (13740) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 10 | NAAC | No MDU row on the NAAC valid list as on 14-08-2025; mdu.ac.in states A+ with no cycle or date | audits/naac-audit-2026-11-19.md row 117 | 2026-11-19 | NOT LISTED | `:9801` 'A+' | n/a (existing audit Q42) |

**Counts:** MATCH 3 · DIFFERS 5 · MISSING ON OUR SITE 2 · UNCLEAR 0

## Notes
- **Templated block:** the template lists 4 real online subjects, plus English (ODL only) and Sociology and Psychology (not offered). The ₹48K-₹117K range is unbacked; the real fee is 28451 a year.
- valid-urls.json `/ma/english`, `/ma/psychology` and `/ma/sociology` point to programmes MDU does not run online.
- Already-admitted students pay 27120 a year (Indian) in the online table. New 2026-27 entrants pay 28451.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: per annum as printed; never double it into a programme total.
- English: treat as not online (debOnline false). It is distance (ODL) only.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
