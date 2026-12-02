# QA: BCA guide pipeline + BCA P0 cleanup, pre-merge (2 Dec 2026)

- **Branch:** claude/bca-enrichment-8ae5aa
- **Commits under test:** 48c2d908 (BCA guide pipeline) and 840bb450 (BCA P0 cleanup)
- **Base:** 049ab928 (integ/2026-11-28 tip)
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check.
- **Method:** I built two clean detached worktrees in the scratchpad, one at 840bb450 and one at 049ab928. Each had the node_modules junction and a copy of audit-data. No data/bca-guides/ files were present in either. Both `npm run build` runs exited 0.
- **Clean-up:** I removed both junctions with `cmd /c rmdir`, asserted `Test-Path` was false, and only then ran `git worktree remove`. The shared node_modules is intact.
- **What I did not test:** the uncommitted files in the live worktree (the writers' data/bca-guides/*.json, the untracked audits/verify sheets, and the lib/data.ts, mode-unverified and fee edits now sitting there). Those edits came after 840bb450.

## Verdict: PASS, with conditions

All six acceptance checks pass. Two conditions apply before merge:

- **C1:** the verify sheets have to land in the same merge. See F1.
- **C2:** after the writers' guide files land, re-run the gate and do one rendered build check. This QA covered the no-guide render only. See "Not covered".

The findings below are gaps to schedule, not blockers for these two commits. F2 and F3 should be fixed before many more guide files are written.

## Results per check

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | No title, meta description, robots, canonical or H1 change on any page | **PASS** | **Code diff:** `git diff 049ab928 840bb450 -- app` is empty, so no route, metadata or schema file changed. UniHero.tsx changed only the hero sub line (`components/UniHero.tsx:96-98`), not the H1. **Build head diff:** I compared all 2,265 prerendered HTML files across the two builds on title, meta description, robots, canonical, og:title, og:description and every H1. Result: **0 differences, 0 files only in one build**. **Control:** a copy with "X " injected into the title was reported as 1 diff. |
| 2 | Non-BCA pages render identically | **PASS** | **Diff:** I compared every non-BCA html and rsc file under .next/server/app, 4,132 files, after normalising the buildId, asset paths, hashes and webpack chunk ids. **4,127 are byte-identical.** **The other 5 files** are programs.html/.rsc and the Amity, MUJ and NMIMS MBA html. Their visible text plus JSON-LD is identical. They differ only in client-chunk references in the RSC payload: UniHero is a client component, so its chunk hash changed, and on these pages the hash is split across two `__next_f.push` calls. **Coverage:** MBA, BBA and MCA hubs and spec pages are all inside the 4,127, so this covers the requested spot check in full. |
| 3 | No banned strings on BCA pages (visible text and JSON-LD) | **PASS** (with residuals noted, see F4) | **Scan:** all 199 prerendered BCA pages (57 hubs and 142 spec pages, html), with visible text and ld+json checked separately. **Tip:** 0 hits for all of the following: Top Hiring Companies, "alumni have joined", N+ recruiters, Management Trainee / Operations Executive, the "roles across management" fallback, each university's forWho/notFor strings, each university's BCA roles, "recognised for corporate hiring", "Live sessions on weekends" / "recordings available 24/7" (also 0 in FAQPage), "within 7 days", "across both MBA and MCA", MBA General Management copy, McKinsey/BCG, 150,000+, the cyber-attack ranking, Beyond Admission / alumni intros, the capstone template, "Mobile apps available", the "Any Bachelor's degree" PG fallback, each university's u.eligibility, "Exams are online." / "Online examinations." / "Online assessments." / "from home", QuickFacts "Exams Online", and "Skills You'll Build". **Detector proof:** the same scan on the base build hits on 196 of 199 pages, for example: Top Hiring Companies 165, forWho strings 791, LD weekend sessions 142, LD exam-online 94, MBA/MCA spec copy 67, N+ recruiters 13, "recognised for corporate hiring" 39. **Eligibility:** the block renders on 196 of 199 pages. 100 show a sourced value and 96 show the neutral line, which has no percentage. The other 3 are the Hindustan, Madurai Kamaraj and Mumbai hub files, which are not-found shells. **Legacy syllabus (17 spec pages):** "Not Mentioned" went from 2 to 0, "&amp; \|" fragments from 2 to 0, and pages mentioning semester 5 from 0 to 16. **Salary:** no BCA record has avgSalary, so the spec career FAQ cannot print a salary. |
| 4 | Gate catches seeded defects | **PASS** | **Self-test:** `npx tsx scripts/check-bca-guides.mjs --self-test` printed "71 injected defects caught, 2 warnings raised, 10 reader-safe controls accepted, fee leak blocked, page helpers OK, 6 bad profile eligibility values refused, clean fixture passes" and exited 0. **My own end-to-end defect:** I put a temp copy of the fixture into data/bca-guides/ in the scratch checkout, without `fixture`, and the gate passed it (exit 0). I then set careers.text to "Graduates of this track start at 6 LPA in IT services." The gate exited 1 with `sections.careers.text: mentions a salary package, CTC, LPA or per annum figure`. **Stale spec slug:** specSlug "mobile-development" failed with `specSlug "mobile-development" is not a BCA spec slug in lib/data.ts`. **In memory:** also caught were "4 lakh a year", "Rs 4.5 lakh per year", "highest package 12 LPA", "packages up to INR 8 lakh", CollegeVidya, Jaro Education, an em dash in a FAQ question, "delve", and a userinfo-URL source trick. I removed the temp file and the scratch checkout was clean again. **Gaps:** see F2 and F3. |
| 5 | Code review of the BCA gating | **PASS** (advisories F5-F8) | **Casing:** every branch compares `program === 'BCA'`, and the dedicated routes pass "BCA" (`app/universities/[id]/bca/page.tsx:168`, `bca/[spec]/page.tsx:93`). The static `bca` segment shadows `[program]`. **Guide gate:** `shouldIndexProgramme(u.id,'BCA') && !bodyDebBasis(...).deliveryUnconfirmed` (`components/UniProgramBody.tsx:170`, `components/UniSpecBody.tsx:345`). It covers MODE_UNVERIFIED_UNIS, the programme doubt map (via `shouldIndexUniversity(id, program)`) and mode-unverified-programmes.json, which are the same cases that hide content JSON. **Spec pages:** the guide renders only on the generic branch (`!specJson`). The spec entry is matched by slug, then by normalised name (`lib/bca-guides.ts` bcaGuideSpecFor). **Hub spec links:** these go only to URLs already in specLinks (`components/BcaGuideSections.tsx` hrefFor), so a guide cannot create a link to a dead spec URL. **Stale slugs:** a stale specSlug fails the gate and is dropped at runtime. **FAQPage:** there is one FAQPage (FAQBlock), and guide FAQs are appended with dedupe. SchemaBlock emits no FAQPage, so the schema and the visible list agree. |
| 6 | Full .husky/pre-commit on the branch tip | **PASS** | `sh .husky/pre-commit` in the clean 840bb450 checkout, after reverting the prebuild drift there, gave "pre-commit: all checks passed", HOOK EXIT 0, through typecheck:scripts. Read-only extra run on the live worktree: check-bca-guides passed the writers' current 45 files with 1 soft warning (UPES FAQ number). |

## Findings

**F1 (condition for merge): newly printed eligibility facts have no committed audits/verify row.**
- **What prints:** 840bb450 prints `programmes.BCA.eligibility` from 30 profile files on BCA hubs, spec pages and the hub FAQ/FAQPage (`lib/bca-guides.ts` getBcaProfileEligibility; `components/BcaGuideSections.tsx` BcaEligibilityBlock). Each value carries an official source URL in data/university-profiles/<id>.json.
- **The gap:** at 840bb450, no file under audits/verify/ contains these values. Examples: IGNOU "Diploma in Commercial Practice", SRMIST "Business Mathematics, Statistics or Allied". The backing rows exist only as untracked files in the live worktree (audits/verify/<id>-online-bca-2026-12*.md and audits/verify/bca/<id>.json). All 30 sheets are present with eligibility rows, and the 8 I sampled agree with the printed value. 0 are tracked.
- **Action:** commit those sheets in the same merge, or before it. Otherwise the "no new fact without a source row in audits/verify/" rule fails.

**F2 (fix before more guides): the guide text rules skip the profile marketing-count rule.**
- **The gap:** `lib/bca-guides.ts:151-152` bcaTextProblem calls `sharedProfileTextProblem`, which is `textProblem` only. It does not call `copyProblem` (`lib/university-profiles.ts:414-421`), which requires "the university states" attribution on counts (COPY_COUNT_RE, `:327`).
- **Effect:** a guide careers.text or overview of "More than 300+ recruiters hire from the programme." passes the gate (end-to-end, exit 0). The inventory bans "N+ recruiters".
- **Current data:** the writers' files attribute such counts in prose. Chandigarh, for example, says "30+ live sessions ... as the university states". Nothing enforces this.
- **Related gap:** careers.text and roles render with no "As stated by the university" tag. Only `support` carries the tag (`components/BcaGuideSections.tsx` careers case). The gate also passes employer names in careers.text, such as "Hiring partners include TCS, Infosys and Wipro".

**F3 (fix before more guides): a fee without a currency marker passes.**
- **The gap:** FEE_RE (`lib/university-profiles.ts:99`) needs ₹, Rs, INR, lakh/L or the word fee/EMI/instalment.
- **Effect:** "20,400 per semester" in a structure item value passes the gate (end-to-end, exit 0). A spelled-out placement percentage ("Ninety percent of learners were placed") also passes PLACEMENT_PCT_RE.
- **Current data:** the writers' files show "per semester" only for credits ("20 per semester"), which is fine.

**F4 (residual, already listed as not done in FIX-LOG): unsourced lines still on BCA pages.**
- **"identical to an on-campus degree":**
  - The BCA spec FAQ (visible and FAQPage) still says "The degree is identical to an on-campus degree." (`components/UniSpecBody.tsx:370`). That is 142 spec pages, all of them with the line in JSON-LD.
  - The hubs show a similar SampleCertificate line, which the inventory rates OK.
- **Other template lines still printing, all in the inventory P0 list:**
  - SectionAbout spec branch: "same institutional weight as an on-campus BCA ... valid for ... government recruitment portals" (`components/SectionAbout.tsx:131`).
  - Hub "delivered through live and recorded sessions" (`:140`).
  - "strong institutional credibility with employers" (`:145`). This one is **not** in the FIX-LOG not-done list.
  - AdmissionSteps "Marksheets, ID proof, 2 minutes online" (`components/AdmissionSteps.tsx:5`) and "No entrance exam required for most programs." (`:56`). Only the second is in the not-done list.
  - Spec FAQ "Graduates typically enter General Management-related roles." on 13 BCA GM spec pages. This is R4 data and goes when the GM specs are removed.
- **RSC payload:** MBA roles and careerOutcome strings remain in 103 BCA pages. They are not visible text and not JSON-LD, and the FIX-LOG records this.

**F5 (advisory): shared hosting roots are incomplete.**
- **The gap:** `lib/bca-guides.ts:110` SHARED_HOST_ROOTS has no azurefd.net, azureedge.net, blob.core.windows.net, pages.dev, r2.dev or samarth.edu.in.
- **Probe:** with the UPES officialDomains entry `upeswebsitecdn-prod-...a02.azurefd.net` (writer file), `isAllowedSourceHost('evil.azurefd.net', ...)` returns **true**, so any Azure Front Door host passes as official for UPES.
- **Same class:** the IGNOU profile source `ignouiop.samarth.edu.in` makes the root `samarth.edu.in` (a shared government ERP) allowed. Today this source passes only through the profile eligibility path.
- **Fix:** add these roots so they resolve to the exact host only.

**F6 (advisory): Hindustan guide will not show.**
- R11 says the Hindustan hub gets a guide, and the writers have written data/bca-guides/hindustan-institute-technology-online.json.
- At 840bb450, /universities/hindustan-institute-technology-online/bca prerenders as a not-found shell, with no H2s and the university title. The guide is wired correctly, but there is no hub for it to appear on until the hub-serving decision changes.
- The same applies to Madurai Kamaraj and Mumbai (R6/R7).

**F7 (advisory): generic topic chips on BCA spec pages.**
- "Topics in Cloud Computing" still lists AWS, Microsoft Azure and Google Cloud service names, kept from SPEC_CONTENT skills (`lib/content.ts` getBcaSpecContent).
- They sit under "Curriculum Deep Dive", which a reader can take for this university's courses. The heading change ("Topics in {spec}", `components/UniSpecBody.tsx:421-422`) softens this but does not remove it.
- Consider dropping the chips once a guide supplies the official elective list.

**F8 (cosmetic): the claim label appears twice.**
- Writer texts already end "as stated by the university", and the component adds the "As stated by the university" ClaimTag above them.
- The writers could drop the inline phrase, or keep it. It is harmless.

## Diff scope

- **Files:** 19, all in the item's area: .husky/pre-commit, audits/FIX-LOG.md, BCA-gated component edits, lib/bca-guides.ts, lib/content.ts (an added BCA-only function), lib/syllabus.ts (a BCA-only branch), lib/university-profiles.ts (an added export plus a comment), scripts/check-bca-guides.mjs and scripts/fixtures/bca-guides/jain-university-online.json.
- **Untouched:** no app/, admin, CMS, page-content JSON or lib/data.ts changes.
- **Branching:** every behavioural change branches on `program === 'BCA'`, or is additive with a no-guide path that returns the same node.

## Not covered by this QA

- Rendering with real guide files: layout at 375px, Lighthouse, guide FAQ dedupe on a live page. The writers' 45 files are uncommitted and still changing. Re-run a build with them, then the same banned-string scan plus a head diff, before merge (C2).
- The uncommitted fact-fix edits now in the live worktree (lib/data.ts, lib/fees.ts, mode-unverified, bca routes). They need their own QA.

Evidence files (scratchpad, session-local): qa-inject/scan-tip.txt, scan-base.txt, headdiff.txt, bodydiff-nonbca2.txt, precommit-tip.log, gate-inject.log, gate-live.log, qa-tip-build.log, qa-base-build.log.
