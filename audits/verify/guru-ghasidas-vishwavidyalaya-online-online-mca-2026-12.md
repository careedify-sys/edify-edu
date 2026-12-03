# Verify: guru-ghasidas-vishwavidyalaya-online (Guru Ghasidas Vishwavidyalaya (GGV), Bilaspur, CDOE Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:3615-3698 (MCA block :3651-3660; examMode :3626; eligibility :3633). No officialUrl, no profile JSON, no hub content JSON.
**Official sources read today:** CDOE programmes page (static programme cards), Admission Brochure July 2025 PDF and the CDOE-MCA syllabus PDF, all with polite_get. The landing page https://cdoe.ggu.ac.in/online-MCA-GGU/ is a JavaScript app (87 characters of static text); not rendered.
**Blocked / not read:** https://cdoe.ggu.ac.in/online-MCA-GGU/ (JavaScript-only page; static fetch returns no content)
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | CDOE programme card "Master Of Computer Applications", Course Type: Online Learning | https://www.ggu.ac.in/cdoe-programs | 2026-12-03 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee (total) | Card header: "Total Tuition Fees: ₹147200.00". Same card table: "Total Fees: 127200 INR". Brochure fee table: 1,27,200 | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND (conflicting) | :3653 fees "₹1.3L" | DIFFERS; total not printable (R8) |
| 3 | Fee (per semester) | Page: Sem 1 34,700; Sem 2 30,500; Sem 3 31,500; Sem 4 30,500. Brochure: Sem 1 "33700 +1000 Reg." | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | not shown | MISSING ON OUR SITE |
| 4 | Duration | "2 Years (4 Semesters)". Maximum not printed | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | :3654 "2 Yrs" | MATCH |
| 5 | Eligibility | Page: graduation in any discipline, min 50%; max age 25. Brochure: B.Sc./B.Tech./BCA/any graduate with sciences or engineering incl. CS/IT as one subject, min 50%; "No upper age limit"; SC/ST/PwD admitted on a pass | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND (conflicting) | MCA block none; top-level :3633 "Graduation with 50% marks from recognized university" | UNCLEAR, decided: print only the agreed 50% plus a check line |
| 6 | Specialisations | None. Elective pairs/triples each semester (I-VI) | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-MCA.pdf | 2026-12-03 | FOUND | :3652 ["General"] | MATCH |
| 7 | Curriculum | Syllabus "Effective from Session 2020-21" (Department of CS & IT): Sem I-IV courses, credits 26 / 26 / 26 / 22, "Total Course Credits-100" (see JSON) | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-MCA.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Project / internship | Minor Project in Sem II and III (3 credits each); Sem IV Major Project (22 credits) | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-MCA.pdf | 2026-12-03 | FOUND | :3658 "Industry project and virtual internship" | DIFFERS (print official wording) |
| 9 | Learning method | Brochure: CDOE programmes "delivered through the SWAYAM platform" | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Not stated in the brochure, programme page or syllabus | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf ; https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-MCA.pdf | 2026-12-03 | NOT FOUND | :3626 "Online" | NOT PUBLISHED |
| 11 | Career support | University-level Training and Placement Cell (brochure); nothing MCA-online specific | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-03 | FOUND | :3655-3659 roles, topCompanies | NOT PUBLISHED for employers |
| 12 | UGC-DEB 2026-27 | Row 12295: 2026-27, July, Online(OL), Guru Ghasidas Vishwavidyalaya, MCA. 2025-26 OL row 3540 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :3625 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 13 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :3623 "A++" | NOT CHECKED |

**Counts:** MATCH 3 · DIFFERS 2 · MISSING ON OUR SITE 4 · NOT PUBLISHED 2 · UNCLEAR 1 · NOT CHECKED 1

## Notes
- The card header ₹147,200 equals the BCA card header exactly; it looks copied from the BCA. The table and the brochure both say 1,27,200. Under R8 the total is still not printed.
- The syllabus PDF is the department's 2020-21 MCA syllabus linked as "CDOE-MCA"; label it as the syllabus the university publishes for the CDOE MCA.
- Programme coordinator and phone are listed; not recorded.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small university): print the per-semester figures as printed (Sem 1 Rs 34,700 including Rs 1,000 registration; Sem 2 Rs 30,500; Sem 3 Rs 31,500; Sem 4 Rs 30,500). No total, because two official totals conflict (R8). Replace ₹1.3L, which matches neither.
- Eligibility: subject rule and age limit conflict between the page and the brochure, so neither is printed (R8). Print "a bachelor's degree with at least 50% aggregate (SC/ST/PwD: pass)", plus a line that the university states different subject requirements in two documents; check before applying.
- Exam mode: not published. Drop "Online" (R1).
- Guide-ready: yes (per-semester fee, duration, curriculum, projects, delivery platform).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
