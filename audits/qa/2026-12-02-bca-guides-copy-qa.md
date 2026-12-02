# BCA guides: copy QA and humanizer pass (2 Dec 2026)

**Scope:** data/bca-guides/*.json, all 45 files. Nothing else was edited, and nothing was committed.
**Method, per file:**
1. Read the guide next to its verify sheet (audits/verify/{id}-online-bca-2026-12*.md and audits/verify/bca/{id}.json, including any "Resolution (2 Dec)" table).
2. Trace every fact to a FOUND row. Remove or correct anything backed only by NOT PUBLISHED, CONFLICTING, NOT FOUND or BLOCKED rows.
3. Remove the double "as stated by the university" label from learning.text, learning items and careers.support. The component's ClaimTag already labels those sections, and overview/structure keep their own wording.
4. Humanizer pass (Skill humanizer:humanizer, invoked for batch 1 and for batches 2-3) on overview, structure.text, learning.text, fit, careers.text, spec texts and FAQ answers, keeping every fact, number and subject name.
5. A scripted sweep for em/en dashes, CLAUDE.md filler words, AI vocabulary and leftover labels, plus a count of repeated openings.

**Gate:** `npx tsx scripts/check-bca-guides.mjs`. Result: 45 files clean, and the self-test passes.
- No specSlug failures came from the engineer's spec-list changes, so no entry needed specSlug null / notOnSite true in this pass.
- The first run after the edits flagged 3 files for top/best wording ("fits best", "suits you best", "learn best"). All three were reworded:
  - chandigarh-university-online careers.text
  - hindustan-institute-technology-online careers.text
  - dayananda-sagar-university-online fit.suits[2]

## Corrections that changed a fact
| File | Field | Before | After | Sheet row |
|---|---|---|---|---|
| assam-don-bosco-university-online | examMode, structure Exam mode, FAQ 4 | Online with live video proctoring (read as exams from anywhere) | Proctored online exams at designated examination centres; source switched to the PPR PDF | R3 |
| amity-university-online | fit | "take every exam from home" | online exams under remote proctoring | 9 |
| gla-university-online | fit | "take exams from home" | end-semester exams online under AI proctoring | 9 |
| hindustan-institute-technology-online | fit | "sit your end-semester exams from home" | online proctored exams plus online assignments and quizzes | 10 |
| parul-university-online | fit | "take every exam from home" | "sit exams from anywhere" (FAQ PDF wording) | 9 |
| uttaranchal-university-online | fit | "take exams from home" | online proctored exams | 11 |
| vignan-university-online | fit | "sit every exam from home" | online proctored exams, twice a year | 10 |
| yenepoya-university-online | FAQ 3, fit | "so you can take them from anywhere" | online proctored exams are conducted | 12 |
| dr-babasaheb-ambedkar-open-university-online | learning.text | "mostly self-paced" | recorded lectures and downloadable SLM | 9 |
| vivekananda-global-university-online | learning.text | "mostly self-paced" | self-paced with live sessions | 8 |
| dr-br-ambedkar-university-online | structure.text | "practical work grows" (judgement) | sourced sequence of labs and projects | 6 |
| graphic-era-university-online | fit | "a mini project each year" | semesters 3, 4 and 5 | 8 |
| kl-university-online | careers.support | exam guidance and mentor connect line | deleted (career support NOT FOUND) | 11 |
| gujarat-university-online | careers.roles | Digital marketing executive | IT support executive | n/a (not an IT role) |
| srm-institute-science-technology-online | careers.text, roles | "SRMIST names the roles below"; System analyst, Software testing consultant | claim removed; roles now Data analyst, Junior software developer, Web application developer, IT support | no role row in the sheet |
| srm-institute-science-technology-online | fit | ML "from the first semester" | data science from semester 1, ML in semester 4 | 7 |
| srm-university-sikkim-online | fit | ML "from the first year" | data subjects from semester 1, ML by semester 4 | R4 |
| marwadi-university-online | fit | "no fixed class times" | own pace, lifetime access | 9 |
| shoolini-university-online | fit | open elective "outside computing" | open elective in every semester | 6 |
| mohan-babu-university-online | FAQ 1 | "from 2025-26" | "current syllabus" (same fact, clears the number warning) | R2 |
| any-subject wording | fit | "any subject mix" / "with or without maths" (ignou, dr-br-ambedkar, silver-oak, uttaranchal, swami-rama, vignan) | "no subject/percentage rule is printed" | eligibility rows |

Mangalayatan and Manipal University Jaipur keep "from home" because their sources say it. SGT keeps "from home" because its brochure says "Secure exams from home".

## Cross-file variation
- careers.text was a near-identical "A BCA prepares you..." line in most files. Each file now ties it to its own subjects or tracks, or attributes it where the university makes the claim (Silver Oak, SRHU).
- Repeated generic spec texts were replaced with each track's own course list (SGT: 5 identical texts).
- 7 skip bullets that opened "You want a named specialisation..." were reworded:
  - graphic-era, guru-ghasidas, integral, jamia-hamdard, lpu, mangalayatan, parul.
- The final sweep found no dashes, no filler words and no leftover double labels.
- Second-person fit openings ("You want to", "You would rather") still recur across the 225-odd bullets. That is the bullet format, not a template echo.

## Per-file log
## amity-university-online
- Fact: fit "take every exam from home" rewritten; sheet row 9 says online remote-proctored only, no "home". Now "online exams under remote proctoring in all six semesters".
- Fit "cloud, cyber security, data science and AI in one year" narrowed to semester 4 (syllabus S4).
- Double label: "as stated by the university" removed from 2 careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, careers text, all fit bullets and 4 FAQ answers reworded.
## amrita-vishwa-vidyapeetham-online
- Facts: all lines traced to sheet rows 3, 4, 5, 6, 7, 8, 9, 10. No fact changed.
- Double label: removed from careers.support[0] and the learning.text lead.
- Humanizer: overview reordered (streams first), structure lead, fit bullets, careers text and FAQ answers reworded; FAQ 3 drops "The university states that".
## assam-don-bosco-university-online
- FACT CHANGED (exam mode): examMode, structure "Exam mode" item and FAQ 4 said "Online, scheduled through the learning platform, with live video proctoring", which reads as exams from anywhere. Resolution row R3: the PPR 6.5(e) says semester-end exams are "conducted at designated examination centres"; the exam-standards PDF describes an online proctored examination centre. Now: "Proctored online exams at designated examination centres", source switched to the PPR (dbuniversity.ac.in/.../PPR/BCA.pdf).
- Fit suits[0] reworded; still eligibility row 4 (any stream).
- Humanizer: overview, structure lead, learning lead, fit bullets, careers text and all FAQ answers reworded.
## bharati-vidyapeeth-university-online
- Facts: traced to rows 4, 5, 6, 8, 9, 10, 12. Credits (row 7, conflicting) and exam mode (row 11, NOT FOUND) correctly absent. No fact changed.
- Double label: removed from careers.support[0] ("Placement assistance.") and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text, FAQ answers reworded.
## chandigarh-university-online
- Facts: traced to rows 4, 5, 6, 7, 8, 9, 11. Syllabus semesters 3-6 match the General-track entries inside the sheet's curriculum text. Exam mode (row 10, UNCLEAR "On-Demand") correctly absent. No fact changed.
- Double label: removed from both careers.support items and learning.items[0] ("as the university states") and the learning.text lead.
- Humanizer: overview, structure lead, all six spec texts, fit bullets, careers text and FAQ answers reworded.
## charusat-university-online
- Facts: traced to rows 3, 4, 6, 7, 8, 9, 10. Credits (row 5, conflicting 145 vs 132) correctly absent. No fact changed.
- Fit skip[1] now says the degree has single electives rather than a titled specialisation, since an Introduction to Data Science elective does exist (row 6).
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## dayananda-sagar-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9, 10. Credits (row 6, CONFLICTING 128 vs 102) correctly absent. No fact changed.
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## dr-babasaheb-ambedkar-open-university-online
- FACT CHANGED: learning.text said study is "mostly self-paced"; no sheet row says self-paced (row 9 lists recorded lectures, downloadable SLM and study-centre counselling). Now "recorded video lectures and self-learning material you download".
- Fit skip[0] said the page describes only recorded lectures; it now also names study-centre counselling (row 9) and says the page mentions no live online classes, rather than implying there are none.
- Exam mode (row 10, UNCLEAR) correctly absent; FAQ 3 keeps "does not say how the term-end exam is held".
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## dr-br-ambedkar-university-online
- FACT CHANGED: structure.text said "practical work grows from semester 4 onward", an unsourced judgement. Now states the sourced sequence (labs in semesters 1-4; mini project, internship, major project in 4-6; row 6).
- Fit suits[0] dropped "in any subject mix" (the page names no subject rule, row 4; it only lacks a maths requirement).
- Exam mode (row 9, NOT FOUND) correctly absent.
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## galgotias-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9, 10. Fit suits[2] "second year" made exact (semester 3, syllabus). No fact changed.
- Double label: removed from careers.support[0] and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## gla-university-online
- FACT CHANGED: fit suits "You prefer to take exams from home" removed; the FAQ (row 9) says online on an AI-proctored platform and never says from home. Now "comfortable taking end-semester exams online under AI proctoring".
- Fit suits[1] now keeps the source's "usually" for weekend live sessions (row 8).
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## graphic-era-university-online
- FACT CHANGED: fit said "a mini project each year from semester 3"; the scheme (row 8) puts Mini Projects 1-3 in semesters 3, 4 and 5, so two fall in year 2. Now "a mini project in each of semesters 3, 4 and 5".
- Exam mode (row 10, NOT FOUND) correctly absent.
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## gujarat-university-online
- Careers roles: "Digital marketing executive" removed (not a plain IT role; there is a digital marketing subject but no track), replaced by "IT support executive".
- Facts otherwise traced to rows 5, 6, 8, 9, 10, 11. Duration left out on purpose (row 4: page says 4 years but lists six semesters).
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## guru-ghasidas-vishwavidyalaya-online
- Facts: traced to rows 4, 5, 7, 8, 9, 10 and Resolution R1 (no upper age limit, July 2025 brochure). Exam mode (R2, NOT PUBLISHED) correctly absent. Fit suits[1] made exact ("internship in semester 2 and three short training projects before the final semester"). No fact changed.
- Double label: learning.items[0] "as stated in the July 2025 admission brochure" reworded to "according to" (the brochure attribution is kept because the component labels only "As stated by the university"); learning.text lead label removed.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## hindustan-institute-technology-online
- FACT CHANGED: fit suits "You want to sit your end-semester exams from home" removed; the evaluation page (row 10) says online proctored and never says from home. Now "fine with online proctored end-semester exams and online assignments and quizzes".
- Exam fee (R4, conflicting) correctly absent. Other facts traced to rows 4, 5, 6, 7, 8, R5.
- Humanizer: overview, structure lead, three spec texts, fit bullets, careers text and FAQ answers reworded.
## ignou-online
- Facts: traced to rows 1, 4, 5, 6, 7, 8, 9, 10, 11, 12. Exam mode is centre-based (row 11) and every line says so. Fit suits[0] "any subject mix" replaced by the sourced "no maths requirement is printed" (row 6). No fact changed.
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## integral-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9, 10. No fact changed.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## jain-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 10. Spec texts checked against each elective's curriculum in the sheet JSON. Exam mode (row 9, NOT PUBLISHED) correctly absent. No fact changed.
- Double label: removed from careers.support[0] and the learning.text lead; support[1] trimmed.
- Humanizer: overview, structure lead, five spec texts, fit bullets, careers text and FAQ answers reworded.
## jamia-hamdard-online
- Facts: traced to rows 4, 5, 6, 7, 8, 9, 10 and the mode-switch notice (otherClaims, prospectus p.70). No fact changed.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## kl-university-online
- LINE REMOVED: careers.support "Exam review and preparation guidance, plus faculty and mentor connect". Sheet row 11 (career support) is NOT FOUND: the page states no career or placement service; exam guidance is not career support, and mentor connect is already a learning item (row 9).
- Fit skip[0] now names its basis (semester 1 Mathematics for Computer Science, FAQ maths note).
- Exam mode (row 10, NOT FOUND) correctly absent; FAQ 3 keeps the "does not say" line.
- Double label: removed from the learning.text lead.
- Humanizer: overview, structure lead, four spec texts, eligibility, fit bullets, careers text and FAQ answers reworded.
## lovely-professional-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9, 10. Overview now says elective slots "begin in semester 3" (generic electives start in 3, DSE/SEC in 4), which the syllabus shows. No fact changed.
- Double label: removed from careers.support[0] and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## maharishi-markandeshwar-university-online
- Facts: traced to rows 4, 5, 6, 7, 8, 9, 10, 11. No fact changed.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## manav-rachna-online
- Facts: traced to rows 4, 5, 6, 7, 8, 9, 11. Exam mode (row 10, NOT FOUND) correctly absent; nothing about Honours (R13). No fact changed.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## mangalayatan-university-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9 and the DCA exit (otherClaims). "From home" kept here because the brochure says so (row 9). No fact changed.
- Double label: removed from careers.support[0] and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## manipal-university-jaipur-online
- Facts: traced to rows 3, 4, 5, 6, 7, 8, 9, 10. "From home" kept because the FAQ says so (row 9). No fact changed.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, six spec texts, fit bullets, careers text and FAQ answers reworded.
## marwadi-university-online
- Fit suits[1] "no fixed class times" removed (not in the sheet; the brochure mentions virtual classrooms, row 9). Now "set your own study pace, with lifetime access" (row 9).
- Facts otherwise traced to rows 4, 5, 6, 7, 8, 10, 11.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit bullets, careers text and FAQ answers reworded.
## mohan-babu-university-online
- Facts trace to rows 3, 6, 8, 9, 10 and R2/R3 (120 credits from the CDOE syllabus). No fact changes.
- FAQ 1: "from 2025-26" dropped to clear the number warning; the fact (one fixed list, current syllabus, R2) is unchanged.
- Double label: removed from careers.support and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and all 4 FAQ answers reworded. The careers text now ties to the course list.
## parul-university-online
- Fit suits[1] "take every exam from home" changed to "sit exams from anywhere", the FAQ PDF wording (row 9). The source does not say "home".
- Facts otherwise trace to rows 3, 4, 5, 6, 8, 9, 10.
- Double label: removed from careers.support and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## pp-savani-university-online
- Facts trace to rows 4, 5, 8. No exam mode is printed (row 9 NOT FOUND, R1). No fact changes.
- Double label: removed from the learning.text lead and from the FAQ 3 tail.
- Humanizer: overview, structure lead, fit, careers text and 3 FAQ answers reworded.
## savitribai-phule-pune-university-online
- Facts trace to R3, R4, R5, R6, R7. No exam mode is printed (R8 NOT PUBLISHED). No fact changes.
- The learning.text lead lost its "As stated by the university" (the component labels it).
- Humanizer: overview, structure lead (now also names the project semesters), fit, careers text and 4 FAQ answers reworded.
## sgt-university-online
- Facts trace to rows 6, 10, 11, 12 and the brochure specialisation note. "From home" is kept because the brochure says "Secure exams from home" (row 11).
- The 5 specialisation texts were identical boilerplate. Each now lists its own track courses from the brochure (sheet specialisations.note).
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## sharda-university-online
- Facts trace to rows 6, 7, 8, 9, 11, 13. No exam mode is printed (row 12 NOT FOUND, R1). No fact changes.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## shoolini-university-online
- Fit suits[2] "an open elective every semester outside computing" became "an open elective in every semester". The sheet (row 6) does not say what the open electives cover.
- Facts otherwise trace to rows 3, 4, 5, 7, 8, 9, 10.
- Double label: removed from careers.support and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## silver-oak-university-online
- Fit suits[0] "any subject mix" became "no percentage or subject rule is printed" (row 4). It no longer asserts a subject freedom the source does not state.
- Careers text and roles come from row 10, a university claim, so the text is attributed to Silver Oak.
- Double label: removed from the learning item.
- Humanizer: overview, structure lead, fit, careers text and 3 FAQ answers reworded.
## srm-institute-science-technology-online
- Careers: the sentence "SRMIST names the roles below" is removed, because no sheet row has a role list. "System analyst" and "Software testing consultant" are dropped (unsourced, and there is no testing subject). The roles are now Data analyst (data science specialisation), Junior software developer, Web application developer and IT support.
- Fit suits[1] said "data science and machine learning from the first semester". Machine Learning sits in semester 4 of the printed curriculum (row 7), so it now reads "data science from semester 1, machine learning in semester 4".
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, spec text, fit, careers text and 4 FAQ answers reworded.
## srm-university-sikkim-online
- Fit suits[0] said "data science and machine learning subjects from the first year". Machine Learning sits in semester 4 (R4), so it now reads "data subjects from semester 1, machine learning by semester 4".
- Facts otherwise trace to rows 4, 5, 6, 8, 9, 11 and R1-R7. No exam mode is printed (R8).
- Double label: removed from careers.support and the learning.text lead.
- Humanizer: overview, structure lead, 2 spec texts, fit, careers text and 4 FAQ answers reworded.
## swami-rama-himalayan-university-online
- Fit suits[1] "any stream, with or without maths" became "no subject, maths or percentage rule is printed" (row 6). This states only what the source says.
- Careers: the roles and MCA progression come from row 12. The text is now attributed to SRHU's BCA page and drops the generic "prepares you" line.
- The learning.text lead lost its "As stated by the university" (the component labels it).
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## symbiosis-university-online
- Facts trace to rows 5, 6, 7, 8, 9, 11, 12, 13. No fact changes.
- The learning.text lead lost its "As stated by the university" (the component labels it).
- Humanizer: overview, structure lead, fit, careers text (now tied to the testing, network and database subjects) and 4 FAQ answers reworded.
## university-of-mysore-online
- Eligibility follows R12 (the programme-section and prospectus subject rule). Exam timing only (row 11); no exam mode is printed (R1). No fact changes.
- The learning.text lead lost its "As stated by the university" (the component labels it).
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## upes-online
- Facts trace to rows 3, 4, 6, 7, 8, 10. Specialisations are not printed (row 5 CONFLICTING) and there is no exam mode (row 9 NOT PUBLISHED). No fact changes.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## uttaranchal-university-online
- Fit suits[2] "You prefer to take exams from home" became "Online proctored exams suit you better than a trip to an exam hall". The FAQ says online proctored mode only (row 11), not "from home".
- Fit suits[0] "any subject mix" became "no percentage or subject rule is printed" (row 6).
- Careers text now names the syllabus subjects (Linux Administration, Computer Networking, Web Development Using PHP), row 9.
- Double label: removed from careers.support and the learning.text lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## vignan-university-online
- Fit suits[2] "You want to sit every exam from home" became "online proctored exams, held twice a year". The source says only "Online Proctored Examinations, twice a year" (row 10).
- R14 is applied: the only named elective is Computer Science and Information Technology (R1-R4), and Data Science is not presented as a BCA track.
- Double label: removed from both careers.support items and the learning.text lead.
- Humanizer: overview, structure lead, spec text, fit, careers text and 4 FAQ answers reworded.
## vivekananda-global-university-online
- The learning.text said "mostly self-paced". The CDOE page says self-paced learning with live webinars (row 8), and "mostly" is not in the source, so it was dropped.
- Facts otherwise trace to rows 4, 5, 6, 7, 8. The 2023 guide facts stay labelled as 2023.
- Double label: removed from the learning.text lead and the FAQ 4 lead.
- Humanizer: overview, structure lead, fit, careers text and 4 FAQ answers reworded.
## vtu-online
- Facts trace to rows 3, 4, 5, 6, 7. There is no learning, exam or career section (rows 8, 9, 10 NOT FOUND). No fact changes.
- Humanizer: overview, structure lead, 2 spec texts, fit, careers text and 3 FAQ answers reworded.
## yenepoya-university-online
- FAQ 3 said "so you can take them from anywhere". The source says only that "online proctored examinations will be conducted" (row 12), so the claim is removed.
- Fit suits[2] was cut back to "Online proctored exams suit you". It no longer implies there is no centre travel.
- R8 is applied: there is still no learning section (live vs recorded conflict, row 11).
- Humanizer: overview, structure lead, 4 spec texts, fit, careers text and 4 FAQ answers reworded.
