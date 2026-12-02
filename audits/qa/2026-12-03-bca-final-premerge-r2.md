# QA: BCA enrichment branch, final pre-merge, round 2 (3 Dec 2026)

- **Branch:** claude/bca-enrichment-8ae5aa at 853b36e0. That commit merges integ/2026-11-28 f7805686 into the BCA work; the fix commit is cfb584ec.
- **Compared against:** integ/2026-11-28 at f7805686, built in a temporary worktree.
- **Scope:** local only. Nothing was pushed, merged or deployed, so there is no live check.
- **Method:**
  - I built both trees with `npm run build`. Both exited 0: the tip has 2,239 static pages and integ has 2,300.
  - I ran `next start` on ports 3135 (tip) and 3136 (integ).
  - I compared all 2,204 shared prerendered html files on these head fields: title, description, robots, canonical, og:title, og:description and H1.
  - I compared all 4,132 non-BCA html and rsc files three ways: visible text, JSON-LD and the RSC payload. The payload comparison used the round-1 normaliser with BCA keys stripped.
  - I used Playwright to click through the client-side profile BCA tab.
  - I ran the full `.husky/pre-commit`.
- **Build drift:** `git diff --ignore-cr-at-eol --stat` was empty after the build. 11 prebuild files had line-ending changes only, and I restored all of them:
  - lib/canonical-slugs.json
  - lib/data/valid-urls.json
  - programme-allowlist for ba, bba, bcom, bsc, ma, mba, mca, mcom and msc
  
  No file changed for real. The worktree is clean apart from this report, which is untracked and not committed.
- **Clean-up:**
  - I stopped both servers. Ports 3135 and 3136 are free.
  - I removed the integ junction with `cmd /c rmdir`, and Test-Path returned False before `git worktree remove --force`.
  - The shared node_modules is intact: 417 entries, the same count from the branch junction.
- **Evidence:** everything is in the session scratchpad folder r2/. It holds:
  - the build logs, headdiff.txt, cmp-nonbca-strip.json and visdiff.txt;
  - tab2.out, redir.txt, guidecheck.txt and precommit.log;
  - the screenshots, in shots/ and shots-integ/.

## Verdict: FAIL

One blocker remains. B3 is only partly closed. On the client-rendered profile BCA tab, two of the three fee tiles still label a per-semester or per-year fee "Total Fee(s)". On integ, those tiles showed the counsellor line, so this branch introduces the problem. Everything else passes.

| # | Check | Result |
|---|---|---|
| 1 | B1: counsellor wording, gated DEB claims, spec counts, title-only pins | PASS |
| 2 | B2: derived fee sums in titles; title diffs vs integ | PASS |
| 3 | B3: /fees, sidebar, hero, profile BCA tab | **FAIL** (F1) |
| 4 | Merge resolutions: SectionAbout, UniHero, Mysore, baseline | PASS |
| 5 | Non-BCA pages vs integ | PASS, with one non-BCA finding (F2) |
| 6 | Gates, page set, redirects | PASS |
| 7 | Spot checks: guides, em dashes, brand | PASS |

## Blocking finding

**F1: two profile tiles still call a per-period BCA fee "Total Fee(s)".**

The stat tile at components/UniversityPageClient.tsx:361 is fixed and reads "FEE ₹7,500 per semester". Two other tiles on the same tab still say "Total Fee(s)":

- **Programme card:**
  - Code: components/UniversityPageClient.tsx:552, `{ label: 'Total Fees', value: feeText(displayProgram) ?? ... }`.
  - /universities/dr-babasaheb-ambedkar-open-university-online, BCA tab: "TOTAL FEES ₹7,500 per semester".
  - /universities/gujarat-university-online, BCA tab: "TOTAL FEES ₹13,125 first year; ₹12,000 a year from the second year".
  - The same happens for Hindustan ("₹39,000 per year; ₹19,500 per semester"), Jamia ("₹16,500 per semester, admission and examination fees included") and CHARUSAT ("₹50,000 per year").
- **Gated fee strip:**
  - Code: components/GatedContent.tsx:92, `{ icon: '💰', label: 'Total Fee', value: feeLabel || FEE_FALLBACK }`. It is fed from components/UniversityPageClient.tsx:802, `feeLabel={feeText(displayProgram)}`.
  - DBAOU: "Total Fee ₹7,500 per semester".
  - Gujarat: "Total Fee ₹13,125 first year; ₹12,000 a year from the second year".
