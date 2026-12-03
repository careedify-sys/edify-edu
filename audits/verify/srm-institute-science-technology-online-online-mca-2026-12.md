# Verify: srm-institute-science-technology-online (SRM Institute of Science and Technology), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:7517-7640` (examMode `:7530`, feeMin/feeMax `:7533-7534`, eligibility `:7536`, MCA block `:7564-7573`); profile `data/university-profiles/srm-institute-science-technology-online.json:227`. No MCA hub content JSON.
**Official sources read today:** https://degrees.srmonline.in/online-mca-srm (WebFetch returned 403; the same page read with scraping-env polite_get, robots obeyed, HTTP 200). Brochure behind a lead form.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Online MCA with 3 Elective Tracks" | https://degrees.srmonline.in/online-mca-srm | 2026-12-03 | FOUND | profile `:227` pageUrl same | MATCH |
| 2 | Fee | "The Course Fee is ₹ 1,50,000 + GST"; Full Fee Payment ₹1,50,000; "Total Fee (on semester-wise payment): ₹ 1,60,000" (₹40,000 x 4 semesters printed); "Examination Fee is not included in the Program Fee" | same | 2026-12-03 | FOUND | `:7566` '₹1.5L' | DIFFERS in completeness (MAJOR: note only, no change) |
| 3 | Duration | "2-year program divided into four semesters"; maximum not stated | same | 2026-12-03 | FOUND | `:7567` '2 Yrs' | MATCH |
| 4 | Eligibility | Any graduation "preferably with Mathematics/Statistics at 10+2 level or at Graduation level"; at least 50%; learners without maths must complete a bridge course | same | 2026-12-03 | FOUND | `:7536` 'Graduation with minimum 50% aggregate marks from recognized university' (top-level); profile `:227` matches official | DIFFERS (maths preference and bridge course missing) |
| 5 | Specialisations | Electives: General Computer Applications; Generative AI; Cyber Security and Forensics | same | 2026-12-03 | FOUND | `:7565` 'General', 'Generative AI' | DIFFERS (Cyber Security and Forensics missing; content freeze: guide text only) |
| 6 | Curriculum | Sem 1-4 core list plus elective courses in Sem 2 and 3 (see JSON); "curriculum listed above are indicative" | same | 2026-12-03 | FOUND | profile curriculum summary only | MISSING ON OUR SITE |
| 7 | Project | Sem 3 Mini Project; Sem 4 Capstone Project | same | 2026-12-03 | FOUND | `:7571` 'Industry project and virtual internship' | Project MATCH in part; internship NOT PUBLISHED (decision: drop) |
| 8 | Learning method | "Attend live sessions with experts on weekends and access pre-recorded lectures on weekdays"; weekend mentor doubt-clearing; badge "LIVE Online" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated on the programme page (only the site privacy policy mentions proctored exams in general) | same | 2026-12-03 | NOT FOUND | `:7530` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 10 | Career support | Online Career Service Track: up to 3 interview opportunities, assessments, employability training; "Placement is supported but not guaranteed"; OCST priced separately ₹4,500-₹6,000 + GST | same | 2026-12-03 | FOUND | `:7570` topCompanies 8 employers | NOT PUBLISHED for employers (decision: drop); career support MISSING ON OUR SITE |
| 11 | UGC-DEB 2026-27 | Row 10833: 2026-27, July, Online(OL), SRM Institute of Science and Technology, MCA. Also ODL 11974; 2025-26 OL 1010 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | Page says NAAC A++; not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:7527` 'A++' | not checked |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 3 · UNCLEAR 0 (plus 1 not checked)

## Notes
- The page markets "₹3.5-6 LPA" and "EMI starting at ₹ 5,882/month". Neither is recorded.
- Two official prices coexist by payment plan (₹1,50,000 full, ₹1,60,000 semester-wise), both before GST and exam fee.

## Decisions (no questions for Rishi)
- Fee (MAJOR): note only. FIX-LOG note: our ₹1.5L omits "+ GST", the exam fee and the ₹1,60,000 semester-wise plan.
- Eligibility: add programDetails.MCA.eligibility with the printed rule (maths/stats preferred, 50%, bridge course without maths).
- Specs: keep 'General' and 'Generative AI'. Cyber Security and Forensics goes in the guide as text only (no new URL).
- Exam mode: drop "Online" on MCA pages. Internship line and topCompanies: drop. Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
