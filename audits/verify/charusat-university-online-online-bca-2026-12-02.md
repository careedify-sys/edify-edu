# Verify: charusat-university-online (CHARUSAT (Charotar University of Science and Technology), online (CMPICA)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:4252-4324` (BCA block `:4310-4319`). No `officialUrl`, no profile JSON. **Hub:** https://edifyedu.in/universities/charusat-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://charusat.online/programs/bca.html (static HTML) and the Online BCA Syllabus 2026-27 PDF https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA page on charusat.online | https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee | "Annual Fee : 50,000 INR". No programme total printed | https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | `:4312` fees "₹50K – ₹150K" | DIFFERS (Rs 1,50,000 is not printed; it is 3 x Rs 50,000) |
| 3 | Duration | "Duration : 3 years"; syllabus "6 Semesters" | https://charusat.online/programs/bca.html ; https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf | 2026-12-02 | FOUND | `:4313` "3 Years" | MATCH |
| 4 | Eligibility | Passed 12th (or equivalent) any stream with English as a subject. FAQ: 10+2 any stream, NIOS included. No percentage | https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | Hub: none | MISSING ON OUR SITE |
| 5 | Credits | Page: "Total credits : 145". 2026-27 syllabus: "Total Credits of Programme (6 Semesters): 132" | https://charusat.online/programs/bca.html ; https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf | 2026-12-02 | FOUND (conflicting) | Not shown | UNCLEAR (page and 2026-27 syllabus disagree) |
| 6 | Specialisations | None. Elective choices each semester (see JSON); SWAYAM courses may be taken as electives | https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf | 2026-12-02 | FOUND | `:4311` specs ["General Management"] | DIFFERS (no such track) |
| 7 | Curriculum | 2026-27 syllabus prints Sem 1-6 course lists (see JSON). The web page shows an older list | https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf ; https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Project | Sem 6 Project Work (viva) | https://charusat.online/catalogs/Online%20BCA%20Syllabus%202026%E2%80%932027.pdf | 2026-12-02 | FOUND | `:4317` internshipType "Industry project and virtual internship" | DIFFERS (no internship in the scheme) |
| 9 | Learning method | Testimonials and FAQ: LMS, recorded lectures, quizzes, assignments, case studies; no physical attendance | https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Exam mode | FAQ: "All Exam should be conducted Online mode"; proctored, under observation; MCQ and descriptive | https://charusat.online/programs/bca.html | 2026-12-02 | FOUND | `:4263` examMode "Online" | MATCH |
| 11 | Employers named | None | https://charusat.online/programs/bca.html | 2026-12-02 | NOT FOUND | `:4316` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 12 | UGC-DEB 2026-27 | Row 20: 2026-27, July, Online(OL), Charotar University of Science & Technology, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 2427 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 4 · MATCH 3 · MISSING 4 · UNCLEAR 1

## Notes
- Our Rs 50K-150K range is derived (Rs 50,000 annual fee is real).
- The page also links syllabus booklets for 2023-24, 2024-25 and 2025-26; only 2026-27 was read.

## Questions
- CHARUSAT online BCA fee: the page prints only "Annual Fee : 50,000 INR" (https://charusat.online/programs/bca.html). Our hub shows "₹50K – ₹150K", a total we worked out. Show the annual figure instead?
- CHARUSAT online BCA credits: the BCA page says 145 total credits but the 2026-27 syllabus it links says 132 (https://charusat.online/programs/bca.html). Which should a section quote, if any?
