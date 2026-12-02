# Verify: mody-university-online (Mody University of Science and Technology), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:9079-9180` (MBA block `:9154-9163`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/mody-university-online and https://edifyedu.in/universities/mody-university-online/mba
**Blocking issues:**
- https://www.modyuniversity.ac.in/ answers every request with a Sucuri CloudProxy JavaScript challenge (HTTP 307, "Javascript is required"). That is a bot check; per the brief it was **not bypassed**. Status **BLOCKED (bot check)**.
- https://online.modyuniversity.ac.in/ exists. Its robots.txt has a block naming ClaudeBot, Claude-Web and Claude-User (and other AI agents) with `Disallow: /`, and allows only the exact home page (`Allow: /$`), robots.txt and the application-form paths. Programme and fee pages are therefore **BLOCKED (robots)**. A fetch of the home page alone was attempted and refused by this session's permission check, so it was not read. Whether this subdomain is the online-programmes portal could not be confirmed.
- A web search for an official Mody online portal returned only aggregator pages, which were not used.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | Not confirmed (main site behind a JS challenge; online subdomain robots-disallowed) | https://www.modyuniversity.ac.in/ ; https://online.modyuniversity.ac.in/robots.txt | 2026-11-28 | BLOCKED (bot check / robots) | n/a |
| 2 | Fee | `:9156` '₹75K – ₹180K'; `:9093-9094` feeMin 75000 / feeMax 180000 | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR (the range is the shared placeholder also on GEU, DAVV, MKU and Jamia records) |
| 3 | EMI | `:9095` emiFrom 3125 | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 4 | Duration | `:9157` '2 Years' | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 5 | Eligibility | `:9096` '50% in graduation' | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 6 | Exam mode | `:9090` examMode 'Online' | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 7 | Specialisations | `:9155` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Not read | same | 2026-11-28 | BLOCKED | UNCLEAR (shared 7-spec template) |
| 8 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:9089`) | Register row 11314: 2026-27, July, Online(OL), Mody University of Science and Technology, Private University, Rajasthan, "MASTER OF BUSINESS ADMINISTRATION", PG. 2025-26 Online row 1184 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:9087` 'A+' | MODY UNIVERSITY OF SCIENCE AND TECHNOLOGY, U-0412, cycle 1, CGPA 3.43, A+, declared 14-06-2022 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 326 | 2026-11-28 | FOUND | MATCH |
| 10 | City | `:9083` 'Jaipur' | NAAC address: NH 52, Lakshmangarh, Dist - Sikar, Rajasthan | naac.gov.in xlsx Sl 326 | 2026-11-28 | FOUND | DIFFERS (Lakshmangarh, Sikar district, not Jaipur) |
| 11 | NIRF | `:9086` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 3 · BLOCKED 8. Compare: MATCH 2 · DIFFERS 1 (row 10) · MISSING ON OUR SITE 0 · UNCLEAR 6 · n/a 2.

## Questions

1. Mody University's main site sits behind a Sucuri JavaScript challenge and online.modyuniversity.ac.in disallows Claude agents, so no MBA fact beyond DEB and NAAC could be read. Can Rishi open the Mody online-MBA page in a browser and record fee, duration, eligibility, exam mode and specialisations? (https://www.modyuniversity.ac.in/ ; https://online.modyuniversity.ac.in/)
2. The record's city is Jaipur, but NAAC gives Lakshmangarh, Sikar district. Should `city` change? (https://edifyedu.in/universities/mody-university-online)
