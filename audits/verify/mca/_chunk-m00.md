# MCA fact-check chunk m00 (checked 2026-12-03)

Sheets: audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json. DEB rows were taken from the full register (scratchpad deb.csv), searched by name fragment and "COMPUTER APPLICATION", not only from the filtered MCA file. Source: https://deb.ugc.ac.in/Home/HEI_Prog_List, checked 2026-12-03. No rows were added to audits/QUESTIONS-FOR-RISHI.md.

| Uni | Official page | DEB 2026-27 OL | Fee verdict | Eligibility verdict | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| amity-university-online (MAJOR) | yes | yes (11479) | MATCH ₹1,99,000 list / ₹49,800 per sem (note only) | FIX: add official rule (maths at 10+2 or bridge; no %); profile says NOT FOUND | none removed; PMI pathway text only | yes |
| amrita-vishwa-vidyapeetham-online (MAJOR) | yes | yes (12423) | MATCH Rs. 1,40,000 | MATCH on profile (50% UG + maths) | none; labels differ, keep slugs | yes |
| andhra-university-online (MAJOR) | yes | yes (12277, plus ODL 11717) | MISSING: university total ₹76,200 (note only) | FIX: complete profile rule (maths, 50%/45%) | none (no specs) | yes (Sem 1 only) |
| anna-university-online | no online MCA | NO: ODL only (12720); no online MCA row in any year | n/a | n/a | n/a | no: gate |
| assam-don-bosco-university-online | yes | yes (11561) | FIX: INR 26,000 per semester (PPR 2025-26) | FIX: page and PPR conflict, print neither; drop hub JSON template | none | yes |
| assam-down-town-university-online | yes | yes (11545) | FIX: ₹90K unsourced, suppress | FIX: "a recognised bachelor's degree", no 50% | none | yes |
| bharati-vidyapeeth-university-online (MAJOR) | yes | yes (11698, plus ODL 11745) | MATCH ₹1,46,000 (page also prints INR 112000; note only) | FIX: full rule (50%/45% SC/ST, bridge, entrance test) | none (12 match) | yes |
| bs-abdur-rahman-university-online | BLOCKED (host HTTP 500) | yes (11353, plus ODL 12550) | nothing printed; keep | FIX: drop hub JSON template | none | no (R9) |
| central-university-himachal-pradesh-online | yes | yes (11523) | FIX: print university total ₹70,200 (July 2025 session) | MATCH on profile (maths or CS degree, bridge) | none | yes |
| centurion-university-online | yes | yes (12390) | FIX: print university total Rs. 1,01,000 | FIX: not published; drop hub JSON template | none | yes |
| chandigarh-university-online (MAJOR) | yes (onlinecu.in) | yes (11730, plus ODL 13404) | DIFFERS: ₹1.55L vs INR 1,75,000 / 1,31,250 (note only) | MISSING: add official rule (maths/stats/programming) | none removed; Agentic AI text only | yes |
| charusat-university-online | yes | yes (22) | FIX: ₹75,000 per year, not ₹1.5L | FIX: two rules conflict, print neither | none | yes |

## Proposed site fixes

**Fee fixes (small unis only)**
- assam-don-bosco: `lib/data.ts:5962` and hub JSON (tldr, redFlags[0], faqs[5]): INR 26,000 per semester, PPR 2025-26, no total.
- assam-down-town: suppress `₹90K` (`lib/data.ts:10286`, feeMin/feeMax `:10273-10274`) and `lib/content.ts:4831` metaDesc "Rs. 90K total". No official figure.
- central-university-himachal-pradesh: add MCA fee ₹70,200 "Total Fees" as published (₹2,000 registration separate); MCA hub must not show the MBA ₹96,800.
- centurion: `lib/data.ts:7352` and hub JSON fee lines: Rs. 1,01,000 total incl. registration; fix `lib/content.ts:4148` metaDesc "Rs. 120K total".
- charusat: `lib/data.ts:4315` '₹1.5L' to ₹75,000 per year (per-period mechanism); fix `lib/content.ts:3593` metaDesc "Rs. 150K total".

**Spec removals**
- None. No spec on our site is missing from an official list. Official specs we lack (text only, content freeze): Amity "MCA with PMI Certification Pathways", CU "Agentic AI".

**Eligibility fixes** (guide/profile; MCA hubs already ignore u.eligibility)
- Amity profile `:273`: official rule replaces "NOT FOUND". Andhra profile `:199`: complete the truncated text. BVP profile `:227`: add 50% (45% SC/ST), bridge courses, entrance test. CU: add the official rule to the guide.
- ADBU, CHARUSAT: conflicting official rules, print none. Centurion: not published, print none. ADTU: "a recognised bachelor's degree" only.
- Hub JSON faqs[1] template ("bachelor's degree with mathematics or computer science") must go in ADBU, Crescent and Centurion.

**Gating (mode-unverified)**
- anna-university-online: gate `/universities/anna-university-online/mca` and any MCA spec URLs (no online MCA row in any year; the portal lists only MBAs online; the MCA is ODL). Or an R7-style 301 if the gate cannot say "ODL only".

**Hub content JSON and lib/content.ts corrections**
- Crescent hub JSON: university name truncated to "B.S. Abdur Rahman Crescent Institute of Science and" throughout.
- Syllabus fixes in `lib/content.ts`: Amity `:4069-4095` (Sem 1-2 wrong courses; spec Sem 3-4 lists not on the page), Amrita `:4113`, `:4117` (unprinted cyber courses, mixed Sem 4), Andhra `:3664-3667` (wrong Sem 1; Sem 2-4 unsourced), Anna `:3645-3650` (no online MCA), Crescent `:4137` (unverifiable today), CU `:4177` (AIML Sem 4 should be Big Data Hadoop, AI for Enterprise, Capstone), CHARUSAT `:3597` (Sem 4 is one item).
- `lib/content.ts` highlight NAAC grades that disagree with lib/data.ts: ADBU `:4126` "A+" vs 'A'; BVP `:3685` "A+" vs 'A++'. Drop unsourced "24x7" claims (ADTU `lib/data.ts:10279`, `lib/content.ts:4828`) and "Live + Recorded" (CHARUSAT `lib/content.ts:3593`).
- Template lines on every MCA block in this chunk ("Industry project and virtual internship", topCompanies, careerOutcome) go under the R5 analogue. Where the university names its projects, state them instead.
- Exam mode on MCA pages: use the neutral line (R1) for BVP, CUHP, CU, Crescent and Anna. It stays "online proctored" for Amity, Amrita, Andhra, ADBU, ADTU, Centurion and CHARUSAT.
- Spec pages (`components/UniSpecBody.tsx:373`) print "Live sessions on weekends, recordings available 24/7" for MCA. That line is unsourced for these universities.

**Major-university notes for FIX-LOG (no change)**
- Amity: ₹1,99,000 list matches. One-time ₹1,83,080, annual ₹94,530, per semester ₹49,800 (effective Rs. 1,99,000). content.ts metaDesc "Rs. 170K total" is stale.
- Amrita: Rs. 1,40,000 matches. EMI figures conflict on the page (6,292 vs 6,250), so no EMI is printed.
- Andhra: no MCA fee on our site. The university prints its own total ₹76,200 (programme ₹71,200 + application + exam fees).
- BVP: ₹1,46,000 matches the fee table. The same page also prints "Fees INR 112000/-". content.ts metaDesc says "Rs. 134K".
- CU: ours is ₹1.55L. The portal prints INR 1,75,000 list and INR 1,31,250 after scholarship.
