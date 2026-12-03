# Verify: mangalayatan-university-online (Mangalayatan University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:1389-1520` (MCA block `:1452-1461`); profile `data/university-profiles/mangalayatan-university-online.json:194` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://www.muonline.ac.in/courses/mca (plain GET, robots checked) and the MU Online general brochure https://www.muonline.ac.in/Documents/MU%20Online%20Brochure.pdf
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA course page on muonline.ac.in | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1395` officialUrl https://www.muonline.ac.in; profile `:194` pageUrl same | MATCH | MATCH |
| 2 | Fee | "Total Program Fee: ₹67,000 (all inclusive)". Course fee ₹15,000 per semester; exam fee ₹1,500 per semester; annual fee ₹33,000; one-time registration ₹1,000 | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1454` fees "₹67K"; no programFees.mca | MATCH | MATCH |
| 3 | Duration | "2 Years (4 Semesters)"; exit with PGDCA after 2 semesters. Maximum not printed | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1455` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | 10+2 from a recognised board, and "a BCA or equivalent graduation degree". No % or maths line | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1430` top-level "10+2 ... and a graduation degree" (any graduation); profile `:194` matches the page | DIFFERS → FIX (BCA or equivalent, not any graduation) | FIX |
| 5 | Specialisations | None named for the MCA (a generic "Various Specializations Available" tile only) | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1453` ["General"] | MATCH | MATCH |
| 6 | Curriculum | Semester 1 to 4 subject lists with course codes (see JSON) | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Sem 4 "Project" (CSM-7291). Internship not mentioned | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1459` internshipType template | Project MISSING ON OUR SITE; internship NOT PUBLISHED → FIX (drop) | FIX |
| 8 | Learning method | Recorded and live lectures; LMS; virtual labs on a shared programming platform | https://www.muonline.ac.in/courses/mca ; https://www.muonline.ac.in/Documents/MU%20Online%20Brochure.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | University brochure: "Proctored online exams"; "Write proctored exam from home" | https://www.muonline.ac.in/Documents/MU%20Online%20Brochure.pdf | 2026-12-03 | FOUND | `:1422` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Career guidance from industry experts for interview preparation; "Placement Assistance & Recruitment" | https://www.muonline.ac.in/courses/mca | 2026-12-03 | FOUND | `:1456-1460` template | NOT PUBLISHED for employers → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 11343: 2026-27, July, Online(OL), Mangalayatan University, MCA. Also 5245 (2025-26 OL), 8066 (2024-25), 679 (2023-24) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:1421` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:1419` "A+" | n/a | n/a |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- Context: Mangalayatan is in a Dec-2024 MoE complaint list and carries an advisory in lib/data/verify-advisories.json:10. Facts recorded only.
- The ₹67,000 is the university's own "all inclusive" total; we did not add the parts.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): keep ₹67,000, labelled as the university's all-inclusive total.
- Eligibility: MCA pages print "10+2 and a BCA or equivalent graduation degree", sourced; the top-level any-graduation rule must not reach MCA pages.
- Internship: not published; drop the template line. Project: print Sem 4 Project.
- Exam mode "Online" is sourced from the university brochure (all online programmes); keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
