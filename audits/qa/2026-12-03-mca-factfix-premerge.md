# QA: MCA fact fixes and MCA guides, pre-merge (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0
- **Commits under test:** 87d9f6f9 (fees, specs, eligibility, exam, gating, pins), 75c56fe4 (hub JSON, legacy syllabus, pipeline QA F4-F7), 09fcf579 (56 MCA guides, verify sheets, decisions, inventory, QA logs).
- **Base for diffs:** 8bf09b8b (MCA pipeline, already QA'd in audits/qa/2026-12-03-mca-pipeline-premerge.md).
- **Scope:** local only. Nothing pushed or deployed, so there is no live check. The later MA merge is out of scope.
- **Method:** two clean detached worktrees in the scratchpad (qa-ff at 09fcf579, qa-ff-base at 8bf09b8b), node_modules junctioned, audit-data copied. I did not read or build in the live worktree. I ran `npm run prebuild` and `next build` at 09fcf579 and served it with `next start`. I fetched 50 key pages plus all 253 MCA URLs in valid-urls.json (all HTTP 200) and reduced each to visible text with scripts and RSC payload stripped. I ran a generateMetadata harness over 778 paths at base and head: every profile, every programme hub, every MCA spec URL in base valid-urls, the retired slugs, /programs/mca/* and /fees. I also ran the existing render.tsx harness for MBA, BBA and BCA bodies at base and head. Finally I ran the full `.husky/pre-commit` by hand at head.

## Verdict: FAIL. One High finding blocks merge (F1). F2 should be fixed in the same pass. Everything else passes.

The data work is correct. Every printed small-university fee matches its sheet in figure and form, no major's fee field moved, retirements and gating are complete, and F1/F2 of the pipeline QA are fixed. The failure is one surface the fixes did not cover: /programs/mca labels the 8 new per-period MCA fees as totals. That is exactly the trap listed in the brief ("a per-semester or per-year fee must never read as a total").

## Results per acceptance item

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Fees | **FAIL** (F1) | **Figures:** all 19 feeBreakdown.mca / feeExtras.mca entries match their sheet's row 2/3 in figure and form. DBU 88,000 + 22,000/sem + 500 application. BAOU 12,500/sem. GLS 40,000/sem. DMIHER 70,000 tuition/yr. GGU 34,700/30,500/31,500/30,500 per sem, no total. Guru Kashi 22,500/sem + 2,000/sem + 500. Hindustan 50,000/yr, 25,000/sem, exam 3,000/yr. JNU 1,06,400 total. SGT 1,41,000 total, 35,000/sem. Mysore 72,625. MMU 1,00,000 total, 25,000/sem, 500 reg. Centurion 1,01,000. CHARUSAT 75,000/yr. ADBU 26,000/sem. DBRAU 54,500. SVU 74,000 total, 18,500/sem, 1,000 processing. SRHU 69,000. St Aloysius 80,000 / 1,20,000. Sri Siddhartha 60,000. Nothing is summed. **Per-period handling:** isPerPeriodFee is true for exactly the 8 per-period records. The profile serialises `perPeriod:true` for MCA, so the stat tile, programme card and GatedContent read "Fee"/"Fees". The "All Programs" sidebar prints "₹40,000 per semester" and similar. /fees skips per-period fees in the Total column, count and sort (app/fees/page.tsx:71). Hub hero and fee section say "Programme fee", never "Total". **Majors:** the 8bf09b8b..09fcf579 diff of lib/data.ts touches fee fields only on those 19 small universities. lib/fee-plans.ts, data/per-semester-fees.json and the profile fee fields are untouched. **Suppressed:** Jamia 87.5K, Ganpat 97K, SPPU 1.6L, ADTU 90K, Shobhit 70K and IGNOU 50,800 are absent from the visible text of their MCA hubs, spec pages and /programs/mca. They survive only in the client RSC payload (programDetails), as before. **FeeBreakdown:** "lending partners" and "Included (digital)" appear on 0 of the 253 MCA pages; Shobhit's MBA page still shows them as expected (0 there too, because it is on the NO_UNSOURCED list). **Head:** no MCA hub title or description carries a fee for the 19 universities or for the suppressed six. **Failure:** /programs/mca and /programs/mca/{spec} print per-period fees under "Total" labels (F1). |
| 2 | Specs | **PASS** (F3, F5) | 80 new redirects.json entries, all `permanent:true` to `/universities/{id}/mca`. Every retired slug in spec-slug-consolidation (DSU 7, GLA 3, IGNOU 2, JAIN 3, LPU 1, Shoolini 1, Vignan 1, VIT 9, MAHE 1, Marwadi 2) has its redirect, is absent from valid-urls and the built sitemap, and throws NEXT_NOT_FOUND in generateMetadata. Sample live check: VIT /mca/data-science returns 308. General is kept for JAIN, GLA, VIT, MAHE and DSU, and all 5 are in the sitemap. No guide links a retired slug, and 0 of the 303 fetched pages contain an href to one. |
| 3 | Eligibility and exam | **PASS** (F4) | **Eligibility:** the KL, Parul, ADBU, Jamia and SMU hubs print the neutral line ("asks for a bachelor's degree for this MCA...") and 0 old profile values. **Exam:** on the Guru Kashi, BSAR and BVP hubs, "proctored examinations", "Online through the LMS" and "Examinations held at the end of each semester" all count 0, and the hubs fall back to the neutral exam line. **Spot-check of 8 profile programmes.MCA.eligibility values against sheet row 4/5:** IGNOU, VIT, MUJ, SVU, Amity, DBRAU, MAHE and Christ all MATCH, including the % floors, reserved relaxations and bridge or maths conditions. |
| 4 | Gating | **PASS** on hub/spec (see F2) | The Shobhit hub, Shobhit /mca/data-science, the Sri Siddhartha hub and Sri Siddhartha /mca/general all serve `noindex, follow`. Each prints the register status line, has no approval claim in visible text, and emits no Course/EducationalOccupationalProgram schema. Both hubs and sri-siddhartha /mca/general are removed from valid-urls (Shobhit spec URLs were never in it), and none is in the sitemap. Metadata descriptions read "edifyedu.in cannot confirm that this MCA is offered online". |
| 5 | Hub JSON (M10) | **PASS** | 23 page-content files modified and 0 added across the three commits. The "no fee published" lines are gone from the 10 listed hubs. The "No fee on record" left in 5 files is the `meta.note` field, which does not render. Mohan Babu has no "newly recognised". St Aloysius names its two specialisations. CSJMU has no "fully online / no on-campus" line. Mody has no all-caps name. The Crescent name is complete (0 truncated). MATS and Mody have 0 "four semesters". Sri Siddhartha says the register shows no row. |
| 6 | Titles | **PASS** (F5) | Across 787 metadata paths, base against head, 8 titles change: GLS hub, GLS /general, SGT hub, SGT /data-science (fee dropped), and /programs/mca data-science (17 to 13), data-analytics (2 to 1), devops and software-development (both now 308 to /programs/mca). This is within M15, except that software-development is not named there (it now redirects, so its title is never served). The 5 pins hold, and every pin is title-only. Robots changes: only the 3 gated URLs. Descriptions changed on 85 paths (spec counts, fee removal, gating), as expected. |
| 7 | Gates and build | **PASS** (F3) | `sh .husky/pre-commit` at 09fcf579: "all checks passed", HOOK EXIT 0, 53 steps, including check-mca-guides (self-test 83/83, full run clean) and the fee, NAAC, schema, sitemap and redirect-health gates. `npm run prebuild` exit 0. `next build` exit 0. MBA/BBA/BCA body render: 759 of 759 rendered, and only Shobhit's MBA/BBA/BCA differ (the dropped link to its gated MCA hub, as FIX-LOG says). The working tree was clean after the hook. |

## Findings

**F1 (High, blocks merge): /programs/mca labels per-period MCA fees as totals.**
- `components/ProgramHubClient.tsx:148` renders UniversityCard without `feeLabelled`. `components/UniversityCard.tsx:186` therefore labels all 67 cards "MCA total fees", including "₹40,000 per semester" (GLS), "₹12,500 per semester" (BAOU), "₹75,000 per year" (CHARUSAT), "₹26,000 per semester" (ADBU), "₹70,000 tuition fee per year" (DMIHER), "₹22,500 tuition fee per semester" (Guru Kashi), "₹50,000 per year; ₹25,000 per semester" (Hindustan) and GGU's semester list.
- `components/ProgramHubClient.tsx:159`: the FAQ says "Each card below shows the total MCA fee where we can confirm it, which is 34 of 67". 8 of the 34 are not totals.
- `components/ProgramPageClient.tsx:370`: the /programs/mca/{spec} comparison table header is "Total Fees". For example, /programs/mca/data-science shows ADBU "₹26,000 per semester" and Hindustan "₹50,000 per year; ₹25,000 per semester" under it.
- Base 8bf09b8b had no per-period MCA fee, so 87d9f6f9 introduces this.
- /programs/bca has the same defect (pre-existing, from the BCA work: "BCA total fees | ₹25,000 per semester").
- **Fix:** in `app/programs/[...slug]/page.tsx:364-366`, build a `perPeriod`/labelled map with `isPerPeriodFee`/`isLabelledFee` and pass it through ProgramHubClient to `UniversityCard feeLabelled`. Exclude per-period fees from `feeKnown`, or reword the FAQ to "fee". Label the ProgramPageClient column "Fees", or label it per row. Re-render /programs/mca and /programs/bca.

**F2 (Medium): gated universities still carry entitlement claims on /programs/mca.**
- `/programs/mca` shows Sri Siddhartha with a "UGC-DEB entitled" badge and "MCA total fees ₹60,000".
- `/programs/mca/data-science` (indexable) says "13 UGC-DEB entitled universities offer an online MCA in Data Science" (`app/programs/[...slug]/page.tsx:209`, `components/ProgrammeComparisonTable.tsx:120`). Its ItemList includes Shobhit and links to the gated hub. The same applies to cloud-computing, cyber-security and full-stack-development.
- The new title "13 UGC-DEB Universities" therefore counts a university that the register does not list for 2026-27.
- **Fix:** exclude `isModeUnverified(id,'MCA')` universities from the /programs hub lists, counts and ItemList, as was done for the 404 hubs. If the 13 then becomes 12, re-check the title under M15.

**F3 (Low): the build adds a URL that the committed valid-urls.json lacks.**
- After `npm run prebuild` at 09fcf579, `git diff --ignore-cr-at-eol` shows `+ "/programs/mca/cyber-security-and-forensics"` (lib/data/valid-urls.json:1983). It comes from the UPES label rename (`lib/data.ts` UPES MCA specs).
- The page serves 200 with noindex, is in no sitemap and has no inbound link, but it is a new URL during the content freeze.
- **Fix:** alias the name to the existing `/programs/mca/cyber-security` (SPEC_REDIRECTS) or keep the name out of /programs grouping. Commit the regenerated valid-urls.json.

**F4 (Low): Jamia's MCA hub still prints one side of the M7 eligibility conflict.**
- The hub reads "The portal's eligibility page says bridge courses apply for learners from non-IT backgrounds." This comes from the profile highlights (`data/university-profiles/jamia-hamdard-online.json:217`, `:241`).
- **Fix:** drop or neutralise those two lines on MCA.

**F5 (Low, documentation):**
- M15 and FIX-LOG say 9 GLS/SGT titles change. I measured 4. /programs/mca/software-development also changes and now 308s to /programs/mca (`app/programs/[...slug]/page.tsx:441`), but FIX-LOG names only devops.
- FIX-LOG labels gating as "(M8)", but the decision file calls it M6.
- `lib/fees.ts` perPeriodFee comment says "no MBA, BBA or MCA fee does". 8 MCA fees now do.
- Update the docs.

**F6 (Low, pre-existing, note only):**
- The GGU sidebar and hero token "₹34,700 per semester" shows Semester 1 (which includes registration) as if every semester cost that. The detail line lists all four.
- The SGT hub links the manifest-only `/mca/data-analytics` (200, noindex). The SGT sheet lists 4 tracks without it. This is the same class as FIX-LOG's "Not done" manifest-only URLs.
- The hero still says "Choose from 1+ industry-relevant specialisations" (QA F4 fixed only the meta description).

## Re-test after F1 and F2
1. Rebuild. Confirm that 0 cards or table headers on /programs/mca, /programs/mca/* and /programs/bca pair "Total" with a per-period fee, and that the FAQ count excludes per-period fees.
2. Confirm that Shobhit and Sri Siddhartha are absent from the /programs/mca lists, counts and ItemList, then re-diff the /programs/mca titles.
3. Run `git diff --ignore-cr-at-eol` after prebuild and confirm valid-urls.json is unchanged.
4. Re-run the hook, then re-run the MBA/BBA/BCA render diff (expect only Shobhit).

## Clean-up
Junctions removed with `cmd /c rmdir` and Test-Path asserted False before `git worktree remove` for both qa-ff and qa-ff-base. The shared node_modules is intact.
