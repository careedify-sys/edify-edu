# Verify: sastra-university-online (SASTRA Deemed University, SASTRA Online), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:4853-4894` (`programFees.mba` 180000; no `officialUrl`, no `feePlans`)
**Portal status: BLOCKED (unreachable).** https://online.sastra.edu refused or timed out on every attempt today: curl ("Could not connect to server", twice), WebFetch (ECONNREFUSED), Obscura `--obey-robots` (TCP connect error). robots.txt could not be read either, so nothing was fetched from the portal.
**Main-domain link:** https://www.sastra.edu/dodeprogramme/fees.php ("SASTRA - ONLINE MODE") returns 302 to https://dde.sastra.edu/, which returns 302 to https://online.sastra.edu/. So the main domain points to the portal.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University table (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | online.sastra.edu (main-domain redirect chain above) | https://www.sastra.edu/dodeprogramme/fees.php | 2026-11-28 | FOUND (portal unreachable) | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee total, plans, exclusions | Not read (portal unreachable) | https://online.sastra.edu/pg-mba-general/ | 2026-11-28 | BLOCKED | `:4878` programFees.mba 180000; `:4882` MBA.fees '₹1,80,000'; `:4868-4870` feeMin 60000, feeMax 200000, emiFrom 2500 | UNCLEAR |
| 3 | EMI | Not read | same | 2026-11-28 | BLOCKED | `:4870` emiFrom 2500 | UNCLEAR |
| 4 | Duration | Not read | same | 2026-11-28 | BLOCKED | `:4883` '2 Yrs' | UNCLEAR |
| 5 | Eligibility | Not read | same | 2026-11-28 | BLOCKED | `:4871` 50% | UNCLEAR |
| 6 | Exam mode | Not read | same | 2026-11-28 | BLOCKED | `:4865` 'Online' | UNCLEAR |
| 7 | Specialisations | Not read | same | 2026-11-28 | BLOCKED | `:4881` Marketing Management, Financial Management, Human Resource Management, General Management | UNCLEAR |
| 8 | UGC-DEB 2026-27 | Row 11263: 2026-27, July, Online(OL), Shanmugha Arts, Science, Technology & Research Academy, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 2783 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 9 | NAAC | SHANMUGHA ARTS, SCIENCE, TECHNOLOGY AND RESEARCH ACADEMY (SASTRA) (U-0476), cycle 4, CGPA 3.76, A++, declared 08-03-2022 | NAAC xlsx Sl 360 | 2026-11-28 | FOUND | `:4862` 'A++' | MATCH |
| 10 | NIRF | University 2025: IR-O-U-0476, score 58.06, rank 29 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:4860` nirf 29; `:4892` 'NIRF #29 (University 2025)' | MATCH |

**Counts:** DIFFERS 0 · MISSING ON OUR SITE 1 · UNCLEAR 6 · MATCH 3

## Notes
- Internal inconsistency on our side: `programFees.mba` is 1,80,000 while feeMin/feeMax stay at the 60,000 to 2,00,000 placeholder and emiFrom at 2,500.
- A web-search snippet (not a fetch, not used as evidence) suggested the portal prints both a per-semester "retail" figure and an upfront total with a struck-through value. Re-read the portal before using any SASTRA fee.
- `nirfEng` 40 not checked (outside MBA scope).

## Questions
- online.sastra.edu is unreachable from this machine today. Please open https://online.sastra.edu/pg-mba-general/ in a browser and note the MBA fee table exactly as printed (per-semester, upfront total, anything struck through), plus duration, eligibility, exam mode and specialisations.
