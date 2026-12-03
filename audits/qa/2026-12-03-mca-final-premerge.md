# QA: MCA branch, final pre-merge re-QA (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0 at 7fe2cfb6. It contains the integ/2026-11-28 merge at dd4ab4d1.
- **Base for every diff:** dd4ab4d1 (integ tip).
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check and no Vercel cache check.
- **Reviewer:** independent. I did not write this work, and I did not edit or commit in the MCA worktree.

**Method**
- I made two clean detached worktrees in the session scratchpad: qa-final (7fe2cfb6) and qa-final-base (dd4ab4d1).
- Each had node_modules junctioned and audit-data copied in.
- In each I ran `npm run prebuild` (both exit 0) and then `next build` (both exit 0).
- I served each with `next start` (head on :3101, base on :3102) and fetched the same 2,082 paths from both: every URL in either valid-urls.json, all 90 MCA redirect sources in redirects.json, and the gated and Shobhit paths.
- For each response I recorded status, Location, title, robots, canonical, description, H1, every JSON-LD block, the visible text (scripts and styles stripped) and the hrefs.
- I ran the full `.husky/pre-commit` by hand in the head checkout.
- I re-fetched one official page (GNDU) headless with WebFetch. No block was met.

## Verdict: FAIL

The two prior blockers are fixed in the places they named: the /programs cards, FAQ and table header, and the gated universities on /programs/mca. URLs, titles, byte-identity, gates and house style all pass.

Two surfaces still treat a per-period fee as a programme total:
- the profile FAQ and Course schema (F1, High);
- the /programs Course schema price (F2, Medium).

That fails acceptance item 2 and the brief's trap 3.

