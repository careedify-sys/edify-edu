# Verify: mody-university-online (Mody University of Science and Technology), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:10069-10170` (MCA block `:10154-10163`); no profile file; hub content `lib/data/page-content/mody-university-online-mca.json`
**Official sources read today:** None readable. https://www.modyuniversity.ac.in/ answers HTTP 307 with a JavaScript bot check (Sucuri): not bypassed. https://online.modyuniversity.ac.in/robots.txt disallows all agents ("User-agent: * / Disallow: /"). Re-checked 2026-12-03.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | www: JavaScript bot check (307); online subdomain: robots.txt disallows all | https://www.modyuniversity.ac.in/ ; https://online.modyuniversity.ac.in/robots.txt | 2026-12-03 | BLOCKED | no officialUrl | MATCH (nothing claimed) | MATCH |
| 2 | Fee | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | `:10156` "Not published"; JSON faqs.5 says not published | MATCH (nothing claimed) | MATCH |
| 3 | Duration | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | `:10157` "2 Yrs"; JSON "four semesters" | NOT PUBLISHED → FIX (same handling as MATS) | FIX |
| 4 | Eligibility | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | `:10086` top-level "50% in graduation"; JSON faqs.1 hedged | NOT PUBLISHED → FIX (drop the 50% rule on MCA pages) | FIX |
| 5 | Specialisations | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | `:10155` AI and ML, Cloud Computing, IoT, Web Technology; JSON tldr and faqs.3 list three | Keep (BLOCKED, not DIFFERS; FIX-LOG:2135 precedent) | FIX |
| 6 | Curriculum, learning, career | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | template lines `:10158-10162` | NOT PUBLISHED → FIX (hide R5 lines) | FIX |
| 7 | Exam mode | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-03 | BLOCKED | `:10080` examMode "Online" | NOT PUBLISHED → FIX (drop the line on MCA pages) | FIX |
| 8 | UGC-DEB 2026-27 | Row 11315: 2026-27, July, Online(OL), Mody University of Science and Technology, MCA. Also 313 (2025-26 OL), 10696 (2024-25), 9993 (2023-24) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:10079` approvals "UGC DEB"; JSON ugcDeb body | MATCH | MATCH |
| 9 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:10077` "A+" | n/a | n/a |

**Counts:** MATCH 4 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 4 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The hub JSON prints the name in capitals ("MODY UNIVERSITY OF SCIENCE AND TECHNOLOGY") throughout: a style defect, not a fact defect.
- lib/data/redirects.json:358-361 sends /universities/mody-university-online/m-com to the MCA hub.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- R9: no official source readable; no guide.
- Fee stays "Not published".
- Specs: keep the four (unverifiable, not shown wrong). The hub JSON spec sentences (tldr, faqs.3) stay as they are, hedged by "Confirm the live list with the university".
- Eligibility "50% in graduation" and exam mode "Online" are unsourced: drop both on MCA pages.
- Hub JSON: replace the all-caps name with "Mody University of Science and Technology" (style only; no fact change).
- No DEB gate: the 2026-27 OL row exists.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
