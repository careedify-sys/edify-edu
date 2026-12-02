# Verify: jagannath-university-online (Jagan Nath University, Jaipur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 18 of 19)
**Site record:** `lib/data.ts:7211-7248` (programDetails.MBA at `:7235`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/jagannath-university-online and https://edifyedu.in/universities/jagannath-university-online/mba
**Official sources:** **BLOCKED (robots).** The main site https://www.jagannathuniversity.org/ (robots allows) links only the on-campus MBA; no online-programme link was found. The only online portal surfaced by search, sdlju.org, has a robots.txt that disallows ClaudeBot (and anthropic-ai, Claude-Web, GPTBot and others). Nothing on sdlju.org was fetched, and its ownership is unverified. jnujaipur.ac.in is Jaipur National University, a different institution, and was not used.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | No online link on jagannathuniversity.org; sdlju.org disallows ClaudeBot | https://www.jagannathuniversity.org/ ; https://sdlju.org/robots.txt | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 2 | Fee | `:7237` '₹80K – ₹80K'; `:7224-7225` feeMin 60000 / feeMax 200000; `:7226` emiFrom 2500 | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED (no source for any figure) |
| 3 | Duration / eligibility / exam mode | `:7238` '2 Years'; `:7227` 50%; `:7221` 'Online' | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 4 | Specialisations | `:7236` Marketing, Finance, Human Resource Management, Information Technology (IT), International Business | Register names the 2026-27 programme MASTER OF BUSINESS ADMINISTRATION (GENERAL). Official specialisation list not readable | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | UNCLEAR | NOT CHECKED (see Questions) |
| 5 | UGC-DEB 2026-27 | `:7220` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION (GENERAL), Online(OL), "Jagannath University", Private University, Rajasthan. Online in 2023-24, 2024-25, 2025-26 too | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 6 | NAAC | `:7218` 'A' | JAGAN NATH UNIVERSITY (Chaksu Bypass, Tonk Road, Jaipur): A, cycle 2, CGPA 3.01, declared 28-06-2022 (r341) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 7 | NIRF | `:7217` nirf 999 (none claimed) | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (no claim) |

**Counts:** MATCH 2 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT CHECKED 5

## Notes

- Spelling: DEB says "Jagannath University", NAAC says "JAGAN NATH UNIVERSITY". Both are the Jaipur institution (DEB state Rajasthan). Our name (`:7212`) follows NAAC.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. Which URL is Jagan Nath University's own online portal? If it is sdlju.org, it refuses AI crawlers, so Rishi would need to save the MBA fee page from a browser for `unicrawl import`.
2. The register lists only "MBA (GENERAL)" for 2026-27. Where do our five specialisations come from?
