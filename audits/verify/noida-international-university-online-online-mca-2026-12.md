# Verify: noida-international-university-online (Noida International University (NIU)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:6981-7068` (MCA block `:7041-7050`; programFees `:6991`); profile `data/university-profiles/noida-international-university-online.json:157` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://niuonline.edu.in/programme-detail/mca/ (plain GET, robots checked), https://niuonline.edu.in/assessments/, prospectus https://niuonline.edu.in/wp-content/uploads/2025/06/NIU-Online-All-Prospectus-2025.pdf
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page on niuonline.edu.in | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | `:6989` officialUrl https://niuonline.edu.in; profile `:157` pageUrl same | MATCH | MATCH |
| 2 | Fee | "Total Fee: 118000"; Sem 1 to 4 29,500 each; Year 1 and 2 59,000 each; USD 1,800; non-refundable application fee Rs. 1,100 | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | `:6991` programFees.mca 118000; `:7043` "₹1.18L" | MATCH | MATCH |
| 3 | Duration | Prospectus: "2 years, 4 semesters" | https://niuonline.edu.in/wp-content/uploads/2025/06/NIU-Online-All-Prospectus-2025.pdf | 2026-12-03 | FOUND | `:7044` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | BCA, B.Sc. (CS or IT), or graduation with CS for three years or with maths/statistics at graduation or 10+2; the page and prospectus also print "Bachelor's degree (any discipline) or equivalent" | https://niuonline.edu.in/programme-detail/mca/ ; https://niuonline.edu.in/wp-content/uploads/2025/06/NIU-Online-All-Prospectus-2025.pdf | 2026-12-03 | FOUND | `:7022` top-level "Bachelor's degree in any discipline, or equivalent (no minimum percentage published)"; profile `:157` null | MATCH | MATCH |
| 5 | Specialisations | Three syllabus tracks: AI & Data Science; Cyber Security; AI & ML | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | `:7042` Artificial Intelligence & Machine Learning, Cybersecurity, Data Science | DIFFERS → FIX ("Data Science" is "AI & Data Science") | FIX |
| 6 | Curriculum | Semester 1 to 4 common papers plus four track papers per track (see JSON) | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | profile `:157` copy summarises tracks | MISSING ON OUR SITE (hub) | FIX |
| 7 | Project / internship | Sem 4 "Project Work". Internship not mentioned | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | `:7048` internshipType template | Project MISSING ON OUR SITE; internship NOT PUBLISHED → FIX (drop) | FIX |
| 8 | Learning method | "Interactive Live Lectures"; LMS access on enrolment | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | FOUND | profile `:157` copy | MATCH (profile) | MATCH |
| 9 | Exam mode | "Term End Online Examinations", slot booked by the student, 70% weight. Prospectus 2025: remote AI proctoring plus on-campus human proctors | https://niuonline.edu.in/assessments/ ; https://niuonline.edu.in/wp-content/uploads/2025/06/NIU-Online-All-Prospectus-2025.pdf | 2026-12-03 | FOUND | `:7015` examMode "Online"; profile `:157` examMode sourced to /assessments/ | MATCH | MATCH |
| 10 | Career support | Not stated on the MCA page | https://niuonline.edu.in/programme-detail/mca/ | 2026-12-03 | NOT FOUND | `:7045-7049` template | NOT PUBLISHED → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 11569: 2026-27, July, Online(OL), Noida International University, MCA. Also 2362 (2025-26 OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:7014` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked (portal links a NAAC A+ certificate PDF; not read) | - | 2026-12-03 | NOT FOUND | `:7012` "A+" | n/a | n/a |

**Counts:** MATCH 7 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The eligibility text is printed as two alternatives joined by "/"; both include an any-discipline bachelor's route, so the site rule matches.
- Sem 4 core includes "Banking and Insurance Management" in every track, as printed.
- All four NIU MCA spec URLs are in lib/data/spec-noindex-urls.json:511-514; only the hub is in valid-urls.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): keep ₹1,18,000, the university's printed total; per-semester ₹29,500 may be shown as a per-period line.
- Eligibility: keep the any-discipline rule; the guide can add the computing/maths route as printed.
- Specs: rename the display name "Data Science" to "AI & Data Science" keeping the existing slug (object form {slug, name}, as MUJ does) so no URL changes.
- Exam mode "Online" is sourced; keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
