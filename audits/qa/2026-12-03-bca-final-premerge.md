# QA: BCA enrichment branch, final pre-merge (3 Dec 2026)

- **Branch:** claude/bca-enrichment-8ae5aa at b65d982d (the merge of integ fcfc6a1e into the BCA work)
- **Compared against:** integ/2026-11-28 at fcfc6a1e. That is the merge target, so every difference below comes from the BCA work, not from the merge.
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check.
- **Method:**
  - I built two clean detached worktrees in the scratchpad (qtip at b65d982d, qbase at fcfc6a1e), each with a node_modules junction to the main checkout and a copy of audit-data/. Both `npm run build` runs exited 0 (2,239 static pages on the tip).
  - I ran `next start` on ports 3111 (tip) and 3112 (integ) for the curl and Playwright checks.
- **Clean-up:** I stopped both servers. I removed each junction with `cmd /c rmdir`, asserted `Test-Path` was False (both were), then ran `git worktree remove`. The shared node_modules is intact.
- **Evidence:** the scratchpad folder qa-final/ (session-local). It holds the build logs, headdiff.txt, cmp5-nonbca.json, vis-profiles-diff.txt, bca-status.txt, redir-tip.txt, guidecheck.txt, scan-tip.txt, copyscan-tip.txt, gate-selftest.log, precommit-tip.log, layout.json, lh-charusat.json and the screenshots.
- **Where this file is:** it is new and untracked in the branch worktree. A hook blocks writes to the base checkout, so it could not go there. Nothing else in the worktree was touched.

## Verdict: FAIL. Do not merge as is.

The guide work passes. All 45 guides render, the FAQPage matches, the guides are clean of banned strings, the redirects work and the gates pass. Three defects block the merge. All three are head or fee presentation problems, and each needs a small fix before the merge.

| # | Check | Result |
|---|---|---|
| 1 | Titles, metas, robots, canonicals, H1s vs integ | **FAIL** (B1) |
| 2 | Non-BCA pages identical apart from hashes | **FAIL** (B3) |
| 3 | Guide sections, FAQPage, banned strings, fact spot-check | **PASS** |
| 4 | Redirects, sitemap, no new 404s | **PASS** |
| 5 | Fees | **FAIL** (B2, B3) |
| 6 | 375px layout, console, Lighthouse | **PASS** |
| 7 | Gates | **PASS** |
| 8 | Copy | **PASS** (notes N2, N7) |

## Blocking findings

**B1: the BCA head pins undo integ's fix for the "verified by our counsellor" meta.**
- **What integ did:** integ rewrote 143 meta descriptions from "Fee structure verified by our counsellor." to "Fee on request from our counsellor.", because nothing records such a verification. This is in integ's FIX-LOG, "Description changes (170)".
- **What the pins do:** lib/seo/bca-factfix-head-pins.ts froze the 840bb450 heads, so on 24 BCA hubs the false wording is back.
  - Pin lines: 20, 33, 36, 42, 49, 53, 75, 78, 82, 92, 101, 114, 126, 130, 167, 173, 184, 191, 197, 200, 207, 218, 232, 242.
  - Affected hubs include CHARUSAT, IGNOU, Jamia, Gujarat, SRM Sikkim, DBRAU and SRHU, which now print a fee in the body.
- **Head diff:** these 24 pages are 24 of the 26 description diffs (48 of the 67 head-field diffs, counting og:description).
- **Gated hubs:** two of the pins also keep "UGC-DEB approved 3-year degree." on hubs that R6 gated because the register lists no online BCA for 2026-27. R6 says these hubs carry no approval claim.
  - GLS, `:74-75`. It also says "3+ specialisations", but GLS now has 0.
  - Shobhit, `:189-191`.
  - KSOU is not pinned and correctly reads "edifyedu.in cannot confirm that this BCA is offered online."
- **FIX-LOG:** it does not record this change.
- **Fix:** pin integ's current descriptions instead, or let these heads follow the template.

