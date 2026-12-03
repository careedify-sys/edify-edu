# QA: MCA branch, final pre-merge re-QA round 2 (3 Dec 2026)

- **Branch:** claude/mca-enrichment-54b5d0 at 7139e9c6. It contains the integ/2026-11-28 merge at dd4ab4d1.
- **Base for every diff:** dd4ab4d1 (integ tip). I also compared against the round-1 head at 7fe2cfb6.
- **Scope:** local only. Nothing was pushed or deployed, so there is no live check and no Vercel cache check.
- **Reviewer:** independent. I did not write this work. In the MCA worktree I wrote only this file.

**Method**
- I made a clean detached worktree of 7139e9c6 at scratchpad/qa-r2, junctioned node_modules from the main checkout, and copied audit-data/ in from the MCA worktree.
- I ran `npm run prebuild` (exit 0). After it, `git diff --ignore-cr-at-eol --stat` was empty, so only line endings changed.
- I ran `next build` (exit 0, 2,199 static pages).
- I ran `next start` on :3111 and fetched 2,092 paths with the round-1 crawler (qafinal/crawl.mjs): the 2,082 round-1 paths plus the 10 /programs/mca slugs that left url-canonical-map `p`.
- I compared against qafinal/crawl-base.json (dd4ab4d1) and qafinal/crawl-head.json (7fe2cfb6), field by field: status, Location, title, og:title, robots, canonical, description, H1, JSON-LD, visible text and hrefs.
- I ran `sh .husky/pre-commit` in the checkout.
- I re-fetched the official pages headless: WebFetch, toolkit polite_get with robots checked, and PyMuPDF for the VGU PPR. No bot check or block was met.

## Verdict: FAIL

- Round-1 F1, F2 and F4-F6 and the VIT/JAIN item are fixed, in code and in built HTML. URLs, titles, byte-identity, gates and house style pass.
- Two Medium findings remain on the gated MCAs, both against acceptance item 2:
  - **R2-F1:** the indexed Sri Siddhartha profile and the /universities card still call the MCA UGC-DEB entitled.
  - **R2-F2:** the Shobhit MCA status line misstates the register.

