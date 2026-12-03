# Verify: bangalore-university-online (Bangalore University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:9202-9262` (MA block `:9237-9246`; specs `:9238`; fees `:9239`; eligibility `:9219`); `data/university-profiles/bangalore-university-online.json:115` programmes.MA
**Pages affected:** https://edifyedu.in/universities/bangalore-university-online/ma and the `/ma/{spec}` pages in `lib/data/valid-urls.json` (economics, history, political-science, psychology, public-administration, sociology). Live pages not fetched; site values read from files.
**Official sources read today:** https://www.ddebubonline.in/index.html, the seven `master-of-arts-*.html` subject pages, https://www.ddebubonline.in/faq.html (WebFetch).
**Regulators:** UGC-DEB register copy (deb-ma-2026-12-03.csv, read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md (not re-fetched). nirfindia.org 403, not needed.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | "Online Degree Courses"; seven Master of Arts subjects listed | https://www.ddebubonline.in/index.html | 2026-12-03 | FOUND | `:9225` programs includes 'MA' | MATCH |
| 2 | Subjects | Economics, English, History, Sociology, Political Science, Hindi, Kannada | same | 2026-12-03 | FOUND | `:9238` English, Political Science, Sociology, Psychology, Economics, History, Public Administration | DIFFERS (5 of 7 backed; Psychology, Public Administration not offered; Hindi, Kannada missing) |
| 3 | Fee | Same on every subject page: "Per Year Total (Part A+B)" ₹17,800/- (Sem I & II), ₹17,200/- (Sem III & IV), Indian students. No programme total | https://www.ddebubonline.in/master-of-arts-english.html (and each subject page) | 2026-12-03 | FOUND | `:9239` '₹39K – ₹97K' | DIFFERS (placeholder range not backed) |
| 4 | Duration | 2 years; maximum not stated | https://www.ddebubonline.in/faq.html | 2026-12-03 | FOUND | `:9240` '2 Years' | MATCH |
| 5 | Eligibility | Per subject. Most: B.A. pass, 40% in optional subjects and 50% in the cognate subject. English/Hindi: 50% in the language at degree level (see JSON) | subject pages | 2026-12-03 | FOUND | `:9219` '50% in graduation'; profile `:130` English rule only | DIFFERS |
| 6 | Curriculum | Semester course lists printed for English, Economics, History, Sociology, Political Science, Kannada; Hindi shows "..." | subject pages | 2026-12-03 | FOUND (Hindi NOT PUBLISHED) | profile `:124` English one line | MISSING ON OUR SITE |
| 7 | Learning method | LMS lectures and material; classes Friday to Sunday; recordings of missed lectures | https://www.ddebubonline.in/faq.html | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | Online examinations: MCQs, case studies, descriptive questions | https://www.ddebubonline.in/faq.html | 2026-12-03 | FOUND | `:9213` 'Online' | MATCH |
| 9 | Support | Phone/email helpdesk, Student Portal, Digivarsity app, EMI facility | https://www.ddebubonline.in/faq.html | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB online MA 2026-27 | Online(OL) July 2026-27: Economics 10136, English 10137, History 10138, Sociology 10139, Political Science 10373, Hindi 10374, Kannada 10377. No Psychology or Public Administration row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:9212` 'UGC DEB' | MATCH (approval); specs DIFFER as row 2 |
| 11 | NAAC | A++, cycle 4, CGPA 3.75, declared 10-06-2023 (r166) | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:9210` 'A++' | MATCH |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 3 · (row 10 approval match) · UNCLEAR 0

## Notes
- **Templated block:** the 7-spec template and the ₹39K-₹97K range are the placeholder cluster. The portal backs 5 subjects and none of the fee range.
- valid-urls.json carries `/ma/psychology` and `/ma/public-administration`; neither subject runs online here.
- Economics, History and Kannada pages repeat Semester 1's titles under Semester 2 and Semester 3's under 4. Only one of each pair is recorded. The English page also shows Semesters 5-6, which were ignored.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: record per-year figures as printed; never add them into a programme total.
- Hindi syllabus: NOT PUBLISHED (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
