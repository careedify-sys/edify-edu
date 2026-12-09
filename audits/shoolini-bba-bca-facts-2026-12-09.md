# Shoolini University Online: BBA and BCA fact sheet (for the two 2027 review articles)

**Checked:** 2026-12-09 · **Checker:** Agent 1 (fact-checker) · **Worktree:** edify-shoolini, branch feat/shoolini-bba-bca-reviews · **MAJOR university: fees are Rishi's. Fee differences are listed as notes only.**

**Statuses:** MATCH = the official source agrees with the preliminary figure or our repo value. DIFFERS = the official value is different (given in the row). NOT FOUND = no official page read today states it. Nothing here is inferred.

## Sources read today (2026-12-09)

| Source | URL | How read |
|---|---|---|
| BBA page | https://shoolini.online/bba.php | curl, HTML comments stripped (288 comment blocks) |
| BCA page | https://shoolini.online/bca.php | curl, HTML comments stripped (273 comment blocks) |
| Home page | https://shoolini.online/ | curl, comments stripped |
| Online MCA page | https://shoolini.online/mca.php | curl, comments stripped |
| Pay After Placement Policy (2 pages, image PDF, created 27-09-2024) | https://shoolini.online/Pay%20_after%20_placement_policy.pdf | rendered to image and read (footer link "Pay after placement policy" on bba.php and bca.php) |
| Terms | https://shoolini.online/terms-and-conditions.php | curl |
| Mandatory disclosure index | https://shoolini.online/mandatory_disclosure.php | curl |
| Programme Wise Information 2025 | https://shoolini.online/uploads/mandatory_disclosure_24_25/II%20-%20Programme-wise/i.%20Programme%20details/7.1.4+Programme+Wise+Information+2025.pdf | pdftotext |
| Syllabus 2025 (BBA and BCA, "April (2025 - 2028)") | https://shoolini.online/uploads/mandatory_disclosure_24_25/II%20-%20Programme-wise/ii.%20Programme-wise%20Information/Syllabus_2025.pdf | pdftotext |
| BBA FAQs, BCA FAQs | https://shoolini.online/uploads/mandatory_disclosure_new/IX%20-%20Student%20Centric%20Provision/i.%20Frequently%20Asked%20Questions/FAQ_BBA.pdf and .../BCA%20FAQs.pdf | pdftotext |
| OL Academic Calendar, February 2026 session | https://shoolini.online/uploads/mandatory_disclosure_new/VII%20-%20Schedule/Academic_calendar_OL_and_Online_2026.pdf | rendered to image and read |
| CIQA Report OL 2025-26 | https://shoolini.online/uploads/mandatory_disclosure_25_26/CIQA%20Report%20OL%202025-26.pdf | pdftotext |
| Admission Data | https://shoolini.online/uploads/mandatory_disclosure_24_25/VIII%20-%20Admission%20Data/Admission%20Data.pdf | pdftotext (columns misaligned; counts not used) |
| Proctored Examination Methodology (Ref SCDOE/22/1/05, 09-08-2022) | https://shoolini.online/uploads/mandatory_disclosure/9.Proctored%20Examination/Online_Proctored_exam_methodology.pdf | pdftotext (same file as the mandatory_disclosure_new copy) |
| Policy Document for Proctored Examination (Ref SCDOE/2022/09/1-c, 06-09-2022) | https://shoolini.online/uploads/mandatory_disclosure/5.Policy%20Documents/Policy_Document_for_Proctored_Examination.pdf | pdftotext (linked from shooliniuniversity.com/centre-online-distance-education) |
| SCDOE page | https://shooliniuniversity.com/centre-online-distance-education | curl |
| UGC Fee Refund Policy 2023-24 (D.O. No.F.2-71/2022 (CPP-II), 3 July 2023) | https://www.ugc.gov.in/pdfnews/6994492_Fee-refund-polict_0001.pdf | rendered to image; Shoolini's footer links it as "UGC Refund Policy" |
| UGC-DEB register | https://deb.ugc.ac.in/Home/HEI_Prog_List | curl, full table parsed |
| NAAC valid-accreditation list "as on 14-08-2025" | https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx | downloaded and parsed |

**Blocked or not fetched today**
- nirfindia.org 2025 tables (UniversityRanking, OverallRanking150, PharmacyRanking and others): **HTTP 403** to WebFetch and curl. Stopped there, as instructed.
- aicte-india.org: **connection refused** (WebFetch, curl, agent-reach returned null bytes, Obscura `--obey-robots` "actively refused"). The AICTE Approval Process Handbook was not read.
- https://shoolini.online/refund_policy.php: **not fetched**. Shoolini's robots.txt says `Disallow: /refund_policy.php` for all agents, and no page read today links it.

**HTML-comment note:** bba.php and bca.php still carry expired fee blocks inside `<!-- -->` comments (for example ₹60,000, ₹79,000, ₹90,000, ₹1,20,000 and ₹1,50,000). Every fee below comes from the live, uncommented block. The comment stripper matches the first `-->` the way a browser does.

