# Verify: lovely-professional-university-online (Lovely Professional University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:714-863` (MCA fee comment `:719-721`, programFees `:729`, MCA block `:794-803`); profile `:238` programmes.MCA. No MCA content JSON.
**Official sources read today (Obscura `--obey-robots`):** https://www.lpuonline.com/master-of-computer-application (visible text, embedded programme data and FAQ JSON-LD). Lumpsum / One-Time tabs load on click and were not read.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page | https://www.lpuonline.com/master-of-computer-application | 2026-12-03 | FOUND | officialUrl lpuonline.com; profile pageUrl same | MATCH |
| 2 | Fee | Semester: "Actual Fee: Rs. 40,000"; "Applicable Fee: Rs. 32,400 per sem" with 20% grant; includes ₹2,000 exam/sem, excludes ₹1,000 registration | same | 2026-12-03 | FOUND | `:729` 117440-130000; `:796` '₹1,17,440–₹1,30,000' (from ₹32,500/sem) | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "2 Years", 4 semesters; 8-10 hours/week | same | 2026-12-03 | FOUND | `:797` '2 Yrs' | MATCH |
| 4 | Eligibility | CS/IT degree; or graduation with CS plus Maths/Stats/QT/Business Math; or any graduation with Maths (bridge courses) | same (FAQ JSON-LD) | 2026-12-03 | FOUND | profile matches; no pd eligibility on the MCA hub | MISSING ON OUR SITE (hub) |
| 5 | Specialisations | "offers five specializations": Machine Learning & AI, Data Science, Cybersecurity, Full Stack Web Development, AR/VR (Game Development) | same | 2026-12-03 | FOUND | `:795` the five plus 'Cloud Computing' | DIFFERS (FIX) |
| 6 | Curriculum / credits | Sem 1-4 course lists (see JSON); 104 credits per track | same (embedded data) | 2026-12-03 | FOUND | profile sem 1 partial | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 Project Work; sem 3 Seminar on Summer Training (or a GE course) | same | 2026-12-03 | FOUND | `:801` 'Industry project and virtual internship' | DIFFERS (FIX: official wording) |
| 8 | Learning method | "LIVE lectures... on weekends"; recorded lectures; master classes; LMS app; virtual labs | same | 2026-12-03 | FOUND | profile highlight | MATCH |
| 9 | Exam mode | "Flexible Online Exams" | same | 2026-12-03 | FOUND | `:755` 'Online'; profile same | MATCH |
| 10 | Career support | "Placement Support"; placement assistance | same | 2026-12-03 | FOUND | `:800` topCompanies | NOT PUBLISHED for employers (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 12340: 2026-27, July, Online(OL), MCA. Also ODL 13220; 2025-26 OL 2536 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- Cloud Computing is a semester-2 core course (ECAP470), not a specialisation.
- The embedded data carries "actualFee":"38000" next to a programme record, while the visible widget shows Rs 40,000. The visible figure is recorded.

## Decisions (no questions for Rishi)
- Fee (MAJOR): note only. Portal per-semester Rs 32,400 with grant (list Rs 40,000) vs our Rs 32,500 basis. One-time figure not re-read today. For FIX-LOG.
- Specs (R4 applies to majors): remove Cloud Computing and 301 its spec URL to the MCA hub. Keep the other five.
- Eligibility: print the FAQ rule on the MCA hub (profile already carries it).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
