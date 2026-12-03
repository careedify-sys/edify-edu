# QA: MCA branch, final pre-merge re-QA round 3 (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0 at ce0be107. Base for the fix diff: 7139e9c6 (round 2 head). Base for titles and URLs: dd4ab4d1 (integ tip).
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check and no Vercel cache check.
- **Reviewer:** independent. I did not write this work. In the MCA worktree I wrote only this file.

**Method**
- I made a detached worktree at scratchpad/qa-r3, junctioned node_modules from the main checkout, and copied audit-data/ from the MCA worktree.
- At ce0be107 I ran `npm run prebuild` (exit 0). `git diff --ignore-cr-at-eol --stat` was empty afterwards. Then `next build` (exit 0, 2,199 static pages) and `sh .husky/pre-commit`.
- I snapshotted all 2,166 built HTML files. I ran `next start` and crawled the 2,092 round-2 paths with qafinal/crawl.mjs.
- In the same checkout I then built 7139e9c6 (prebuild exit 0, build exit 0) and snapshotted its 2,166 HTML files.
- I compared them field by field: title, robots, canonical, description, og:title, JSON-LD, visible text, hrefs and img alts. I compared the crawl against qa-r2-crawl-head.json (7139e9c6) and qafinal/crawl-base.json (dd4ab4d1).
- Evidence is in the scratchpad: qa-r3-build-diff.tsv, qa-r3-diff-r2.tsv, qa-r3-wdiff.txt, qa-r3-ssahe-scan.txt, qa-r3-hook.log, qa-r3-build.log, qa-r3-base-build.log and qa-r3-crawl-head.json.

## Verdict: FAIL

- **What passes:** R2-F1 and R2-F2 are fixed as written. The changed-page set is exactly the 13 pages FIX-LOG names. Gates, URLs, titles and house style pass.
- **What fails:**
  - Acceptance item 1 asks that *every* fact on the Sri Siddhartha profile trace to a FOUND row of its MCA sheet. One university-specific fact does not, and it contradicts the sheet (R3-F1).
  - The two new Shobhit MBA and BCA register facts have no source row in audits/verify. The sheets that exist still say the opposite (R3-F2).
- Both fixes are small. Neither one changes a gate.

