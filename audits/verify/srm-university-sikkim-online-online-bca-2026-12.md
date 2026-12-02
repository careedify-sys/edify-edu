# Verify: srm-university-sikkim-online (SRM University Sikkim), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:6625-6727` (BCA block `:6702-6722`; no `officialUrl`); `data/university-profiles/srm-university-sikkim-online.json` programmes.BCA
**Official sources read today:** https://degree.onlinesrm.in/srmus-online-bca. WebFetch got 403; robots.txt allows the path, so the page was read through Agent Reach (reader proxy). No challenge or CAPTCHA was involved. Whether onlinesrm.in is SRM Sikkim's official portal is still open (Q-C02-6).
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on degree.onlinesrm.in | https://degree.onlinesrm.in/srmus-online-bca | 2026-12-02 | FOUND | no officialUrl; profile pageUrl same | MATCH |
| 2 | Fee | "The total fee ... is ₹1,17,000"; "₹19,500 per semester" | same | 2026-12-02 | FOUND | `:6704` '₹1.17L total (₹19,500/sem)' | MATCH |
| 3 | Fee floor | No ₹1,10,000 figure printed for BCA | same | 2026-12-02 | NOT FOUND | `:6639` feeMin 110000 | UNCLEAR (may come from another programme) |
| 4 | Duration / credits | 3-year degree, 6 semesters, 120 credits | same | 2026-12-02 | FOUND | `:6705` '3 Years (6 Semesters)' | MATCH |
| 5 | Eligibility | 10+2 or equivalent in science stream; bridge course mandatory for non-science | same | 2026-12-02 | FOUND | `:6642` 'Graduation with minimum 50%' (top-level) | DIFFERS |
| 6 | Specialisations | AI & Machine Learning; Data Science & Analytics | same | 2026-12-02 | FOUND | `:6703` General Management, AI & ML, Data Science | DIFFERS (General Management not offered; name is "Data Science & Analytics") |
| 7 | Curriculum | Module descriptions read; course titles did not come through | same | 2026-12-02 | FOUND (partial) | `:6711-6718` syllabus | UNCLEAR (Sem 1 differs: computer systems vs "Data Analysis using Excel") |
| 8 | Project | Final semester project (6 credits); online practical labs | same | 2026-12-02 | FOUND | `:6709` 'Mini Project (Sem 5) + Project Work (Sem 6)' | DIFFERS (no Sem 5 mini project stated) |
| 9 | Learning method | Live and recorded classes, online labs, industry projects, 15-20 hours a week | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Not stated | same | 2026-12-02 | NOT FOUND | `:6636` 'Online' | UNCLEAR |
| 11 | Career support | Placement drives, hiring camps, job boards, career labs, resume and interview workshops, mentoring | same | 2026-12-02 | FOUND | `:6708` Accenture, Amazon, Infosys, TATA | UNCLEAR (employers not named in text) |
| 12 | UGC-DEB 2026-27 | Row 11467: 2026-27, July, Online(OL), Shri Ramasamy Memorial University, BCA (GENERAL). 2025-26 row 3822 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:6635` 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 1 · UNCLEAR 4

## Notes
- Track electives: AI & ML adds Advanced ML, NLP, Introduction to Generative AI, Cloud Platforms for AI & Big Data. Data Science & Analytics adds Data Engineering, NLP, Big Data Analytics, Cloud Platforms for AI & Big Data.
- Scholarships are printed as percentages only and were not recorded as fees.
- The profile notes the portal home card once called the BCA "2 Years / 4 Semesters"; the BCA page says 3 years.

## Questions
- SRM Sikkim BCA: course titles did not come through the reader; module descriptions fit our syllabus except Sem 1. Can you read the curriculum tab in a browser? https://degree.onlinesrm.in/srmus-online-bca
- SRM Sikkim BCA: exam mode not stated on the BCA page; our site says Online. Confirm? https://degree.onlinesrm.in/srmus-online-bca
- SRM Sikkim BCA: feeMin ₹1,10,000 has no BCA source; the BCA total is ₹1,17,000. Where does ₹1,10,000 come from? https://degree.onlinesrm.in/srmus-online-bca

## Resolution (2 Dec)

Method: robots-obeying Playwright render (robots allows the path). The curriculum tab content rendered in full.

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Curriculum Sem 1 | Professional Communication; Introduction to Data Science; Programming for Problem Solving; Computer Fundamentals; Discrete Mathematical Structures; Environmental Science | https://degree.onlinesrm.in/srmus-online-bca | 2026-12-02 | FOUND | `lib/data.ts:6711-6718` syllabus | FIX (replace with official titles) |
| R2 | Curriculum Sem 2 | Programming in Java; Data Structures and Algorithms; Database Systems; Operating System Concepts; Introduction to Cloud Computing; Data Structures and DBMS - Online Practical; Programming in Java - Online Practical | same | 2026-12-02 | FOUND | as above | FIX |
| R3 | Curriculum Sem 3 | Python Programming; Exploratory Data Analysis; Introduction to Artificial Intelligence; Statistics with R; Exploratory Data Analysis - Online Practical; Python Programming - Online Practical | same | 2026-12-02 | FOUND | as above | FIX |
| R4 | Curriculum Sem 4 | Programming for Analysis; Data Visualization; Machine Learning; Data Pre-processing Techniques; Data Mining & Warehousing; Programming for Analysis - Online Practical; Data Visualization - Online Practical | same | 2026-12-02 | FOUND | as above | FIX |
| R5 | Curriculum Sem 5 | Web Technologies; Data Communication and Networks; Information Storage and Management OR course from selected specialisation; Internet of Things (IoT) OR course from selected specialisation; Web Technologies - Online Practical; Data Communication and Networks - Online Practical | same | 2026-12-02 | FOUND | as above | FIX |
| R6 | Curriculum Sem 6 | Innovation and Entrepreneurship; Software Engineering; Big Data Analytics OR course from selected specialisation; Blockchain Technologies OR course from selected specialisation; Project Work | same | 2026-12-02 | FOUND | as above | FIX |
| R7 | Note | Page says the listed curriculum is indicative and subject to updates | same | 2026-12-02 | FOUND | n/a | n/a |
| R8 | Exam mode | Not stated on the BCA page | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:6636` 'Online' | FIX (drop) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md). The feeMin ₹1,10,000 question is outside this item; there is no BCA source for it, so the decision is to drop it as a BCA figure.
