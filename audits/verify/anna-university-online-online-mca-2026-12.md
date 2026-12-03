# Verify: anna-university-online (Anna University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:6828-6873` (officialUrl `:6831`, examMode `:6844`, MBA eligibility `:6851`, programs `:6857` ['MBA', 'MCA']). No `programDetails.MCA` block, no MCA fee. `lib/content.ts:3645-3650` MCA sem1-sem4 syllabus (unsourced). `data/university-profiles/anna-university-online.json` programmes.MCA pageUrl null ("no online MCA page on the portal"). No MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://onlinecde.annauniv.edu/ (home) and https://onlinecde.annauniv.edu/mod/page/view.php?id=46 ("Programme Offered"), scraping-env polite_get and WebFetch, robots obeyed.
**Regulators:** UGC-DEB full register (deb.csv) searched by "Anna" and "COMPUTER APPLICATION", fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online MCA page | None. "Programme Offered" lists only "MBA (Online)": MBA Business Analytics and MBA General Management | https://onlinecde.annauniv.edu/mod/page/view.php?id=46 | 2026-12-03 | NOT FOUND | programs `:6857` includes 'MCA' | FIX (no online MCA exists) |
| 2 | Where the MCA sits | Home page: MBA, MCA and M.Sc. (CS) offered "through Distance mode from the year 2007" | https://onlinecde.annauniv.edu/ | 2026-12-03 | FOUND | MCA presented as an online programme | FIX |
| 3 | UGC-DEB 2026-27 | No Online(OL) MCA row in any year. 2026-27 Online rows are MBA only (11349 General Management, 11350 Business Analytics). MCA appears only as ODL: row 12720 (2026-27), 4352 (2025-26), 8386 (2024-25) and earlier ODL rows | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | MCA hub implies online entitlement | FIX (gate) |
| 4 | Fee | No online MCA fee (no online MCA) | https://onlinecde.annauniv.edu/ | 2026-12-03 | NOT FOUND | no MCA fee on record | MATCH (nothing printed) |
| 5 | Eligibility | No online MCA rule | same | 2026-12-03 | NOT FOUND | MCA hub does not print `:6851` (MBA rule) | MATCH |
| 6 | Curriculum | No online MCA curriculum | same | 2026-12-03 | NOT FOUND | `lib/content.ts:3645-3650` sem1-sem4 lists | FIX (unsourced; suppress) |
| 7 | Exam mode | Not applicable (no online MCA) | - | 2026-12-03 | NOT FOUND | `:6844` 'Online' (MBA) | FIX on MCA pages (neutral line or gated) |
| 8 | NAAC | not checked | - | - | NOT CHECKED | `:6841` 'A++' | - |

**Counts:** MATCH 2 · FIX 5 · UNCLEAR 0

## Decisions
- No online MCA in the portal and no Online(OL) MCA row in any year of the full register; the MCA is a distance (ODL) programme. Decision: gate `/universities/anna-university-online/mca` (and any MCA spec URLs) as mode-unverified under the R6 analogue: noindex, no approval claim, status line "the UGC-DEB register lists Anna University's MCA under ODL only for 2026-27". Do not add a guide.
- Writers may instead propose R7-style removal (MCA off `programs`, 301 to the university page) if the gate cannot express "ODL only"; either way no online MCA content is published.
- `lib/content.ts:3645` syllabus: no online source, stop printing it.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
