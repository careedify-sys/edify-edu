# MCA guides copy QA: chunk m00 (3 Dec 2026)

Files: data/mca-guides/{amity-university-online, amrita-vishwa-vidyapeetham-online, assam-don-bosco-university-online, assam-down-town-university-online, bharati-vidyapeeth-university-online, centurion-university-online, chandigarh-university-online, charusat-university-online}.json
Sources: audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json, FOUND rows only.
Skipped: andhra, central-university-himachal-pradesh (no programDetails.MCA, no hub; content freeze), anna, bs-abdur-rahman.

## Gate
`npx tsx scripts/check-mca-guides.mjs`: all 8 files pass with 0 problems and 0 warnings. notOnSite (text only): Amity "MCA with PMI Certification Pathways", CU "Agentic AI". The run fails overall on upes-online.json (another writer's file, "top/best wording"), not touched here.
Fixed during the run: Amity learning text "on top" tripped the top/best rule; reworded.

## Humanizer pass (no fact changed)
- Removed false ranges ("from X to Y") in the Amity, Amrita and BVP overviews and the Amrita and CU careers text; replaced them with plain lists.
- BVP overview: dropped the "credit-heavy and project-led:" label and stated the figures directly.
- No em or en dashes in any file (Amrita "Stream Core – Mathematics" printed as "Stream Core (Mathematics)"; BVP "Minor Project – 1" as "Minor Project 1").

## Facts dropped or left out
- ADBU: eligibility (page vs PPR conflict, R8). Exam mode left out too: the page says online proctored, the 2025-26 PPR says designated centres.
- CHARUSAT: eligibility (two rules on one page); credit total (108 vs 106).
- Centurion: eligibility not published. Credits printed per semester only, never summed.
- ADTU: credit total (82 vs 84). "24x7" claims not used (unsourced for ADTU).
- BVP, CU: no exam mode (not stated). CU "On Demand Examination" is kept as a structure item about scheduling only. BVP "INR 112000" and every fee were left out.
- Amity, Amrita, ADBU, ADTU, BVP, Centurion, CU, CHARUSAT: no fee, EMI, salary, employer, placement %, NAAC or NIRF. Internship lines were left out where NOT PUBLISHED. CU "Built-in Internship/Job opportunity" is reduced to "internship support".
- CU programme-elective lists outside the semester tables: not printed (sheet note).
- Syllabus typos normalised: Amity "Unix /Linux" became "Unix/Linux" and "Seminar (Evalutaion)" became "Seminar (Evaluation)". Credit annotations were removed from the ADTU, BVP and Centurion subject names.

## Decisions
- ADTU eligibility: "a recognised bachelor's degree" with `anyDisciplineAsPrinted: true` (the FAQ page prints exactly this; the 50% floor is MBA-only).
- CHARUSAT: `officialDomains: ["charusat.online"]`, because mcaGuideContext returns no allowed domains for this id. The domain appears in the verify sheet.
- CU syllabus lists semesters 1-2 only; the track-specific semesters 3-4 appear verbatim in the specialisation texts (BCA CU precedent).

## Open for the site engineer (not editable by writers)
- ADBU: getMcaProfileEligibility still prints the profile rule ("Graduate in Computer/IT or any discipline with an IT background...", one side of the conflict) because the guide has no eligibility. It contradicts the guide FAQ, which says the rules conflict. The profile programmes.MCA.eligibility needs clearing.
- BVP profile examMode "Examinations held at the end of each semester" is still printed via getMcaProfileExamMode. It is harmless, but it is not a mode.
