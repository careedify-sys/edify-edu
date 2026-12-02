# Verify: mizoram-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4120-4159` (MBA block `:4144-4153`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/mizoram-university-online/mba (not fetched today).
**Official source read:** https://mzu.edu.in/cdoe/ (CDOE page with fee tables). Robots allows both agents. Read with curl and the honest UA because Python cannot verify mzu.edu.in's TLS chain. A separate site, mzuonline.in, exists, but the mzu.edu.in CDOE page does not link it in what I read, so I did not use it.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | https://mzu.edu.in/cdoe/ on the main university domain | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee, total | `:4146` fees '₹54K – ₹56K' | "Annual Fee for Indian and SAARC students", column "Total fees": MBA Marketing Management, Financial Management, Entrepreneurship, Human Resource Management 54050; MBA Big Data Analytics and Logistics & Supply Chain Management 56690 | https://mzu.edu.in/cdoe/ | 2026-11-28 | FOUND | DIFFERS (site rounds; publish Rs 54,050 and Rs 56,690 as printed) |
| 3 | Fee components and plans | Not shown | Annual table: Registration fee 210; Course fee/year 24420 (25740 for Big Data and LSCM); Exam fee/year 2500; First year fee 27130 (28450); Second year fee 26920 (28240). Semester table: Course fee/sem 12210 (12870); Exam fee/sem 1250; Semester 1 Fee 13670 (14330); Semesters 2-4 13460 (14120); total for the entire program 54050 (56690) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:4135` emiFrom 2500 | No EMI printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 5 | Duration | `:4147` '2 Years' | The fee tables show First year and Second year columns only. The page read does not state the duration in words | same | 2026-11-28 | NOT FOUND | n/a |
| 6 | Eligibility | `:4136` 'Graduation with 50% marks from recognized university' | Not on the CDOE page read (prospectus at https://mzu.edu.in/admission-brochures/ not read) | same | 2026-11-28 | NOT FOUND | n/a |
| 7 | Exam mode | `:4130` examMode 'Online' | Page lists exam results and "Proctors" but no statement of exam mode or location | same | 2026-11-28 | NOT FOUND | n/a |
| 8 | Specialisations | `:4145` ['Logistics & Supply Chain Management', 'Big Data Analytics', 'Marketing Management', 'Financial Management', 'Entrepreneurship'] | Fee table: Marketing Management, Financial Management, Entrepreneurship, Big Data Analytics, Logistics & Supply Chain Management, Human Resource Management. Register 2026-27: the same six | same ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (Human Resource Management missing) |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Online(OL), 2026-27, Session July: MBA (ENTREPRENEURSHIP), (LOGISTICS AND SUPPLY CHAIN MANAGEMENT), (FINANCIAL MANAGEMENT), (BIG DATA ANALYTICS), (MARKETING MANAGEMENT), (HUMAN RESOURCE MANAGEMENT). Central University. The 2025-26 list had MBA (GENERAL) instead of HRM | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:4127` 'A+' | Row 273: MIZORAM UNIVERSITY, cycle 3, CGPA 3.3, A+, declared 28-06-2025 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:4126` nirf 82 (approvals list no NIRF badge) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (82 unverified; category not stated in the record) |
| 12 | City | `:4123` 'Aizawl', state 'Mizoram' | NAAC address: Tanhril, Aizawl, Mizoram | NAAC xlsx row 273 | 2026-11-28 | FOUND | MATCH |

**Counts:** MATCH 3 · DIFFERS 3 · MISSING ON OUR SITE 2 · not verifiable 4

## Notes

- The fee page labels one table "Mizoram Unviersity Current Fee Structure (International) ANNUAL FEE (USD)". Those USD rows (for example MBA total 1205) are separate from the Indian and SAARC rupee table used above.
- Syllabus PDFs for each MBA specialisation are linked from the CDOE page on Google Drive (not read).

## Questions

1. `nirf: 82` is set for Mizoram with no category. Which NIRF 2025 category and rank does it refer to? nirfindia.org is blocked to this checker. Hub: https://edifyedu.in/universities/mizoram-university-online/mba
