# Verify: galgotias-university-online (Galgotias University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** lib/data.ts:1859-1970 (programFees.mca :1883; MCA block :1922-1931; examMode :1895; eligibility :1904); data/university-profiles/galgotias-university-online.json:264 programmes.MCA. No hub content JSON.
**Official sources read today:** MCA page with polite_get. The page also carries MBA content (specialisations and MBA semester tables) under the MCA curriculum; ignored. Examination Guidelines PDF is a scanned image: rendered page 1 and read it.
**Blocked / not read:** DOWNLOAD BROCHURE (lead form)
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Master of Computer Applications (MCA) page | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | profile :264 pageUrl same; data.ts :1865 officialUrl galgotiasonline.edu.in | MATCH |
| 2 | Fee | Registration 1,200 one-time; exam 4,000 per year; yearly tuition 37,000; alumni 1,000 one-time; "Total Course Fee 84,200" (a limited-period offer label is shown; not recorded) | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | :1924 MCA.fees "₹84.2K"; :1883 programFees.mca 74000 | MCA.fees MATCH; programFees.mca DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "Duration: 2 Years"; "24 months. 4 Sem". Maximum not printed | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | :1925 "2 Yrs" | MATCH |
| 4 | Eligibility | "Graduation Pass". No % or subject rule printed | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | top-level :1904 "Graduation pass from a recognised university (no minimum percentage published)" | MATCH (university prints exactly this) |
| 5 | Specialisations | None. Three elective pairs: Cloud Computing & Virtualisation / Network Security & Cryptographic Protocols; Cloud Architecture & DevOps / Application Security & Ethical Hacking; Applied MLOps & AI Model Deployment / Business Intelligence & Data Analytics | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | :1923 ["General"] | MATCH |
| 6 | Curriculum | Semester 1-4 subject lists printed (see JSON) | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | profile :264 one highlight | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Major Project (Specialization-Aligned)". Internship not mentioned | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | :1929 "Industry project and virtual internship" | Project MATCH; internship NOT PUBLISHED |
| 8 | Learning method | GULP platform: live classes, recorded lectures, assessments, discussion forums; optional offline academic interactions; mentorship | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Notification 02.01.2026 for online programmes: semester-end exam "conducted through a proctored online mode"; slot booking on LMS; webcam and photo ID | https://galgotiasonline.edu.in/images/galgotia/pdf/Examination-Guidelines-Semester.pdf | 2026-12-03 | FOUND | :1895 "Online"; profile examMode null | MATCH |
| 10 | Career support | Career & Placement Assistance: career guidance, workshops on resume, interviews and LinkedIn, mentoring, skill and industry insight series. "Top Companies" heading with no text list | https://galgotiasonline.edu.in/online-mca-programs-india.php | 2026-12-03 | FOUND | :1926-1930 roles, topCompanies | NOT PUBLISHED for employers |
| 11 | UGC-DEB 2026-27 | Row 11401: 2026-27, July, Online(OL), Galgotias University, MCA. 2025-26 OL row 574 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :1894 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :1892 "A+" | NOT CHECKED |

**Counts:** MATCH 7 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- MAJOR university. programFees.mca 74000 (:1883) has no match on the portal; the portal total is 84,200 and MCA.fees already shows ₹84.2K. FIX-LOG note only.
- Top-level feeMin/feeMax 80200 (:1898-1900) are MBA values; not an MCA issue.
- The page lists 50+ "Potential Job Roles". Not recorded beyond the guide-safe statement that roles are listed.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: MAJOR, note only. Portal total 84,200 equals our MCA.fees; programFees.mca 74000 differs. No change.
- Exam mode: proctored online, sourced to the 02.01.2026 notification. Keep "Online"; the guide may cite it.
- Eligibility: Galgotias prints only "Graduation Pass"; our line matches. Keep.
- Internship, employer list, "recognised for corporate hiring": hide (R5).
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.

## Role list re-check (final pre-merge QA F5, 2026-12-03)
- Re-fetched https://galgotiasonline.edu.in/online-mca-programs-india.php on 2026-12-03. The "Potential Job Roles" list (52 roles) includes Software Developer, Machine Learning Engineer, Cloud Engineer, Information Security Analyst, Data Analyst and Database Administrator (DBA). The guide prints only these six and sets careers.rolesFromUniversity.
