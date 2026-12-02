# Verify: mangalayatan-university-online (MU Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:1242-1344` (MBA block from `:1267`) · **Live pages:** https://edifyedu.in/universities/mangalayatan-university-online and `/mba` (not re-fetched)
**Official sources:** https://muonline.ac.in/mba.php (redirects to https://muonline.ac.in/courses/mba; rendered today, "Eligibility" and "Fee Structure" tabs clicked), https://www.mangalayatan.in/ (main site).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | mangalayatan.in links "Online Learning" to https://www.muonline.ac.in/ and has an "ONLINE PROGRAMS" section | https://www.mangalayatan.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee total | pd.fees '₹67,000' (`:1269`); feeMin 60000, feeMax 200000 (`:1256-1257`) | "Total Program Fee: ₹67,000 (all inclusive)" | https://muonline.ac.in/courses/mba | 2026-11-28 | FOUND | MATCH on pd.fees; feeMin/feeMax DIFFER (60K to 2L is a placeholder range, not on the portal) |
| 3 | Fee parts | Not on record | "Course Fee: ₹15,000 per semester", "Exam Fee: ₹1,500 per semester", "Annual Fee: ₹33,000", "One-Time Registration Fee: ₹1,000" | same (Fee Structure tab) | 2026-11-28 | FOUND | MISSING ON OUR SITE (copy as printed; the portal itself calls ₹67,000 all inclusive) |
| 4 | EMI | `:1258` emiFrom 2500 | No EMI on the page | same | 2026-11-28 | NOT FOUND | DIFFERS (2,500 is a placeholder) |
| 5 | Duration | `:1270` '2 Yrs' | "Duration: 2 Years (4 Semesters)"; "Exit option of PGDBM after completing 2 semesters" | same | 2026-11-28 | FOUND | MATCH (PGDBM exit MISSING ON OUR SITE) |
| 6 | Eligibility | `:1259` 'Graduation with 50% marks from recognized university' | "Applicants must have passed 10+2 from a recognized board." "Candidates must have a graduation degree from a recognized university." No percentage printed | same (Eligibility tab) | 2026-11-28 | FOUND | DIFFERS (no 50% floor on the portal) |
| 7 | Exam mode | `:1253` examMode 'Online' | "100% Online Degree"; a "Final Exam URL" link; delivery via LMS with "weekly assessments". Proctoring not stated | same | 2026-11-28 | FOUND | MATCH (online; proctored/from home not stated) |
| 8 | Specialisations | `:1268` 8: Marketing Management, Finance, HRM, Business Analytics, Operations Management, Logistics & Supply Chain Management, International Business, Digital Marketing | "Specializations for Online MBA in 2026": HR Management; Marketing Management; Operations Management; Finance Management | same | 2026-11-28 | FOUND | DIFFERS (4 of our 8 are not offered: Business Analytics, LSCM, International Business, Digital Marketing) |
| 9 | Tagline | `:1261` 'Negotiation & Counseling + Industrial Relations & Labour Enactments + Global HRM + ...' | These read as HR electives; not printed on the MBA page | same | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |
| 10 | UGC-DEB 2026-27 | `:1252` 'UGC DEB' | Mangalayatan University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION (ODL rows also exist for MBA and MBA (TOURISM AND HOSPITALITY)) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:1250` 'A+'; rankingBadge 'NAAC A+ accredited' (`:1342`) | MANGALAYATAN UNIVERSITY: A+, cycle 1, CGPA 3.34, declared 30-03-2023 (xlsx row 451) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:1249` nirf 999 | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 13 | Hirers | `:1273` Amazon, TCS, Wipro, ... "MNCs across IT/BFSI/Manufacturing" | Portal claims "Placement Assistance & Recruitment"; no hirer list | same | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |

**Counts (first word of the verdict column):** MATCH 5 (rows 2, 5 also note a gap) · DIFFERS 5 (rows 4, 6, 8, 9, 13) · MISSING ON OUR SITE 2 (rows 1, 3) · UNCLEAR 1 (rows 12)

## Notes

- Project memory records a verify advisory for Mangalayatan (named in a Dec-2024 MoE complaint). That is outside this MBA fact sheet but should stay on the hub.

## Questions

- The four specs we list but the portal does not (Business Analytics, LSCM, International Business, Digital Marketing): remove the spec pages or noindex them?
