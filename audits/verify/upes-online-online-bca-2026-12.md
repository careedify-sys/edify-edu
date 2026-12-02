# Verify: upes-online (University of Petroleum and Energy Studies), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, note differences only.**
**Site record:** `lib/data.ts:1042-1133` (BCA block `:1119-1128`; fee comment `:1043-1044`; `programFees.bca` `:1047`); `data/university-profiles/upes-online.json:260` programmes.BCA
**Official sources read today:** upesonline.ac.in is a JavaScript app. Obscura timed out loading its module graph, so pages were read with headless Playwright Chromium carrying the honest UA token (robots.txt: Allow /). Pages: https://upesonline.ac.in/online-bca-courses (hub), https://upesonline.ac.in/online-bca-data-science, https://upesonline.ac.in/online-bca-artificial-intelligence-and-machine-learning, https://upesonline.ac.in/online-bca-cyber-security-and-digital-forensics. Also the official UPES Online Student Handbook 2026-27 PDF (https://upeswebsitecdn-prod-hphqfhc0b8h2ffhf.a02.azurefd.net/upesonline/assets/pdf/UPES-Online-Student-Handbook-2026-27.pdf), linked from every page. The old slug /online-bca-data-analytics now renders an empty template.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Hub /online-bca-courses plus three specialisation pages | https://upesonline.ac.in/online-bca-courses | 2026-12-02 | FOUND | profile `:260` pageUrl hub; `:1045` officialUrl | MATCH |
| 2 | Fee | Live pages print no programme total, only "EMI Starts ₹5,312". Handbook 2026-27 fee table: BCA (all three listed specialisations) ₹1,69,999.00, "Includes Fee for Immersion Program (Optional)" | specialisation pages; Student Handbook 2026-27 | 2026-12-02 | FOUND (handbook) | `:1121` '₹1,50,000'; `:1047` programFees.bca 150000 | DIFFERS (MAJOR: note only) |
| 3 | Duration | "36 Months". Handbook: BCA minimum 3 years, maximum 5 years (n+2) | specialisation pages; handbook | 2026-12-02 | FOUND | `:1122` '3 Years' | MATCH (max 5 years not shown) |
| 4 | Eligibility | 45% in XII with Mathematics / Computer Science / IT, or 45% in a 3-year AICTE diploma after X. Non-maths/IT students must clear a Basic Mathematics / Basic Computer Information Systems course | https://upesonline.ac.in/online-bca-cyber-security-and-digital-forensics ("View Details") | 2026-12-02 | FOUND | `:1066` 'Graduation with 50% marks' (top-level); profile `:270` '10+2 with 45% marks*' | DIFFERS |
| 5 | Specialisations | Live pages and site menu: Data Science; Artificial Intelligence & Machine Learning; Cybersecurity & Digital Forensics. Hub page and Handbook 2026-27: New Age Technology; Cloud Computing & Cyber Security; Data Analytics | spec pages vs hub and handbook | 2026-12-02 | FOUND | `:1120` 'New Age Technology', 'Cloud Computing & Cyber Security', 'Data Analytics' | CONFLICTING (decision: do not print) |
| 6 | Curriculum | Semester I-VI subjects printed on the spec pages (common core plus specialisation subjects, see JSON) | spec pages | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem V "Synopsis"; Sem VI "Major Project"; handbook: dissertation project in the final semester. Internship not printed | spec pages; handbook | 2026-12-02 | FOUND (project) | `:1126` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | Handbook: two LMS-submitted assignments per course; LMS, library and student portal links on every page | handbook; spec pages | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Handbook gives weights (assignments 30%, end-semester 70%), a 3-hour paper and four exam cycles. Online vs centre not stated on any page or in the handbook | handbook; FAQ on spec pages | 2026-12-02 | NOT FOUND | `:1060` 'Online' | NOT PUBLISHED (decision: drop the line) |
| 10 | Career support | Career assistance: resume building, email etiquette, interview preparation, networking, industry insights. Recruiters shown as logos only | spec pages | 2026-12-02 | FOUND | `:1124` topCompanies 'Not explicitly listed' | MATCH |
| 11 | UGC-DEB 2026-27 | Row 11323: 2026-27, July, Online(OL), University of Petroleum and Energy Studies, BCA. 2025-26 Online row 3806 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 2 · CONFLICTING 1 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- Fee (MAJOR, note only): our ₹1,50,000 came from the hub on 2026-10-30. The hub no longer prints it. The 2026-27 handbook prints ₹1,69,999 including an optional immersion fee. No change proposed.
- The specialisation set changed: the live spec pages and the menu carry three new names, while the hub page and the handbook still carry the old three that our site shows. The old spec URL (/online-bca-data-analytics) renders an empty template.
- The eligibility needs Maths, CS or IT in Class XII; other students take a bridge course. This matters for students choosing the programme.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only.
- Specialisations: CONFLICTING between official sources (live pages vs hub and handbook). Decision: do not print spec names until one set remains.
- Exam mode and internship: NOT PUBLISHED. Decision: drop the lines.
- Proposed FIX (not a fee): BCA eligibility to the printed 10+2 rule (45%, Maths/CS/IT or bridge course).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
