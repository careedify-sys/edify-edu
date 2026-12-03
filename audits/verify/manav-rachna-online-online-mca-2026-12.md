# Verify: manav-rachna-online (Manav Rachna International Institute of Research and Studies (MRIIRS)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:3256-3358` (MCA block `:3292-3301`); profile `data/university-profiles/manav-rachna-online.json:307` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://manavrachnaonline.com/online-mca/ (plain GET, robots allows), the July 2026-27 MCA brochure https://manavrachnaonline.com/wp-content/uploads/2026/04/Online-MCA-Brochure_JULY-2026-2027.pdf, the scheme "CDOE MCA SCHEME (JULY 2026 ONWARDS)" https://manavrachnaonline.com/filedocs/MCA/CDOE_MCASYLLABUS2026.pdf, and the spec page https://manavrachnaonline.com/online-mca/mca-in-cloud-computing-and-internet-of-things/
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page, July 2026-27 brochure, July 2026 scheme PDF, one page per specialisation | https://manavrachnaonline.com/online-mca/ | 2026-12-03 | FOUND | no officialUrl in the record; profile `:307` pageUrl same | MATCH | MATCH |
| 2 | Fee | Domestic: Per Semester ₹35,000; Per Year ₹65,000; "Pay Lumpsum Fee (One Time Payment)" ₹1,20,000. Brochure labels ₹1,20,000 "Total Fee". EMI from ₹5,000 (24 months) | https://manavrachnaonline.com/online-mca/ ; https://manavrachnaonline.com/wp-content/uploads/2026/04/Online-MCA-Brochure_JULY-2026-2027.pdf | 2026-12-03 | FOUND | `:3294` fees "₹1.1L"; no programFees.mca | DIFFERS (MAJOR: note only, no change) | FIX |
| 3 | Duration | "2 years (4 semesters)"; scheme: minimum 80 credits over 4 semesters. Maximum not printed | https://manavrachnaonline.com/online-mca/ ; https://manavrachnaonline.com/filedocs/MCA/CDOE_MCASYLLABUS2026.pdf | 2026-12-03 | FOUND | `:3295` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | Indian students: "Passed BCA/Bachelor Degree in Computer Science Engineering or equivalent"; or B.Sc./B.Com./B.A. "with Mathematics at 10+2 Level or at Graduation Level", with bridge courses. No % printed | https://manavrachnaonline.com/online-mca/ | 2026-12-03 | FOUND | `:3274` top-level "Bachelor's degree of at least 3 years (no minimum percentage published)"; profile `:307` eligibility matches the page | DIFFERS → FIX (top-level rule has no maths condition) | FIX |
| 5 | Specialisations | Brochure July 2026-27: General; Artificial Intelligence & Data Science; Cyber Security & Block Chain; Full Stack Development & DevOps. Page menu and a live spec page also offer "Cloud Computing & IOT"; footer says "With 3 Specialization" | https://manavrachnaonline.com/wp-content/uploads/2026/04/Online-MCA-Brochure_JULY-2026-2027.pdf ; https://manavrachnaonline.com/online-mca/ ; https://manavrachnaonline.com/online-mca/mca-in-cloud-computing-and-internet-of-things/ | 2026-12-03 | FOUND | `:3293` five specs incl. General and Cloud Computing and Internet of Things | MATCH (Cloud kept: live official page) | MATCH |
| 6 | Curriculum | Two official versions differ: page and brochure list one Sem 1-4 set; the scheme "JULY 2026 ONWARDS" lists a different set (see JSON) | https://manavrachnaonline.com/online-mca/ ; https://manavrachnaonline.com/wp-content/uploads/2026/04/Online-MCA-Brochure_JULY-2026-2027.pdf ; https://manavrachnaonline.com/filedocs/MCA/CDOE_MCASYLLABUS2026.pdf | 2026-12-03 | FOUND | none | NOT PUBLISHED (conflict: semester lists not printed) | FIX |
| 7 | Project / internship | Scheme: Sem 3 "Internship I"; Sem 4 "Project" or "Internship II" (20-22 week industrial training) | https://manavrachnaonline.com/filedocs/MCA/CDOE_MCASYLLABUS2026.pdf | 2026-12-03 | FOUND | `:3299` internshipType template | MISSING ON OUR SITE | FIX |
| 8 | Learning method | "Live Lectures on Saturday and Sunday"; live and recorded lectures; 24/7 LMS access; Microsoft knowledge partner and certification; bundled certificates in Data Intelligence and Cyber Security | https://manavrachnaonline.com/online-mca/ ; https://manavrachnaonline.com/wp-content/uploads/2026/04/Online-MCA-Brochure_JULY-2026-2027.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | "Online Technology Enabled Proctored format", 30% internal and 70% end-term | https://manavrachnaonline.com/online-mca/ | 2026-12-03 | FOUND | `:3267` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Mock interview sessions; aptitude training live classes; resume building; help finding training and internship opportunities | https://manavrachnaonline.com/online-mca/ | 2026-12-03 | FOUND | `:3296-3300` template roles/topCompanies/careerOutcome | NOT PUBLISHED for employers → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 12370: 2026-27, July, Online(OL), ManavRachna International Institute of Research & Studies, MCA. Also 3563 (2025-26 OL), 8234 (2024-25 Online Entitled), 6579, 7499 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3266` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked (naac.gov.in not read); brochure prints NAAC A++ | - | 2026-12-03 | NOT FOUND | `:3264` "A++" | n/a | n/a |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The register spells the name "ManavRachna" (no space), so a search for "manav rachna" misses rows 12370 and 3563.
- Year-wise fee ₹65,000 is printed beside a ₹35,000 semester fee; both are copied as printed. Our ₹1.1L matches no printed figure.
- Specialisation count conflicts on the official site (brochure and footer: 3 plus General; menu and a live page: Cloud Computing & IoT as a fourth).
- Curriculum conflict: page/brochure Sem 1 lists "Linear Algebra & Statistical Techniques", the July 2026 scheme Sem 1 lists "Mathematics for Computing" and "Advanced Operating Systems". The scheme Sem 2 table is garbled in text extraction.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only for FIX-LOG. Portal prints ₹1,20,000 lump sum (also ₹35,000 a semester, ₹65,000 a year); we show ₹1.1L. No change.
- Eligibility: MCA pages print the page's Indian-student rule (BCA/CSE or equivalent, or B.Sc./B.Com./B.A. with maths at 10+2 or graduation plus bridge courses). The FAQ's generic "Bachelor's degree" line is less specific, not contradictory.
- Specs: keep all five. General is in the brochure. Cloud Computing & IoT has a live official programme page, which is positive evidence; the 3-count is an omission, not a denial.
- Curriculum: two official versions conflict, so no semester lists are printed (R8). The guide may print the 80-credit minimum and the Sem 4 project-or-internship choice (scheme only, no conflict).
- Exam mode "Online" is sourced; keep.
- R5 template lines hidden on MCA pages.
- Guide-ready: yes, without semester subject lists.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
