# Verify: deen-dayal-upadhyay-gorakhpur-university-online (DDU Gorakhpur University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8620-8732` (programFees `:8628`; MBA block `:8701-8712`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/deen-dayal-upadhyay-gorakhpur-university-online and https://edifyedu.in/universities/deen-dayal-upadhyay-gorakhpur-university-online/mba
**Blocking issue:** https://ddugu.ac.in/robots.txt (Cloudflare managed) carries `User-agent: ClaudeBot` / `Disallow: /` and the same for Claude-Web. Per the brief, **BLOCKED (robots)**; no page on ddugu.ac.in was fetched. No separate online-programme domain was found.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | Not read: robots.txt disallows ClaudeBot | https://ddugu.ac.in/robots.txt | 2026-11-28 | BLOCKED (robots) | n/a |
| 2 | Fee | `:8706` MBA fees '₹52,500'; `:8628` programFees mba 52500. Code comment (`:8703-8705`): "the portal publishes no fees"; figure "founder-confirmed" 2026-08-23 | Not read | https://ddugu.ac.in/ | 2026-11-28 | BLOCKED (robots) | UNCLEAR (founder-confirmed, no official page reachable) |
| 3 | EMI | `:8643` emiFrom 1271 | Not read | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 4 | Duration | `:8707` '2 Years' | Not read | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 5 | Eligibility | `:8644` '50% in graduation' | Not read | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 6 | Exam mode | `:8638` examMode 'Online' | Not read | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 7 | Specialisations | `:8702` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Not read. The DEB register title is plain "MASTER OF BUSINESS ADMINISTRATION" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | BLOCKED (robots) | UNCLEAR (the list is the shared 7-spec template seen on other records) |
| 8 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8637`) | Register row 11490: 2026-27, July, Online(OL), Deen Dayal Upadhyay Gorakhpur University, "MASTER OF BUSINESS ADMINISTRATION", PG. ODL row 13496; 2025-26 Online row 1470 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:8635` 'A++' | DEEN DAYAL UPADHYAYA GORAKHPUR UNIVERSITY, GORAKHPUR, U-0508, cycle 2, CGPA 3.78, A++, declared 17-01-2023 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 436 | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | `:8634` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 2 · BLOCKED 8. Compare: MATCH 2 · DIFFERS 0 · MISSING ON OUR SITE 0 · UNCLEAR 6 · n/a 2.

## Notes

- `forWho` (`:8648`) says "Students in Lucknow and nearby cities"; DDU is in Gorakhpur.

## Questions

1. ddugu.ac.in disallows ClaudeBot, so no DDU MBA fact except DEB and NAAC can be checked by an agent. Can Rishi open the DDU online-MBA page in a browser and confirm duration, eligibility, exam mode and specialisations (the ₹52,500 fee is already founder-confirmed)? (https://ddugu.ac.in/ ; https://edifyedu.in/universities/deen-dayal-upadhyay-gorakhpur-university-online/mba)
