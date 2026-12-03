# MCA guides: independent fact and copy QA (3 Dec 2026)

**Scope:** the 56 uncommitted files in data/mca-guides/. Read-only: nothing was edited and nothing was committed.
**Reviewer:** independent QA. I did not write the guides, the verify sheets or the decisions.
**Inputs:**
- the brief (scratchpad MCA-BRIEF.md);
- audits/mca-decisions-2026-12-03.md (M1 to M14);
- the writers' logs audits/qa/2026-12-03-mca-guides-copy-qa-{m00,m01-m05,m02,m03,m04}.md;
- the sheets audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json, including the _chunk-m0*.md summaries.

**Method:**
1. Ran the gate.
2. Ran a scripted trace (scratchpad qa-mca/trace.mts). For every guide it checked:
   - every source URL against the sheet text;
   - every syllabus subject against the sheet JSON curriculum for the same semester (exact, then with course codes and credit annotations stripped, then constituent by constituent for composite elective lines);
   - every spec name against the sheet list, and every specSlug against lib/data.ts through the validator's own slug helper;
   - eligibility, examMode, structure items and FAQ answers, printed next to the sheet rows and read one by one for all 56 guides.
3. Ran a word-overlap check of the learning, careers.support and spec texts against the sheets, then traced each outlier by hand.
4. Ran a sweep for fees, salaries, rankings, superlatives, dashes, filler words, AI tells and brand terms.
5. Counted repeated sentences across guides.
6. Re-fetched 9 official pages headless with WebFetch. No block was met and none was bypassed.

## Verdict: FAIL (fixable)

The gate is clean, the re-fetched pages match, and no fee, ranking or salary leaks through. Copy fixes are still needed before merge:
- two exam claims add "from home", which the sources do not print;
- one eligibility line contradicts decision M7;
- one count comes from a conflicted row;
- two comparatives go beyond what the source says;
- a set of templated sentences repeats across 4 to 35 guides.

No gate needs weakening. Every fix is a copy edit, listed in F1 to F8 with its sheet row.

| # | Item | Result |
|---|---|---|
| 1 | Gate: self-test and full run | PASS |
| 2 | Fact trace (all 56; syllabus verbatim for all 52 guides that carry one) | FAIL (F1, F2, F3) |
| 3 | Spot re-fetch, 9 pages | PASS |
| 4 | Rules: no fee/salary/rank, MCA eligibility, MCA roles, no claims beyond source | FAIL (F4, F5, F6) |
| 5 | Human-sounding, dashes, filler, brand | FAIL (F7, templating); dashes, filler, brand and paragraph length PASS |
| 6 | Consistency with the site (specSlug, planned removals) | PASS with notes (F8) |

## 1. Gate: PASS
- `npx tsx scripts/check-mca-guides.mjs --self-test`: 83 injected defects caught, 5 warnings raised, 18 controls accepted, clean fixture passes. Exit 0.
- Full run: "56 file(s) clean", exit 0.
  - One non-blocking warning: sri-siddhartha-academy-online eligibility prints 50% while lib/data.ts MCA eligibility has no percentage. The guide is right: the sheet eligibility row reads "at least 50% ... 45% for SC, ST and Category I". lib/data.ts is stale, which is a site-engineer note and not a guide defect.
  - notOnSite lists match the sheets: Amity PMI, CU Agentic AI, DSU 9, JAIN 2, MAHE 2, Sharda 3, Shoolini 1, SRM 1, St Aloysius 2 and Vignan 1.

## 2. Fact trace: FAIL (3 findings)
**Sources:** every source and sources URL in all 56 files appears verbatim in its own sheet (0 misses).

**Eligibility, examMode, structure, FAQ:** all were read next to the sheet rows.
- Conflicted or not-published eligibility is correctly absent in 6 guides: ADBU, CHARUSAT, Centurion, Jamia, KL, Mohan Babu and St Aloysius. The Mohan Babu and St Aloysius FAQs state only that no rule is printed.
- Exam mode is correctly absent wherever the sheet says NOT PUBLISHED or conflicting (M1): ADBU, BVP, CU, BAOU, DBRAU, Graphic Era, GGU, Guru Kashi, Hindustan, IGNOU, JAIN, Jaipur National, Sharda, Shoolini, Silver Oak, Sri Siddhartha, SVU, SRM, St Aloysius and Mysore.
- CSJMU prints offline exams from its PPR, and VIT prints offline centres. Both are as sourced.
- The credit conflicts in M8 (DSU, Yenepoya, Mohan Babu) are not printed, and neither is Manav Rachna's semester list.

