# Verify: dr-babasaheb-ambedkar-open-university-online (Dr. Babasaheb Ambedkar Open University (BAOU) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:3699-3792 (MCA block :3745-3754; examMode :3716; eligibility :3723); data/university-profiles/dr-babasaheb-ambedkar-open-university-online.json:38 programmes.MCA. No hub content JSON.
**Official sources read today:** MCA page (Centre for Online Education), fees-structure page and FAQ page, all with polite_get.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Master of Computer Applications (MCA), Centre for Online Education | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | profile :38 pageUrl same; data.ts :3705 officialUrl baouonline.edu.in | MATCH |
| 2 | Fee | MCA (MCAOL): "₹ 12500/-" "Per Semester". Separate: registration ₹1,000 one-time; exam ₹100 per course/subject; dissertation/project ₹1,500 | https://baouonline.edu.in/index.php/fees-structure | 2026-12-03 | FOUND | :3747 fees "₹50K" (a total we worked out) | DIFFERS |
| 3 | Duration | Four semesters in the course table (Sem-1 to Sem-4). Years and maximum duration not printed on the MCA page | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | :3748 "2 Yrs" | MATCH (4 semesters) |
| 4 | Eligibility | BCA / B.Sc. CS or IT / B.E. or B.Tech CSE or IT or equivalent, or any graduation preferably with Mathematics (bridge course if none); at least 50% (45% reserved) | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | MCA block none; top-level :3723 "Graduation with 50% marks from recognized university"; profile :38 matches official | DIFFERS (data.ts) |
| 5 | Specialisations | None. Elective I (Sem 2) and Elective II (Sem 3), five options each | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | :3746 ["General"] | MATCH |
| 6 | Curriculum | Sem 1-4 subjects with codes and credits (see JSON); SLM and syllabus PDFs per subject | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | profile :38 one-line Sem 1 summary | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Internship cum Industrial Project" (MCAOL-401), 24 credits | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | :3752 "Industry project and virtual internship" | DIFFERS (print official wording) |
| 8 | Learning method | Self-learning material and syllabus per subject; recorded video lectures per subject (some "Coming Soon"); online counselling schedule | https://baouonline.edu.in/index.php/mca | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Continuous evaluation 30% (assignments) and term-end evaluation 70%. Mode of the term-end exam not stated. FAQ page silent | https://baouonline.edu.in/index.php/mca ; https://baouonline.edu.in/index.php/faqs | 2026-12-03 | NOT FOUND | :3716 examMode "Online" | NOT PUBLISHED |
| 10 | Career support | Not published | https://baouonline.edu.in/index.php/mca | 2026-12-03 | NOT FOUND | :3749-3753 roles, topCompanies | NOT PUBLISHED |
| 11 | UGC-DEB 2026-27 | Row 12323: 2026-27, July, Online(OL), Dr. Babasaheb Ambedkar Open University, MCA. Also ODL row 12681 (2026-27). 2025-26 OL row 2203 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :3715 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :3713 "A++" | NOT CHECKED |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- The evaluation text reads like the ODL prospectus: admission in August/February and the first exam "after one year". Not printed.
- International fee $1,000 per semester. Not recorded for the guide.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small university): print Rs 12,500 per semester as per-semester, never a total. Replace ₹50K, which is 4 x 12,500 that we worked out (R2, never sum). Same fix as BAOU BCA.
- Exam mode: not published. Drop "Online"; print the neutral exam line (R1). The 30/70 weighting may be printed.
- Duration: print 4 semesters; "2 years" is the plain reading of 4 semesters and matches the DEB PG listing, keep "2 Yrs".
- Internship: print "Internship cum Industrial Project (Semester 4)" as stated; drop "virtual internship".
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