**B2: our own fee sums still print in the BCA heads.**
- **MATS:** "₹90,000" appears in the hub title and description and in 7 spec-page heads (bca-factfix-head-pins.ts `:136-161`).
  - FIX-LOG A says ₹90,000 was our own 3 x ₹30,000 and deletes it from feeBreakdown.bca. The body no longer prints it.
  - R2: "the unsourced figure must stop printing on BCA pages".
- **SPPU:** "₹1,31,160" appears in the hub and /bca/general heads (`:175-181`).
  - The SPPU sheet, row R2, marks it as 3 x ₹43,720, a derived sum.
  - The tip body and the Course offer now say ₹43,720 tuition per year, so the title contradicts the page.

**B3: per-period BCA fees are labelled as totals on pages outside BCA.** This is not in FIX-LOG.
- **/fees:**
  - **The row:** Gujarat's row now shows "Total Fee ₹12,000–₹13,125 (BCA)" (app/fees/page.tsx:62-77). It sorts first, as if it were the cheapest university.
  - **The count:** the lede and ItemList count rise from 62 to 63 "published total fees" (`:91`, `:231`, `:270`).
  - **Why:** a labelled fee with modes is not caught by isListOnlyLabelled, so it counts as a total. ₹12,000–₹13,125 is a range we built from a first-year figure and a per-year figure.
  - **The head:** the meta stays at 61 because of the head freeze.
- **University profile pages, prerendered:** the "All Programs" sidebar (components/UniversityPageClient.tsx:920, feeShort) prints the bare figure with no period:

  | University | Sidebar shows | What the figure is |
  |---|---|---|
  | DBAOU | BCA ₹7,500 | per semester |
  | Jamia | ₹16,500 | per semester |
  | ADBU | ₹25,000 | per semester |
  | CHARUSAT | ₹50,000 | per year |
  | VGU | ₹44,000 | per year |
  | SPPU | ₹43,720 | per year |
  | Gujarat | ₹12,000–₹13,125 | first year and later years |
  | Hindustan | ₹19,500–₹39,000 | per semester and per year |

  In the same list, the MBA and BBA rows are totals.
- **The profile BCA tab (client side, checked by clicking it in Playwright):**
  - The "Total Fee" tile (`:354`) shows ₹7,500 for DBAOU.
  - The FAQ (`:163`) says "The total fee for Dr. Babasaheb Ambedkar Open University Online BCA is ₹7,500 per semester for the complete program. Semester-wise payment is available. Scholarships and bank tie-ups may reduce the final cost". The same happens for Gujarat, Hindustan, Jamia and CHARUSAT.
  - The sentence contradicts itself, and the payment and bank tie-up lines have no source.
  - This FAQ is not in any prerendered FAQPage. I checked: 0 matches in the server HTML.
- **Fix:** carry the period label wherever formatExactFeeShort feeds a "Total Fee" slot. Alternatively, skip labelled-with-modes BCA fees in /fees and on the profile, as isListOnlyLabelled does for list-only fees.

## Results per check

**1. Heads (FAIL on B1).**
- **Scope:** headdiff over 2,204 html files compared title, description, robots, canonical, og:title, og:description and H1. The tip has 0 files that integ lacks. 61 files exist only in integ: 60 retired BCA spec pages, now redirects, and the Mumbai /bca not-found shell.
- **Intended robots flips, all present:**
  - The GLS, Shobhit and KSOU BCA hubs go from index to noindex, and so does KSOU /bca/computer-applications.
  - The GLS and Shobhit specs are retired, so they redirect.
  - The Hindustan BCA hub now renders, noindex. Its title, description, canonical and H1 are new, and the pinned description is sourced. Its H1 template still says "Fees, Placement, Syllabus & Reviews" (N8).