## Results per acceptance item

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | F1-F6 and VIT/JAIN fixed; no per-period fee reads as a total | **PASS** | **F1:** the Guru Kashi FAQPage answer reads "publishes the MCA fee per period, not as a programme total: ₹22,500 tuition fee per semester". Its Course schema reads "Fee ₹22,500 tuition fee per semester". Jammu MA reads the same way ("₹20,140 per year ... Fee ..."). The ADTU, Christ, Jaipur National and Sri Siddhartha FAQs drop the bank tie-up sentence. In code, UniversityPageClient.tsx:175, :263, :368 and :560 use feePerPeriod, so the client MCA/MA tab labels are "Fee"/"Fees" for a per-period fee. **F2:** lowPrice is 54500 on /programs/mca and all 31 spec pages (DBRAU "Total Program Fee Rs. 54,500", verify row 2). It is 52875 on /programs/bca and 26 pages (Mysore "Programme fee INR 52,875.00", total) and 24500 on /programs/ma and 33 pages (DBRAU "Total Program Fee Rs. 24,500"). All three are published totals. No other programme's lowPrice moved. **F3:** fixed on the surfaces round 1 named; see R2-F1 for what remains. **F4:** the GNDU examMode, fit bullet and FAQ now name online proctored or designated centres. **F5:** see item 3. **F6:** the CCSU and Sri Siddhartha hero tiles read "Bachelor's degree / Check the subject and marks rules". **Sweep:** every page and its JSON-LD was searched for "total" within 120 characters of a per-period marker, and for "per semester/per year ... for the complete program". The scan finds 0 per-period figures labelled as totals; the remaining hits are table adjacency or real totals with a published breakdown. **Per university:** I checked the 8 per-period MCA universities (Hindustan, GGU, BAOU, CHARUSAT, GLS, ADBU, Datta Meghe, Guru Kashi) and Jammu, IGNOU and PSSOU MA on the hub hero ("Programme fee ₹X per year/semester"), the fee structure, FAQ, comparison table, profile sidebar ("All Programs ... per semester"), the /programs card ("MCA fee ... per semester"), the table and /fees (none listed with a total). **VIT/JAIN:** see item 4. |
| 2 | Gated MCAs make no DEB approval or validity claim | **FAIL (R2-F1, R2-F2)** | **Fixed:** the Sri Siddhartha profile title, meta, EducationalOrganization description, FAQPage (3 answers), "Govt Job Valid?", approval badge ("UGC-DEB online MCA not confirmed"), Course schema (gone), Career Outcome (gone) and "Mode: Online classes" (gone). /programs/mca and its 31 spec pages carry Shobhit and Sri Siddhartha 0 times. The hubs and spec pages are noindex and say "Approval UGC-DEB (online MCA not confirmed)". The Shobhit MBA/BBA/BCA hubs lose only the MCA sibling link. **Still claimed:** see R2-F1. **Other Shobhit programmes:** the MBA and BBA claims are unchanged from dd4ab4d1, but the register no longer backs them for 2026-27 (Info I-1). |
| 3 | F5 roles are the university's own | **PASS** | Re-fetched 2026-12-03. **Galgotias** (galgotiasonline.edu.in/online-mca-programs-india.php, "Potential Job Roles", 52 roles): all 6 printed roles are on the list. **GLS** (onlineglsuniversity.ac.in/master-of-computer-applications/): all 6 are on the entry and mid-level lists. **Guru Kashi** (gkuonline.in/Master-of-Computer-Application.php): all 6 match the "About Course" list. **Silver Oak** (ol.silveroakuni.ac.in/mca): WebFetch saw only navigation, so I read the raw HTML with polite_get. It has "roles such as software developer, application programmer, system analyst, database executive and IT professional", and all 4 printed roles are there. The disclaimer now reads "Roles {uni} lists for MCA graduates, as stated by the university", and "general MCA roles" no longer prints on these 4. |
| 4 | Freeze: no new active URL; VIT/JAIN redirects | **PASS** | **valid-urls:** 1,970 at head and 2,010 at dd4ab4d1, with 0 added and 40 removed (all MCA). Against 7fe2cfb6, exactly the 10 VIT/JAIN URLs are removed and 0 are added. **url-canonical-map u:** 0 added, 0 changed, 44 removed (all `|mca|`). **url-canonical-map p:** 0 added. The one changed entry is `mca\|devops` "devops" to "" (round 1). 14 MCA entries are removed, and all 14 /programs/mca slugs return 308 to /programs/mca. **Redirects:** all 10 retired URLs (VIT big-data-analytics, computer-architecture, cyber-forensics, data-mining-techniques, machine-learning, mobile-application-development, software-quality-assurance-and-reliability, virtual-and-augmented-reality; JAIN data-analytics, natural-language-processing-large-language-models-development) have `permanent:true` entries in redirects.json and return 308 to their MCA hub. Their base status was 200 index. 0 crawled pages link to them, and they are absent from sitemap.xml. **Kept:** JAIN computer-science-and-information-technology and devops are 200, index, follow. **Status changes vs base:** 42, all 200 to 308, all MCA. Robots changed only on the 3 gated MCA pages. |
| 5 | Titles: only M15 | **PASS** | 6 title changes (og:title the same 6): /programs/mca/data-analytics (2 to "1 UGC-DEB University"), /programs/mca/data-science (17 to 13), the GLS hub and GLS /mca/general (fee dropped), the SGT hub (fee dropped), and the Sri Siddhartha profile ("Courses, UGC-DEB Entitled" to "Courses \| edifyedu.in"). The profile title is the only one new since round 1. SGT /mca/data-science, fetched separately, is "SGT University MCA Data Science 2026 \| edifyedu.in" (M15). All 6 are listed in M15. Non-title head notes: 2 H1s change, /programs/mca "74" to "65 UGC-Approved Universities" (gated and 404 hubs out, M6) and VIT "Cybersecurity" to "Cyber Security" (label-only rename, M4). |
| 6 | Byte-identity vs dd4ab4d1 | **PASS** | **MBA:** 547 identical, 1 differs. **BBA:** 223 identical, 1 differs. **BCA university pages:** 109 identical, 1 differs. The 3 differing pages are Shobhit /mba, /bba and /bca, and each loses only the "MCA at Shobhit ... → Online" sibling link (one href). **MA, B.Com, M.Com, BA, MSc, BSc university pages:** 0 differ. **/programs/bca and /programs/ma (59 pages):** the JSON-LD changes only in `offers.lowPrice`. The visible text changes only "total fees" to "fee" on the cards, "Total Fees" to "Fee as published" in the table header, and the FAQ totals/per-period split. **Profiles:** 32 differ. Each word-diff is MCA content only: MCA fee cells, retired MCA spec names, the NIU label, peer MCA fees and the Sri Siddhartha F3 lines. The others are the FAQ tie-up sentence on ADTU, Christ and Jaipur National (MCA first) and Jammu (MA, intended). The "N+ specialisations" meta counts on DSU, GLA, IGNOU, LPU, Shoolini and VIT fall because MCA specs were retired (brief trap 4). **Other pages:** 3 /compare/*-mca (spec count) and /fees ("13 more" to "14 more"), as in round 1. |
| 7 | Gates, self-tests, build, house style | **PASS** | prebuild exit 0, next build exit 0, `.husky/pre-commit` "all checks passed" (54 steps, exit 0). **check-mca-guides:** 87 injected defects, 5 warnings, 18 controls; 56 files clean. **check-bca-guides:** 83 defects; 45 clean. **check-ma-guides:** 73 defects; gate cross-checks OK. **check-university-profiles:** 303 defects; 106 clean. The checkout was clean after the hook apart from line endings. **House style:** I scanned the 107 added lines in 7fe2cfb6..7139e9c6 and the 12,392 in dd4ab4d1..7139e9c6 (app, components, lib, data, generated URL files excluded). There are 0 em or en dashes; the detector caught 2 of 2 injected controls. Filler words: only the existing slug `comprehensive-emerging-technologies`. Furthermore/Moreover/Additionally appear only in the gate's own regex and message. There is 0 bare "Edify". |
| 8 | Facts, 6 hubs not sampled in round 1 | **PASS** | Each re-fetched 2026-12-03. **Marwadi:** eligibility "10+2+3 ... 50% (45% reserved), no maths" matches. Exams are "online proctored" from the portal (sheet row 9, M1). The fee is not printed: official one-time ₹89,000 is suppressed, an omission and not a wrong figure. **Desh Bhagat:** ₹88,000 programme fee, ₹22,000 per semester and ₹500 application fee match the page. Eligibility (BCA/CS/Engg, or B.Sc/BA/B.Com/BBA with maths plus bridge) and the 2 specs match. **DSU:** eligibility (50%/45%, maths preferred, else mandatory bridge) and "Online examination" match. Credits are not printed, because the page says 84 and 102 (M8). **Christ:** eligibility (50%, Maths/CS/Business Maths for non-CS, final-year may apply) matches. Exams "online proctored ... through the LMS". **Mangalayatan:** eligibility "10+2 and a BCA or equivalent, no minimum mark" matches the page. **VGU:** the PPR (PyMuPDF) gives bridge courses for non-maths learners, proctored end-term exams, 2 years/4 years max/90 credits and AI and CTIS tracks, all as printed. Top Hiring appears 0 times on all 6. |

## Findings

**R2-F1 (Medium, blocks item 2): the indexed Sri Siddhartha profile and the /universities card still call the gated MCA UGC-DEB entitled.**
- **On /universities/sri-siddhartha-academy-online (index, follow)**, the visible text says the university is "listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it one programme for online delivery: the MCA. That single programme is the whole entitlement". It then says AICTE is the anchor "alongside UGC-DEB entitlement".
  - **Source:** u.description, lib/data.ts:11743.
  - **Recognition tile:** the profile also prints "⭐ Recognition UGC-DEB" (components/UniversityPageClient.tsx:521-522: no NAAC, so the value falls back to 'UGC-DEB').
  - **Same page, opposite claim:** the profile also says "Online MCA not listed on the UGC-DEB register for 2026-27" and "edifyedu.in cannot confirm that this MCA is approved for online delivery".
- **On /universities**, the card reads "Sri Siddhartha ... ✦ UGC-DEB entitled MCA". Source: the lib/highlight.ts:52 fallback 'UGC-DEB entitled'.
- **Origin:** all of these were already present at dd4ab4d1 and 7fe2cfb6, but item 2 says "anywhere".
- **The sources conflict:** the August 2026 UGC list (verify row 11, audits/ugc-deb-2026-08/main.raw.txt row 38) names SSAHE with an MCA, and the register has no row. The brief's rule is that conflicting official facts are not printed.
- **The sheet's own instruction was not followed.** Verify line 33 asked for a status line that mentions the August list, and to "stop printing 'UGC DEB' as an approval on its pages".
- **Fix:**
  - Rewrite the lib/data.ts:11743 description without the entitlement sentences, or state both sources neutrally.
  - Make the Recognition tile and the highlight fallback follow programmeModeBasis for a university whose only programme is a gated MCA.
  - Optionally add the August-list clause to the status line.
- **Low, same description:** it says "Fees for the current intake are not published on this page yet" while the hero prints "MCA Total Fee ₹60,000".

**R2-F2 (Medium): the Shobhit MCA status line misstates the register.**
- **The line:** lib/data/mode-unverified-programmes.json `shobhit-university-online|MCA` says "no online MCA ... for 2026-27 or 2025-26. Its last online MCA entry is for 2024-25". M6 and verify row 8 say the same.
- **The register (scratchpad/deb/deb.csv, fetched 2026-12-03) has row 4078:** 2025-26, Online(OL), "Shobit Institute of Engineering & Technology", MASTER OF COMPUTER APPLICATIONS. The spelling is "Shobit", the misspelling trap the decisions file warns about.
- **Where it prints:** the noindex Shobhit /mca and /mca/data-science, and the profile MCA tab.
- **The gate itself is right:** there is no 2026-27 online row.
- **Fix:** "no online MCA for 2026-27; its last online MCA entry is for 2025-26". Correct verify row 8 and M6 to match.

**Info (not caused by this branch, present at dd4ab4d1):**
- **I-1, other Shobhit programmes:** the integ Shobhit MBA and BCA status lines have the same "Shobit" error. The register has 2025-26 Online(OL) rows for MBA and for BCA (row 4996), but the lines say none for 2025-26 or none in any year. The register lists no 2026-27 online row for any Shobhit programme (2026-27 is ODL only). So the indexed profile and BBA hub "UGC DEB approved" claims rest on 2025-26 rows. This is for the integ owner, not this branch.
- **I-2, Sri Siddhartha FAQPage answer 0:** it still ends "For private sector careers and corporate hiring it is a strong choice" (template). It is not a DEB claim, but it is an unsourced recommendation for a programme we cannot confirm.
- **I-3, Galgotias careers text:** it says the page lists roles "without an employer list". The page has a logo-only "Top Companies" strip with no company named in text, so the statement holds for readable text.

## Re-test after R2-F1 and R2-F2
1. Rebuild. /universities/sri-siddhartha-academy-online and the /universities card should show 0 "entitled", 0 "grants it one programme" and no "Recognition UGC-DEB".
2. Shobhit /mca should print "2025-26" as the last online MCA entry.
3. The title stays "Sri Siddhartha Online 2026: Courses \| edifyedu.in".
4. No other page should change. Diff against qa-r2-crawl-head.json.

## Clean-up
- The server was stopped.
- The junction was removed with `cmd /c rmdir`. `Test-Path` was False before `git worktree remove`, and the main checkout's node_modules is intact.
- **Evidence in the scratchpad:**
  - qa-r2-crawl-head.json, qa-r2-diff-base.tsv and qa-r2-diff-r1.tsv
  - qa-r2-profiles-wdiff.txt and qa-r2-ctx.txt
  - qa-r2-fees.json, qa-r2-spot.txt and qa-r2-hook.log
  - qa-r2-build.log and qa-r2-prebuild.log
  - qa-r2-fetch/silveroak-mca.html
