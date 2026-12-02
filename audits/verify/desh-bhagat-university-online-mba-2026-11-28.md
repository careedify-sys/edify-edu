# Verify: desh-bhagat-university-online (DBU Online, CDOE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5523-5599` (`officialUrl`, `programFees.mba` 120000; no `feePlans`)
**Official sources read today (robots allow):** https://dbuonline.in/program/mba/ and https://www.deshbhagatuniversity.in/ (links to https://dbuonline.in/).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | dbuonline.in; deshbhagatuniversity.in links to it | https://www.deshbhagatuniversity.in/ | 2026-11-28 | FOUND | `:5527` officialUrl 'https://dbuonline.in' | MATCH |
| 2 | Fee total and label | "Program Fee", "Fees: INR 1,20,000" | https://dbuonline.in/program/mba/ | 2026-11-28 | FOUND | `:5529` programFees.mba 120000; `:5557` MBA.fees '₹1,20,000' | MATCH |
| 3 | Semester payment and exam fee | "INR 1,20,000 / 4 = INR 30,000/-" (printed by DBU); "Examination Fee: INR 1,500/- (Per Semester)" | same | 2026-11-28 | FOUND | No `feePlans`; exam fee only in a code comment | MISSING ON OUR SITE |
| 4 | EMI | None printed | same | 2026-11-28 | NOT FOUND | `:5545` emiFrom 2500 | DIFFERS |
| 5 | Duration | "2 Years/ 4 Semesters" | same | 2026-11-28 | FOUND | `:5558` '2 Years' | MATCH |
| 6 | Eligibility | "Direct Entry: Bachelor's degree with at least 45% marks" | same | 2026-11-28 | FOUND | `:5546` 50% | DIFFERS (DBU prints 45%) |
| 7 | Exam mode | Not stated on the MBA page | same | 2026-11-28 | NOT FOUND | `:5540` 'Online' | UNCLEAR |
| 8 | Specialisations | "Online MBA Degree Specializations": Finance; HRM; Digital Marketing; Marketing Management; Logistics & Supply Chain Management; Hospital Management; Entrepreneurship | same | 2026-11-28 | FOUND | `:5556` General Management, Finance | DIFFERS (site 2; DBU lists 7, and no "General Management") |
| 9 | UGC-DEB 2026-27 | Row 11379: 2026-27, July, Online(OL), Desh Bhagat University, MASTER OF BUSINESS ADMINISTRATION. The ODL row (11931) is "MBA (GENERAL)" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 10 | NAAC | DESH BHAGAT UNIVERSITY (U-0684), cycle 1, CGPA 3.27, A+, declared 16-05-2024 | NAAC xlsx Sl 296 | 2026-11-28 | FOUND | `:5537` 'A+' | MATCH |
| 11 | NIRF | Not in the 2025 University list or bands, nor Management | NIRF 2025 pages | 2026-11-28 | NOT FOUND | `:5536` nirf 999 | MATCH (no claim) |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 1 · UNCLEAR 1 · MATCH 6

## Notes
- University-level feeMin/feeMax (`:5543-5544`) are still the 60,000 to 2,00,000 placeholder, which matches no DBU figure. It is not an MBA field, but the hub may read it.
- Page defect on DBU's side: the MBA page's Semester 3 tab lists MCA course codes (MCAS-301 OL, Java Programming and so on). Do not copy any syllabus from this page.
- The page header says "Admission Registrations Open For Session Jan Intake 2027".

## Questions
- None blocking.
