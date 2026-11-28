# Verify: mahatma-gandhi-university-online (MGU Kottayam, CDOE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 19 universities)
**Site record:** `lib/data.ts:4614-4652` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today:** https://cdoe.mgu.ac.in/programmes/master-of-business-administration/ (robots allow), the prospectus PDF linked from it https://cdoe.mgu.ac.in/wp-content/uploads/2025/01/MBA-Jan-26-prospectus-.pdf, and https://www.mgu.ac.in/ (links to cdoe.mgu.ac.in).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (downloaded today, 14,039 rows); NAAC valid-accreditation xlsx "as on 14-08-2025" (https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx); NIRF 2025 tables (curl and WebFetch got HTTP 403; read with Obscura `--obey-robots`, no stealth).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | cdoe.mgu.ac.in, "Centre for Distance and Online Education of Mahatma Gandhi University". The main site mgu.ac.in links to cdoe.mgu.ac.in | https://cdoe.mgu.ac.in/ ; https://www.mgu.ac.in/ | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee total and label | "Fee per Semester Rs. 25,000/-" and "total fee Rs. 1,00,000/-" | https://cdoe.mgu.ac.in/programmes/master-of-business-administration/ | 2026-11-28 | FOUND | `:4640` MBA.fees '₹60K – ₹200K'; `:4627-4628` feeMin 60000, feeMax 200000 (placeholder range) | DIFFERS (site ₹60K–₹200K vs MGU Rs 1,00,000 total) |
| 3 | Per-semester fee | Rs 25,000 per semester, 4 semesters | same | 2026-11-28 | FOUND | No per-semester figure, no `feePlans` | MISSING ON OUR SITE |
| 4 | Exclusions | "Total fee doesn't include": application fee Rs.1000 (Rs.500 SC/ST); "Examination Fee: Rs. 500/- per course or subject" | same | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 5 | EMI | No EMI or instalment plan printed | same | 2026-11-28 | NOT FOUND | `:4629` emiFrom 2500 | DIFFERS (site shows an EMI that MGU does not publish) |
| 6 | Duration | "24 months programme", "4 semesters" | same | 2026-11-28 | FOUND | `:4641` '2 Years' | MATCH |
| 7 | Eligibility | 3-year bachelor's "with not less than 50% marks", "OR a Master's Degree in any subject"; SC/ST need only a pass | same | 2026-11-28 | FOUND | `:4630` 'Graduation with 50% marks from recognized university' | MATCH (the Master's route and the SC/ST clause could be added) |
| 8 | Exam mode | FAQ: "All examinations shall be conducted online." Prospectus p.6: "Remotely Proctored Online Examinations" | programme page; prospectus p.6 | 2026-11-28 | FOUND | `:4624` examMode 'Online' | MATCH |
| 9 | Specialisations | Prospectus p.1: "MBA : HRM, Finance & Marketing". Programme page: "3 specializations" | prospectus p.1; programme page | 2026-11-28 | FOUND | `:4639` 5 specs: Business Analytics, Operations Management, Human Resource Management, Marketing, Finance | DIFFERS (Business Analytics and Operations Management are not offered as specialisations) |
| 10 | UGC-DEB 2026-27 | Row 12472: 2026-27, July, Online(OL), Mahatma Gandhi University, State University, Kerala, MASTER OF BUSINESS ADMINISTRATION. Also 2025-26 Online row 2731 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 11 | NAAC | MAHATMA GANDHI UNIVERSITY (U-0262, Kottayam), cycle 4, CGPA 3.61, A++, declared 14-03-2024 | NAAC xlsx, Universities sheet, Sl 207 | 2026-11-28 | FOUND | `:4621` naac 'A++' | MATCH |
| 12 | NIRF | University 2025: IR-O-U-0262, score 54.61, rank 43 (category University). Not in Management 2025 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:4620` nirf 43; `:4650` 'NIRF #43 (University 2025)' | MATCH |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 3 · MATCH 6

## Notes
- International fees on the same page: application $30, semester $650. Our site makes no claim.
- The page also prints percentage concessions (SC/ST candidates of Kerala; students enrolled elsewhere). Percentages are not recorded here.
- The programme page has no specialisation names; the names come from the January 2026 prospectus cover. Prospectus pages 2, 3 and 5 have no text layer.

## Questions
- None blocking. If Rishi approves, the MBA fee can be set to Rs 1,00,000 total as MGU prints it, with Rs 25,000 per semester, and the application and exam fees as separate lines.
