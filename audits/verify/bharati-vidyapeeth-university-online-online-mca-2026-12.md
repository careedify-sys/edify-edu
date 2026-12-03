# Verify: bharati-vidyapeeth-university-online (Bharati Vidyapeeth (Deemed to be University) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:5796-5901` (officialUrl `:5801`, programFees mba only `:5804`, naac `:5824`, examMode `:5827`, top-level eligibility `:5833`, MCA block `:5857-5868`); `lib/content.ts:3680-3690` MCA entry; `data/university-profiles/bharati-vidyapeeth-university-online.json:227` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://bharatividyapeethonline.com/courses/mca/ , https://bharatividyapeethonline.com/examination/ , https://bharatividyapeethonline.com/placement-2/ (scraping-env polite_get and WebFetch, robots obeyed). The exam guidelines PDF on bvp-prod-media.s3 is disallowed by robots: BLOCKED, not read. The syllabus link is a SharePoint file (not read).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA course page | https://bharatividyapeethonline.com/courses/mca/ | 2026-12-03 | FOUND | `:5801` officialUrl; profile `:227` pageUrl same | MATCH |
| 2 | Fee | Fee Structure: "Program Fees (Tuition + Exam fees)" ₹146,000; Registration ₹1,000 and Admission ₹1,000 (non-refundable) listed separately; backlog exam Rs. 400 per subject. Header "Price ₹146,000.00". Program Details table: "Fees INR 112000/-" | same | 2026-12-03 | FOUND (two figures on one page) | `:5861` '₹1,46,000'; `lib/content.ts:3688` metaDesc 'Rs. 134K total' | MATCH for data.ts (₹1,46,000 printed twice). content.ts metaDesc stale. MAJOR: note only, no change |
| 3 | Duration | "24 months"; 4 semesters; "Course Duration 104 week". Maximum not printed | same | 2026-12-03 | FOUND | `:5862` '2 Yrs' | MATCH |
| 4 | Eligibility | BCA / CS or engineering degree; or B.Sc/B.Com/B.A with bridge courses; or any graduation "preferably with mathematics"; "at least 50% marks (45% for SC/ST)"; no-maths and no-IT backgrounds take compulsory bridge courses; final-year may apply; admission on merit at BVDU All India Entrance Test | same | 2026-12-03 | FOUND | MCA block none; top-level `:5833` 'Graduation with 50% marks' (MBA-style, not printed on MCA hub per `display-guards.ts:89`); profile `:227` partial (no %) | FIX (profile and guide carry the full rule) |
| 5 | Specialisations | 12 elective groups: Data Science, Mobile Computing, Information Systems, Big Data, Cyber Security, Cloud Computing, Linux, Open-Source Technologies, Data Management, Dot Net Technologies, IOT, Net Centric Technologies | same | 2026-12-03 | FOUND | `:5858` same 12 | MATCH |
| 6 | Curriculum / credits | Sem I 32, Sem II 32, Sem III 30, Sem IV 20; "Total 114 Credits"; 28 courses + 3 projects; subject lists printed (see JSON) | same | 2026-12-03 | FOUND | `lib/content.ts:3681-3684` sem lists | MATCH (content.ts agrees with the page) |
| 7 | Project / internship | Minor Project 1 (Sem 2), Minor Project 2 (Sem 3), "Major Internship Project" (Sem 4, 10 credits) | same | 2026-12-03 | FOUND | `:5866` 'Industry project and virtual internship' | FIX ("virtual" not printed; use the official project names) |
| 8 | Learning method | LMS lectures; "Synchronous as well as Asynchronous lectures", discussion forums, hands-on practicals and assignments; MOOCs each semester | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Examinations "Held at the end of each semester"; internal 30%, final 70%. Online or centre not stated; exam page has timetables only; guidelines PDF blocked by robots | same; https://bharatividyapeethonline.com/examination/ | 2026-12-03 | NOT FOUND (mode) | `:5827` 'Online' | FIX (R1: neutral exam line on MCA pages) |
| 10 | Career support | Career counselling; placement training and grooming; mock tests and mock interviews; virtual placement drives; FAQ: "CDOE does not give any placement" | https://bharatividyapeethonline.com/placement-2/ | 2026-12-03 | FOUND | `:5865` topCompanies 8 employers; `:5867` careerOutcome template | FIX (drop employers; state assistance and the no-placement line) |
| 11 | UGC-DEB 2026-27 | Row 11698: 2026-27, July, Online(OL), Bharati Vidyapeeth (Deemed to be University), MCA. Also ODL row 11745 (2026-27). 2025-26 OL row 4320 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | not checked. Internal mismatch: `:5824` 'A++' vs `lib/content.ts:3685` highlight 'NAAC A+' | - | - | NOT CHECKED | as stated | FIX (internal mismatch) |

**Counts:** MATCH 6 · FIX 6 · MISSING ON OUR SITE 1 · UNCLEAR 0

## Notes
- The page prints two different fee figures (₹146,000 in the fee structure and price; INR 112000 in the Program Details table). Our ₹1,46,000 matches the fee-structure figure. MAJOR: note for FIX-LOG.
- Batches: "2 Batch (January – June)" as printed.

## Decisions
- Fee (MAJOR): note only. Flag that the official page carries two figures and that `lib/content.ts:3688` metaDesc "Rs. 134K total" matches neither (stale meta, not a fee field; writers decide under the MAJOR rule).
- Exam mode: NOT PUBLISHED (guidelines PDF blocked by robots). Neutral line (R1).
- Internship wording and employers: use the official project names; drop employer list.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
