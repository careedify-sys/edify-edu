# Verify: guru-ghasidas-vishwavidyalaya-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3271-3351` (MBA block `:3295-3304`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/guru-ghasidas-vishwavidyalaya-online/mba (not fetched today).
**Blocking issue:** ggu.ac.in (including https://www.ggu.ac.in/cdoe-programs and the CDOE brochure PDFs) serves a Cloudflare-managed robots.txt that disallows ClaudeBot. Recorded as BLOCKED (robots); not fetched.
**Other official source read:** GGV CDOE admission portal on the Samarth platform, https://ggvcdoeadm.samarth.edu.in/index.php/site/programme (robots allows both agents). It carries the support address support.cdoe@ggv.ac.in. I could not confirm from ggu.ac.in that it links this portal, because ggu.ac.in is blocked.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED (nirfindia.org robots.txt HTTP 403).

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | CDOE programme page is on ggu.ac.in (blocked). Admission runs on ggvcdoeadm.samarth.edu.in | https://www.ggu.ac.in/cdoe-programs ; https://ggvcdoeadm.samarth.edu.in/index.php/site/programme | 2026-11-28 | BLOCKED (robots) | MISSING ON OUR SITE (no portal URL recorded) |
| 2 | Programme name and intake | Hub calls it Online MBA | Samarth lists "MASTER OF BUSINESS ADMINISTRATION (MANAGEMENT)", admission window 01 Sep 2025 to 15 Oct 2025, status Closed (2025-26 cycle) | https://ggvcdoeadm.samarth.edu.in/index.php/site/programme | 2026-11-28 | FOUND | MATCH (name); no 2026-27 window listed |
| 3 | Fee | `:3297` fees '₹147K – ₹147K' | Fee is published on ggu.ac.in only | https://www.ggu.ac.in/cdoe-programs | 2026-11-28 | BLOCKED (robots) | n/a (not verifiable) |
| 4 | EMI | `:3286` emiFrom 2500 | Not reachable | https://www.ggu.ac.in/cdoe-programs | 2026-11-28 | BLOCKED (robots) | n/a |
| 5 | Duration | `:3298` '2 Years' | Not reachable | https://www.ggu.ac.in/cdoe-programs | 2026-11-28 | BLOCKED (robots) | n/a |
| 6 | Eligibility | `:3287` 'Graduation with 50% marks from recognized university' | Not reachable (Samarth FAQ page prints no eligibility) | https://ggvcdoeadm.samarth.edu.in/index.php/faq/index | 2026-11-28 | BLOCKED (robots) | n/a |
| 7 | Exam mode | `:3281` examMode 'Online' | Not reachable | https://www.ggu.ac.in/cdoe-programs | 2026-11-28 | BLOCKED (robots) | n/a |
| 8 | Specialisations | `:3296` ['Marketing', 'Finance', 'Human Resource Management'] | Register names one programme only: "MASTER OF BUSINESS ADMINISTRATION (GENERAL)". Samarth: "(MANAGEMENT)". No specialisation list reachable | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (register only) | DIFFERS (site names 3 tracks; register and admission portal name a single general MBA) |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", Online(OL), 2026-27, Session July; Central University. Also Online in 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:3278` 'A++' | Row 51: GURU GHASIDAS VISHWAVIDYALAYA, BILASPUR, cycle 2, CGPA 3.62, A++, declared 25-04-2024 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:3277` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 12 | City | `:3274` city '' | NAAC address: Koni, Bilaspur, Chhattisgarh | NAAC xlsx row 51 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Bilaspur) |

**Counts:** MATCH 3 · DIFFERS 1 · MISSING ON OUR SITE 2 · not verifiable 6

## Questions

1. ggu.ac.in disallows ClaudeBot, so the GGV online MBA fee, duration, eligibility and exam mode cannot be read by this checker. Can Rishi save the current CDOE MBA fee page or 2026 brochure from https://www.ggu.ac.in/cdoe-programs for a manual import?
2. The hub shows Rs 1,47,000 and three specialisations. Neither is confirmed by any reachable official source. Hold both until the brochure is read?
