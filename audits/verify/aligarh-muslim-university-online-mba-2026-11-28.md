# Verify: aligarh-muslim-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3725-3794` (MBA block `:3751-3759`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/aligarh-muslim-university-online/mba (not fetched today).
**Blocking issue:** The CDOE portal https://cdoeamu.ac.in has robots.txt `User-agent: *` / `Disallow: /`. Recorded as BLOCKED (robots); not fetched. The AMU main-site CDOE page (https://www.amu.ac.in/centres/centre-for-distance-education/home-page, read with curl because Python cannot verify amu.ac.in's TLS chain; robots allows) links to https://cdoeamu.ac.in but prints no MBA fee, duration, eligibility or exam details.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | AMU's CDOE page links "https://cdoeamu.ac.in"; that host disallows all crawlers | https://www.amu.ac.in/centres/centre-for-distance-education/home-page | 2026-11-28 | FOUND (portal BLOCKED) | MISSING ON OUR SITE |
| 2 | Fee | `:3753` fees '₹28K – ₹40K' | Not reachable | https://cdoeamu.ac.in/ | 2026-11-28 | BLOCKED (robots) | n/a |
| 3 | EMI | `:3742` emiFrom 2500 | Not reachable | https://cdoeamu.ac.in/ | 2026-11-28 | BLOCKED (robots) | n/a |
| 4 | Duration | `:3754` '2 Years' | Not reachable | https://cdoeamu.ac.in/ | 2026-11-28 | BLOCKED (robots) | n/a |
| 5 | Eligibility | `:3743` 'Graduation with 50% marks from recognized university' | Not reachable | https://cdoeamu.ac.in/ | 2026-11-28 | BLOCKED (robots) | n/a |
| 6 | Exam mode | `:3737` examMode 'Online' | Not reachable | https://cdoeamu.ac.in/ | 2026-11-28 | BLOCKED (robots) | n/a |
| 7 | Specialisations | `:3752` ['General Management'] | Register names a single programme, "MASTER OF BUSINESS ADMINISTRATION", with no specialisation | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (register only) | MATCH (a general MBA) |
| 8 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July; Central University. Also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:3734` 'A+' | Row 462: ALIGARH MUSLIM UNIVERSITY, cycle 2, CGPA 3.35, A+, declared 10-05-2022 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | `:3731-3733` nirf 10, nirfMgt 69, nirfEng 34; approvals 'NIRF #10 (University)', 'NIRF #69 (Management)' | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (all three ranks unverified today) |
| 11 | City | `:3728` 'Aligarh', state 'Uttar Pradesh' | NAAC address: University Road, Civil Lines, Aligarh, Uttar Pradesh | NAAC xlsx row 462 | 2026-11-28 | FOUND | MATCH |

**Counts:** MATCH 4 · DIFFERS 0 · MISSING ON OUR SITE 1 · not verifiable 6

## Questions

1. cdoeamu.ac.in disallows all crawlers. Can Rishi save the current AMU online MBA prospectus or fee notice for a manual import? Until then the hub's Rs 28,000 to Rs 40,000 fee, duration, eligibility and exam mode have no reachable official source. Hub: https://edifyedu.in/universities/aligarh-muslim-university-online/mba
