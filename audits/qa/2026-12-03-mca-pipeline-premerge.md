# QA: MCA guide pipeline + MCA P0 cleanup, pre-merge (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0
- **Commit under test:** 8bf09b8b (MCA guide pipeline and MCA P0 cleanup)
- **Base:** 323798e1 (integ/2026-11-28 tip, BCA final QA R3)
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check.
- **Method:** I made two clean detached worktrees in the scratchpad, one at 8bf09b8b and one at 323798e1. Each had the node_modules junction, and the head checkout also had a copy of audit-data. I did not read the live worktree's site files, because another engineer is editing them. I read only its untracked audits/verify sheets and audits/mca-decisions-2026-12-03.md, as the fact reference.
- **Clean-up:** I removed both junctions with `cmd /c rmdir` from a PowerShell script and asserted `Test-Path` was False for both. Only then did I run `git worktree remove --force`. The shared node_modules is intact (next/package.json is present).
- **Not tested:** the uncommitted work in the live worktree: data/mca-guides/*.json, the lib/data.ts, fees and mode edits, and FeeBreakdown. No data/mca-guides/ exists at 8bf09b8b, so the guide slots render nothing there. I exercised them with a temporary guide built from the fixture (check 5).

## Verdict: FAIL as committed. The code passes; the data it starts printing does not.

The pipeline, the refactor, the gating and the P0 cleanup all pass. The build, the full pre-commit hook and the app typecheck pass too.

The FAIL comes from one rule: "no new fact without a source row in audits/verify/". 8bf09b8b is the commit that starts printing profile MCA eligibility and exam mode on MCA pages (0 pages at base, 91 eligibility blocks at head). For 5 universities, the official-source verify sheets and decision M7 say the eligibility conflicts or is not published and must not print. For 3 more, the sheets say the exam mode must drop to the neutral line. F1 and F2 must be fixed before merge. F3 is the merge condition about committing the sheets. F4 to F7 are Low.

## Results per check

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | BCA refactor into lib/programme-guide-core.ts leaves BCA unchanged | **PASS** | **Exports:** lib/bca-guides.ts exports the same 23 runtime names, with the same typeof, at base and head. **Behaviour dump:** I ran getBcaGuide, getBcaProfileEligibility, bcaEligibilityAnswer, bcaExamLine and bcaGuideBacksLiveSessions over all 45 data/bca-guides files and every BCA university. I also ran bcaTextProblem on 6 probe strings. The JSON was byte-identical at base and head (264,925 bytes, `cmp` equal). **Gate:** `check-bca-guides --self-test` gives "83 injected defects caught ... clean fixture passes", exit 0. The full run gives "45 file(s) clean", exit 0. The last 3 lines of output are identical at base and head. scripts/check-bca-guides.mjs and components/BcaGuideSections.tsx are untouched by the commit. **Rule kept:** BCA still refuses an aicte-india.org source (`sections.overview.sources[1]: source domain aicte-india.org is not an official domain`). |
| 2 | check-mca-guides self-test, full run, and new seeded defects | **PASS** | **Self-test:** "83 injected defects caught, 5 warnings raised, 18 reader-safe controls accepted ... clean fixture passes", exit 0. **Full run:** exit 0, "no data/mca-guides/ yet" at this commit. It reports profile eligibility printed for 32 universities and 14 refused, plus an MBA-style NOTE for KL, Marwadi and SGT. **My seeds:** I wrote 18 new defective guides and 3 controls to scratchpad/qa-seeds/, outside data/mca-guides, and ran validateMcaGuide on each with the fixture context. **18 of 18 were caught as blocking problems.** They were: an employer in a careers role ("Software engineer at Infosys"); employers in careers.text (TCS, Wipro, Accenture); "45,000 per semester" in a structure item (no currency marker, so this closes BCA QA F3 for MCA); a ₹ fee in a FAQ; shiksha.com and collegevidya.com sources; an em dash and an en dash; "Marketing Manager" and "Management Trainee"; the MBA-style eligibility "Graduation in any discipline with 50%"; semester 9; "holistic/seamless"; "6 LPA"; "Edify"; a bare domain in text; "Furthermore,"; and an unknown specSlug. All 3 controls passed: an aicte-india.org source on MCA, the clean fixture, and a maths eligibility line. |
| 3 | MCA-only branches are `program === 'MCA'`; MBA, BBA and BCA output unchanged | **PASS** | **Code:** every new branch in AdmissionSteps, ComparisonTable, ProgramHubClient, ProgrammeComparisonTable, SectionAbout, SectionClasses, SectionExams, SectionPlacements, UniHero, UniProgramBody, UniSpecBody and app/programs is keyed on `program === 'MCA'` (or the `isMca` and `mcaPageIds()` wrappers around it). The route files are MCA-only. **Harness:** I ran the engineer's scratchpad render.tsx against both clean checkouts and hash-compared the output. MBA: 407 of 407 identical. BBA: 237 of 237 identical. BCA: 115 of 115 identical. **That is 759 of 759**, which matches the commit message. MCA: 191 of 191 differ, as intended. **MCA strings, base to head (files hit):** Management Trainee 56 to 0, General Manager 56 to 0, McKinsey 1 to 0, "Live sessions on weekends" 124 to 0, "accredited NAAC ." 5 to 0, Mobile apps 191 to 0, Top Hiring 160 to 0, "recognised for corporate hiring" 54 to 0, Beyond Admission 191 to 0, "same institutional weight" 124 to 0, "strong institutional credibility" 67 to 0, "No entrance exam" 191 to 0, "within 7 days" 191 to 0, "in-demand" 26 to 0, Common Roles 191 to 0, "Eligibility 2026" 191 to 6. The 2 capstone and 2 "live and recorded" hits left are sourced profile text (Graphic Era, SRM, Assam down town, Uttaranchal). **Build:** `npm run build` at 8bf09b8b exited 0. **Hook:** `sh .husky/pre-commit` gave "all checks passed", HOOK EXIT 0 (53 steps, including check-mca-guides). **Typecheck:** `tsc --noEmit -p .` reports 0 errors outside my harness. |
| 4 | FIX-LOG items (a) to (f) are in the code; titles unchanged | **PASS** | (a) getMasterSyllabus is no longer imported by either MCA route. Across 254 metadata calls (all MCA hubs, spec pages and /programs/mca), 0 descriptions carry "Rs. NNK"; at base Parul said Rs. 30K and Ganpat Rs. 97K. (b) Spec robots now use `shouldIndexProgramme(u.id,'MCA') && !isSpecNoindexed` (`app/universities/[id]/mca/[spec]/page.tsx`), and both descriptions pass 'MCA' to shouldIndexUniversity and unverifiedDescription. (c) `getMcaSpecContent` replaces the MBA fallback (`components/UniSpecBody.tsx:302`). (d) The weekend-sessions FAQ is gone; the live line prints only when mcaGuideBacksLiveSessions is true (`UniSpecBody.tsx:385`). (e) Eligibility follows guide, then profile, then neutral (`lib/mca-guides.ts:206`, McaEligibilityBlock). Exam follows guide, then profile, then examUnknownLine (`lib/mca-guides.ts` mcaExamLine), and is never u.examMode. The hub FAQ, the spec FAQs, SectionClasses, SectionExams, QuickFactsCard and ComparisonTable are all covered. (f) /programs/mca lists 67 universities in the H1 list, the ItemList, the client cards and the comparison table, and all 67 hubs are in valid-urls.json. The 7 dropped (Anna, Andhra, Mumbai, MKU, Integral, KSOU, CUHP) throw NEXT_NOT_FOUND on their hub. The provider is now the universities. **Titles:** 0 title, 0 robots and 0 canonical differences across all 254 metadata calls, base against head. /programs/mca keeps its frozen title ("74 UGC-DEB Universities"), while the description now says 67 (as the FIX-LOG states). |
| 5 | Guide gating, one FAQPage, spec links | **PASS** | **Gate:** the hub uses `isMca && shouldIndexProgramme(u.id, program) && !bodyDebBasis(...)?.deliveryUnconfirmed` (`UniProgramBody.tsx:186`); the spec page uses the same expression (`UniSpecBody.tsx:361`). **With a guide:** in the scratch checkout I put the fixture, without `fixture: true`, as data/mca-guides/jain-university-online.json. The Jain hub rendered 8 guide sections and each of the 8 spec pages rendered its parts. Every page had exactly 1 FAQPage, and the guide FAQs were inside it. **Gated:** I added a temporary `jain-university-online\|MCA` entry to mode-unverified-programmes.json (restored afterwards; git status was clean). The guide sections dropped to 0 and the fixture text to 0, and there was still 1 FAQPage. **Spec links:** the guide links are /mca/data-science, /mca/cloud-computing and /mca/artificial-intelligence-and-machine-learning (matched from "&" to "and"), and all 3 are in valid-urls.json. The notOnSite track rendered as plain text. hrefFor links only to the hub's existing specLinks. |
| 6 | House style in new visible strings | **PASS** (F5) | I scanned the added non-comment lines for em and en dashes, the filler list, Furthermore/Moreover/Additionally, and a bare "Edify". The only hit was "as a MCA specialisation" (F5). The 191 MCA renders have 0 em dashes and 0 "Edify". The brand appears as "edifyedu.in has not audited these claims." |

## Findings

**F1 (High, blocks merge): conflicting or unpublished eligibility now prints on 16 MCA pages.**
- **Where:** `lib/mca-guides.ts:192` getMcaProfileEligibility feeds McaEligibilityBlock (`components/UniProgramBody.tsx:595`, `components/UniSpecBody.tsx:764`) and the eligibility FAQ and FAQPage (`lib/mca-guides.ts:206`). It prints `programmes.MCA.eligibility` from the profile whenever the value has a source and no writer's note.
- **The conflict:** audits/mca-decisions-2026-12-03.md M7 says the page prints the neutral MCA line for KL, Jamia, Assam Don Bosco, Parul's maths rule and SMU. The sheets agree:
  - KL: "FOUND (conflicting) ... DIFFERS (FIX: conflict, not printed)".
  - Jamia Hamdard: prospectus "any Discipline" against the portal's maths rule, "not printed".
  - Assam Don Bosco: "FOUND (two versions)".
  - Parul: the "maths condition conflicts → FIX (do not print maths)".
  - SMU: "BLOCKED ... NOT PUBLISHED (drop)".
- **What renders at 8bf09b8b:** each of these prints "MCA eligibility as the university prints it" with the profile value (for example KL, "15/16 years of education or Bachelor's degree or equivalent"). The count is KL 5, Parul 4, ADBU 3, Jamia 2 and SMU 2, so 16 pages, with the same text in their FAQPage. BS Abdur Rahman (sheet BLOCKED, 2 pages) should also be reviewed.
- **Fix:** before merge, make these 5 universities resolve to mcaEligibilityNeutralLine. Do it in the data: correct or remove the profile value, or add a sourced suppression the getter honours. Then re-run the render and confirm the neutral line on all 16 pages. Do not loosen the validator.

**F2 (Medium, blocks merge): exam mode prints where the sheets say neutral or drop.**
- **Where:** `lib/mca-guides.ts:217` getMcaProfileExamMode feeds mcaExamLine and mcaExamValue. These feed SectionClasses, SectionExams, the exam FAQ and the QuickFacts "Exams" row (`UniProgramBody.tsx:739`, `UniSpecBody.tsx:831`).
- **What prints today:**
  - Guru Kashi (2 pages): "...the portal links guidelines for proctored examinations". The sheet says "mode not stated ... NOT PUBLISHED (FIX: drop the line)".
  - BS Abdur Rahman (2 pages): "Online through the LMS". The sheet says "BLOCKED ... FIX (R1 neutral line)".
  - Bharati Vidyapeeth (13 pages): "Examinations held at the end of each semester". The sheet says "NOT FOUND (mode) ... FIX (R1: neutral exam line on MCA pages)". Bharati's text is literally on the page, but it is not a mode, and M1 asks for the neutral line.
- **Fix:** apply the same data correction as F1 for these 3 universities.

**F3 (Condition for merge): the facts that now print need committed audits/verify rows.**
- **What prints:** at 8bf09b8b, 32 profile eligibility values and up to 26 profile exam values reach MCA pages, and in the FAQPage, for the first time. At base, 0 pages carried the block.
- **The gap:** the only tracked MCA file under audits/verify/ is one older fee sheet. The 72 `*-online-mca-2026-12.md` sheets and the 78 `audits/verify/mca/*.json` files are untracked in the live worktree.
- **Action:** commit them in the same merge. This is the same condition as BCA QA F1.

**F4 (Low): "1+ specialisations" is now in 35 MCA hub descriptions (13 at base).**
- **Where:** `app/universities/[id]/mca/page.tsx:83-84` print `${specCount}+ specialisations` even when specCount is 1. With the legacy metaDesc gone, 22 more hubs show it. Examples are Ganpat, Graphic Era, Christ and Jamia.
- **Fix:** drop the segment when specCount is 1, or print "1 specialisation". Titles are unaffected.
- **Related:** the dynamic keywords read "Ganpat University Online online MCA fees" (the word "online" doubled). The template is pre-existing, but it now reaches 52 more hubs. The meta keywords tag is not shown to readers.

**F5 (Low): grammar in a new visible string.**
- **Where:** `components/McaGuideSections.tsx:213` reads "The university lists {name} as a MCA specialisation."
- **Fix:** change it to "an MCA". It is copied from the BCA template, where "a BCA" is correct.

**F6 (Low): the Course provider uses sameAs for our own URL.**
- **Where:** `app/programs/[...slug]/page.tsx:404` emits `{'@type':'CollegeOrUniversity', name, sameAs:'https://edifyedu.in/universities/{id}'}`.
- **Why it matters:** sameAs is meant to name the entity's own identity URL, not our page about it.
- **Fix:** use `url` for the edifyedu.in page, or omit it. Not blocking.

**F7 (Info, pre-existing, outside this commit):** MCA pages still render the HonestVerdict and RedFlagsBlock MCA templates ("FAANG-tier product roles", "VLSI ... needs B.Tech") on 191 of 191 pages, at base and at head. The PSU line "The degree is also eligible for PSU recruitment portals" prints on 66 MCA pages. The commit did not touch these, and they are not in the FIX-LOG not-done list. Review them in the MCA content pass.

## Re-test needed after F1 and F2

1. Re-run render.tsx at the fixing commit. Confirm the neutral eligibility line on the 16 F1 pages and examUnknownLine on the 17 F2 pages.
2. Confirm MBA, BBA and BCA are still 759 of 759 identical.
3. Run check-mca-guides on the writers' data/mca-guides files.
4. Confirm the verify sheets are tracked.
