# Verify: maharishi-markandeshwar-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4026-4119` (MBA block `:4051-4060`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/maharishi-markandeshwar-university-online/mba (not fetched today).
**Official sources read:** https://online.mmumullana.org/view-program/online-master-of-business-administration (JavaScript page, read in headless Chromium with the honest UA; robots allows both agents) and https://onlinelms.mmumullana.org/view-page/ict-for-examination. The main site https://www.mmumullana.org/ links "Centre for Distance & Online Education" to https://online.mmumullana.org/ and lists "M.B.A (Online Mode)".
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | online.mmumullana.org, linked from mmumullana.org | https://www.mmumullana.org/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee, total | `:4053` fees '₹140K – ₹140K' | Fee Structure, "Indian Civilian": Sem I-IV Rs. 35,000 each; "Total Fee" Rs. 1,40,000. Foreign (SAARC) $375 a semester; Foreign Others $500 a semester | https://online.mmumullana.org/view-program/online-master-of-business-administration | 2026-11-28 | FOUND | MATCH (value; write it as published, Rs 1,40,000) |
| 3 | Fee components | No `feeBreakdown.mba` | Semester plan Rs. 35,000 x 4 sems as printed per column; "One time Registration Fee (Non Refundable) 500 INR For Indians and 10 USD" for international students | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (add the per-semester Rs 35,000 and the Rs 500 one-time registration fee) |
| 4 | EMI | `:4042` emiFrom 2500 | No EMI printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 5 | Duration | `:4054` '2 Years (Maximum 4 years)' | Fee table runs Sem I to Sem IV. The page does not state the duration or a maximum period | same | 2026-11-28 | NOT FOUND | n/a ("Maximum 4 years" unsourced today) |
| 6 | Eligibility | `:4043` 'Graduation with 50% marks from recognized university' | Bachelor's degree "(any discipline) from any recognized University", of minimum three years; AIU equivalence for international students. No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 7 | Exam mode | `:4037` examMode 'Online' | "AI enabled Online Proctored Examination" for end-semester exams; student needs a laptop or desktop with webcam and internet | https://onlinelms.mmumullana.org/view-page/ict-for-examination | 2026-11-28 | FOUND | MATCH (remote online proctored) |
| 8 | Specialisations | `:4052` ['Marketing Management', 'Finance', 'Human Re'] | MBA page names no specialisation. Register: "MASTER OF BUSINESS ADMINISTRATION" with no specialisation | MBA page ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (no official track list; 'Human Re' is also a truncated string) |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July; "Maharishi Markandeshwar", Deemed University. Also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:4034` 'A++' | Row 142: MAHARISHI MARKANDESHWAR (DEEMED TO BE UNIVERSITY), MULLANA-AMBALA, cycle 2, CGPA 3.53, A++, declared 21-12-2021 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH (cycle reaches five years on 21-12-2026) |
| 11 | NIRF | `:4033` nirf 85; approvals 'NIRF #85 (University)' | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (University #85 unverified today) |
| 12 | City | `:4030` city '' | NAAC address: Mullana, District Ambala, Haryana | NAAC xlsx row 142 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Mullana, Ambala) |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 3 · not verifiable 2

## Notes

- The portal home page carries marketing claims ("93% Over All Placement", "42 Lac Highest Package Offered") for the whole university. They are not MBA outcome figures and should not be reused on the hub.

## Questions

1. MMU publishes no MBA specialisations online and the register names a plain MBA. Drop the Marketing, Finance and HR spec pages, or keep "General" only? Hub: https://edifyedu.in/universities/maharishi-markandeshwar-university-online/mba
