# Verify: manipal-university-jaipur-online (Manipal University Jaipur (MUJ)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1694-1858` (MCA block `:1790-1799`; programFees `:1710`; fee chart `:1729`); profile `data/university-profiles/manipal-university-jaipur-online.json:251` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://www.onlinemanipal.com/online-mca-degree-muj, plain GET with an honest UA after robots.txt (allows all). HTTP 200 today; nothing bypassed. Elective-to-track mapping confirmed from the page's HTML ids.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA from MUJ on onlinemanipal.com (200 today) | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1697` officialUrl https://www.onlinemanipal.com; profile `:251` pageUrl same | MATCH | MATCH |
| 2 | Fee | Indian nationals: Full INR 1,64,000 (INR 1,47,600 with 10% discount); Annual INR 82,000 (73,800); Semester INR 41,000 (36,900); application fee INR 500; EMI from INR 6,150/month | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1710` programFees.mca 147600-164000; `:1729` chart; `:1794` "₹1,47,600–₹1,64,000" | MATCH (MAJOR: note only) | MATCH |
| 3 | Duration | 24 months, 4 semesters, 85 credits; "maximum of 4 years" | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1795` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | Bachelor's in CA / CS / IT, minimum 50% (45% reserved). Other streams eligible with a compulsory computer/IT bridge course; no maths at 10+2 or bachelor's means a compulsory maths bridge course | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1758` top-level "Graduation with 50% marks from recognized university" (MBA rule); profile `:251` summary tile only | DIFFERS → FIX | FIX |
| 5 | Specialisations | Seven: AI & Data Science; Generative AI & Agentic Systems; Cloud Computing; Cyber Security; AI & ML; Next-Gen Technologies & Digital Intelligence; Business Analysis, ERP & Digital Transformation | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1793` same seven (Next-Gen kept on slug comprehensive-emerging-technologies) | MATCH | MATCH |
| 6 | Curriculum | Semester 1 to 4 core subjects and per-track electives printed (see JSON) | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Sem 4 "Project Work"; "Build a Real-world Capstone Project". Internship not mentioned | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1797` internshipType template | Project MISSING ON OUR SITE; internship NOT PUBLISHED → FIX (drop) | FIX |
| 8 | Learning method | 15 to 20 hours per week; virtual programming lab; e-libraries; industry expert sessions; Coursera paid programmes and a Microsoft badge for learners in India; course mentors and 24x7 support | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | Term-end exams "computer-based and online proctored"; Windows plus Chrome, Safe Exam Browser | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1752` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Live industry interaction sessions; recorded skill modules; AI-powered placement portal with mock interviews; placement drives and job fairs | https://www.onlinemanipal.com/online-mca-degree-muj | 2026-12-03 | FOUND | `:1796-1798` template roles/careerOutcome | NOT PUBLISHED for outcome claim → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 11945: 2026-27, July, Online(OL), Manipal University (Rajasthan), MCA. Also 3691 (2025-26 OL), 11916, 11687, 374, 11254 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:1751` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:1749` "A+" | n/a | n/a |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The page shows "Last date of admission: 3rd Dec" and "85% seats filled": urgency marketing, not recorded.
- NRI and foreign-national USD fees are printed; recorded in JSON only.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): matches the 26 Oct entry. Note only.
- Eligibility: MCA pages print the CA/CS/IT rule, 50% (45% reserved) and the two bridge-course conditions, sourced. The top-level MBA rule must not reach MCA pages.
- Specs: no change.
- Exam mode "Online" is sourced; keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
