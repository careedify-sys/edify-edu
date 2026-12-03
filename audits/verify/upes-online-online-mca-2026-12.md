# Verify: upes-online (University of Petroleum and Energy Studies), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1042-1134` (MCA block `:1096-1104`); `lib/data/page-content/upes-online-mca.json`; profile programmes.MCA
**Official sources read today:** https://upesonline.ac.in/online-mca-courses and its three spec pages (AI-ML, Cyber Security and Forensics, Data Science); UPES Online Student Handbook 2026-27 PDF (polite_get, robots obeyed).
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA listing plus three spec pages | https://upesonline.ac.in/online-mca-courses | 2026-12-03 | FOUND | profile pageUrl same | MATCH |
| 2 | Fee | Handbook: MCA each specialisation "₹ 189,999.00"; includes optional Immersion Program fee. Spec pages: "EMI Starts ₹8,636" | handbook PDF | 2026-12-03 | FOUND | `:1098` 'Not published'; JSON `:23`, `:63` | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "24 Months"; handbook maximum 4 years | spec pages; handbook | 2026-12-03 | FOUND | `:1099` '2 Yrs'; JSON `:51` | MATCH |
| 4 | Eligibility | Any graduation, "preferably with Mathematics", at least 50%; bridge course for non-maths/IT/CS; 45% with 2 years' experience | https://upesonline.ac.in/online-mca-data-science | 2026-12-03 | FOUND | `:1066` 'Graduation with 50% marks...'; JSON `:47` says maths or CS needed | DIFFERS |
| 5 | Specialisations | AI and Machine Learning; Cyber Security and Forensics; Data Science | https://upesonline.ac.in/online-mca-courses | 2026-12-03 | FOUND | `:1097` AIML, Cybersecurity, Data Science; JSON `:5` | DIFFERS (Cybersecurity label) |
| 6 | Curriculum | Semester I-IV lists per specialisation (see JSON) | spec pages | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project | Semester IV "Project Dissertation"; internship not stated | spec pages; handbook | 2026-12-03 | FOUND | `:1103` 'Industry project and virtual internship' | DIFFERS (internship not stated) |
| 8 | Learning method | Live weekend classes, webinars, recorded videos, quizzes on the LMS; 75% engagement rule | handbook | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Slot booking on "online examination platforms"; 30% assignments, 70% end-semester | handbook | 2026-12-03 | FOUND | `:1060` 'Online' | MATCH |
| 10 | Career support | Resume building, interview prep, LinkedIn help, monthly job updates | spec pages | 2026-12-03 | FOUND | `:1102` 8 employers | NOT PUBLISHED for our list (drop) |
| 11 | UGC-DEB 2026-27 | Row 11395: 2026-27, July, Online(OL), MCA. Also 5002 (2025-26), 12067 (2024-25) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:1057` 'A' | not checked |

**Counts:** MATCH 5 · DIFFERS 4 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0 (NAAC not checked)

## Notes
- The spec pages carry `course_fee:"189999"` in page data but do not print it. The handbook prints it.
- The BCA check recorded exam mode as not stated. The handbook's Examination & Assessment section does describe online examination platforms, so it is FOUND here.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): FIX-LOG note only (handbook ₹1,89,999 incl. optional immersion; site 'Not published').
- Eligibility: MCA-specific printed rule; replace JSON `:47` (maths is "preferably", not required).
- Relabel Cybersecurity as "Cyber Security and Forensics", keep URL; update JSON tldr `:5`.
- Exam mode: keep 'Online'.
- Internship: reword to "Project Dissertation in Semester IV". Employer list: drop.
- Guide-ready: yes. No rows added to audits/QUESTIONS-FOR-RISHI.md.