## Results per acceptance item

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Earlier findings fixed or accepted | **PASS with gaps (F1, F3)** | **Pipeline F1:** KL, Parul, ADBU, Jamia and SMU hubs print the neutral line, with 0 profile eligibility blocks. **Pipeline F2:** the old Guru Kashi, BSAR and BVP exam strings count 0. **Pipeline F3:** 72 `*-online-mca-2026-12.md` sheets and 78 `audits/verify/mca/*` files are tracked. **Pipeline F4:** "1+ specialisations" appears in 0 hub descriptions. **Pipeline F5:** "a MCA" appears 0 times. **Pipeline F6:** 0 `sameAs` to our own URL. **Pipeline F7:** FAANG and VLSI 0; the "PSU recruitment portals" line falls from 66 MCA pages to 0. **Fact QA F1-F6:** checked in the JSON. Kurukshetra and Jamia no longer say "from home". Vignan has no elective count. Parul eligibility is deleted. DBRAU and JAIN comparatives are gone. **Fact QA F7:** de-templated. **Fact QA F8:** a note only. **Fact-fix F1:** /programs fixed (item 2), but the profile path remains (F1 below). **Fact-fix F2:** fixed. **Fact-fix F3:** prebuild leaves valid-urls.json unchanged. **Fact-fix F4:** the Jamia bridge-course line counts 0. **Fact-fix F5:** docs fixed. **Fact-fix F6:** the GGU hero reads "₹34,700 (Semester 1)", SGT /mca/data-analytics returns 308 to its hub, and hero "1+" counts 0. |
| 2 | /programs/mca, /bca, /ma: no per-period fee as a total; gated MCAs absent | **FAIL (F2)** | **Cards:** all 8 MCA, 8 BCA and 9 MA per-period cards read "{P} fee" plus the figure with its period. 0 cards pair "total fees" with a period. **FAQ:** MCA reads "33 of 65 ... 25 of these are programme totals. The other 8 are per-semester or per-year fees". BCA reads 24 + 8 and MA reads 8 + 9. **Table header:** all 31 /programs/mca/* pages and all 57 /programs/bca and /programs/ma spec pages read "Fee as published". "Total Fees" appears 0 times. **MA list (coordinator):** Jammu, Banasthali, Bangalore, MDU, MJPRU, MAHER and Calicut all show their period. IGNOU shows "₹8,200 per year, MA English (fee varies by subject)". PSSOU shows "₹12,820 per year, MA English, Previous year (fee varies by subject); ₹13,720 per year ... Final year". None is labelled total. **Gated:** Shobhit and Sri Siddhartha appear 0 times on /programs/mca and its 31 spec pages (text, hrefs and JSON-LD, ItemList included). The hub says 65 universities. **Schema: FAIL.** The AggregateOffer lowPrice is a per-period fee (F2). |
| 3 | Content freeze: no new URL | **PASS** | After prebuild, `git diff --ignore-cr-at-eol` shows no real change (line endings only). **valid-urls:** head 1,980, base 2,010. 0 added. 30 removed, all MCA: 25 retired spec URLs, 2 gated hubs, Sri Siddhartha /mca/general (gated, still 200 noindex), and /programs/mca/devops and /software-development. **url-canonical-map u:** 0 added, 34 removed (all `|mca|`), 0 changed. **url-canonical-map p:** the only "added" entry is `mca\|devops` changing "devops" to "" (now the hub), and 7 MCA entries are removed. 0 new active URLs. **Redirects:** all 25 retired spec URLs have a `permanent:true` entry to their own MCA hub, and in `next start` all 25 return 308 to the hub. Examples: DSU cybersecurity, data-engineering, devops, digital-marketing-technology and full-stack-development. /programs/mca/devops and /software-development return 308 to /programs/mca. SGT /mca/data-analytics returns 308 to its hub. |
| 4 | Titles only per M15 | **PASS** | Six titles change across all 2,082 paths. Five are in valid-urls. SGT /mca/data-science is outside it and was checked separately. **GLS hub:** "GLS University Online MCA Fees 2026: ₹1,60,000 \| edifyedu.in" becomes "GLS University Online MCA 2026 \| edifyedu.in". **GLS /mca/general:** "...General 2026: ₹1,60,000 \| edifyedu.in" becomes "...General 2026 \| edifyedu.in". **SGT hub:** "...MCA Fees 2026: ₹98,000 \| edifyedu.in" becomes "SGT University Online MCA 2026 \| edifyedu.in". **SGT /mca/data-science:** "...Data Science 2026: ₹98,000 \| edifyedu.in" becomes "...Data Science 2026 \| edifyedu.in". **/programs/mca/data-science:** "Online MCA in Data Science 2026: 17 UGC-DEB Universities" becomes "... 13 UGC-DEB Universities". **/programs/mca/data-analytics:** "... 2 UGC-DEB Universities" becomes "... 1 UGC-DEB University". All six are named in M15. 0 other title changes. |
| 5 | Byte-identity (visible text, head, JSON-LD, hrefs) | **PASS** | **MBA:** 641 identical, 1 differs (Shobhit /mba). **BBA:** 264 identical, 1 differs (Shobhit /bba). **BCA university pages:** 109 identical, 1 differs (Shobhit /bca). All 3 Shobhit diffs are the dropped sibling link. **MA university and subject pages:** 44 identical, 0 differ. **/programs/bca and /programs/ma:** only the fee labels change: "total fees" becomes "fee", the FAQ gains its totals/per-period split, and all 57 spec pages change only "Total Fees" to "Fee as published". **Profiles:** 113 identical. The 30 that differ change MCA content only: 19 MCA fees, retired MCA spec lists (DSU, GLA, IGNOU, JAIN, LPU, MAHE, Shoolini, Vignan, VIT), the NIU label, the Sri Siddhartha MCA eligibility, and peer MCA fees in "Other Universities Offering MCA". **Other pages:** 3 /compare/*-mca pages (spec count 8 to 5) and /fees ("13 more" becomes "14 more"). |
| 6 | Facts, 10 sampled hubs | **PASS with F4-F6** | Sample: GLS, SGT, GGU, Jamia, IGNOU, VIT, JAIN, Sri Siddhartha, Kurukshetra and Amity, each against its sheet. **GLS:** fee "₹40,000 per semester" (row 2), eligibility 50% (45% SC/ST/OBC) (row 4), exams proctored online (row 9), General plus CS-IT. **SGT:** "₹1,41,000 programme total, registration included" (row 2), eligibility "Any graduation" plus the C bridge course (row 4), the 4 specs from row 5, exams from home (row 9, brochure). **GGU:** semester fees, no total (R8), the 50% line with a conflict note, neutral exam line (M1). **Jamia:** fee suppressed, neutral eligibility, exams through the LMS. **IGNOU:** fee suppressed (rows 2 and 3 conflict), eligibility with maths and MCS-201, neutral exam line. **VIT:** fee "Contact our counsellor", eligibility with both routes, exams offline at centres (row 9), 3 specs. **JAIN:** "From ₹1,30,000" (major, unchanged), eligibility "any stream, 50%", neutral exam line, General kept. **Sri Siddhartha:** noindex, status line "register lists no online MCA ... any earlier year", "₹60,000 total fee" (row 2 prints "Total Fee ₹60,000"). **Kurukshetra:** 50% (47.5%), exams online through the LMS. **Amity:** exams online proctored. **Hubs:** Top Hiring 0, employer names 0 (JAIN's Google Cloud and Microsoft Azure are course names), MBA template lines 0 (the 8 "MBA" hits are nav and footer), and 0 hub FAQ or visible lines that pair "total" with a per-period fee. |
| 7 | Gates and build | **PASS** | `npm run prebuild` exit 0 at both commits. `next build` exit 0 at both commits. `sh .husky/pre-commit` at head: "all checks passed", 54 steps, exit 0. **check-mca-guides:** self-test 83 defects, 5 warnings, 18 controls; "56 file(s) clean". **check-bca-guides:** 83 defects; 45 files clean. **check-ma-guides:** 73 defects; gate cross-checks OK. The checkout was clean after the hook. |
| 8 | House style in added visible strings | **PASS** | I scanned 12,308 added lines in app/, components/, lib/ and data/, excluding generated URL files. Results: 0 em or en dashes, 0 filler words (the only hit is the existing URL slug `comprehensive-emerging-technologies`), 0 Furthermore/Moreover/Additionally, 0 bare "Edify" or "EdifyEdu". The brand prints as edifyedu.in. |

## Findings

**F1 (High, blocks merge): profile FAQ and Course schema call a per-period MCA fee the programme total.**
- **Where:**
  - `components/UniversityPageClient.tsx:168-170`: only `displayProgram === 'BCA'` uses `feePerPeriod`. MCA and MA fall to "The total fee for {u} {P} is {fee} for the complete program." followed by the unsourced "Semester-wise payment is available. Scholarships and bank tie-ups may reduce the final cost".
  - `components/UniversityPageClient.tsx:256`: the Course schema prints "Total fee {feeCompact}" for any programme.
- **Built HTML:**
  - /universities/guru-kashi-university-online is indexable. Its FAQPage JSON-LD reads "The total fee for Guru Kashi University Online MCA is ₹22,500 tuition fee per semester for the complete program."
  - Its Course schema reads "Total fee ₹22,500 tuition fee per semester."
  - At dd4ab4d1 the page printed no fee, so the branch introduces this.
  - `displayProgram` is tab state, so the MCA tab of all 8 per-period MCA profiles renders the same answer: GLS, BAOU, CHARUSAT, ADBU, Datta Meghe, Guru Kashi, Hindustan and GGU.
  - Jammu's MA profile has the same text in its SSR JSON-LD. That one was already present at dd4ab4d1, from the MA work.
- **Fix:** use the `feePerPeriod` wording for every programme, not only BCA, and drop the payment and bank tie-up sentence on MCA as BCA does. At :256 print "Fee" instead of "Total fee" when `perPeriod`. Then re-render the 8 MCA and 9 MA profiles.

**F2 (Medium, blocks acceptance item 2): /programs Course schema takes its price floor from per-period fees.**
- **Where:** `app/programs/[...slug]/page.tsx:394-397`. `schemaFeeVals` includes the `perPeriodIds` universities.
- **Effect:** the AggregateOffer lowPrice is 12500 (BAOU, per semester) on /programs/mca and on all 31 /programs/mca/* pages. At dd4ab4d1 it was 62200, so the branch introduces it.
- **Same defect already on integ:** /programs/bca 7500 and /programs/ma 5250 were the same at dd4ab4d1.
- **Fix:** exclude `perPeriodIds` from `schemaFeeVals`.

**F3 (Medium): the gated Sri Siddhartha MCA is still called UGC-DEB entitled on its indexable profile.**
- **The claims:** MCA is the university's only programme. The profile carries:
  - the title "Sri Siddhartha Online 2026: Courses, UGC-DEB Entitled";
  - "Govt Job Valid? ✓ Yes: UGC DEB Approved";
  - "Career Outcome UGC-DEB entitled MCA";
  - "UGC DEB approved" in the FAQPage;
  - a Course schema reading "UGC DEB approved MCA ... Total fee ₹60,000". The fee was added by this branch.
- **Why it matters:** this contradicts M6 and the FIX-LOG line "MCAProgramSchema is no longer emitted for a gated MCA". That holds for the hub only.
- **Origin:** the claims themselves were already present at dd4ab4d1.
- **Fix:** route the profile through the mode-unverified basis (profileDebBasis). Changing the title needs an M15 entry. Otherwise record an explicit acceptance in audits/mca-decisions-2026-12-03.md.

**F4 (Low): GNDU guide overstates "from home".**
- **Where:** data/mca-guides/guru-nanak-dev-university-online.json:
  - the examMode line;
  - the FAQ;
  - fit.suits: "You would rather sit exams from home than travel to a centre."
- **What the official page says:** gndu-online.in/online-mca-degree-program, re-fetched on 3 Dec, also says exams run "via online proctored mode or at designated centers".
- **Fix:** keep "AI-proctored online", drop the contrast with a centre, and note the designated-centre option.

**F5 (Low): fixed roles disclaimer contradicts 4 guides.**
- **Where:** `components/McaGuideSections.tsx:192` always prints "Roles are general MCA roles, not taken from the university."
- **The contradiction:** careers.text in Galgotias, GLS, Guru Kashi ("lists these roles") and Silver Oak says the university lists them.
- **Fix:** add a per-guide flag, or reword the disclaimer to "Roles are not placement results".

**F6 (Low): the Sri Siddhartha MCA hub hero tile is not the university's rule.**
- **Where:** the hero tile reads "Eligibility Grad + 50% with bridge courses as per university norms".
- **Problem:** it drops the BCA/CSE or maths requirement that the eligibility block prints in full.
- **Context:** the page is noindex. Align the tile with the block.

**Info (already present at dd4ab4d1, logged as not done):**
- VIT (8) and JAIN (4) manifest-only MCA spec URLs are still indexed and linked from their hubs, for example /vit-university-online/mca/machine-learning. FIX-LOG "Not done" covers this.
- 15 MCA hub JSONs still say "valid for government and PSU recruitment". This is the hub-content validity line, unchanged since dd4ab4d1, not the line removed under pipeline F7.

## Re-test after F1 and F2
1. Rebuild. Check SSR and JSON-LD on all 8 per-period MCA profiles, Guru Kashi included, and on the 9 MA profiles: 0 "total fee ... per semester/per year".
2. Check the /programs/{mca,bca,ma} lowPrice: none should equal a per-period figure.
3. Re-run the MBA/BBA/BCA/MA identity diff. The MA profiles will change by design.

## Clean-up
- Both servers were stopped.
- Junctions were removed with `cmd /c rmdir`, and `Test-Path` was False before `git worktree remove`.
- Evidence is in the scratchpad: qafinal/ (crawl-head.json, crawl-base.json, hook.log, fees-head.json, crawl.mjs, wdiff.cjs) and qafinal-*.log.
