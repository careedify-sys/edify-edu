# Verify: gla-university-online (GLA University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** lib/data.ts:7936-8026 (programFees.mca :7939; MCA block :7980-7989; examMode :7951; eligibility :7957); data/university-profiles/gla-university-online.json:177 programmes.MCA. No hub content JSON.
**Official sources read today:** MCA page, admission fee-structure, eligibility, evaluation-system and FAQ pages, all with polite_get. Brochure is a WhatsApp/lead form.
**Blocked / not read:** Download Brochure (lead form (WhatsApp consent))
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page | https://glaonline.com/program/online-mca | 2026-12-03 | FOUND | profile :177 pageUrl same; data.ts :7938 officialUrl glaonline.com | MATCH |
| 2 | Fee | Fee page: per semester ₹21,500; per year ₹43,000; "Total Course Fee (2 Years): ₹ 86,000"; plus registration ₹500, alumni ₹1,800 one-time, exam ₹6,000 (full) / ₹3,000 per year / ₹1,500 per semester. FAQ: "MCA: ₹94,000" including a ₹2,000 registration fee | https://glaonline.com/admission/fee-structure ; https://glaonline.com/program/online-mca ; https://glaonline.com/faq | 2026-12-03 | FOUND (conflicting) | :7982 MCA.fees "₹94,300"; :7939 programFees.mca 94300 (comment: tuition + exam + alumni + reg, a sum we made) | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | FAQ on MCA page: "approximately 2 years (4 semesters)". Fee page: 2 years. Maximum not printed | https://glaonline.com/program/online-mca ; https://glaonline.com/admission/fee-structure | 2026-12-03 | FOUND | :7983 "2 Yrs" | MATCH |
| 4 | Eligibility | Bachelor's degree from a recognised university, preferably Science, Computer Applications or IT; final-year students awaiting results may apply. No % printed | https://glaonline.com/admission/eligibility ; https://glaonline.com/program/online-mca | 2026-12-03 | FOUND | MCA block none; top-level :7957 "Graduation with 50% marks from recognized university" | DIFFERS (50% not printed by GLA) |
| 5 | Specialisations | None listed for the MCA (menu lists specialisations for MBA and BBA only) | https://glaonline.com/program/online-mca | 2026-12-03 | FOUND | :7981 ["General", "Data Science & AI", "Cybersecurity", "Cloud Computing"] | DIFFERS (3 not offered) |
| 6 | Curriculum | No semester list on any page read; core areas named (data structures, OS, C/Java/Python, DBMS, software engineering) | https://glaonline.com/program/online-mca | 2026-12-03 | NOT FOUND | profile :177 core-areas summary | NOT PUBLISHED (semester list) |
| 7 | Project / internship | Real-time projects, coding challenges, hackathons. FAQ: internships not mandatory but encouraged, with guidance | https://glaonline.com/program/online-mca ; https://glaonline.com/faq | 2026-12-03 | FOUND | :7987 "Industry project and virtual internship" | DIFFERS (print official wording) |
| 8 | Learning method | LMS with pre-recorded video lectures, live interactive sessions, e-books, quizzes, forums; live classes recorded; dedicated Program Coordinator | https://glaonline.com/faq | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | FAQ: end-semester exams "conducted online through a secure, AI-proctored examination platform". Evaluation: term-end 70%, internal 30% | https://glaonline.com/faq ; https://glaonline.com/admission/evaluation-system | 2026-12-03 | FOUND | :7951 "Online" | MATCH |
| 10 | Career support | Career services: resume building, mock interviews, mentorship, job opportunities via industry partnerships; placement support and industry mentoring | https://glaonline.com/program/online-mca | 2026-12-03 | FOUND | :7984-7988 roles, topCompanies | NOT PUBLISHED for employers |
| 11 | UGC-DEB 2026-27 | Row 11289: 2026-27, July, Online(OL), G.L.A. University, MCA. 2025-26 OL row 4532 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :7950 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :7948 "A+" | NOT CHECKED |

**Counts:** MATCH 4 · DIFFERS 4 · MISSING ON OUR SITE 1 · NOT PUBLISHED 2 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- MAJOR university. GLA prints a tuition total of ₹86,000 with separate one-time and exam fees, and its FAQ prints ₹94,000. Our ₹94,300 is a sum of parts we made (the code comment says so). Two official figures disagree. FIX-LOG note only.
- The page header shows alumni and sibling discount offers. Not recorded.
- The site FAQ answer to "eligibility for postgraduate programs" prints the 10+2 undergraduate rule, a copy error. Not used.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: MAJOR, note only, no change. FIX-LOG: portal tuition total ₹86,000 (fee page) vs FAQ ₹94,000 vs ours ₹94,300 (computed sum).
- Specs (R4 applies to majors): remove Data Science & AI (data-science-ai), Cybersecurity (cybersecurity), Cloud Computing (cloud-computing); 301 each to /universities/gla-university-online/mca. Keep General.
- Eligibility: print the official rule (bachelor's degree, preferably Science / CA / IT; final-year may apply). Remove the 50% fallback from MCA pages.
- Curriculum: not published; the guide prints only the named core areas, labelled as stated by the university.
- Guide-ready: yes (fee note, eligibility, learning, exam mode, career support; no semester list).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
