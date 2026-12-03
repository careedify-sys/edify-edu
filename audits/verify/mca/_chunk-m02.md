# MCA fact-check, chunk m02 (checked 2026-12-03)

Sources: official university sites only (Obscura `--obey-robots`, toolkit polite_get, Agent Reach; headless; no block bypassed), plus the UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). The full deb.csv was searched by name fragments and "COMPUTER APPLICATION" as well as the filtered file; it added no rows for this chunk. NAAC not checked on naac.gov.in. No aggregator used. No site file edited, nothing committed, no rows added to QUESTIONS-FOR-RISHI.md.
Per-university sheets: audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json.

## Per university

| University | Official page found | DEB 2026-27 Online(OL) MCA | Fee verdict | Eligibility verdict | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| guru-kashi-university-online | Yes (+ syllabus PDF) | Yes, row 11627 | DIFFERS (₹22,500/sem tuition; we say Not published) | DIFFERS (content JSON; 50%/45%, Maths preferred + bridge) | none | yes |
| guru-nanak-dev-university-online | Yes | Yes, row 11374 (also ODL 11756) | MATCH (not published either side) | DIFFERS (content JSON omits 50%) | none | yes |
| hindustan-institute-technology-online | Yes | Yes, rows 12464, 13479, 13784 | DIFFERS (Rs 50,000/yr; we say Not published) | DIFFERS (content JSON omits 50%) | none (3 match) | yes |
| integral-university-online | Yes | Yes, row 11304 | MISSING (no MCA block; own total ₹67,500) | MISSING (Maths-type subject or bridge) | none | yes |
| jain-university-online (MAJOR) | Yes (+6 elective pages) | Yes, row 12439 (also ODL 11637) | MATCH (₹1,30,000 / ₹1,60,000; note only) | MISSING (any stream, 50%, SC/ST 5%) | remove IoT, Full Stack, Blockchain, General; map 3 | yes |
| jaipur-national-university-online | Yes | Yes, row 11486 (also ODL 13185) | DIFFERS (own total ₹1,06,400; we say Not published) | DIFFERS (40% with Maths or Bridge) | none | yes |
| jamia-hamdard-online | Prospectus 2026-27 (MCA page empty body) | Yes, row 12305 | DIFFERS (₹87.5K unsourced; official ₹22,500 vs ₹21,750 conflict, not printed) | DIFFERS (prospectus vs portal conflict, not printed) | none | yes (no fee, no eligibility) |
| karnataka-state-open-university-online | BLOCKED (robots ClaudeBot) | No: ODL only, every year (13180) | NOT PUBLISHED | NOT PUBLISHED | n/a | no |
| kl-university-online (MAJOR) | Yes | Yes, row 9892 | DIFFERS (own total ₹73,500 vs ₹65.5K; note only) | DIFFERS (box vs FAQ conflict, not printed) | none (4 match) | yes |
| kurukshetra-university-online | Yes | Yes, row 4935 (also ODL 12551) | MATCH (lumpsum ₹76,647 vs ₹76.6K) | MISSING (50%, 47.5% reserved) | none | yes (sem 1 only) |
| lovely-professional-university-online (MAJOR) | Yes | Yes, row 12340 (also ODL 13220) | DIFFERS (Rs 32,400/sem vs our 32,500 basis; note only) | MISSING on hub (profile MATCH) | remove Cloud Computing | yes |
| madurai-kamaraj-university-online | No online MCA (CDOE listing only) | No: ODL only (12203); last Online 2021-22 | NOT PUBLISHED | n/a | n/a | no |

## Proposed site fixes

### Fee fixes (small universities only; per-period figures never labelled Total)
- guru-kashi-university-online: lib/data.ts:7392 'Not published' -> ₹22,500 per semester (tuition), plus ₹2,000/sem registration + exam as a separate line. No total.
- hindustan-institute-technology-online: :3587 'Not published' -> Rs 50,000 per year (or Rs 25,000 per semester), as printed. Exam fee Rs 3,000 annually may print (no conflict on the MCA page). No total.
- integral-university-online: add programDetails.MCA with fees '₹67,500' (university's own all-inclusive total; semester fee ₹17,000).
- jaipur-national-university-online: :7434 'Not published' -> ₹1,06,400 (university's own total), ₹26,600 per semester.
- jamia-hamdard-online: :8342 '₹87.5K' has no source -> suppress (counsellor line). Official figures conflict, so nothing printed.
- kurukshetra-university-online: keep '₹76.6K'; optional MCA feePlans (Lumpsum ₹76,647; Semester ₹19,947 then ₹18,900).

### Spec removals (301 to the MCA hub via the existing spec-redirect mechanism; no new URLs)
- jain-university-online :501: remove 'Internet of Things (IoT)', 'Full Stack Development', 'Blockchain Technology', 'General' (JAIN prints no General track; log against the standing keep-General rule). Map 'Cybersecurity', 'Data Science', 'Cloud Computing' to Cyber Security and AI / Data Science and AI / Cloud and DevOps only through redirects. CS-IT and Generative and Agentic AI: guide text only.
- lovely-professional-university-online :795: remove 'Cloud Computing' (a semester-2 core course, not a spec).

### Eligibility fixes (MCA rule, never the MBA template)
- guru-kashi, guru-nanak-dev, hindustan, jaipur-national: correct the "Who can apply" FAQ in each lib/data/page-content/{id}-mca.json to the printed rule (see sheets).
- integral (CS/IT degree, or Maths-type subject, or bridge), jain (any stream, 50%, 5% SC/ST relaxation), kurukshetra (50%, 47.5% reserved), lovely (FAQ rule): add programDetails.MCA.eligibility.
- jamia-hamdard: remove :8345 from MCA display (prospectus and portal conflict). kl-university: do not print an MCA eligibility (box and FAQ conflict).
- Exam mode 'Online' NOT PUBLISHED, so drop it on MCA pages: guru-kashi, hindustan (ODL MCA exams are in person; online MCA not stated), jain, jaipur-national. Keep it for gndu, integral, jamia, kl, kurukshetra, lpu (sourced).
- Template lines (R5): topCompanies on all 10 non-gated; internshipType replaced with official project wording where printed (GNDU, JNU, Jamia, KL, LPU).

### Gating (mode-unverified, non-major)
- karnataka-state-open-university-online: MCA ODL only in every register year (13180, 1310, 8237, 10413). Gate the MCA hub and spec pages; no guide (site robots-blocked).
- madurai-kamaraj-university-online: 2026-27 ODL only (12203); latest Online row 2021-22 (4850). Gate; no guide.

### Hub content JSON corrections (lib/data/page-content/{id}-mca.json)
- guru-kashi, hindustan, jaipur-national: the "does not publish a single confirmed fee" flag and the fee FAQ are false. Replace them with the printed fee, per-period or total as printed.
- guru-nanak-dev: fee lines are correct. Fix the eligibility FAQ only.
- All four: the NAAC grades in the TL;DR and hero were not checked on naac.gov.in today.

### Major-university notes for FIX-LOG (no fee change)
- jain-university-online: MCA fee MATCH (₹1,30,000 CS-IT / ₹1,60,000 others, plus ₹2,500 registration and ₹3,000/yr exam).
- kl-university-online: portal "Total Fee" ₹73,500 (tuition ₹64,000 + exam, LMS, app, admission) vs our '₹65.5K' (:2920).
- lovely-professional-university-online: portal Rs 40,000/sem list, Rs 32,400/sem with 20% grant vs our Rs 32,500/sem basis (:719-729, :796). One-time figure not re-read (click tab).