- **Other diffs:**
  - KSOU's description changed to the gated sentence, which is correct.
  - The 24 B1 pages.
  - The Mumbai /bba, /mba and /mca title changed. These are 404 not-found shells on both builds, and the title follows R7.
- **Mumbai profile:** the title and robots are unchanged.

**2. Non-BCA pages (FAIL on B3).**
- **Method:** I compared 4,132 non-BCA html and rsc files. The normaliser removes the buildId, asset paths, hashes and client-reference rows, and unescapes the RSC payload.
- **Payload-only differences:** every non-BCA file differs only in the RSC payload. The first cause is a webpack chunk id that moved (1278 to 5109). The second is the site-wide programme-fee map gaining BCA entries, for example ADBU "BCA":"₹25,000".
  - After stripping BCA keys from the payload (`"BCA":{...}`, `"bca":{...}`, `"BCA":"..."` and the empty feeBreakdown left behind), **3,999 files are identical**.
  - 88 files differ in the payload only. They are serialised university records carrying feeExtras.bca source/checkedOn, a spec-URL map losing retired BCA slugs, or the /fees cells. None of this is visible text or JSON-LD.
  - **45 files differ in visible text.**
- **The visible differences, all from BCA data:**
  - Profile "Specialisations in Other Programmes" lists lose the removed BCA specs. This follows R4.
  - Profile "All Programs" rows gain BCA fees (B3).
  - MATS loses ₹90,000.
  - /fees: B3.
  - /programs: the BCA count goes from 57 to 56 universities. /universities and /tools/university-comparison drop BCA from Mumbai (R7).
  - The KSOU /bba and /mba programme link lists drop the gated BCA.
  - compare/amity-vs-lpu-bca: LPU specialisations go from 3 to 0 (R4).
- **JSON-LD:** among these pages it differs on /fees (63), on the Mumbai profile (BCA offer removed) and on the GLA, Mody and SRMIST profiles ("Each program has multiple specialisations" is dropped).

**3. Guides (PASS).**
- **Rendering:** all 45 guide hubs render 6 to 8 guide H2s, and the overview text is present on every one.
- **FAQPage:** each hub has exactly one FAQPage. Every guide FAQ question is in it with an identical answer, every question is visible, and there are 0 duplicate questions (guidecheck.txt).
- **Spec pages:** 35 of 35 spec pages with a guide specSlug render the "{spec} in the {uni} BCA" section.
- **Guide JSON scan (own regexes):**
  - 0 fees: the one "fee" hit is "feedback".
  - 0 salaries or packages and 0 placement claims: the one "100%" hit is "100% online".
  - 0 em dashes, 0 filler words, 0 "Edify".
  - Employer names appear only as product names in syllabus or learning text (Oracle lab, Google Sheets).
  - "From home" or "anywhere" appears only for Mangalayatan, MUJ and SGT, which their brochures support, and Parul, whose FAQ PDF supports it.
- **Rendered scan of 138 BCA pages:**
  - "Exams Online" in QuickFacts appears on 31 pages, all from a sourced guide examMode (14 universities checked).
  - "Online assessments." (Symbiosis) and "exams are online" (Gujarat) also come from sourced guide values.
  - "identical to an on-campus degree" remains only in the SampleCertificate card, which the inventory rates OK.
- **Spot-check against the verify sheets:**
  - Hubs: CHARUSAT, Hindustan, IGNOU, Gujarat, Jamia, Mangalayatan, KL, plus the copy read of Amity, Uttaranchal and SRHU.
  - Spec text: SGT (5 tracks against the brochure note), KL (4 baskets), JAIN, and the SGT ai-machine-learning page as rendered.
  - Every fact traced to a FOUND row or a sheet note. One example: KL's "strong grasp of mathematics" is the note at line 28 of the KL sheet.