- **Integ comparison:** on integ f7805686, both tiles on DBAOU read "Contact our counsellor for current fee details". The per-period-as-total label is therefore new in this branch. The FIX-LOG for cfb584ec covers only the :361 tile and the FAQ.
- **Screenshots (scratchpad r2/shots/):**
  - dr-babasaheb-ambedkar-open-university-online-tile-0-0.png and -tile-1-0.png
  - gujarat-university-online-tile-0-0.png and -tile-1-0.png
  - The integ control is shots-integ/dr-babasaheb-ambedkar-open-university-online-tile-*.png.
- **Fix:** apply the same `feePerPeriod(displayProgram) ? 'Fee' : ...` switch at :552. Then pass a label, or the perPeriod flag, into GatedContent for :92.

Everything else in B3 passes:

- **The FAQ on all six profiles clicked:**
  - DBAOU, Gujarat, Hindustan, Jamia and CHARUSAT read "… publishes the BCA fee per period, not as a programme total: ₹7,500 per semester. Confirm the full fee for the whole programme, and how it can be paid, with the university before you apply."
  - On those tabs, "bank tie-up", "Semester-wise payment" and "for the complete program" are all absent.
  - The Mysore control correctly says "₹52,875 for the complete program", because that figure is a whole-programme total.

## Results per check

**1. B1 (PASS).**
- **Pins:** lib/seo/bca-factfix-head-pins.ts holds 19 entries, every one `title:` only. No `description:` key remains.
- **Script over all 138 prerendered BCA pages** (scratchpad r2/b1.mts):
  - 0 pages contain "verified by our counsellor" in the head or body. The string appears in 0 files anywhere in .next/server/app.
  - 0 heads (title, description, og and twitter) on GLS, Shobhit or KSOU BCA pages claim UGC-DEB approval. The GLS and Shobhit hubs and GLS /bca/web-development now read "edifyedu.in cannot confirm that GLS University holds UGC-DEB entitlement for an online BCA this session…". KSOU /bca/computer-applications reads "…fees on request, NAAC A+." with no approval sentence.
  - 99 "N+ specialisations" figures appear in BCA heads, and all 99 equal programDetails.BCA.specs.length. There are 0 mismatches.

**2. B2 (PASS).**
- **Derived sums:** no `<title>` anywhere carries MATS ₹90,000 or SPPU ₹1,31,160. The other "₹90,000" titles belong to the Vignan MBA, GGSIPU BBA, JSS BBA and Marwadi BBA fees, and they are identical on integ.
- **Title differences vs integ, 9 in total, all BCA-attributable:**
  - /universities/mats-university-online/bca: "MATS University Online BCA Fees 2026: ₹90,000 | edifyedu.in" becomes "MATS University Online BCA 2026 | edifyedu.in" (B2).
  - mats …/bca/ai-ml and …/bca/data-science: the ": ₹90,000" is dropped (B2).
  - /universities/savitribai-phule-pune-university-online/bca: becomes "SPPU Online BCA 2026: NAAC A++ [Review] | edifyedu.in" (B2).
  - sppu …/bca/general: becomes "SPPU BCA General 2026: UGC-DEB Approved | edifyedu.in" (B2).
  - /universities/hindustan-institute-technology-online/bca: becomes "Hindustan Institute Online BCA 2026 | edifyedu.in". This hub is new and noindexed.
  - /universities/university-of-mumbai-online/{bba,mba,mca}: "(MA, BBA, BCA, Fees 2026)" becomes "(MA, BBA, MBA, Fees 2026)". These are 404 not-found shells on both builds (curl: 404 and 404), and the change follows R7, which removed the Mumbai BCA.
- **Non-BCA titles:** no title of a non-BCA indexable page changed.
- **Note N1, not blocking:** the ₹90,000 and ₹1,31,160 figures still live in lib/data.ts: lib/data.ts:9972 for MATS `programDetails.BCA.fees: '₹90,000'` and lib/data.ts:6663 for SPPU `'₹1,31,160'`.
  - Both are serialised into the RSC payload of many pages, but no visible text prints either figure.
  - The only visible ₹1,31,160 is the pre-existing blog table at /blog/online-bca-fees-india-2026-compared (lib/blog.ts:3377, "Rs 1,31,160"). It is identical on integ.
  - Integ also printed ₹1,31,160 in the SRM Sikkim BCA peer table. The tip no longer does.

**3. B3 (FAIL on F1; the rest passes).**
- **/fees:**
  - The published-total count reads "Published total fee for 60 of 143 UGC-DEB approved universities". The CollectionPage description reads "Published total fees for 60 of 143…".
  - Integ f7805686 shows the same 60. The brief's 62 is the figure from the old fcfc6a1e base. The branch adds no total, so this passes.
  - The rows for Gujarat, CHARUSAT, DBAOU, Hindustan, Jamia, VGU, ADBU and SPPU are byte-identical to integ. Six of them show "On request". ADBU shows its MBA ₹96,000 total and SPPU shows "₹1,25,160 (BBA)". None shows a BCA per-period figure, and the sort is unchanged.
  - The title "Online MBA & Degree Fees 2026: 125 Universities Compared" is unchanged vs integ.
