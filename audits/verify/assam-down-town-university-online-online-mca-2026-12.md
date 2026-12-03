# Verify: assam-down-town-university-online (Assam down town University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:10257-10300` (no officialUrl; examMode `:10270`; feeMin/feeMax `:10273-10274` 90000; top-level eligibility `:10276`; tagline/description `:10278-10279`; MCA block `:10284-10293`); `lib/content.ts:4827-4833` MCA highlight/overview/metaDesc; `data/university-profiles/assam-down-town-university-online.json:187` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://adtuonline.in/mca.html, https://adtuonline.in/pdf/MCA-program-structure.pdf, https://adtuonline.in/pdf/Brochure_Online.pdf, https://adtuonline.in/admission-guidelines.html, https://adtuonline.in/faq.html, https://adtuonline.in/evaluation-system.html (scraping-env polite_get, robots obeyed).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA page on AdtU Online (CDOE); linked from adtu.in | https://adtuonline.in/mca.html | 2026-12-03 | FOUND | profile `:187` pageUrl same; no officialUrl | MATCH (officialUrl gap) |
| 2 | Fee | No rupee figure on the MCA page, admission guidelines ("Tuition fees may be paid in lump sum or through installment plans"), FAQ or brochure | https://adtuonline.in/mca.html ; https://adtuonline.in/admission-guidelines.html | 2026-12-03 | NOT FOUND | `:10286` '₹90K'; `:10273-10274` 90000; `lib/content.ts:4831` metaDesc 'Rs. 90K total' | FIX (unsourced fee: suppress through the existing path) |
| 3 | Duration | "2 Years (4 Semesters)"; maximum not printed | https://adtuonline.in/mca.html | 2026-12-03 | FOUND | `:10287` '2 Yrs' | MATCH |
| 4 | Eligibility | MCA page: "Bachelor's Degree". FAQ: PG candidates "must hold a recognized bachelor's degree"; the 50% floor is stated for the MBA only. Guidelines: bachelor's "in the relevant field" | mca.html; faq.html; admission-guidelines.html | 2026-12-03 | FOUND | top-level `:10276` 'Graduation with 50% marks' (MBA-style; not printed on MCA hub per `display-guards.ts:89` but this record has MCA only) | FIX (no 50% floor for MCA; print "a recognised bachelor's degree") |
| 5 | Specialisations | One chosen in Sem 3 and kept to the end: Data Science; AI/ML | mca.html; MCA-program-structure.pdf | 2026-12-03 | FOUND | `:10285` 'Artificial Intelligence & Machine Learning', 'Data Science' | MATCH |
| 6 | Curriculum | Sem 1-4 subjects with credits printed (see JSON). Page and structure PDF: "Total Credit= 82"; the general brochure prints a different list and "Total Credit= 84" | mca.html; MCA-program-structure.pdf; Brochure_Online.pdf | 2026-12-03 | FOUND (credit total conflicts) | profile curriculum Sem 1 claim; no sem lists in `lib/content.ts:4827` | MISSING ON OUR SITE (subjects); credit total not printed (R8) |
| 7 | Project / internship | Project I (Sem 3, 6 credits); Project II (Sem 4, 12 credits). Internship not mentioned | mca.html | 2026-12-03 | FOUND | `:10291` 'Industry project and virtual internship' | FIX (state Project I/II; drop internship) |
| 8 | Learning method | "100% Online with Live & Recorded Sessions" | mca.html | 2026-12-03 | FOUND | `:10279` description adds '24x7 LMS access'; `lib/content.ts:4828` '24x7 Learning Support' | FIX (drop "24x7" claims: not printed) |
| 9 | Exam mode | End-semester exams "Conducted online through a secure, AI-enabled proctored system" | https://adtuonline.in/evaluation-system.html | 2026-12-03 | FOUND | `:10270` 'Online' | MATCH |
| 10 | Career support | Brochure page "Some of our Recruiters" (names). No career-support services described for the MCA | Brochure_Online.pdf | 2026-12-03 | NOT FOUND (services) | `:10290` topCompanies 8 employers; `:10292` careerOutcome template | FIX (drop employer list; no career line) |
| 11 | UGC-DEB 2026-27 | Row 11545: 2026-27, July, Online(OL), Assam Down Town University, MCA. 2025-26 OL row 2597 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:10267` 'A+' | - |

**Counts:** MATCH 5 · FIX 6 · MISSING ON OUR SITE 1 · UNCLEAR 0

## Notes
- Header on the MCA page says "Admission Open 2027-28".
- The brochure's MCA structure (84 credits, Software Engineering, Computer Network, The Art of the Job Interview, etc.) differs from the MCA page and the dedicated structure PDF (82 credits). The page and the programme-specific PDF agree with each other.

## Decisions
- Fee (small uni, R2): no official figure. `₹90K` (`:10286`, `:10273-10274`) and the content.ts metaDesc "Rs. 90K total" must stop printing through the existing suppression path. Do not weaken a fee gate; if a gate blocks removal, suppress display and log it.
- Eligibility: print "a recognised bachelor's degree"; no % floor, no maths rule (none printed).
- Curriculum: print subjects from the MCA page (identical to the structure PDF). Credit total: two official figures (82 vs 84), so no total is printed (R8).
- "24x7" support/LMS claims, internship and employer list: drop.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
