# Verify: karnataka-state-open-university-online (KSOU), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:3068-3157` (MBA block `:3092-3100`) · **Live pages:** https://edifyedu.in/universities/karnataka-state-open-university-online and `/mba` (not re-fetched)
**Official sources:** **BLOCKED (robots).** https://www.ksoumysuru.ac.in/robots.txt and https://onlineprogramme.ksoumysuru.ac.in/robots.txt both contain "User-agent: ClaudeBot / Disallow: /" (Cloudflare-managed). The main site also answered HTTP 403 to the honest UA. Neither host was fetched beyond robots.txt. The online-programmes host (and its prospectus at /documents/KSOU_Online_Programmes_Prospectus.pdf) was identified from a search-result URL only; its content was not read.
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | Online programmes host appears to be onlineprogramme.ksoumysuru.ac.in (same university domain); not fetched | https://onlineprogramme.ksoumysuru.ac.in/robots.txt | 2026-11-28 | BLOCKED | UNCLEAR |
| 2 | Fee | pd.fees '₹80K – ₹80K' (`:3094`); feeMin 60000, feeMax 200000 (`:3081-3082`) | Not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR (60K to 2L range is a placeholder) |
| 3 | EMI | emiFrom 2500 (`:3083`) | Not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR (placeholder value) |
| 4 | Duration | `:3095` '2 Years' | Not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 5 | Eligibility | `:3084` 'Graduation with 50% marks from recognized university' | Not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 6 | Exam mode | `:3078` examMode 'Online' | Not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 7 | Specialisations | `:3093` 4: Finance, Marketing, Human Resource Management, Operations Management | Not fetched. The DEB register names only "MASTER OF BUSINESS ADMINISTRATION" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | BLOCKED | UNCLEAR |
| 8 | UGC-DEB 2026-27 (online) | approvals 'UGC DEB' | Karnataka State Open University, State Open University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION. An ODL MBA row also exists for 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:3075` 'A+'; rankingBadge 'NAAC A+ accredited' | KARNATAKA STATE OPEN UNIVERSITY: A+, cycle 1, CGPA 3.31, declared 19-05-2023 (xlsx row 186) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | nirf 999 | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 11 | City | `:3071` city '' | NAAC address: "Karnataka State Open University KSOU Mysore", Mysuru, Karnataka 570006 | NAAC xlsx row 186 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Mysuru) |
| 12 | Salary / hirers | '₹4L – ₹12L per annum'; TCS, Infosys, Wipro, HDFC Bank | Not fetched; shared template list | n/a | 2026-11-28 | BLOCKED | UNCLEAR (template values) |

**Counts (first word of the verdict column):** MATCH 2 · DIFFERS 0 · MISSING ON OUR SITE 1 (rows 11) · UNCLEAR 9 (rows 1, 2, 3, 4, 5, 6, 7, 10, 12)

## Questions

- KSOU's robots.txt disallows ClaudeBot on both its main and online-programme hosts. Can Rishi download the KSOU Online Programmes Prospectus PDF and the MBA fee page himself, so they can be read through `unicrawl import`?
- Until then, every MBA fact on the KSOU hub except DEB and NAAC is unverified. Hide the fee (counsellor form) as for other placeholder-fee hubs?
