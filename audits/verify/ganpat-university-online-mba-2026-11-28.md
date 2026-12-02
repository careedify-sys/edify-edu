# Verify: ganpat-university-online (Ganpat University Online), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5601-5663` (no `officialUrl`, no `programFees`, no `feePlans`)
**Portal status: BLOCKED (robots).** https://www.ganpatuniversity.ac.in/ links to https://ganpatuniversity.online/. That site's robots.txt reads "User-Agent: * / Disallow: /", so nothing was fetched from it. An alumni-forum post on alumni.ganpatuniversity.ac.in renders only with JavaScript and is not a fee page; not used.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | ganpatuniversity.online, linked from ganpatuniversity.ac.in | https://www.ganpatuniversity.ac.in/ | 2026-11-28 | FOUND (content BLOCKED by robots) | No `officialUrl` | MISSING ON OUR SITE (the main domain links to it) |
| 2 | Fee, plans, exclusions | Not read | https://ganpatuniversity.online/ | 2026-11-28 | BLOCKED (robots) | `:5628` MBA.fees '₹97K – ₹97K'; `:5615-5617` feeMin 60000, feeMax 200000, emiFrom 2500 | UNCLEAR |
| 3 | Duration | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5629` '2 Years' | UNCLEAR |
| 4 | Eligibility | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5618` 50% | UNCLEAR |
| 5 | Exam mode | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5612` 'Online' | UNCLEAR |
| 6 | Specialisations | Not read. The DEB register names the online programme "Master of Business Administration (General)" | portal; DEB row 10843 | 2026-11-28 | BLOCKED (robots) | `:5627` Marketing, Finance, Human Resource Management | UNCLEAR (the DEB title suggests a General MBA) |
| 7 | UGC-DEB 2026-27 | Row 10843: 2026-27, July, Online(OL), Ganpat University, Master of Business Administration (General). 2025-26 Online row 4468 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 8 | NAAC | GANPAT UNIVERSITY (U-0132), cycle 1, CGPA 3.11, A, declared 07-02-2024 | NAAC xlsx Sl 82 | 2026-11-28 | FOUND | `:5609` 'A' | MATCH |
| 9 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5608` nirf 999; badge 'NAAC A accredited' | MATCH (no claim) |

**Counts:** DIFFERS 0 · MISSING ON OUR SITE 1 · UNCLEAR 5 · MATCH 3

## Notes
- The campus fee pages on cmsr.guni.ac.in and vmpim.guni.ac.in are for on-campus MBAs. Not used.

## Questions
- ganpatuniversity.online disallows all crawlers in robots.txt. Please read the online MBA fee (as printed, with labels), duration, eligibility, exam mode and specialisations in a browser. https://ganpatuniversity.online/
- DEB lists the online programme as "MBA (General)". Does Ganpat offer Marketing, Finance and HRM specialisations online, as our site says?
