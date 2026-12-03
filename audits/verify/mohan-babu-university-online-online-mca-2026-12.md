# Verify: mohan-babu-university-online (Mohan Babu University, Tirupati), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10776-10858` (officialUrl `:10779`, naac `:10787`, examMode `:10791`, feeMin/feeMax `:10794-10795`, eligibility `:10797`, MCA block `:10815-10824`); profile `data/university-profiles/mohan-babu-university-online.json:128`; hub content `lib/data/page-content/mohan-babu-university-online-mca.json`.
**Official sources read today:** https://mbuonline.asia/online-mca.html ; https://mbuonline.asia/ ; https://mbuonline.asia/img/cdoe_mca_syllabus.pdf (97 pages, text) ; https://mbuonline.asia/img/mbu_online.pdf (image brochure, rendered and read visually) ; https://www.mbu.asia/wp-content/uploads/2026/06/MBU-CDOE-Academic-Regulations-2025-26.pdf. Plain GET, robots obeyed. admissions.mbuonline.asia (lead form) not opened.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Online MCA (Master of Computer Applications)" at MBU CDOE | https://mbuonline.asia/online-mca.html | 2026-12-03 | FOUND | `:10779`; profile pageUrl same | MATCH |
| 2 | Fee | No tuition figure on the MCA page, home page, brochure or regulations; only an unpriced application fee | all sources above | 2026-12-03 | NOT FOUND | `:10817` 'Not published' | MATCH |
| 3 | Duration | Brochure "Duration: 2Years"; regulations: MCA 90 credits, minimum 2 years, maximum 4 years | https://mbuonline.asia/img/mbu_online.pdf ; regulations PDF section 7.2 | 2026-12-03 | FOUND | `:10818` '2 Years'; profile duration 'NOT FOUND' | MATCH (profile can now be filled) |
| 4 | Eligibility | Regulations: qualification "stipulated by the Admission Committee every year" and notified on the website. MCA page prints none | regulations PDF section 6.1 ; https://mbuonline.asia/online-mca.html | 2026-12-03 | NOT FOUND | `:10797` 'Graduation in any discipline for PG programmes, 10+2 for UG programmes' (top-level fallback) | NOT PUBLISHED (decision: suppress the unsourced line on MCA pages) |
| 5 | Specialisations | General MCA. Page: electives "in areas such as Cybersecurity, Software Engineering, Blockchain Technology, and DevOps" | https://mbuonline.asia/online-mca.html | 2026-12-03 | FOUND | `:10816` 'General'; JSON "no named specialisation" | MATCH |
| 6 | Curriculum | Sem 1-4 tables with course codes and credits (see JSON); 2025-26 syllabus PDF | https://mbuonline.asia/online-mca.html ; syllabus PDF | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Credits | Web semester totals 23, 25, 33, 20; regulations say MCA 90 credits | same + regulations | 2026-12-03 | FOUND | none | Conflict (decision: no credit total printed) |
| 8 | Internship / project | Sem 3 "INTERNSHIP" 2 credits; regulations: four-week internship; Sem 4 "CAPSTONE PROJECT" 10 credits | MCA page; regulations | 2026-12-03 | FOUND | `:10822` 'Not published' | MISSING ON OUR SITE |
| 9 | Learning method | LMS "with AI-driven study tools, recorded lectures, coding exercises"; home: live sessions on weekends; more than 400 hours of recorded video | MCA page; https://mbuonline.asia/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Online CIA 30%; "one proctored online Semester-end examination of 3 hours" 70% | regulations PDF section 14.1 | 2026-12-03 | FOUND | `:10791` 'Online'; profile 'Online proctored' | MATCH |
| 11 | Career support | Brochure: career guidance, placement training, internship opportunities, resume and LinkedIn support, alumni mentorship | https://mbuonline.asia/img/mbu_online.pdf | 2026-12-03 | FOUND | topCompanies [] | MISSING ON OUR SITE (no employer list, no placement figures) |
| 12 | UGC-DEB 2026-27 | Row 11595: 2026-27, July, Online(OL), Mohan Babu University, MCA. Also 2025-26 OL row 2613 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON tldr "Newly recognised ... August 2026" | DIFFERS ("newly recognised" is false: an online MCA row exists for 2025-26) |
| 13 | NAAC | Brochure claims NAAC A+; not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10787` '' | not checked |

**Counts:** MATCH 5 · DIFFERS 1 · MISSING ON OUR SITE 4 · NOT PUBLISHED 1 · conflict decided 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- The brochure prints campus placement figures (offers, packages). They are campus-wide and not recorded.
- Sem 4 codes on the web table use the older 22CA prefix; Sem 1-3 use CA25PG. Recorded as printed.

## Decisions (no questions for Rishi)
- Fee: stays "Not published" (MATCH).
- Eligibility: not published for MCA; MCA pages must not print the generic "Graduation in any discipline" fallback. Suppress the line.
- Credits: conflicting (web semester totals vs 90 in regulations); not printed.
- Content JSON: drop "Newly recognised" (R10 analogue; register shows 2025-26 OL row 2613).
- Guide ready: yes (curriculum, learning, exam, career support all sourced).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