**Syllabus verbatim:** all 52 guides that carry a syllabus were checked, which covers the required JAIN, Amity, IGNOU, DSU, MUJ and Sharda plus 46 more. GLA and VIT have no semester syllabus by sheet decision.
- VIT's 10 core course names (structure item) match the curriculum PDF list exactly.
- GLA's core areas match its sheet.
- Every subject matches the sheet curriculum after removing course codes and credit annotations, which the writers' logs disclose.
- Composite elective lines (for example "Elective II: X / Y / Z") were split, and every constituent was found in the sheet.
- Two official typos were corrected rather than copied, both disclosed in the m00 and m01 logs: Amity "Seminar (Evalutaion)" became "Seminar (Evaluation)", and Christ "Sofware Project Management [sic]" became "Software Project Management". I accept both, because the meaning is unchanged.

**F1. kurukshetra-university-online, `sections.fit.suits[1].text`.**
- Problem: "You want to sit exams from home through the LMS." Sheet row 9 says only "conducted online through the LMS platform". The 3 Dec re-fetch confirms the page never says "from home". This is the same class of error the BCA QA removed.
- Fix: "You are fine with exams and assessments held online through the LMS." (row 9).

**F2. jamia-hamdard-online, `sections.fit.suits[0].text`.**
- Problem: "You want to sit exams from home." Sheet row 9 and the JSON examMode say proctored exams "through the LMS on Qurio portal", portal open 8.30 a.m. to 8.30 p.m. Nothing says "home".
- Fix: "You are comfortable with proctored online exams through the LMS. The exam portal stays open from 8.30 a.m. to 8.30 p.m." (row 9, Prospectus p.70).

**F3. vignan-university-online, `sections.overview.text` ("The university lists two electives") and `sections.faqs[3].a`.**
- Problem: sheet row 5 reads 'Electives: "Computer Science and It", "Data Science" (FAQ also says "5 electives")'. The m04 log says the elective count was dropped as a conflict, but the overview still prints the count "two".
- Fix: drop the number. Use "The MCA page names Computer Science and IT, and Data Science as electives." FAQ 3 may keep the two names, without "the electives" implying the list is complete (row 5).

## 3. Spot re-fetch: PASS (9 pages, headless WebFetch, no block met)
| Guide | Page | Eligibility as the guide says | Structure fact |
|---|---|---|---|
| jain-university-online (major) | onlinejain.com/online-mca/computer-science-and-it | yes: any stream, 50%, 5% SC/ST, final semester | duration 2 years and weekend live classes confirmed. The semester 4 tab is not in the page text, so "Project" could not be re-seen. |
| vit-university-online (major) | programmes.vitonline.in redirects (302) to registration.vitonline.in/master_of_computer_application, the official host | yes: two routes, 50% (45% SC/ST), maths at 10+2 or graduation | FAT "conducted in centres in offline mode"; Semester IV Seminar and Project Work |
| amity-university-online (major) | amityonline.com/master-of-computer-applications-online | yes: BCA preferred; Sci/Com/Arts with maths at 10+2; bridge course; no % | Semester 4 "Major Project"; 2 years |
| ignou-online | ignou.ac.in/schools/programme/MCAOL | yes, including "WITHOUT Mathematics ... not eligible" and MCS-201/MCS-208 | 24 to 48 months |
| dayananda-sagar-university-online | dsuonline.com/online-mca/ | yes: maths preferred, bridge course, 50% (45%) | Major and Minor specialisations; "Online Examination" |
| kurukshetra-university-online | kukonline.ac.in/online-mca | yes: 50% (47.5%), no subject rule | exams "online through the LMS"; the page does not say "from home" (F1) |
| sri-venkateswara-university-online | svuonline.in/online-mca/eligibility | yes: maths at 10+2; CS or maths in all semesters; no % | 96 credits |
| desh-bhagat-university-online | dbuonline.in/program/master-of-computer-applications-2/ | yes: BCA/CS, or B.Sc/B.A/B.Com/BBA with maths and a bridge course; no % | capstone in semesters 1 to 3; semester 4 Industrial Training |
| galgotias-university-online (major) | galgotiasonline.edu.in/online-mca-programs-india.php | yes: "Graduation Pass" only | semester 4 Major Project (Specialization-Aligned); semester 1 Intro to AI and Cybersecurity Fundamentals |