Raw dumps: `C:\Users\91706\AppData\Local\Temp\claude\s\918083184615\scratchpad\shoolini-facts\` (bba.html, bca.html, index.html, mca.html, their `.txt` and `.comments.txt`, `dl\` PDFs, PNG renders and partner logos, deb.html, naac.xlsx, sweep.txt).

---

## A. Core figures (rechecked against the preliminary figures)

| # | Fact | Prog | Official value (quotes 15 words or fewer) | Source URL | Accessed | Status |
|---|---|---|---|---|---|---|
| A1 | Duration 3 years | BBA | "Duration: 3 Years"; hero "Duration: 3yrs" | https://shoolini.online/bba.php | 2026-12-09 | MATCH |
| A1 | Duration 3 years | BCA | "Duration: 3 Years"; hero "Duration: 3yrs" | https://shoolini.online/bca.php | 2026-12-09 | MATCH |
| A2 | 6 semesters | BBA | Fee block "6 Semesters"; syllabus Semester I to VI | bba.php; Syllabus_2025.pdf | 2026-12-09 | MATCH |
| A2 | 6 semesters | BCA | Fee block "6 Semesters"; syllabus Semester I to VI | bca.php; Syllabus_2025.pdf | 2026-12-09 | MATCH |
| A3 | Credits | BBA | 20 credits a semester ("Total credit hours 20"); CIQA lists 120 credits | Syllabus_2025.pdf; CIQA Report OL 2025-26 s.1.8 | 2026-12-09 | Recorded (no preliminary figure) |
| A3 | Credits | BCA | 20 credits a semester; CIQA lists 120 credits | same | 2026-12-09 | Recorded |
| A4 | Regular (pre-scholarship) fee | BBA | "Regular Fee ₹1,35,000" (both offers) | bba.php | 2026-12-09 | MATCH (BBA is also ₹1,35,000) |
| A4 | Regular (pre-scholarship) fee | BCA | "Regular Fee ₹1,35,000" (Offer 1); Offer 2 shows the same layout | bca.php | 2026-12-09 | MATCH |
| A5 | Standard programme fee ₹96,000 | BBA | "OFFER 2: Standard BBA"; Scholarship Amount ₹39,000; "Fee After Scholarship: ₹96,000" | bba.php | 2026-12-09 | MATCH |
| A5 | Standard programme fee ₹96,000 | BCA | "OFFER 2: Standard BCA"; ₹39,000 scholarship; ₹96,000 after scholarship | bca.php | 2026-12-09 | MATCH |
| A6 | Standard semester fee ₹16,000 | BBA | "Fee per semester ₹16,000"; "Fee Payable Schedule: Per Semester (16,000 x 6)"; Pay After Placement "N/A" | bba.php | 2026-12-09 | MATCH |
| A6 | Standard semester fee ₹16,000 | BCA | Same lines | bca.php | 2026-12-09 | MATCH |
| A7 | PAP programme fee ₹1,15,000 | BBA | "OFFER 1: Pay After Placement BBA"; Scholarship Amount ₹20,000; printed "Fee After Scholarship: ₹115,000" | bba.php | 2026-12-09 | MATCH (Shoolini writes ₹115,000 in western grouping) |
| A7 | PAP programme fee ₹1,15,000 | BCA | "OFFER 1: Pay After Placement BCA"; ₹20,000; "₹115,000" | bca.php | 2026-12-09 | MATCH |
| A8 | PAP per-semester fee (preliminary: ₹17,250) | BBA | "Fee per semester ₹16,292" | bba.php | 2026-12-09 | **DIFFERS**: per semester is ₹16,292. ₹17,250 is only the after-placement amount |
| A8 | PAP per-semester fee (preliminary: ₹17,250) | BCA | "Fee per semester ₹16,292" | bca.php | 2026-12-09 | **DIFFERS**: ₹16,292 (the 2 Dec sheet's ₹16,292 is confirmed) |
| A9 | PAP fee payable before placement ₹97,750 | BBA | "Fee Payable before Placement: ₹97,750 (16,292 x 6)" | bba.php | 2026-12-09 | MATCH for ₹97,750. Note: 16,292 x 6 = 97,752, not 97,750 (see Worked fee maths) |
| A9 | PAP fee payable before placement ₹97,750 | BCA | Same line | bca.php | 2026-12-09 | MATCH, same ₹2 note |
| A10 | Deferred PAP fee ₹17,250 | BBA | "Pay After Placement: ₹17,250" | bba.php | 2026-12-09 | MATCH |
| A10 | Deferred PAP fee ₹17,250 | BCA | "Pay After Placement: ₹17,250" | bca.php | 2026-12-09 | MATCH |
| A11 | Application fee ₹500 | BBA | "Application Fee: ₹500*"; "*Application fee is Non-Refundable" | bba.php | 2026-12-09 | MATCH; non-refundable |
| A11 | Application fee ₹500 | BCA | Same | bca.php | 2026-12-09 | MATCH; non-refundable |
| A12 | International fee | BBA and BCA | Application $50 (non-refundable). Africa: Standard $2,500, scholarship $1000, after scholarship $1,500, $250 a semester. Other than Africa: $2,000, $500, $1,500, $250 a semester | bba.php; bca.php | 2026-12-09 | Recorded |
| A13 | Eligibility 40% in Class 12 | BBA | "10+2 in any discipline with 40% marks in last qualifying examination." Reservation as per government policy | bba.php | 2026-12-09 | MATCH |
| A13 | Eligibility 40% in Class 12 | BCA | Same sentence | bca.php | 2026-12-09 | MATCH |
| A14 | International eligibility | BBA and BCA | "60% marks in case of International Students in the qualifying examination." | bba.php; bca.php | 2026-12-09 | Recorded |
| A15 | Maths requirement | BCA | None printed in eligibility. Intro: "students from non-mathematics background can also sharpen their software development skills" | bca.php | 2026-12-09 | MATCH (no maths requirement) |
| A16 | Eligibility in the regulatory disclosure | BBA | "10+2 or its equivalent examination in any stream" (no percentage) | Programme Wise Information 2025 PDF | 2026-12-09 | DIFFERS from the page (no 40% stated). The PDF has no BCA section |
| A17 | Admissions banner today | BBA and BCA | "ADMISSIONS OPEN FOR JANUARY 2027 SESSION" (pop-up on every page); "Limited Period offer. ADMISSIONS CLOSING SOON!" | bba.php; bca.php; home | 2026-12-09 | Recorded |
| A18 | Start date printed | BBA and BCA | Eligibility box "Start Date: August 2026" (not updated beside the January 2027 banner) | bba.php; bca.php | 2026-12-09 | Recorded (internal conflict on the page) |
| A19 | Two admission cycles a year | BBA and BCA | CIQA OL 2025-26 tables admissions "From July-August, 2025" and "From Jan-Feb, 2026" sessions. Admission Data PDF: "Aug 2024 Batch" and "April 2025 Batch". OL calendar: "February 2026 Session" | CIQA Report OL 2025-26 s.1.8; Admission Data PDF; Academic_calendar_OL_and_Online_2026.pdf | 2026-12-09 | MATCH (Jan/Feb and July/Aug). UGC-DEB 2026-27 rows name the July session only: Q27, already open |
| A20 | Elective choice timing | BBA | FAQ: elective (specialisation) indicated "Before admission to the 3rd year of the course" | FAQ_BBA.pdf | 2026-12-09 | Recorded |

## B. Pay After Placement (PAP) terms

Source for B1 to B14: **Pay After Placement Policy**, https://shoolini.online/Pay%20_after%20_placement_policy.pdf (linked as "Pay after placement policy" in the footer of bba.php and bca.php), accessed 2026-12-09. PDF metadata: title "Pay After Placement Policy c.pdf", created 27-09-2024. The policy names no version or effective date.

| # | Term | Official text (15 words or fewer, or paraphrase marked) | Status |
|---|---|---|---|
| B1 | Programmes covered | Cl. 1.1: applies "in context of MBA , BBA and BCA programs." | Recorded (PAP covers BBA and BCA, not only MBA) |
| B2 | Salary threshold, BBA | Cl. 1.2: "for BBA program it is Rupees Fifteen Thousand (INR 15,000) per month." | Recorded: ₹15,000 a month |
| B3 | Salary threshold, BCA | Cl. 1.2: "For BCA program it is Rupees Eighteen Thousand per month(INR 18000 PM )" | Recorded: ₹18,000 a month |
| B4 | What salary counts | Cl. 1.2: salary includes "all emoluments, benefits, and allowances" per the employer's structure | Recorded |
| B5 | Already employed at enrolment | Cl. 1.3 (paraphrase): threshold is the higher of cl. 1.2 or a 15-20% increment over current salary, with documents from the previous employer | Recorded |
| B6 | Declining offers | Cl. 1.4: a student "may decline a maximum of two (2) employment opportunities"; on the third, deemed placed and PAP fee payable | Recorded |
| B7 | When the deferred fee falls due | Cl. 2.2: payable on a valid offer "received within six (6) months of the Student's graduation date" | Recorded |
| B8 | If no qualifying job | The policy does **not** say in words that the deferred fee is waived. Cl. 2.1 and 2.2 make it payable only on a qualifying offer within six months of graduation | NOT FOUND (explicit waiver) |
| B9 | Migration | Cl. 2.3: on migrating to another university, PAP fees "shall be treated as null and void." | Recorded |
| B10 | Opt in or out | Cl. 2.4: may opt out or opt in "before the end of the third semester"; the University's fee calculation is "final and binding" | Recorded |
| B11 | Refund of PAP fee | Cl. 2.5: PAP fees, once paid, "non-refundable under any circumstances." | Recorded |
| B12 | Cancelling enrolment | Cl. 2.6: PAP fees for semesters completed "payable on a pro-rata basis." | Recorded |
| B13 | What counts as an offer; dream job | Cl. 3.1: name on the final selection list of the Placement Cell or employer. Cl. 3.2: then barred from other placement processes. Cl. 3.3: one extra "Dream Job" process allowed, but PAP fee stays payable on the first offer | Recorded |
| B14 | Placement guarantee; attendance conditions | Cl. 4.1: "The University does not guarantee job placements to all the Students." The clause then holds an unfinished drafting note: "(We can put in clauses like attendance and minimum percentage lock in". No attendance or marks condition is actually stated | Recorded. Attendance/academic PAP conditions: NOT FOUND |
| B15 | Mandatory placement participation | Not stated beyond cl. 1.4 and 3.2 | NOT FOUND |
| B16 | Amendments | Cl. 6.1: may amend "at any time without prior notice"; binding from publication on the website | Recorded |
| B17 | Law and disputes | Cl. 5: laws of Himachal Pradesh; courts where the University is located; mediation first | Recorded |
| B18 | PAP split as Shoolini words it | Home: "Pay 85% upfront and remaining 15% after placement." BBA page: pay "up-to 33.33% of your total fees after your job placement or if you choose our study-abroad option" | https://shoolini.online/; bba.php | **DIFFERS internally**: the BBA rupee figures give ₹17,250 of ₹1,15,000 after placement, not 33.33% (see maths). Percentages are recorded only to show the conflict, never for publishing |
| B19 | Opting out of PAP | bba.php and bca.php: "If you opt out from PAP you will get 15% scholarship" (domestic block) | Recorded. The base it applies to is not stated, so no rupee figure can be derived. The Standard offer (₹96,000) is the published non-PAP price |

## C. Scholarships and discounts

| # | Item | Prog | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|---|
| C1 | Merit 90%+ | BBA and BCA | "Get a 10% scholarship if you scored more than 90% in Class 12th" (domestic block) | bba.php; bca.php | 2026-12-09 | Recorded (percentage only; no rupee amount) |
| C2 | Opt out of PAP | BBA and BCA | 15% scholarship, domestic block (see B19) | same | 2026-12-09 | Recorded |
| C3 | Full payment | BBA and BCA | "Enjoy a 10% scholarship on your full course fee with a single payment." Today this sits **inside the "International ... Program Fee Structure" card** on both pages | same | 2026-12-09 | **DIFFERS** from the 2 Dec sheet, which listed it as a general discount |
| C4 | One year in advance | BBA and BCA | "Get a 5%scholarship when you pay your 1 year fee in Advance." Also inside the International card | same | 2026-12-09 | **DIFFERS** (as C3) |
| C5 | Whether discounts stack | BBA and BCA | Not stated | n/a | 2026-12-09 | NOT FOUND |
| C6 | SC/ST/PwD waivers | BBA and BCA | CIQA says fee waivers follow central or state government orders; no Shoolini amounts | CIQA Report OL 2025-26 Part VIII | 2026-12-09 | NOT FOUND (amounts) |

## D. EMI and financing

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| D1 | EMI exists, no interest | "No-Interest EMI and loan options are applicable for all payment options: semester/annual/full fees" (domestic block, BBA and BCA) | bba.php; bca.php | 2026-12-09 | Recorded |
| D2 | Lender / NBFC | Not named | n/a | 2026-12-09 | NOT FOUND |
| D3 | Processing fee | Not stated | n/a | 2026-12-09 | NOT FOUND |
| D4 | Tenure, EMI amount | Not stated | n/a | 2026-12-09 | NOT FOUND |
| D5 | Real financing cost | Not stated | n/a | 2026-12-09 | NOT FOUND |
| D6 | Annual payment option | The EMI line names "semester/annual/full fees", but the fee cards print only per-semester schedules | bba.php; bca.php | 2026-12-09 | Annual amount NOT FOUND |

## E. Refunds and other charges

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| E1 | Shoolini's own refund policy document | refund_policy.php exists but is robots-disallowed and unlinked from pages read; not fetched. Terms: refunds "processed as per the refund policy communicated at the time of admission." | https://shoolini.online/terms-and-conditions.php | 2026-12-09 | NOT FOUND (published percentages) |
| E2 | Refund policy Shoolini links | Footer link "UGC Refund Policy" opens the UGC Fee Refund Policy 2023-24: 100% if withdrawn 15+ days before the notified last date; 90% under 15 days before; 80% up to 15 days after; 50% 16-30 days after; 0% after 30 days | https://www.ugc.gov.in/pdfnews/6994492_Fee-refund-polict_0001.pdf | 2026-12-09 | Recorded (UGC document, linked by Shoolini) |
| E3 | Refund form | "Shoolini Refund Form" (Google Form) on the SCDOE page | https://shooliniuniversity.com/centre-online-distance-education | 2026-12-09 | Recorded |
| E4 | PAP-specific refund | See B11 and B12 | PAP policy | 2026-12-09 | Recorded |
| E5 | Exam fee | Not stated | n/a | 2026-12-09 | NOT FOUND |
| E6 | Reappear / back-paper fee | Not stated (reappear exams exist, see F6) | n/a | 2026-12-09 | NOT FOUND |
| E7 | Degree / convocation fee | Not stated | n/a | 2026-12-09 | NOT FOUND |
| E8 | Migration, transcript fees | Not stated | n/a | 2026-12-09 | NOT FOUND |
| E9 | Re-registration | Calendar: "Last Date for Payment of Fee for Next Semester August 31, 2026"; no re-registration charge stated | Academic_calendar_OL_and_Online_2026.pdf | 2026-12-09 | Charge NOT FOUND |
| E10 | "Includes all deliverables" | Programme Wise Information 2025 says the BBA fee "includes all deliverables" | Programme Wise Information 2025 PDF | 2026-12-09 | Recorded (BBA only; no BCA section) |

## F. Exams

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| F1 | Exam mode for Online (OL) programmes | CIQA OL 2025-26 answers the UGC exam-centre rows with "All Online exams are conducted via remote proctoring." OL calendar: "End-Term Online Proctored Exams via LMS" | CIQA Report OL 2025-26 Part IV; Academic_calendar_OL_and_Online_2026.pdf | 2026-12-09 | Recorded. **New evidence for Q29** (see Proposed non-fee fixes) |
| F2 | What the methodology allows | Methodology PDF: AI proctoring for exams "online/physically invigilated within the territory of the campus". Policy Document, OL section: "technology-enabled online tests or through proctored examinations" | Online_Proctored_exam_methodology.pdf; Policy_Document_for_Proctored_Examination.pdf | 2026-12-09 | Recorded (both documents are 2022) |
| F3 | Proctoring steps | Face verification at login; ID (Aadhaar, PAN or university card) shown to the webcam; webcam share; entire-screen share; warning if the cursor leaves the screen; invigilator can message "Stop cheating" | Online_Proctored_exam_methodology.pdf | 2026-12-09 | Recorded |
| F4 | Exam window | February 2026 session: "June 1 to July 20, 2026"; results July 30, 2026 | Academic_calendar_OL_and_Online_2026.pdf | 2026-12-09 | Recorded |
| F5 | Graded assessments | "Assessment 1: April 2, 2026"; "Assessment 2: May 2, 2026" | same | 2026-12-09 | Recorded |
| F6 | Reappear exams | "Reappear Examinations May 15, 2026 - May 31, 2026" | same | 2026-12-09 | Recorded (fee NOT FOUND) |
| F7 | Choose exam date and time slot | Not stated anywhere read | n/a | 2026-12-09 | NOT FOUND |
| F8 | Booking window, rescheduling | Not stated | n/a | 2026-12-09 | NOT FOUND |
| F9 | Internal vs term-end weightage | Every BBA and BCA course: "Internal assessment 30%", "End Term Exam 70%". Evaluation policy: formative "Maximum 30%", summative "Minimum 70%" | Syllabus_2025.pdf; Policy_Document_for_Proctored_Examination.pdf; CIQA OL 2025-26 | 2026-12-09 | Recorded |
| F10 | Internal assessment tools | BCA courses: "12 participative lectures", "2 Assignments", "2 Quizzes" (47, 36 and 36 occurrences in the BCA section). BBA courses list synchronous lectures, LMS videos, assignments, quizzes, project work | Syllabus_2025.pdf | 2026-12-09 | Recorded |
| F11 | Exam pattern (question types) | The methodology's student steps end with "Attempt Quiz"; no paper pattern published | Online_Proctored_exam_methodology.pdf | 2026-12-09 | Pattern NOT FOUND |
| F12 | Eligibility to sit exams | CIQA: live lectures, webinars, internal exams, papers, quizzes and activities "make up the 75% of engagement" required | CIQA Report OL 2025-26 Part IV | 2026-12-09 | Recorded |

## G. Learning

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| G1 | Live classes | FAQ: "You can communicate during live sessions and through the LMS discussion forum/chat." Calendar: "Live Sessions / Master classes March 1, 2026 onwards (Update on LMS)" | bba.php; bca.php FAQ; OL calendar 2026 | 2026-12-09 | Recorded. **Frequency and timing NOT FOUND** (BCA syllabus "12 participative lectures" per course is the only count) |
| G2 | Recordings of degree classes | Syllabus: "Asynchronous videos/ Lectures on LMS". No replay of live sessions stated | Syllabus_2025.pdf | 2026-12-09 | Replay of live classes NOT FOUND |
| G3 | Faculty access, doubts | FAQ: live sessions plus LMS discussion forum and chat | bba.php; bca.php; FAQ PDFs | 2026-12-09 | Recorded |
| G4 | Study material | "complete and personalised Self-Learning Material via the Learning Management System (LMS)" | bba.php; bca.php | 2026-12-09 | Recorded |
| G5 | Orientation | "Orientation and Induction Programs (Weekends only)" Feb 1 to Mar 15, 2026 | OL calendar 2026 | 2026-12-09 | Recorded |
| G6 | Attendance / engagement | CIQA: 75% engagement; LMS analytics ensure "at least for two hours every fortnight". Terms: degrees need attendance, assessments and exams | CIQA OL 2025-26 s.6.2; terms-and-conditions.php | 2026-12-09 | Recorded |
| G7 | Masterclasses | "Learn from the CEO's, CXO's and senior business leaders" (McKinsey, HSBC, Citi, IIMs, Stanford named) | bba.php; bca.php | 2026-12-09 | Recorded (Shoolini's marketing claim) |
| G8 | LMS | "Best Online Learning Platform (LMS)" | bba.php; bca.php | 2026-12-09 | Recorded |
| G9 | Batch size | Not stated | n/a | 2026-12-09 | NOT FOUND |
| G10 | Campus immersion for BBA or BCA | Not stated on either page (only MBA Premium has one, per the 18 Nov sheet). CIQA links a general "Campus Immersion" item with no programme named | bba.php; bca.php; CIQA OL 2025-26 | 2026-12-09 | NOT FOUND |
| G11 | Assignments / projects | BCA: Minor Project (Sem 5), Major Project (Sem 6). BBA: no project course in the page list | bca.php; bba.php | 2026-12-09 | Recorded |
| G12 | Internship | BBA: "internship placement in your subject areas in your 3rd year" (hero). No internship course in the BBA syllabus. BCA: nothing printed | bba.php; bca.php; Syllabus_2025.pdf | 2026-12-09 | BBA: Shoolini's claim recorded. BCA: NOT FOUND |

## H. Value-added programmes (identical on bba.php, bca.php and home)

Header on all three pages: "A UGC recognised online degree + Any one free value add-ons". Status: Recorded for every row, accessed 2026-12-09.

| # | Programme | What Shoolini says | Free / optional / paid |
|---|---|---|---|
| H1 | Career Tigers Premium Access | "AI-Based Interview + Prep", "Mock Interviews", "Certifications", "Job Matching"; a second card lists AI-based prep, communication skills and industry mentorship. Home: "Benefits Upto ₹50,000+ | 2 Years Access" | Labelled "100% Free"; one of the "Any one" choices. Home also shows it as "EXCLUSIVE BONUS FREE". Whether it comes on top of the one choice is not stated. The ₹50,000+ value is Shoolini's marketing figure, not a fee |
| H2 | Global Gateway | "Study Abroad Pathways", "Global University Access", "Admission Process Support" | "100% Free"; one of the choices |
| H3 | Govt test prep | "Choose one of these: Banking SSC Railways"; "Mock tests, books, doubt session" | One of the choices |
| H4 | UPSC CSE (GS) | "Choose one of these: UPSC CSE ... State PCS"; "Recorded classes, test series" | One of the choices |
| H5 | Upskilling courses | "Choose one of these: Data Science Python Full Stack Dev"; "Self-Paced Courses, Certifcation" | One of the choices. Shoolini does not call these "premium" |
| H6 | Extra cost | Home FAQ: "No, these programs are included in the course fees" | Included |
| H7 | When to choose | Home FAQ: choose the competitive-exam course "in the first semester" | Recorded |

## I. Placement and hiring partners

| # | Item | Prog | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|---|
| I1 | Placement data for ONLINE BBA | BBA | None published (no placed count, rate or salary) | bba.php; CIQA OL 2025-26 | 2026-12-09 | NOT FOUND |
| I2 | Placement data for ONLINE BCA | BCA | None published | bca.php; CIQA OL 2025-26 | 2026-12-09 | NOT FOUND |
| I3 | Partner claim | BBA | "250+ Top BBA. Hiring Partners" | bba.php | 2026-12-09 | Recorded (Shoolini's claim) |
| I3 | Partner claim | BCA | "250+ Top BCA. Hiring Partners" | bca.php | 2026-12-09 | Recorded |
| I4 | Partner logos | BBA and BCA (same 16 on both) | Accenture, Deloitte, Ericsson, ICICI Bank, KPMG, Nestlé, Mercer, Adani, Grant Thornton, L'Oréal, Piramal, Hindustan Unilever, Aditya Birla Group, Bank of America, Genpact, American Express. Names read from logo images and file names; bba.php alt text is "Hiring Partners-online bba", bca.php has none | bba.php; bca.php | 2026-12-09 | Recorded as Shoolini's "partners", **not alumni employers**. L&T is not among them |
| I5 | Home-page placement line | all | "SHOOLINI GRADUATES ARE PLACED IN INDIA'S TOP COMPANIES" (not specific to online) | https://shoolini.online/ | 2026-12-09 | Not online evidence; do not use |

## J. Syllabus (verbatim course titles as printed on the programme pages; spellings are Shoolini's)

**BBA, bba.php "Course Of Study"** (accessed 2026-12-09)
- Semester 1: Functional English-1; Principles of Management; Entrereneurship; Creativity Decoded; Linguistics; Digital and Technological Solutions
- Semester 2: Marketing Management; Functional English-2; Human Resource Management; Consumer Behavior; Saying it with Presentations; Fundamentals of Direct Selling
- Semester 3: Acing the Interviews through AI; Financial Accounting; Marketing Research; Principles of Economics; Crititical Thinking and Problem Solving; New Media; Basics of Being a Networker: Soft Skills (Elective)
- Semester 4: Business Statistics; Business Law; Financial Management; Organisational Behaviour; Advertising and Public Relations; Effective Negotiation and Conflict Management; Ethics and Compliances in Direct Selling (Elective)
- Semester 5: Taxation; Sales Management; Cost Accounting; subject areas Elective; Basics of Micro Finance; Banking Types and Services; Critical Success Factors (Elective)
- Semester 6: Insurance Products and Purpose; subject areas Elective I; subject areas Elective II; subject areas Elective III
- Subject areas (bba.php): Marketing Management; Human Resource Management; Financial Management; Digital Marketing; Direct Selling; Computer Science. Home page wording: "Marketing, Finance, HR, Digital Marketing, Computer Science, Direct Selling".
- Syllabus_2025.pdf (batch "April (2025 - 2028)") agrees on the core courses and marks open electives per semester (Sem 1 Digital and Technological Solutions or Linguistics; Sem 2 Saying it with presentations or Journalism in India: Historical Perspective; Sem 6 Research Methodology). Subject-area courses: Financial Management (Corporate Accounting; International Business, Indirect Taxes, Introduction to Financial Markets); HRM (Industrial Relations and Labor law; Effective Negotiation and Conflict Management, Training and development, International Business); Digital Marketing (Digital Marketing for practitioners; CRM, International Business, Social Media Marketing); Computer Sciences (Data Base Management System; AI for Business, Software Project Management, Data Communication & Computer Networks); Marketing Management (Service Marketing; International Business, Supply Chain Management, CRM); Direct Selling (Critical Success Factors; Tools and Techniques for a Successful Direct Seller, Direct Selling: Digital & Brand Strategy, Mastering Direct Sales: Case Based Learning).
- Project: none listed. Internship: hero claim only (G12).

**BCA, bca.php "Course Of Study"** (accessed 2026-12-09)
- Semester 1: Functional English - 1; Problem Solving with Programming; Mathematics; Creativity Decoded; Open Elective (Fundamentals of Journalism or Prnciples of Management)
- Semester 2: Entrepreneurship; Functional English - 2; Data Structure with C; Web Technology; Saying it with Presentations
- Semester 3: Acing Interviews with AI; Operating System; Object-Oriented Programming with C++; Software Engineering; Critical Thinkng and Problem Solving; New Media
- Semester 4: Database Management System; Python Programming; Digital Marketing; Organizational Behavior; Advertising; Effective Negotiations
- Semester 5: Java Programming; subject areas Elective - 1; Introduction to Cloud Computing; Minor Project; Emotional Intelligence; Public Relations
- Semester 6: Major Project; Project Management; subject areas Elective - II; subject areas Elective - III; Corporate Communication; Stock Market and Investment
- Subject areas (bca.php list): Artificial Intelligence and Machine Learning; Cyber Security; Full-Stack Development; Data Science. The intro paragraph on the same page names only three (AI and ML, Cyber Security, Data Science). Home: "Artificial Intelligence and Machine Learning, Cyber Security and Data Science".
- Syllabus_2025.pdf subject-elective courses: AI and ML (Artificial Intelligence; Machine Learning, Deep Learning); Cyber Security (Introduction to Cyber Security; Biometric Security, Ethical Hacking); Data Science (Data Handling and Visualization; Information Security and Privacy, Computing for Data Science); Full Stack Development (Mongo DB; PHP Programming, Development with Node and React JS). The PDF's Sem 1 open electives are Linguistics or Principles of Management, and Sem 4 has "Digital Marketing for Practitioners": small differences from the page.
- Projects: Minor Project Sem 5; Major Project Sem 6. Internship: not printed.

## K. BCA maths and the route to an MCA

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| K1 | Class 12 maths needed for BCA | No | bca.php | 2026-12-09 | MATCH (A15) |
| K2 | Maths inside the BCA | Sem 1 course "Mathematics" (4 credits): matrices and determinants, differentiation, integral calculus, complex numbers | Syllabus_2025.pdf | 2026-12-09 | Recorded |
| K3 | Bridge or foundation maths course in the BCA | Not offered as a separate course | bca.php; Syllabus_2025.pdf | 2026-12-09 | NOT FOUND |
| K4 | Shoolini's online MCA eligibility | "Bachelor's degree with any descipline with minimum of 50% marks." Students without maths at +2 or UG: "a compulsory bridge course will be required as per university norms." | https://shoolini.online/mca.php | 2026-12-09 | Recorded |
| K5 | MCA eligibility in the regulatory disclosure | "Graduation degree in Science, Technology, Engineering, Computer Science, or any other related discipline." No percentage, no bridge note | Programme Wise Information 2025 PDF | 2026-12-09 | DIFFERS from mca.php (no 50%, no bridge) |
| K6 | AICTE Approval Process Handbook rule on MCA after a BCA without maths | aicte-india.org refused connections today | https://www.aicte-india.org/ | 2026-12-09 | NOT FOUND (unreachable). Do not state the AICTE rule from memory |
| K7 | What a non-maths BCA graduate faces at Shoolini MCA | Shoolini's mca.php says a bridge course applies to those without maths at "+2 or undergraduate level". Whether Shoolini's Sem 1 BCA "Mathematics" course counts as UG-level maths is not stated | mca.php; Syllabus_2025.pdf | 2026-12-09 | NOT FOUND (whether the bridge course applies to a Shoolini BCA graduate) |

## L. Accreditation and rankings

| # | Item | Official value | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| L1 | UGC-DEB 2026-27, BBA, Online | Sr No **12374**: 2026-27, Session "July", Mode "Online(OL)", Shoolini University of Biotechnology and Management Sciences, Private University, Himachal Pradesh, BACHELOR OF BUSINESS ADMINISTRATION, UG | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-09 | MATCH (entitled, Online mode) |
| L2 | UGC-DEB 2026-27, BCA, Online | Sr No **12373**: 2026-27, "July", "Online(OL)", BACHELOR OF COMPUTER APPLICATIONS | same | 2026-12-09 | MATCH |
| L3 | Other BBA rows | 202 (2025-26 OL); 881 (2025-26 ODL); 12987 (2026-27 July ODL); 10860 (2024-25 Online Entitled); 3332, 3963 (2022-23, 2023-24 Online Entitled); 1103, 4235 (ODL Recognised) | same | 2026-12-09 | Recorded. BBA also has an ODL (distance) row for 2026-27; the review must say "online" mode explicitly |
| L4 | Other BCA rows | 2212 (2025-26 OL); 3964 (2024-25 Online Entitled); 4234 (2023-24 Online Entitled). No BCA ODL row | same | 2026-12-09 | Recorded |
| L5 | January 2027 intake vs "July" session | DEB rows say July only; pages advertise January 2027 | as above | 2026-12-09 | Same as Q27 (open). No new question |
| L6 | NAAC | Universities sheet row 125: SHOOLINI UNIVERSITY OF BIOTECHNOLOGY AND MANAGEMENT SCIENCES, AISHE U-0190, cycle 2, CGPA 3.3, grade A+, declared 21-11-2024 | NAAC xlsx as on 14-08-2025 (URL above) | 2026-12-09 | MATCH (A+, 3.30, 21-11-2024). NAAC prints no end date |
| L7 | NAAC, Supabase (read-only) | Slug shoolini-university-of-biotechnology-and-management-sciences-online (via scripts/lib/supabase-uni-map.mjs:29): NAAC grade A+, score 3.3, valid_till 2031-11-21. Two NIRF rows with null grade and score | Supabase `universities` and `accreditations` tables, read-only select | 2026-12-09 | MATCH on grade and CGPA. valid_till is derived (declaration + 7 years), not a NAAC date |
| L8 | NIRF 2025 University #69 | nirfindia.org returned HTTP 403 today | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-12-09 | NOT FOUND today (blocked). The 18 Nov sheet read University 69 (IR-O-U-0190), Overall 101-150 band and Pharmacy 44 |
| L9 | Shoolini's own ranking claims on bba.php and bca.php | "Ranked No.1 Private University in India by both QS and THE World University Rankings in 2023-24"; badges "India's No 1 Pvt. University", "#2 IN INDIA"; footer "Global Top 200 University, Times Higher Education Impact Rankings 2022". BCA intro adds "16th in India (Research) according to SCIMAGO" | bba.php; bca.php | 2026-12-09 | Recorded as Shoolini's claims (Q30 family; QS, THE and SCImago are not approved sources) |

## M. Other official fee figures that conflict with the live pages (fees: note only)

| # | Document | Figure as printed | Source URL | Accessed | Status |
|---|---|---|---|---|---|
| M1 | Programme Wise Information 2025 | BBA: "Amount in INR 39000 per annum includes all deliverables." No BCA entry | Programme Wise Information 2025 PDF | 2026-12-09 | DIFFERS from bba.php (₹96,000 / ₹1,15,000 programme fees). Not multiplied out here |
| M2 | CIQA Report OL 2025-26, s.1.8 | "Fee (Rs.)" column: BBA 75000 and BCA 75000 for the July-August 2025 session; BBA 90000 and BCA 90000 for the Jan-Feb 2026 session. The column does not say per year or total | CIQA Report OL 2025-26 PDF | 2026-12-09 | DIFFERS from the live pages; basis unclear |
| M3 | CIQA enrolment (same table) | BBA 981 (Jul-Aug 2025) and 514 (Jan-Feb 2026); BCA 1324 and 616 | same | 2026-12-09 | Recorded (context only) |

---

## Repo cross-check (read-only, worktree edify-shoolini at origin/main 0ec104d3)

Files read: `lib/data.ts` record `shoolini-university-online` (`:1529` to `:1701`), `data/university-profiles/shoolini-university-online.json`, `data/bca-guides/shoolini-university-online.json`, `lib/blog.ts`, `lib/coupons.ts`, `lib/exam-mode.ts`, `lib/data-slim.ts`, `data/fees-hub-data.json`, `data/per-semester-fees.json`, `data/blog-fee-allowlist.json`, `lib/data/syllabus-manifest.json`, `lib/internal-links.ts`. There is no `lib/data/page-content/` file for Shoolini BBA or BCA, and `syllabus-manifest.json` holds only `mba` and `mca` for Shoolini.

**Notation sweep** (`lib`, `data`, `app`, `components`, `content`, `public/llms.txt`; forms ₹/Rs/INR, Indian and western grouping, K, L and lakh), for 96,000, 1,15,000, 1,35,000, 97,750, 17,250, 16,000 and 16,292. Hits that name Shoolini within ±250 characters, or sit inside the Shoolini record:
- `lib/data.ts:1602` '₹96,000' (BBA fees). It sits inside the Shoolini record but more than 250 characters from the name, so the ±250 test alone classes it "not near".
- `lib/blog.ts:2969` 'Rs 96,000' (post `online-bba-fees-india-2026-compared`, table row "Shoolini University").
- `lib/blog.ts:8439, 8545, 21211, 21232, 29529` 'Rs 16,000' / '₹16,000': all are IGNOU's per-semester fee in rows that also name Shoolini. **Not Shoolini fees.**
- 97,750, 17,250 and 16,292: **zero hits** anywhere.
- 1,15,000 and 1,35,000 hits belong to Amity, Sharda, JAIN, Chandigarh or are unrelated. **None is Shoolini's.**
- Other Shoolini BBA/BCA fee text that the figure sweep cannot catch: `lib/data.ts:1612` '₹90K – ₹110K' (BCA), `lib/blog.ts:44686` and `:44768` '₹90K-₹1.10L' (post `best-online-bca-colleges-india-2026`).

### For Rishi (fees, note only; no change proposed)

| # | Where | Site now | Official (2026-12-09) | Note |
|---|---|---|---|---|
| R1 | `lib/data.ts:1602` BBA `fees` | '₹96,000' | Standard ₹96,000 (₹16,000 x 6); PAP ₹1,15,000 (₹97,750 before placement + ₹17,250 after); regular ₹1,35,000; application ₹500 non-refundable | MATCH for the Standard offer. The PAP offer is not shown anywhere for BBA |
| R2 | `lib/data.ts:1612` BCA `fees` | '₹90K – ₹110K' | Same as BBA: ₹96,000 Standard, ₹1,15,000 PAP | DIFFERS (neither end is a published figure) |
| R3 | `lib/data.ts:1562-1563` feeMin/feeMax; no `programFees` or `feePlans` for bba/bca | 130000 / 158000 (MBA) | BBA and BCA ₹96,000 to ₹1,15,000 | The record has no programme-level BBA/BCA fee structure; hubs fall back to the `fees` string |
| R4 | `lib/data.ts:1570` comment | "the Pay-After-Placement line ... is an MBA offer" | The PAP policy covers "MBA , BBA and BCA"; bba.php and bca.php print their own PAP offers | Comment out of date. Any BBA/BCA PAP block (e.g. `highlights.byProgram.bba/bca`) carries fee figures, so it is Rishi's call |
| R5 | `lib/blog.ts:2969` (online-bba-fees-india-2026-compared) | 'Rs 96,000' | ₹96,000 Standard | MATCH |
| R6 | `lib/blog.ts:44686`, `:44768` (best-online-bca-colleges-india-2026) | '₹90K-₹1.10L' | ₹96,000 Standard; ₹1,15,000 PAP | DIFFERS |
| R7 | `lib/blog.ts:44770` | "The fee range depends on the specialisation chosen." | One BCA fee for all subject areas | DIFFERS (fee claim) |
| R8 | `lib/coupons.ts:271-280` | Coupon 'SHO2026-5K', discount 10, program 'All' | No coupon on any Shoolini page read. Shoolini's own discounts are scholarships (C1 to C4) | Not from Shoolini; note only |
| R9 | Shoolini's own disclosures | n/a | Programme Wise Information 2025 BBA "INR 39000 per annum"; CIQA OL 2025-26 fee column 75000 / 90000 for BBA and BCA | These conflict with the live pages. Use the live page figures; flag the conflict if the review mentions the disclosures |

### Proposed non-fee fixes (exact official values)

| # | Where | Site now | Proposed (official value) | Source |
|---|---|---|---|---|
| N1 | `lib/data.ts:1601` BBA `specs` | 'Marketing', 'Finance', 'Human Resource Management', 'Retail Management', 'Entrepreneurship' | Marketing Management; Human Resource Management; Financial Management; Digital Marketing; Direct Selling; Computer Science. Retail Management and Entrepreneurship are not BBA subject areas (Entrepreneurship is a Sem 1 core course) | bba.php; Syllabus_2025.pdf |
| N2 | `lib/data.ts:1611` BCA `specs` | 'Data Science', 'Artificial Intelligence', 'Full Stack Development' | Artificial Intelligence and Machine Learning; Cyber Security; Full-Stack Development; Data Science (Cyber Security is missing) | bca.php |
| N3 | `lib/data.ts:1606` BBA and `:1616` BCA `topCompanies` | Accenture, Deloitte, Ericsson, ICICI Bank, KPMG, L&T, Mercer, Adani Group, Grant Thornton, L'Oreal | Shoolini shows these as "Hiring Partners" logos, not alumni employers. L&T is not on either page. Follow the 2 Dec decision (drop the line), or label it "Shoolini lists as hiring partners" with the 16 names in I4 | bba.php; bca.php |
| N4 | `lib/data.ts:1617` BCA `internshipType` | 'Industry project and virtual internship' | "Minor Project (Semester 5) and Major Project (Semester 6)". No internship is printed | bca.php |
| N5 | `lib/data.ts:1607` BBA `internshipType` | 'Industry project and virtual internship' | Shoolini says it enables "an internship placement in your subject areas in your 3rd year". No project course and no "virtual" in the BBA list | bba.php |
| N6 | Q29 / `lib/exam-mode.ts:114`; `data/bca-guides/shoolini-university-online.json` examMode and exam FAQ | Exam lines suppressed for Shoolini; the guide says the rules "also allow invigilated exams on campus" | New evidence for **Online (OL)** programmes: CIQA OL 2025-26 "All Online exams are conducted via remote proctoring"; OL calendar "End-Term Online Proctored Exams via LMS" (June 1 to July 20, 2026); Policy Document OL section: "technology-enabled online tests or through proctored examinations". Proposal: Q29 can be resolved as "online, remotely proctored via the LMS" for OL BBA, BCA and MBA. The 2022 methodology still mentions on-campus invigilation, so keep the source links | CIQA OL 2025-26; OL calendar 2026; Policy_Document_for_Proctored_Examination.pdf |
| N7 | `lib/blog.ts:44686` and `:44770` | "5 specialisations"; "five specialisation options" | Four subject areas | bca.php |
| N8 | `lib/blog.ts:44819` | Shoolini listed under a "Cloud Computing" specialisation | Not a BCA subject area. "Introduction to Cloud Computing" is a Sem 5 core course | bca.php |
| N9 | `lib/blog.ts:44772` | "from a QS-ranked university" | Shoolini claims only "No.1 Private University ... QS and THE ... 2023-24" | bca.php (Q30 family; no change until Q30 is answered) |
| N10 | `lib/data.ts:1684` valueAdds | 'Premium upskilling courses' | "Get Access to Upskilling Courses" (Data Science, Python, Full Stack Dev; self-paced). Shoolini uses "Premium" only for Career Tigers | bba.php; bca.php; home |
| N11 | `lib/data.ts:1673-1674` usps | 'Mentorship from top 1% industry leaders' / "Shoolini pairs online learners with senior practitioners" | Pages say "Mentored by the Top 1%" and offer masterclasses; no one-to-one pairing is stated. Suggest "Masterclasses with industry leaders, as Shoolini describes them" | bba.php; bca.php |
| N12 | `data/university-profiles/shoolini-university-online.json:291` BBA eligibility | '10+2 in any discipline with 40% marks' | Add "(60% for international students)" to match the BCA entry | bba.php |
| N13 | `lib/data.ts:1566` top-level eligibility | 'Graduation with 50% marks from recognized university' (MBA rule) | Must never print on BBA/BCA pages; BBA and BCA need "10+2 in any discipline with 40% marks" | bba.php; bca.php |
| N14 | `lib/data.ts:1561` psuEligible | true | No official page read states PSU eligibility | none (NOT FOUND) |
| N15 | `lib/data.ts:1558`, `:1648-1658`, `:1699` | 'QS Ranked' chip; QS 2027 #452 and THE 2026 lines; 'NIRF #69 (University 2025)' | QS/THE: Q30 open, no change. NIRF: not re-verified today (403); the 18 Nov reading was University 69 | as L8, L9 |

### Matches (no action)
- Profile JSON BBA and BCA: duration "3 Years, 6 semesters" MATCH; BCA eligibility with 60% international MATCH; BCA subject areas MATCH.
- BCA guide JSON: syllabus, projects, eligibility ("prints no maths requirement") and the one-free-add-on wording all MATCH today.
- NAAC A+ (lib/data.ts:1556, approvals :1558) MATCH; UGC-DEB entitlement MATCH for both programmes.

---

## What Shoolini does not publish (as of 2026-12-09, on the pages and documents listed)

1. Placement numbers, placement rate or salaries for online BBA or online BCA graduates.
2. EMI lender, interest or processing fee, tenure, monthly amount, or real financing cost.
3. An annual-payment amount (EMI line mentions "annual", fee cards show only per semester).
4. Whether scholarships and discounts stack, and the rupee base of the 15% PAP opt-out scholarship.
5. Its own refund percentages (refund_policy.php is robots-disallowed and unlinked; the footer links UGC's 2023-24 policy instead).
6. Exam fee, reappear or back-paper fee, degree or convocation fee, migration and transcript fees, re-registration charge.
7. Whether students can choose an exam date or time slot, booking windows, or rescheduling rules.
8. The exam paper pattern (question types, duration, marks).
9. Live-class frequency and timings, and whether live sessions are recorded for replay.
10. Batch size or student-to-faculty ratio for these programmes.
11. Any campus immersion for BBA or BCA.
12. An internship for BCA; the BBA internship is a marketing line with no syllabus course behind it.
13. In words, that the ₹17,250 deferred PAP fee is waived if no qualifying job comes within six months of graduation.
14. PAP attendance or academic conditions (clause 4.1 holds only a drafting note).
15. A separate bridge maths course inside the BCA, and whether a Shoolini BCA graduate needs the MCA bridge course.
16. A dated version of the PAP policy (PDF metadata only: 27-09-2024).

---

## Worked fee maths (every figure from bba.php / bca.php, accessed 2026-12-09; identical for BBA and BCA)

These checks test Shoolini's printed numbers. They are **not** new totals for publication. Publish Shoolini's printed figures only.

1. Standard offer: ₹1,35,000 − ₹39,000 = ₹96,000. Printed "₹96,000". ✔
2. Standard per semester: ₹16,000 × 6 = ₹96,000. Printed "(16,000 x 6)". ✔
3. PAP offer: ₹1,35,000 − ₹20,000 = ₹1,15,000. Printed "₹115,000". ✔
4. PAP parts: ₹97,750 + ₹17,250 = ₹1,15,000. ✔ (Shoolini prints both parts and the total.)
5. PAP per semester × 6: ₹16,292 × 6 = ₹97,752 (16,000 × 6 = 96,000; 292 × 6 = 1,752; 96,000 + 1,752 = 97,752). Shoolini prints "₹97,750 (16,292 x 6)". **The product is ₹2 more than the printed figure.** ₹97,750 ÷ 6 = ₹16,291.67, not a whole rupee. Shoolini does not say how the ₹2 is handled. Report ₹16,292 per semester and ₹97,750 before placement exactly as printed; do not invent a split.
6. PAP vs Standard, programme fee: ₹1,15,000 − ₹96,000 = ₹19,000 more under PAP.
7. PAP vs Standard, paid before placement: ₹97,750 − ₹96,000 = ₹1,750. A PAP student pays ₹1,750 more during the course than a Standard student pays in total, then ₹17,250 more if placed.
8. Per semester difference: ₹16,292 − ₹16,000 = ₹292 a semester.
9. Shoolini's "You save 15%" (PAP): ₹20,000 ÷ ₹1,35,000 = 14.81%, rounded up to 15%. "You save 29%" (Standard): ₹39,000 ÷ ₹1,35,000 = 28.89%, rounded to 29%. (Check only; percentages are not for publishing.)
10. Home page "85% upfront and remaining 15%": ₹97,750 ÷ ₹1,15,000 = 0.85 exactly; ₹17,250 ÷ ₹1,15,000 = 0.15 exactly. ✔ for the BBA/BCA figures.
11. BBA page "up-to 33.33% of your total fees after your job placement": ₹17,250 ÷ ₹1,15,000 = 15.0%; ₹17,250 ÷ ₹1,35,000 = 12.78%. **Neither is 33.33%.** The claim conflicts with Shoolini's own rupee figures.
12. International: $2,500 − $1,000 = $1,500; $2,000 − $500 = $1,500; $250 × 6 = $1,500. ✔
13. Credits: 20 × 6 = 120, which matches CIQA's "120" for both programmes. ✔
14. Repo BCA '₹90K – ₹110K': ₹90,000 and ₹1,10,000 are not ₹96,000, ₹1,15,000 or ₹1,35,000, and are not any printed per-semester multiple (16,000 × 6 = 96,000; 16,292 × 6 = 97,752). Unsupported.
15. Not computed on purpose: the rupee value of any percentage scholarship (base not stated, stacking not stated); any annual or EMI amount; anything from the "39000 per annum" or CIQA 75000/90000 figures (their basis is unclear).

---

**Questions file:** no new rows. January 2027 vs the DEB "July" rows is Q27 (open). Exam mode is Q29 (open; N6 offers new evidence to close it). QS/THE is Q30 (open). Every other item was resolved as MATCH, DIFFERS or NOT FOUND from official sources.
