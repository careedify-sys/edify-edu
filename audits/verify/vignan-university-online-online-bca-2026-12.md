# Verify: vignan-university-online (Vignan's Foundation for Science, Technology and Research), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · **MAJOR university: DO NOT CHANGE fees, list differences only**
**Site record:** `lib/data.ts:2497-2562` (BCA block `:2548-2558`); profile programmes.BCA (pageUrl is the API endpoint)
**Official sources read today:** https://vignanonline.com/bachelor-computer-application-online-degree and https://vignanonline.com/online-bca/data-science (JS-rendered; Obscura `--obey-robots`), https://vignanonline.com/_api/course/program-list/ (JSON the site loads), brochure https://vignanonline.com/media/program/brochures/BCA.pdf (API lists it as the BCA brochure; record updated 2025-04-17)
**Regulators:** UGC-DEB register copy 2026-12-02.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | BCA overview page plus one elective page (/online-bca/data-science) | https://vignanonline.com/bachelor-computer-application-online-degree | 2026-12-02 | FOUND | profile pageUrl = API endpoint | MISSING ON OUR SITE (page URL) |
| 2 | Fee (brochure) | "Yearly Fee Plan Rs. 36,000"; registration Rs. 1,000 one-time; exam Rs. 4,000 a year. No total | brochure PDF | 2026-12-02 | FOUND | `:2499` 121000; `:2550` '₹1,21,000' (sum of parts per comment) | DIFFERS (MAJOR: list only) |
| 3 | Fee (DS page) | Semester ₹27,500; Annual ₹55,000; "Total Fee Plan ₹ 110,000.00"; EMI from ₹2,900/month | https://vignanonline.com/online-bca/data-science | 2026-12-02 | FOUND | as row 2 | UNCLEAR (page carries MCA content) |
| 4 | Duration | "3 years (6 semesters)"; overview page "3 YEARS" | brochure PDF | 2026-12-02 | FOUND | `:2551` '3 Years' | MATCH |
| 5 | Eligibility | +2 in any discipline with 50% or 5.2 CGPA; SC/ST 45% or 4.7 CGPA | brochure PDF | 2026-12-02 | FOUND | `:2517` record-level 'Graduation with 50% marks' | DIFFERS (record level) |
| 6 | Specialisations | Overview: Cyber Security, CS and IT, Cloud Computing, Data Science. Brochure: CS & IT. Menu: Data Science only | overview page | 2026-12-02 | FOUND | `:2549` ['Data Science'] | UNCLEAR (official sources disagree) |
| 7 | Curriculum | Six-semester list in brochure, lab courses marked (see JSON) | brochure PDF | 2026-12-02 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 8 | Project | Project between Sem 5 and 6, evaluated in Sem 6 | brochure PDF | 2026-12-02 | FOUND | `:2556` 'Industry project and virtual internship' | UNCLEAR (no internship printed) |
| 9 | Learning method | 120 study hours per course; recorded and audio-video lectures; 8-12 hrs live sessions on weekends; LMS; labs | overview page | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 10 | Exam mode | "Technology Enabled Online Proctored Examinations, twice a year" | overview page | 2026-12-02 | FOUND | `:2510` 'Online' | MATCH |
| 11 | Career support | Career advancement services; resume building and placement training; mentorship; guest lectures | overview page | 2026-12-02 | FOUND | `:2555` topCompanies [] | MISSING ON OUR SITE |
| 12 | UGC-DEB 2026-27 | Sr 9894: 2026-27, July, Online(OL), BACHELOR OF COMPUTER APPLICATION. 2025-26 Sr 40 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 3 · DIFFERS 2 · MISSING ON OUR SITE 4 · UNCLEAR 3

## Notes
- /online-bca/data-science has the heading "Online MCA in Data Science", "Duration 2 YEARS", a 4-semester list, graduate eligibility and MCA FAQs. Its fee block may also belong to the MCA. Treat as unreliable.
- Our ₹1,21,000 is built by addition (comment at `:2499`), which the fee rules forbid; neither official source prints it.
- Brochure syllabus was read with pdfplumber word positions to keep semester columns straight.

## Questions
- Fee: ₹1,21,000 on our site vs brochure Rs. 36,000 a year (no total) vs DS page Total ₹1,10,000. MAJOR, Rishi's call. https://vignanonline.com/media/program/brochures/BCA.pdf
- Is a BCA Data Science elective real? Its page carries MCA content. https://vignanonline.com/online-bca/data-science

## Resolution (2 Dec)

Method: robots-obeying Playwright render plus plain GET of the brochure and the program-list JSON the site loads. MAJOR university: no fee changes proposed here.

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Brochure | "About the elective": a BCA in Computer Science and Information Technology, with one six-semester course list (no other elective in the brochure) | https://vignanonline.com/media/program/brochures/BCA.pdf | 2026-12-02 | FOUND | `lib/data.ts:2549` ['Data Science'] | FIX (Computer Science and IT is the only elective with a published curriculum) |
| R2 | BCA overview page | Text (API record updated 2025-04-17): the BCA "covers various electives, including Cyber Security, Computer Science and IT, Cloud Computing, and Data Science" | https://vignanonline.com/bachelor-computer-application-online-degree | 2026-12-02 | FOUND | as above | n/a (marketing list; no page, syllabus or fee for Cyber Security or Cloud Computing) |
| R3 | Data Science elective | Programs listing links "Online BCA in Data Science", but that page is headed "Online MCA in Data Science", Duration 2 YEARS, with an "About Online BCA in Computer Science and IT" text block and MCA FAQs | https://vignanonline.com/online-bca/data-science ; https://vignanonline.com/online-degree-programs | 2026-12-02 | FOUND (page is MCA content) | as above | FIX (do not present Data Science as a BCA elective) |
| R4 | Decision | Named elective: Computer Science and Information Technology (brochure). Cyber Security, Cloud Computing and Data Science as separate BCA tracks: NOT PUBLISHED (decision: drop the line) | https://vignanonline.com/media/program/brochures/BCA.pdf | 2026-12-02 | FOUND | `:2549` | FIX |

The Questions above (Data Science elective) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md). The fee question stays a MAJOR-university difference to list, not a change.
