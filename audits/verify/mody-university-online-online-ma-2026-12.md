# Verify: mody-university-online (Mody University of Science and Technology), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c4)
**Site record:** `lib/data.ts:10069-10170` (MA block `:10124-10133`; specs `:10125`; fees `:10126`; eligibility `:10086`). No profile JSON.
**Pages affected:** https://edifyedu.in/universities/mody-university-online/ma plus all 7 `/ma/{spec}` URLs in `lib/data/valid-urls.json` (economics, english, history, political-science, psychology, public-administration, sociology). Live pages not fetched.
**Official sources read today:** https://online.modyuniversity.ac.in/ (home page only; robots.txt allows `/$` for every agent) links to **onlinemodyuniversity.ac.in**, whose robots.txt allows all. Read: course page https://onlinemodyuniversity.ac.in/course/master-of-arts-journalism-m-a-j/ ; fee page https://onlinemodyuniversity.ac.in/admission/program-fee/ ; evaluation system ; learning support. www.modyuniversity.ac.in serves a Sucuri JS challenge (HTTP 307): BLOCKED, not bypassed.
**Regulators:** UGC-DEB register copy (read 2026-12-03). NAAC from audits/naac-audit-2026-11-19.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Runs an online MA | "Master of Arts (Journalism) [M.A.J]" online course page | https://onlinemodyuniversity.ac.in/course/master-of-arts-journalism-m-a-j/ | 2026-12-03 | FOUND | `:10092` programs includes 'MA' | MATCH |
| 2 | Subjects | Journalism only (course sitemap lists one MA) | same; course-sitemap.xml | 2026-12-03 | FOUND | `:10125` 7 template specs | DIFFERS (0 of 7 backed; Journalism missing) |
| 3 | Fee | M.A. (Journalism): Tuition 27,000 + Digital SLM 4,000 + Exam 4,000; "Total Per Year" 35,000; "Full Program Fee" 70,000 | https://onlinemodyuniversity.ac.in/admission/program-fee/ | 2026-12-03 | FOUND | `:10126` '₹48K – ₹117K' | DIFFERS (university publishes its own total, ₹70,000) |
| 4 | Duration | "2+2+1* years": minimum 2, maximum 5 (plus 1 with Academic Council approval) | course page | 2026-12-03 | FOUND | `:10127` '2 Years' | MATCH |
| 5 | Eligibility | Graduate or equivalent in any stream from a recognised Board/University/Council; no % floor | course page | 2026-12-03 | FOUND | `:10086` '50% in graduation' | DIFFERS |
| 6 | Curriculum | Sem 1-4 course lists, 80 credits, Sem 4 electives in two groups (see JSON) | course page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Learning method | LMS with study material, "video session/e-books", quizzes; "Online counselling sessions" | https://onlinemodyuniversity.ac.in/admission/learning-support/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | End-term exams on a "proctored online platform"; 70% end term + 30% internal | https://onlinemodyuniversity.ac.in/admission/evaluation-system/ | 2026-12-03 | FOUND | `:10080` 'Online' | MATCH |
| 9 | UGC-DEB online MA | Row 11312: 2026-27 July Online(OL) MASTER OF ARTS (JOURNALISM); 2025-26 row 531 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH (approval); specs DIFFER |
| 10 | NAAC | A+, cycle 1, CGPA 3.43, declared 14-06-2022 (r327) | naac.gov.in xlsx as on 14-08-2025 | 2026-11-19 | FOUND | `:10077` 'A+' | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · UNCLEAR 0

## Notes
- **Templated block:** none of the 7 template specs is real, and the ₹48K-₹117K range is unbacked. Mody's only online MA is Journalism.
- All 7 `/ma/{spec}` URLs in valid-urls.json point to programmes that do not exist.
- **Source unblocked:** the earlier MBA (28 Nov) and BCA (2 Dec) sheets marked Mody BLOCKED. onlinemodyuniversity.ac.in is robots-open and prints fees for every online programme. The same table shows M.B.A. 45,000 a year / 90,000 full programme, and B.C.A. 29,000 / 87,000. Those MBA and BCA rows should be re-run.
- Career Development Centre is listed; no placement figures or employers are recorded.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: the university publishes its own all-in total, so the Full Program Fee ₹70,000 is copied exactly. The ₹35,000 per-year figure is kept alongside it.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
