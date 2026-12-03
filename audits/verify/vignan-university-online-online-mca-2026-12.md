# Verify: vignan-university-online (Vignan's Foundation for Science, Technology and Research), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2498-2564` (programFees `:2500`; MCA block `:2536-2545`); profile programmes.MCA
**Official sources read today:** https://vignanonline.com/masters-computer-applications-online-degree and https://vignanonline.com/online-mca/computer-science-and-it (single-page app, rendered with Obscura `--obey-robots`, headless); https://vignanonline.com/_api/course/program-list/ ; brochure https://vignanonline.com/media/program/brochures/MCA.pdf
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA page plus CS-IT elective page | https://vignanonline.com/masters-computer-applications-online-degree | 2026-12-03 | FOUND | profile pageUrl is the API URL | MATCH |
| 2 | Fee | CS-IT page: Semester ₹22,500; Annual ₹55,000; "Total Fee Plan ₹ 110,000.00". Brochure: "Yearly Fee Plan Rs. 45,000". Reg Rs 1,000; exam Rs 4,000/yr | https://vignanonline.com/online-mca/computer-science-and-it ; brochure | 2026-12-03 | FOUND (conflicting) | `:2500` mca 90000; `:2538` '₹90K' | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "2 years (4 semesters)" | brochure; MCA page | 2026-12-03 | FOUND | `:2539` '2 Yrs' | MATCH |
| 4 | Eligibility | 3-year bachelor's, any stream, 50% aggregate; 5% SC/ST relaxation; final-semester may apply | CS-IT page | 2026-12-03 | FOUND | `:2518` 'Graduation with 50% marks...' | DIFFERS |
| 5 | Specialisations | Electives: "Computer Science and It", "Data Science" (FAQ also says "5 electives") | MCA page | 2026-12-03 | FOUND | `:2537` AIML, Data Science | DIFFERS (AIML not offered; CS-IT missing) |
| 6 | Curriculum | CS-IT Semester 1-4 lists; 80 credits. DS elective page shows BCA content | CS-IT page | 2026-12-03 | FOUND (CS-IT only) | none | MISSING ON OUR SITE |
| 7 | Project | Semester 4 "Project"; internship not stated | CS-IT page | 2026-12-03 | FOUND | `:2544` 'Industry project and virtual internship' | DIFFERS (internship not stated) |
| 8 | Learning method | 8-12 hours of weekend live sessions; recorded lectures; forum; e-learning material | MCA page | 2026-12-03 | FOUND | profile highlight | MISSING ON OUR SITE (guide) |
| 9 | Exam mode | "Technology Enabled Online Proctored Examinations, twice a year" | MCA page | 2026-12-03 | FOUND | `:2511` 'Online' | MATCH |
| 10 | Career support | Counselling, career mentorship, resume building, placement training | MCA page | 2026-12-03 | FOUND | `:2543` [] (already emptied) | MATCH (no list) |
| 11 | UGC-DEB 2026-27 | Row 9898: 2026-27, July, Online(OL), MCA. Also 491, 6043, 7232, 2704 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:2508` 'A+' | not checked |

**Counts:** MATCH 5 · DIFFERS 4 · MISSING ON OUR SITE 2 · NOT PUBLISHED 0 · UNCLEAR 0 (fee conflict decided; NAAC not checked)

## Notes
- The CS-IT page's semester, annual and total plan figures do not reconcile with each other, and the brochure's yearly figure differs again. Nothing was added up to reach a total.
- https://vignanonline.com/online-mca/data-science renders "Online BCA in Data Science" content. A site defect on Vignan's side; no MCA DS facts taken from it.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): official figures conflict. FIX-LOG note only; no change, and no fee claim in new MCA copy.
- Eligibility: MCA-specific printed rule replaces the generic line.
- AIML: not an MCA elective (an add-on certification). Remove from specs and 301 to the MCA hub. CS-IT: no new page during the freeze, name it in guide text.
- Data Science: keep the spec, no syllabus printed.
- Elective count: do not print.
- Internship: reword to "Project in Semester 4".
- Guide-ready: yes (CS-IT curriculum). No rows added to audits/QUESTIONS-FOR-RISHI.md.
