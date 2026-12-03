# Verify: university-of-mysore-online (University of Mysore), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · Not a major university: fee fix allowed.
**Site record:** `lib/data.ts:4018-4124` (MCA block `:4066-4074`); `lib/data/page-content/university-of-mysore-online-mca.json`; no profile file
**Official sources read today:** https://www.uni-mysore.in/online-mca-degree-program ; brochure https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-mca-brochure.pdf ; syllabus https://www.uni-mysore.in/syllabus/Master_of_Computer_Application.pdf (polite_get; robots.txt allows these paths).
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page, brochure and syllabus PDF | https://www.uni-mysore.in/online-mca-degree-program | 2026-12-03 | FOUND | no officialUrl in data.ts | MATCH (page exists) |
| 2 | Fee | "INR 72,625.00"; "Total fee for the whole programme." No separate registration fee | same; brochure | 2026-12-03 | FOUND | `:4068` 'Not published'; JSON `:23`, `:59` "not published" | MISSING ON OUR SITE |
| 3 | Duration | "2 Years"; four semesters; maximum "4 years from the date of registration" | same | 2026-12-03 | FOUND | `:4069` '2 Yrs'; JSON `:51` | MATCH |
| 4 | Eligibility | Four routes: BCA/CS/Engg; B.Sc/B.Com/B.A with Maths plus bridge; maths-type elective; IT experience or IT diploma | same; brochure | 2026-12-03 | FOUND | `:4041` '3-year graduation in any stream...'; JSON `:47` maths/CS only | DIFFERS |
| 5 | Specialisations | None printed; single MCA | same | 2026-12-03 | FOUND | `:4067` ['General'] | MATCH |
| 6 | Curriculum | Semester 1-4 lists (see JSON); 84 credits | same; syllabus PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project | Semester 4 "Project Work"; internship not stated | same | 2026-12-03 | FOUND | `:4073` 'Industry project and virtual internship' | DIFFERS (internship not stated) |
| 8 | Learning method | E-book, self assessment, study guide, forum, interactive videos; recorded e-tutorials | same; brochure | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated. FAQ: no set exam schedule, self-paced | same | 2026-12-03 | NOT FOUND | `:4030` 'Online' | NOT PUBLISHED |
| 10 | Career support | None described for MCA | same | 2026-12-03 | NOT FOUND | `:4072` 8 employers | NOT PUBLISHED (drop) |
| 11 | UGC-DEB 2026-27 | Row 11160: 2026-27, July, Online(OL), MCA. Also 961, 7526, 6823, 728, 6604 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:4027` 'A'; JSON `:5`, `:9`, `:43` | not checked |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 2 · UNCLEAR 0 (NAAC not checked)

## Notes
- Unlike the Mysore MBA (three conflicting figures in Nov 2026), the MCA page and brochure agree on ₹72,625, and no "fee revision" banner appears on the MCA page today.
- The brochure also prints annual and half-yearly plans. The extracted PDF text does not make the column mapping certain, so those instalment amounts are not recorded.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): print ₹72,625 as the total programme fee, as stated by the university. Update `:4068` and the page-content red flag `:23` and FAQ `:59`.
- Eligibility: replace the MCA fallback and JSON `:47` with the four printed routes.
- Exam mode: drop the line.
- Internship: reword to "Project Work in Semester 4". Employer list: drop.
- Guide-ready: yes. No rows added to audits/QUESTIONS-FOR-RISHI.md.
