# Verify: hindustan-institute-technology-online (Hindustan Institute of Technology and Science, CODE), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · not a MAJOR university
**Site record:** `lib/data.ts:3539-3596`; programs list `:3568` includes 'BCA' but programDetails has no BCA block (hub noindexed); profile programmes.BCA exists
**Official sources read today (robots.txt allows; plain HTTP fetch):** https://code.hindustanuniv.ac.in/bca/, https://code.hindustanuniv.ac.in/evaluation/. Curriculum PDF /pdf/bca-curriculum-new-ol-mode.pdf linked, not read.
**Regulators:** UGC-DEB register copy 2026-12-02.

**Finding: an online BCA exists.** The CODE BCA page prints an "OL" fee row for B.C.A. (Database Management Systems / Data Analytics / Multimedia and Animation), and the DEB register has 2026-27 Online(OL) BCA rows.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | CODE BCA page, fee row labelled "BY OL" | https://code.hindustanuniv.ac.in/bca/ | 2026-12-02 | FOUND | `:3544` officialUrl code.hindustanuniv.ac.in; profile pageUrl same | MATCH |
| 2 | Fee | Rs. 39,000 per year for each of three years; Rs. 19,500 per semester. No total printed | same | 2026-12-02 | FOUND | no BCA block | MISSING ON OUR SITE |
| 3 | Fee extras | Application Rs. 1000 + bank charges; exam "Rs.3000/- will be charged annually" yet also "already included in the course fee" | same | 2026-12-02 | FOUND | none | UNCLEAR (page contradicts itself) |
| 4 | Duration | 3 years; registration valid for 6 academic years | same | 2026-12-02 | FOUND | profile same | MATCH |
| 5 | Eligibility | 10+2 any stream, "50% or more", "without any approximation" | same | 2026-12-02 | FOUND | `:3562` record-level 'Graduation with 50% marks'; profile correct | DIFFERS (record level) |
| 6 | Specialisations | Database Management Systems; Data Analytics; Multimedia and Animation | same | 2026-12-02 | FOUND | no BCA block | MISSING ON OUR SITE |
| 7 | Structure | Six semesters, credits 18/17/21/18/17/19 printed per semester; Project Work in Sem VI | same | 2026-12-02 | FOUND | profile "17 to 21 credits each" | MATCH |
| 8 | Curriculum | Semester-wise list plus three elective baskets (see JSON) | same | 2026-12-02 | FOUND | profile partial | MISSING ON OUR SITE |
| 9 | Learning method | Not stated on BCA page (LMS login link only) | same | 2026-12-02 | NOT FOUND | none | MATCH (no claim) |
| 10 | Exam mode | Online UG programmes incl. BCA: ESE as "Online proctored exams"; CIA by online assignments and quizzes | https://code.hindustanuniv.ac.in/evaluation/ | 2026-12-02 | FOUND | `:3556` 'Online'; profile same | MATCH |
| 11 | Career support | Not stated | BCA page | 2026-12-02 | NOT FOUND | none | MATCH (no claim) |
| 12 | UGC-DEB 2026-27 | Sr 12466, 13481, 13786: 2026-27, July, Online(OL), BCA. 2025-26 Sr 3444 Online(OL) BCA (GENERAL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 7 · DIFFERS 1 · MISSING ON OUR SITE 3 · UNCLEAR 1

## Notes
- No programme total is printed; per the fee rules none was computed. A hub could show "Rs. 39,000 a year" as printed.
- "Software Engineering" is listed in both Semester III and Semester V; copied as printed.
- The three identical 2026-27 register rows probably map to the three specialisations; the register does not name them.

## Questions
- Fee printed per year/semester only, and the exam-fee lines contradict. Publish per-year figure only? https://code.hindustanuniv.ac.in/bca/

## Resolution (2 Dec)

Method: plain GET of the BCA page (robots allows), parsed in full so the hidden tab content is included.

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Tuition, yearly | "B.C.A. (Database Management Systems / Data Analytics / Multimedia and Animation) BY OL": I Year (Rs.) 39,000; II Year (Rs.) 39,000; III Year (Rs.) 39,000. No total printed | https://code.hindustanuniv.ac.in/bca/ | 2026-12-02 | FOUND | no BCA block | FIX (missing on our site; show per year as printed) |
| R2 | Tuition, semester plan | I to VI Sem (Rs.): 19,500 each | same | 2026-12-02 | FOUND | none | FIX (missing) |
| R3 | Application fee | "INR Rs.1000 + Applicable Bank Charges" | same | 2026-12-02 | FOUND | none | FIX (missing) |
| R4 | Exam fee | Line A: "Examination fees of INR Rs.3000/- will be charged annually". Line B: "Examination fee for the First attempt is already included in the course fee". Arrears: Rs. 500 per course per attempt | same | 2026-12-02 | NOT PUBLISHED (conflicting) (decision: drop the exam-fee line) | none | n/a (do not publish an exam fee) |
| R5 | Duration / validity | "Duration of BCA is 3 years and the registration period is valid for 6 academic years" | same | 2026-12-02 | FOUND | none | FIX (missing) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
