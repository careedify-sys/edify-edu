# Verify: central-university-himachal-pradesh-online (Central University of Himachal Pradesh, CDOE), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:5122-5177` (officialUrl `:5127`, naac `:5135`, examMode `:5138`, programFees mba only `:5144`, feeMin/feeMax `:5146-5147` 96800 = MBA fee, top-level eligibility `:5151`, programs `:5157` includes 'MCA'). No `programDetails.MCA` block. No `lib/content.ts` MCA entry. `data/university-profiles/central-university-himachal-pradesh-online.json:221` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-computer-applications-mca-programme , https://cdoe.cuhimachal.ac.in/fees-structure , https://cdoe.cuhimachal.ac.in/faqs , MCA Programme Guide PDF https://cdoe.cuhimachal.ac.in/storage/programmes/guide/two-years-online-master-of-computer-applications-mca-programme-guide-1754128134.pdf (scraping-env polite_get, robots obeyed). The July-2026 admission prospectus (https://cdoe.cuhimachal.ac.in/documents/book.pdf, 75 MB) is image-only: no text layer, not read.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | CDOE programme page "Two Years Online Master of Computer Applications (MCA) Programme" | https://cdoe.cuhimachal.ac.in/programme-details/two-years-online-master-of-computer-applications-mca-programme | 2026-12-03 | FOUND | profile `:221` pageUrl same | MATCH |
| 2 | Fee | Programme page and fee page: Sem 1 ₹20,950; Sem 2 ₹15,400; Sem 3 ₹19,350; Sem 4 ₹14,500; "Total Fees 70,200 INR". Fee page: excludes Rs. 2,000 registration/admission/application fee; "only for July 2025 session"; bridge-course e-Suvidha fee extra. Programme Guide (Aug 2025): Total Rs. 65,000 "Excluding e-Suvidha fee" | programme page; https://cdoe.cuhimachal.ac.in/fees-structure ; Programme Guide PDF | 2026-12-03 | FOUND | no MCA fee on record (no `programDetails.MCA`, no `programFees.mca`); `:5146-5147` 96800 is the MBA fee | FIX (MISSING ON OUR SITE: print the university's own total ₹70,200 as published) |
| 3 | Duration | "2 Years (4 Semesters)"; Guide: minimum and maximum duration "in accordance with the UGC guidelines" (no number) | programme page; Guide 3.4 | 2026-12-03 | FOUND | no MCA block; profile 'Two years' | MATCH |
| 4 | Eligibility | BCA / B.E. CSE or equivalent; OR bachelor's in any discipline "with Mathematics at 10+2 Level or at Graduation Level", with a 4-credit bridge course in Sem 1 (PGDCA holders exempt). No % floor. Merit in qualifying exam; admission via Samarth portal; no maximum age | programme page; Guide 3.1-3.3 | 2026-12-03 | FOUND | top-level `:5151` 'Graduation in any stream ...' (MBA rule; not printed on MCA hub per `display-guards.ts:89`); profile `:221` matches | MATCH (profile); FIX for any MCA use of `:5151` |
| 5 | Specialisations | None | programme page; Guide | 2026-12-03 | FOUND | no MCA block | MATCH |
| 6 | Curriculum / credits | Guide: 80 credits (three-year UG entrants) or 40 credits (four-year UG entrants); Sem 1-4 course lists with credits (see JSON); Sem 3-4 research track (Literature Review, Research Proposal, Dissertation) | Guide 3.6, 4 | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project | Sem 4 Dissertation (8 credits); Sem 3 Research Proposal; Sem 4 Research Paper Publication | Guide 4 | 2026-12-03 | FOUND | no MCA block | MISSING ON OUR SITE |
| 8 | Learning method | SWAYAM four-quadrant approach; e-SLM in English; e-tutorials (video lectures), discussion forum, live sessions in Hindi and English; 75% participation needed before end-semester exams | https://cdoe.cuhimachal.ac.in/faqs | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | FAQ: "Proctored examinations will be conducted"; CIA and ESE "through physical/online/proctored mode ... as decided by the university" | https://cdoe.cuhimachal.ac.in/faqs | 2026-12-03 | FOUND (not specific) | `:5138` 'Online'; profile 'Proctored exams' | FIX (online vs physical not fixed: R1 neutral line; may say "proctored examinations" as stated) |
| 10 | Career support | Not described | programme page | 2026-12-03 | NOT FOUND | none | NOT PUBLISHED (no line) |
| 11 | UGC-DEB 2026-27 | Row 11523: 2026-27, July, Online(OL), Central University of Himachal Pradesh, MCA. 2025-26 OL row 3615 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 12 | NAAC | not checked on naac.gov.in (Guide says "A+" with CGPA 3.42) | - | - | NOT CHECKED | `:5135` 'A+' | - |

**Counts:** MATCH 6 · FIX 3 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- ₹70,200 (web pages, July 2025 session) and Rs. 65,000 (Guide, "Excluding e-Suvidha fee") have different stated scopes, so they are not treated as conflicting figures for the same thing. The university's own published "Total Fees" on both current web pages is ₹70,200.
- International students and NRIs pay double, calculated in USD (fee page).

## Decisions
- Fee (small uni, R2): print "Total Fees ₹70,200" exactly as published, with the semester split, noting that the ₹2,000 registration/admission/application fee is separate and that the university labels it the July 2025 session fee. Do not add the ₹2,000. Do not print the Guide's Rs. 65,000.
- The MCA hub must not show the MBA fee (₹96,800) or any feeMin/feeMax derived from it.
- Exam mode: neutral line; "proctored examinations" may be stated as the university's wording.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
