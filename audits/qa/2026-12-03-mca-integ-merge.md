# MCA branch: merge of integ/2026-11-28 (MA enrichment), 3 Dec 2026

Branch claude/mca-enrichment-54b5d0. Local only, not pushed.

- **Merge commit:** 4f9556a1, with parents 09fcf579 (MCA) and dd4ab4d1 (integ tip).
- **What dd4ab4d1 adds:** it is one commit past 6ff53b5a and changes only audits/OPERATING-PLAN.md. The code is identical to 6ff53b5a.
- **Follow-up merge:** the coordinator asked for `git -c core.hooksPath=.husky merge integ/2026-11-28` after the commit. It printed "Already up to date", because MERGE_HEAD was already dd4ab4d1.

## Conflict resolutions (14 files)

The rule throughout: keep every MA behaviour and every MCA behaviour. The MCA branches stay keyed on `program === 'MCA'` (`isMca`). The MA branches stay keyed on `program === 'MA'` (`isMa`) or on MA's `isSourcedOnlyProgramme()`, which covers BCA and MA. I did not add MCA to `lib/sourced-only.ts`. That predicate also drives lines that the MCA branch never changed, so every MCA condition stays an explicit `|| program === 'MCA'`.

| File | Resolution |
|---|---|
| .husky/pre-commit | The check-mca-guides block (self-test, then run) comes first, then the check-ma-guides block, both after check-bca-guides. |
| audits/FIX-LOG.md | Both entries are kept, newest first. The MCA fact-fixes entry (commits 14:43 to 14:53) sits above the MA entries (14:16 to 14:37). |
| components/AdmissionSteps.tsx | `sourcedOnly \|\| program === 'MCA'` drives the Attend Class, Verify Docs and entrance-test lines. |
| components/FeeBreakdown.tsx | MA's `if (program === 'MA') return true` is kept, along with MCA's `\|\| program === 'MCA'`. |
| components/SectionClasses.tsx | `sourcedOnly \|\| program === 'MCA'` drives the mobile-app sentence and the Live Sessions filter. |
| components/SectionExams.tsx | `isSourcedOnlyProgramme(program) \|\| program === 'MCA'`. |
| components/SectionPlacements.tsx | `isBca` still includes MCA (as on the MCA side), and MA's `isMa` is added. |
| components/SectionAbout.tsx | The spec intro is an MCA branch, then an MA branch, then the default. The validity line has MA's subject-by-subject line first, then BCA/MCA. The hub intro has MA (including the no-online-MA line), then BCA/MCA. The NAAC block form uses `isSourcedOnlyProgramme \|\| MCA`. The PSU line is skipped on MCA and MA. The spec list keeps MA's "Subjects listed here for the MA:" and drops the capstone clause on BCA, MA and MCA. |
| components/UniProgramBody.tsx | Both guide imports. mcaGuide and maGuide are gated the same way. The profile fold nests BCA, then MCA, then MA, and at most one guide is non-null. withMca and withMa are both defined, and withBca still delegates to withMa. The eligibility FAQ goes MCA, then MA. FAQs are appended BCA, then MCA, then MA. hideLists, BeyondAdmission and TopHirers exclude BCA, MCA and MA. Live-backed goes per programme. examLine is `bcaExam ?? maExam`, where bcaExam already carries mcaExamLine. QuickFacts examValue goes per programme. |
| components/UniSpecBody.tsx | Both content getters (getMcaSpecContent, getMaSpecContent). Both guide blocks. The FAQs keep MA's gated validity answer, career question and syllabus answer, and MCA's live-session and "ask for course list" answers. One FAQBlock appends BCA, then MCA, then MA FAQs inside withMca(withBca(...)). MCA keeps no review video. QuickFactsCard gets MA's specSlug and MCA's examValue. |
| lib/content.ts | getMcaSpecContent and getMaSpecContent both kept. |
| lib/data.ts | One hunk, the Sri Venkateswara record. feeBreakdown carries both `mca` (74,000 total and 18,500 per semester, as printed) and `ma` (46,000 total). The MCA feeExtras is kept. |
| lib/seo/c04-head-pins.ts | Both imports. Pin lookup order is C04, BCA, MCA, then MA. The MCA and MA pin keys do not overlap (0 shared paths). |
| lib/seo/c05-head-freeze.ts | Both blocks. headView strips the MA subject fee first, then the BCA fee, BCA pd fee, MCA fee and MCA pd fee. withoutMcaFee drops only the `mca` key, so the SVU `ma` fee is not affected. |

MA used lib/bca-guides.ts. The MCA refactor into lib/programme-guide-core.ts keeps every export MA imports (bcaTextProblem, isAllowedSourceHost, isSharedHost, officialDomainsFor, normaliseSpecName, faqKey, appendBcaGuideFaqs, validateBcaProfileEligibility). The MA code needed no change.

lib/data/valid-urls.json merged without conflict. The result equals the set union exactly: base 2,060, MCA 2,030, integ 2,010, merged 1,980, expected 1,980, with 0 missing and 0 extra.

## Gates

- `npx tsc --noEmit`: clean.
- `sh .husky/pre-commit` on the staged resolution, then again through `git -c core.hooksPath=.husky commit`: "all checks passed" both times.
  - check-bca-guides: self-test 83 defects caught; 45 files clean.
  - check-mca-guides: self-test 83 defects caught; 56 files clean.
  - check-ma-guides: self-test 73 defects caught; 25 files clean; gate lists consistent.
- check-blog-updated-at did not fire, so no date follow-up commit was needed.

## Render check (scratchpad render.tsx, every spec per programme)