**Note:** VIT's cited URL now 302-redirects to registration.vitonline.in. The content is the same. The site engineer may want the sheet to record the redirect.

## 4. Rules: FAIL (3 findings)
Results of the sweep across every visible string:
- 0 fee, EMI, salary, package, NAAC, NIRF, QS or rank hits. The only "Package" is the CCSU subject "Lab of PC Package Tools".
- 0 placement percentages and 0 employer names.
- Placement mentions are all service descriptions sourced to the sheet's careerSupport rows. BVP says its distance centre "does not provide placement", which is sourced.
- All 41 role labels are computing roles.
  - "Business analyst" appears in Hindustan and KL, and "IT consultant" in GNDU. Each traces to the university's own role list.
- Every learning and careers.support item traces to the sheet.
  - The overlap outliers are paraphrases: "24x7" became "round-the-clock", and VIT V-PROPEL "auto-validates" became "checks automatically".
  - VIT V-PROPEL is labelled "as the university describes it".

**anyDisciplineAsPrinted** is set in 10 files. Eight are correct, because the sheet has mathsRequired false and the university prints no subject rule: ADTU, Galgotias, GLS, JAIN, Kurukshetra, Marwadi, Vignan and Yenepoya.
- GGU is acceptable. Its programme page prints "any discipline", and the guide text says the page and the brochure differ.
- Parul is not acceptable (F4).

**F4. parul-university-online, `sections.eligibility` (text, plus anyDisciplineAsPrinted: true).**
- Problem: the guide prints "A bachelor's degree with at least 50% marks, or 45% for reserved categories" and sets the any-discipline flag.
- Sheet row 4 records two official statements: one with no subject rule, and one that requires "mathematics at the 10+2 or graduation level". Decision M7 names "Parul's maths rule" as a conflict where the page prints the neutral MCA line. As written, the line reads as the MBA-style rule that rule 4 forbids.
- Fix, either of:
  - delete `sections.eligibility`, so the neutral line prints (M7);
  - or keep the agreed 50% (45%) and add "Parul's documents differ on whether Mathematics at 10+2 or graduation is required, so confirm it with the university." Then remove anyDisciplineAsPrinted (GGU precedent, row 4).
- Also check FAQ 1 ("What is the minimum percentage") still reads correctly.

**F5. dr-br-ambedkar-university-online, `sections.overview.text`.**
- Problem: "Its entry rule differs from most MCAs." This compares DBRAU with other MCAs, and no source says so. It is the same class as the "one of the few" claims the writers removed elsewhere.
- Fix: "Its entry rule is broad: any graduate with 45% may apply, and ..." (row 4).

**F6. jain-university-online, `sections.specialisations[4].text`.**
- Problem: "The broadest of the six." is an editorial ranking that no sheet row supports.
- Fix: open with "It adds NoSQL databases, web technologies, computer vision and software engineering after the shared first semester." (sheet curriculum, CS-IT track).

**Observation (no change required):** christ-university-online `fit.skip[1]` ("You want to write exams on paper at a centre. CHRIST runs proctored exams through its LMS."). The sheet exam row notes the FAQ also says the ESE is "conducted in centres in online mode", and the location is not printed. The bullet stays true because the exams are not on paper, but it should not be sharpened to "from home".

## 5. Human-sounding: FAIL on templating (F7); everything else PASS
- No em or en dashes.
- No CLAUDE.md filler words and no Furthermore/Moreover/Additionally openers.
- No AI-tell vocabulary (boasts, cutting-edge, tailored, foster, crucial and similar).
- No "Edify" brand text.
- No paragraph over 4 sentences in any overview, structure, learning, careers, eligibility, FAQ answer or spec text.
- Repeated FAQ questions ("Does the X MCA have specialisations?" 13x, "Is there a project in the X MCA?" 9x) are acceptable as question phrasing.

