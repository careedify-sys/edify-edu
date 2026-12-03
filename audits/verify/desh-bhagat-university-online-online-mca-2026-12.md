# Verify: desh-bhagat-university-online (Desh Bhagat University (DBU) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:6224-6316 (programFees :6230 has no mca; MCA block :6281-6290; examMode :6256; eligibility :6262); data/university-profiles/desh-bhagat-university-online.json:139 programmes.MCA. No hub content JSON.
**Official sources read today:** MCA programme page, the two MCA specialisation pages (blog-style pages on dbuonline.in), the evaluation page and the DBU Online Brochure 2027 PDF, all with polite_get.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Master of Computer Applications programme page | https://dbuonline.in/program/master-of-computer-applications-2/ | 2026-12-03 | FOUND | profile :139 pageUrl same; data.ts :6228 officialUrl dbuonline.in | MATCH |
| 2 | Fee | Programme page: "Program Fee INR 88,000"; INR 88,000 / 4 = INR 22,000 per semester. Brochure 2027: "Fees: INR 88,000/- / Per Sem INR 22,000/-" | https://dbuonline.in/program/master-of-computer-applications-2/ ; https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf | 2026-12-03 | FOUND | :6283 fees "₹1.2L" | DIFFERS |
| 3 | Other fees | Exam fee INR 1,500 per semester (programme page and brochure); specialisation pages say Rs 1,000 per semester. One-time application fee INR 500 (brochure) | https://dbuonline.in/program/master-of-computer-applications-2/ ; https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf ; https://dbuonline.in/online-mca-in-ai-and-data-science/ | 2026-12-03 | FOUND (exam fee conflicting) | none | UNCLEAR, decided: exam fee not printed (R8) |
| 4 | Duration | "2 Years / 4 Semesters". Maximum not printed | https://dbuonline.in/program/master-of-computer-applications-2/ | 2026-12-03 | FOUND | :6284 "2 Yrs" | MATCH |
| 5 | Eligibility | BCA or B.Sc./B.E. in CS or equivalent, or B.Sc./B.A./B.Com/BBA with Mathematics at 10+2 or graduation (bridge course). No % on programme page or brochure; spec pages say "Minimum 45%" | https://dbuonline.in/program/master-of-computer-applications-2/ ; https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf | 2026-12-03 | FOUND | MCA block none; top-level :6262 "Bachelor's degree with at least 45% marks"; profile :139 matches programme page | DIFFERS (data.ts: no maths rule) |
| 6 | Specialisations | Cyber Security & Forensics; AI & Data Science (programme page, brochure) | https://dbuonline.in/program/master-of-computer-applications-2/ ; https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf | 2026-12-03 | FOUND | :6282 ["Cyber Security", "AI and Data Science"] | MATCH (name: official "Cyber Security & Forensics") |
| 7 | Curriculum | Semester 1-4 course codes and titles printed (see JSON); Sem 4 Industrial Training | https://dbuonline.in/program/master-of-computer-applications-2/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Project / internship | Capstone Project in Sem 1, 2 and 3; Sem 4 "Industrial Training" | https://dbuonline.in/program/master-of-computer-applications-2/ | 2026-12-03 | FOUND | :6288 "Industry project and virtual internship" | DIFFERS (print official wording) |
| 9 | Learning method | Brochure: LMS partial self-paced content, weekly modules, video repository, e-books / digital library, weekly case study discussions, weekly live sessions, live doubt clearing | https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Brochure platform features list "Online Exams" and a "Flexible Exam Slot Booking System". Evaluation page describes ODL only | https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf ; https://dbuonline.in/evaluation-pattern/ | 2026-12-03 | FOUND | :6256 "Online" | MATCH |
| 11 | Career support | Brochure: "Placement Assistance", "Student Career Support for expanding placement opportunities", resume enrichment | https://dbuonline.in/wp-content/uploads/2026/11/DBU-ONLINE-BROCHURE-2027.pdf | 2026-12-03 | FOUND | :6285-6289 roles, topCompanies | NOT PUBLISHED for employers |
| 12 | UGC-DEB 2026-27 | Row 11380: 2026-27, July, Online(OL), Desh Bhagat University, MCA. 2025-26 OL row 4565 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :6255 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 13 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :6253 "A+" | NOT CHECKED |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 1 · NOT CHECKED 1

## Notes
- The specialisation pages describe Rs 88,000 as the fee after a scholarship on a higher list figure. The programme page and the 2027 brochure print Rs 88,000 as the programme fee. Only rupee figures recorded; the scholarship percentage is not.
- The specialisation pages quote salary ranges. Not recorded.
- The specialisation pages give a generic semester outline that differs from the programme page course list. The programme page list is used.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small university): print Rs 88,000 programme fee (Rs 22,000 per semester), as printed by the programme page and brochure. Replace ₹1.2L, which has no source. Add programFees.mca only through the existing per-period/total mechanism; the printed figure is a programme total, so it may read as total.
- Exam fee: Rs 1,500 vs Rs 1,000 per semester across official pages. Not printed (R8).
- Eligibility: print the Mathematics rule from the programme page and brochure. The 45% floor appears only on the specialisation pages; print it labelled as stated on the university specialisation pages, or omit. Recommended: omit the % (the two primary documents do not state one).
- Specs: keep both; rename display "Cyber Security" to the official "Cyber Security & Forensics" in guide text (URL unchanged).
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
