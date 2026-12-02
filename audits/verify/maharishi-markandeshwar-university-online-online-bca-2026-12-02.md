# Verify: maharishi-markandeshwar-university-online (Maharishi Markandeshwar (Deemed to be University) Online), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:4417-4529` (BCA block `:4494-4503`). No `programFees.bca`, no profile JSON. **Hub:** https://edifyedu.in/universities/maharishi-markandeshwar-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://online.mmumullana.org/view-program/online-bachelor-of-computer-application (Angular app; read with Obscura --obey-robots, robots.txt returns the app shell, no disallow rules) and the BCA brochure https://online.mmumullana.org/assets/pdf/bca.pdf. The page's brochure link (/view-program/assets/pdf/bca.pdf) returns HTML; the same file at /assets/pdf/bca.pdf is the PDF.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA programme page on online.mmumullana.org | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application | 2026-12-02 | FOUND | `:4421` officialUrl https://online.mmumullana.org | MATCH |
| 2 | Fee (total) | Indian Civilian: Sem I to VI Rs. 18,000 each; "Total Fee" Rs. 1,08,000. One-time registration fee (non-refundable) 500 INR | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application | 2026-12-02 | FOUND | `:4496` fees "₹108K – ₹108K" | MATCH |
| 3 | Fee (brochure) | Brochure: "Annual Fees" Indian Students Rs. 36,000; registration Rs 500. SAARC 600 USD, non-SAARC 850 USD a year | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | Not shown | n/a (consistent with Rs 18,000 a semester) |
| 4 | Duration | Web fee table covers six semesters. Brochure: "4 Years (8-Semester)" with exits: certificate after year 1, diploma after year 2, BCA degree after year 3; year 4 (Hons) needs 7.53 CGPA up to Sem 6 | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application ; https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | `:4497` "3 Years (Honours: 4 Years)" | MATCH |
| 5 | Eligibility | Page: 10+2 with at least five subjects, English compulsory, and Mathematics passed at matriculation (10th) level; or a diploma in Commercial Practice. A second line on the page and the brochure say Mathematics compulsory at matriculation | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application ; https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | Hub: none (top-level `:4451` is the MBA rule) | MISSING ON OUR SITE |
| 6 | Specialisations | None. Departmental electives: Sem 5 Elective I and II, Sem 6 Elective III (see JSON) | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | `:4495` specs ["General Management"] | DIFFERS (no such track) |
| 7 | Curriculum | Brochure prints Sem 1-8 course lists (see JSON; layout parsed from a multi-column table) | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Project / internship | Project I (Sem 4), Project-II and Training viva-voce (Sem 5), Project III or Industrial Project (Sem 6); 6-week summer internship required for the year-1 and year-2 exits | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | `:4501` internshipType "Industry project and virtual internship" | DIFFERS (generic wording) |
| 9 | Learning method | Live interactive instructor-led sessions; pre-recorded audio-video lectures; e-content; discussion forum; regular webinars and live classes; assignments, quizzes, case studies; dedicated course mentor | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application ; https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Exam mode | Brochure: "AI-powered Online Proctored Examinations"; "Computer-based online proctored examinations" | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | `:4443` examMode "Online" | MATCH |
| 11 | Career support | Brochure: career assistance and exclusive virtual job fairs; professional mentorship; student relationship managers | https://online.mmumullana.org/assets/pdf/bca.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 12 | Employers named | Recruiter logos only; the page's placement figures are campus-wide marketing and are not recorded | https://online.mmumullana.org/view-program/online-bachelor-of-computer-application | 2026-12-02 | NOT FOUND | `:4500` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no text source) |
| 13 | UGC-DEB 2026-27 | Row 12364: 2026-27, July, Online(OL), Maharishi Markandeshwar, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 1157 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 3 · MATCH 5 · MISSING 4 · n/a 1

## Notes
- The brochure curriculum is a wide multi-column table; subject-to-semester mapping in the JSON follows the PDF row order and should be spot-checked before quoting a single semester.

## Questions
- None.