## Results per acceptance item

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | R2-F1: no UGC-DEB claim on the Sri Siddhartha profile, card, tile or schema; every profile fact traced; ₹60,000 printed as a total; no other card or tile changed | **FAIL (R3-F1)**: the entitlement part passes | **Claims gone:** the built profile (text plus JSON-LD) has 0 "entitle", 0 "grant" and 0 "recognition list". The Recognition tile reads "UGC-DEB online MCA not confirmed". The approvals card reads "! UGC-DEB online MCA not confirmed". The 3 FAQ answers say "cannot confirm". The CollegeOrUniversity schema carries no DEB credential. The remaining "UGC DEB approved" strings are site chrome (footer, Organization and Person schema), the same on every page. **Card on /universities:** "✦ UGC-DEB online MCA not confirmed". The chips are AICTE only: alt="UGC DEB" goes from 142 to 141 and alt="AICTE" stays at 142. **Fee:** "MCA Total Fee ₹60,000", "Total Fees ₹60,000", the FAQ answer "total fee ... ₹60,000 for the complete program" and the description "prints a total fee of ₹60,000" all print it as a total. That matches verify row 2 ("Total Fee ₹ 60,000"). **Description facts:** two years over four semesters (row 3 FOUND), internship and project (row 7 FOUND) and ₹60,000 (row 2 FOUND). **Not traced:** see R3-F1. **Build diff vs 7139e9c6:** 2,153 of 2,166 pages are identical and 13 differ. The 13 are Shobhit /bca, /mba, /mba/finance, /mba/hr-management, /mba/marketing, /mca, /mca/ai-machine-learning, /mca/cloud-computing, /mca/cyber-security, /mca/data-science and /mca/full-stack-development, plus /universities/sri-siddhartha-academy-online and /universities. For the 11 Shobhit pages I substituted the 3 old status sentences with the new ones, and the text plus JSON-LD then equals the head exactly. For the profile, substituting the old description (2 occurrences) and the tile value makes the text equal the head. On /universities, every byte before the Sri Siddhartha card is identical, and everything after it differs only by one whitespace. The card changes only its badge and the UGC DEB chip. No other university's card, tile or highlight changed. The crawl of 2,092 paths gives the same answer: 6 differ, all in this set. |
| 2 | R2-F2: Shobhit status lines match deb.csv; gates unchanged | **PASS** (source-row gap: R3-F2) | **deb.csv:** Sr No 4078 is 2025-26, Online(OL), "Shobit Institute of Engineering & Technology", MASTER OF COMPUTER APPLICATIONS. 6409 is the same row type for MBA, and 4996 for BCA. Every 2026-27 Shobhit row is ODL: 13255, 13256, 13675 and 13676 ("Shobit") and 13856 ("Shobhit University", BA Yoga). The printed lines say exactly this on the MCA hub and spec pages, the MBA hub and specs, the BCA hub and the FAQPage JSON-LD. **Gates:** the key sets in lib/data/mode-unverified-programmes.json are identical at 7139e9c6 and ce0be107 (8 entries). lib/seo/mode-unverified.ts changes only comments and `register` strings. **Robots, ce0be107 vs 7139e9c6:** /mca, /mca/data-science, /mba and /bca are noindex, follow at both. The profile and /bba are index, follow at both. Nothing moved. |
| 3 | Diff touches only the FIX-LOG files; no gate or baseline weakened | **PASS** | The 10 files are FIX-LOG.md, mca-decisions, the r2 QA report, the Shobhit MCA verify sheet, UniversityCard.tsx, UniversityPageClient.tsx, lib/data.ts, mode-unverified-programmes.json, lib/highlight.ts and lib/seo/mode-unverified.ts. Every one is named in the FIX-LOG entry or the commit message. `git diff 7139e9c6 ce0be107 -- .husky scripts data` is empty, so no hook, check-* script or data/*baseline* file changed. |
| 4 | Gates, self-tests, build, titles, no new URL | **PASS** | **Hook:** `.husky/pre-commit` prints "all checks passed" (54 steps, exit 0). **Self-tests:** fee-provenance caught 11 defects. Student-voices caught 167 of 167. University-profiles caught 303. BCA guides caught 83, MCA guides 87 and MA guides 73. Page-content-facts caught 4 of 4 and hub-fee-text 16/16. **Build:** prebuild exit 0, next build exit 0. **Titles vs dd4ab4d1:** 6 served titles change, the same 6 as round 2 and all listed in M15: /programs/mca/data-analytics (2 to 1), /programs/mca/data-science (17 to 13), the GLS hub, GLS /mca/general, the SGT hub and the Sri Siddhartha profile ("Courses \| edifyedu.in"). The other 42 rows marked as changed are 200 to 308 redirects, which serve no title. og:title has 0 extra changes. The build diff vs 7139e9c6 has 0 head-field changes. **URLs:** valid-urls has 1,970 entries: 0 added and 40 removed vs dd4ab4d1, and 0 added and 0 removed vs 7139e9c6. url-canonical-map `u` has 0 added and 44 removed vs dd4ab4d1. `p` has 0 added, 14 removed and 1 changed (`mca\|devops`, round 1). Both are identical to 7139e9c6. No path that was not 200 at dd4ab4d1 returns 200. |
| 5 | House style in changed strings | **PASS** | I scanned the 58 added lines in lib/, components/, the verify sheet, decisions and FIX-LOG. There are 0 em or en dashes, 0 filler words, 0 Furthermore/Moreover/Additionally and 0 bare "Edify". The detector caught 3 of 3 injected controls. The new copy is in active voice ("The university prints a total fee"). |

## Findings

**R3-F1 (Medium, blocks item 1): the Sri Siddhartha profile prints MCA job roles that are not the university's own.**
- **Where:** the profile's FAQPage JSON-LD answers "What jobs can I get after ... MCA?" with "typical roles include Software Developer, Systems Analyst, Application Developer, IT Consultant".
- **Source of the text:** lib/data.ts, the Sri Siddhartha `programDetails.MCA.roles`. The same 4-role default list appears on other records at dd4ab4d1, so this is a template.
- **Why it fails:** verify row 10 (FOUND) gives the university's list as Software Developer, DBA, System Analyst, IT Project Manager, Data Scientist and Cloud Solutions Architect. "Application Developer" and "IT Consultant" are not on it.
- **Precedent:** round-1 F5 fixed this same class of error for Galgotias, GLS, Guru Kashi and Silver Oak.
- **Origin:** present before this branch, but item 1 covers every fact on the profile.
- **Fix:** set `roles` to names from row 10, for example ['Software Developer', 'Database Administrator', 'System Analyst', 'IT Project Manager', 'Data Scientist', 'Cloud Solutions Architect'], or a subset. Then re-check the FAQPage answer.

**R3-F2 (Low, blocks the source-row rule): the new Shobhit MBA and BCA register facts have no audits/verify row.**
- **What prints:** the MBA lines now print "last Online MBA entry is for 2025-26 (Sr No 6409 ...)" and the BCA lines print "... 2025-26 (Sr No 4996 ...)".
- **What the sheets say:** audits/verify/shobhit-university-online-mba-2026-11-28.md row 7 still says no 2025-26 online MBA row and the last is 2024-25 (row 5500). audits/verify/shobhit-university-online-online-bca-2026-12.md row 12 still says "No Shobhit BCA row in any mode or year".
- **Why the FIX-LOG reason is not enough:** FIX-LOG leaves the sheets alone because they belong to the integ owner. But this branch is what changes the printed fact, so the source row must ship with it.
- **The facts themselves are correct:** I confirmed both in scratchpad/deb/deb.csv.
- **Fix:** correct those two rows the way MCA row 8 was corrected, with the Sr No, the "Shobit" spelling and the date. No rebuild is needed, because these are audit files only.

**Info (not caused by this branch, present at 7139e9c6 or earlier):**
- **I-1, other FAQPage template answers on the Sri Siddhartha profile have no FOUND row:**
  - "No entrance exam is required ... Admission is based on merit". Nothing on the sheet backs it.
  - "Assessments include internal assignments and end-semester exams". Row 9 says the exam mode is not stated.
  - "For private sector careers and corporate hiring it is a strong choice" (round-2 I-2).
  - These are site-wide templates. I recommend suppressing them on mode-gated profiles. I do not count them as blockers.
- **I-2, first-hand block:** the Agalakote/Tumakuru, 2008 MHRD notification, Section 3, Chancellor/VC, 17+ years and learning claims trace to data/university-profiles/sri-siddhartha-academy-online.json. Each has an official source URL, checked 2026-11-28. They do not trace to the MCA sheet.
  - One paraphrase goes further than its excerpt. The copy says "exams in the MCA all happen online", but the excerpt is only "Access lectures, assignments, and exams from anywhere", and MCA sheet row 9 records the exam mode as not stated.
- **I-3, /universities card:** the Sri Siddhartha card still shows an AICTE logo chip, which is the default for every card. No AICTE status is recorded for this university, and its careerOutcome says to confirm AICTE. The chip implies an approval we have not sourced.
- **I-4, Shobhit profile and BBA hub:** these are indexed and still say "UGC DEB approved" on the strength of 2025-26 rows only (round-2 I-1, integ scope). Unchanged.

## Re-test after R3-F1 and R3-F2
1. Rebuild. The Sri Siddhartha profile FAQPage roles answer should contain only names from verify row 10. Exactly 1 page should differ from this build: /universities/sri-siddhartha-academy-online.
2. Shobhit MBA sheet row 7 and BCA sheet row 12 should cite Sr No 6409 and 4996 (2025-26, Online(OL), "Shobit").
3. Re-run `.husky/pre-commit`. Titles and URLs should be unchanged from this round.

## Clean-up
- The `next start` server on :3123 was stopped.
- The junction scratchpad/qa-r3/node_modules was removed with `cmd /c rmdir`. `Test-Path` returned False before `git worktree remove --force`. The main checkout's node_modules is intact (419 entries, next/package.json present).
- `git worktree list` no longer shows qa-r3. The MCA worktree status is unchanged apart from this report: `?? .render-tmp/` was already there.
