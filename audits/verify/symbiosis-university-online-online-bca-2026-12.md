# Verify: symbiosis-university-online (SSODL, Pune), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · **MAJOR university: DO NOT CHANGE fees, list differences only**
**Site record:** `lib/data.ts:2080-2185` (BCA block `:2167-2176`); profile `data/university-profiles/symbiosis-university-online.json` programmes.BCA
**Official sources read today:** https://ssodl.edu.in/bachelor-of-computer-application, https://ssodl.edu.in/ug-pg-fees
**Regulators:** UGC-DEB register (deb.ugc.ac.in/Home/HEI_Prog_List, copy fetched 2026-12-02). NIRF not checked (blocked). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | SSODL BCA programme page; banner says admissions will open soon | https://ssodl.edu.in/bachelor-of-computer-application | 2026-12-02 | FOUND | profile pageUrl same; `lib/data.ts:2083` officialUrl ssodl.edu.in | MATCH |
| 2 | Fee (Indian) | Actual Program Fee ₹1,57,500; after concession ₹1,57,500; EMI plan only. Application fee ₹750 a separate line | https://ssodl.edu.in/ug-pg-fees | 2026-12-02 | FOUND | `:2085` programFees.bca 157500; `:2169` '₹1,57,500' | MATCH |
| 3 | Fee instalments | Registration ₹5,000; Sem 1 ₹27,500; Sem 2-6 ₹25,000 each; year totals ₹57,500 / ₹50,000 / ₹50,000 | https://ssodl.edu.in/ug-pg-fees | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 4 | Fee (international) | $2000 programme + $50 administrative; $325 a semester | https://ssodl.edu.in/ug-pg-fees | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 5 | Duration | "36 months" online | BCA page | 2026-12-02 | FOUND | `:2170` '3 Years (6 Semesters)' | MATCH |
| 6 | Eligibility | 10+2 or govt-approved engineering diploma, minimum 50% (45% SC/ST) | BCA page | 2026-12-02 | FOUND | `:2129` record-level 'Graduation with 50% marks' (MBA rule); profile has correct BCA value | DIFFERS (record level only) |
| 7 | Specialisations | None named. Elective groups in Sem 4 and 5 (mobile/web, cloud/big data, networks/forensics, cloud security/ML, network monitoring/VAPT) | BCA page | 2026-12-02 | FOUND | `:2168` ['General Management'] | DIFFERS |
| 8 | Structure | 6 semesters, 120 credits (24 internal, 96 external), 3,000 marks | BCA page | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 9 | Project / internship | Sem 4 project (3 credits); Sem 6 Industry Internship or Project (10 credits) | BCA page | 2026-12-02 | FOUND | `:2174` 'Industry project and virtual internship' | UNCLEAR (no "virtual" internship stated) |
| 10 | Curriculum | Semester-wise list printed (see JSON) | BCA page | 2026-12-02 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 11 | Learning method | Live lectures, recorded sessions, 24x7 LMS, peer doubt-solving sessions | BCA page | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 12 | Exam mode | Online assessments; 30% internal, 70% external per course | BCA page | 2026-12-02 | FOUND | `:2119` 'Online' | MATCH |
| 13 | Career support | No placement or career service stated; no employers named | BCA page | 2026-12-02 | NOT FOUND | `:2173` topCompanies Infosys, TCS, HCL, IBM, ... JP Morgan, HDFC Bank | DIFFERS (unsourced list) |
| 14 | UGC-DEB 2026-27 | Sr 6360: 2026-27, July, Online(OL), BACHELOR OF COMPUTER APPLICATIONS. 2025-26 Sr 525 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 5 · UNCLEAR 1

## Notes
- Fee: registration ₹5,000 plus the six semester instalments make up the ₹1,57,500 programme fee as published; the total was copied as printed, nothing added.
- The page links program-structure PDFs; only the HTML tables were read.

## Questions
- None beyond the UNCLEAR internship wording, which is a copy decision, not a fact gap.
