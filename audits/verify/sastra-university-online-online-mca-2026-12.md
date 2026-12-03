# Verify: sastra-university-online (SASTRA Deemed University (Shanmugha Arts, Science, Technology & Research Academy)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:5471-5513`: programs ["MBA"] (`:5495`), no programDetails.MCA. Manifest rows `lib/data/programs-manifest.json` [839]-[841] (mca: artificial-intelligence-data-science, cyber-security, full-stack-development). `next.config.js:149` 301s /universities/sastra-university-online/mca to the university page
**Official sources read today:** https://online.sastra.edu/ is unreachable (connection fails, HTTP 000, re-tried today). https://www.sastra.edu/ (reachable) links to online.sastra.edu for online programmes; https://dde.sastra.edu/ 302s to online.sastra.edu. No MCA page read.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Portal online.sastra.edu unreachable; main site links only to the portal | https://online.sastra.edu/ ; https://www.sastra.edu/ | 2026-12-03 | BLOCKED | no officialUrl | n/a | n/a |
| 2 | What is live on our site | Hub /mca: 308 to /universities/sastra-university-online (live check today). Spec URLs /mca/{artificial-intelligence-data-science, cyber-security, full-stack-development}: 404 (live check today). getProgramSpecParams skips them because programDetails.MCA is absent | - | 2026-12-03 | FOUND | `:5495` programs ["MBA"]; next.config.js:149; audits/unlisted-spec-pages-2026-10-29.csv | MATCH (nothing about an MCA is printed) | MATCH |
| 3 | Fee, duration, eligibility, specs, curriculum, exam | Not read (portal unreachable) | https://online.sastra.edu/ | 2026-12-03 | BLOCKED | none printed | NOT PUBLISHED (nothing to fix) | FIX |
| 4 | UGC-DEB 2026-27 | Row 11264: 2026-27, July, Online(OL), Shanmugha Arts, Science, Technology & Research Academy, MCA. Also 4374 (2025-26 OL), 10765, 8626, 1448, 3590 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | not shown for MCA | n/a | n/a |
| 5 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:5480` "A++" | n/a | n/a |

**Counts:** MATCH 1 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 3

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The register confirms SASTRA is entitled to run an online MCA in 2026-27, but no official MCA page could be read for fee, eligibility or structure.
- The three manifest spec slugs have no source (they look like template slugs) and were already 404 before this check.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- No change. Adding MCA to u.programs would create a new hub and spec URLs: blocked by the content freeze (no new programme pages until 9 Jan 2027) and by the absence of any readable official MCA fact.
- Keep the next.config.js:149 hub 301. The three spec URLs stay 404: they never served content, and a 301 would need an allowlist change for no traffic (2026-10-29 audit already classed them hub-gated, 404).
- No guide. Revisit after 9 Jan 2027 if online.sastra.edu becomes reachable.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
