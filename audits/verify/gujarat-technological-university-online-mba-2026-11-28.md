# Verify: gujarat-technological-university-online (GTU), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 6 of 19)
**Site record:** `lib/data.ts:6351-6389` (programDetails.MBA at `:6375`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/gujarat-technological-university-online and https://edifyedu.in/universities/gujarat-technological-university-online/mba
**Official sources:** **BLOCKED.** https://www.gtu.ac.in/ and https://gtu.ac.in/ return HTTP 403 to the honest toolkit UA, robots.txt included. Under the toolkit rules a 403 stops the host; no other tier was tried. cdoe.gtu.ac.in and online.gtu.ac.in do not resolve.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | gtu.ac.in refuses the request (403) | https://www.gtu.ac.in/ | 2026-11-28 | BLOCKED | NOT CHECKED |
| 2 | Fee | `:6377` '₹80K – ₹80K'; `:6364-6365` feeMin 60000 / feeMax 200000 | Not readable | https://www.gtu.ac.in/ | 2026-11-28 | BLOCKED | NOT CHECKED (no source for ₹80K; feeMin/feeMax are placeholders) |
| 3 | EMI | `:6366` emiFrom 2500 | Not readable | n/a | 2026-11-28 | BLOCKED | NOT CHECKED |
| 4 | Duration | `:6378` '2 Years' | Not readable | n/a | 2026-11-28 | BLOCKED | NOT CHECKED |
| 5 | Eligibility | `:6367` 'Graduation with 50% marks from recognized university' | Not readable | n/a | 2026-11-28 | BLOCKED | NOT CHECKED |
| 6 | Exam mode | `:6361` 'Online' | Not readable | n/a | 2026-11-28 | BLOCKED | NOT CHECKED |
| 7 | Specialisations | `:6376` ['International Business'] | Register names the programme MASTER OF BUSINESS ADMINISTRATION (INTERNATIONAL BUSINESS) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (register only) | MATCH (programme title; specialisations inside it unknown) |
| 8 | **[CORRECTED 2026-12-02, see note below the table]** UGC-DEB 2026-27 | `:6360` approvals 'UGC DEB'; `:6359` ugc true | The register has one GTU MBA row: 2024-25, "Online (Entitled)", MBA (INTERNATIONAL BUSINESS). No GTU MBA row in 2025-26 or 2026-27, any mode | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (not entitled for 2026-27 on the register; see memory note: absence has several meanings) |
| 9 | NAAC | `:6358` 'A+' | GUJARAT TECHNOLOGICAL UNIVERSITY: A+, cycle 1, CGPA 3.26, declared 14-02-2023 (r97) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 10 | City | `:6354` city '' | NAAC address: Nr. Visat-Gandhinagar Highway, Chandkheda, Ahmedabad, Gujarat 382424 | NAAC xlsx r97 | 2026-11-28 | FOUND | MISSING ON OUR SITE (city Ahmedabad) |
| 11 | NIRF | `:6357` nirf 999 (none claimed) | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (no claim on site) |


> **Correction 2026-12-02 (row 8):** wrong. The register spells it "Gujarat Technlogical University" and the 28 Nov name filter missed it. Row 12324 is a 2026-27, July, Online(OL) MASTER OF BUSINESS ADMINISTRATION (INTERNATIONAL BUSINESS) entry, and row 4470 is a 2025-26 Online row (https://deb.ugc.ac.in/Home/HEI_Prog_List, read 2026-12-02). GTU **is** on the 2026-27 register for an online MBA, and it has left MBA_NOT_DEB_ENTITLED. Source: audits/verify/question-resolutions-2026-12-02.md, Q-C03-5.

**Counts:** MATCH 2 · DIFFERS 1 · MISSING ON OUR SITE 1 · NOT CHECKED 7

## Notes

- Every fee, EMI, duration, eligibility and exam value on this record is unsourced today. With no 2026-27 DEB row, the hub's "UGC DEB approved" copy (`:6370` description, `:6383` careerOutcome) is the highest-risk claim on the record.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. GTU's site refuses our scraper (403). Can Rishi open https://www.gtu.ac.in/ in a browser and save the online MBA (IB) page or prospectus for `unicrawl import`?
2. With no 2025-26 or 2026-27 register row, should the GTU MBA hub be noindexed (as was done for REVA) until GTU's current entitlement is confirmed?
