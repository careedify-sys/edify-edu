# Verify: jain-university-online (JAIN (Deemed-to-be University)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:410-558` (programFees `:420`; MCA block `:500-518`); profile `data/university-profiles/jain-university-online.json:183` programmes.MCA. No MCA content JSON.
**Official sources read today (Obscura `--obey-robots`):** https://onlinejain.com/online-mca and the six elective pages under https://onlinejain.com/online-mca/ (semester tabs read from the page's embedded data). Brochure behind a form.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page plus one page per elective | https://onlinejain.com/online-mca | 2026-12-03 | FOUND | officialUrl onlinejain.com; profile pageUrl same | MATCH |
| 2 | Fee | CS-IT ₹1,30,000 one-time (₹65,000/yr, ₹32,500/sem); other five ₹1,60,000 (₹80,000/yr, ₹40,000/sem). Plus ₹2,500 registration, ₹3,000/yr exam | https://onlinejain.com/online-mca/computer-science-and-it ; https://onlinejain.com/online-mca/cloud-and-devops | 2026-12-03 | FOUND | `:420` programFees.mca 130000-160000; `:511` '₹1.3L' | MATCH (MAJOR: note only, no change) |
| 3 | Duration | "2 Years" | https://onlinejain.com/online-mca | 2026-12-03 | FOUND | `:512` '2 Yrs' | MATCH |
| 4 | Eligibility | 3-year bachelor's "in any stream", "minimum aggregate of 50%", 5% SC/ST relaxation; final-semester may apply | elective pages | 2026-12-03 | FOUND | no MCA eligibility (pd none; profile null); `:460` MBA rule unused | MISSING ON OUR SITE (FIX) |
| 5 | Specialisations | 6 electives: CS-IT; Cyber Security and AI; AI and ML; Data Science and AI; Generative and Agentic AI; Cloud and DevOps | https://onlinejain.com/online-mca | 2026-12-03 | FOUND | `:501` AIML, Cybersecurity, Data Science, IoT, Full Stack Development, Cloud Computing, General, Blockchain Technology | DIFFERS (FIX) |
| 6 | Curriculum | Sem 1 common; sem 2-4 per elective (see JSON) | elective pages | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Project" on every elective. No internship | elective pages | 2026-12-03 | FOUND | `:516` 'Industry project and virtual internship' | DIFFERS (FIX: drop internship) |
| 8 | Learning method | "Live + Recorded Classes"; weekend live classes; 1:1 mentorship; batch owner; forums; AI companion JO | https://onlinejain.com/online-mca ; CS-IT page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Only "Flexible Assessments & Examinations" | elective pages | 2026-12-03 | NOT FOUND | `:453` 'Online' (top-level) | NOT PUBLISHED (FIX: drop the line) |
| 10 | Career support | Career readiness: resume, LinkedIn, interview prep, soft skills. "₹8-25 LPA" not recorded | CS-IT page | 2026-12-03 | FOUND | `:515` topCompanies | NOT PUBLISHED for employers (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 12439: 2026-27, July, Online(OL), MCA. Also ODL 11637; 2025-26 OL 3176 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- JAIN itself prints an any-stream rule with no maths requirement. That is the university's rule, not an MBA template.
- Elective pages carry an "Early bird offer claimed" banner with the same ₹1,30,000. Not recorded as a discount.

## Decisions (no questions for Rishi)
- Fee (MAJOR): our range matches the portal. Note only.
- Specs (R4 applies to majors): remove Internet of Things (IoT), Full Stack Development and Blockchain Technology, each 301 to the MCA hub. Map Cybersecurity, Data Science and Cloud Computing to the official names only through the existing spec-redirect mechanism. CS-IT and Generative and Agentic AI appear as guide text only (content freeze).
- General: JAIN prints no General track. R4 says remove; the standing "keep General" rule protects real General tracks. Remove and log it in FIX-LOG with that reason.
- Exam mode NOT PUBLISHED: drop "Online" on MCA pages (as BCA R1).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
