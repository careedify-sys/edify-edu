# Verify: kl-university-online (Koneru Lakshmaiah Education Foundation), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2880-2957` (MCA block `:2918-2927`); profile `data/university-profiles/kl-university-online.json:160` programmes.MCA. No MCA content JSON.
**Official sources read today (Obscura `--obey-robots`; robots allows all):** https://kluonline.edu.in/online-mca.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA ONLINE page | https://kluonline.edu.in/online-mca | 2026-12-03 | FOUND | profile pageUrl same; no officialUrl in data.ts | MATCH |
| 2 | Fee | Fee table: tuition ₹64,000; exam ₹2,000; LMS ₹6,000; app ₹500; admission ₹1,000; "Total Fee" ₹73,500 | same | 2026-12-03 | FOUND | `:2920` '₹65.5K' | DIFFERS (MAJOR: note only, no change) |
| 3 | Duration | "2 Years (4 Semesters)" | same | 2026-12-03 | FOUND | `:2921` '2 Yrs' | MATCH |
| 4 | Eligibility | Box: "15/16 years of education or Bachelor's degree or equivalent board". FAQ: BCA or CSE/IT degree, or 15/16 years | same | 2026-12-03 | FOUND (conflicting) | profile prints the box version; `:2901` top-level unused on MCA | DIFFERS (FIX: conflict, not printed) |
| 5 | Specialisations | Elective groups: Artificial Intelligence; Data Science; Cloud Technology; Cybersecurity | same | 2026-12-03 | FOUND | `:2919` same four | MATCH |
| 6 | Curriculum | Sem I-IV core courses, PE 1-5, OE 1-2, elective lists (see JSON) | same | 2026-12-03 | FOUND | profile has sem 1 only | MISSING ON OUR SITE |
| 7 | Project / internship | Sem III "Internship" and "Term Paper"; Sem IV "Project" | same | 2026-12-03 | FOUND | `:2925` 'Industry project and virtual internship' | DIFFERS (FIX: official wording; "virtual" not stated) |
| 8 | Learning method | "Live Weekend Classes"; unlimited course material; LMS; weekly schedule; faculty and mentor connect | same | 2026-12-03 | FOUND | profile highlights | MATCH |
| 9 | Exam mode | Learners "attend examinations online" | same | 2026-12-03 | FOUND | `:2894` 'Online' | MATCH |
| 10 | Career support | Roles only (software developer, DBA, IT consultant, systems analyst, network admin) | same | 2026-12-03 | FOUND | `:2924` topCompanies | NOT PUBLISHED for employers (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 9892: 2026-27, July, Online(OL), MCA (Koneru Lakshmaiah Education Foundation). 2025-26 OL 3600 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 6 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT PUBLISHED 1 · UNCLEAR 0

## Decisions (no questions for Rishi)
- Fee (MAJOR): note only. Portal "Total Fee" ₹73,500 vs our ₹65.5K. For FIX-LOG.
- Eligibility: one page, two rules (box vs FAQ). Not printed on MCA pages.
- Internship line: use the official wording (semester 3 Internship, semester 4 Project). Employer list: drop.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
