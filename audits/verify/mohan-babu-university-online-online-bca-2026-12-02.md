# Verify: mohan-babu-university-online (Mohan Babu University, Tirupati (CDOE)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:10688-10770` (officialUrl `:10692`, examMode `:10704`, eligibility `:10710`, BCA block `:10748-10757`); profile `data/university-profiles/mohan-babu-university-online.json:176`; hub content `lib/data/page-content/mohan-babu-university-online-bca.json`.
**Page affected:** https://edifyedu.in/universities/mohan-babu-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://mbuonline.asia/online-bca.html; https://mbuonline.asia/; CDOE Academic Regulations 2025-26 https://www.mbu.asia/wp-content/uploads/2026/06/MBU-CDOE-Academic-Regulations-2025-26.pdf. mbuonline.asia/robots.txt returns 404 (allow all).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** No fee printed (our "Not published" is right). The page markets "specializations" in AI, Cloud Computing, Data Science and Web Development, which our content JSON denies. The JSON's "newly recognised" is wrong: the BCA was already in the 2025-26 register.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | CDOE Online BCA page with semester tables | https://mbuonline.asia/online-bca.html | 2026-12-02 | FOUND | `:10692` officialUrl | MATCH |
| 2 | Fee | No tuition figure printed; only an unpriced application fee | https://mbuonline.asia/online-bca.html | 2026-12-02 | NOT FOUND | `:10750` 'Not published' | MATCH |
| 3 | Duration | 3-year programme; regulations: BCA 120 credits, minimum 3, maximum 6 years | https://www.mbu.asia/wp-content/uploads/2026/06/MBU-CDOE-Academic-Regulations-2025-26.pdf | 2026-12-02 | FOUND | `:10751` '3 Years' | MATCH (add 6-year maximum) |
| 4 | Eligibility | Not printed on the BCA page; regulations say criteria are "notified on the website" yearly | https://www.mbu.asia/wp-content/uploads/2026/06/MBU-CDOE-Academic-Regulations-2025-26.pdf | 2026-12-02 | NOT FOUND | `:10710` '10+2 for UG programmes' | UNCLEAR |
| 5 | Specialisations | Heading "Specialized Tracks & Electives": specialisations "in areas such as" AI, Cloud Computing, Data Science, Web Development. Semester tables show one fixed course list | https://mbuonline.asia/online-bca.html | 2026-12-02 | FOUND | `:10749` 'General' | UNCLEAR |
| 6 | Structure | Semester credit totals printed: 20, 27, 22, 21, 24, 8. Internship (2 cr) Sem 5; Capstone Project (8 cr) Sem 6 | https://mbuonline.asia/online-bca.html | 2026-12-02 | FOUND | `:10755` internshipType 'Not published' | FIX (internship and capstone are published) |
| 7 | Curriculum | Semester 1-6 course titles printed (see JSON) | https://mbuonline.asia/online-bca.html | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 8 | Learning method | BCA page: platform with AI-driven tools, recorded lectures, study materials. Home: live sessions on weekends; more than 400 hours of recorded video | https://mbuonline.asia/ | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 9 | Exam mode | Online CIA 30%; "one proctored online Semester-end examination of 3 hours" 70%. Home: AI-powered live monitoring | https://www.mbu.asia/wp-content/uploads/2026/06/MBU-CDOE-Academic-Regulations-2025-26.pdf | 2026-12-02 | FOUND | `:10704` 'Online' | MATCH |
| 10 | Career support | Placements menu and "Placement Partners" section, no BCA detail; career counselling listed in student support | https://mbuonline.asia/ | 2026-12-02 | FOUND | Not shown | MATCH (nothing claimed) |
| 11 | UGC-DEB | 2026-27 July Online(OL) row 11593; 2025-26 OL row 151. "BACHELOR OF COMPUTER APPLICATIONS" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:10702` 'UGC DEB' | MATCH |
| 12 | JSON tldr / ugcDeb: "Newly recognised", Aug 2026 list | BCA Online row 151 already in the 2025-26 register | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6, 15 | FIX (not new: entitled since 2025-26) |
| 13 | JSON: 5 programmes; private university in Andhra Pradesh; 3 Years; fee not published | 5 Online rows in 2026-27; type Private; 3 years; no fee printed | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6, 19, 31 | MATCH |
| 14 | JSON: "general programme, with no named specialisation ... no separate track" | Page names specialisation areas (see row 5) | https://mbuonline.asia/online-bca.html | 2026-12-02 | FOUND | page-content JSON lines 5, 23 | UNCLEAR |

**Counts:** MATCH 7 · UNCLEAR 3 · FIX 4

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The linked syllabus PDF (https://mbuonline.asia/img/cdoe_bca_syllabus.pdf, 85 pages) is the School of Computing campus curriculum for BCA and BCA (Hons), 2025-26 admits; not used for online facts.
- The BCA page semester credits and the regulations (120 credits) were not reconciled; no total is recorded from the page.
- Sem 4 lists "Artificial Intelligence" again after Sem 3, as printed.

## Questions
- Q-BCA04-9: Mohan Babu online BCA eligibility: we show "10+2 for UG programmes" but neither the BCA page nor the regulations print the criteria. https://mbuonline.asia/online-bca.html
- Q-BCA04-10: Mohan Babu online BCA specialisations: the page claims specialisations in AI, Cloud Computing, Data Science and Web Development, but shows one fixed course list; our hub says "General" with no track. Which is right? https://mbuonline.asia/online-bca.html
- Q-BCA04-11: Mohan Babu BCA content JSON says "no named specialisation ... no separate track"; same conflict as above. https://mbuonline.asia/online-bca.html

## Resolution (2 Dec)

Method: robots-obeying Playwright render or plain GET. Brochures that are image-only PDFs were rendered to images and read visually. admissions.mbuonline.asia disallows by robots and is a lead form, so it was not opened. The bunny CDN host returns 403 for robots.txt, so the same files were fetched from www.mbu.asia instead.

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Eligibility | Not printed for the online BCA on any CDOE source. The BCA page has none. The mbuonline.asia home page and FAQ point to the programme page. The CDOE Academic Regulations 2025-26 say criteria are notified yearly on the website. Neither the CDOE brochure (mbuonline.asia/img/mbu_online.pdf) nor the CDOE Final Brochure (Sep 2025) prints it. The 2024 UGC proforma's general UG rule is campus-wide and was not used | https://mbuonline.asia/online-bca.html ; https://www.mbu.asia/wp-content/uploads/2025/09/CDOE-Final_Brochure.pdf | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:10710` '10+2 for UG programmes' | FIX (drop) |
| R2 | Specialisations | Settled: **one fixed course list, no named specialisation**. The CDOE "Bachelor of Computer Applications (B.C.A) Curriculum and Syllabus (From AY: 2025-26)" prints one six-semester structure with no elective or track choice, 120 credits. The page's "specializations in areas such as AI, Cloud Computing, Data Science, Web Development" and the brochure's "Specialized modules on AI, Data Science, and Cyber Security" describe content of the fixed courses (e.g. Cloud Computing in Sem III, Artificial Intelligence and Fundamentals of Data Science in Sem IV) | https://www.mbu.asia/wp-content/uploads/2025/05/CDOE-BCA-Course-Structure-Syllabi.pdf | 2026-12-02 | FOUND | `:10749` 'General'; page-content JSON "no named specialisation" | MATCH |
| R3 | Credits | CDOE syllabus semester totals 19, 25, 23, 21, 24, 8; "Total Credits for the award of the Degree: 120". The BCA web page prints 20, 27, 22, 21, 24, 8 | https://www.mbu.asia/wp-content/uploads/2025/05/CDOE-BCA-Course-Structure-Syllabi.pdf | 2026-12-02 | FOUND | not shown | n/a (cite 120 credits from the syllabus if used) |

The Questions above (Q-BCA04-9, -10, -11) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
