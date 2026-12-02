# Verify: guru-nanak-dev-university-online (GNDU Directorate of Online Studies), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5725-5785` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today (robots allow):** https://gndu-online.in/online-mba-degree-program (Online MBA), https://gndu-online.in/ (programme list), and the GNDU main site (https://online.gndu.ac.in/ now redirects to https://digital.gndu.ac.in/), which links "Directorate of Online Studies" and "Online Studies Admission" to https://www.gndu-online.in/. The portal's /prospectus, /e-prospectus and /fee-payment pages returned an empty shell over HTTP and the same generic shell in Obscura.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | gndu-online.in, linked from digital.gndu.ac.in as "Directorate of Online Studies" | https://digital.gndu.ac.in/ | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee | No GNDU MBA fee printed. The FAQ's "₹1,00,000 to ₹3,00,000, depending on the university" is generic market copy, not GNDU's fee | https://gndu-online.in/online-mba-degree-program | 2026-11-28 | NOT FOUND | `:5752` MBA.fees '₹27K – ₹55K'; tagline '₹55,600 total' | UNCLEAR (our figures have no source found today) |
| 3 | EMI | The page source holds "EMI From ₹ 2,500/mo" inside markup that appears to be commented out (not visibly displayed). Payment block: "Annual & Full Payment", "Easy EMI Options" | same | 2026-11-28 | UNCLEAR | `:5741` emiFrom 2500 | UNCLEAR |
| 4 | Duration | "2 Years"; total credits 100; mode "Online" | same | 2026-11-28 | FOUND | `:5753` '2 Yrs' | MATCH |
| 5 | Eligibility | "Bachelor/Master Degree in any discipline", "with 50% marks (45% for SC/ST)" | same | 2026-11-28 | FOUND | `:5742` 50% | MATCH |
| 6 | Exam mode | "AI-proctored online examinations"; end-term 70% | same | 2026-11-28 | FOUND | `:5736` 'Online' | MATCH |
| 7 | Specialisations | Semester 3: "opt for any one of the following groups": Finance, Marketing, Human Resource. The portal also lists separate programmes "MBA in Marketing", "MBA in HR", "MBA in Finance" | same; https://gndu-online.in/ | 2026-11-28 | FOUND | `:5751` specs ['General'] | DIFFERS (site omits Finance, Marketing, HR) |
| 8 | UGC-DEB 2026-27 | Rows 11370-11373: 2026-27, July, Online(OL), Guru Nanak Dev University: MBA; MBA (FINANCIAL MANAGEMENT); MBA (MARKETING MANAGEMENT); MBA (HUMAN RESOURCE MANAGEMENT) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 9 | NAAC | GURU NANAK DEV UNIVERSITY (U-0376), cycle 4, CGPA 3.85, A++, declared 20-12-2022 | NAAC xlsx Sl 293 | 2026-11-28 | FOUND | `:5733` 'A++' | MATCH |
| 10 | NIRF | Not in the 2025 University list (top 100, 101-150, 151-200) or Management list | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5732` nirf 999 | MATCH (no claim) |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 1 · UNCLEAR 2 · MATCH 6

## Notes
- https://online.gndu.ac.in/pdf/fee-structure-25-30.pdf ("Fee Structure (Approximate) excluding Examination/Practical Fee") is the campus department fee list (University Business School MBA). It is not the online MBA fee. Not used.
- The description string in `lib/data.ts` says "Guru Nanak Dev University – ODL (gndu.ac.in)". The online MBA is run by the Directorate of Online Studies (gndu-online.in), not ODL.
- Application fee shown on the portal as "₹0 Application Fee".

## Questions
- GNDU's online portal prints no MBA fee in its HTML (prospectus and fee pages load only in a browser). Please read the online MBA fee in a browser. Our hub shows ₹27K to ₹55K and a "₹55,600 total" tagline. https://gndu-online.in/online-mba-degree-program
