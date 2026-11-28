# Verify: srm-university-sikkim-online (Shri Ramasamy Memorial University Sikkim, Online SRM), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5931-6033` (no `officialUrl`, no `feePlans`)
**Official sources read today (robots allow):** https://www.onlinesrm.in/mba/ (footer names "SRM University Sikkim, 5th Mile, Tadong Gangtok"; links to campusconnect.srmus.ac.in). The main site https://srmus.ac.in/ (static HTML) links its own ERP online-application pages but no link to onlinesrm.in was found, so the main-domain link is unverified.
**Regulators:** UGC-DEB register (downloaded today; the HEI is listed as "Shri Ramasamy Memorial University"); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | onlinesrm.in (names SRM University Sikkim; "offered under entitled category"). No link from srmus.ac.in found | https://www.onlinesrm.in/mba/ ; https://srmus.ac.in/ | 2026-11-28 | UNCLEAR (main-domain link not found) | No `officialUrl` | UNCLEAR |
| 2 | Fee total and label | "Full course fee INR 1,10,000", "Inclusive of all Examination fee" | https://www.onlinesrm.in/mba/ | 2026-11-28 | FOUND | `:5967` MBA.fees '₹1,10,000 total (₹27,500/sem)'; `:5945` feeMin 110000 | MATCH |
| 3 | Semester fee | "Each semester fee INR 27,500", "Inclusive of all Examination fee" | same | 2026-11-28 | FOUND | `:5967` '₹27,500/sem' | MATCH |
| 4 | Registration fee | "*Registration Fee will be Applicable*"; amount not printed | same | 2026-11-28 | FOUND (no amount) | Not shown | MISSING ON OUR SITE (add the note, no amount) |
| 5 | EMI | "EMI starting at INR 4,584"; "Avail Zero Cost EMI Starting at ₹4584" | same | 2026-11-28 | FOUND | `:5947` emiFrom 4583 | DIFFERS (₹4,583 vs ₹4,584) |
| 6 | Duration | "24 Months", "4 Semesters", "80 Credits" | same | 2026-11-28 | FOUND | `:5968` '2 Years (4 Semesters)' | MATCH |
| 7 | Eligibility | 10+2+3 "with at least 50% marks or an equivalent CGPA"; 45% for SC/ST; final-year students may apply | same | 2026-11-28 | FOUND | `:5948` 'Graduation with minimum 50% marks (45% for SC/ST)...' | MATCH |
| 8 | Exam mode | Not stated on the MBA page | same | 2026-11-28 | NOT FOUND | `:5942` 'Online' | UNCLEAR |
| 9 | Specialisations | "Key Specializations: 7": Hospitality & Tourism Management; HR & Emerging Technologies; Operations & Supply Chain Management; Finance & Fintech; Hospital & Health Care Management; Business Analytics & Artificial Intelligence (BAAI); Marketing & Digital Technologies | same | 2026-11-28 | FOUND | `:5963` 7 specs; 3 kept under short names on purpose (comment at `:5957-5962`) | MATCH |
| 10 | BFSI track | A second list on the page also shows "Banking, Financial Services, & Insurance (BFSI)" with its own subjects | same | 2026-11-28 | UNCLEAR | Not listed | UNCLEAR (not in the "7 key" count) |
| 11 | UGC-DEB 2026-27 | Row 11469: 2026-27, July, Online(OL), Shri Ramasamy Memorial University, Private University, Sikkim, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 6677 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | SHRI RAMASAMY MEMORIAL UNIVERSITY SIKKIM (U-0764), cycle 1, CGPA 3.26, A+, declared 22-09-2023 | NAAC xlsx Sl 353 | 2026-11-28 | FOUND | `:5939` 'A+' | MATCH |
| 13 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5938` nirf 999 | MATCH (no claim) |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 1 · UNCLEAR 3 · MATCH 8

## Notes
- **NAAC correction to an open question:** `audits/naac-audit-2026-11-19.md` (Q42) lists SRM Sikkim as NOT LISTED. The same 14-08-2025 list does have it, under "SHRI RAMASAMY MEMORIAL UNIVERSITY SIKKIM", A+, 22-09-2023. The earlier audit probably searched for "SRM University Sikkim". SRM Sikkim should be dropped from Q42.
- The page advertises percentage fee waivers for annual and full payment. Percentages are not recorded.
- DEB and NAAC both use the legal name "Shri Ramasamy Memorial University", not "SRM University Sikkim".

## Questions
- srmus.ac.in does not visibly link to onlinesrm.in. Please confirm onlinesrm.in is SRM University Sikkim's own portal before `officialUrl` is set. https://www.onlinesrm.in/mba/
