# Verify: sage-university-online (SAGE University Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9181-9261` (MBA block `:9246-9255`) · **Pages affected:** https://edifyedu.in/universities/sage-university-online, `/mba` and the 7 `/mba/{spec}` pages. Live pages were not fetched in this pass; site values come from `lib/data.ts`.
**Official sources:** https://sageuniversity.in (SAGE University, Indore) and https://sageuniversity.edu.in (SAGE University, Bhopal). Home pages and both sitemap.xml files read; robots.txt on both allows ClaudeBot. Neither domain links an online-programme portal or an online MBA page. Probed online.sageuniversity.in, online.sageuniversity.edu.in, sageonline.in, sageuniversityonline.in, sageuniversity.in/online, /cdoe: none resolve.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today, 14,036 rows); NAAC valid-accreditation xlsx "as on 14-08-2025" (fetched today); nirfindia.org returned HTTP 403 to both curl and WebFetch (BLOCKED, not retried).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | No online portal or online MBA page on either SAGE domain | https://sageuniversity.in ; https://sageuniversity.edu.in | 2026-11-28 | NOT FOUND | UNCLEAR |
| 2 | Main site links to portal | n/a | No link found on either home page or sitemap | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 3 | Programme fee | `:9195-9196` feeMin 60000 / feeMax 150000; `:9248` '₹60K – ₹150K' | No online MBA fee published on either domain | same | 2026-11-28 | NOT FOUND | UNCLEAR (site range has no source) |
| 4 | EMI | `:9197` emiFrom 2500 | None published | same | 2026-11-28 | NOT FOUND | UNCLEAR (no source) |
| 5 | Duration | `:9249` '2 Years' | No online MBA page to read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 6 | Eligibility | `:9198` '50% in graduation' | No online MBA page to read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 7 | Exam mode | `:9192` 'Online' | Not stated anywhere read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 8 | Specialisations | `:9247` Finance, Marketing, Human Resource Management, Operations Management, Data Science, Digital Marketing, International Business | DEB register, Online(OL), 2026-27 July: MASTER OF BUSINESS ADMINISTRATION (CORE); (BANKING & FINANCE); (BUSINESS ADMINISTRATION). No other online MBA rows | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (none of our 7 names is a registered online MBA title; register has Core, Banking & Finance, Business Administration) |
| 9 | UGC-DEB online MBA, 2026-27 | `:9191` 'UGC DEB' | "Sage University", Private University, Madhya Pradesh: 3 MBA rows, Online(OL), 2026-27 July (also Online in 2025-26) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC grade | `:9189` 'A+'; `:9259` badge 'NAAC A+ accredited' | Row r264 "SAGE UNIVERSITY, INDORE": A+, cycle 1, CGPA 3.41, declared 19-12-2023. No SAGE Bhopal row in the list | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH on grade, see row 11 |
| 11 | City | `:9185` 'Bhopal' | The A+ NAAC row is SAGE University, Indore. DEB names only "Sage University", Madhya Pradesh, so the register does not say which campus holds the online grant | NAAC xlsx r264 ; DEB register | 2026-11-28 | FOUND | DIFFERS (Bhopal on site vs Indore on the NAAC row we display) |
| 12 | NIRF | `:9188` nirf 999 (not shown) | nirfindia.org 2025 tables returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 0 · MATCH 2 · UNCLEAR 8

## Notes

- Every online MBA fact on our page (fee range, EMI, specialisation list, eligibility) has no official source today. The ₹60K to ₹150K range matches the placeholder-range pattern in `feedback_never_derive_fees`.
- The on-campus MBA pages on sageuniversity.in (`/Courses/master-of-business-administration-mba` and siblings) were not used; they describe campus programmes.

## Questions

1. Which SAGE campus (Indore or Bhopal) holds the DEB online MBA grant, and does it run a separate online portal? Our record says Bhopal but shows the Indore NAAC grade.
2. Until a portal is found, should the SAGE MBA hub and its 7 spec pages carry our current fee range and spec list, which match no official source?
