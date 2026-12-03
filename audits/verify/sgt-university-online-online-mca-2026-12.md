# Verify: sgt-university-online (SGT University, Shree Guru Gobind Singh Tricentenary University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · Not a major university: fee fix allowed.
**Site record:** `lib/data.ts:5018-5122` (MCA block `:5061-5069`); `data/university-profiles/sgt-university-online.json` programmes.MCA
**Official sources read today:** https://sgtonline.in/mca and its linked brochure https://sgtonline.in/assets/files/online-mca-brochure-2026-july.pdf ; https://sgtonline.in/sgt-online-scholarships-emi-support.html (scraping-env polite_get, robots obeyed).
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA page plus July 2026 MCA brochure | https://sgtonline.in/mca | 2026-12-03 | FOUND | profile pageUrl same; `data.ts:5024` officialUrl sgtonline.in | MATCH |
| 2 | Fee | Brochure: "Program Total" 1,41,000; Reg Fee one time 1000; Course Fee sem-wise 35,000 (India and SAARC). Page hero: "₹ 35,000 Per semester" | https://sgtonline.in/assets/files/online-mca-brochure-2026-july.pdf | 2026-12-03 | FOUND | `:5063` '₹98,000' | DIFFERS |
| 3 | Duration | "2 years (4 Semesters)"; maximum not printed | https://sgtonline.in/mca | 2026-12-03 | FOUND | `:5064` '2 Yrs' | MATCH |
| 4 | Eligibility | "Any Graduation". Bridge course in C for non-computer background. No % or maths rule printed | https://sgtonline.in/mca | 2026-12-03 | FOUND | `:5052` "Bachelor's degree in any discipline ... (no minimum percentage published)" | MATCH |
| 5 | Specialisations | 4: AI & ML, Data Science, Cyber Security, Blockchain Technology; chosen in semester 2 | brochure | 2026-12-03 | FOUND | `:5062` same four | MATCH |
| 6 | Curriculum | Semester I-IV course lists printed; four DSE courses per specialisation (see JSON); 96 credits | https://sgtonline.in/mca ; brochure | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem III "Internship"; Sem IV "Project". Virtual internship not stated | https://sgtonline.in/mca | 2026-12-03 | FOUND | `:5068` 'Industry project and virtual internship' | DIFFERS (reword) |
| 8 | Learning method | Weekend live classes; blend of live and recorded; LMS app, forums, mentor | https://sgtonline.in/mca ; brochure | 2026-12-03 | FOUND | profile highlights carry part of it | MISSING ON OUR SITE (guide) |
| 9 | Exam mode | "complete proctored exams from anywhere"; brochure "Secure exams from home" | https://sgtonline.in/mca | 2026-12-03 | FOUND | `:5044` 'Online' | MATCH |
| 10 | Career support | Career Advancement centre: recruitment drives, guidance, mock interviews; resume and LinkedIn help | https://sgtonline.in/mca ; brochure | 2026-12-03 | FOUND | `:5067` topCompanies 6 employers | NOT PUBLISHED for our employer list (drop) |
| 11 | UGC-DEB 2026-27 | Row 11522: 2026-27, July, Online(OL), MASTER OF COMPUTER APPLICATIONS. Also 2025-26 row 4407 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:5041` 'A+' | not checked |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 (NAAC not checked)

## Notes
- The brochure prints "Program Total" ₹1,41,000 itself; nothing was added up here.
- The page calls this SGT's "first-ever Online MCA batch".
- Recruiter logos, named alumni employers and "Highest Package" figures exist on page and brochure. Not recorded.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): replace '₹98,000' with a feePlans.mca entry like the MBA one at `:5025`: Program total fees ₹1,41,000; course fee ₹35,000 per semester; registration ₹1,000 one-time. Per-semester figure never labelled Total.
- Specialisations: no change.
- Internship line: reword to "Internship (Semester III) and Project (Semester IV)". Drop "virtual".
- Employer list `:5067`: drop.
- Guide-ready: yes. No rows added to audits/QUESTIONS-FOR-RISHI.md.
