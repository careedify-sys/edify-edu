# Verify: karnataka-state-open-university-online (Karnataka State Open University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:3359-3451`; programs `:3382` lists MCA; **no programDetails.MCA block**; top-level examMode `:3370` 'Online', eligibility `:3376` MBA-style.
**Official sources:** BLOCKED. robots.txt on www.ksoumysuru.ac.in and onlineprogramme.ksoumysuru.ac.in (re-read today) carries "User-agent: ClaudeBot / Disallow: /". Nothing else was fetched.
**Regulators:** UGC-DEB register copy fetched 2026-12-03; full deb.csv searched by "Karnataka State Open" and "COMPUTER APPLICATION". NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | robots.txt disallows ClaudeBot | https://onlineprogramme.ksoumysuru.ac.in/robots.txt | 2026-12-03 | BLOCKED | no officialUrl | NOT PUBLISHED |
| 2 | Fee | Not read | same | 2026-12-03 | BLOCKED | no MCA fee; top-level 60000-200000 placeholder | NOT PUBLISHED |
| 3 | Duration / eligibility / specs / syllabus | Not read | same | 2026-12-03 | BLOCKED | `:3376` 'Graduation with 50% marks' (top-level) | NOT PUBLISHED |
| 4 | Exam mode | Not read | same | 2026-12-03 | BLOCKED | `:3370` 'Online' | NOT PUBLISHED (FIX: drop the line) |
| 5 | UGC-DEB 2026-27 | Row 13180: 2026-27, July, ODL, MCA. Also ODL 1310 (2025-26), 8237 (2024-25), 10413 (2023-24). No Online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | MCA listed as an online programme | DIFFERS (FIX: gate) |

**Counts:** MATCH 0 · DIFFERS 1 · MISSING ON OUR SITE 0 · NOT PUBLISHED 4 · UNCLEAR 0

## Decisions (no questions for Rishi)
- No Online(OL) MCA row for 2026-27 (ODL only in every year). Non-major: gate the MCA hub and any MCA spec pages as mode-unverified (R6): noindex, no approval claim, status line that the register lists no online MCA for 2026-27.
- No guide (R9: official site blocked by robots, not bypassed).
- The unsourced "Online" exam mode, MBA-style eligibility and placeholder fee must not print on MCA pages.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
