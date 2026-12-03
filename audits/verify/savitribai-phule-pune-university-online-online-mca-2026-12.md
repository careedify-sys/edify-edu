# Verify: savitribai-phule-pune-university-online (Savitribai Phule Pune University (SPPU)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:6586-6674` (MCA block `:6638-6647`); profile `data/university-profiles/savitribai-phule-pune-university-online.json:124` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://www.cdoe.sppuef.in/MCA-Online (rendered with Obscura `--obey-robots`), SPPU fee order PGS/2835 (Academic Year 2025-26) http://sppudocs.unipune.ac.in/sites/circulars/Admission%20Circulars/PGS-2835_04112025.PDF, admissions page https://unipune.ac.in/cdoe/admissionjuly2026.html
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "MCA ONLINE PROGRAMME" page on the CDOE portal; admissions page links online admission for "M.B.A., M.C.A., B.B.A., B.C.A." | https://www.cdoe.sppuef.in/MCA-Online ; https://unipune.ac.in/cdoe/admissionjuly2026.html | 2026-12-03 | FOUND | no officialUrl (comment `:6593-6594`); profile `:124` pageUrl course-libary | MISSING ON OUR SITE (profile can point to /MCA-Online) | FIX |
| 2 | Fee | Portal: "Fees Per Semester ₹ 39,720/-" and "Registration Fee ₹ 1,000/-". Fee order 2025-26: "M.C.A. (OL) Sem-I" Total Fee 40,100; "Part-II" Total Fee 39,100 | https://www.cdoe.sppuef.in/MCA-Online ; http://sppudocs.unipune.ac.in/sites/circulars/Admission%20Circulars/PGS-2835_04112025.PDF | 2026-12-03 | FOUND | `:6640` fees "₹1.6L" | DIFFERS → FIX (two official figures conflict: print no fee; suppress ₹1.6L) | FIX |
| 3 | Duration | "24 Months"; "2-year (4 semesters)" | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | FOUND | `:6641` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | Not stated on the MCA page or admissions page | https://www.cdoe.sppuef.in/MCA-Online ; https://unipune.ac.in/cdoe/admissionjuly2026.html | 2026-12-03 | NOT FOUND | `:6620` top-level "Graduation with 50% marks from recognized university" (MBA rule) | NOT PUBLISHED → FIX (drop on MCA pages) | FIX |
| 5 | Specialisations | None listed (form shows an empty "Specialisation" chooser) | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | FOUND | `:6639` ["General"] | MATCH | MATCH |
| 6 | Curriculum | Structure block shows "Courses 0" for every semester: no subjects published | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | NOT FOUND | none | NOT PUBLISHED | FIX |
| 7 | Learning method | Online classes; recorded lectures; discussion forum; web resources; audio and PDF notes; assessments or quizzes; "345 Modules" | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 8 | Exam mode | Not stated | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | NOT FOUND | `:6605` examMode "Online" | NOT PUBLISHED → FIX (drop the line on MCA pages) | FIX |
| 9 | Career support | Not stated | https://www.cdoe.sppuef.in/MCA-Online | 2026-12-03 | NOT FOUND | `:6642-6646` template | NOT PUBLISHED → FIX (hide R5 lines) | FIX |
| 10 | UGC-DEB 2026-27 | Row 6355: 2026-27, July, Online(OL), Savitribai Phule Pune University, MCA. Also 11614 (2026-27 ODL), 1123 (2025-26 OL), 224 (2025-26 ODL), 10152, 9701 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:6604` approvals "UGC DEB" | MATCH | MATCH |
| 11 | NAAC | not checked; portal prints NAAC "A+" | - | 2026-12-03 | NOT FOUND | `:6602` "A++" | n/a (record: portal says A+, record says A++; not settled here) | n/a |

**Counts:** MATCH 3 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 4 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The portal page says "Enrolment Not Yet Open" for the MCA today.
- Portal fee includes registration, tuition, eligibility, study material and study centre fees, yet a separate ₹1,000 registration line is printed too.
- Our ₹1.6L matches no printed figure (it is near 4 x ₹39,720, a sum we may not compute).
- The NAAC grade printed by the portal ("A+") differs from our record ("A++"); NAAC is outside this MCA fact check but is flagged for the Supabase cross-check.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): portal ₹39,720 per semester vs fee order Rs 40,100 (Sem-I) / Rs 39,100 (Part-II): two official figures conflict, so no MCA fee is printed (R8). Suppress ₹1.6L on MCA pages through the existing suppression path.
- Eligibility and exam mode not published: drop both lines on MCA pages.
- Specs: keep ["General"].
- Guide: no (no subjects, no eligibility, fee in conflict).
- No DEB gate: the 2026-27 OL row exists.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
