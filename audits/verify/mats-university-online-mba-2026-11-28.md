# Verify: mats-university-online (MATS University, Raipur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8923-9019` (officialUrl `:8928`, programFees `:8930`, feeBreakdown `:8931-8936`, MBA block `:8991-9000`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/mats-university-online and https://edifyedu.in/universities/mats-university-online/mba
**Blocking issue:** per the brief, matsuniversityonline.com disallows ClaudeBot in robots.txt. **BLOCKED (robots); not fetched.** The main site matsuniversity.ac.in was not used either.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | `:8928` officialUrl 'https://matsuniversityonline.com' | Not fetched | https://matsuniversityonline.com | 2026-11-28 | BLOCKED (robots) | n/a |
| 2 | Fee | `:8993` MBA fees '₹1,50,000'; `:8930` programFees mba 150000; `:8932` feeBreakdown mba list 150000, listLabel 'course fee, ₹75,000 × 2 years (2025-26 fee structure)'. Code comment (`:8924-8927`): per-year fee Rs 75,000 plus Rs 1,000 admission form fee, read 2026-10-30; "Totals below are per-year fee x programme length" | Not fetched today | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR. Note: by the record's own comment, ₹1,50,000 is a total the site computed (₹75,000 × 2), not a figure MATS prints. The house rule forbids that |
| 3 | EMI | `:8952` emiFrom 2500 | Not fetched | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 4 | Duration | `:8994` '2 Years' | Not fetched | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 5 | Eligibility | `:8953` '50% in graduation' | Not fetched | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 6 | Exam mode | `:8947` examMode 'Online' | Not fetched | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR |
| 7 | Specialisations | `:8992` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Not fetched | same | 2026-11-28 | BLOCKED (robots) | UNCLEAR (shared 7-spec template) |
| 8 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8946`) | Register row 10828: 2026-27, July, Online(OL), MATS University, "MASTER OF BUSINESS ADMINISTRATION", PG. ODL row 13347; 2025-26 Online row 3604 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:8944` 'A+' | MATS UNIVERSITY, U-0091, cycle 2, CGPA 3.3, A+, declared 30-01-2025 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 45 | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | `:8943` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 2 · BLOCKED 8. Compare: MATCH 2 · DIFFERS 0 · MISSING ON OUR SITE 0 · UNCLEAR 6 · n/a 2.

## Questions

1. MATS's ₹1,50,000 MBA total is computed by the site (₹75,000 a year × 2, per the `lib/data.ts:8924-8927` comment), which the never-add-up rule forbids. The portal blocks ClaudeBot, so it cannot be re-read by an agent. Should the site show "₹75,000 per year" plus the Rs 1,000 form fee as the 30 Oct read recorded, or can Rishi check the 2025-26 fee PDF for a printed total? (https://matsuniversityonline.com ; https://edifyedu.in/universities/mats-university-online/mba)
