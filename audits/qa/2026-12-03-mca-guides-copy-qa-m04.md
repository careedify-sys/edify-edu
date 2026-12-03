# MCA guide copy QA, chunk m04 (2026-12-03)

Writer: MCA guide writer (chunk m04). Files: `data/mca-guides/{id}.json`. Sources: `audits/verify/{id}-online-mca-2026-12.md` (sheet rows cited as #N) and `audits/verify/mca/{id}.json`. Not written (blocked): shobhit-university-online, sikkim-manipal-university-online, vtu-online.

Global rules applied: no fee, salary, employer, placement %, ranking, NAAC/NIRF or DEB row in guide text; no exam mode where the sheet says NOT PUBLISHED; no "virtual internship"; specs mapped to lib/data.ts slugs; removed specs (sheet decisions) left out; duration "2 years" in every file matches lib/data.ts '2 Yrs'.

Gate: `npx tsx scripts/check-mca-guides.mjs` -> self-test passes; "52 file(s) clean"; zero problems and zero warnings in the nine m04 files.

## sgt-university-online
- Facts: #3 duration; #4 eligibility "Any Graduation" + C bridge course (no %, no maths); #5 four specs and semester-2 choice (brochure); #6 syllabus Sem I-IV verbatim, 96 credits, DSE course lists per spec; #7 Internship Sem III, Project Sem IV; #8 learning items; #9 exam mode online proctored from home; #10 career centre + resume/LinkedIn help. Assessment 30/70 from JSON structure.
- Dropped: fee (#2), employers and packages (notRecorded), NAAC (#12), "first-ever batch" kept only as "the university calls this its first online MCA batch".
- Humanizer: careers line "points you towards" -> "The specialisation adds depth in AI, data, security or blockchain." Earlier gate fixes: "on top of" (top wording), FAQ "semester 2 to 4" number not in the brochure section -> "carry on to the final semester".
- Gate: clean.

## sharda-university-online (MAJOR)
- Facts: #3 duration and Jan/July intake; #4 eligibility "BCA / B.Sc. CS" verbatim; #5 tracks (names only, relabels AI & Generative AI -> AIML slug, Data Science & Big Data -> data-science, Cybersecurity); MLOps & AI Engineering, Full-Stack Development, Cloud Computing marked notOnSite; #6 Sem 1-2 lists, Sem 3 common core, Sem 4 capstone, 80 credits; track choice at start of Sem 3 (FAQ); #8 learning; #10 AI interviewer, resume builder, placement counsellor.
- Dropped (conflict or not printed): track count (9 vs six), AI & Generative AI course list (tab vs FAQ conflict, spec text null), capstone credits (6 vs 8), exam mode (#9 not published), fee, placement figures, employers.
- Humanizer: careers "map closely to job families" -> "Each track lines up with a kind of job". Gate fix: "B.A." / "B.Sc." trailing dots in fit.skip[0] counted as sentence ends; written "B.A" / "B.Sc".
- Gate: clean.

## shoolini-university-online (MAJOR)
- Facts: #3 duration; #4 eligibility as printed (50%, 60% international, compulsory bridge without maths at +2/UG); #5 AI (AIML slug), Data Science, Full Stack (notOnSite); #6 Sem 1-4 verbatim and four courses per spec; #7 Project Work Sem 4; #8 learning; #10 Career Tigers add-on.
- Dropped: Cybersecurity (sheet removes it), exam mode (#9), fee and Pay-After-Placement amounts, "250+ hiring partners", employers.
- Humanizer: "leans you towards" -> "depends on the specialisation you choose"; masterclass line reworded to "The university lists masterclasses with industry leaders" (no trailing claim phrase).
- Gate: clean.

## university-of-mysore-online
- Facts: #3 duration and 4-year maximum; #4 four printed eligibility routes (no %); #5 single MCA, no specs section; #6 Sem 1-4 verbatim, 84 credits; #7 Project Work Sem 4; #8 learning items, Jan/July batch start (brochure); #9 FAQ "no set exam schedule" used only as a scheduling fact, no exam mode printed. officialDomains ["uni-mysore.in"] (no lib officialUrl; domain is in the sheet).
- Dropped: fee ₹72,625 (fee rule), exam mode, career support (#10 none described), instalment plans, NAAC.
- Humanizer: no change needed beyond FAQ 1 rewrite for accuracy (route 3 elective list, route 4 IT experience).
- Gate: clean.

## upes-online (MAJOR)
- Facts: #3 24 months, max 4 years (handbook); #4 eligibility as printed (maths "preferably", 50%, bridge course within 6 weeks, 45% with 2 years' experience); #5 three specs (Cyber Security and Forensics -> cybersecurity slug); #6 common Sem I-IV lists verbatim and per-spec courses verbatim (incl. "Crytography"); #7 Project Dissertation Sem IV; #8 handbook learning items, 75% engagement; #9 exam mode online slot booking; assessment 15+15/70; #10 career assistance items. officialDomains: handbook CDN host (exact name, in sheet).
- Dropped: fee ₹1,89,999, EMI, "virtual apprenticeships", testimonials. Wording on "choose before you enrol" softened to what is printed (own programme page, courses from semester 1).
- Humanizer: careers "adds a clear direction" -> "adds its own field"; gate flagged "on top" again, removed.
- Gate: clean.

## uttaranchal-university-online (MAJOR)
- Facts: #3 duration, 8-10 hours a week; #4 eligibility as printed (computing degree or any graduation preferably with maths; 50%, 45% reserved; bridge courses); #5 no specs; #6 Sem 1-4 subjects verbatim without OMCA codes, 20 credits a semester, 80 total; #7 Capstone Project 20 credits; #8 learning (60+/120+/30+ attributed to the university); #9 online proctored (faqs.php); #10 placement assistance and virtual job fairs.
- Dropped: fees, EMI, recruiter logos, "working professionals: contact admissions" line.
- Humanizer: removed "The capstone gives you a large project to show employers" (unsourced claim). Gate fix: degree abbreviations without trailing dots (B.Sc, B.E, B.Tech) so the eligibility counts as 3 sentences.
- Gate: clean.

## vignan-university-online (MAJOR, CS-IT only)
- Facts: #3 duration; #4 eligibility as printed (3-year bachelor's any stream, 50%, 5% SC/ST, final-semester may apply), flagged anyDisciplineAsPrinted: true; #5 electives CS-IT (notOnSite) and Data Science (data-science, text null); #6 CS-IT Sem 1-4 verbatim, 80 credits, 120 hours per course; #7 Project Sem 4; #8 learning; #9 online proctored twice a year; #10 career services, guest lectures.
- Dropped: AIML spec (add-on certification, sheet removes it); Data Science syllabus (official page shows BCA content); elective count (5 vs 2); all fee figures (conflict).
- Humanizer: no change needed.
- Gate: clean.

## vit-university-online (MAJOR)
- Facts: #3 24 months mixed mode; #4 two-route eligibility with maths rule, 50% (45% SC/ST); no minimum work experience (FAQ); #5 AIML, Cyber Security (cybersecurity slug), General, with 20-credit basket rule; #6 course groups from the curriculum PDF (no semester syllabus, per sheet decision), 80 graded credits 40/28/12, 2-credit maths bridge; #7 Project 12 credits + Seminar Sem IV; #8 learning; #9 Final Assessment Test offline at centres, 30/70, 50% pass; #10 Emeritus sessions, no job commitment, alumni network.
- Dropped: eight removed specs; both fee figures; 20-centre count not used; landing-page semester plan (conflicts with PDF).
- Humanizer: removed unsourced "one of the few online MCAs" comparison; "point you towards" -> "Pick the AI basket for ... or the Cyber Security basket for ...".
- Gate: clean.

## vivekananda-global-university-online (limited)
- Facts (OL MCA PPR on vgu.ac.in only): duration 2 years / 4 semesters, max 4 years, 90 credits; Sem I-IV lists (Sem 3 shows the shared items; track subjects in spec text); AI and CTIS specs with elective options; Summer Internship Sem III (2 credits); Major Project Sem IV (16 credits); 30/70 assessment; eligibility as printed (maths preferably, bridge courses; no %); exam mode proctored online with slot booking.
- Dropped: learning and career-support sections (portal unreachable); 2023 fee; employers.
- Humanizer: "leans towards" -> "suits".
- Gate: clean.
