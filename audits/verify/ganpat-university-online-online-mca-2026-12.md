# Verify: ganpat-university-online (Ganpat University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:6317-6380 (MCA block :6352-6361; examMode :6328; eligibility :6334). No officialUrl, no profile JSON, no hub content JSON.
**Official sources read today:** The online portal ganpatuniversity.online (linked from www.ganpatuniversity.ac.in) has robots.txt "User-Agent: * / Disallow: /". Nothing fetched from it. The main-site sitemap lists only campus MCA pages, which are not the online programme.
**Blocked / not read:** https://ganpatuniversity.online/ (robots.txt Disallow: / for all agents)
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online portal exists (linked from main site) but robots.txt disallows all crawling | https://ganpatuniversity.online/ ; https://www.ganpatuniversity.ac.in/ | 2026-12-03 | BLOCKED | no officialUrl | UNCLEAR, decided: no guide |
| 2 | Fee | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | :6354 fees "₹97K" | NOT PUBLISHED (no source) |
| 3 | Duration | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | :6355 "2 Yrs" | NOT PUBLISHED |
| 4 | Eligibility | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | top-level :6334 "Graduation with 50% marks from recognized university" (MBA-style) | NOT PUBLISHED (no source) |
| 5 | Specialisations | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | :6353 ["General"] | NOT PUBLISHED |
| 6 | Curriculum | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | none | NOT PUBLISHED |
| 7 | Exam mode | Not read. Main-site "online examination guidelines" page is for campus students | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | :6328 "Online" | NOT PUBLISHED |
| 8 | Career support | Not read | https://ganpatuniversity.online/ | 2026-12-03 | BLOCKED | :6356-6360 roles, topCompanies | NOT PUBLISHED |
| 9 | UGC-DEB 2026-27 | Row 10844: 2026-27, July, Online(OL), Ganpat University, MCA. 2025-26 OL row 4469 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :6327 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 10 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :6325 "A" | NOT CHECKED |

**Counts:** MATCH 1 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 7 · UNCLEAR 1 · NOT CHECKED 1

## Notes
- Same block as the 28 Nov MBA sheet (audits/verify/ganpat-university-online-mba-2026-11-28.md).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Portal blocked by robots: no guide (R9). The online MCA exists per DEB row 10844, so the hub stays as is (no gate).
- Unsourced values: suppress fee ₹97K (R2 suppression path), drop exam mode "Online" (R1), and stop the MBA-style eligibility fallback on the MCA hub (print no eligibility line).
- Template roles, employers, internship, "recognised for corporate hiring": hide (R5).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
