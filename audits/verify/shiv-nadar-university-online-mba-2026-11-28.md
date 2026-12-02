# Verify: shiv-nadar-university-online (Shiv Nadar Institution of Eminence), MBA in online mode

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 16 of 19)
**Site record:** `lib/data.ts:7089-7126` (programDetails.MBA at `:7113`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/shiv-nadar-university-online and https://edifyedu.in/universities/shiv-nadar-university-online/mba
**Official sources:** https://ace.snu.edu.in/mba-online-admission/ (Academy of Continuing Education; snu.edu.in's home page links ace.snu.edu.in). **The snu.edu.in programme page `/programs/mba-degree-in-online-mode` and its `/faqs` return 404 today.** The ACE page is undated. robots.txt allows both hosts.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | ACE admission page; the snu.edu.in programme page is gone (404) | https://ace.snu.edu.in/mba-online-admission/ ; https://snu.edu.in/programs/mba-degree-in-online-mode | 2026-11-28 | FOUND / UNCLEAR | MISSING ON OUR SITE |
| 2 | Fee (total) | `:7115` '₹500K – ₹500K'; `:7102-7103` feeMin 60000 / feeMax 200000 | "PROGRAM FEE INR 5,00,000" | https://ace.snu.edu.in/mba-online-admission/ | 2026-11-28 | FOUND | DIFFERS (the hub string matches the amount, but feeMin/feeMax are placeholders that feed fee filters) |
| 3 | Fee plan | None | Admission deposit INR 25,000; before Q1, Q3, Q5 and Q7: INR 1,25,000 each. The deposit is adjusted against the first-semester fee, leaving INR 1,00,000 | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:7104` emiFrom 2500 | EMIs "starting from INR 7844/-onwards (For each semester)", conditions apply, at the financing partner's discretion | same | 2026-11-28 | FOUND / UNCLEAR | DIFFERS (₹2,500 has no source. The official wording is odd: a per-semester EMI) |
| 5 | Duration | `:7116` '2 Years' | "2 YEAR MBA DEGREE with CAMPUS RESIDENCY" | same | 2026-11-28 | FOUND | MATCH (campus residency not mentioned on our site) |
| 6 | Eligibility | `:7105` 'Graduation with 50% marks from recognized university' | Bachelor's or equivalent with at least 50% or equivalent CGPA from recognised universities, deemed universities, INIs, or a professional body (ICAI, ICSI, ICWAI) | same | 2026-11-28 | FOUND | MATCH |
| 7 | Exam mode | `:7099` 'Online' | Not stated. Delivery: live online lectures, self-study material, recorded sessions, plus a campus residency | same | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; not stated) |
| 8 | Specialisations | `:7114` Data Science and Analytics, Digital Finance, Marketing | 4 SPECIALIZATIONS: Data Science & Analytics, Digital Finance, Human Resources, Marketing | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (Human Resources) |
| 9 | UGC-DEB 2026-27 | `:7098` approvals 'UGC DEB' | Online MBA rows 2021-22 to 2025-26 (2025-26 Online(OL)). **No row for 2026-27.** | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (absence) | DIFFERS (not on the 2026-27 register) |
| 10 | NAAC | `:7096` 'A' | SHIV NADAR UNIVERSITY: A, cycle 1, CGPA 3.06, declared 26-11-2019 (r444) | NAAC xlsx | 2026-11-28 | FOUND | MATCH (grade). Declared seven years ago; see Questions |
| 11 | NIRF | `:7095` nirf 57; badge `:7125` 'NIRF #57 (University 2025)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 3 · DIFFERS 4 · MISSING ON OUR SITE 3 · NOT CHECKED 1

## Notes

- The ACE page shows "Admission Closing Soon!" with no session or date.
- A 2024 online-MBA brochure is still hosted at https://snu.edu.in/site/assets/files/6997/mba-online-brochure_2024.pdf (downloaded, not used: dated 2024).
- audits/naac-audit-2026-11-19.md: snapshot validTill for SNU was 2026-11-26, which has now passed, so the grade drops out of llms.txt and the comparison table.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. SNU has no 2026-27 DEB row, and its own programme page is now 404. Is the online MBA still admitting? Should the hub be noindexed until that is confirmed?
2. NAAC A was declared 26-11-2019 with no newer cycle found. Hold the badge or show "declared Nov 2019"?