**F7. Templated sentences repeated across 3 or more guides.** Each needs to be tied to its own guide's facts, as the BCA pass did. The facts stay as they are.
- careers.text first sentence "{Uni} lists career roles for the MCA and does not describe a placement service." Identical in 6 guides: CCSU, DBRAU, Silver Oak, Sri Siddhartha, SVU and Yenepoya. A variant ("describes no placement service" or "does not describe a career or placement service") appears in 14 files.
- careers.text "The roles below fit/match/follow ..." appears in 35 of 56 guides.
- fit.skip "You want a named specialisation on your degree." is identical in 6 guides: CSJMU, Galgotias, Jaipur National, Jamia, Kurukshetra and MMU. "You want a named specialisation." is in 3 more: Marwadi, SVU and SRHU. Specialisation-led skip bullets appear in 20 files.
- fit.skip "You would rather sit exams at a centre." appears in 4 guides (MMU, MUJ, Marwadi, SGT). "You would rather take exams at a centre." appears in 3 (Uttaranchal, Vignan, VGU). Exam-centre skip bullets appear in 18 files.
- fit.suits "Your degree is not in computing." appears in 4 guides: GLA, Marwadi, NIU and SGT.
- Suggested pattern: lead with the guide's own fact, for example "Jaipur National lists no specialisation for this MCA, only generic and discipline electives." That removes the echo and keeps the sheet basis.

## 6. Consistency with the site: PASS with notes (F8)
- Every non-null specSlug in the 56 files exists in lib/data.ts programDetails.MCA.specs. This was checked with the validator's libSpecSlug against the current lib, and the trace found 0 misses.
- Manav Rachna, MUJ and Parul carry no specSlug and resolve by name. All of them resolve.
- Label expansions:
  - ADTU and MAHE print "Artificial Intelligence and Machine Learning", and MUJ prints "Artificial Intelligence & Machine Learning", where the sheets say "AI/ML" or "AI & ML".
  - Each expands an abbreviation, keeps the slug, and the FAQ keeps the short form. I accept these.
- The planned removals in the chunk summaries are not yet applied in this worktree's lib/data.ts. For example, VIT still lists 9 MCA specs, JAIN 8, MAHE still lists Data Science and GLA still lists 4.
- Checked against those plans, no guide links a slug that a planned removal will retire. That covers:
  - DSU's 7 slugs;
  - GLA's data-science-ai, cybersecurity and cloud-computing;
  - JAIN's IoT, Full Stack and Blockchain;
  - LPU's cloud-computing;
  - MAHE's data-science;
  - Marwadi's software-engineering and web-and-mobile;
  - Shoolini's cybersecurity;
  - Vignan's AIML;
  - VIT's 8 slugs;
  - IGNOU's software-development and it-management.

**F8. Two pending lib changes will touch guides. Both are notes for the site engineer, not defects today.**
- (a) jain-university-online `sections.specialisations[1..3].specSlug` (cybersecurity, data-science, cloud-computing).
  - _chunk-m02.md says to "map 'Cybersecurity', 'Data Science', 'Cloud Computing' to Cyber Security and AI / Data Science and AI / Cloud and DevOps only through redirects".
  - If that retires or renames those slugs rather than relabelling them (M4: "A label-only rename keeps the URL"), the gate will block the JAIN guide. Each specSlug must then follow the new slug, or become null with notOnSite.
  - JAIN General: the guide correctly omits a General track, and lib keeps General under M4.
- (b) manipal-academy-higher-education-online `sections.specialisations[1]` (Cloud Computing) and `[3]` (Full Stack Development) are notOnSite with a null slug. _chunk-m03.md adds both to programDetails.MCA.specs. Once that lands:
  - the validator will warn "flagged notOnSite but lib/data.ts lists it";
  - set notOnSite false and add the specSlug values.

**Observation (M6):** sri-siddhartha-academy-online is gated as mode-unverified, because the register has no MCA row in any year. The guide's overview calls it "its online MCA", which is the university's own name for the course. That is consistent with the source. Confirm that the gated page prints the M6 status line above the guide, so the two do not read as contradictory.

## Fix list for the writer (copy only, re-run the gate after)
1. F1 Kurukshetra fit.suits[1]: remove "from home".
2. F2 Jamia fit.suits[0]: remove "from home".
3. F3 Vignan overview and FAQ 3: drop the elective count.
4. F4 Parul eligibility: neutral line, or disclose the maths conflict and drop anyDisciplineAsPrinted.
5. F5 DBRAU overview: drop "differs from most MCAs".
6. F6 JAIN specialisations[4].text: drop "The broadest of the six."
7. F7 de-template careers.text in the 6 identical guides (and vary "The roles below"), plus the repeated fit.skip and fit.suits sentences.
8. F8 is site-engineer follow-up; no change now.

