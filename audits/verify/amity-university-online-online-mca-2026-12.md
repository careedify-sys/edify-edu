# Verify: amity-university-online (Amity University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:557-713` (programFees `:564`, examMode `:623`, top-level eligibility `:630`, MCA block `:668-675`); `data/per-semester-fees.json:180-190` (MCA ₹49,800 per semester); `data/university-profiles/amity-university-online.json:273` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official sources read today:** https://amityonline.com/master-of-computer-applications-online and https://amityonline.com/noida/mca (scraping-env polite_get, robots obeyed, honest UA; no challenge). Brochure button has no URL.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page; the Noida city page repeats fees and adds exam mode | https://amityonline.com/master-of-computer-applications-online | 2026-12-03 | FOUND | profile `:273` pageUrl same; `data.ts:560` officialUrl amityonline.com | MATCH |
| 2 | Fee | One-time ₹1,83,080 (struck list ₹1,99,000); annual ₹94,530 (struck ₹99,500); per semester ₹49,800, "Effective fee of Rs. 1,99,000"; EMI ₹7,877/month for 24 months | https://amityonline.com/master-of-computer-applications-online | 2026-12-03 | FOUND | `:564` mca 199000; `:670` '₹1.99L'; per-semester-fees ₹49,800 | MATCH (list ₹1,99,000 and ₹49,800 per semester are printed). MAJOR: note only, no change |
| 3 | Duration | "Duration : 2 Years"; maximum not printed | same | 2026-12-03 | FOUND | `:671` '2 Yrs' | MATCH |
| 4 | Eligibility | Bachelor's degree (BCA/equivalent preferred) or B.Sc/B.Com/BA "with Mathematics at 10+2"; without Mathematics, apply after the bridge course. No minimum % | same (programPrerequisites and eligibility list) | 2026-12-03 | FOUND | No MCA eligibility (`:668` block has none); top-level `:630` is the MBA 40% rule (not printed on MCA hub per `display-guards.ts:89`); profile `:273` 'NOT FOUND in page text' | FIX (MISSING ON OUR SITE; profile value wrong) |
| 5 | Specialisations | Blockchain; ML & AI; Machine Learning & Artificial Intelligence; Fintech & AI; Cyber Security; Software Engineering; MCA with PMI Certification Pathways | same | 2026-12-03 | FOUND | `:669` General, AIML, Financial Technology and AI, Cyber Security, Software Engineering, Blockchain Technology | MATCH (all ours offered; General kept as the core MCA track). PMI pathway missing on our site: text only |
| 6 | Curriculum | Sem 1-3 subjects and Sem 2-3 elective pools printed; Sem 4 "Major Project" (see JSON). Credits not printed | same | 2026-12-03 | FOUND | profile curriculum 1 claim only | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 Major Project; "Live Industry Projects". Internship not mentioned | same | 2026-12-03 | FOUND | `:673` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED: FIX (drop) |
| 8 | Learning method | Video lessons at own pace; live classes via the Amigo app; live sessions with mentors and faculty; virtual labs; AI tutor "Prof. Ami" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Exam Mode "Online proctored exams"; semester exams "through remote-proctored examinations" | https://amityonline.com/noida/mca | 2026-12-03 | FOUND | `:623` 'Online' | MATCH |
| 10 | Career support | Career coaching and counselling; profile-to-job match; interview preparation; placement assistance services | https://amityonline.com/master-of-computer-applications-online | 2026-12-03 | FOUND | `:674` careerOutcome template | FIX (replace template with stated services; no counts or employer names) |
| 11 | UGC-DEB 2026-27 | Row 11479: 2026-27, July, Online(OL), Amity University (Uttar Pradesh), MCA. 2025-26 OL row 564. Rows 12351/7863 are Amity Rajasthan (a different entity) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:620` 'A+' | - |

**Counts:** MATCH 6 · FIX 4 · MISSING ON OUR SITE (within FIX/curriculum/learning) 3 · UNCLEAR 0

## Notes
- The page markets placement and hiring-partner counts and a first-semester scholarship percentage. Not recorded (no marketed percentages, no counts).
- ₹1,99,000 is both the struck one-time list price and the "effective fee" of the semester plan. Our ₹1.99L matches that printed figure.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only. No change.
- Eligibility: guide prints the official rule (bachelor's, maths at 10+2, bridge course without maths, no % floor). Profile `programmes.MCA.eligibility` should carry the same text.
- Specs: keep all six; add "MCA with PMI Certification Pathways" as guide text only (content freeze, no new URL).
- Internship line: NOT PUBLISHED, drop. Employer lists: none on our MCA block; keep it that way.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.

## Addendum: lib/content.ts MCA entry (`lib/content.ts:4068-4102`)
| # | Fact | Official source says | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 13 | Sem 1-2 syllabus | Sem 1: Data Structures using Python Programming, Advanced DBMS, Core Java, Advanced Software Engineering Principles, Professional Communication. Sem 2: TCP and Advanced Computer Networks, Network Security and Cryptography, Research Methodology + 2 electives | https://amityonline.com/master-of-computer-applications-online | 2026-12-03 | FOUND | `:4069` adds 'Graph Theory and Combinatorics', lacks the Python course; `:4070` 'Data Structures and Algorithm Design' not printed, lacks TCP course | FIX (replace with official lists) |
| 14 | Sem 3-4 by spec | One common Sem 3 list plus an elective pool; Sem 4 Major Project only | same | 2026-12-03 | FOUND | `:4071-4095` specSyllabus with spec-specific courses (e.g. 'Augmented Reality and Virtual Reality', 'Microservices Master') not printed on the page | FIX (use the common Sem 3 list and elective pool; drop unprinted courses) |
| 15 | metaDesc fee | One-time list ₹1,99,000 | same | 2026-12-03 | FOUND | `:4100` 'Rs. 170K total' | FIX (stale; MAJOR fee figure: note for FIX-LOG, writers decide) |
