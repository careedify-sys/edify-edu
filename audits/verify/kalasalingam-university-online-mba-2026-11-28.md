# Verify: kalasalingam-university-online (KARE), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 14 of 19)
**Site record:** `lib/data.ts:6893-6935` (programDetails.MBA at `:6918`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/kalasalingam-university-online and https://edifyedu.in/universities/kalasalingam-university-online/mba
**Official sources:** **BLOCKED (robots).** The main site https://www.kalasalingam.ac.in/ has no online-MBA page; its footer link `/centre-for-distance-and-online-education/` returns 404 today. https://online.kalasalingam.ac.in/ 301-redirects to https://apply.kalasalingam.ac.in/, whose robots.txt names ClaudeBot (with GPTBot and others) in a group that disallows `/`, allowing only a few exact paths with `$` anchors. The toolkit's robots check (stdlib parser plus wildcard matcher, both must allow) refuses `/` and `/ol-odl-application-form`, so nothing was fetched. `/programs/mba/` on the main site is the on-campus MBA and was not used.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | No online page on kalasalingam.ac.in (CDOE link 404); apply.kalasalingam.ac.in disallows ClaudeBot | https://www.kalasalingam.ac.in/centre-for-distance-and-online-education/ ; https://apply.kalasalingam.ac.in/robots.txt | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 2 | Fee | `:6920` '₹1,30,000'; `:6907-6908` feeMin 60000 / feeMax 200000 | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED (no source for ₹1,30,000; feeMin/feeMax are placeholders) |
| 3 | EMI | `:6909` emiFrom 2500 | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 4 | Duration / eligibility / exam mode | `:6921` '2 Years'; `:6910` 50%; `:6904` 'Online' | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 5 | Specialisations | `:6919` Marketing, Finance, Human Resource Management, Operations Management, Systems, Business Analytics | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 6 | UGC-DEB 2026-27 | `:6903` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION, Online(OL), "Kalasalingam Academy of Research and Higher Education". Online every year since 2021-22 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 7 | NAAC | `:6901` 'A++' | KALASALINGAM ACADEMY OF RESEARCH AND EDUCATION: A++, cycle 3, CGPA 3.51, declared 14-02-2024 (r375) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 8 | NIRF | `:6899-6900` nirf 28, nirfEng 33; badge `:6930` 'NIRF #28 (University)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 2 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT CHECKED 6

## Notes

- Name differs between regulators: DEB "...Research and Higher Education", NAAC "...Research and Education". Our record (`:6894`) follows NAAC.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. KARE's online-admission host refuses AI crawlers, and the main site has no online-MBA page. Can Rishi save the online MBA fee and programme page from a browser for `unicrawl import`? Until then, every MBA fee, EMI, eligibility and specialisation value on this record is unsourced.
