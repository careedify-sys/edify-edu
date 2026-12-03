# Verify: integral-university-online (Integral University, Lucknow), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:3162-3256`; programs `:3189` lists MCA but there is **no programDetails.MCA block**. No profile JSON, no MCA content JSON.
**Official sources read today (Obscura `--obey-robots`; iulonline.in robots 404 = allow):** https://iulonline.in/master-of-computer-application (incl. the eligibility "Read more" panel and FAQ). www.iul.ac.in is robots-blocked for ClaudeBot (not fetched).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | M.C.A. page on the online portal | https://iulonline.in/master-of-computer-application | 2026-12-03 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | "Total Program Fees : ₹ 67500/ (all inclusive)"; "Semester Fee : ₹ 17000/" | same | 2026-12-03 | FOUND | no MCA fee; hub falls back on MBA-led feeMin/feeMax 67500 (`:3179-3180`) | MISSING ON OUR SITE (FIX) |
| 3 | Duration | 2 years, 4 semesters, 24 months | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 4 | Eligibility | CS/IT degree; or bachelor's with Maths/Stats/Business Math/QT/CA/IT at graduation or 10+2; else compulsory maths bridge course. No % | same | 2026-12-03 | FOUND | `:3183` MBA rule (not printed on MCA pages) | MISSING ON OUR SITE (FIX) |
| 5 | Specialisations | None named for MCA | same | 2026-12-03 | FOUND | none | MATCH |
| 6 | Curriculum | Semester 1-4 subject lists with codes (see JSON); sem 1 includes "Mathematical Methods (Bridge Course)" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "MAJOR PROJECT". No internship | same | 2026-12-03 | FOUND | none | MATCH (no claim) |
| 8 | Learning method | LMS; live interactive sessions; recorded video; e-books; digital library; practice tests; four-quadrant approach | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | "Examinations will be conducted through the online mode." | same (FAQ) | 2026-12-03 | FOUND | `:3173` 'Online' | MATCH |
| 10 | Career support | "Career Counselling and Placement Guidance"; industry readiness webinars from final semester | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 11 | UGC-DEB 2026-27 | Row 11304: 2026-27, July, Online(OL), MASTER OF COMPUTER APPLICATION. 2025-26 OL 4984 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 4 · DIFFERS 0 · MISSING ON OUR SITE 7 · NOT PUBLISHED 0 · UNCLEAR 0

## Notes
- The ₹67,500 shown on the MCA hub today is the MBA fee leaking through the top-level fields. It happens to equal the MCA's own published total.
- 4 x ₹17,000 is not ₹67,500. Not reconciled: the university publishes its own all-inclusive total, which we copy as printed.

## Decisions (no questions for Rishi)
- Add a programDetails.MCA block from the MCA page: fees '₹67,500' (university's all-inclusive total), '2 Years', no named specs, eligibility as printed. No new URLs (the hub already exists via programs).
- Exam mode FOUND: keep "Online".
- No internship or employer lines.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
