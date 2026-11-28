# Verify: silver-oak-university-online (Silver Oak University, Ahmedabad), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:10164-10252` (MBA block `:10189-10198`) · **Pages affected:** https://edifyedu.in/universities/silver-oak-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://silveroakuni.ac.in and https://www.silveroakuni.ac.in both return HTTP 403 with a Cloudflare "Just a moment" challenge, including on robots.txt. **BLOCKED (bot check); not bypassed.** silveroakonline.com answered HTTP 429; its ownership could not be checked from the main site, so it was not used. online.silveroakuni.ac.in and other guesses do not resolve.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | University site behind a Cloudflare challenge | https://www.silveroakuni.ac.in/ | 2026-11-28 | BLOCKED | UNCLEAR |
| 2 | Fee | `:10178-10180` 0; `:10191` 'Not published' | Could not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 3 | Duration | `:10192` '2 Years' | Could not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 4 | Eligibility | `:10181` "Graduation in any discipline..." | Could not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 5 | Exam mode | `:10175` 'Online' | Could not read | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 6 | Specialisations | `:10190` ['General'] | DEB register, Online(OL), 2026-27 July: MASTER OF BUSINESS ADMINISTRATION (GENERAL); (MARKETING); (HUMAN RESOURCES); (FINANCE) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (Marketing, Human Resources and Finance are registered online titles) |
| 7 | Grant wording | `:10197` careerOutcome "granted explicitly as a general programme" | Register lists four online MBA titles, not only General | DEB register | 2026-11-28 | FOUND | DIFFERS |
| 8 | UGC-DEB online MBA, 2026-27 | `:10173` 'UGC DEB' | "Silver Oak University", Private University, Gujarat: 4 online MBA rows, 2026-27 July (plus an ODL MBA (GENERAL) row) | DEB register | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC grade | `:10171` naac '' | Row r109 "SILVER OAK UNIVERSITY": A, cycle 1, CGPA 3.18, declared 06-06-2025 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 10 | City | `:10167` city '' | S.G. Highway, Gota, Ahmedabad, Gujarat | NAAC r109 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 11 | NIRF | `:10170` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 2 · MATCH 1 · UNCLEAR 6

## Questions

1. Silver Oak's site blocks automated reads. Can Rishi supply the online MBA fee page or a fee PDF (or run a `unicrawl session` in a browser) so the fee, eligibility and exam mode can be checked?
2. Add Marketing, Human Resources and Finance MBA specialisations from the DEB register now, before the portal is readable?
