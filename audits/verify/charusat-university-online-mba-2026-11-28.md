# Verify: charusat-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3874-3946` (MBA block `:3899-3908`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/charusat-university-online/mba (not fetched today).
**Blocking issue:** The online portal https://charusat.online (including /programs/mba.html) serves a Cloudflare-managed robots.txt that disallows ClaudeBot. Recorded as BLOCKED (robots); not fetched. The main site https://www.charusat.ac.in/ and https://www.charusat.ac.in/online-education (robots allows) link "Online Programmes" to https://charusat.online/ but print no online MBA fee, duration, eligibility or exam details.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | charusat.ac.in links "Online Programmes" to https://charusat.online/ ; it also links a "UGC OL Application (MBA/MCA)" document (Google Drive, not read) | https://www.charusat.ac.in/online-education | 2026-11-28 | FOUND (portal BLOCKED) | MISSING ON OUR SITE |
| 2 | Fee | `:3901` fees '₹75K – ₹150K' | Not reachable | https://charusat.online/programs/mba.html | 2026-11-28 | BLOCKED (robots) | n/a |
| 3 | EMI | `:3890` emiFrom 2500 | Not reachable | same | 2026-11-28 | BLOCKED (robots) | n/a |
| 4 | Duration | `:3902` '2 Years' | Not reachable | same | 2026-11-28 | BLOCKED (robots) | n/a |
| 5 | Eligibility | `:3891` 'Graduation with 50% marks from recognized university' | Not reachable | same | 2026-11-28 | BLOCKED (robots) | n/a |
| 6 | Exam mode | `:3885` examMode 'Online' | Not reachable | same | 2026-11-28 | BLOCKED (robots) | n/a |
| 7 | Specialisations | `:3900` ['Marketing Management', 'Finance', 'HR Management'] | Register names a single programme: "MASTER OF BUSINESS ADMINISTRATION (GENERAL)" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (register only) | DIFFERS (site names 3 tracks; register is a general MBA) |
| 8 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", Online(OL), 2026-27, Session July; "Charotar University of Science & Technology", Private University. Also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:3882` 'A+' | Row 101: CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY, cycle 2, CGPA 3.26, A+, declared 12-07-2022 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | `:3881` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 11 | City | `:3878` city '' | NAAC address: CHARUSAT Campus, Changa, Anand, Gujarat | NAAC xlsx row 101 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Changa, Anand) |

**Counts:** MATCH 2 · DIFFERS 1 · MISSING ON OUR SITE 2 · not verifiable 6

## Notes

- The I2IM PDFs on iiim.charusat.ac.in describe the on-campus MBA, not the online one. They were not used.

## Questions

1. charusat.online disallows ClaudeBot. Can Rishi save the online MBA page or brochure from https://charusat.online/programs/mba.html for a manual import? The hub's Rs 75,000 to Rs 1,50,000 range and three specialisations have no reachable official source.
