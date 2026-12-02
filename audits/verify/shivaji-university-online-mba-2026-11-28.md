# Verify: shivaji-university-online (Shivaji University, Kolhapur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8046-8094` (MBA block `:8080-8089`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/shivaji-university-online and https://edifyedu.in/universities/shivaji-university-online/mba (hidden hub)
**Fee:** covered by `audits/verify/c4-hidden-hub-fees-2026-11-28.md` row 10 and Q-C4-2. Today's re-read of the same 2026-27 PDF (rendered image) is summarised in row 3 for completeness only.
**Official sources read today (robots.txt 404 on online.unishivaji.ac.in; allow all on www.unishivaji.ac.in):** https://www.unishivaji.ac.in/ , https://online.unishivaji.ac.in/ , https://online.unishivaji.ac.in/mba/ , https://online.unishivaji.ac.in/fee-structure , https://online.unishivaji.ac.in/uploads/data/2026/Fee%20Structure%202026-27.pdf , https://online.unishivaji.ac.in/examination . The brochure PDF https://online.unishivaji.ac.in/uploads/mba/OLMBA.pdf is an image with no text layer; not rendered.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | online.unishivaji.ac.in, linked from the main site as "Online Programs / Courses" and "Online Mode Admission (CDOE)" | https://www.unishivaji.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (c4 sheet proposes `officialUrl: 'https://online.unishivaji.ac.in'`) |
| 2 | Programme name | 'MBA' | "Online M.B.A." / "M.B.A. (Online Mode)" | https://online.unishivaji.ac.in/mba/ | 2026-11-28 | FOUND | MATCH |
| 3 | Fee (see c4 sheet) | `:8082` '₹90K – ₹200K'; `:8059-8060` | "Online Courses Fresh Students Fee Structure for the Year 2026-27", Online M.B.A.: "Total of 1 to 10" Actual Fee 62320 (I) and 124640 (I & II); concession columns 53320 (Part I, 15%) and 100640 (Part I & II, 20%). Eligibility fee 300 / 500 / 1000 by board; "Exam fee will be charge separately" | https://online.unishivaji.ac.in/uploads/data/2026/Fee%20Structure%202026-27.pdf | 2026-11-28 | FOUND | DIFFERS (fix per c4 sheet; Q-C4-2 open on who gets the concession) |
| 4 | EMI / instalments | `:8061` emiFrom 3750 | Portal lists "Installment Facility for Fee Payments" as a feature; no instalment amounts printed | https://online.unishivaji.ac.in/mba/ | 2026-11-28 | FOUND (no amount) | DIFFERS (site shows an EMI amount the university does not print) |
| 5 | Duration | `:8083` '2 Years' | MBA page does not state years. The fee table splits the programme into "Part I" and "Part I & II" | https://online.unishivaji.ac.in/mba/ ; fee PDF | 2026-11-28 | NOT FOUND (in years) | UNCLEAR (Part I/II implies two parts; years not printed) |
| 6 | Eligibility | `:8062` '50% in graduation' | "Graduate from any Faculty"; "For Maharashtra State General Category - 50 % and Reserved Category - 45%"; "For Rest of Candidates Min. 50 % marks". Foreign students need an AIU equivalence certificate | https://online.unishivaji.ac.in/mba/ | 2026-11-28 | FOUND | MATCH on 50% (reserved 45% for Maharashtra could be added) |
| 7 | Exam mode | `:8056` examMode 'Online' | Not stated. The examination page is a CDOE navigation shell with no mode statement | https://online.unishivaji.ac.in/examination | 2026-11-28 | NOT FOUND | UNCLEAR |
| 8 | Specialisations | `:8081` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | "Electives Offered From 2024-2025 Onwards", "Dual Elective Policy" (any two of five): Marketing Management; Human Resource Management; Financial Management; Production and Operations Management; International Business | https://online.unishivaji.ac.in/mba/ | 2026-11-28 | FOUND | DIFFERS (remove Data Science and Digital Marketing; rename to the official five; note the any-two dual-elective rule) |
| 9 | AICTE | approvals have no AICTE | Portal links "aicte-mba-online-approval.pdf" (not read) | https://online.unishivaji.ac.in/approvals/aicte-mba-online-approval.pdf | 2026-11-28 | FOUND (link only) | n/a |
| 10 | Admission status | Not shown | Home banner: "Online Programme's admissions closed on 13th October 2026" | https://online.unishivaji.ac.in/ | 2026-11-28 | FOUND | n/a (reference) |
| 11 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8055`) | Register row 6356: 2026-27, July, Online(OL), Shivaji University, "MASTER OF BUSINESS ADMINISTRATION", PG. ODL row 12187 also. 2025-26 Online row 3632 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:8053` 'A++' | SHIVAJI UNIVERSITY, U-0325, cycle 4, CGPA 3.52, A++, declared 31-03-2021 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 222 | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:8052` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 10 · NOT FOUND 2 · BLOCKED 1. Compare: MATCH 4 · DIFFERS 3 (rows 3, 4, 8) · MISSING ON OUR SITE 1 (row 1) · UNCLEAR 2 · n/a 3.

## Notes

- `forWho` (`:8066`) says "Students in Pune and nearby cities"; Shivaji University is in Kolhapur.

## Questions

1. Shivaji's online MBA page does not state the duration in years; only the fee table's "Part I" / "Part I & II" split implies two parts. Can the site keep "2 Years", or should it read "Part I and Part II" until the brochure (image PDF) is checked? (https://online.unishivaji.ac.in/mba/ ; https://online.unishivaji.ac.in/uploads/mba/OLMBA.pdf)
