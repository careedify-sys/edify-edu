# Verify: university-of-mysore-online (University of Mysore, online programmes (uni-mysore.in)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:3999-4101` (BCA block `:4066-4075`). No `officialUrl`, no `programFees.bca`, no profile JSON. **Hub:** https://edifyedu.in/universities/university-of-mysore-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://www.uni-mysore.in/online-bca-degree-program (static HTML) and the BCA prospectus https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf. uni-mysore.in links "University Website" to uni-mysore.ac.in; today uni-mysore.ac.in failed to connect (TLS error), so the reverse link was not re-checked (same as the 28 Nov MBA sheet). Testimonials on the page mention a partner platform, University18.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | BCA page on uni-mysore.in, "100% online" | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee (total) | Page: "Programme fee INR 52,875.00", described as the total fee for the whole programme. Prospectus: Indian Nationals, Full Payment 52,875.00 | https://www.uni-mysore.in/online-bca-degree-program ; https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND | `:4068` fees "₹120K – ₹120K" | DIFFERS (official Rs 52,875; Rs 1,20,000 appears nowhere) |
| 3 | Fee (instalment plans) | Prospectus: Annual plan Yr 1 18,000, Yr 2 17,250, Yr 3 17,625. Semi-annual H1 9,375, H2-H5 8,625 each, H6 9,000. "The University reserves the right to revise the fee structure." | https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Registration fee | Page: "There is no separate registration fee." | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 5 | Duration | 3 years, six semesters; maximum duration 5 years | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | FOUND | `:4069` "3 Years" | MATCH (max 5 years not shown) |
| 6 | Eligibility | Main section and prospectus: 12th pass (board or NIOS) or 10 + diploma equivalent to 12th, with Mathematics/CS & IT/Business Maths/Statistics/IT/Computer Maintenance/Quantitative Techniques/Business Statistics/Economics as an elective. FAQ on the same page: Class XII any stream, or Class X + 3-year diploma | https://www.uni-mysore.in/online-bca-degree-program ; https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND (two versions) | Hub: none for BCA (top-level `:4018` is the MBA rule) | UNCLEAR (subject rule vs any stream; our hub prints none) |
| 7 | Credits | "Total credits 120" | https://www.uni-mysore.in/online-bca-degree-program ; https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Specialisations | None | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | FOUND | `:4067` specs ["General Management"] | DIFFERS (no such track) |
| 9 | Curriculum | Sem 1-6 subject list printed (see JSON); Sem 6 is Project Work | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Learning method | Learning resources: e-book, self-assessment, study guide, discussion forum, interactive videos, web resources. Prospectus: e-content, e-tutorials (recorded lectures), web resources | https://www.uni-mysore.in/online-bca-degree-program ; https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 11 | Exam mode | Not stated as online or centre-based. FAQ: exams are self-paced, taken "as per their own convenience" within the duration. Prospectus: January and July exam cycles | https://www.uni-mysore.in/online-bca-degree-program ; https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND (timing only) | examMode `:4011` "Online" | UNCLEAR (mode not stated) |
| 12 | Intakes | Batch start cycle: January and July | https://www.uni-mysore.in/assets/PDFS/national/mysore-university-online-bca-brochure.pdf | 2026-12-02 | FOUND | Not checked | n/a |
| 13 | Employers named | None (FAQ names job roles only) | https://www.uni-mysore.in/online-bca-degree-program | 2026-12-02 | NOT FOUND | `:4072` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 14 | UGC-DEB 2026-27 | Row 11158: 2026-27, July, Online(OL), University of Mysore, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 962 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals | MATCH |

**Counts:** DIFFERS 3 · MATCH 2 · MISSING 6 · UNCLEAR 2 · n/a 1

## Notes
- The prospectus still cites a 2020 NIRF rank (27th) on one page and "33rd" on another; neither is used here (NIRF is out of scope and nirfindia.org is blocked).
- Our Rs 1,20,000 looks like a placeholder; the official full-payment fee is Rs 52,875.

## Questions
- Mysore online BCA eligibility: the main section and prospectus require a maths/CS/stats/economics-type elective at 12th, but the FAQ on the same page says Class XII any stream (https://www.uni-mysore.in/online-bca-degree-program). Which should we print?
- Mysore online BCA exam mode: the page says only that exams are self-paced, not whether they are online or at a centre (https://www.uni-mysore.in/online-bca-degree-program). Our hub prints "Online examinations." Keep it?