- **Per-period fees across the site:** a script over every university and programme finds exactly 8 per-period fees, all BCA: DBAOU, Gujarat, CHARUSAT, VGU, ADBU, SPPU, Jamia and Hindustan. No MBA, BBA or MCA fee matches.
- **Profile "All Programs" sidebar:** the period is printed. "₹7,500 per semester", "₹13,125 for the first year", "₹39,000 per year", "₹16,500 per semester", "₹50,000 per year", "₹44,000 per year", "₹43,720 per year", "₹25,000 per semester".
- **Hero:**
  - No mixed-period range remains. Hindustan reads "Programme fee ₹39,000 per year" with the detail "₹39,000 per year; ₹19,500 per semester".
  - Gujarat reads "Programme fee ₹13,125 for the first year" with the detail "₹13,125 first year; ₹12,000 a year from the second year". The old ₹19,500–₹39,000 and ₹12,000–₹13,125 spans are gone.
- **Profile BCA tab:** see F1. The top stat tile reads "FEE".
- **Note N2, not blocking:** the BCA hub Course JSON-LD Offer carries the per-period amount as `price`. For example, DBAOU /bca has `"price":"7500","description":"₹7,500 (per semester)"`, and the same pattern applies to Jamia 16500, CHARUSAT 50000, SPPU 43720, ADBU 25000 and VGU 44000. The description names the period, but a parser reads `price` as the course price. Consider a priceSpecification with a unit, or omitting price for per-period fees.

**4. Merge resolutions (PASS).**
- **SectionAbout:**
  - Chandigarh /bca, /bba, /mba and /mca all read "The university was graded NAAC A+ (cycle 1, declared 09-09-2019); still on NAAC's 14-08-2025 list; check naac.gov.in". Dayalbagh /bba and Shiv Nadar /mba are dated the same way.
  - "capstone" appears 0 times across all BCA pages.
  - Code: components/SectionAbout.tsx:153-163 and :169.
- **Note N3 (integ, not this branch):** /universities/devi-ahilya-vishwavidyalaya-online/mba reads "The university holds NAAC A+ accreditation". That text comes from the mode-unverified branch at components/SectionAbout.tsx:97, which does not call naacDatedGrade. It is identical on integ and is outside this merge.
- **UniHero:** spec metas use naacAccreditedFor. Chandigarh MBA and BBA spec pages read "UGC DEB approved. NAAC A+ (cycle 1, declared 09-09-2019);…". Amity BCA specs read "UGC DEB approved. NAAC A+ accredited." Code: components/UniHero.tsx:99.
- **Mysore:**
  - /universities/university-of-mysore-online/bca reads "Programme fee ₹52,875 programme fee, whole programme" (lib/data.ts:4033).
  - /mba reads "Total Fees ₹68,625" (lib/data.ts:4037-4038).
  - Every rupee figure on the Mysore MBA hub is identical to integ.
- **Baseline:** data/fee-mismatch-baseline.json has rule4a 12 and rule4b 36, with totalSuppressed 195 (integ has 196 and 38). `check-fee-baseline` printed "OK (195 suppressed, unchanged from baseline)".