**4. Redirects (PASS).**
- **The 187 new rules:** lib/data/redirects.json gained 187 rules and lost 0. All are /universities/{id}/bca/{slug} to /universities/{id}/bca, permanent.
- **curl -I on next start:** 187 of 187 return 308 to the right hub, and all 27 destination hubs return 200.
- **Mumbai:** /bca, /bca/general and /bca/data-science return 308 to /universities/university-of-mumbai-online. All three were 404 on integ.
- **Sitemap:** no retired URL is in sitemap.xml (0 of 187).
  - The tip sitemap drops 44 BCA spec URLs and 3 gated hubs (GLS, KSOU, Shobhit), and adds nothing.
  - Non-BCA lastmods are unchanged.
- **No new 404s:** I tested all 206 BCA URLs known to integ (sitemap, prerendered html and valid-urls) on both servers. 142 return 200 on both, 60 go from 200 to 308, and 0 go from 200 to 404. Madurai Kamaraj /bca stays 404, as before.

**5. Fees (FAIL on B2 and B3).**
- **Small universities:** rendered `getExactFee(u,'BCA')` matches the verify sheets for all 15 with a new fee:
  - Totals: Mangalayatan ₹70,000; GGV ₹1,47,200; Mysore ₹52,875; DBRAU ₹63,500; SRHU ₹97,000/₹89,000/₹85,000; SRM Sikkim ₹1,17,000 and ₹19,500 per semester; Shobhit ₹75,000, plus exam ₹3,000 a year and admission ₹500.
  - Per year: Hindustan ₹39,000 (and ₹19,500 per semester); CHARUSAT ₹50,000; VGU ₹44,000; SPPU ₹43,720, plus exam ₹3,940 and registration ₹1,000.
  - Per semester: DBAOU ₹7,500; ADBU ₹25,000; Jamia ₹16,500.
  - Gujarat: ₹13,125, then ₹12,000 a year.
  - The hub fee rows carry these labels.
- **Suppressed:** MATS prints no fee in the body. GLS, Mody, SAGE, CSJMU, VTU and KSOU rendered null before and still do.
- **Majors:** the BCA fee fields of 24 majors (programFees.bca, programDetails.BCA.fees, feeBreakdown.bca, feeExtras.bca, feeMin/feeMax, emiFrom) and their rendered fees are identical to integ. lib/fee-plans.ts is unchanged. The only lib/data.ts fee-field addition is Hindustan's new `fees: 'Not published'`.
- **Unsourced lines:** none of the 15 hubs shows a lending-partner, "Study Material: Included" or EMI line.
- **What fails:** the heads in B2, and the profile and /fees presentation in B3.

**6. Layout (PASS).**
- **Tool:** Playwright, because the chrome-devtools MCP was not loadable in this session (no ToolSearch). I checked desktop 1366px and mobile 375px on the CHARUSAT, IGNOU and Amity hubs and the SGT /bca/ai-machine-learning spec page.
- **Horizontal scroll:** none. scrollWidth equals clientWidth at 375 on all four pages. The only elements wider than the viewport are the intentional `edify-marquee-track` ticker and its spans.
- **Console:** the only errors are from tawk.to, a CORS error on the third-party chat embed. There are 0 page errors.
- **Readability:** clipped 375px views of "CHARUSAT BCA at a glance" and IGNOU "BCA subjects by semester" read cleanly.
- **Lighthouse 12** (mobile, local, CHARUSAT BCA hub):

  | Build | Performance | Accessibility | SEO | LCP | TBT | CLS |
  |---|---|---|---|---|---|---|
  | Tip | 54 | 97 | 100 | 4.0 s | 2,620 ms | 0.045 |
  | Integ | 56 | 97 | 100 | 3.9 s | 2,210 ms | 0.045 |

  The only accessibility miss is color-contrast, the same on both builds. There is no meaningful regression.

