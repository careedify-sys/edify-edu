# Verify: christ-university-online (CHRIST (Deemed to be University) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:5644-5713 (MCA block :5671-5680; examMode :5656; eligibility :5662); data/university-profiles/christ-university-online.json:48 programmes.MCA
**Official sources read today:** MCA course page (polite_get). The Fee Structure and FAQ tabs load by AJAX from get_related_content.php (link_id 7) and get_common_content.php (link_id 4, courseid 6); robots allows both; fetched the same POST the page itself makes. Examination page read. Brochure is behind a lead form.
**Blocked / not read:** Download Brochure button (lead form; no direct URL)
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Master of Computer Applications, School of Sciences; "Online (Live + Recorded)" | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | profile :48 pageUrl same | MATCH |
| 2 | Fee | Indian students: 1st Year Rs.1,09,250; 2nd Year Rs.1,20,750; "Total- Rs.2,30,000". Separate: application INR 1,500 + GST, admission process INR 5,000, exam INR 3,000 per year | https://online.christuniversity.in/courses/Ng== (Fee Structure tab, get_related_content.php link_id 7) | 2026-12-03 | FOUND | :5673 fees "₹2.3L" | MATCH |
| 3 | Duration | "2 years (4 Sem)". Maximum not printed | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | :5674 "2 Yrs" | MATCH |
| 4 | Eligibility | UG degree with minimum aggregate 50% (UGC/AIU recognised); non-CS applicants must have studied Mathematics, Computer Science or Business Mathematics at PU or degree level; final-year students may apply | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | MCA block none; top-level :5662 "Graduation with 50% marks from recognized university" | DIFFERS (subject rule missing) |
| 5 | Specialisations | None. Electives in Sem 3 (3 choices) and Sem 4 (4 choices incl. one multi-disciplinary) | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | :5672 ["General"] | MATCH |
| 6 | Curriculum | Semester 1-4 subject and elective lists printed (see JSON) | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | profile :48 curriculum summary; hub none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Major Project". Page lists "Opportunities for internships and industry collaborations" | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | :5678 "Industry project and virtual internship" | Project MATCH; "virtual internship" NOT PUBLISHED |
| 8 | Learning method | Live + Recorded; academic mentors, counselling, LMS with self-learning material and e-content, live and doubt-clearing sessions | https://online.christuniversity.in/courses/Ng== (FAQ tab) | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Examination page: "100% Online, proctored examinations"; ESE "taken through the LMS". FAQ adds ESE "conducted in centres in online mode" | https://online.christuniversity.in/examination ; FAQ tab | 2026-12-03 | FOUND | :5656 "Online" | MATCH (mode online and proctored; location conflicts, not printed) |
| 10 | Career support | "Placement Support" section; career prospects listed as roles. No employer list text | https://online.christuniversity.in/courses/Ng== | 2026-12-03 | FOUND | :5675-5679 generic roles, topCompanies list | NOT PUBLISHED for employers |
| 11 | UGC-DEB 2026-27 | Row 12426: 2026-27, July, Online(OL), Christ, MCA. 2025-26 OL row 1390 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :5655 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :5653 "A+" | NOT CHECKED |

**Counts:** MATCH 7 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- The page says the MCA is approved by AICTE. Our approvals list carries AICTE.
- International fees ($1,975 + $2,180, total $4,155) are not recorded for the guide.
- FAQ says applications closed 31 January 2026 while the page says the February 2027 batch is open. Dates are not printed.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: CHRIST prints its own total Rs 2,30,000 (tuition). Keep ₹2.3L; the guide may print 1st year Rs 1,09,250 and 2nd year Rs 1,20,750 as printed, with the separate admission and exam fees listed, never added.
- Eligibility: print the 50% rule plus the Mathematics / Computer Science / Business Mathematics rule for non-CS applicants. No MBA-style fallback.
- Exam mode: "online, proctored, through the LMS". The test-centre line conflicts with the examination page, so location is not printed (R8).
- Virtual internship, employer list, "recognised for corporate hiring": hide (R5).
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
