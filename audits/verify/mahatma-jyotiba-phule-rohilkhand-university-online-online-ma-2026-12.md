# Verify: mahatma-jyotiba-phule-rohilkhand-university-online (MJP Rohilkhand University, Bareilly), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:9854-9912` (MA block `:9888-9897`; specs `:9889`; fees `:9890`; eligibility `:9870`); `data/university-profiles/mahatma-jyotiba-phule-rohilkhand-university-online.json:93` programmes.MA
**Pages affected:** https://edifyedu.in/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma plus `/ma/history`, `/ma/political-science`, `/ma/psychology`, `/ma/public-administration` and `/ma/sociology` (in `lib/data/valid-urls.json`). Live pages not fetched.
**Official sources read today:** CDOE fee page https://mjpru.ac.in/CODEPFeeStructure.aspx ; Programs Offered https://mjpru.ac.in/CODEProgrammsOffered.aspx ; Eligibility PDF https://mjpru.ac.in/pdf/2025/EligibilityCriteria15092025.pdf (pdftotext) ; About https://mjpru.ac.in/CODEAbout.aspx ; admission process PDF (registration steps only).
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | Fee table rows marked "Online (OL)" for five M.A. subjects | https://mjpru.ac.in/CODEPFeeStructure.aspx | 2026-12-03 | FOUND | `:9876` programs includes 'MA' | MATCH |
| 2 | Subjects | English, Hindi, History, Economics, Education | same | 2026-12-03 | FOUND | `:9889` 7 template specs | DIFFERS (3 of 7 backed: English, Economics, History; Hindi and Education missing) |
| 3 | Fee | Each online M.A.: Registration 150, Programme 8000, Exam 2000, "Total Annual Fee" 10000; Degree Fee 1000 separate | same | 2026-12-03 | FOUND | `:9890` '₹48K – ₹117K' | DIFFERS |
| 4 | Duration | "All P.G. Course 02 Year ( 04 Semester )" | https://mjpru.ac.in/CODEProgrammsOffered.aspx | 2026-12-03 | FOUND | `:9891` '2 Years' | MATCH |
| 5 | Eligibility | M.A. (Hindi/English/History): BA or BSc or BCom, minimum 45%; SC/ST minimum 40%. Economics, Education not printed | https://mjpru.ac.in/pdf/2025/EligibilityCriteria15092025.pdf | 2026-12-03 | FOUND (3 subjects) | `:9870` '50% in graduation'; profile `:104` 'NOT FOUND' | DIFFERS |
| 6 | Curriculum | Syllabus PDFs listed per subject without stating mode | Programs Offered page | 2026-12-03 | NOT PUBLISHED (as online list) | none | n/a (drop) |
| 7 | Learning method | "comprehensive study materials, online resources, and guidance" from faculty; own pace | https://mjpru.ac.in/CODEAbout.aspx | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | `:9864` 'Online' | n/a (unbacked; drop) |
| 9 | UGC-DEB online MA 2026-27 | July Online(OL): English 6373, Hindi 6374, History 11328, Education 11331, Economics 11332. 2025-26 rows 7960, 4873, 9180, 8640, 8860 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 10 | NAAC | A++, cycle 3, CGPA 3.6, declared 24-06-2023 (r436) | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:9861` 'A++' | MATCH |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- **Templated block:** 3 of 7 specs are real. Political Science, Sociology, Psychology and Public Administration have no online row. The ₹48K-₹117K range is unbacked; the real fee is a Total Annual Fee of 10000.
- valid-urls.json carries 4 unbacked MA spec URLs (political-science, psychology, public-administration, sociology). `/ma/history` is backed.
- The fee page says the exam fee is "additional" as announced, and material/technology charges may be separate. Do not present 10000 as all-in for the year without that note. The Degree Fee of 1000 is a separate column; do not add it.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Economics and Education eligibility: NOT PUBLISHED (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
