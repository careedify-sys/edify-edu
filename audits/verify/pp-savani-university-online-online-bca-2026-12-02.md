# Verify: pp-savani-university-online (P P Savani University, Centre for Distance and Online Education), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:3894-3998` (BCA block `:3963-3972`; `programFees` `:3901` has no bca); `data/university-profiles/pp-savani-university-online.json:187`. **Hub:** https://edifyedu.in/universities/pp-savani-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://www.ppsu.ac.in/centre-for-distance-and-online-education (static HTML; visible tables parsed with HTML comments removed). CDOE brochure https://www.ppsu.ac.in/downloads/CDOE_Brochure(1).pdf covers MBA and M.Sc Data Science only. No BCA-specific page or syllabus was found.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | No BCA page; the CDOE page lists "Bachelor of Computer Applications (BCA)", 3 years, under Undergraduate Programmes (OL Mode) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | `:3899` officialUrl www.ppsu.ac.in | MATCH (CDOE page is the only source) |
| 2 | Fee | Visible fee table: Bachelor Of Computer Applications - BCA, 3 years, Fees (Per Semester) ₹25,000, One Time Fees ₹1,00,000 | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | `:3965` fees "₹1,00,000" | MATCH (one-time figure) |
| 3 | Old fee table (hidden) | An HTML-commented table (not displayed) shows BCA(OL) 4 years, 32,000 per year, 1,24,000 lump sum. Not used | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND (hidden) | n/a | n/a |
| 4 | Duration | 3 years (UGC-entitled list and fee table) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | `:3966` "3 Years" | MATCH |
| 5 | Eligibility | UG programmes: "10+2 or equivalent from a recognised board"; details said to be in the brochure, which has no BCA page | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | Hub: none; profile `:187` "10+2 or equivalent from a recognised board" | MISSING ON OUR SITE (hub); MATCH (profile) |
| 6 | Specialisations | None listed | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | `:3964` specs ["Computer Applications"] | MATCH (general; generic label) |
| 7 | Curriculum | Not published | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | NOT FOUND | Not shown | MATCH (nothing claimed) |
| 8 | Learning method | All CDOE programmes on an LMS with video lectures, e-books, quizzes, assignments, discussion forums, and live classes and webinars (online mode) | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated for the BCA. The CDOE brochure says end-semester exams are online, but only in its MBA section | https://www.ppsu.ac.in/centre-for-distance-and-online-education ; https://www.ppsu.ac.in/downloads/CDOE_Brochure(1).pdf | 2026-12-02 | NOT FOUND | `:3928` examMode "Online" | UNCLEAR (stated for the MBA only) |
| 10 | Employers named | None | https://www.ppsu.ac.in/centre-for-distance-and-online-education | 2026-12-02 | NOT FOUND | `:3969` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 11 | UGC-DEB 2026-27 | Row 11546: 2026-27, July, Online(OL), P.P. Savani University, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 5768 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 1 · MATCH 6 · MISSING 2 · UNCLEAR 1 · n/a 1

## Notes
- The visible fee table and the UGC-entitled list both say 3 years. An older 4-year BCA table and a 10% offer table "valid till 30th August, 2025" sit inside HTML comments and do not display.

## Questions
- PP Savani online BCA exam mode: the CDOE page says nothing about BCA exams; only the MBA section of the brochure says exams are online (https://www.ppsu.ac.in/centre-for-distance-and-online-education). Our hub prints "Online examinations." Keep it?