**7. Gates (PASS).**
- **Pre-commit:** `sh .husky/pre-commit` in the clean tip checkout printed "pre-commit: all checks passed" with HOOK EXIT 0, through typecheck:scripts (52 steps). Before running it, I reverted the build's prebuild drift, which was line endings only on 13 generated files. The working tree was clean afterwards.
- **Guide gate self-test:** `npx tsx scripts/check-bca-guides.mjs --self-test` exited 0 with "83 injected defects caught, 2 warnings raised, 16 reader-safe controls accepted, fee leak blocked, page helpers OK, 6 bad profile eligibility values refused, clean fixture passes".
- **Guide gate full run:** 45 files clean.

**8. Copy (PASS, with notes).**
- **Rendered scan of 138 BCA pages:** 0 em dashes, 0 "Edify"/"EdifyEdu" brand, 0 "Furthermore/Moreover/Additionally". "Unlock" appears 38 times, all in the site-wide "Unlock Your edifyedu.in Coupon" widget (54 on integ). That widget is template, not BCA text.
- **Guides read end to end:** CHARUSAT, IGNOU, Amity, Uttaranchal, SRHU, Hindustan, Mangalayatan, KL, Gujarat and Jamia. They read naturally and stay specific: course codes, semester placement, credit loads, centre versus online exams, exit options.
- **Openings:** the "You ..." fit bullets recur, but that is the bullet format.
- **Careers text:** this is the weakest part. It is a generic "junior software, web or IT jobs, then an MCA" line in most files (N7).

## Non-blocking findings

- **N1:** the hero "Programme fee" shows a range built from mixed periods: Hindustan "₹19,500–₹39,000" (per semester and per year), Gujarat "₹12,000–₹13,125" (lib/fees.ts:422-431 formatExactFeeShort). The label follows on the hub. The same token feeds B3.
- **N2:** SectionClasses prints "Live online sessions with faculty." (components/SectionClasses.tsx:19) on 132 BCA pages.
  - On DBAOU this sits on the same page as the guide line "mentions no live online classes".
  - CHARUSAT's sheet lists recorded lectures only.
  - This is pre-existing (196 pages on integ) and is an R5 residual.
- **N3:** the pinned heads keep spec counts that are now false: GLA "3+" (now 1), Galgotias "2+" (1), LPU "3+" (0), GLS "3+" (0), Chandigarh "1+" (0), MATS "6+". This is a title freeze by design, but it is a factual drift worth listing for Rishi.
- **N4:** MUJ /bca/general-management is indexed. R4 says General Management on a BCA "is always wrong". It is kept from Rishi's chart, and MUJ sheet row 5 says the page does not offer it. Flag it for Rishi; do not change it.
- **N5:** GLS /bca/web-development renders 200 noindex. It is not in GLS's BCA data, not redirected and not in the sitemap. It is the same on integ.
- **N6:** the Gujarat hub prints duration "4 Years" (lib/data.ts, sourced to sheet row 4). The guide shows a 6-semester syllabus and deliberately omits duration. Both are sourced, but a reader sees them disagree.
- **N7:** the guide careers role lists are generic, and the "Sources checked: {domain}" note under them names a page that lists no roles. Examples: CHARUSAT (careerSupport is empty in the sheet), Gujarat, Amity and Mangalayatan. The "not placement results or promises" disclaimer limits the risk.
- **N8:** the Hindustan hub H1 template says "Fees, Placement, Syllabus & Reviews" on a page with no placement or review data. The page is noindex.

## Screenshots for Rishi

All are in C:\Users\91706\AppData\Local\Temp\claude\20de6f93e99d69dc\bc3bca01-1f4b-47ae-b997-45ac5c311ae9\scratchpad\qa-final\:
- universities_charusat-university-online_bca-desktop.png and -375.png
- universities_ignou-online_bca-desktop.png and -375.png
- universities_amity-university-online_bca-desktop.png and -375.png
- universities_sgt-university-online_bca_ai-machine-learning-desktop.png and -375.png
- clip-charusat-glance-375.png and clip-ignou-subjects-375.png (guide sections at 375px)
