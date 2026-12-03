# QA: MCA branch, final pre-merge re-QA round 4 (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0 at 59f6ebc2. The base for the diff, build, titles and URLs is ce0be107, the round 3 head.
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check and no Vercel cache check.
- **Reviewer:** independent. I did not write this work. In the MCA worktree I wrote only this file.

**Method**
- I made a detached worktree at scratchpad/qa-r4 (59f6ebc2), junctioned node_modules from the main checkout, and copied audit-data/ in before running the hook.
- I ran `npm run prebuild` (exit 0). `git diff --ignore-cr-at-eol --stat` was empty afterwards, so prebuild only rewrote line endings.
- `next build` exited 0 with 2,199 static pages. `sh .husky/pre-commit` exited 0.
- I compared the 2,166 built HTML files with round 3's ce0be107 snapshot (scratchpad/qa-r3-html-head). I used two methods:
  - **Field diff** (qa-r3-htmldiff.cjs): title, robots, canonical, description, og:title, JSON-LD, visible text, hrefs and img alts.
  - **Raw-byte diff** (qa-r4-raw.cjs): the build id and content hashes are normalised, then the old roles list is swapped for the new one.
- I did not start a server.
- **Evidence** (all in the scratchpad): qa-r4-prebuild.log, qa-r4-build.log, qa-r4-hook.log, qa-r4-build-diff.tsv, qa-r4-raw-diff.txt, qa-r4-added.txt and qa-r4-style.cjs.

## Verdict: PASS

R3-F1 and R3-F2 are fixed as written. Only the Sri Siddhartha profile's content changed. The diff touches only the 5 expected files. Gates, build, titles, URLs and house style all pass. There are no new findings that block the merge.

## Results per acceptance item

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | R3-F1: Sri Siddhartha profile roles only from verify row 10 | **PASS** | **Row 10 (FOUND, 2026-12-03)** lists Software Developer, DBA, System Analyst, IT Project Manager, Data Scientist and Cloud Solutions Architect. **lib/data.ts** `programDetails.MCA.roles` now holds exactly those 6, with DBA spelled out, and a comment cites the sheet row. **Built profile:** the FAQPage answer reads "typical roles include Software Developer, Database Administrator, System Analyst, IT Project Manager." The template shows the first 4 roles, and all 4 are from row 10. On the whole page, "Application Developer" and "IT Consultant" each appear 0 times, down from 2 each at ce0be107. "Systems Analyst" is now "System Analyst", which matches the sheet. |
| 2 | Build diff vs ce0be107: only pages rendering the Sri Siddhartha MCA roles | **PASS** | **Field diff:** 2,165 of 2,166 pages are identical. 1 page differs, /universities/sri-siddhartha-academy-online, in the `jsonld` field only, which is the FAQ roles answer. There are 0 pages only in the base and 0 only in the head. **Raw-byte diff:** after normalising, 18 files differ. After swapping the old roles list for the new one, the profile is byte-identical. /universities/sri-siddhartha-academy-online/mca and /mca/general differ only in their RSC props payload, which now carries the new 6-role array; their visible text, title and JSON-LD are unchanged. One RSC chunk boundary also shifts. Both pages are noindex, follow and are absent from valid-urls (gated). The other 15 files are /about, /blog, /blog/page/2-12, /blog/write and /tools/emi-calculator. They differ only by bundler chunk ids (4315 vs 8939) and an RSC push split inside the layout chunk hash. None of that is content. |
| 3 | R3-F2: Shobhit MBA row 7 and BCA row 12 cite Sr No 6409 and 4996 | **PASS** | **scratchpad/deb/deb.csv:** 6409 is "2025-26, Online(OL), Shobit Institute of Engineering & Technology, MASTER OF BUSINESS ADMINISTRATION". 4996 is the same row type for BACHELOR OF COMPUTER APPLICATIONS. The 2026-27 Shobhit rows are 13255 BCom, 13256 MCom, 13675 BBA and 13676 MBA, all "Shobit" and all ODL. None is BCA. 5500 is the 2024-25 "Online (Recognised)" MBA row. **Sheets:** MBA row 7 cites 6409, 2025-26, Online(OL), "Shobit", plus the 2026-27 ODL rows including 13676, and dates the correction 2026-12-03. BCA row 12 cites 4996 on the same terms and says no 2026-27 row is BCA. Both match deb.csv. |
| 4 | Diff touches only lib/data.ts, the 2 verify sheets, FIX-LOG and the r3 report | **PASS** | `git diff --stat ce0be107 59f6ebc2` lists 5 files: audits/FIX-LOG.md (+6), audits/qa/...-r3.md (+69), the Shobhit MBA and BCA verify sheets (1 line each) and lib/data.ts (+3/-1: the roles line and a 2-line comment). `git diff --stat ce0be107 59f6ebc2 -- .husky scripts data lib/seo lib/data components app package.json` is empty. |
| 5 | Hook, prebuild, build; titles and valid-urls unchanged vs ce0be107 | **PASS** | **Hook:** `.husky/pre-commit` exit 0, "all checks passed". The self-tests caught their injected defects: fee-provenance 11, student-voices 167 of 167, university-profiles 303, BCA guides 83, MCA guides 87 and MA guides 73. **Build:** prebuild exit 0, next build exit 0, 2,199 static pages. **Titles:** 0 title, og:title, robots, canonical or description changes across 2,166 pages. **valid-urls:** 1,970 entries at both, 0 added and 0 removed. They also match round 3's 7139e9c6 snapshot. **url-canonical-map:** the built file is identical to the ce0be107 committed file. |
| 6 | House style in changed lines | **PASS** | I scanned the 11 lines added in lib/, audits/verify and FIX-LOG. They have 0 em or en dashes, 0 filler words or banned sentence starters, and 0 bare "Edify". An injected control was caught: 2 dashes, 2 filler words and 1 bare "Edify". The r3 report's only "Edify" is the quoted check name in its item 5, not brand copy. |

## Findings

No blocking findings.

**I-1 (Info): the gated MCA hub and spec pages ship the roles in their RSC payload.**
- **Pages:** /universities/sri-siddhartha-academy-online/mca and /mca/general.
- **What I saw:** both now carry the corrected 6-role array, so this is not a defect. The old template list was in the same payload at ce0be107. Neither page renders the roles in server HTML, and both are noindex and outside valid-urls.
- **Why it matters:** this is the one place the roles reach a page besides the profile.

**Carried over (unchanged, not caused by this commit):** round 3's I-1 to I-4. They cover the template FAQ answers on the Sri Siddhartha profile, the "exams all happen online" paraphrase, the default AICTE chip on its card, and the Shobhit profile and BBA "UGC DEB approved" lines (integ scope). FIX-LOG lists them as follow-ups.

## Clean-up
- No server was started.
- I removed the junction scratchpad/qa-r4/node_modules with `cmd /c rmdir`. `Test-Path` returned False before `git worktree remove --force`.
- The main checkout's node_modules is intact: 419 entries, next/package.json present.
- `git worktree list` no longer shows qa-r4.
- The MCA worktree is still at 59f6ebc2. Its status is unchanged apart from this report: `?? .render-tmp/` was already there.