I ran the harness in two clean detached worktrees, at 09fcf579 and 6ff53b5a, and in the merged tree. I compared the output byte for byte.

| Set | Baseline | Identical | Differ | Only one side |
|---|---|---|---|---|
| MCA hubs and spec pages | 09fcf579 | 153 | 0 | 0 |
| MA hubs and subject pages | 6ff53b5a | 177 | 0 | 0 |
| MBA, BBA and BCA | 6ff53b5a | 907 | 0 | 0 |

- The merged render produced 1,585 files with 0 errors.
- The 3 known Shobhit sibling-link diffs do not show in this harness, because UniProgramBody does not render the sibling block. Shobhit MCA is out of valid-urls.json, as intended.

## Build and head diff (merged tree against a clean build of 6ff53b5a)

**Builds**

- `npm run build` exited 0 on both. Merged: 2,210 static pages. Integ: 2,239.
- No dev server ran from either tree.

**Pages compared**

- Every prerendered html file was compared on title, description, robots, canonical, og:title, og:description and H1.
- 2,175 pages are shared. 0 are new. 29 are gone: the 29 retired MCA spec pages, which are now 301s (DSU 7, VIT 8, GLA 3, JAIN 3, IGNOU 2, Marwadi 2, LPU 1, MAHE 1, Shoolini 1, Vignan 1).

**Titles: 4 change, and all 4 are in M15**

| Page | Before | After |
|---|---|---|
| /universities/gls-university-online/mca | ...Fees 2026: ₹1,60,000 | ...MCA 2026 |
| /universities/gls-university-online/mca/general | ...General 2026: ₹1,60,000 | ...General 2026 |
| /universities/sgt-university-online/mca | ...Fees 2026: ₹98,000 | ...MCA 2026 |
| /universities/sgt-university-online/mca/data-science | ...Data Science 2026: ₹98,000 | ...Data Science 2026 |

- og:title follows the title on the same 4 pages.
- The other 5 GLS/SGT pages and the 3 /programs/mca titles in M15 render at request time, so the static html diff does not see them.
- app/universities/[id]/mca/, app/programs/ (apart from MA's itemList filter on /programs/ma), lib/mca-guides.ts, lib/seo/mca-factfix-head-pins.ts and lib/seo/meta-freeze.ts are byte-identical to 09fcf579. Those heads are therefore the MCA branch's own.
- **Title changes outside M15: 0.**

**Descriptions: 235 change**

- **229 MCA pages.** These are the MCA branch's metadata changes. Examples:
  - "1+ specialisations" becomes "1 specialisation".
  - The generic "Online MCA from X" becomes the template's "fees on request, NAAC ..., UGC-DEB approved".
  - "Rs. NNK" fee text is dropped.
- **6 profiles where only the "N+ specialisations" count changes**, after the retired MCA specs: DSU 28+ to 21+, GLA 18+ to 15+, IGNOU 38+ to 36+, LPU 36+ to 35+, Shoolini 29+ to 28+, VIT 17+ to 9+.
- og:description follows the description on the same pages.
- **Non-MCA, non-profile description changes: 0.**

**Robots: 3 pages change**

- Each goes from index to noindex. These are the intended mode-unverified gates:
  - /universities/shobhit-university-online/mca
  - /universities/sri-siddhartha-academy-online/mca
  - /universities/sri-siddhartha-academy-online/mca/general

**H1: 5 pages change**

- These are MCA label-only renames. The URL is unchanged and the title is pinned:
  - NIU data-science becomes "AI & Data Science".
  - Sharda AIML becomes "AI & Generative AI".
  - Sharda data-science becomes "Data Science & Big Data".
  - UPES cybersecurity becomes "Cyber Security and Forensics".
  - VIT cybersecurity becomes "Cyber Security".

**Sitemap**

- 2,163 URLs before, 2,135 after.
- 0 added.
- 28 removed, all MCA: 25 retired spec pages, the Shobhit MCA hub, and the Sri Siddhartha MCA hub and its general page.

## Build drift

- `git diff --ignore-cr-at-eol --stat` after the build showed one real change, in lib/data/valid-urls.json. The other 11 generated files had line-ending changes only: lib/canonical-slugs.json and the 10 programme allowlists.
- **The valid-urls change:** one line, `+ "/programs/mca/cyber-security-and-forensics"`.
- **The merge did not cause it.**
  - The prebuild chain alone, run at a clean 09fcf579, adds the same line.
  - The integ build adds nothing.
  - So 87d9f6f9 committed a valid-urls.json that does not match what its own prebuild produces. The likely trigger is the UPES label-only rename to "Cyber Security and Forensics", together with the workbook row upes-online/mca/cyber-security-and-forensics.
- **Not committed.**
  - The URL is not in the sitemap. The sitemap has 0 added URLs.
  - Committing it would register a new /programs URL during the content freeze.
  - I restored all 12 files with `git checkout --`.
- **Open:** Vercel runs the same prebuild, so the deployed valid-urls.json will carry this line whatever we commit. The MCA owner should decide whether this URL should resolve, and fix the source (the workbook row or the rename) if it should not.

## Clean-up

- The scratch worktrees wt-mca and wt-integ had their node_modules junctions removed with `cmd /c rmdir`. Test-Path was False for both before `git worktree remove`.
- The shared node_modules still has 419 entries.
- The pre-existing untracked .render-tmp/ in the worktree is from an earlier session and was left alone.
- Evidence is in the session scratchpad: rm2-*, headdiff-merge.txt, heads-*.json, sm-*.txt, build-*.log, merge-hook.log and merge-commit.log.

This report is not committed.
