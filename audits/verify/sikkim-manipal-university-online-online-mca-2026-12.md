# Verify: sikkim-manipal-university-online (Sikkim Manipal University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1971-2080` (programFees `:1977`; MCA block `:2021-2029`); profile programmes.MCA
**Official sources:** BLOCKED. onlinemanipal.com (Cloudflare 403, per brief) and smu.onlinemanipal.com (robots.txt 403) were not fetched. https://www.smu.edu.in/ and https://www.smu.edu.in/ugc-mandatory-disclosure.php were fetched; both only link out to onlinemanipal.com for the online MCA.
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Only reachable on onlinemanipal.com, which blocks this agent | https://www.smu.edu.in/ | 2026-12-03 | BLOCKED | `:1974` officialUrl onlinemanipal.com | NOT PUBLISHED (blocked; decided below) |
| 2 | Fee | - | - | 2026-12-03 | BLOCKED | `:1977` mca 110000; `:2023` '₹1.1L' | MAJOR: note only, not checked |
| 3 | Duration | - | - | 2026-12-03 | BLOCKED | `:2024` '2 Yrs' | NOT PUBLISHED |
| 4 | Eligibility | - | - | 2026-12-03 | BLOCKED | `:1996` 'Graduation with 50% marks...' (MBA-style) | NOT PUBLISHED (drop) |
| 5 | Specialisations | - | - | 2026-12-03 | BLOCKED | `:2022` ['General'] | NOT PUBLISHED (keep General) |
| 6 | Exam mode | - | - | 2026-12-03 | BLOCKED | `:1990` 'Online' | NOT PUBLISHED (drop) |
| 7 | Career support | - | - | 2026-12-03 | BLOCKED | `:2027` 8 employers | NOT PUBLISHED (drop) |
| 8 | UGC-DEB 2026-27 | Row 12337: 2026-27, July, Online(OL), "Sikkim- Manipal University", MCA. Also 4345 (2025-26), 81, 320 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 9 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:1987` 'A+' | not checked |

**Counts:** MATCH 1 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 7 · UNCLEAR 0 (fee not checked, NAAC not checked)

## Notes
- The register spells the name "Sikkim- Manipal University" for 2025-26 and 2026-27, so a plain "sikkim manipal" search of the MCA-only CSV misses rows 4345 and 12337.
- The profile file holds eligibility, duration and specialisation values from an earlier onlinemanipal read. They cannot be re-checked today and are not treated as verified.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Row 1: blocked by Cloudflare, never bypassed. No guide.
- Fee (MAJOR): FIX-LOG note that it could not be re-checked; no change.
- Drop the MBA-style eligibility, exam-mode and employer lines from MCA pages. Keep specs ['General'].
- DEB 2026-27 online row present: no gating.
- Guide-ready: no. No rows added to audits/QUESTIONS-FOR-RISHI.md.