**5. Non-BCA pages (PASS, with F2).**
- **Method:** 4,132 non-BCA files compared. With BCA keys stripped from the payload, 3,996 are identical in every view.
- **The 90 payload-only differences** are serialised university records losing feeExtras.bca source/checkedOn (SPPU and Shobhit MBA, MCA and BBA hubs and specs) and spec-URL maps changing BCA slugs. None of them is visible text or JSON-LD.
- **The 46 visible differences, all BCA-attributable except F2:**
  - **/fees:**
    - The Mumbai row loses its "BCA" chip and shows "MCA" instead of "+1" (R7).
    - The BCA filter count goes from 59 to 58.
    - The published-total count does not change: 60 on both builds.
  - **The 8 profile sidebar period labels** listed under B3.
  - **New BCA totals in profile sidebars:**
    - DBRAU ₹63,500
    - GGV ₹1,47,200
    - Mangalayatan ₹70,000
    - Shobhit ₹75,000
    - SRM Sikkim ₹1,17,000
    - SRHU ₹85,000–₹97,000
    - Mysore ₹52,875
    - MATS goes from ₹90,000 to the counsellor line.
  - **Note N4:** the Shobhit profile now prints a BCA fee (₹75,000) for a BCA whose hub is gated noindex because no current DEB online BCA entry exists. The fee is sourced, but the reader sees a price for a programme we say we cannot confirm.
  - **Profile "Specialisations in Other Programmes" lists** lose the retired BCA specs (R4). This affects 21 profiles.
  - **Profile FAQPage JSON-LD** drops "Each program has multiple specialisations." on GLA, Mody and SRMIST. The Mumbai profile loses its BCA Offer, and its FAQ says "4 online programs".
  - **Other listing pages:**
    - /programs: the BCA count goes from 57 to 56 universities.
    - /universities: the Mumbai BCA chip is dropped.
    - /tools/university-comparison: the Mumbai list now reads "MA, BBA, MBA, MCA".
    - /compare/amity-vs-lpu-bca: LPU specialisations go from 3 to 0.
  - **KSOU /bba and /mba** drop the "Online BCA at Karnataka State Open University (KSOU) →" link to the gated hub.
  - **Mumbai /bba, /mba and /mca** 404 shells: title only (see B2).
- **Profile head descriptions:** 19 profiles change only the "N+ specialisations" count, for example Jamia 32+ to 26+ and Mody 41+ to 35+, as FIX-LOG states. Hindustan's also adds "BCA" to the course list.
- **MBA, BBA and MCA hub and spec pages:** none differs in title, description, robots, canonical, visible text or JSON-LD, apart from the KSOU and Mumbai cases above.
- **F2, non-BCA, not blocking:** the post /blog/online-mba-uttar-pradesh-2026 differs from integ.
  - Visible text changes from "Last updated 2 December 2026" to "Last updated 3 December 2026".
  - The Article JSON-LD changes from `"dateModified":"2026-12-02"` to `"dateModified":"2026-12-03"`.
  - Code: lib/blog.ts:41431, `updatedAt: '2026-12-03'`.
  - The post content is identical to integ. The merge bumped the date only to satisfy check-blog-updated-at (FIX-LOG merge entry).
  - When this branch merges into integ, the post will claim a fresh update it did not receive. Before merging, restore `'2026-12-02'`. The gate should not fire, because only the date changes against HEAD; I did not test this. Otherwise, record it as accepted.

**6. Gates, page set, redirects (PASS).**
- **Full hook:** `sh .husky/pre-commit` in the tip worktree printed "pre-commit: all checks passed" and HOOK EXIT 0, across all 52 steps through typecheck:scripts. The worktree was clean afterwards, with nothing staged or modified.
- **check-bca-guides:**
  - `npx tsx scripts/check-bca-guides.mjs --self-test` printed "83 injected defects caught, 2 warnings raised, 16 reader-safe controls accepted, fee leak blocked, page helpers OK, 6 bad profile eligibility values refused, clean fixture passes".
  - `npx tsx scripts/check-bca-guides.mjs` printed "45 file(s) clean".
- **Page set:**
  - The tip has 0 prerendered pages that integ lacks.
  - Integ has 61 that the tip lacks: 60 retired BCA spec pages and the Mumbai /bca shell.
  - lib/data/valid-urls.json drops 48 URLs vs integ and adds 0. All 48 are /bca URLs, and 0 non-BCA URLs were added or removed.
- **curl -I on the built tip server:**
  - /universities/university-of-mumbai-online/bca: 308 Permanent Redirect, location /universities/university-of-mumbai-online.
  - /universities/university-of-mumbai-online/bca/general: 308, location /universities/university-of-mumbai-online.
  - /universities/gls-university-online/bca/data-science: 308, location /universities/gls-university-online/bca, which returns 200.
  - /universities/mody-university-online/bca/ai-ml: 308, location /universities/mody-university-online/bca, which returns 200.
  - Next emits 308 for `permanent: true`. That is the permanent-redirect status the brief calls 301.
  - Integ returns 404 for Mumbai /bca.

**7. Spot checks (PASS).**
- **Guides:** all 45 guide hubs render. CHARUSAT shows 7 guide H2s, IGNOU 7 and SGT 8. Each has one FAQPage, 0 guide FAQs missing from the JSON-LD or the page, 0 answer mismatches and 0 duplicate questions (guidecheck.txt).
- **Copy:** a visible-text scan of all 138 BCA pages found:
  - 0 em dashes;
  - 0 "Edify" or "EdifyEdu" brand mentions;
  - 0 "Furthermore", "Moreover" or "Additionally".
  
  "Unlock" appears 38 times, all in the site-wide "Unlock Your edifyedu.in Coupon" widget template.

