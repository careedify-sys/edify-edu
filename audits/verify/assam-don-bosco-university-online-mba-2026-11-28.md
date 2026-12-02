# Verify: assam-don-bosco-university-online (ADBU, DBU CDOE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5235-5306` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today (robots 404 = allow):** https://dbuniversity.ac.in/dbucdoe/online-mba and the CDOE "Programme Prospectus" PDF https://dbuniversity.ac.in/dbucdoe/assets/pdf/Programme%20Prospectus.pdf (pp. 13-14). The portal sits on the university's own domain. The older "DBU_CDOE_Online _MBA_Prospectus.pdf" link returns 404.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | dbuniversity.ac.in/dbucdoe ("DBU Online"), on the main domain | https://dbuniversity.ac.in/dbucdoe/ | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee total and label | FAQ: "The stated total program fee is ₹96,000." Prospectus: "FEE STRUCTURE (Full Payment – INR)", MBA 96,000 | https://dbuniversity.ac.in/dbucdoe/online-mba ; prospectus p.14 | 2026-11-28 | FOUND | `:5263` MBA.fees '₹60K – ₹200K'; `:5250-5251` feeMin 60000, feeMax 200000 | DIFFERS (site ₹60K–₹200K vs ADBU ₹96,000 full payment) |
| 3 | Year and semester plans | FAQ: "pay ₹48,850 per year or ₹25,275 per semester" | online-mba page FAQ 11 | 2026-11-28 | FOUND | No `feePlans` | MISSING ON OUR SITE |
| 4 | EMI | No EMI figure printed ("Flexible payment plans (as per policy)") | online-mba page | 2026-11-28 | NOT FOUND | `:5252` emiFrom 2500 | DIFFERS |
| 5 | Duration | "2 Years (4 Semesters)"; prospectus: minimum 2 years, maximum 4 years | online-mba page; prospectus p.13 | 2026-11-28 | FOUND | `:5264` '2 Yrs (max 4)' | MATCH |
| 6 | Eligibility | Indian student: "A graduate in any stream from a recognised University." No percentage | online-mba page; prospectus p.13 | 2026-11-28 | FOUND | `:5253` 50% | DIFFERS (ADBU prints no 50% floor) |
| 7 | Exam mode | "live video proctoring, facial recognition, and AI-based monitoring"; learners schedule the exam on the LMS | online-mba page, admission steps 6-7 | 2026-11-28 | FOUND | `:5247` 'Online' | MATCH |
| 8 | Specialisations | Six: Project Management, Supply Chain Management, Operations Management, Human Resource Management, Finance Management, Marketing Management | online-mba page; prospectus p.14 | 2026-11-28 | FOUND | `:5262` same six | MATCH |
| 9 | UGC-DEB 2026-27 | Row 11560: 2026-27, July, Online(OL), Assam Don Bosco University, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 3532 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 10 | NAAC | ASSAM DON BOSCO UNIVERSITY (U-0049), cycle 2, CGPA 3.08, A, declared 30-11-2021 | NAAC xlsx Sl 30 | 2026-11-28 | FOUND | `:5243` 'A' | MATCH |
| 11 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5242` nirf 999 | MATCH (no NIRF claim) |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 2 · MATCH 6

## Notes
- The page also advertises a scholarship as a percentage; not recorded.
- ADBU prints three figures (₹96,000 full payment; ₹48,850 a year; ₹25,275 a semester). Show them as printed, each with its label. Do not compute any total from the year or semester figures.
- NAAC: five years from 30-11-2021 would be about now (end of November 2026). That is an inference; check for a renewed grade before the next NAAC sweep.

## Questions
- None blocking.
