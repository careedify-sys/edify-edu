# Verify: pp-savani-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3540-3630` (`officialUrl` `:3544`, `feeVerifiedOn` `:3545`, `feeBreakdown` `:3547-3551` has bba, mcom and msc only; MBA block `:3575-3584`). **Hub:** https://edifyedu.in/universities/pp-savani-university-online/mba (not fetched today).
**Official sources read:** https://www.ppsu.ac.in/centre-for-distance-and-online-education (CDOE page with the OL fee table) and the CDOE brochure PDF https://www.ppsu.ac.in/downloads/CDOE_Brochure(1).pdf (headed "JULY 2025 ADMISSION CYCLE"). Robots allows both agents. The CDOE section sits on the main university site, which also has an "Online MBA" menu item pointing to it.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:3544` officialUrl 'https://www.ppsu.ac.in' | CDOE page https://www.ppsu.ac.in/centre-for-distance-and-online-education on the main site | same | 2026-11-28 | FOUND | MATCH (could point to the CDOE page itself) |
| 2 | Fee, one-time | `:3577` fees '₹1,20,000' | "Online Learning (OL) Programmes Fees Structure": "Master Of Business Administration - MBA", 2 years, "One Time Fees" ₹1,20,000. Same for MBA (Hospital Administration), MBA (International Business) and MBA (Logistics & Supply Chain) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-11-28 | FOUND | MATCH |
| 3 | Fee, semester plan | No `feeBreakdown.mba` | Same table: "Fees (Per Semester)" ₹32,500 for each MBA. No semester-plan total printed | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (add ₹32,500 per semester with its label; do not multiply) |
| 4 | Older brochure fee | n/a | July 2025 brochure: "FEES: ₹58,000 per year (2 years)" and "Lumpsum: ₹1,00,000 for entire programme" (read from word positions on page 3) | https://www.ppsu.ac.in/downloads/CDOE_Brochure(1).pdf | 2026-11-28 | FOUND | UNCLEAR (older cycle; conflicts with the live table) |
| 5 | Fee exclusions | Not shown | Application fee is paid online; amount not printed | CDOE page | 2026-11-28 | NOT FOUND | n/a |
| 6 | EMI | `:3566` emiFrom 2500 | No EMI amount printed (page lists loan partners Vidyalakshmi, GrayQuest, Financepeer, no figures) | CDOE page | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 7 | Duration | `:3578` '2 Years' | Table "Years" 2 for every MBA | CDOE page | 2026-11-28 | FOUND | MATCH |
| 8 | Eligibility | `:3567` 'Graduation with 50% marks from recognized university' | CDOE page: PG "Graduation in a relevant discipline from a recognised university". Brochure (MBA): bachelor's in any discipline, General "Minimum 50% aggregate", Reserved 45%, no age limit | CDOE page ; brochure p.3 | 2026-11-28 | FOUND | MATCH (with brochure) |
| 9 | Exam mode | `:3561` examMode 'Online' | Brochure: "Continuous assessment and end-semester examinations online". Proctoring and location not stated | brochure p.3 | 2026-11-28 | FOUND | MATCH |
| 10 | Specialisations | `:3576` ['Hospital Administration', 'International Business'] | Entitled OL programmes: MBA; MBA (Hospital Administration); MBA (International Business); MBA (Logistics & Supply Chain). July 2025 brochure: "MINOR SPECIALISATION AVAILABLE: Marketing, Finance, Human Resource Management" | CDOE page ; brochure p.3 | 2026-11-28 | FOUND | DIFFERS (Logistics & Supply Chain and the general MBA missing) |
| 11 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Online(OL), 2026-27, Session July: MASTER OF BUSINESS ADMINISTRATION; (HOSPITAL ADMINISTRATION); (INTERNATIONAL BUSINESS); (LOGISTICS & SUPPLY CHAIN). Institution "P.P. Savani University" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:3558` 'A+' | Row 107: P. P. SAVANI UNIVERSITY, cycle 1, CGPA 3.38, A+, declared 20-03-2025 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:3557` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 14 | City | `:3554` city '' | Kosamba, Surat, Gujarat (CDOE page footer; NAAC address) | CDOE page ; NAAC xlsx row 107 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Surat) |

**Counts:** MATCH 8 · DIFFERS 2 · MISSING ON OUR SITE 2 · UNCLEAR 1 · not verifiable 2

## Notes

- `:3579` roles contains a truncated entry 'Supply' (out of scope for facts, but visible).
- The BBA and M.Com `feeBreakdown` rows label a semester amount times semesters (for example "₹20,000 × 6 semesters"). That is outside this MBA check, but it is a derived total the live CDOE table does not print (BBA one-time ₹90,000 and ₹20,000 per semester are printed; ₹1,20,000 is not).

## Questions

1. The July 2025 CDOE brochure prints Rs 58,000 a year and a Rs 1,00,000 lump sum for the online MBA. The live CDOE fee table prints Rs 32,500 a semester and Rs 1,20,000 one-time. Is the live table the 2026-27 fee? Page: https://www.ppsu.ac.in/centre-for-distance-and-online-education
