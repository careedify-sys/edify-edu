# Verify: ignou-online (Indira Gandhi National Open University (IGNOU), BCA_NEWOL), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:10217-10324` (officialUrl `:10223`, programFees.bca `:10225`, examMode `:10237`, eligibility `:10244`, BCA block `:10282-10291`); profile `data/university-profiles/ignou-online.json:247`.
**Page affected:** https://edifyedu.in/universities/ignou-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://www.ignou.ac.in/schools/programme/BCA_NEWOL (programme page, "Bachelor of Computer Applications(Online)"); https://ignouiop.samarth.edu.in/index.php/site/programme-detail?id=98be1f5bacea9d84bc4214c6db5ce884a20839db0abc9e96c52cba7bb67a12871838 (Samarth admission page); programme guide https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA-NEWOL-Programme-Guide-July-2025.pdf (20 pages, pdftotext).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** The online variant is **BCA_NEWOL** ("Bachelor of Computer Applications (Online)"); BCA_NEW is the ODL one. IGNOU prints Rs 8,300 per semester and "All Sem Rs. 49,800/-", excluding exam fees; Samarth adds registration and development fees "as applicable". Our ₹49,800 matches the printed figure, but our specialisation, eligibility and exam mode are wrong for BCA.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online variant | Programme code BCA_NEWOL, titled "Bachelor of Computer Applications(Online)"; online mode | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | Not named | FIX (missing on our site: name the code) |
| 2 | Fee | "INR(Rs.): 8,300.00/- for Per Semester"; "All Sem Rs. 49,800/-" | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | `:10284` fees '₹49,800'; `:10225` programFees bca 49800 | MATCH (figure as printed) |
| 3 | Fee inclusions | "Exam Fees is not included in Fee Structure"; Samarth: Rs.8300 per semester "Plus Registration Fee & Development Fee as applicable" | https://ignouiop.samarth.edu.in/index.php/site/programme-detail?id=98be1f5bacea9d84bc4214c6db5ce884a20839db0abc9e96c52cba7bb67a12871838 | 2026-12-02 | FOUND | Not shown | FIX (missing on our site: ₹49,800 is not all-in) |
| 4 | International students | "This Programme not offered for International Students." | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 5 | Duration | Minimum 36 months, maximum 72 months | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | `:10285` '3 Yrs' | MATCH (add 72-month maximum) |
| 6 | Eligibility | "10 + 2 or its equivalent OR A pass in Diploma in Commercial Practice or equivalent" | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | `:10244` MBA eligibility (bachelor's degree, 50%) at record level | FIX (BCA entry is 10+2; no % or maths) |
| 7 | Specialisations | None; Samarth lists the single specialisation "BCA" | https://ignouiop.samarth.edu.in/index.php/site/programme-detail?id=98be1f5bacea9d84bc4214c6db5ce884a20839db0abc9e96c52cba7bb67a12871838 | 2026-12-02 | FOUND | `:10283` 'Computing & Information Technology Foundation' | FIX (no such specialisation; general BCA) |
| 8 | Structure | 6 semesters of 20 credits; "Total Credits: 120"; 23 theory, 8 practical courses, 1 project; BCSP-165 Project 12 credits in Sem 6 | https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA-NEWOL-Programme-Guide-July-2025.pdf | 2026-12-02 | FOUND | `:10289` internshipType 'Practical assignments' | FIX (project, not internship) |
| 9 | Curriculum | Course list by semester printed (see JSON) | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 10 | Learning method | IGNOU LMS for online programmes; online counselling for theory and practical courses; one assignment per course submitted on LMS; material also on eGyankosh; 70% attendance in practical counselling to sit term-end practicals | https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA-NEWOL-Programme-Guide-July-2025.pdf | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 11 | Exam mode | Term-end exams in June and December; students report "at the Examination Centre" with ID card | https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/BCA-NEWOL-Programme-Guide-July-2025.pdf | 2026-12-02 | FOUND | `:10237` examMode 'Online' | FIX (centre-based term-end exam) |
| 12 | Career claims | Entry route to computing; MCA at IGNOU or elsewhere; entry-level IT/ITES jobs; roles such as assistant programmer | https://www.ignou.ac.in/schools/programme/BCA_NEWOL | 2026-12-02 | FOUND | `:10290` careerOutcome mentions MCA | MATCH |
| 13 | UGC-DEB | 2026-27 July Online(OL) 13863 and ODL 13807; 2025-26 OL 179, ODL 2654. "Bachelor of Computer Applications" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:10236` 'UGC DEB' | MATCH |

**Counts:** FIX 9 · MATCH 4

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- IGNOU publishes "All Sem Rs. 49,800/-" itself, so that figure is copied, not summed. It is not the all-in total: exam fees and the registration/development fees are extra and IGNOU prints no amount for them on these pages.
- MCS-208 appears twice in the programme page course list (Sem 3 and again at the end).
- The programme page names Prof. Akshay Kumar as coordinator; Samarth names Dr. M.P. Mishra (our profile uses Samarth).

## Questions
- None.
