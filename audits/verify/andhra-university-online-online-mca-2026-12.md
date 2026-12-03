# Verify: andhra-university-online (Andhra University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · **MAJOR (Andhra): fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:4959-5017` (officialUrl `:4966`, examMode `:4976`, top-level eligibility `:4982`, programs `:4988` includes 'MCA'). There is NO `programDetails.MCA` block and no `programFees.mca`. `data/university-profiles/andhra-university-online.json:199` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official source read today:** https://onlineausde.andhrauniversity.edu.in/programme-detail/mca (scraping-env polite_get, robots obeyed; WebFetch cross-check). Semesters 2-4 sit behind tabs that are not in the served HTML; the brochure button has no URL.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page on the university's online subdomain | https://onlineausde.andhrauniversity.edu.in/programme-detail/mca | 2026-12-03 | FOUND | profile `:199` pageUrl same; `:4966` officialUrl portal | MATCH |
| 2 | Fee | Fee table: Program Fees ₹17,800 each semester, Total ₹71,200; Application ₹1,000 (Sem 1); Examination ₹1,000 each semester, Total ₹4,000; table "Total" row ₹76,200. Text: "₹76,200 total ... (program, application and exam fees)". Other fees where applicable (backlog, project, certificate). No scholarships | same | 2026-12-03 | FOUND | no MCA fee on the record (no `programDetails.MCA`, no `programFees.mca`); top-level `feeMin/feeMax` 60000-200000 placeholder | MISSING ON OUR SITE. MAJOR: note only, no change |
| 3 | Duration | "2 Year", 4 semesters; maximum not printed | same | 2026-12-03 | FOUND | no MCA block; profile '2 years' | MATCH (profile) |
| 4 | Eligibility | BCA / B.E. CSE or equivalent, or B.Sc / B.Com / BA "with mathematics at 10+2 level or at Graduation level" (bridge courses as per norms) and "at least 50% marks (45% ... reserved category)" | same | 2026-12-03 | FOUND | top-level `:4982` 'Graduation with 50% marks' (MBA-style, no maths; not printed on MCA hub per `display-guards.ts:89`); profile `:199` truncated but correct | FIX (complete the profile text; never use `:4982` for MCA) |
| 5 | Specialisations | None listed | same | 2026-12-03 | FOUND | no MCA block, so no specs | MATCH |
| 6 | Curriculum | Semester 1 printed with credits: Operating Systems 4; Computer Organization 4; Data Warehousing & Data Mining 4; Object Oriented Programming 4; Artificial Intelligence 4. Semesters 2-4 not in the served page | same | 2026-12-03 | FOUND (Sem 1 only) | profile curriculum [] | MISSING ON OUR SITE (Sem 1 only) |
| 7 | Project / internship | Only a project/dissertation fee line (₹400). No project description, no internship | same | 2026-12-03 | NOT FOUND | none | NOT PUBLISHED (decision: no project or internship line) |
| 8 | Learning method | "delivered 100% online through a Learning Management System (LMS)"; live and recorded sessions; Quick Learning Book, digital textbook, simulated case studies, practice tests | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Continuous evaluation 30% (2 MCQ assignments per subject); semester-end 70% "conducted as online, proctored exams" | same | 2026-12-03 | FOUND | `:4976` 'Online' | MATCH |
| 10 | Career support | Career guidance (planning, industry trends, skill development) and placement guidance; the university says it "can't promise specific job offers or salaries" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 11 | UGC-DEB 2026-27 | Row 12277: 2026-27, July, Online(OL), Andhra University, MCA. Also ODL row 11717 (2026-27). 2025-26 OL row 483 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:4973` 'A++' | - |

**Counts:** MATCH 6 · FIX 1 · MISSING ON OUR SITE 4 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The university prints its own all-in total (₹76,200: programme, application and exam fees). That is the "total" figure; ₹71,200 is the programme-fee total row. Neither is on our site.
- The page markets "₹58,000 worth of certifications". Not recorded as a fee.

## Decisions
- Fee (MAJOR): note only for FIX-LOG. The writer may quote the university's own figures in the guide only if the MAJOR rule allows guide text; no change to lib/data.ts fee fields.
- No `programDetails.MCA` block exists. The guide carries duration, eligibility and Sem 1 subjects; Semesters 2-4 are not printed (not served).
- Project and internship: NOT PUBLISHED, no line.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.

## Addendum: lib/content.ts MCA entry (`lib/content.ts:3663-3668`)
| # | Fact | Official source says | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 13 | Sem 1 syllabus | Operating Systems; Computer Organization; Data Warehousing & Data Mining; Object Oriented Programming; Artificial Intelligence (4 credits each) | https://onlineausde.andhrauniversity.edu.in/programme-detail/mca | 2026-12-03 | FOUND | `:3664` 'IT & Programming with C \| Computer Organization' | FIX (replace with the official Sem 1 list) |
| 14 | Sem 2-4 syllabus | Not in the served page | same | 2026-12-03 | NOT FOUND | `:3665-3667` lists (incl. 'Major Internship Project') | FIX (unsourced: stop printing) |
