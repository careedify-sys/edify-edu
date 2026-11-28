# Verify: amet-university-online (Academy of Maritime Education and Training), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5665-5723` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today:** https://www.ametuniv.ac.in/odl-programs ("Online & Distance Learning Programs"; the site is JavaScript-rendered, read with Obscura `--obey-robots`; robots.txt allows it). The page's contact address is director@aucode.in; https://aucode.in/ returned 403 for robots.txt, so it was treated as disallowed and not fetched.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online source | ODL/OL page on the main domain ametuniv.ac.in (menu item "ODL/OL"). aucode.in BLOCKED (robots 403) | https://www.ametuniv.ac.in/odl-programs | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee | No MBA fee printed. Features list "Low Fee Structure" and "Installment Payment Option"; a percentage concession for some categories | same | 2026-11-28 | NOT FOUND | `:5691` MBA.fees '₹200K – ₹200K'; `:5678-5679` feeMin 60000, feeMax 200000 | UNCLEAR (our figure has no official source) |
| 3 | EMI | No EMI figure printed | same | 2026-11-28 | NOT FOUND | `:5680` emiFrom 2500 | DIFFERS |
| 4 | Duration | Not printed on the page | same | 2026-11-28 | NOT FOUND | `:5692` '2 Years' | UNCLEAR |
| 5 | Eligibility | MBA in Shipping & Logistics: "10th + 12th + 3-year UG degree", or a 4-year UG degree, or seafarers' "Certificate of Competency (COC)", or "Any degree recognized by the University". No percentage | same | 2026-11-28 | FOUND | `:5681` 50% | DIFFERS (no 50% floor; COC route not shown) |
| 6 | Exam mode | Feature list includes "Online Examination" | same | 2026-11-28 | FOUND | `:5675` 'Online' | MATCH |
| 7 | Specialisations | "MBA in Shipping & Logistics" only | same | 2026-11-28 | FOUND | `:5690` Shipping & Logistics | MATCH |
| 8 | UGC-DEB 2026-27 | Row 13927: 2026-27, July, Online(OL), Academy of Maritime Education and Training, MBA (SHIPPING LOGISTICS MANAGEMENT). Also ODL row 13583 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 9 | NAAC | ACADEMY OF MARITIME EDUCATION AND TRAINING (AMET) DEEMED TO BE UNIVERSITY (U-0434), cycle 2, CGPA 3.13, A, declared 13-09-2021 | NAAC xlsx Sl 387 | 2026-11-28 | FOUND | `:5672` 'A' | MATCH |
| 10 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5671` nirf 999 | MATCH (no claim) |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 1 · UNCLEAR 2 · MATCH 5

## Notes
- The 2025-26 Online register row for the AMET MBA (row 1351) carries the level "UG", a register typo; 2026-27 row 13927 says "PG".
- NAAC: five years from 13-09-2021 would be mid-September 2026. That is an inference, not a published date; the grade may have lapsed or been renewed after the 14-08-2025 list.
- The page links three PDFs (approval copy, UGC-DEB public notice, ODL/OL equivalence certificate). Not read; they are not fee documents.

## Questions
- AMET prints no online MBA fee on its ODL/OL page, and aucode.in blocks crawlers. Where is the official fee? Our hub shows ₹2,00,000 with no source. https://www.ametuniv.ac.in/odl-programs
