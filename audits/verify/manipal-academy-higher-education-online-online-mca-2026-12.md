# Verify: manipal-academy-higher-education-online (Manipal Academy of Higher Education (MAHE)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2750-2879` (MCA block `:2822-2831`; programFees `:2756`); profile `data/university-profiles/manipal-academy-higher-education-online.json:286` programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe, plain GET with an honest UA after robots.txt (allows all, ClaudeBot allowed). It answered 200 today; no challenge was met or bypassed.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA for Working Professionals from MAHE on onlinemanipal.com (200 today; not Cloudflare-blocked) | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2753` officialUrl https://www.onlinemanipal.com; profile `:286` pageUrl same | MATCH | MATCH |
| 2 | Fee | Full fee payment INR 2,20,000 (INR 2,09,000 with 5% discount); Annual INR 1,10,000; Semester INR 55,000; application fee INR 1,500; EMI from INR 9,167/month | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2756` programFees.mca 220000; `:2824` fees "₹2.2L" | MATCH (MAJOR: note only) | MATCH |
| 3 | Duration | 24 months, 4 semesters, 80 credits; PG programmes can be completed in a maximum of four years | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2825` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | 10+2+3 bachelor's in CS / CA / IT or equivalent; other disciplines "must have studied mathematics in bachelor's or 10+2" plus bridge courses; minimum 50% aggregate; work experience required, fresh graduates submit an SOP video | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2803` top-level 50% + work experience, no CS/maths rule; profile `:286` summary tile only | DIFFERS → FIX (add the CS/maths rule) | FIX |
| 5 | Specialisations | AI & ML; Cloud Computing; Cybersecurity; Full Stack Development (Microsoft-certification integrated) | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2823` AI and ML, Cybersecurity, Data Science, General | DIFFERS → FIX (Data Science not offered; Cloud Computing and Full Stack Development missing) | FIX |
| 6 | Curriculum | Semester 1 to 4 core subjects and four specialisation course sets printed (see JSON) | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Sem 4 "Project Work"; Skill Lab I and II. Internship not mentioned | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2829` internshipType template | Project MISSING ON OUR SITE; internship NOT PUBLISHED → FIX (drop) | FIX |
| 8 | Learning method | 100% online; dedicated course mentors; 24x7 student support; 15 to 20 hours per week | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | "End Term Proctored Online Examination" at the end of each semester | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2796` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Live industry interaction sessions; recorded modules on communication, resume writing and etiquette; AI-powered placement portal with mock interviews; placement drives and job fairs | https://www.onlinemanipal.com/online-mca-degree-working-professionals-mahe | 2026-12-03 | FOUND | `:2826-2830` template | NOT PUBLISHED for employers → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 12124: 2026-27, July, Online(OL), Manipal Academy of Higher Education, MCA. Also 1399 (2025-26 OL), 7050 (2024-25) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:2795` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:2793` "A++" | n/a | n/a |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- onlinemanipal.com served both Manipal MCA pages today with HTTP 200 to a plain GET; nothing was bypassed. If it returns 403 on a later run, treat it as blocked.
- The /mca/cloud-computing and /mca/full-stack-development URLs already exist (lib/data/valid-urls.json, built from the manifest), so adding those specs creates no new URL.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): matches. Note only.
- Eligibility: MCA pages print the CS/CA/IT-or-maths rule, 50% aggregate and the work-experience/SOP condition, sourced.
- Specs (non-fee, R4): remove "Data Science" (not offered) and 301 /universities/manipal-academy-higher-education-online/mca/data-science to the MCA hub. Add "Cloud Computing" and "Full Stack Development" to programDetails.MCA.specs (existing URLs, no new pages). Keep "General" under the standing rule that General is never removed; the page prints no General track.
- Exam mode "Online" is sourced; keep.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
