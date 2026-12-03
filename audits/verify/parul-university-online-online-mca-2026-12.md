# Verify: parul-university-online (Parul University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1135-1272` (MCA block `:1171-1183`); profile `data/university-profiles/parul-university-online.json:244` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://paruluniversity.online/postgraduate/online-mca-program/ (plain GET, robots checked), syllabus index https://paruluniversity.online/wp-content/uploads/2026/08/II.-Syllabus-updated.pdf (linked from https://paruluniversity.online/mandatory-disclosure/), MCA syllabus https://paruluniversity.online/wp-content/uploads/2026/02/Final-MCA-Online.pdf, FAQ https://paruluniversity.online/wp-content/uploads/2025/08/FAQs.pdf
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page; MCA syllabus PDF listed in the CDOE syllabus index | https://paruluniversity.online/postgraduate/online-mca-program/ | 2026-12-03 | FOUND | no officialUrl; profile `:244` pageUrl same | MATCH | MATCH |
| 2 | Fee | Fee table: Lump sum 80,000; Annual 1,00,000 ("50,000 per year"); Semester 1,20,000 ("30,000 per year" as printed). Summary tile: "Fee (Lump Sum) 90,000" | https://paruluniversity.online/postgraduate/online-mca-program/ | 2026-12-03 | FOUND | `:1176` fees "₹1,20,000" (comment: 30,000 x 4, founder-confirmed) | DIFFERS (MAJOR: note only, no change; lump sum printed twice with two values) | FIX |
| 3 | Duration | "a two-year program"; syllabus runs Sem 1 to 4. Maximum not printed | https://paruluniversity.online/postgraduate/online-mca-program/ ; https://paruluniversity.online/wp-content/uploads/2026/02/Final-MCA-Online.pdf | 2026-12-03 | FOUND | `:1177` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | Two statements: "any bachelor degree with minimum 50% ... 45% for Reserve"; and "minimum 50% (45% for SC/ST/OBC) with mathematics at the 10+2 or graduation level" | https://paruluniversity.online/postgraduate/online-mca-program/ | 2026-12-03 | FOUND | `:1153` top-level "Graduation with 50% marks from recognized university"; profile `:244` includes the maths condition | MATCH on degree + 50%; maths condition conflicts → FIX (do not print maths; add 45% relaxation) | FIX |
| 5 | Specialisations | Cybersecurity & Forensic; Full Stack Web Development; Artificial Intelligence / Machine Learning | https://paruluniversity.online/postgraduate/online-mca-program/ ; https://paruluniversity.online/wp-content/uploads/2026/02/Final-MCA-Online.pdf | 2026-12-03 | FOUND | `:1172` same three | MATCH | MATCH |
| 6 | Curriculum | Core courses Sem 1 to 4 and three specialisation courses per track (Sem 2 and 3) in the syllabus PDF (see JSON) | https://paruluniversity.online/wp-content/uploads/2026/02/Final-MCA-Online.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Sem 3 "Seminar & Minor Project"; Sem 4 "Major Project". Internship not mentioned | https://paruluniversity.online/wp-content/uploads/2026/02/Final-MCA-Online.pdf | 2026-12-03 | FOUND | `:1181` internshipType template | Project MISSING ON OUR SITE; internship NOT PUBLISHED → FIX (drop) | FIX |
| 8 | Learning method | "Live & recorded sessions"; LMS with 24/7 access to recorded lectures, study materials and discussion forums | https://paruluniversity.online/postgraduate/online-mca-program/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | FAQ: "online AI proctored examinations from anywhere"; "conducted in online mode only"; 70% end-sem, 30% continuous | https://paruluniversity.online/wp-content/uploads/2025/08/FAQs.pdf | 2026-12-03 | FOUND | `:1147` examMode "Online" | MATCH | MATCH |
| 10 | Career support | "dedicated placement assistance"; "Career Development & Competence Building". Hiring-partner count and employer names not recorded | https://paruluniversity.online/postgraduate/online-mca-program/ | 2026-12-03 | FOUND | `:1178-1182` template | NOT PUBLISHED for employers → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 11464: 2026-27, July, Online(OL), Parul University, MCA. Also 12574 (2026-27 ODL), 582 (2025-26 OL), 3269 (2025-26 ODL), 10129, 4929, 2607 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:1146` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:1144` "A++" | n/a | n/a |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The fee table prints "30,000 per year" under the Semester column beside 1,20,000; read literally that is a per-semester plan. Copied as printed.
- The page FAQ also carries generic text naming large employers that "hire online MCA graduates": not recorded.
- Our ₹1,20,000 equals the Semester-plan figure the university prints in its own table, so it is not our sum; it is still not the lump-sum price.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only for FIX-LOG. Portal lump sum printed as 80,000 (table) and 90,000 (tile), annual 1,00,000, semester plan 1,20,000; we show ₹1,20,000. No change.
- Eligibility: print bachelor's degree with minimum 50% (45% reserved). The maths condition appears in one statement and is contradicted by "any bachelor degree" in the other, so it is not printed (R8); the profile `:244` maths wording should drop to the agreed part.
- Specs: no change.
- Exam mode "Online" is sourced; keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
