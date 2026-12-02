# Verify: sharda-university-online (Sharda University Online), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · **MAJOR university: DO NOT CHANGE fees, list differences only**
**Site record:** `lib/data.ts:2371-2495` (BCA block `:2458-2471`); profile programmes.BCA
**Official source read today (JS-rendered; Obscura `--obey-robots`):** https://shardaonline.ai/programs/sharda/bca/ (page footer: curriculum and fees last reviewed 1 December 2026)
**Regulators:** UGC-DEB register copy 2026-12-02.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | BCA programme page on shardaonline.ai | https://shardaonline.ai/programs/sharda/bca/ | 2026-12-02 | FOUND | profile pageUrl same | MATCH |
| 2 | Fee total | "Total Program Fee ₹1,35,000"; per semester ₹22,500; per year ₹45,000 | same | 2026-12-02 | FOUND | `:2464` '₹1.35L' | MATCH |
| 3 | programFees.bca | as row 2 | same | 2026-12-02 | FOUND | `:2382` programFees.bca 120000 | DIFFERS (MAJOR: list only) |
| 4 | Fee extras | Registration ₹500 one-time; exam ₹3,500 a year; international $2,100 total | same | 2026-12-02 | FOUND | comment only `:2460-2463` | MISSING ON OUR SITE |
| 5 | Campus immersion variant | Domestic option: ₹55,000/sem, Total ₹3,30,000 | same | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 6 | Duration | "3 Years · 6 Semesters" | same | 2026-12-02 | FOUND | `:2465` '3 Years' | MATCH |
| 7 | Eligibility | "Class 12"; no % printed | same | 2026-12-02 | FOUND | `:2414` record-level 'Graduation'; profile 'Class 12' | DIFFERS (record level) |
| 8 | Specialisations | Six tracks: AI & Generative AI; MLOps & AI Engineering; Data Science & Big Data; Cloud Computing; Cyber Security; Full-Stack Development. Chosen at start of Sem 5 | same | 2026-12-02 | FOUND | `:2459` ['General Management'] | DIFFERS |
| 9 | Structure | 6 semesters x 20 credits; Sem 5 internship/live project (3 cr); Sem 6 capstone/portfolio (6 cr) | same | 2026-12-02 | FOUND | `:2469` 'Industry project and virtual internship' | MISSING ON OUR SITE (detail) |
| 10 | Curriculum | Full semester-wise list per track (see JSON) | same | 2026-12-02 | FOUND | profile lists 3 track names only | MISSING ON OUR SITE |
| 11 | Learning method | Web platform with digitised lectures; six virtual labs; mobile app; AI quizzes and code review | same | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 12 | Exam mode | Not stated on the BCA page (footer links an Exam Portal) | same | 2026-12-02 | NOT FOUND | `:2407` 'Online' | UNCLEAR |
| 13 | Career support | AI Interviewer, Resume Builder, career readiness course, placement counsellor link | same | 2026-12-02 | FOUND | `:2468` TCS, Infosys, Wipro, HDFC Bank; `:2466` management roles | DIFFERS (roles are management, page lists tech roles) |
| 14 | UGC-DEB 2026-27 | Sr 11571: 2026-27, July, Online(OL), BCA (GENERAL). 2025-26 Sr 3682 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · DIFFERS 4 · MISSING ON OUR SITE 5 · UNCLEAR 1

## Notes
- The page also prints a "Placement Highlights 2024" block (placement rate, average and highest package, recruiter logos) and a stat box "Mode Full-Time, Campus Gr. Noida". These read as campus figures on an online page; per the brief none was recorded.
- A "Specializations 10" counter conflicts with the six tracks the curriculum and FAQ list.
- The DEB register carries only "BCA (GENERAL)"; tracks are internal to that one entitlement.

## Questions
- programFees.bca 120000 vs ₹1,35,000 total on the portal (and on our own BCA.fees). MAJOR, Rishi's call. https://shardaonline.ai/programs/sharda/bca/
- Exam mode not stated on the BCA page; our record says Online. https://shardaonline.ai/programs/sharda/bca/
