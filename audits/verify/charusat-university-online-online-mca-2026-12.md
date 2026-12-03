# Verify: charusat-university-online (CHARUSAT, Charotar University of Science & Technology Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:4276-4350` (no officialUrl; naac `:4285`; examMode `:4288`; feeMin/feeMax `:4292-4293` 60000-200000 placeholder; top-level eligibility `:4295`; MCA block `:4313-4322`); `lib/content.ts:3593` MCA entry (sem1-4, highlight, metaDesc). No profile JSON, no MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://charusat.online/programs/mca.html and the syllabus PDF https://charusat.online/catalogs/Online%20MCA%20Syllabus%202026%E2%80%932027.pdf (scraping-env polite_get, robots obeyed). Brochure button has no URL.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on charusat.online (linked from charusat.ac.in, per the MBA sheet) | https://charusat.online/programs/mca.html | 2026-12-03 | FOUND | no officialUrl | MATCH (officialUrl gap) |
| 2 | Fee | "Annual Fee : 75,000 INR". No total printed | same | 2026-12-03 | FOUND | `:4315` '₹1.5L'; `lib/content.ts:3593` metaDesc 'Rs. 150K total'; `:4292-4293` placeholder range | FIX (₹1.5L is a derived sum, not printed: show ₹75,000 per year as printed) |
| 3 | Duration | "2 years"; syllabus: minimum 4 semesters (2 years), maximum 8 semesters (4 years) | page; syllabus PDF section 2 | 2026-12-03 | FOUND | `:4316` '2 Yrs' | MATCH |
| 4 | Eligibility | Eligibility section: bachelor's degree (or equivalent) any stream "with English as a subject". FAQ on the same page: "10+2 in any stream". Syllabus PDF: per admission committee regulations | page; syllabus PDF section 3 | 2026-12-03 | FOUND (two versions) | top-level `:4295` 'Graduation with 50% marks' (MBA-style; not printed on MCA hub per `display-guards.ts:89`) | FIX (two official rules conflict: print neither; never print a 50% floor) |
| 5 | Specialisations | None (elective slot "Elective-I" in Sem I, e.g. Cloud Computing) | page; syllabus PDF | 2026-12-03 | FOUND | `:4314` ['General'] | MATCH |
| 6 | Curriculum / credits | Sem I-IV subjects printed (see JSON). Page: "Total credits : 108"; syllabus PDF: "Total Credits of Programme (4 Semesters): 106" | page; syllabus PDF | 2026-12-03 | FOUND (credit total conflicts) | `lib/content.ts:3594-3597`: Sem 1-3 match; Sem 4 'Dissertation / Project Work \| Industrial Training' (split into two items) | FIX (Sem 4 is one item: "Dissertation / Project Work - Industrial Training"); credit total not printed (R8) |
| 7 | Project / internship | Sem III "Minor Project Work"; Sem IV "Dissertation / Project Work - Industrial Training" | page | 2026-12-03 | FOUND | `:4320` 'Industry project and virtual internship' | FIX (use the official names) |
| 8 | Learning method | Technology-assisted delivery and e-learning content; no physical attendance needed. Live or recorded not stated | page FAQ | 2026-12-03 | FOUND | `lib/content.ts:3593` highlight 'Live + Recorded C...' | FIX (live/recorded not printed on the MCA page: drop) |
| 9 | Exam mode | FAQ: "All Exam should be conducted Online mode"; proctored and under observation. Syllabus: final exam "through online mode or practical test or oral test" | page FAQ; syllabus PDF 5.1.2 | 2026-12-03 | FOUND | `:4288` 'Online' | MATCH |
| 10 | Career support | Not described | page | 2026-12-03 | NOT FOUND | `:4319` topCompanies 8 employers; `:4321` careerOutcome template | FIX (drop) |
| 11 | UGC-DEB 2026-27 | Row 22: 2026-27, July, Online(OL), Charotar University of Science & Technology, MCA (appears twice in the register copy). 2025-26 OL row 2858 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 12 | NAAC | not checked (page says "Graded A+ by NAAC") | - | - | NOT CHECKED | `:4285` 'A+' | - |

**Counts:** MATCH 5 · FIX 7 · UNCLEAR 0

## Notes
- The page also lists syllabus PDFs for 2024-25 and 2025-26; the 2026-27 PDF was read.
- The FAQ's "10+2 in any stream" reads like a copy of the BCA FAQ. It is still an official statement, so R8 applies.

## Decisions
- Fee (small uni, R2): print ₹75,000 per year as printed. Never print ₹1.5L or "Rs. 150K total" (our own sum). The metaDesc in `lib/content.ts:3593` must stop carrying the total.
- Eligibility: conflict (bachelor's with English vs 10+2), so no rule is printed; the answer points to the university.
- Credit total: 108 vs 106, not printed. Subject lists from the page (consistent with the 2026-27 syllabus PDF).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
