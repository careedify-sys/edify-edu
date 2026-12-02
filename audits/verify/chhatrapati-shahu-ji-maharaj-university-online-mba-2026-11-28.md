# Verify: chhatrapati-shahu-ji-maharaj-university-online (CSJM University, Kanpur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8527-8619` (MBA block `:8591-8600`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/chhatrapati-shahu-ji-maharaj-university-online and https://edifyedu.in/universities/chhatrapati-shahu-ji-maharaj-university-online/mba
**Official sources read today (robots allows all on csjmu.ac.in):**
- https://csjmu.ac.in/ (main site) and https://csjmu.ac.in/decode/ (CDOE, "D-CODE")
- "Programme offered in OL", Ref. CSJMU/R.Comp/560/2024 dated 28-05-24 (image PDF, read by rendering): https://csjmu.ac.in/dcode/letter/Programme%20offered%20under%20OL.pdf
- Programme Project Report, MBA OL: https://csjmu.ac.in/dcode/letter/pprol/PPR%20MBA%20OL.pdf
- CDOE prospectus, which CSJMU labels "Prospectus (ODL)": https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf
- "Admission Fee Procedure" PDF (6 image pages, no text layer; page 1 rendered): https://csjmu.ac.in/dcode/letter/admission-fee-produre.pdf
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | CDOE page csjmu.ac.in/decode/, linked from the main site as "Distance Education". It has an "Online Learning (OL)" section and "Student Login OL" | https://csjmu.ac.in/ ; https://csjmu.ac.in/decode/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Online MBA offered | `:8549` programs include 'MBA' | "Programme under Online Mode": Master of Business Administration (MBA), 2 Year, English | https://csjmu.ac.in/dcode/letter/Programme%20offered%20under%20OL.pdf | 2026-11-28 | FOUND | MATCH |
| 3 | Fee, online MBA | `:8593` '₹50K – ₹120K'; `:8540-8541` feeMin 50000 / feeMax 120000 | MBA OL project report: "Suggested Fee for MBA program is as per the CSJM University norms." No amount. The only printed MBA fee is in the ODL prospectus: "Programme Fee : Rs. 30,000/- Per Year" with ODL course codes | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MBA%20OL.pdf ; https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf | 2026-11-28 | NOT FOUND (online) | UNCLEAR (site range has no source; the ODL fee must not be used for the online MBA) |
| 4 | EMI | `:8542` emiFrom 2083 | Not published | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 5 | Duration | `:8594` '2 Years' | "Duration of the Programme: 02 years; divided into 04 semesters." | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MBA%20OL.pdf | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:8543` '50% in graduation' | Graduation from a recognised university or AIU-recognised equivalent "in any discipline with minimum 50% marks" | same | 2026-11-28 | FOUND | MATCH |
| 7 | Exam mode | `:8537` examMode 'Online' | Evaluation: continuous internal assessment, and "end semester evaluation through online examination." Proctoring and location are not stated | same | 2026-11-28 | FOUND | MATCH (online exam; "proctored from home" not stated) |
| 8 | Specialisations | `:8592` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Specialisation groups in the MBA OL structure: Finance, Marketing, Human Resource (each with compulsory and elective papers) | same | 2026-11-28 | FOUND | DIFFERS (official three; remove Operations Management, Data Science, Digital Marketing, International Business) |
| 9 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8536`) | Register row 4950: 2026-27, July, Online(OL), Chatrapati Shahuji Maharaj Kanpur University, State University, Uttar Pradesh, "MASTER OF BUSINESS ADMINISTRATION", PG. ODL row 12240; 2025-26 Online row 801 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:8534` 'A++' | CHHATRAPATI SHAHU JI MAHARAJ UNIVERSITY, U-0505, cycle 3, CGPA 3.57, A++, declared 25-11-2023 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 439 | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:8533` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 8 · NOT FOUND 2 · BLOCKED 1. Compare: MATCH 6 · DIFFERS 2 (rows 4, 8) · MISSING ON OUR SITE 1 (row 1) · UNCLEAR 1 · n/a 1.

## Notes

- `forWho` (`:8547`) says "Students in Lucknow and nearby cities"; CSJMU is in Kanpur.
- The "Admission Fee Procedure" PDF is image-only. Page 1, rendered, is a step-by-step guide to registering on the Samarth portal; pages 2-6 were not rendered.

## Questions

1. CSJMU publishes no online MBA fee (the project report defers to "University norms"); the only printed MBA fee, Rs 30,000 a year, is in the ODL prospectus. Should the hub show no fee and the counsellor form until an online fee is found? (https://csjmu.ac.in/dcode/letter/pprol/PPR%20MBA%20OL.pdf)