After fixes 1 to 7: run `npx tsx scripts/check-mca-guides.mjs`, then re-run this QA on the changed files only.

## QA fixes F1-F7 (3 Dec 2026, copy writer)

Edited only data/mca-guides/*.json: 51 of 56 files. Nothing committed. Every new sentence reuses facts already in the same guide's sourced sections (syllabus, structure, examMode, eligibility, specialisations); no new claims, sources or numbers. Each changed sentence was put through the humanizer pass, which removed four "from X to Y" false ranges (LPU, MUJ, Manav Rachna, Yenepoya) from the drafts.

- **F1** kurukshetra fit.suits[1]: now "You are fine with exams and assessments held online through the LMS." (row 9 wording).
- **F2** jamia-hamdard fit.suits[0]: now "You are comfortable with proctored online exams through the LMS. The exam portal stays open from 8.30 a.m. to 8.30 p.m."
- **F3** vignan: the overview and FAQ 3 name Computer Science and IT, and Data Science as electives, with no count.
- **F4** parul: deleted `sections.eligibility` (and anyDisciplineAsPrinted with it), plus FAQ "What is the minimum percentage...", which rested on it. No fit bullet used basis eligibility. **Note for the site engineer:** the guide no longer supplies eligibility, but data/university-profiles/parul-university-online.json carries a sourced MCA value ("Graduate with minimum 50% ... with mathematics at 10+2 or graduation level"). The gate lists Parul among the 32 profiles that print, so the page shows that maths rule, not the neutral line. Under M7 that is one side of the conflict. If the neutral line is wanted, the profile value has to be refused. I did not touch data/university-profiles.
- **F5** dr-br-ambedkar overview: "Its entry rule is broad: any graduate with 45% may apply, ..."
- **F6** jain specialisations[4]: removed "The broadest of the six."; the text now opens "It adds NoSQL databases, ...".
- **F7** de-templating:
  - careers.text was rewritten in 45 guides. Every "The roles below / The list below" frame is gone from careers. The six identical "{Uni} lists career roles ... does not describe a placement service" openers now each use their own wording. Generic openers ("MCA graduates usually start ...") were replaced by the guide's own subjects, tracks or electives (for example Centurion's AWS/Azure/Red Hat semester 2, Marwadi's Node/Angular/React MOOCs, GNDU's two added roles tied to secure software and cloud native development).
  - Named-specialisation skip bullets were rewritten in 9 guides around each university's own elective structure: CSJMU, Galgotias, Jaipur National, Jamia, Kurukshetra, MMU, Marwadi, SVU and SRHU.
  - Exam-centre skip bullets were rewritten in 7 guides around each guide's examMode detail: MMU (AI proctoring), MUJ (computer-based), Marwadi (own schedule), SGT (from home), Uttaranchal (needs a good connection), Vignan (twice a year) and VGU (slot booking).
  - "Your degree is not in computing." was rewritten in GLA, Marwadi, NIU and SGT.
  - Also de-duplicated to reach zero:
    - "The university prints no minimum percentage." (6 guides) and "No minimum percentage is printed." (4);
    - "The MCA runs for 2 years in four semesters." in Guru Kashi, Jaipur National, KL and Kurukshetra.
- **Gate:** `npx tsx scripts/check-mca-guides.mjs` gives "56 file(s) clean", exit 0, self-test unchanged (83/5/18). The only warning is the existing sri-siddhartha lib/data.ts percentage note, and no new warning was added. One intermediate draft ("fits best") was caught by the top/best rule and reworded.
- **Repeat count:** scratchpad mca-f7/repeats.mjs splits every visible string into sentences of 4 or more words. It excludes syllabus subjects, role names, FAQ questions, spec names, labels and structure item values. It reports 0 exact sentences and 0 name-normalised sentences in 3 or more guides (baseline 13 exact, 15 normalised). Dashes, filler words and brand: 0 hits.
- The changed guides still need the independent re-QA on changed files only, as section 6 asks.
