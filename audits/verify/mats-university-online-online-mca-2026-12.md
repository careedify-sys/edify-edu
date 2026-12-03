# Verify: mats-university-online (MATS University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:9913-10008` (MCA block `:9990-9999`); no profile file; hub content `lib/data/page-content/mats-university-online-mca.json`
**Official sources read today:** None readable. https://matsuniversityonline.com/robots.txt and https://matsuniversity.ac.in/robots.txt both carry "User-agent: ClaudeBot / Disallow: /" (re-checked 2026-12-03). Honoured: no page fetched.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | robots.txt disallows ClaudeBot on both official domains | https://matsuniversityonline.com/robots.txt ; https://matsuniversity.ac.in/robots.txt | 2026-12-03 | BLOCKED | `:9918` officialUrl https://matsuniversityonline.com | MATCH (URL only) | MATCH |
| 2 | Fee | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | `:9992` fees "Not published"; no programFees.mca; JSON faq says not published | MATCH (nothing claimed) | MATCH |
| 3 | Duration | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | `:9993` "2 Yrs"; JSON "two-year programme across four semesters" | NOT PUBLISHED → FIX (hub JSON semester claim unsourced; see Decisions) | FIX |
| 4 | Eligibility | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | `:9942` top-level "50% in graduation"; JSON faqs.1 maths/CS line (hedged) | NOT PUBLISHED → FIX (drop the 50% rule on MCA pages) | FIX |
| 5 | Specialisations | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | `:9991` ["General"] | MATCH (nothing beyond General claimed) | MATCH |
| 6 | Curriculum, learning, career | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | template lines `:9994-9998` | NOT PUBLISHED → FIX (hide R5 lines) | FIX |
| 7 | Exam mode | Not read (blocked) | https://matsuniversityonline.com/robots.txt | 2026-12-03 | BLOCKED | `:9936` examMode "Online" | NOT PUBLISHED → FIX (drop the line on MCA pages) | FIX |
| 8 | UGC-DEB 2026-27 | Row 10829: 2026-27, July, Online(OL), MATS University, MCA. Also 13349 (2026-27 ODL), 1373 (2025-26 OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:9935` approvals "UGC DEB"; JSON ugcDeb body | MATCH | MATCH |
| 9 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:9933` "A+" | n/a | n/a |

**Counts:** MATCH 4 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 4 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- Other domains tried in the BCA run (matsuniversity.in, mats.ac.in, online.matsuniversity.ac.in) do not resolve; not retried.
- MATS holds both an Online(OL) and an ODL MCA row for 2026-27.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- R9: no official source can be read, so no guide is written.
- Fee stays "Not published"; nothing to suppress.
- Specs: keep ["General"] (BLOCKED is not DIFFERS; FIX-LOG precedent at audits/FIX-LOG.md:2135).
- Eligibility "50% in graduation" and exam mode "Online" are unsourced: drop both lines on MCA pages (neutral examUnknownLine).
- Hub JSON: faqs.2 and tldr state "two-year ... four semesters" without a source; keep "two-year" (the DEB row is a PG MCA and the AICTE MCA norm is two years) only if the writer can cite aicte-india.org, otherwise reword to "a postgraduate MCA". faqs.1 eligibility is already hedged; keep.
- No DEB gate: the 2026-27 OL row exists.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
