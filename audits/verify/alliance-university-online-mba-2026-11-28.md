# Verify: alliance-university-online (Alliance Online), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5435-5521` (`officialUrl`, `programFees.mba`, `feePlans.mba` present; checked 2026-11-16)
**Official sources read today (robots allow):** https://allianceonline.edu.in/mba/ and https://www.alliance.edu.in/ (links to https://allianceonline.edu.in/). Prior sheet: `audits/verify/alliance-university-online-2026-11-16.md`.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 Management table and University 151-200 band page (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | allianceonline.edu.in; alliance.edu.in links to it | https://www.alliance.edu.in/ | 2026-11-28 | FOUND | `:5444` officialUrl | MATCH |
| 2 | Fee total and label | Domestic: "Full Course Fee INR ₹1,74,000/- *"; "₹1,000 One time registration fee" | https://allianceonline.edu.in/mba/ | 2026-11-28 | FOUND | `:5446` programFees.mba 174000; `:5490` MBA.fees '₹1,74,000'; `:5477-5478` 174000 | MATCH |
| 3 | Semester fee | "Semester Fee INR ₹43,500/-" | same | 2026-11-28 | FOUND | `:5447` feePlans semester 43500 | MATCH |
| 4 | Registration | ₹1,000 one-time | same | 2026-11-28 | FOUND | feePlans extras 'Registration (one-time)' 1000 | MATCH |
| 5 | EMI | "No Cost EMI Plans Starts From INR ₹8,700/- *", "20 Months Duration" | same | 2026-11-28 | FOUND | `:5479` emiFrom 8700; feePlans 'No-cost EMI (per month, 20 months)' 8700 | MATCH |
| 6 | Duration | "2 years", "divided into 4 semesters" | same | 2026-11-28 | FOUND | `:5491` '2 Years' | MATCH |
| 7 | Eligibility | "Bachelor's degree with a minimum of 50% marks (45% for SC/ST/OBC candidates)". The FAQ says 45% for SC/ST only | same | 2026-11-28 | FOUND | `:5480` 50% | MATCH (the relaxation wording differs between the page's own sections) |
| 8 | Exam mode | "term-end proctored examinations via secure platforms" | same, FAQ | 2026-11-28 | FOUND | `:5474` 'Online' | MATCH |
| 9 | Specialisations | Electives: Marketing, Finance, HRM, Operations, Business Analytics & AI | same | 2026-11-28 | FOUND | `:5489` same five | MATCH |
| 10 | UGC-DEB 2026-27 | Row 11952: 2026-27, July, Online(OL), Alliance University, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 2503 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 11 | NAAC | ALLIANCE UNIVERSITY (U-0213), cycle 1, CGPA 3.26, A+, declared 08-11-2024 | NAAC xlsx Sl 176 | 2026-11-28 | FOUND | `:5471` 'A+' | MATCH |
| 12 | NIRF Management | Management 2025: IR-M-U-0213, score 49.85, rank 71 (category Management) | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | FOUND | `:5470` nirfMgt 71; badge 'NIRF #71 (Management 2025)' | MATCH |
| 13 | NIRF University | University 2025, rank band 151-200 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking200.html | 2026-11-28 | FOUND | `:5469` nirf 999 | MISSING ON OUR SITE (optional: band, not a rank) |

**Counts:** DIFFERS 0 · MISSING ON OUR SITE 1 · MATCH 12

## Notes
- SAARC: full course INR 2,06,000 plus ₹1,000 registration, semester INR 51,500. International: USD 2,800 plus USD 100 registration, semester USD 700. Our site makes no claim.
- Nothing has changed since the 16 Nov sheet.

## Questions
- None.
