# Verify: dr-mgr-educational-research-institute-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4252-4327` (MBA block `:4286-4321`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/dr-mgr-educational-research-institute-online/mba (not fetched today).
**Official sources read:** https://onlineprograms.drmgrdu.ac.in/mba/ (HTTP and a headless-Chromium render; robots allows both agents) and the portal's linked "ONLINE PROSPECTUS - LATEST EDITION" PDF (hosted on storage.googleapis.com, 50 pages). The main site https://drmgrdu.ac.in/ names a "Center for Online Programs"; the portal footer links back to drmgrdu.ac.in.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | onlineprograms.drmgrdu.ac.in (subdomain of the university domain) | https://onlineprograms.drmgrdu.ac.in/mba/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee | `:4288` fees '₹1.41L'; `:4267-4268` feeMin 136000, feeMax 141000; `:4272` tagline "Total fees ₹1.41L" | No fee on the MBA page (static or rendered) and none in the 50-page prospectus. The page title says "Fees & Eligibility" but prints no amount | MBA page ; prospectus https://storage.googleapis.com/gcloud-website-images/Online%20Programms/1%20ONLINE%20PROSPECTUS%20-%20LATEST%20EDITION.pdf | 2026-11-28 | NOT FOUND | DIFFERS (site prints a fee and a "total" the university does not publish) |
| 3 | EMI | `:4269` emiFrom 5667 | No EMI printed | MBA page | 2026-11-28 | NOT FOUND | DIFFERS |
| 4 | Duration | `:4289` '2 Years (4 Semesters) — extendable up to 4 years' | "2 Years \| 4 Semesters". No maximum period stated | MBA page ; prospectus p.15 | 2026-11-28 | FOUND | MATCH (2 years); "extendable up to 4 years" unsourced |
| 5 | Eligibility | `:4270` 'Any graduation with minimum 50% marks from a UGC-recognised university' | "Any UG Degree from a recognized university." No work experience required. No percentage printed | MBA page ; prospectus p.15 | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 6 | Exam mode | `:4264` examMode 'Online' | "AI enabled proctored exams"; prospectus: "secure, AI-enabled, proctored examinations". Location not stated | MBA page ; prospectus | 2026-11-28 | FOUND | MATCH |
| 7 | Specialisations | `:4287` HRM, Finance, Marketing Management, Operations Management, Hospital & Healthcare Management, Information Systems (6) | MBA page "8 Tailored Specializations": Marketing; Finance; Operation Management; Human Resource Management; Hospital & Healthcare Mgmt; Information Technology Management (shown as "Information Systems" in a second list); Logistics and Supply Chain Management; Artificial Intelligence in Business. The same page's text says "six in-demand specializations"; the prospectus lists the 6 our site has | MBA page ; prospectus p.15 | 2026-11-28 | FOUND | DIFFERS (Logistics and Supply Chain Management and Artificial Intelligence in Business missing; official sources disagree 6 vs 8) |
| 8 | Tagline | `:4272` '...6 specialisations including Hospital & Healthcare Management and Strategic HRM \| Mandatory 8-week industry field project \| Total fees ₹1.41L' | No "Strategic HRM" specialisation and no fee on either source. The 8-week project claim was not found on the pages read | MBA page ; prospectus | 2026-11-28 | NOT FOUND | DIFFERS |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July; "Dr. M.G.R. Educational and Research Institute", Deemed University | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | AICTE | approvals 'AICTE' | Portal links an "AICTE-EOA" document (PDF not read) | https://onlineprograms.drmgrdu.ac.in/ | 2026-11-28 | FOUND (link only) | MATCH |
| 11 | NAAC | `:4260` 'A+' | Row 369: DR. M.G.R. EDUCATIONAL AND RESEARCH INSTITUTE, cycle 3, CGPA 3.48, A+, declared 02-08-2022 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:4259` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 13 | City | `:4256` 'Chennai', state 'Tamil Nadu' | NAAC address: Maduravoyal, Chennai | NAAC xlsx row 369 | 2026-11-28 | FOUND | MATCH |

**Counts:** MATCH 6 · DIFFERS 5 · MISSING ON OUR SITE 1 · not verifiable 1

## Notes

- `:4303-4318` topCompanies (Apollo, Fortis, Max Healthcare...) and `:4302` avgSalary were not found on the pages read. The portal shows recruiter logos (Wipro, Accenture, Deloitte, TCS, IBM, Infosys and others) without saying they hired MBA graduates.
- The tagline uses an em dash, against house style.

## Questions

1. Dr MGR publishes no online MBA fee on its portal or prospectus. Where does Rs 1,41,000 (and feeMin Rs 1,36,000) come from? If there is no official source, hold the fee and show the counsellor form? Page: https://onlineprograms.drmgrdu.ac.in/mba/
2. The MBA page lists 8 specialisations but its own text and the prospectus say 6. Which list should the hub carry?
