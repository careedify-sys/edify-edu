# Verify: marwadi-university-online (Marwadi University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:3793-3912` (MCA block `:3854-3863`); profile `data/university-profiles/marwadi-university-online.json:206` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://marwadiuniversity.online/online-mca-degree-program/ (plain GET, robots checked), MCA brochure https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf, portal home https://marwadiuniversity.online/ (exam line)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page plus MCA brochure on marwadiuniversity.online | https://marwadiuniversity.online/online-mca-degree-program/ | 2026-12-03 | FOUND | `:3798` officialUrl https://marwadiuniversity.online; profile `:206` pageUrl same | MATCH | MATCH |
| 2 | Fee | Indian students: "One Time Program Fees" INR 89,000 (includes examination fees); semester-wise INR 25,000, plus exam fee 2,500 per the brochure | https://marwadiuniversity.online/online-mca-degree-program/ ; https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | `:3856` fees "₹89K"; no programFees.mca | MATCH | MATCH |
| 3 | Duration | "2 Years (4 Semesters)". Maximum not printed | https://marwadiuniversity.online/online-mca-degree-program/ | 2026-12-03 | FOUND | `:3857` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | 10+2+3 bachelor's from a recognised university or AIU equivalent; "Minimum 50% marks in graduation (45% for reserved categories)". No maths line | https://marwadiuniversity.online/online-mca-degree-program/ ; https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | `:3833` top-level "Graduation with 50% marks from recognized university"; profile `:206` matches page | MATCH (add the 45% reserved relaxation) | MATCH |
| 5 | Specialisations | None named; one elective choice in Sem 2 and Sem 3 (four options each) | https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | `:3855` ["General"] | MATCH | MATCH |
| 6 | Curriculum | Sem 1 to 4 subject lists with semester credits 23 / 24 / 24 / 20 (see JSON) | https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf ; https://marwadiuniversity.online/online-mca-degree-program/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Mini Project 1 (Sem 2), Mini Project 2 (Sem 3); Sem 4 "Industry Defined Project (Internship)" | https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | `:3861` internshipType template | MISSING ON OUR SITE (replace template with printed facts) | FIX |
| 8 | Learning method | Live weekend classes; unlimited access to recorded sessions; videos, eBooks, quizzes, projects; LMS; MOOCs inside the syllabus | https://marwadiuniversity.online/online-mca-degree-program/ ; https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | Portal: "Convenient online proctored examinations" with self-chosen schedule (all online programmes). MCA page and brochure do not state it | https://marwadiuniversity.online/ | 2026-12-03 | FOUND | `:3827` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Upskilling and certification; employability skill assessment; industry interaction; access to the university placement portal; placement drives and job fairs | https://marwadiuniversity.online/wp-content/uploads/2026/07/MCA-Brochure.pdf | 2026-12-03 | FOUND | `:3858-3862` template | NOT PUBLISHED for employers → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 11477: 2026-27, July, Online(OL), Marwadi University, MCA. Also 2817 (2025-26 OL), 2165 (2024-25) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3826` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:3824` "A+" | n/a | n/a |

**Counts:** MATCH 7 · DIFFERS 0 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The brochure intro calls the MCA "a three-year Undergraduate program": an obvious copy error contradicted by its own "2 Years (4 Semesters)". Not printed.
- SAARC one-time fee: page INR 92,000; semester INR 27,500 on the page vs 27,000 in the brochure. Only the Indian figures are used.
- Manifest rows /mca/software-engineering and /mca/web-and-mobile are not offered and sit in lib/data/spec-noindex-urls.json:462-463.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): keep ₹89,000, labelled as the university's one-time programme fee including exam fees.
- Eligibility: matches; add "45% for reserved categories" on MCA pages.
- Specs (R4): keep ["General"]. The not-offered manifest specs software-engineering and web-and-mobile should 301 to the MCA hub instead of rendering noindexed.
- Exam mode "Online" is sourced from the portal home page (all programmes); keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
