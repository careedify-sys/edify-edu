# Verify: chandigarh-university-online (Chandigarh University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2956-3088` (no officialUrl, comment `:2958-2960`; programFees `:2972` mca 155000; naac `:2983`; examMode `:2986`; MBA eligibility `:2993`; MCA block `:3040-3049`); `lib/content.ts:4159-4185` MCA entry (sem1-2, specSyllabus, highlight, metaDesc). No profile JSON, no MCA hub content JSON, no MCA spec JSONs found.
**Official source read today:** https://www.onlinecu.in/online-mca.php (scraping-env polite_get, robots obeyed). This is the CU Online portal used by the MBA and BCA sheets; the record notes cuchd.in does not link it.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on onlinecu.in | https://www.onlinecu.in/online-mca.php | 2026-12-03 | FOUND | no officialUrl | MATCH (officialUrl gap unchanged) |
| 2 | Fee | "Online MCA Program Fee": INR 1,75,000 (struck), "After Early Bird Scholarship INR 1,31,250/-"; annual INR 65,625; semester INR 32,813 (page shows the division). A commented-out INR 1,20,000 is in the HTML, not displayed | same | 2026-12-03 | FOUND | `:2972` mca 155000; `:3042` '₹1.55L'; `lib/content.ts:4183` metaDesc 'Rs. 155K total' | DIFFERS (₹1.55L is not printed). MAJOR: note only, no change |
| 3 | Duration | "2-year online MCA"; "Duration: 2 years"; maximum not printed | same | 2026-12-03 | FOUND | `:3043` '2 Yrs' | MATCH |
| 4 | Eligibility | BCA / B.Sc (CS) / B.Sc (IT) / B.E. or B.Tech (CSE or IT), or any graduation "with Mathematics, Business Mathematics, Programming or Statistics" at 10+2 or graduation. No % floor | same | 2026-12-03 | FOUND | MCA block none; `:2993` MBA rule (not printed on MCA hub per `display-guards.ts:89`) | MISSING ON OUR SITE (guide to carry it) |
| 5 | Specialisations | Cloud Computing; Full Stack Development; Data Analytics; Artificial Intelligence and Machine Learning; Agentic AI | same | 2026-12-03 | FOUND | `:3041` first four | MATCH (all ours offered); Agentic AI missing on our site: text only |
| 6 | Curriculum | Total Credits 80; 20 per semester; Sem 1-2 common; Sem 3-4 by elective; Sem 4 "Capstone Project (Specialization-Based) (with Live Industry Project)" 12 credits (see JSON) | same | 2026-12-03 | FOUND | `lib/content.ts:4160-4178`: sem1-2 and Sem 3 match; Sem 4 AIML 'Big data hadoop \| IOT cloud and watson analytics \| Major project' | FIX (Sem 4 AIML: official is Big Data Hadoop, AI for Enterprise, Capstone Project; "Major project" label differs for all tracks) |
| 7 | Project / internship | Sem 4 capstone with live industry project; "Built-in Internship/Job opportunity"; internship support listed | same | 2026-12-03 | FOUND | `:3047` 'Industry project and virtual internship' | FIX (word as printed; "virtual" not stated) |
| 8 | Learning method | "Learning Management System Powered by UpGrad"; interactive industry expert sessions; 24x7 learner support; Harvard ManageMentor courses listed | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | "On Demand Examination": students schedule when ready. Online or centre not stated | same | 2026-12-03 | FOUND (mode not stated) | `:2986` 'Online' | FIX (R1: neutral line; "on-demand examination" may be quoted) |
| 10 | Career support | End-to-end placement support; internship support; resume writing workshops; mock interviews; career coaching; LinkedIn masterclass; job portal | same | 2026-12-03 | FOUND | `:3046` topCompanies 8 employers; `:3048` careerOutcome template | FIX (drop employer list and counts; use stated services) |
| 11 | UGC-DEB 2026-27 | Row 11730: 2026-27, July, Online(OL), Chandigarh University, MCA. Also ODL row 13404 (2026-27). 2025-26 OL row 576 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:2983` 'A+' | - |

**Counts:** MATCH 5 · FIX 5 · DIFFERS (MAJOR fee) 1 · MISSING ON OUR SITE 2 · UNCLEAR 0

## Notes
- The page markets a scholarship percentage, a hiring-partner count and a graduate-satisfaction percentage. Not recorded.
- Programme electives printed under Sem II/III (Web Application Development, Mobile Application Development, Front End Technologies; Cyber Security, Blockchain and its Applications, Artificial Intelligence; Advanced Web Application Development, Advanced Mobile Application Development, Back End Technologies) do not appear in the semester tables; recorded in JSON only, not for print.

## Decisions
- Fee (MAJOR): note for FIX-LOG: portal prints INR 1,75,000 list and INR 1,31,250 after scholarship; our ₹1.55L matches neither.
- Exam mode: "On Demand Examination" only; neutral line plus the quoted phrase.
- `lib/content.ts:4177` AIML Sem 4: replace with the official list (non-fee fix; allowed for majors).
- Agentic AI: guide text only (content freeze, no new URL).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