## Process note

- To list the per-period fees, I briefly put a throwaway script, zz-qa-pp.mts, in the worktree root, ran it and deleted it. It was never staged. All other scripts ran from the scratchpad.

## Before merge

1. Fix F1 at components/UniversityPageClient.tsx:552 and components/GatedContent.tsx:92, or the call at :802. Then re-click the BCA tab on DBAOU and Gujarat.
2. Decide on F2: revert the blog date to 2026-12-02, or accept it and record that in the fix log.
3. Optional: N2 (the Offer price for per-period fees) and N4 (the Shobhit gated BCA fee on the profile).

**FAIL**

## R3: re-check of 24810e4f (F1 and F2 fixes), 3 Dec 2026

- **Build:**
  - Tip 24810e4f.
  - `npm run build` exited 0 and generated 2,239 static pages.
  - The 11 prebuild files had line-ending changes only (`git diff --ignore-cr-at-eol` was empty). I restored them with `git checkout --`.
  - Before building, I copied the 2,204 prerendered html files of the 853b36e0 build into the scratchpad (r3/snap853) to use as the regression baseline.
- **Server:** `next start` on port 3135, stopped afterwards.
- **Shared node_modules:** untouched (417 entries).
- **Evidence:** scratchpad r3/. It holds tiles3.out, headdiff-853.txt, cmp853.json and shots/*-card.png.

**1. F1 fix (PASS).** I clicked the BCA tab in Playwright.

| Profile, tab | Programme card (UniversityPageClient.tsx:552) | Fee strip (GatedContent.tsx:92) | Stat tile (:361) |
|---|---|---|---|
| DBAOU, BCA | "FEES ₹7,500 per semester" | "Fee ₹7,500 per semester" | "FEE ₹7,500 per semester" |
| Gujarat, BCA | "FEES ₹13,125 first year; ₹12,000 a year from the second year" | "Fee ₹13,125 first year; ₹12,000 a year from the second year" | "FEE ₹13,125 for the first year" |

- **Screenshots:** r3/shots/dr-babasaheb-ambedkar-open-university-online-BCA-card.png and gujarat-university-online-BCA-card.png.
- **Fee strip evidence:** the strip sits inside the gated card, and a screenshot showed only its lower half (the email form), not the strip. Its label is therefore taken from the rendered DOM text instead (tiles3.out).

**2. Controls (PASS).**
- **Mysore, BCA:** the fee is a whole-programme total, not per-period. The card reads "TOTAL FEES ₹52,875", the strip "Total Fee ₹52,875" and the stat tile "TOTAL FEE ₹52,875".
- **Amity, MBA:** unchanged. The card reads "TOTAL FEES ₹2,07,000–₹2,25,000" and the strip "Total Fee ₹2,07,000–₹2,25,000", with EMI from ₹8,906/mo.
- **MATS, BCA:** the fee is suppressed. The card, strip and stat tile all read "Total Fee(s): Contact our counsellor for current fee details".
- **Screenshots:** r3/shots/university-of-mysore-online-BCA-card.png, amity-university-online-MBA-card.png and mats-university-online-BCA-card.png.

**3. F2 fix (PASS).**
- `git rev-parse 24810e4f:lib/blog.ts` and `f7805686:lib/blog.ts` both return cb90a460bb22778031694744daa8ee1adbc50598, so lib/blog.ts is byte-identical to integ.
- The rendered /blog/online-mba-uttar-pradesh-2026 reads "Last updated 2 December 2026" with `"dateModified":"2026-12-02"`.
- Its visible text and JSON-LD dump is identical to the integ f7805686 dump from R2 (r2/vd/base).

**4. Regression vs the 853b36e0 build (PASS).**
- **Heads:** all 2,204 prerendered pages compared on title, description, robots, canonical, og:title, og:description and H1, with 0 differences.
- **Visible text and JSON-LD:** exactly 1 page differs, /blog/online-mba-uttar-pradesh-2026, which is the intended date restore. JSON-LD differs on no other page.
- **Profile pages:** all unchanged in the prerendered html. The F1 labels render only after the tab click.
- **Snapshot-only files:** the snapshot also holds 10 html files the new build lacks: the DBAOU, Gujarat, Jamia and Mysore /bcom, /mcom, /ba, /ma and /msc pages. These are runtime ISR caches written while R2's Playwright session browsed the server, not build output. The R2 build listed exactly 2,204 files.

**R3 verdict: PASS.** F1 and F2 are fixed, and nothing else changed vs 853b36e0. N1 to N4 from R2 remain open and do not block the merge.

**PASS**
