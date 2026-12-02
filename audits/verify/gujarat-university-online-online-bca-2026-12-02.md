# Verify: gujarat-university-online (Gujarat University, Centre for Distance and Online Education), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:4173-4251` (BCA block `:4198-4207`). No `officialUrl`, no `programFees`; `data/university-profiles/gujarat-university-online.json:255`. **Hub:** https://edifyedu.in/universities/gujarat-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A; national fee structure PDF https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf; portal home https://online.gujaratuniversity.ac.in/. All static.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | B.C.A course page on online.gujaratuniversity.ac.in, Program Mode: Fully Online | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | No `officialUrl`; profile pageUrl same page | MISSING ON OUR SITE (data.ts) |
| 2 | Fee | Page: "Yearly Fees For Indian: ₹12,000". Fee PDF: BCA, 4 Years, 12,000 yearly; 1st year fees 13,125; 2nd year onwards 12,000. No programme total printed | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A ; https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf | 2026-12-02 | FOUND | `:4200` fees "₹12K – ₹36K" | DIFFERS (Rs 36,000 is not printed; it is 3 x Rs 12,000, and the programme is 4 years) |
| 3 | Other fees | Fee PDF: application 500 one time; university development 1,000 per semester; UG enrolment 125; exam 250 per subject per semester; re-exam 450 per subject. 1st-year fee includes enrolment and development fees. Non-Indian: ₹103,800 yearly | https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf ; https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Duration | "Duration: 4 Years" (page and fee PDF). Curriculum tab shows Semesters 1-6 only | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A ; https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf | 2026-12-02 | FOUND | `:4201` "3 Years"; profile "4 years" | DIFFERS (hub says 3 years) |
| 5 | Eligibility | 12th pass any stream / ITI pass with 12th English pass / 10+2 diploma with equivalency certificate. No percentage | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | Hub: none; profile `:255` matches | MISSING ON OUR SITE (hub); MATCH (profile) |
| 6 | Credits | "Program Credits: 132" | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | Not shown (profile highlight has 132) | MISSING ON OUR SITE (hub) |
| 7 | Specialisations | None | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | `:4199` specs ["Computer Applications"] | MATCH (general; generic label) |
| 8 | Curriculum | Semester 1-6 course list printed (see JSON), incl. System Development Project (Sem 5-6) and Internship (Sem 6) | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 9 | Learning method | Portal home: lectures, study material and examinations "completely online"; "Live & Recorded Classes"; LMS login | https://online.gujaratuniversity.ac.in/ | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Exam mode | Portal home: "Online Exams"; examinations are completely online | https://online.gujaratuniversity.ac.in/ | 2026-12-02 | FOUND | `:4184` examMode "Online" | MATCH |
| 11 | Medium | English Medium | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 12 | Employers named | None | https://online.gujaratuniversity.ac.in/Home/CourseDetails?slug=B.C.A | 2026-12-02 | NOT FOUND | `:4204` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 13 | UGC-DEB 2026-27 | Row 12330: 2026-27, July, Online(OL), Gujarat University, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 3610 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 3 · MATCH 3 · MISSING 7

## Notes
- The page says 4 years and the fee PDF says 4 years, but the curriculum tab lists 6 semesters (the 3-year exit under NEP is not explained on the page). The DEB row does not say "4 years".
- The Rs 12K-36K range on our hub is a derived figure, not a placeholder copied from elsewhere: Rs 12,000 is the printed yearly fee.

## Questions
- Gujarat University online BCA fee: the university prints Rs 12,000 a year (first year Rs 13,125) for a 4-year BCA and no programme total (https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf). Our hub shows "₹12K – ₹36K" and "3 Years". Show the yearly figure and 4 years instead?
