# Verify: gls-university-online (GLS University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:4351-4442 (MCA block :4384-4393; examMode :4369; eligibility :4375). No profile JSON. No hub content JSON.
**Official sources read today:** MCA page, FAQ page and the Online MCA brochure PDF, all with polite_get. The semester grouping comes from the page's four tab panels.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | PG Program: Master of Computer Applications, Online MCA | https://onlineglsuniversity.ac.in/master-of-computer-applications/ | 2026-12-03 | FOUND | data.ts :4356 officialUrl onlineglsuniversity.ac.in | MATCH |
| 2 | Fee | "₹ 40,000 / Sem". No total printed. Brochure prints no fee | https://onlineglsuniversity.ac.in/master-of-computer-applications/ ; https://onlineglsuniversity.ac.in/wp-content/uploads/2025/08/Online-MCA-Brochures.pdf | 2026-12-03 | FOUND | :4386 fees "₹1,60,000" (4 x 40,000, a total we made) | DIFFERS |
| 3 | Duration | "2 Years", "Total of 4 semesters"; 10-12 hours a week recommended. Maximum not printed | https://onlineglsuniversity.ac.in/master-of-computer-applications/ | 2026-12-03 | FOUND | :4387 "2 Yrs" | MATCH |
| 4 | Eligibility | 10+2 completed; graduation from a recognised university; minimum 50% in graduation (45% SC/ST/OBC); equivalents accepted. No maths rule | https://onlineglsuniversity.ac.in/master-of-computer-applications/ ; https://onlineglsuniversity.ac.in/wp-content/uploads/2025/08/Online-MCA-Brochures.pdf | 2026-12-03 | FOUND | top-level :4375 "Graduation with 50% marks from recognized university" | MATCH (relaxation missing) |
| 5 | Specialisations | None named. Page says specialisations run "in collaboration with Tata Consultancy Services (TCS)" without names; two elective slots | https://onlineglsuniversity.ac.in/master-of-computer-applications/ | 2026-12-03 | FOUND | :4385 ["General"] | MATCH |
| 6 | Curriculum | Semester 1-4 course list with 4 credits each; Sem 4 Dissertation Project 24 credits (see JSON) | https://onlineglsuniversity.ac.in/master-of-computer-applications/ ; https://onlineglsuniversity.ac.in/wp-content/uploads/2025/08/Online-MCA-Brochures.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Dissertation Project" (24 credits); real-world projects and case studies. Internship not mentioned | https://onlineglsuniversity.ac.in/master-of-computer-applications/ | 2026-12-03 | FOUND | :4391 "Industry project and virtual internship" | Project MATCH; internship NOT PUBLISHED |
| 8 | Learning method | "350+ Hours of Recorded Lectures"; LMS with live sessions and study material; brochure lists video lectures, virtual classroom, eText, discussion forums | https://onlineglsuniversity.ac.in/master-of-computer-applications/ ; https://onlineglsuniversity.ac.in/faq/ ; https://onlineglsuniversity.ac.in/wp-content/uploads/2025/08/Online-MCA-Brochures.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | FAQ: exams by "a remote online proctoring system". Brochure: semester-end exams computer-based and online proctored, from home with webcam | https://onlineglsuniversity.ac.in/faq/ ; https://onlineglsuniversity.ac.in/wp-content/uploads/2025/08/Online-MCA-Brochures.pdf | 2026-12-03 | FOUND | :4369 "Online" | MATCH |
| 10 | Career support | Potential job roles listed (entry, mid, advanced). "Trusted by Top Recruiters" heading with logos only. No placement service described | https://onlineglsuniversity.ac.in/master-of-computer-applications/ | 2026-12-03 | FOUND | :4388-4392 roles, topCompanies, careerOutcome | NOT PUBLISHED for employers |
| 11 | UGC-DEB 2026-27 | Row 10848: 2026-27, July, Online(OL), G.L.S. University, "MASTER OF COMPUTER APPLICATIONS (GENERAL)" (missing from the filtered MCA CSV; found in the full register). 2025-26 OL row 5979 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :4368 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :4366 "A+" | NOT CHECKED |

**Counts:** MATCH 7 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- The MCA page and home page carry injected spam text and links ("replica watches", replica Rolex/Omega, thereplicas.co.uk). The official site looks compromised. Facts were taken only from the programme content; never link to this site in copy.
- The GLS FAQ answer on admissions names "Amity Online", a copy error on the official site. The exam-mode answer is corroborated by the brochure.
- Unlike the BCA (gated, last online row 2025-26), the MCA has a 2026-27 Online(OL) row, so the MCA hub is not gated.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small university): print ₹40,000 per semester as per-semester; remove ₹1,60,000, a sum we made (R2, never sum).
- Eligibility: GLS prints a 50% graduation rule with no maths requirement, so the line is correct for GLS; add the 45% SC/ST/OBC relaxation and the 10+2 line.
- Exam mode: remote online proctored, sourced. Keep "Online".
- Do not gate the MCA hub (DEB row 10848 is 2026-27 Online(OL)).
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.

## Role list re-check (final pre-merge QA F5, 2026-12-03)
- Re-fetched https://onlineglsuniversity.ac.in/master-of-computer-applications/ on 2026-12-03. Listed roles include Junior Software Developer, System Analyst, Web Developer, Network Administrator (entry), Database Administrator and IT Consultant (mid). The guide prints only these six and sets careers.rolesFromUniversity. Site never linked (M14).
