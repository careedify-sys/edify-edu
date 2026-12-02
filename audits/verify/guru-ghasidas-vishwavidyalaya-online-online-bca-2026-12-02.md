# Verify: guru-ghasidas-vishwavidyalaya-online (Guru Ghasidas Vishwavidyalaya (GGV), CDOE), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:3598-3680` (BCA block `:3646-3655`). No `officialUrl`, no `programFees.bca`, no profile JSON. **Hub:** https://edifyedu.in/universities/guru-ghasidas-vishwavidyalaya-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://www.ggu.ac.in/cdoe-programs (programme cards, static HTML); BCA syllabus PDF https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-BCA.pdf; Admission Brochure July 2025 https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf. The dedicated landing page https://cdoe.ggu.ac.in/online-BCA-GGU/ is a JavaScript app; Obscura (--obey-robots) timed out at 30 s, so it was not read.
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | CDOE programme card "Bachelor of Computer Applications (BCA)", Course Type: Online Learning | https://www.ggu.ac.in/cdoe-programs | 2026-12-02 | FOUND | No `officialUrl` on the record | MISSING ON OUR SITE |
| 2 | Fee (total) | Card: "Total Tuition Fees: ₹147200.00"; table "Total Fees: 147200 INR". Brochure fee table total 1,47,200 | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND | `:3648` fees "₹147K – ₹147K" | MATCH (rounded; the exact figure is Rs 1,47,200) |
| 3 | Fee (per semester) | Page: Sem 1 27,700; Sem 2 23,500; Sem 3 24,500; Sem 4 23,500; Sem 5 24,500; Sem 6 23,500. Brochure prints Sem 1 as "26700+1000 Reg." | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Duration | "3 Years (6 Semesters)". No maximum duration printed | https://www.ggu.ac.in/cdoe-programs | 2026-12-02 | FOUND | `:3649` "3 Years" | MATCH |
| 5 | Eligibility | "Minimum 50% aggregate at 10+2 level from any recognized Board or equivalent." Brochure: SC, ST and PwD admitted on a pass regardless of percentage | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND | BCA block has no `eligibility`, so the hub prints none (top-level `:3615` is the MBA rule) | MISSING ON OUR SITE |
| 6 | Upper age limit | Programme card: "Max. age limit: 22 years". Brochure BCA page and general rule 5: "No upper age limit" | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND (conflicting) | Not shown | UNCLEAR (the two official pages disagree) |
| 7 | Specialisations | None. Single general BCA; Sem 5 offers either/or choices (Data Visualization or MOOC-3; Network Security or Cyber Security and Cyber Law) | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-BCA.pdf | 2026-12-02 | FOUND | `:3647` specs ["Computer Science and IT"] | DIFFERS (no such specialisation; general programme) |
| 8 | Structure and credits | Six semesters; "TOTAL CREDITS 140". Sem 6 is a single Industrial Project / Dissertation (25 credits). Document headed "Proposed Curriculum & Syllabus 2022-23" | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-BCA.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 9 | Internship / project | Sem 2 Industrial Internship; Sem 3, 4 and 5 each carry a "Project (Industrial Training for 2 weeks)"; Sem 6 Industrial Project / Dissertation | https://www.ggu.ac.in/media/cdoe/program/syllabus/CDOE-BCA.pdf | 2026-12-02 | FOUND | `:3653` internshipType "Industry project and virtual internship" | DIFFERS (our wording is generic; "virtual" is not stated) |
| 10 | Learning method | Brochure: CDOE programmes "will be delivered through the SWAYAM platform" | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 11 | Exam mode | Not stated on the programme card, the syllabus or the brochure | https://www.ggu.ac.in/cdoe-programs ; https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | NOT FOUND | `:3609` examMode "Online" (hub prints "Online examinations.") | UNCLEAR (no official statement) |
| 12 | Employers named | No employer is named for the online BCA | https://www.ggu.ac.in/cdoe-programs | 2026-12-02 | NOT FOUND | `:3652` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 13 | Other admission rules | Brochure: DEB ID and ABC ID mandatory when applying; seats unlimited; admission is online | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 14 | UGC-DEB 2026-27 | Row 2: 2026-27, July, Online(OL), Guru Ghasidas Vishwavidyalaya, BACHELOR OF COMPUTER APPLICATIONS. 2025-26: row 3723 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals "UGC DEB" | MATCH |

**Counts:** DIFFERS 3 · MATCH 3 · MISSING 6 · UNCLEAR 2

## Notes
- Samarth admission portal (ggvcdoeadm.samarth.edu.in) lists the BCA with application window 1 Sep to 15 Oct 2025, status Closed. It prints no fee or mode.
- The brochure Sem 1 split (26,700 + 1,000 registration) and the web card Sem 1 (27,700) are the same money; both print the same total of 1,47,200. The total is copied as printed, not summed.
- The syllabus PDF is titled "Proposed Curriculum & Syllabus 2022-23". It is the file the live programme card links, but it may not be the current scheme.

## Questions
- GGV online BCA upper age limit: the programme card says "Max. age limit: 22 years" (https://www.ggu.ac.in/cdoe-programs) but the July 2025 admission brochure says "No upper age limit" for the BCA. Which is current? Our page shows neither.
- GGV online BCA exam mode: no official page states it, but our hub prints "Online examinations." (https://edifyedu.in/universities/guru-ghasidas-vishwavidyalaya-online/bca). Keep, or switch to "not published"?

## Resolution (2 Dec)

Method: robots-obeying Playwright render. On this pass, robots.txt on both cdoe.ggu.ac.in and www.ggu.ac.in carries "User-agent: ClaudeBot / Disallow: /" (Cloudflare managed list), so neither host was rendered, even with a longer timeout. The official Samarth admission portal (ggvcdoeadm.samarth.edu.in, robots allows) was read instead.

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Upper age limit | Two official documents disagree: the programme card says "Max. age limit: 22 years" (undated web card); the July 2025 Admission Brochure says "No upper age limit". Decision: the brochure is the more recent dated document, so use **no upper age limit**. Document used: GGV Online Admission Brochure, July 2025 | https://www.ggu.ac.in/media/GGV_-_Online_Admission_Brochure_-JULY_-_2025__1_compressed.pdf | 2026-12-02 (read earlier today; the host now disallows ClaudeBot) | FOUND | not shown | MATCH (nothing shown; if shown, say no upper age limit) |
| R2 | Exam mode | Not stated on the card, the syllabus, the July 2025 brochure or the Samarth portal (home, programme schedule, FAQ) | https://ggvcdoeadm.samarth.edu.in/index.php/site/programme | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:3609` examMode "Online" (hub prints "Online examinations.") | FIX (drop) |
| R3 | Admission window | Samarth: Bachelor of Computer Applications, 01 Sep 2025 to 15 Oct 2025, Closed | https://ggvcdoeadm.samarth.edu.in/index.php/site/programme | 2026-12-02 | FOUND | not shown | n/a |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
